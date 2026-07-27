const path = require('path');
const fs = require('fs');
const db = require('./db');
const { getReadingProgressMap, listReadingsForUser } = require('./readings');

function loadPlanMeta() {
  const planPath = path.join(__dirname, '..', '..', 'data', 'plan.json');
  return JSON.parse(fs.readFileSync(planPath, 'utf8'));
}

function getPlanProgress(userId) {
  const meta = loadPlanMeta();
  const readingProgress = getReadingProgressMap(userId);
  const readingsMeta = listReadingsForUser(userId);
  const readingByWeek = new Map(readingsMeta.map((r) => [r.week, r]));

  const rows = db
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

    const reading = readingByWeek.get(w.week) || null;
    const rp = readingProgress.get(w.week);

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
      reading: reading
        ? {
            title: reading.title,
            title_cn: reading.title_cn,
            summary: reading.summary,
            read: Boolean(rp),
            memorized: Boolean(rp && rp.memorized),
          }
        : null,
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
    readingsRead: weeks.filter((w) => w.reading && w.reading.read).length,
    readingsTotal: weeks.filter((w) => w.reading).length,
  };

  return {
    targetWords: meta.targetWords,
    dailyNewDefault: meta.dailyNewDefault,
    currentWeek: current ? current.week : 1,
    current,
    weeks,
    totals,
  };
}

module.exports = { loadPlanMeta, getPlanProgress };
