const path = require('path');
const fs = require('fs');
const Database = require('better-sqlite3');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const rawDbPath = process.env.DATABASE_PATH || './data/vocab.db';
const dbPath = path.isAbsolute(rawDbPath)
  ? rawDbPath
  : path.resolve(__dirname, '..', rawDbPath);

fs.mkdirSync(path.dirname(dbPath), { recursive: true });

const db = new Database(dbPath);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

console.log(`[db] using ${dbPath}`);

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
  db.exec(`
    CREATE TABLE IF NOT EXISTS user_notebook (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      term TEXT NOT NULL,
      meaning_cn TEXT NOT NULL DEFAULT '',
      pack_name TEXT NOT NULL DEFAULT '',
      source_word TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      UNIQUE(user_id, term)
    )
  `);
  db.exec('CREATE INDEX IF NOT EXISTS idx_notebook_user ON user_notebook(user_id, created_at DESC)');

  // Reading progress by reading_id (supports multiple articles/dialogues per week)
  db.exec(`
    CREATE TABLE IF NOT EXISTS user_reading_progress_by_id (
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      reading_id TEXT NOT NULL,
      read_at TEXT NOT NULL DEFAULT (datetime('now')),
      memorized INTEGER NOT NULL DEFAULT 0,
      PRIMARY KEY (user_id, reading_id)
    )
  `);
  const oldReadingRows = db
    .prepare(
      `SELECT name FROM sqlite_master WHERE type='table' AND name='user_reading_progress'`
    )
    .get();
  if (oldReadingRows) {
    const migrated = db
      .prepare('SELECT COUNT(*) AS c FROM user_reading_progress_by_id')
      .get().c;
    if (migrated === 0) {
      db.exec(`
        INSERT OR IGNORE INTO user_reading_progress_by_id (user_id, reading_id, read_at, memorized)
        SELECT user_id, 'week-' || week, read_at, memorized FROM user_reading_progress
      `);
    }
  }

  db.exec(`
    CREATE TABLE IF NOT EXISTS exam_sessions (
      id TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      config_json TEXT NOT NULL DEFAULT '{}',
      questions_json TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      submitted_at TEXT,
      score INTEGER,
      total INTEGER,
      result_json TEXT
    );
    CREATE INDEX IF NOT EXISTS idx_exam_user ON exam_sessions(user_id, created_at DESC);
  `);

  // Learning themes (e.g. overseas power sales vs English II)
  db.exec(`
    CREATE TABLE IF NOT EXISTS themes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      code TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      sort_order INTEGER NOT NULL DEFAULT 0
    );
  `);

  db.prepare(
    `
    INSERT INTO themes (code, name, description, sort_order)
    VALUES (@code, @name, @description, @sort_order)
    ON CONFLICT(code) DO UPDATE SET
      name = excluded.name,
      description = excluded.description,
      sort_order = excluded.sort_order
  `
  ).run({
    code: 'power_sales',
    name: '海外电力销售',
    description: '商务沟通与电力行业英语，面向海外销售场景',
    sort_order: 1,
  });
  db.prepare(
    `
    INSERT INTO themes (code, name, description, sort_order)
    VALUES (@code, @name, @description, @sort_order)
    ON CONFLICT(code) DO UPDATE SET
      name = excluded.name,
      description = excluded.description,
      sort_order = excluded.sort_order
  `
  ).run({
    code: 'english_ii',
    name: '考研英语二',
    description: '管理类联考 / MEM 英语二词汇',
    sort_order: 2,
  });

  const packCols = db.prepare('PRAGMA table_info(packs)').all().map((c) => c.name);
  if (!packCols.includes('theme_id')) {
    db.exec('ALTER TABLE packs ADD COLUMN theme_id INTEGER REFERENCES themes(id)');
  }
  const powerTheme = db
    .prepare("SELECT id FROM themes WHERE code = 'power_sales'")
    .get();
  if (powerTheme) {
    db.prepare(
      'UPDATE packs SET theme_id = ? WHERE theme_id IS NULL'
    ).run(powerTheme.id);
  }
  db.exec('CREATE INDEX IF NOT EXISTS idx_packs_theme ON packs(theme_id)');

  const settingCols = db
    .prepare('PRAGMA table_info(user_settings)')
    .all()
    .map((c) => c.name);
  if (!settingCols.includes('active_theme_id')) {
    db.exec(
      'ALTER TABLE user_settings ADD COLUMN active_theme_id INTEGER REFERENCES themes(id)'
    );
  }
  if (powerTheme) {
    db.prepare(
      'UPDATE user_settings SET active_theme_id = ? WHERE active_theme_id IS NULL'
    ).run(powerTheme.id);
  }
}

migrate();

module.exports = db;
module.exports.dbPath = dbPath;
