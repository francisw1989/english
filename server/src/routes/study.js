const express = require('express');
const db = require('../db');
const { authRequired } = require('../middleware/auth');
const { applyRating } = require('../srs');
const { getPlanProgress } = require('../plan');
const {
  getReadingById,
  listReadingsForUser,
  markReading,
} = require('../readings');
const {
  listThemes,
  getActiveTheme,
  setActiveTheme,
  themePackSql,
} = require('../themes');
const { isWeakExample, resolveExample, lookupWordOnline } = require('../dictExample');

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
      active_theme_id: null,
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

function learnedTodayCount(userId, themeId) {
  return db
    .prepare(
      `
    SELECT COUNT(DISTINCT l.word_id) AS c
    FROM study_logs l
    JOIN words w ON w.id = l.word_id
    JOIN packs p ON p.id = w.pack_id
    WHERE l.user_id = ?
      AND l.mode = 'learn'
      AND l.created_at >= ?
      AND ${themePackSql('p')}
  `
    )
    .get(userId, startOfTodayLocal(), themeId).c;
}

function reviewedTodayCount(userId, themeId) {
  return db
    .prepare(
      `
    SELECT COUNT(*) AS c
    FROM study_logs l
    JOIN words w ON w.id = l.word_id
    JOIN packs p ON p.id = w.pack_id
    WHERE l.user_id = ?
      AND l.mode = 'review'
      AND l.created_at >= ?
      AND ${themePackSql('p')}
  `
    )
    .get(userId, startOfTodayLocal(), themeId).c;
}

function dueCount(userId, themeId) {
  return db
    .prepare(
      `
    SELECT COUNT(*) AS c
    FROM user_word_state s
    JOIN words w ON w.id = s.word_id
    JOIN packs p ON p.id = w.pack_id
    WHERE s.user_id = ?
      AND s.status IN ('learning', 'review')
      AND s.due_at IS NOT NULL
      AND s.due_at <= datetime('now')
      AND ${themePackSql('p')}
  `
    )
    .get(userId, themeId).c;
}

function dueCountForWeek(userId, themeId, week) {
  return db
    .prepare(
      `
    SELECT COUNT(*) AS c
    FROM user_word_state s
    JOIN words w ON w.id = s.word_id
    JOIN packs p ON p.id = w.pack_id
    WHERE s.user_id = ?
      AND w.week = ?
      AND s.status IN ('learning', 'review')
      AND s.due_at IS NOT NULL
      AND s.due_at <= datetime('now')
      AND ${themePackSql('p')}
  `
    )
    .get(userId, week, themeId).c;
}

function localDateStr(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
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

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayStr = localDateStr(today);
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  const yesterdayStr = localDateStr(yesterday);

  // Streak stays alive if last activity was today or yesterday
  let startOffset = 0;
  if (rows[0].d === todayStr) startOffset = 0;
  else if (rows[0].d === yesterdayStr) startOffset = 1;
  else return 0;

  let streak = 0;
  for (let i = 0; i < rows.length; i++) {
    const expected = new Date(today);
    expected.setDate(today.getDate() - (startOffset + i));
    if (rows[i].d === localDateStr(expected)) streak += 1;
    else break;
  }
  return streak;
}

function themePayload(theme) {
  if (!theme) return null;
  return {
    id: theme.id,
    code: theme.code,
    name: theme.name,
    description: theme.description || '',
  };
}

function stageProgressPayload(userId, theme) {
  const plan = getPlanProgress(userId, theme);
  if (!plan?.current) {
    return {
      stageLearned: 0,
      stageRemaining: 0,
      stageWeek: null,
      stageTitle: '',
    };
  }
  return {
    stageLearned: plan.current.learned || 0,
    stageRemaining: plan.current.remaining || 0,
    stageWeek: plan.current.week,
    stageTitle: plan.current.title || '',
  };
}

router.get('/themes', (req, res) => {
  const themes = listThemes();
  const active = getActiveTheme(req.user.id);
  res.json({
    themes,
    activeTheme: themePayload(active),
  });
});

router.post('/themes/active', (req, res) => {
  const code = req.body?.theme || req.body?.code || req.body?.theme_code;
  const theme = setActiveTheme(req.user.id, code);
  if (!theme) return res.status(400).json({ error: '学习主题不存在' });
  res.json({ activeTheme: themePayload(theme) });
});

router.get('/today', (req, res) => {
  const userId = req.user.id;
  ensureStateRows(userId);
  const settings = getSettings(userId);
  const theme = getActiveTheme(userId);
  const themeId = theme.id;

  const due = dueCount(userId, themeId);

  const totals = db
    .prepare(
      `
    SELECT
      (SELECT COUNT(*) FROM words w JOIN packs p ON p.id = w.pack_id WHERE ${themePackSql('p')}) AS total_words,
      (SELECT COUNT(*) FROM user_word_state s
         JOIN words w ON w.id = s.word_id
         JOIN packs p ON p.id = w.pack_id
         WHERE s.user_id = ? AND s.status != 'new' AND ${themePackSql('p')}) AS learned,
      (SELECT COUNT(*) FROM user_word_state s
         JOIN words w ON w.id = s.word_id
         JOIN packs p ON p.id = w.pack_id
         WHERE s.user_id = ? AND s.status = 'review' AND s.repetitions >= 2 AND ${themePackSql('p')}) AS mastered
  `
    )
    .get(themeId, userId, themeId, userId, themeId);

  const plan = getPlanProgress(userId, theme);
  const current = plan?.current || null;
  const stageDue = current
    ? dueCountForWeek(userId, themeId, current.week)
    : due;

  res.json({
    activeTheme: themePayload(theme),
    targetWords: settings.target_words,
    streak: streakDays(userId),
    totalWords: totals.total_words,
    learned: totals.learned,
    mastered: totals.mastered,
    dueCount: due,
    currentWeek: plan?.currentWeek || null,
    weekProgress: current
      ? {
          week: current.week,
          title: current.title,
          theme: current.theme || '',
          learned: current.learned,
          total: current.total,
          remaining: current.remaining,
          mastered: current.mastered,
          percent: current.percent,
          dueCount: stageDue,
          status: current.status,
        }
      : null,
  });
});

router.get('/plan', (req, res) => {
  const userId = req.user.id;
  ensureStateRows(userId);
  const theme = getActiveTheme(userId);
  const plan = getPlanProgress(userId, theme);
  if (!plan) {
    return res.json({
      activeTheme: themePayload(theme),
      supported: false,
      message: '当前学习主题尚未配置计划，请使用学新词 / 复习 / 考试。',
      weeks: [],
      current: null,
      currentWeek: null,
      totals: { learned: 0, catalogWords: 0, targetWords: 0 },
    });
  }
  res.json({ ...plan, activeTheme: themePayload(theme) });
});

router.get('/readings', (req, res) => {
  res.json({ readings: listReadingsForUser(req.user.id) });
});

router.get('/readings/:id', (req, res) => {
  const reading = getReadingById(req.params.id);
  if (!reading) return res.status(404).json({ error: '短文不存在' });
  const progress = db
    .prepare(
      'SELECT read_at, memorized FROM user_reading_progress_by_id WHERE user_id = ? AND reading_id = ?'
    )
    .get(req.user.id, reading.id);
  const siblings = listReadingsForUser(req.user.id).filter(
    (r) => r.week === reading.week
  );
  res.json({
    reading: {
      ...reading,
      read: Boolean(progress),
      memorized: Boolean(progress && progress.memorized),
      read_at: progress ? progress.read_at : null,
    },
    siblings,
  });
});

router.post('/readings/:id/complete', (req, res) => {
  const memorized = Boolean(req.body?.memorized);
  const result = markReading(req.user.id, req.params.id, { memorized });
  if (!result) return res.status(404).json({ error: '短文不存在' });
  res.json(result);
});

router.get('/learn/next', (req, res) => {
  const userId = req.user.id;
  ensureStateRows(userId);
  const settings = getSettings(userId);
  const theme = getActiveTheme(userId);
  const stage = stageProgressPayload(userId, theme);
  const learnedToday = learnedTodayCount(userId, theme.id);
  if (learnedToday >= settings.daily_new_limit) {
    return res.json({
      done: true,
      reason: '今日新词已学完',
      ...stage,
    });
  }

  const word = db
    .prepare(
      `
    SELECT w.*, p.name AS pack_name, p.code AS pack_code, s.status
    FROM user_word_state s
    JOIN words w ON w.id = s.word_id
    JOIN packs p ON p.id = w.pack_id
    WHERE s.user_id = ? AND s.status = 'new' AND ${themePackSql('p')}
    ORDER BY w.week ASC, p.sort_order ASC, w.id ASC
    LIMIT 1
  `
    )
    .get(userId, theme.id);

  if (!word) {
    return res.json({
      done: true,
      reason: '当前主题新词已全部学完',
      ...stage,
    });
  }

  res.json({
    done: false,
    remaining: settings.daily_new_limit - learnedToday,
    ...stage,
    activeTheme: themePayload(theme),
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
  const theme = getActiveTheme(userId);
  if (learnedTodayCount(userId, theme.id) >= settings.daily_new_limit) {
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

  res.json({
    ok: true,
    state: next,
    ...stageProgressPayload(userId, theme),
  });
});

router.get('/review/next', (req, res) => {
  const userId = req.user.id;
  ensureStateRows(userId);
  const settings = getSettings(userId);
  const theme = getActiveTheme(userId);
  const reviewedToday = reviewedTodayCount(userId, theme.id);
  if (reviewedToday >= settings.daily_review_limit) {
    return res.json({
      done: true,
      reason: '今日复习上限已达',
      reviewedToday,
      dueCount: dueCount(userId, theme.id),
    });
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

      AND ${themePackSql('p')}
    ORDER BY s.due_at ASC
    LIMIT 1
  `
    )
    .get(userId, theme.id);

  const due = dueCount(userId, theme.id);

  if (!word) {
    return res.json({
      done: true,
      reason: '暂无到期复习',
      reviewedToday,
      dueCount: due,
    });
  }

  res.json({
    done: false,
    dueCount: due,
    reviewedToday,
    activeTheme: themePayload(theme),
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

  const theme = getActiveTheme(userId);
  res.json({
    ok: true,
    state: next,
    reviewedToday: reviewedTodayCount(userId, theme.id),
    dueCount: dueCount(userId, theme.id),
  });
});

router.get('/packs', (req, res) => {
  const userId = req.user.id;
  ensureStateRows(userId);
  const theme = getActiveTheme(userId);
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
    WHERE ${themePackSql('p')}
    GROUP BY p.id
    ORDER BY p.sort_order ASC
  `
    )
    .all(userId, theme.id);

  res.json({ packs, activeTheme: themePayload(theme) });
});

router.get('/words', (req, res) => {
  const userId = req.user.id;
  ensureStateRows(userId);
  const active = getActiveTheme(userId);

  const q = String(req.query.q || '').trim().toLowerCase();
  const pack = String(req.query.pack || '').trim();
  const week = Number(req.query.week) || 0;
  const status = String(req.query.status || '').trim();
  const themeParam = String(req.query.theme || 'active').trim();
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(100, Math.max(10, Number(req.query.limit) || 50));
  const offset = (page - 1) * limit;

  const where = [];
  const params = [];

  // Unified catalog: theme=all shows everything; default follows active theme
  if (themeParam === 'all') {
    // no theme filter
  } else if (themeParam && themeParam !== 'active') {
    where.push('t.code = ?');
    params.push(themeParam);
  } else {
    where.push('p.theme_id = ?');
    params.push(active.id);
  }

  if (q) {
    where.push('(lower(w.term) LIKE ? OR w.meaning_cn LIKE ? OR lower(w.example_en) LIKE ?)');
    const like = `%${q}%`;
    params.push(like, `%${q}%`, like);
  }
  if (pack) {
    where.push('p.code = ?');
    params.push(pack);
  }
  if (week >= 1 && week <= 12) {
    where.push('w.week = ?');
    params.push(week);
  }
  if (status === 'new' || status === 'learning' || status === 'review') {
    where.push("COALESCE(s.status, 'new') = ?");
    params.push(status);
  } else if (status === 'learned') {
    where.push("COALESCE(s.status, 'new') != 'new'");
  }

  const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';

  const total = db
    .prepare(
      `
    SELECT COUNT(*) AS c
    FROM words w
    JOIN packs p ON p.id = w.pack_id
    JOIN themes t ON t.id = p.theme_id
    LEFT JOIN user_word_state s ON s.word_id = w.id AND s.user_id = ?
    ${whereSql}
  `
    )
    .get(userId, ...params).c;

  const items = db
    .prepare(
      `
    SELECT
      w.id, w.term, w.phonetic, w.meaning_cn, w.example_en, w.example_cn,
      w.tags, w.week, p.code AS pack_code, p.name AS pack_name,
      t.code AS theme_code, t.name AS theme_name,
      COALESCE(s.status, 'new') AS status,
      s.repetitions, s.due_at
    FROM words w
    JOIN packs p ON p.id = w.pack_id
    JOIN themes t ON t.id = p.theme_id
    LEFT JOIN user_word_state s ON s.word_id = w.id AND s.user_id = ?
    ${whereSql}
    ORDER BY t.sort_order ASC, w.week ASC, p.sort_order ASC, lower(w.term) ASC
    LIMIT ? OFFSET ?
  `
    )
    .all(userId, ...params, limit, offset);

  const packs =
    themeParam === 'all'
      ? db
          .prepare(
            `
    SELECT p.code, p.name
    FROM packs p
    JOIN themes t ON t.id = p.theme_id
    ORDER BY t.sort_order ASC, p.sort_order ASC
  `
          )
          .all()
      : themeParam && themeParam !== 'active'
        ? db
            .prepare(
              `
    SELECT p.code, p.name
    FROM packs p
    JOIN themes t ON t.id = p.theme_id
    WHERE t.code = ?
    ORDER BY p.sort_order ASC
  `
            )
            .all(themeParam)
        : db
            .prepare(
              `
    SELECT p.code, p.name
    FROM packs p
    WHERE ${themePackSql('p')}
    ORDER BY p.sort_order ASC
  `
            )
            .all(active.id);

  res.json({
    items: items.map((row) => ({
      ...row,
      tags: (() => {
        try {
          return JSON.parse(row.tags || '[]');
        } catch {
          return [];
        }
      })(),
    })),
    total,
    page,
    limit,
    pages: Math.max(1, Math.ceil(total / limit)),
    packs,
    themes: listThemes(),
    activeTheme: themePayload(active),
    themeFilter: themeParam || 'active',
  });
});

router.get('/words/autofill', async (req, res) => {
  const term = String(req.query.term || req.query.q || '').trim();
  if (!term || term.length > 80) {
    return res.status(400).json({ error: '请输入要查询的英文词条' });
  }

  // Prefer existing catalog entry when available
  const local = db
    .prepare(
      `
    SELECT
      w.term, w.phonetic, w.meaning_cn, w.example_en, w.example_cn,
      p.name AS pack_name, p.code AS pack_code
    FROM words w
    JOIN packs p ON p.id = w.pack_id
    WHERE lower(w.term) = lower(?)
    ORDER BY w.id ASC
    LIMIT 1
  `
    )
    .get(term);

  if (local) {
    return res.json({
      ok: true,
      source: 'local',
      alreadyInCatalog: true,
      suggestion: {
        term: local.term,
        phonetic: local.phonetic || '',
        meaning_cn: local.meaning_cn || '',
        example_en: local.example_en || '',
        example_cn: local.example_cn || '',
        pack_code: local.pack_code,
        pack_name: local.pack_name,
      },
    });
  }

  try {
    const suggestion = await lookupWordOnline(term, { translate: true });
    if (!suggestion) {
      return res.status(404).json({ error: '未查到可用释义，请手动填写' });
    }
    res.json({
      ok: true,
      source: suggestion.source,
      alreadyInCatalog: false,
      suggestion: {
        term: suggestion.term,
        phonetic: suggestion.phonetic || '',
        meaning_cn: suggestion.meaning_cn || '',
        example_en: suggestion.example_en || '',
        example_cn: suggestion.example_cn || '',
      },
    });
  } catch (err) {
    res.status(502).json({ error: err.message || '联网查询失败' });
  }
});

router.post('/words', async (req, res) => {
  const userId = req.user.id;
  const body = req.body || {};
  const term = String(body.term || '').trim();
  let meaning_cn = String(body.meaning_cn || '').trim();
  const packCode = String(body.pack || body.pack_code || 'biz_comms').trim();
  const week = Math.min(12, Math.max(1, Number(body.week) || 1));
  let phonetic = String(body.phonetic || '').trim();
  let example_en = String(body.example_en || '').trim();
  let example_cn = String(body.example_cn || '').trim();

  if (!term || term.length > 200) {
    return res.status(400).json({ error: '请填写有效英文词条（1–200 字符）' });
  }

  const pack = db.prepare('SELECT id, code, name FROM packs WHERE code = ?').get(packCode);
  if (!pack) {
    return res.status(400).json({ error: '词包不存在' });
  }

  const existing = db
    .prepare(
      'SELECT id FROM words WHERE pack_id = ? AND lower(term) = lower(?)'
    )
    .get(pack.id, term);
  if (existing) {
    return res.status(409).json({ error: '该词包下已有相同词条' });
  }

  // Auto-fill meaning / examples / phonetic when left blank
  if (!meaning_cn || !example_en || !phonetic) {
    try {
      const suggestion = await lookupWordOnline(term, { translate: true });
      if (suggestion) {
        if (!meaning_cn) meaning_cn = suggestion.meaning_cn || '';
        if (!phonetic) phonetic = suggestion.phonetic || '';
        if (!example_en) {
          example_en = suggestion.example_en || '';
          example_cn = example_cn || suggestion.example_cn || '';
        } else if (!example_cn && suggestion.example_cn) {
          example_cn = suggestion.example_cn;
        }
      }
    } catch {
      /* continue with partial data */
    }
  }

  if (!meaning_cn || meaning_cn.length > 500) {
    return res.status(400).json({
      error: '未能自动获取中文释义，请手动填写后再保存',
    });
  }

  if (!example_en || isWeakExample(example_en, term)) {
    try {
      const resolved = await resolveExample(term, meaning_cn);
      if (resolved?.example_en) {
        example_en = resolved.example_en;
        if (!example_cn) example_cn = resolved.example_cn;
      }
    } catch {
      /* fallback below */
    }
  }
  if (!example_en) {
    const fb = await resolveExample(term, meaning_cn, { allowLocal: true });
    example_en = fb.example_en;
    example_cn = example_cn || fb.example_cn;
  }
  if (!example_cn) {
    example_cn = `（例句）请结合释义「${meaning_cn}」理解。`;
  }

  const tags = Array.isArray(body.tags)
    ? body.tags
    : ['manual', 'user'];

  const info = db
    .prepare(
      `
    INSERT INTO words (pack_id, term, phonetic, meaning_cn, example_en, example_cn, tags, week)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `
    )
    .run(
      pack.id,
      term,
      phonetic,
      meaning_cn,
      example_en,
      example_cn,
      JSON.stringify(tags),
      week
    );

  const wordId = info.lastInsertRowid;

  // Attach to all users so it enters everyone's learning queue
  db.prepare(
    `
    INSERT OR IGNORE INTO user_word_state (user_id, word_id, status)
    SELECT id, ?, 'new' FROM users
  `
  ).run(wordId);

  ensureStateRows(userId);

  const word = db
    .prepare(
      `
    SELECT
      w.id, w.term, w.phonetic, w.meaning_cn, w.example_en, w.example_cn,
      w.tags, w.week, p.code AS pack_code, p.name AS pack_name,
      'new' AS status
    FROM words w
    JOIN packs p ON p.id = w.pack_id
    WHERE w.id = ?
  `
    )
    .get(wordId);

  res.status(201).json({
    word: {
      ...word,
      tags: (() => {
        try {
          return JSON.parse(word.tags || '[]');
        } catch {
          return [];
        }
      })(),
    },
  });
});

router.post('/words/:id/refresh-example', async (req, res) => {
  const wordId = Number(req.params.id);
  if (!Number.isFinite(wordId) || wordId <= 0) {
    return res.status(400).json({ error: '无效词条 ID' });
  }

  const word = db
    .prepare(
      `
    SELECT
      w.id, w.term, w.meaning_cn, w.example_en, w.example_cn,
      w.phonetic, w.tags, w.week, p.code AS pack_code, p.name AS pack_name
    FROM words w
    JOIN packs p ON p.id = w.pack_id
    WHERE w.id = ?
  `
    )
    .get(wordId);
  if (!word) return res.status(404).json({ error: '词条不存在' });

  const force = Boolean(req.body?.force);
  if (!force && !isWeakExample(word.example_en, word.term)) {
    return res.json({
      ok: true,
      skipped: true,
      reason: '当前例句已可用；如需强制更换请传 force=true',
      word,
    });
  }

  try {
    const resolved = await resolveExample(word.term, word.meaning_cn, {
      allowLocal: true,
    });
    if (!resolved?.example_en) {
      return res.status(502).json({ error: '未能获取可用例句' });
    }

    db.prepare(
      'UPDATE words SET example_en = ?, example_cn = ? WHERE id = ?'
    ).run(resolved.example_en, resolved.example_cn, wordId);

    const updated = db
      .prepare(
        `
      SELECT
        w.id, w.term, w.phonetic, w.meaning_cn, w.example_en, w.example_cn,
        w.tags, w.week, p.code AS pack_code, p.name AS pack_name
      FROM words w
      JOIN packs p ON p.id = w.pack_id
      WHERE w.id = ?
    `
      )
      .get(wordId);

    res.json({
      ok: true,
      source: resolved.source,
      word: updated,
    });
  } catch (err) {
    res.status(502).json({
      error: err.message || '联网获取例句失败',
    });
  }
});

router.patch('/words/:id', (req, res) => {
  const wordId = Number(req.params.id);
  if (!Number.isFinite(wordId) || wordId <= 0) {
    return res.status(400).json({ error: '无效词条 ID' });
  }

  const existing = db
    .prepare(
      `
    SELECT
      w.id, w.term, w.phonetic, w.meaning_cn, w.example_en, w.example_cn,
      w.tags, w.week, p.code AS pack_code, p.name AS pack_name
    FROM words w
    JOIN packs p ON p.id = w.pack_id
    WHERE w.id = ?
  `
    )
    .get(wordId);
  if (!existing) return res.status(404).json({ error: '词条不存在' });

  const body = req.body || {};
  const meaning_cn =
    body.meaning_cn !== undefined
      ? String(body.meaning_cn || '').trim()
      : existing.meaning_cn;
  const example_en =
    body.example_en !== undefined
      ? String(body.example_en || '').trim()
      : existing.example_en;
  const example_cn =
    body.example_cn !== undefined
      ? String(body.example_cn || '').trim()
      : existing.example_cn;
  const phonetic =
    body.phonetic !== undefined
      ? String(body.phonetic || '').trim()
      : existing.phonetic;

  if (!meaning_cn || meaning_cn.length > 500) {
    return res.status(400).json({ error: '请填写有效中文释义（1–500 字）' });
  }
  if (!example_en || example_en.length > 800) {
    return res.status(400).json({ error: '请填写有效英文例句' });
  }
  if (example_cn.length > 800) {
    return res.status(400).json({ error: '中文例句过长' });
  }
  if (phonetic.length > 80) {
    return res.status(400).json({ error: '音标过长' });
  }

  const tx = db.transaction(() => {
    db.prepare(
      `
      UPDATE words
      SET meaning_cn = ?, example_en = ?, example_cn = ?, phonetic = ?
      WHERE id = ?
    `
    ).run(meaning_cn, example_en, example_cn, phonetic, wordId);

    // Keep notebook gloss in sync for the same term
    db.prepare(
      `
      UPDATE user_notebook
      SET meaning_cn = ?
      WHERE lower(term) = lower(?)
    `
    ).run(meaning_cn, existing.term);
  });
  tx();

  const word = db
    .prepare(
      `
    SELECT
      w.id, w.term, w.phonetic, w.meaning_cn, w.example_en, w.example_cn,
      w.tags, w.week, p.code AS pack_code, p.name AS pack_name
    FROM words w
    JOIN packs p ON p.id = w.pack_id
    WHERE w.id = ?
  `
    )
    .get(wordId);

  res.json({ ok: true, word });
});

router.delete('/words/:id', (req, res) => {
  const wordId = Number(req.params.id);
  if (!Number.isFinite(wordId) || wordId <= 0) {
    return res.status(400).json({ error: '无效词条 ID' });
  }

  const word = db
    .prepare(
      `
    SELECT w.id, w.term, p.code AS pack_code, p.name AS pack_name
    FROM words w
    JOIN packs p ON p.id = w.pack_id
    WHERE w.id = ?
  `
    )
    .get(wordId);
  if (!word) {
    return res.status(404).json({ error: '词条不存在' });
  }

  const tx = db.transaction(() => {
    // Notebook stores free-text terms (no FK); clean matching favorites.
    db.prepare(
      'DELETE FROM user_notebook WHERE lower(term) = lower(?)'
    ).run(word.term);
    const info = db.prepare('DELETE FROM words WHERE id = ?').run(wordId);
    return info.changes;
  });

  const removed = tx();
  if (!removed) {
    return res.status(404).json({ error: '词条不存在' });
  }

  res.json({
    ok: true,
    id: word.id,
    term: word.term,
    pack_code: word.pack_code,
    pack_name: word.pack_name,
  });
});

router.get('/lookup', (req, res) => {
  const q = String(req.query.q || '').trim();
  if (!q || q.length > 80) {
    return res.status(400).json({ error: '查询词无效' });
  }
  const lower = q.toLowerCase();

  const exact = db
    .prepare(
      `
    SELECT w.term, w.meaning_cn, w.phonetic, w.week, p.name AS pack_name
    FROM words w
    JOIN packs p ON p.id = w.pack_id
    WHERE lower(w.term) = ?
    LIMIT 1
  `
    )
    .get(lower);

  if (exact) {
    const inNotebook = Boolean(
      db
        .prepare(
          'SELECT id FROM user_notebook WHERE user_id = ? AND lower(term) = lower(?)'
        )
        .get(req.user.id, exact.term)
    );
    return res.json({
      found: true,
      match: exact,
      matches: [exact],
      inNotebook,
    });
  }

  // Phrase entries that contain this word as a whole token
  const related = db
    .prepare(
      `
    SELECT w.term, w.meaning_cn, w.phonetic, w.week, p.name AS pack_name
    FROM words w
    JOIN packs p ON p.id = w.pack_id
    WHERE lower(w.term) LIKE ?
       OR lower(w.term) LIKE ?
       OR lower(w.term) LIKE ?
    ORDER BY length(w.term) ASC
    LIMIT 5
  `
    )
    .all(`${lower} %`, `% ${lower}`, `% ${lower} %`);

  if (related.length) {
    const inNotebook = Boolean(
      db
        .prepare(
          'SELECT id FROM user_notebook WHERE user_id = ? AND lower(term) = lower(?)'
        )
        .get(req.user.id, related[0].term)
    );
    return res.json({
      found: true,
      match: related[0],
      matches: related,
      inNotebook,
    });
  }

  const inNotebook = Boolean(
    db
      .prepare(
        'SELECT id FROM user_notebook WHERE user_id = ? AND lower(term) = lower(?)'
      )
      .get(req.user.id, q)
  );
  res.json({ found: false, match: null, matches: [], query: q, inNotebook });
});

router.get('/notebook', (req, res) => {
  const q = String(req.query.q || '').trim().toLowerCase();
  let rows;
  if (q) {
    rows = db
      .prepare(
        `
      SELECT id, term, meaning_cn, pack_name, source_word, created_at
      FROM user_notebook
      WHERE user_id = ?
        AND (lower(term) LIKE ? OR lower(meaning_cn) LIKE ?)
      ORDER BY datetime(created_at) DESC
    `
      )
      .all(req.user.id, `%${q}%`, `%${q}%`);
  } else {
    rows = db
      .prepare(
        `
      SELECT id, term, meaning_cn, pack_name, source_word, created_at
      FROM user_notebook
      WHERE user_id = ?
      ORDER BY datetime(created_at) DESC
    `
      )
      .all(req.user.id);
  }
  res.json({ items: rows, total: rows.length });
});

router.post('/notebook', (req, res) => {
  const term = String(req.body?.term || '').trim();
  const meaning_cn = String(req.body?.meaning_cn || '').trim();
  const pack_name = String(req.body?.pack_name || '').trim();
  const source_word = String(req.body?.source_word || term).trim();
  if (!term) return res.status(400).json({ error: '缺少单词' });

  const existing = db
    .prepare(
      'SELECT id FROM user_notebook WHERE user_id = ? AND lower(term) = lower(?)'
    )
    .get(req.user.id, term);
  if (existing) {
    return res.json({ ok: true, already: true, id: existing.id });
  }

  const info = db
    .prepare(
      `
    INSERT INTO user_notebook (user_id, term, meaning_cn, pack_name, source_word)
    VALUES (?, ?, ?, ?, ?)
  `
    )
    .run(req.user.id, term, meaning_cn, pack_name, source_word);

  res.json({ ok: true, already: false, id: info.lastInsertRowid });
});

router.delete('/notebook/by-term/:term', (req, res) => {
  const term = decodeURIComponent(req.params.term || '').trim();
  if (!term) return res.status(400).json({ error: '缺少单词' });
  const info = db
    .prepare(
      'DELETE FROM user_notebook WHERE user_id = ? AND lower(term) = lower(?)'
    )
    .run(req.user.id, term);
  res.json({ ok: true, removed: info.changes > 0 });
});

router.delete('/notebook/:id', (req, res) => {
  const id = Number(req.params.id);
  const info = db
    .prepare('DELETE FROM user_notebook WHERE id = ? AND user_id = ?')
    .run(id, req.user.id);
  if (!info.changes) return res.status(404).json({ error: '生词不存在' });
  res.json({ ok: true });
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
