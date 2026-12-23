'use strict';

/**
 * Minimal OpenAI-compatible chat completions client.
 * Config via server/.env:
 *   LLM_API_KEY / LLM_BASE_URL / LLM_MODEL / LLM_TIMEOUT_MS
 */
const { AgentError } = require('./errors');

function getLlmConfig() {
  const apiKey =
    process.env.LLM_API_KEY ||
    process.env.OPENAI_API_KEY ||
    process.env.DEEPSEEK_API_KEY ||
    '';
  const baseUrl = (
    process.env.LLM_BASE_URL || 'https://api.deepseek.com/v1'
  ).replace(/\/+$/, '');
  const model = process.env.LLM_MODEL || 'deepseek-chat';
  const timeoutMs = Math.max(
    5000,
    Number(process.env.LLM_TIMEOUT_MS) || 60000
  );
  return { apiKey, baseUrl, model, timeoutMs, enabled: Boolean(apiKey) };
}

function isLlmConfigured() {
  return getLlmConfig().enabled;
}

async function requestOnce(cfg, body) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), cfg.timeoutMs);
  try {
    const res = await fetch(`${cfg.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${cfg.apiKey}`,
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    const text = await res.text();
    return { res, text };
  } catch (err) {
    if (err && err.name === 'AbortError') {
      throw new AgentError('AI 服务响应超时，请稍后重试', 504, 'LLM_TIMEOUT');
    }
    throw new AgentError('无法连接 AI 服务，请检查网络或接口配置', 502, 'LLM_NETWORK');
  } finally {
    clearTimeout(timer);
  }
}

/**
 * @param {Array<{role:string, content:string}>} messages
 * @returns {Promise<string>} assistant message content
 */
async function chatCompletion(
  messages,
  { temperature = 0.3, maxTokens = 1200, json = true } = {}
) {
  const cfg = getLlmConfig();
  if (!cfg.enabled) {
    throw new AgentError(
      'AI 服务未配置，请在 server/.env 设置 LLM_API_KEY',
      503,
      'LLM_NOT_CONFIGURED'
    );
  }

  const baseBody = {
    model: cfg.model,
    messages,
    temperature,
    max_tokens: maxTokens,
    stream: false,
  };
  const payload = json
    ? { ...baseBody, response_format: { type: 'json_object' } }
    : baseBody;

  let { res, text } = await requestOnce(cfg, payload);

  // Some compatible gateways reject response_format; retry once without it.
  if (json && res.status === 400 && /response_format|json_object/i.test(text)) {
    ({ res, text } = await requestOnce(cfg, baseBody));
  }

  if (!res.ok) {
    if (res.status === 401 || res.status === 403) {
      throw new AgentError('AI 服务鉴权失败，请检查 LLM_API_KEY', 502, 'LLM_AUTH');
    }
    if (res.status === 429) {
      throw new AgentError('AI 服务繁忙，请稍后重试', 429, 'LLM_RATE_LIMIT');
    }
    const snippet = String(text || '').slice(0, 200);
    throw new AgentError(
      `AI 服务返回错误（${res.status}）${snippet ? `：${snippet}` : ''}`,
      502,
      'LLM_UPSTREAM'
    );
  }

  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new AgentError('AI 服务返回了无法解析的响应', 502, 'LLM_BAD_RESPONSE');
  }
  const content = data?.choices?.[0]?.message?.content;
  if (typeof content !== 'string' || !content.trim()) {
    const finish = data?.choices?.[0]?.finish_reason;
    if (finish === 'length') {
      throw new AgentError('AI 回复被截断，请重试', 502, 'LLM_TRUNCATED');
    }
    throw new AgentError('AI 未返回有效内容', 502, 'LLM_EMPTY');
  }
  return content;
}

module.exports = { getLlmConfig, isLlmConfigured, chatCompletion };
