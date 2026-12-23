'use strict';

const { AgentError } = require('./errors');
const { chatCompletion, isLlmConfigured } = require('./llm');
const { lookupWordOnline } = require('../dictExample');

const id = 'word_translate';
const name = 'AI 词译';
const description = '输入英文单词或短语，返回常用中文含义与包含该词的短句';

const MAX_WORD_LEN = 40;
const WORD_RE = /^[A-Za-z][A-Za-z'\- ]*$/;

const SYSTEM_PROMPT = `你是一个专业的英语词汇教学智能体。用户会给你一个英文单词或短语，请给出它在现代英语中最常用的中文含义，以及包含该词的简短自然例句。

严格只输出一个 JSON 对象，不要输出 markdown 代码块或任何解释文字。JSON 结构如下：
{
  "word": "规范后的英文单词或短语（保留用户输入的原形）",
  "phonetic": "IPA 音标，用斜杠包裹，如 /ˈmɒdʒələ(r)/；不确定时可留空字符串",
  "meanings": [
    { "pos": "词性缩写，如 n. / v. / adj. / adv. / phr.", "cn": "简体中文释义", "en": "简短英文释义" }
  ],
  "sentences": [
    { "en": "包含该词的简短英文例句", "cn": "例句的简体中文翻译" }
  ]
}

要求：
1. meanings 按常用程度排序，最多 4 条，优先覆盖该词最常见的词性和含义；同一词性下有多个常用义项可用分号合并到一条。
2. sentences 给 2 到 3 句，每句不超过 16 个英文单词，必须自然包含该单词（可含常见词形变化，如复数、过去式、进行时），场景日常实用，并附准确的中文翻译。
3. 所有中文使用简体中文；不要编造生僻义项，不要输出中文之外的解释。
4. 如果输入不是有效的英文单词或短语，返回 {"error": "不是有效的英文单词"}。`;

function normalizeWordInput(input) {
  const raw =
    typeof input === 'string' ? input : input && typeof input === 'object' ? input.word : '';
  return String(raw || '')
    .replace(/[’]/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function extractJson(text) {
  const raw = String(text || '').trim();
  if (!raw) return null;
  const withoutFence = raw
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  try {
    return JSON.parse(withoutFence);
  } catch {
    // Try to locate the outermost JSON object.
    const start = withoutFence.indexOf('{');
    const end = withoutFence.lastIndexOf('}');
    if (start >= 0 && end > start) {
      try {
        return JSON.parse(withoutFence.slice(start, end + 1));
      } catch {
        return null;
      }
    }
    return null;
  }
}

function cleanStr(v, max = 300) {
  return String(v == null ? '' : v)
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}

function normalizeResult(raw, word) {
  if (!raw || typeof raw !== 'object') {
    throw new AgentError('AI 返回内容格式异常，请重试', 502, 'BAD_AI_RESULT');
  }
  if (raw.error) {
    throw new AgentError(cleanStr(raw.error) || '无法翻译该输入', 400, 'INVALID_WORD');
  }

  const meanings = (Array.isArray(raw.meanings) ? raw.meanings : [])
    .map((m) => {
      if (typeof m === 'string') return { pos: '', cn: cleanStr(m, 120), en: '' };
      return {
        pos: cleanStr(m && m.pos, 16),
        cn: cleanStr(m && m.cn, 120),
        en: cleanStr(m && (m.en || m.en_definition), 160),
      };
    })
    .filter((m) => m.cn)
    .slice(0, 5);

  const sentences = (Array.isArray(raw.sentences) ? raw.sentences : [])
    .map((s) => ({
      en: cleanStr(s && (s.en || s.sentence), 200),
      cn: cleanStr(s && (s.cn || s.translation), 200),
    }))
    .filter((s) => s.en)
    .slice(0, 4);

  if (!meanings.length) {
    throw new AgentError('未获取到有效释义，请重试', 502, 'BAD_AI_RESULT');
  }

  return {
    word: cleanStr(raw.word, 60) || word,
    phonetic: cleanStr(raw.phonetic, 60),
    meanings,
    sentences,
    source: 'llm',
  };
}

async function dictionaryFallback(word) {
  let item = null;
  try {
    item = await lookupWordOnline(word, { translate: true });
  } catch {
    item = null;
  }
  if (!item) {
    throw new AgentError(
      '未配置 AI 服务，且在线词典未收录该词。请在 server/.env 设置 LLM_API_KEY',
      503,
      'LLM_NOT_CONFIGURED'
    );
  }
  const meanings = item.meaning_cn
    ? [{ pos: '', cn: cleanStr(item.meaning_cn, 120), en: '' }]
    : [];
  const sentences = item.example_en
    ? [{ en: cleanStr(item.example_en, 200), cn: cleanStr(item.example_cn, 200) }]
    : [];
  if (!meanings.length && !sentences.length) {
    throw new AgentError(
      '未配置 AI 服务，且在线词典未返回有效结果。请在 server/.env 设置 LLM_API_KEY',
      503,
      'LLM_NOT_CONFIGURED'
    );
  }
  return {
    word: item.term || word,
    phonetic: cleanStr(item.phonetic, 60),
    meanings,
    sentences,
    source: 'dictionary',
    fallback: true,
  };
}

async function run(input) {
  const word = normalizeWordInput(input);
  if (!word) {
    throw new AgentError('请输入要查询的英文单词', 400, 'EMPTY_WORD');
  }
  if (word.length > MAX_WORD_LEN) {
    throw new AgentError(`单词过长（最多 ${MAX_WORD_LEN} 个字符）`, 400, 'WORD_TOO_LONG');
  }
  if (!WORD_RE.test(word)) {
    throw new AgentError(
      '请输入英文单词或短语（仅支持字母、空格、连字符和撇号）',
      400,
      'INVALID_WORD'
    );
  }

  if (!isLlmConfigured()) {
    return dictionaryFallback(word);
  }

  const content = await chatCompletion(
    [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: `单词：${word}` },
    ],
    { temperature: 0.3, maxTokens: 2500 }
  );

  const parsed = extractJson(content);
  return normalizeResult(parsed, word);
}

module.exports = { id, name, description, run };
