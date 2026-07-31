'use strict';

const crypto = require('crypto');
const express = require('express');
const db = require('../db');
const { authRequired } = require('../middleware/auth');
const { getActiveTheme, themePackSql } = require('../themes');

const router = express.Router();
router.use(authRequired);

const VALID_TYPES = [
  'en2cn',
  'cn2en',
  'write_word',
  'write_sentence',
  'fill_blank',
];

function ensureStateRows(userId) {
  db.prepare(
    `
    INSERT OR IGNORE INTO user_word_state (user_id, word_id, status)
    SELECT ?, id, 'new' FROM words
  `
  ).run(userId);
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickDistractors(pool, correct, key, n = 3) {
  const correctVal = String(correct[key] || '')
    .trim()
    .toLowerCase();
  const candidates = shuffle(
    pool.filter(
      (w) => String(w[key] || '').trim().toLowerCase() !== correctVal
    )
  );
  const out = [];
  const seen = new Set([correctVal]);
  for (const c of candidates) {
    const v = String(c[key] || '').trim();
    const low = v.toLowerCase();
    if (!v || seen.has(low)) continue;
    seen.add(low);
    out.push(v);
    if (out.length >= n) break;
  }
  return out;
}

function escapeRegExp(s) {
  return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Replace term in example with a blank; return null if term not found. */
function blankOutTerm(example, term) {
  const ex = String(example || '').trim();
  const t = String(term || '').trim();
  if (!ex || !t) return null;
  const re = new RegExp(escapeRegExp(t), 'i');
  if (!re.test(ex)) return null;
  const blank = t.includes(' ') ? '______________' : '________';
  return ex.replace(re, blank);
}

function loadPool(userId, { scope, week, pack, themeId }) {
  const where = [`${themePackSql('p')}`];
  const params = [userId, themeId];

  if (scope === 'learned') {
    where.push("COALESCE(s.status, 'new') != 'new'");
  } else if (scope === 'week') {
    const w = Math.min(12, Math.max(1, Number(week) || 1));
    where.push('w.week = ?');
    params.push(w);
  } else if (scope === 'pack') {
    where.push('p.code = ?');
    params.push(String(pack || 'biz_comms'));
  }

  const whereSql = `WHERE ${where.join(' AND ')}`;

  return db
    .prepare(
      `
    SELECT
      w.id, w.term, w.meaning_cn, w.example_en, w.example_cn, w.week,
      p.code AS pack_code, p.name AS pack_name,
      COALESCE(s.status, 'new') AS status
    FROM words w
    JOIN packs p ON p.id = w.pack_id
    LEFT JOIN user_word_state s ON s.word_id = w.id AND s.user_id = ?
    ${whereSql}
  `
    )
    .all(...params)
    .filter((w) => w.term && w.meaning_cn && w.term.length <= 120);
}

function baseMeta(word) {
  return {
    wordId: word.id,
    term: word.term,
    meaning_cn: word.meaning_cn,
    example_en: word.example_en || '',
    example_cn: word.example_cn || '',
    pack_name: word.pack_name,
    week: word.week,
  };
}

function makeChoiceEn2cn(word, pool, id) {
  const distractors = pickDistractors(pool, word, 'meaning_cn', 3);
  while (distractors.length < 3) {
    distractors.push(`释义选项 ${distractors.length + 1}`);
  }
  return {
    id,
    type: 'en2cn',
    input: 'choice',
    prompt: word.term,
    promptLabel: '选择正确的中文释义',
    hint: '',
    options: shuffle([word.meaning_cn, ...distractors.slice(0, 3)]),
    answer: word.meaning_cn,
    ...baseMeta(word),
  };
}

function makeChoiceCn2en(word, pool, id) {
  const distractors = pickDistractors(pool, word, 'term', 3);
  while (distractors.length < 3) {
    distractors.push(`option_${distractors.length}`);
  }
  return {
    id,
    type: 'cn2en',
    input: 'choice',
    prompt: word.meaning_cn,
    promptLabel: '选择正确的英文词条',
    hint: '',
    options: shuffle([word.term, ...distractors.slice(0, 3)]),
    answer: word.term,
    ...baseMeta(word),
  };
}

function makeWriteWord(word, id) {
  return {
    id,
    type: 'write_word',
    input: 'text',
    prompt: word.meaning_cn,
    promptLabel: '根据中文默写英文词条',
    hint: '',
    placeholder: '输入英文单词或短语',
    answer: word.term,
    ...baseMeta(word),
  };
}

function makeWriteSentence(word, id) {
  return {
    id,
    type: 'write_sentence',
    input: 'textarea',
    prompt: word.example_cn || word.meaning_cn,
    promptLabel: word.example_cn
      ? '根据中文默写英文整句'
      : '根据释义默写英文例句',
    hint: '',
    placeholder: '输入完整英文例句',
    answer: word.example_en,
    ...baseMeta(word),
  };
}

function makeFillBlank(word, id) {
  const cloze = blankOutTerm(word.example_en, word.term);
  return {
    id,
    type: 'fill_blank',
    input: 'text',
    prompt: cloze,
    promptLabel: '根据语境填入空缺英文',
    hint: word.meaning_cn,
    placeholder: '填入空缺单词或短语',
    answer: word.term,
    ...baseMeta(word),
  };
}

function buildQuestions(pool, count, types) {
  const usable = pool.filter((w) => w.meaning_cn.trim().length > 0);
  if (usable.length < 3) {
    return {
      error: '可选词太少（至少需要 3 个有释义的词），请扩大范围或先学一些词。',
    };
  }

  let typeList =
    Array.isArray(types) && types.length
      ? types.filter((t) => VALID_TYPES.includes(t))
      : ['en2cn', 'cn2en', 'fill_blank', 'write_word'];
  if (!typeList.length) {
    typeList = ['en2cn', 'cn2en', 'fill_blank', 'write_word'];
  }

  const needChoice = typeList.some((t) => t === 'en2cn' || t === 'cn2en');
  if (needChoice && usable.length < 4) {
    return {
      error: '选择题需要至少 4 个词作干扰项，请扩大范围或先学一些词。',
    };
  }

  const sentencePool = usable.filter(
    (w) =>
      w.example_en &&
      String(w.example_en).trim().length >= 12 &&
      String(w.example_en).trim().length <= 180
  );

  const clozePool = usable.filter((w) => {
    const cloze = blankOutTerm(w.example_en, w.term);
    return (
      cloze &&
      String(w.example_en).trim().length >= 12 &&
      String(w.example_en).trim().length <= 180
    );
  });

  if (typeList.includes('write_sentence') && sentencePool.length === 0) {
    typeList = typeList.filter((t) => t !== 'write_sentence');
  }
  if (typeList.includes('fill_blank') && clozePool.length === 0) {
    typeList = typeList.filter((t) => t !== 'fill_blank');
  }
  if (!typeList.length) {
    return {
      error:
        '当前范围缺少可用题型材料。请换范围，或勾选「英选中 / 中选英 / 默写单词」。',
    };
  }

  const n = Math.min(Math.max(5, Number(count) || 10), 50);
  const words = shuffle(usable);
  const sentences = shuffle(sentencePool);
  const clozeWords = shuffle(clozePool);
  let wi = 0;
  let si = 0;
  let ci = 0;
  const usedWordIds = new Set();
  const questions = [];

  for (let i = 0; i < n; i += 1) {
    let type = typeList[i % typeList.length];
    const id = `q${i + 1}`;

    if (type === 'write_sentence') {
      if (si < sentences.length) {
        const word = sentences[si];
        si += 1;
        usedWordIds.add(word.id);
        questions.push(makeWriteSentence(word, id));
        continue;
      }
      type = typeList.find((t) => t !== 'write_sentence') || 'write_word';
    }

    if (type === 'fill_blank') {
      if (ci < clozeWords.length) {
        const word = clozeWords[ci];
        ci += 1;
        usedWordIds.add(word.id);
        questions.push(makeFillBlank(word, id));
        continue;
      }
      type = typeList.find((t) => t !== 'fill_blank') || 'write_word';
    }

    let word = null;
    for (let k = 0; k < words.length; k += 1) {
      const candidate = words[(wi + k) % words.length];
      if (!usedWordIds.has(candidate.id) || usedWordIds.size >= words.length) {
        word = candidate;
        wi = (wi + k + 1) % words.length;
        break;
      }
    }
    if (!word) word = words[wi % words.length];
    usedWordIds.add(word.id);

    if (type === 'cn2en') {
      questions.push(makeChoiceCn2en(word, usable, id));
    } else if (type === 'en2cn') {
      questions.push(makeChoiceEn2cn(word, usable, id));
    } else {
      questions.push(makeWriteWord(word, id));
    }
  }

  return { questions };
}

function publicQuestion(q) {
  return {
    id: q.id,
    type: q.type,
    input: q.input || 'text',
    prompt: q.prompt,
    promptLabel: q.promptLabel,
    hint: q.hint || '',
    placeholder: q.placeholder || '',
    options: q.input === 'choice' ? q.options || [] : undefined,
  };
}

function normalizeText(s, mode) {
  let t = String(s || '')
    .trim()
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/\s+/g, ' ');
  if (mode === 'sentence') {
    t = t
      .replace(/[.,!?;:]+$/g, '')
      .replace(/[^\w\s'-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  } else {
    t = t.replace(/[.,!?;:]+$/g, '').trim();
  }
  return t;
}

function gradeAnswer(q, givenRaw) {
  const given = String(givenRaw ?? '').trim();
  if (!given) return { correct: false, score: 0 };

  if (q.input === 'choice' || q.type === 'en2cn' || q.type === 'cn2en') {
    const ans = String(q.answer || '').trim();
    const ok = given === ans;
    return { correct: ok, score: ok ? 1 : 0 };
  }

  if (q.type === 'write_sentence') {
    const ans = normalizeText(q.answer, 'sentence');
    const got = normalizeText(given, 'sentence');
    if (got === ans) return { correct: true, score: 1 };

    const aw = ans.split(' ').filter(Boolean);
    const gw = got.split(' ').filter(Boolean);
    if (!aw.length) return { correct: false, score: 0 };

    let hit = 0;
    const used = new Set();
    for (const w of gw) {
      const idx = aw.findIndex((x, i) => x === w && !used.has(i));
      if (idx >= 0) {
        used.add(idx);
        hit += 1;
      }
    }
    const ratio = hit / aw.length;
    const lenOk =
      Math.abs(aw.length - gw.length) <= Math.max(2, Math.floor(aw.length * 0.2));
    if (ratio >= 0.85 && lenOk) return { correct: true, score: 1 };
    if (ratio >= 0.6 && lenOk) return { correct: false, score: 0.5 };
    return { correct: false, score: 0 };
  }

  // write_word / fill_blank
  const ans = normalizeText(q.answer, 'word');
  const got = normalizeText(given, 'word');
  return { correct: got === ans, score: got === ans ? 1 : 0 };
}

router.get('/exam/meta', (req, res) => {
  const userId = req.user.id;
  ensureStateRows(userId);
  const theme = getActiveTheme(userId);
  const packs = db
    .prepare(
      `
    SELECT code, name FROM packs
    WHERE ${themePackSql('packs')}
    ORDER BY sort_order ASC
  `
    )
    .all(theme.id);
  const learned = db
    .prepare(
      `
    SELECT COUNT(*) AS c
    FROM user_word_state s
    JOIN words w ON w.id = s.word_id
    JOIN packs p ON p.id = w.pack_id
    WHERE s.user_id = ? AND s.status != 'new' AND ${themePackSql('p')}
  `
    )
    .get(userId, theme.id).c;
  const total = db
    .prepare(
      `
    SELECT COUNT(*) AS c FROM words w
    JOIN packs p ON p.id = w.pack_id
    WHERE ${themePackSql('p')}
  `
    )
    .get(theme.id).c;
  res.json({
    packs,
    learned,
    total,
    activeTheme: {
      id: theme.id,
      code: theme.code,
      name: theme.name,
    },
    types: [
      { id: 'en2cn', label: '英选中', kind: 'choice' },
      { id: 'cn2en', label: '中选英', kind: 'choice' },
      { id: 'fill_blank', label: '填空题', kind: 'write' },
      { id: 'write_word', label: '默写单词', kind: 'write' },
      { id: 'write_sentence', label: '默写句子', kind: 'write' },
    ],
  });
});

router.get('/exam/history', (req, res) => {
  const rows = db
    .prepare(
      `
    SELECT id, score, total, created_at, submitted_at, config_json
    FROM exam_sessions
    WHERE user_id = ? AND submitted_at IS NOT NULL
    ORDER BY submitted_at DESC
    LIMIT 20
  `
    )
    .all(req.user.id);

  res.json({
    items: rows.map((r) => ({
      id: r.id,
      score: r.score,
      total: r.total,
      percent: r.total ? Math.round((r.score / r.total) * 100) : 0,
      created_at: r.created_at,
      submitted_at: r.submitted_at,
      config: (() => {
        try {
          return JSON.parse(r.config_json || '{}');
        } catch {
          return {};
        }
      })(),
    })),
  });
});

router.post('/exam/start', (req, res) => {
  const userId = req.user.id;
  ensureStateRows(userId);

  const body = req.body || {};
  const scope = ['learned', 'week', 'pack', 'all'].includes(body.scope)
    ? body.scope
    : 'learned';
  const count = Number(body.count) || 10;
  const week = Number(body.week) || 1;
  const pack = String(body.pack || 'biz_comms');
  let types = body.types;
  if (Array.isArray(types)) {
    types = types.filter((t) => VALID_TYPES.includes(t));
  }
  if (!types || !types.length) {
    types = ['en2cn', 'cn2en', 'fill_blank', 'write_word'];
  }

  const theme = getActiveTheme(userId);
  const pool = loadPool(userId, { scope, week, pack, themeId: theme.id });
  const built = buildQuestions(pool, count, types);
  if (built.error) return res.status(400).json({ error: built.error });

  const id = crypto.randomUUID();
  const config = {
    scope,
    count: built.questions.length,
    week,
    pack,
    types,
    theme: theme.code,
  };

  db.prepare(
    `
    INSERT INTO exam_sessions (id, user_id, config_json, questions_json, total)
    VALUES (?, ?, ?, ?, ?)
  `
  ).run(
    id,
    userId,
    JSON.stringify(config),
    JSON.stringify(built.questions),
    built.questions.length
  );

  res.status(201).json({
    examId: id,
    config,
    questions: built.questions.map(publicQuestion),
  });
});

router.get('/exam/:id', (req, res) => {
  const row = db
    .prepare('SELECT * FROM exam_sessions WHERE id = ? AND user_id = ?')
    .get(req.params.id, req.user.id);
  if (!row) return res.status(404).json({ error: '考试不存在' });

  const questions = JSON.parse(row.questions_json);
  if (row.submitted_at) {
    return res.json({
      examId: row.id,
      submitted: true,
      score: row.score,
      total: row.total,
      percent: row.total ? Math.round((row.score / row.total) * 100) : 0,
      config: JSON.parse(row.config_json || '{}'),
      result: JSON.parse(row.result_json || '{}'),
      submitted_at: row.submitted_at,
    });
  }

  res.json({
    examId: row.id,
    submitted: false,
    config: JSON.parse(row.config_json || '{}'),
    questions: questions.map(publicQuestion),
  });
});

router.post('/exam/:id/submit', (req, res) => {
  const userId = req.user.id;
  const row = db
    .prepare('SELECT * FROM exam_sessions WHERE id = ? AND user_id = ?')
    .get(req.params.id, userId);
  if (!row) return res.status(404).json({ error: '考试不存在' });
  if (row.submitted_at) {
    return res.status(400).json({ error: '该场考试已交卷' });
  }

  const questions = JSON.parse(row.questions_json);
  const answers = req.body?.answers || {};
  let score = 0;
  const items = questions.map((q) => {
    const given = String(answers[q.id] ?? '').trim();
    const graded = gradeAnswer(q, given);
    score += graded.score;
    return {
      id: q.id,
      type: q.type,
      input: q.input,
      prompt: q.prompt,
      promptLabel: q.promptLabel,
      hint: q.hint || '',
      answer: q.answer,
      given,
      correct: graded.correct,
      partial: graded.score > 0 && !graded.correct,
      score: graded.score,
      term: q.term,
      meaning_cn: q.meaning_cn,
      pack_name: q.pack_name,
      week: q.week,
      wordId: q.wordId,
    };
  });

  const wrong = items.filter((i) => !i.correct);
  const result = {
    items,
    wrong,
    wrongCount: wrong.length,
  };

  const scoreRounded = Math.round(score * 10) / 10;

  db.prepare(
    `
    UPDATE exam_sessions
    SET submitted_at = datetime('now'), score = ?, total = ?, result_json = ?
    WHERE id = ? AND user_id = ?
  `
  ).run(scoreRounded, questions.length, JSON.stringify(result), row.id, userId);

  res.json({
    examId: row.id,
    score: scoreRounded,
    total: questions.length,
    percent: questions.length
      ? Math.round((score / questions.length) * 100)
      : 0,
    result,
  });
});

module.exports = router;
