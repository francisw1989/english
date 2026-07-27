const path = require('path');
const fs = require('fs');
const db = require('./db');

function loadReadings() {
  const file = path.join(__dirname, '..', '..', 'data', 'readings.json');
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function getReadingByWeek(week) {
  return loadReadings().find((r) => Number(r.week) === Number(week)) || null;
}

function getReadingProgressMap(userId) {
  const rows = db
    .prepare('SELECT week, read_at, memorized FROM user_reading_progress WHERE user_id = ?')
    .all(userId);
  return new Map(rows.map((r) => [r.week, r]));
}

function listReadingsForUser(userId) {
  const progress = getReadingProgressMap(userId);
  return loadReadings().map((r) => {
    const p = progress.get(r.week);
    return {
      week: r.week,
      title: r.title,
      title_cn: r.title_cn,
      summary: r.summary,
      focus_terms: r.focus_terms,
      read: Boolean(p),
      memorized: Boolean(p && p.memorized),
      read_at: p ? p.read_at : null,
    };
  });
}

function markReading(userId, week, { memorized = false } = {}) {
  const reading = getReadingByWeek(week);
  if (!reading) return null;
  db.prepare(
    `
    INSERT INTO user_reading_progress (user_id, week, read_at, memorized)
    VALUES (?, ?, datetime('now'), ?)
    ON CONFLICT(user_id, week) DO UPDATE SET
      read_at = excluded.read_at,
      memorized = CASE WHEN excluded.memorized = 1 THEN 1 ELSE user_reading_progress.memorized END
  `
  ).run(userId, week, memorized ? 1 : 0);
  return {
    week: Number(week),
    read: true,
    memorized: Boolean(
      db
        .prepare(
          'SELECT memorized FROM user_reading_progress WHERE user_id = ? AND week = ?'
        )
        .get(userId, week).memorized
    ),
  };
}

module.exports = {
  loadReadings,
  getReadingByWeek,
  listReadingsForUser,
  markReading,
  getReadingProgressMap,
};
