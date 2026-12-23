const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const studyRoutes = require('./routes/study');
const examRoutes = require('./routes/exam');
const agentRoutes = require('./routes/agents');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3002;

app.use(cors());
app.use(express.json());

app.get('/enapi/health', (_req, res) => {
  const words = db.prepare('SELECT COUNT(*) AS c FROM words').get().c;
  res.json({
    ok: true,
    words,
    dbPath: db.dbPath,
  });
});

app.use('/enapi/auth', authRoutes);
app.use('/enapi/agents', agentRoutes);
app.use('/enapi', examRoutes);
app.use('/enapi', studyRoutes);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: '服务器错误' });
});

app.listen(PORT, () => {
  console.log(`Vocab API listening on http://localhost:${PORT}`);
});
