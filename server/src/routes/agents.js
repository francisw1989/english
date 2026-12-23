'use strict';

const express = require('express');
const { authRequired } = require('../middleware/auth');
const { AgentError, listAgents, runAgent } = require('../agents');

const router = express.Router();
router.use(authRequired);

router.get('/', (_req, res) => {
  res.json({ agents: listAgents() });
});

router.post('/run', async (req, res) => {
  const body = req.body || {};
  try {
    const result = await runAgent(body.agent || body.agentId, body.input, {
      userId: req.user && req.user.id,
    });
    res.json({ ok: true, agent: body.agent || body.agentId, result });
  } catch (err) {
    if (err instanceof AgentError) {
      return res.status(err.status || 500).json({
        error: err.message,
        code: err.code || 'AGENT_ERROR',
      });
    }
    console.error('[agents/run]', err);
    res.status(500).json({ error: '智能体执行失败，请稍后重试' });
  }
});

module.exports = router;
