const path = require('path');
const fs = require('fs');
const Database = require('better-sqlite3');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const dbPath = path.resolve(
  __dirname,
  '..',
  process.env.DATABASE_PATH || './data/vocab.db'
);

fs.mkdirSync(path.dirname(dbPath), { recursive: true });

const db = new Database(dbPath);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

function migrate() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS packs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      code TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS words (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      pack_id INTEGER NOT NULL REFERENCES packs(id),
      term TEXT NOT NULL,
      phonetic TEXT NOT NULL DEFAULT '',
      meaning_cn TEXT NOT NULL,
      example_en TEXT NOT NULL,
      example_cn TEXT NOT NULL,
      tags TEXT NOT NULL DEFAULT '[]',
      week INTEGER NOT NULL DEFAULT 1,
      UNIQUE(pack_id, term)
    );

    CREATE TABLE IF NOT EXISTS user_settings (
      user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
      daily_new_limit INTEGER NOT NULL DEFAULT 30,
      daily_review_limit INTEGER NOT NULL DEFAULT 200,
      target_words INTEGER NOT NULL DEFAULT 2000
    );

    CREATE TABLE IF NOT EXISTS user_word_state (
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      word_id INTEGER NOT NULL REFERENCES words(id) ON DELETE CASCADE,
      status TEXT NOT NULL DEFAULT 'new',
      ease REAL NOT NULL DEFAULT 2.5,
      interval_days REAL NOT NULL DEFAULT 0,
      repetitions INTEGER NOT NULL DEFAULT 0,
      due_at TEXT,
      learning_step INTEGER NOT NULL DEFAULT 0,
      last_result INTEGER,
      updated_at TEXT NOT NULL DEFAULT (datetime('now')),
      PRIMARY KEY (user_id, word_id)
    );

    CREATE TABLE IF NOT EXISTS study_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      word_id INTEGER NOT NULL REFERENCES words(id) ON DELETE CASCADE,
      mode TEXT NOT NULL,
      rating INTEGER NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS user_reading_progress (
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      week INTEGER NOT NULL,
      read_at TEXT NOT NULL DEFAULT (datetime('now')),
      memorized INTEGER NOT NULL DEFAULT 0,
      PRIMARY KEY (user_id, week)
    );

    CREATE INDEX IF NOT EXISTS idx_words_pack ON words(pack_id);
    CREATE INDEX IF NOT EXISTS idx_state_due ON user_word_state(user_id, status, due_at);
    CREATE INDEX IF NOT EXISTS idx_logs_user_day ON study_logs(user_id, created_at);
  `);

  // Lightweight migrations for existing DBs
  const cols = db.prepare('PRAGMA table_info(words)').all().map((c) => c.name);
  if (!cols.includes('week')) {
    db.exec('ALTER TABLE words ADD COLUMN week INTEGER NOT NULL DEFAULT 1');
  }
  db.exec('CREATE INDEX IF NOT EXISTS idx_words_week ON words(week)');
  db.exec(`
    CREATE TABLE IF NOT EXISTS user_reading_progress (
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      week INTEGER NOT NULL,
      read_at TEXT NOT NULL DEFAULT (datetime('now')),
      memorized INTEGER NOT NULL DEFAULT 0,
      PRIMARY KEY (user_id, week)
    )
  `);
}

migrate();

module.exports = db;
