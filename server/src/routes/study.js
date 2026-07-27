const express = require('express');
const db = require('../db');
const { authRequired } = require('../middleware/auth');
const { applyRating } = require('../srs');
const { getPlanProgress } = require('../plan');
const {
  getReadingByWeek,
  listReadingsForUser,
  markReading,
} = require('../readings');

const router = express.Router();
router.use(authRequired);

function startOfTodayLocal() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.toISOString();
}

function getSettings(userId) {
  return (
    db.prepare('SELECT * FROM user_settings WHERE user_id = ?').get(userId) || {
      daily_new_limit: 30,
      daily_review_limit: 200,
      target_words: 2000,
    }
  );
}

function ensureStateRows(userId) {
  db.prepare(
    `
    INSERT OR IGNORE INTO user_word_state (user_id, word_id, status)
    SELECT ?, id, 'new' FROM words
  `
  ).run(userId);
}

function learnedTodayCount(userId) {
  return db
    .prepare(
      `
    SELECT COUNT(DISTINCT word_id) AS c
    FROM study_logs
    WHERE user_id = ?
      AND mode = 'learn'
      AND created_at >= ?
  `
    )
    .get(userId, startOfTodayLocal()).c;
}

function reviewedTodayCount(userId) {
  return db
    .prepare(
      `
    SELECT COUNT(*) AS c
    FROM study_logs
    WHERE user_id = ?
      AND mode = 'review'
      AND created_at >= ?
  `
    )
    .get(userId, startOfTodayLocal()).c;
}

function dueCount(userId) {
  return db
    .prepare(
      `
    SELECT COUNT(*) AS c
    FROM user_word_state
    WHERE user_id = ?
      AND status IN ('learning', 'review')
      AND due_at IS NOT NULL
      AND due_at <= datetime('now')
  `
    )
    .get(userId).c;
}

function streakDays(userId) {
  const rows = db
    .prepare(
      `
    SELECT DISTINCT date(created_at, 'localtime') AS d
    FROM study_logs
    WHERE user_id = ?
    ORDER BY d DESC
  `
    )
    .all(userId);

  if (!rows.length) return 0;
  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 0; i < rows.length; i++) {
    const expected = new Date(today);
    expected.setDate(today.getDate() - i);
    const expectedStr = expected.toISOString().slice(0, 10);
    if (rows[i].d === expectedStr) streak += 1;
    else break;
  }
  return streak;
}

router.get('/today', (req, res) => {
  const userId = req.user.id;
  ensureStateRows(userId);
  const settings = getSettings(userId);

  const learnedToday = learnedTodayCount(userId);
  const newRemaining = Math.max(0, settings.daily_new_limit - learnedToday);
  const due = dueCount(userId);
  const reviewedToday = reviewedTodayCount(userId);

  const totals = db
    .prepare(
      `
    SELECT
      (SELECT COUNT(*) FROM words) AS total_words,
      (SELECT COUNT(*) FROM user_word_state WHERE user_id = ? AND status != 'new') AS learned,
      (SELECT COUNT(*) FROM user_word_state WHERE user_id = ? AND status = 'review' AND repetitions >= 2) AS mastered
  `
    )
    .get(userId, userId);

  const plan = getPlanProgress(userId);

  res.json({
    dailyNewLimit: settings.daily_new_limit,
    dailyReviewLimit: settings.daily_review_limit,
    targetWords: settings.target_words,
    newRemaining,
    learnedToday,
    dueCount: due,
    reviewedToday,
    streak: streakDays(userId),
    totalWords: totals.total_words,
    learned: totals.learned,
    mastered: totals.mastered,
    currentWeek: plan.currentWeek,
    weekProgress: plan.current
      ? {
          week: plan.current.week,
          title: plan.current.title,
          learned: plan.current.learned,
          total: plan.current.total,
          remaining: plan.current.remaining,
          percent: plan.current.percent,
        }
      : null,
  });
});

router.get('/plan', (req, res) => {
  const userId = req.user.id;
  ensureStateRows(userId);
  res.json(getPlanProgress(userId));
});

router.get('/readings', (req, res) => {
  res.json({ readings: listReadingsForUser(req.user.id) });
});

router.get('/readings/:week', (req, res) => {
  const week = Number(req.params.week);
  const reading = getReadingByWeek(week);
  if (!reading) return res.status(404).json({ error: '本周短文不存在' });
  const progress = db
    .prepare(
      'SELECT read_at, memorized FROM user_reading_progress WHERE user_id = ? AND week = ?'
    )
    .get(req.user.id, week);
  res.json({
    reading: {
      ...reading,
      read: Boolean(progress),
      memorized: Boolean(progress && progress.memorized),
      read_at: progress ? progress.read_at : null,
    },
  });
});

router.post('/readings/:week/complete', (req, res) => {
  const week = Number(req.params.week);
  const memorized = Boolean(req.body?.memorized);
  const result = markReading(req.user.id, week, { memorized });
  if (!result) return res.status(404).json({ error: '本周短文不存在' });
  res.json(result);
});

router.get('/learn/next', (req, res) => {
  const userId = req.user.id;
  ensureStateRows(userId);
  const settings = getSettings(userId);
  const learnedToday = learnedTodayCount(userId);
  if (learnedToday >= settings.daily_new_limit) {
    return res.json({ done: true, reason: '今日新词已学完' });
  }

  const word = db
    .prepare(
      `
    SELECT w.*, p.name AS pack_name, p.code AS pack_code, s.status
    FROM user_word_state s
    JOIN words w ON w.id = s.word_id
    JOIN packs p ON p.id = w.pack_id
    WHERE s.user_id = ? AND s.status = 'new'
    ORDER BY w.week ASC, p.sort_order ASC, w.id ASC
    LIMIT 1
  `
    )
    .get(userId);

  if (!word) {
    return res.json({ done: true, reason: '词库新词已全部学完' });
  }

  res.json({
    done: false,
    remaining: settings.daily_new_limit - learnedToday,
    card: {
      id: word.id,
      term: word.term,
      phonetic: word.phonetic,
      meaning_cn: word.meaning_cn,
      example_en: word.example_en,
      example_cn: word.example_cn,
      pack_name: word.pack_name,
      pack_code: word.pack_code,
      week: word.week,
      tags: JSON.parse(word.tags || '[]'),
    },
  });
});

router.post('/learn/:wordId/rate', (req, res) => {
  const userId = req.user.id;
  const wordId = Number(req.params.wordId);
  const rating = Number(req.body?.rating);
  if (![0, 1, 2, 3].includes(rating)) {
    return res.status(400).json({ error: '评分无效' });
  }

  const word = db.prepare('SELECT id FROM words WHERE id = ?').get(wordId);
  if (!word) return res.status(404).json({ error: '单词不存在' });

  ensureStateRows(userId);
  const settings = getSettings(userId);
  if (learnedTodayCount(userId) >= settings.daily_new_limit) {
    // allow rating if already started this card today; still record
  }

  const current = db
    .prepare('SELECT * FROM user_word_state WHERE user_id = ? AND word_id = ?')
    .get(userId, wordId);

  const next = applyRating(current, rating);

  db.prepare(
    `
    UPDATE user_word_state
    SET status = ?, ease = ?, interval_days = ?, repetitions = ?,
        due_at = ?, learning_step = ?, last_result = ?, updated_at = ?
    WHERE user_id = ? AND word_id = ?
  `
  ).run(
    next.status,
    next.ease,
    next.interval_days,
    next.repetitions,
    next.due_at,
    next.learning_step,
    next.last_result,
    next.updated_at,
    userId,
    wordId
  );

  db.prepare(
    'INSERT INTO study_logs (user_id, word_id, mode, rating) VALUES (?, ?, ?, ?)'
  ).run(userId, wordId, 'learn', rating);

  res.json({ ok: true, state: next });
});

router.get('/review/next', (req, res) => {
  const userId = req.user.id;
  ensureStateRows(userId);
  const settings = getSettings(userId);
  if (reviewedTodayCount(userId) >= settings.daily_review_limit) {
    return res.json({ done: true, reason: '今日复习上限已达' });
  }

  const word = db
    .prepare(
      `
    SELECT w.*, p.name AS pack_name, p.code AS pack_code, s.status
    FROM user_word_state s
    JOIN words w ON w.id = s.word_id
    JOIN packs p ON p.id = w.pack_id
    WHERE s.user_id = ?
      AND s.status IN ('learning', 'review')
      AND s.due_at IS NOT NULL
      AND s.due_at <= datetime('now')
    ORDER BY s.due_at ASC
    LIMIT 1
  `
    )
    .get(userId);

  if (!word) {
    return res.json({ done: true, reason: '暂无到期复习' });
  }

  res.json({
    done: false,
    dueCount: dueCount(userId),
    card: {
      id: word.id,
      term: word.term,
      phonetic: word.phonetic,
      meaning_cn: word.meaning_cn,
      example_en: word.example_en,
      example_cn: word.example_cn,
      pack_name: word.pack_name,
      pack_code: word.pack_code,
      week: word.week,
      tags: JSON.parse(word.tags || '[]'),
    },
  });
});

router.post('/review/:wordId/rate', (req, res) => {
  const userId = req.user.id;
  const wordId = Number(req.params.wordId);
  const rating = Number(req.body?.rating);
  if (![0, 1, 2, 3].includes(rating)) {
    return res.status(400).json({ error: '评分无效' });
  }

  const current = db
    .prepare('SELECT * FROM user_word_state WHERE user_id = ? AND word_id = ?')
    .get(userId, wordId);
  if (!current) return res.status(404).json({ error: '尚未学习该词' });

  const next = applyRating(current, rating);
  db.prepare(
    `
    UPDATE user_word_state
    SET status = ?, ease = ?, interval_days = ?, repetitions = ?,
        due_at = ?, learning_step = ?, last_result = ?, updated_at = ?
    WHERE user_id = ? AND word_id = ?
  `
  ).run(
    next.status,
    next.ease,
    next.interval_days,
    next.repetitions,
    next.due_at,
    next.learning_step,
    next.last_result,
    next.updated_at,
    userId,
    wordId
  );

  db.prepare(
    'INSERT INTO study_logs (user_id, word_id, mode, rating) VALUES (?, ?, ?, ?)'
  ).run(userId, wordId, 'review', rating);

  res.json({ ok: true, state: next });
});

router.get('/packs', (req, res) => {
  const userId = req.user.id;
  ensureStateRows(userId);
  const packs = db
    .prepare(
      `
    SELECT
      p.id, p.code, p.name, p.description, p.sort_order,
      COUNT(w.id) AS total,
      SUM(CASE WHEN s.status != 'new' THEN 1 ELSE 0 END) AS learned,
      SUM(CASE WHEN s.status = 'review' AND s.repetitions >= 2 THEN 1 ELSE 0 END) AS mastered
    FROM packs p
    LEFT JOIN words w ON w.pack_id = p.id
    LEFT JOIN user_word_state s ON s.word_id = w.id AND s.user_id = ?
    GROUP BY p.id
    ORDER BY p.sort_order ASC
  `
    )
    .all(userId);

  res.json({ packs });
});

router.patch('/settings', (req, res) => {
  const userId = req.user.id;
  const { dailyNewLimit, dailyReviewLimit, targetWords } = req.body || {};
  const current = getSettings(userId);
  const next = {
    daily_new_limit: Number(dailyNewLimit) || current.daily_new_limit,
    daily_review_limit: Number(dailyReviewLimit) || current.daily_review_limit,
    target_words: Number(targetWords) || current.target_words,
  };
  db.prepare(
    `
    INSERT INTO user_settings (user_id, daily_new_limit, daily_review_limit, target_words)
    VALUES (?, ?, ?, ?)
    ON CONFLICT(user_id) DO UPDATE SET
      daily_new_limit = excluded.daily_new_limit,
      daily_review_limit = excluded.daily_review_limit,
      target_words = excluded.target_words
  `
  ).run(userId, next.daily_new_limit, next.daily_review_limit, next.target_words);
  res.json({ settings: next });
});

module.exports = router;
