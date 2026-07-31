'use strict';

const db = require('./db');

const DEFAULT_THEME_CODE = 'power_sales';

function listThemes() {
  return db
    .prepare(
      `
    SELECT
      t.id, t.code, t.name, t.description, t.sort_order,
      (SELECT COUNT(*) FROM packs p WHERE p.theme_id = t.id) AS pack_count,
      (SELECT COUNT(*) FROM words w JOIN packs p ON p.id = w.pack_id WHERE p.theme_id = t.id) AS word_count
    FROM themes t
    ORDER BY t.sort_order ASC, t.id ASC
  `
    )
    .all();
}

function getThemeByCode(code) {
  return db.prepare('SELECT * FROM themes WHERE code = ?').get(String(code || ''));
}

function getThemeById(id) {
  return db.prepare('SELECT * FROM themes WHERE id = ?').get(Number(id));
}

function getDefaultTheme() {
  return (
    getThemeByCode(DEFAULT_THEME_CODE) ||
    db.prepare('SELECT * FROM themes ORDER BY sort_order ASC, id ASC LIMIT 1').get()
  );
}

function getActiveTheme(userId) {
  const settings = db
    .prepare('SELECT active_theme_id FROM user_settings WHERE user_id = ?')
    .get(userId);
  if (settings?.active_theme_id) {
    const theme = getThemeById(settings.active_theme_id);
    if (theme) return theme;
  }
  return getDefaultTheme();
}

function setActiveTheme(userId, themeCodeOrId) {
  const theme =
    typeof themeCodeOrId === 'number' || /^\d+$/.test(String(themeCodeOrId))
      ? getThemeById(themeCodeOrId)
      : getThemeByCode(themeCodeOrId);
  if (!theme) return null;

  const existing = db
    .prepare('SELECT user_id FROM user_settings WHERE user_id = ?')
    .get(userId);
  if (existing) {
    db.prepare('UPDATE user_settings SET active_theme_id = ? WHERE user_id = ?').run(
      theme.id,
      userId
    );
  } else {
    db.prepare(
      `
      INSERT INTO user_settings (user_id, daily_new_limit, daily_review_limit, target_words, active_theme_id)
      VALUES (?, 30, 200, 2000, ?)
    `
    ).run(userId, theme.id);
  }
  return theme;
}

/** SQL snippet: packs in active theme. Params: push theme.id */
function themePackSql(packAlias = 'p') {
  return `${packAlias}.theme_id = ?`;
}

module.exports = {
  DEFAULT_THEME_CODE,
  listThemes,
  getThemeByCode,
  getThemeById,
  getDefaultTheme,
  getActiveTheme,
  setActiveTheme,
  themePackSql,
};
