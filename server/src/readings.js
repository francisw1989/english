const path = require('path');
const fs = require('fs');
const db = require('./db');

function loadReadings() {
  const file = path.join(__dirname, '..', '..', 'data', 'readings.json');
  const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
  return raw.map((r, index) => {
    const id = r.id || `week-${r.week}${r.kind && r.kind !== 'article' ? `-${r.kind}` : ''}`;
    return {
      ...r,
      id,
      kind: r.kind || 'article',
      week: Number(r.week),
      _order: index,
    };
  });
}

function getReadingById(id) {
  const key = String(id);
  const all = loadReadings();
  const direct = all.find((r) => r.id === key);
  if (direct) return direct;
  // Legacy: /readings/7 → week-7 article
  if (/^\d+$/.test(key)) {
    return (
      all.find((r) => r.week === Number(key) && r.kind === 'article') ||
      all.find((r) => r.week === Number(key)) ||
      null
    );
  }
  return null;
}

function getReadingByWeek(week) {
  return getReadingById(String(week));
}

function getReadingProgressMap(userId) {
  const rows = db
    .prepare(
      'SELECT reading_id, read_at, memorized FROM user_reading_progress_by_id WHERE user_id = ?'
    )
    .all(userId);
  return new Map(rows.map((r) => [r.reading_id, r]));
}

function listReadingsForUser(userId) {
  const progress = getReadingProgressMap(userId);
  return loadReadings().map((r) => {
    const p = progress.get(r.id);
    return {
      id: r.id,
      week: r.week,
      kind: r.kind,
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

function listReadingsForWeek(userId, week) {
  return listReadingsForUser(userId).filter((r) => Number(r.week) === Number(week));
}

function markReading(userId, readingId, { memorized = false } = {}) {
  const reading = getReadingById(readingId);
  if (!reading) return null;
  db.prepare(
    `
    INSERT INTO user_reading_progress_by_id (user_id, reading_id, read_at, memorized)
    VALUES (?, ?, datetime('now'), ?)
    ON CONFLICT(user_id, reading_id) DO UPDATE SET
      read_at = excluded.read_at,
      memorized = CASE WHEN excluded.memorized = 1 THEN 1 ELSE user_reading_progress_by_id.memorized END
  `
  ).run(userId, reading.id, memorized ? 1 : 0);
  const row = db
    .prepare(
      'SELECT memorized, read_at FROM user_reading_progress_by_id WHERE user_id = ? AND reading_id = ?'
    )
    .get(userId, reading.id);
  return {
    id: reading.id,
    week: reading.week,
    kind: reading.kind,
    read: true,
    memorized: Boolean(row.memorized),
    read_at: row.read_at,
  };
}

module.exports = {
  loadReadings,
  getReadingById,
  getReadingByWeek,
  listReadingsForUser,
  listReadingsForWeek,
  markReading,
  getReadingProgressMap,
};
