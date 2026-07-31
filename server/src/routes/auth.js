const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../db');

const router = express.Router();

router.post('/register', (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) {
    return res.status(400).json({ error: '请输入用户名和密码' });
  }
  if (String(username).length < 2 || String(password).length < 4) {
    return res.status(400).json({ error: '用户名至少2位，密码至少4位' });
  }

  const existing = db.prepare('SELECT id FROM users WHERE username = ?').get(username);
  if (existing) {
    return res.status(409).json({ error: '用户名已存在' });
  }

  const password_hash = bcrypt.hashSync(password, 10);
  const info = db
    .prepare('INSERT INTO users (username, password_hash) VALUES (?, ?)')
    .run(username, password_hash);

  db.prepare(
    `INSERT INTO user_settings (user_id, daily_new_limit, daily_review_limit, target_words, active_theme_id)
     VALUES (?, 30, 200, 2000, (SELECT id FROM themes WHERE code = 'power_sales' LIMIT 1))`
  ).run(info.lastInsertRowid);

  const token = jwt.sign(
    { username },
    process.env.JWT_SECRET || 'dev-secret',
    { subject: String(info.lastInsertRowid), expiresIn: '30d' }
  );

  res.json({
    token,
    user: { id: info.lastInsertRowid, username },
  });
});

router.post('/login', (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) {
    return res.status(400).json({ error: '请输入用户名和密码' });
  }

  const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username);
  if (!user || !bcrypt.compareSync(password, user.password_hash)) {
    return res.status(401).json({ error: '用户名或密码错误' });
  }

  const token = jwt.sign(
    { username: user.username },
    process.env.JWT_SECRET || 'dev-secret',
    { subject: String(user.id), expiresIn: '30d' }
  );

  res.json({
    token,
    user: { id: user.id, username: user.username },
  });
});

router.get('/me', (req, res) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: '未登录' });
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'dev-secret');
    const user = db.prepare('SELECT id, username, created_at FROM users WHERE id = ?').get(payload.sub);
    if (!user) return res.status(401).json({ error: '用户不存在' });
    res.json({ user });
  } catch {
    return res.status(401).json({ error: '登录已失效' });
  }
});

module.exports = router;
