'use strict';

const { AgentError } = require('./errors');
const wordTranslate = require('./wordTranslate');

/**
 * Agent registry. Add new agents here; each module exports:
 *   { id, name, description, run(input, ctx) }
 */
const AGENTS = new Map();
AGENTS.set(wordTranslate.id, wordTranslate);

const CACHE_TTL_MS = 6 * 60 * 60 * 1000;
const CACHE_MAX = 300;
const resultCache = new Map();

function cacheKey(agentId, input) {
  let serialized = '';
  try {
    serialized = JSON.stringify(input);
  } catch {
    serialized = String(input);
  }
  return `${agentId}:${serialized}`;
}

function getCached(key) {
  const hit = resultCache.get(key);
  if (!hit) return null;
  if (Date.now() - hit.at > CACHE_TTL_MS) {
    resultCache.delete(key);
    return null;
  }
  return hit.value;
}

function setCached(key, value) {
  if (resultCache.size >= CACHE_MAX) {
    const oldestKey = resultCache.keys().next().value;
    resultCache.delete(oldestKey);
  }
  resultCache.set(key, { at: Date.now(), value });
}

function listAgents() {
  return Array.from(AGENTS.values()).map((a) => ({
    id: a.id,
    name: a.name,
    description: a.description,
  }));
}

async function runAgent(agentId, input, ctx = {}) {
  if (!agentId || typeof agentId !== 'string') {
    throw new AgentError('缺少 agent 参数', 400, 'MISSING_AGENT');
  }
  const agent = AGENTS.get(agentId);
  if (!agent) {
    throw new AgentError(`未知智能体：${agentId}`, 404, 'UNKNOWN_AGENT');
  }

  const normalizedInput =
    input && typeof input === 'object' && !Array.isArray(input)
      ? input
      : { input: String(input == null ? '' : input) };
  const key = cacheKey(agentId, normalizedInput);
  const cached = getCached(key);
  if (cached) return { ...cached, cached: true };

  const result = await agent.run(normalizedInput, ctx);
  if (result) setCached(key, result);
  return result;
}

module.exports = { AgentError, listAgents, runAgent };
