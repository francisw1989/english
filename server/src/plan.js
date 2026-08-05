'use strict';

const path = require('path');
const fs = require('fs');
const db = require('./db');
const { getReadingProgressMap, listReadingsForUser } = require('./readings');

const PLANS_DIR = path.join(__dirname, '..', '..', 'data', 'plans');
const LEGACY_PLAN = path.join(__dirname, '..', '..', 'data', 'plan.json');

function planPathForTheme(themeCode) {
  return path.join(PLANS_DIR, `${themeCode}.json`);
}

function hasPlan(themeCode) {
  return fs.existsSync(planPathForTheme(themeCode));
}

function loadPlanMeta(themeCode = 'power_sales') {
  const themed = planPathForTheme(themeCode);
  if (fs.existsSync(themed)) {
    return JSON.parse(fs.readFileSync(themed, 'utf8'));
  }
  // Legacy fallback for older installs
  if (themeCode === 'power_sales' && fs.existsSync(LEGACY_PLAN)) {
    const legacy = JSON.parse(fs.readFileSync(LEGACY_PLAN, 'utf8'));
    return {
      ...legacy,
      themeCode: 'power_sales',
      title: legacy.title || '12 阶段学习计划',
      subtitle:
        legacy.subtitle ||
        '分阶段背词 + 短文/客户对话融会贯通。学新词按阶段推进（不必一周内学完），用完整句子与场景对话练开口。',
      features: { readings: true },
    };
  }
  return null;
}

/**
 * @param {number} userId
 * @param {{ id: number, code: string, name?: string } | null} theme
 */
function getPlanProgress(userId, theme = null) {
  const themeCode = theme?.code || 'power_sales';
  const themeId = theme?.id || null;
  const meta = loadPlanMeta(themeCode);
  if (!meta || !Array.isArray(meta.weeks) || !meta.weeks.length) {
    return null;
  }

  const includeReadings = Boolean(meta.features?.readings);
  const readingProgress = includeReadings ? getReadingProgressMap(userId) : new Map();
  const readingsMeta = includeReadings ? listReadingsForUser(userId) : [];

  const rows = themeId
    ? db
        .prepare(
          `
    SELECT
      w.week AS week,
      COUNT(w.id) AS total,
      SUM(CASE WHEN s.status IS NOT NULL AND s.status != 'new' THEN 1 ELSE 0 END) AS learned,
      SUM(CASE WHEN s.status = 'review' AND s.repetitions >= 2 THEN 1 ELSE 0 END) AS mastered
    FROM words w
    JOIN packs p ON p.id = w.pack_id
    LEFT JOIN user_word_state s ON s.word_id = w.id AND s.user_id = ?
    WHERE p.theme_id = ?
    GROUP BY w.week
    ORDER BY w.week ASC
  `
        )
        .all(userId, themeId)
    : db
        .prepare(
          `
    SELECT
      w.week AS week,
      COUNT(w.id) AS total,
      SUM(CASE WHEN s.status IS NOT NULL AND s.status != 'new' THEN 1 ELSE 0 END) AS learned,
      SUM(CASE WHEN s.status = 'review' AND s.repetitions >= 2 THEN 1 ELSE 0 END) AS mastered
    FROM words w
    LEFT JOIN user_word_state s ON s.word_id = w.id AND s.user_id = ?
    GROUP BY w.week
    ORDER BY w.week ASC
  `
        )
        .all(userId);

  const byWeek = new Map(rows.map((r) => [r.week, r]));

  const weeks = meta.weeks.map((w) => {
    const stats = byWeek.get(w.week) || { total: 0, learned: 0, mastered: 0 };
    const total = Number(stats.total) || 0;
    const learned = Number(stats.learned) || 0;
    const mastered = Number(stats.mastered) || 0;
    let status = 'locked';
    if (total === 0) status = 'pending_seed';
    else if (learned >= total) status = 'completed';
    else if (learned > 0) status = 'in_progress';
    else status = 'not_started';

    const weekReadings = includeReadings
      ? readingsMeta
          .filter((r) => r.week === w.week)
          .map((r) => {
            const rp = readingProgress.get(r.id);
            return {
              id: r.id,
              kind: r.kind,
              title: r.title,
              title_cn: r.title_cn,
              summary: r.summary,
              read: Boolean(rp),
              memorized: Boolean(rp && rp.memorized),
            };
          })
      : [];

    const primary =
      weekReadings.find((r) => r.kind === 'article') || weekReadings[0] || null;

    return {
      week: w.week,
      title: w.title,
      theme: w.theme,
      focus: w.focus,
      total,
      learned,
      mastered,
      remaining: Math.max(0, total - learned),
      percent: total ? Math.round((learned / total) * 100) : 0,
      status,
      reading: primary,
      readings: weekReadings,
    };
  });

  const current =
    weeks.find((w) => w.status === 'in_progress' || w.status === 'not_started') ||
    weeks[weeks.length - 1];

  const totals = {
    targetWords: meta.targetWords,
    catalogWords: weeks.reduce((s, w) => s + w.total, 0),
    learned: weeks.reduce((s, w) => s + w.learned, 0),
    mastered: weeks.reduce((s, w) => s + w.mastered, 0),
    readingsRead: readingsMeta.filter((r) => r.read).length,
    readingsTotal: readingsMeta.length,
  };

  return {
    supported: true,
    themeCode,
    title: meta.title || '学习计划',
    subtitle: meta.subtitle || '',
    features: {
      readings: includeReadings,
    },
    targetWords: meta.targetWords,
    dailyNewDefault: meta.dailyNewDefault,
    currentWeek: current ? current.week : 1,
    current,
    weeks,
    totals,
  };
}

module.exports = {
  hasPlan,
  loadPlanMeta,
  getPlanProgress,
};
