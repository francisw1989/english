'use strict';

/**
 * Fetch a natural example sentence from Free Dictionary API (+ optional CN via MyMemory).
 */

const DICT_URL = 'https://api.dictionaryapi.dev/api/v2/entries/en/';
const TRANSLATE_URL = 'https://api.mymemory.translated.net/get';

function isWeakExample(exampleEn, term) {
  const en = String(exampleEn || '');
  const t = String(term || '');
  if (!en.trim()) return true;
  if (/Could we clarify/i.test(en)) return true;
  if (/In the reading passage, the key word is/i.test(en)) return true;
  if (/we often (use|say)/i.test(en)) return true;
  if (/^Please use "/i.test(en)) return true;
  if (/Learners should practice using "/i.test(en)) return true;
  if (
    t &&
    en ===
      `Could we clarify "${t}" with the utility before we submit the revised offer?`
  ) {
    return true;
  }
  return false;
}

function escapeRegExp(s) {
  return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function exampleMentionsTerm(example, term) {
  const t = String(term || '').trim().toLowerCase();
  const ex = String(example || '');
  if (!t) return false;
  if (t.includes(' ')) {
    return ex.toLowerCase().includes(t);
  }
  // Allow simple inflection: plant/plants, duty/duties is harder — keep stem+s/es/ed/ing
  const re = new RegExp(
    `(?:^|[^a-z])${escapeRegExp(t)}(?:s|es|ed|ing)?(?:[^a-z]|$)`,
    'i'
  );
  return re.test(ex);
}

function looksLikeSentence(example) {
  const ex = String(example || '').trim();
  if (!ex) return false;
  if (/^to\s+[a-z]/i.test(ex)) return false;
  if (ex.split(/\s+/).length < 5) return false;
  if (!/^[A-Z“"]/.test(ex)) return false;
  if (!/[.!?…]["'”']?$/.test(ex)) return false;
  return true;
}

function scoreExample(example, term, meaningCn) {
  const ex = String(example || '').trim();
  if (!ex || ex.length < 12 || ex.length > 160) return -1;
  if (!exampleMentionsTerm(ex, term)) return -1;

  let score = 10;
  if (looksLikeSentence(ex)) score += 8;
  else score -= 6;
  if (ex.length >= 30 && ex.length <= 110) score += 4;
  if (/[.!?]$/.test(ex)) score += 1;

  const meaning = String(meaningCn || '');
  if (
    /工厂|电厂|厂房|设施|设备/.test(meaning) &&
    /factory|power plant|manufactur|industrial|facility/i.test(ex)
  ) {
    score += 6;
  }
  if (
    /植物|草木|花卉|种植/.test(meaning) &&
    /garden|tree|seed|leaf|grow|flower|soil|colourful plants|colorful plants/i.test(
      ex
    )
  ) {
    score += 8;
  }
  if (
    /种植|栽|播/.test(meaning) &&
    /\bplant(ed|ing|s)?\b/i.test(ex) &&
    /seed|garden|tree|soil/i.test(ex)
  ) {
    score += 3;
  }
  // Avoid planted-evidence / slang sense when gloss is botanical or factory
  if (
    /植物|工厂|电厂|厂房/.test(meaning) &&
    /gun|mafia|murder|police|betray|evidence/i.test(ex)
  ) {
    score -= 12;
  }

  return score;
}

function collectExamples(payload) {
  const out = [];
  const seen = new Set();
  for (const entry of payload || []) {
    for (const meaning of entry.meanings || []) {
      for (const def of meaning.definitions || []) {
        const ex = String(def.example || '').trim();
        if (!ex) continue;
        const key = ex.toLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);
        out.push(ex);
      }
    }
  }
  return out;
}

async function translateToCn(text) {
  const q = String(text || '').trim();
  if (!q) return '';
  const url = `${TRANSLATE_URL}?q=${encodeURIComponent(q)}&langpair=en|zh-CN`;
  const res = await fetch(url, {
    headers: { Accept: 'application/json' },
  });
  if (!res.ok) return '';
  const data = await res.json();
  const translated = data?.responseData?.translatedText;
  if (!translated || /MYMEMORY WARNING/i.test(translated)) return '';
  return String(translated).trim();
}

/**
 * @param {string} term
 * @param {string} [meaningCn]
 * @param {{ translate?: boolean }} [opts]
 * @returns {Promise<{example_en:string, example_cn:string, source:string}|null>}
 */
async function fetchDictExample(term, meaningCn = '', opts = {}) {
  const translate = opts.translate !== false;
  const word = String(term || '').trim();
  if (!word || /\s/.test(word) || word.length > 40) return null;

  const res = await fetch(`${DICT_URL}${encodeURIComponent(word.toLowerCase())}`, {
    headers: { Accept: 'application/json' },
  });
  if (res.status === 404) return null;
  if (!res.ok) {
    const err = new Error(`词典接口失败（${res.status}）`);
    err.status = res.status;
    throw err;
  }

  const payload = await res.json();
  const examples = collectExamples(payload);
  if (!examples.length) return null;

  let best = null;
  let bestScore = -1;
  for (const ex of examples) {
    const s = scoreExample(ex, word, meaningCn);
    if (s > bestScore) {
      bestScore = s;
      best = ex;
    }
  }
  // Prefer a real sentence; otherwise any mentioning example
  if (!best || bestScore < 4) {
    best =
      examples.find((ex) => looksLikeSentence(ex) && exampleMentionsTerm(ex, word)) ||
      examples.find((ex) => exampleMentionsTerm(ex, word) && ex.length <= 160) ||
      examples.find((ex) => looksLikeSentence(ex)) ||
      examples[0];
  }

  // Reject fragment-only results when a local fallback can do better
  if (!looksLikeSentence(best) && bestScore < 8) {
    return null;
  }

  let example_cn = '';
  if (translate) {
    try {
      example_cn = await translateToCn(best);
    } catch {
      example_cn = '';
    }
  }
  if (!example_cn) {
    example_cn = meaningCn
      ? `（词典例句）结合释义「${meaningCn}」理解。`
      : '（词典例句，中文翻译暂缺）';
  }

  return {
    example_en: best,
    example_cn,
    source: 'dictionaryapi.dev',
  };
}

function localFallbackExample(term, meaningCn) {
  const t = String(term || '').trim();
  const m = String(meaningCn || '').trim() || t;
  if (/工厂|电厂|厂房/.test(m) || /^plant$/i.test(t)) {
    if (/植物/.test(m) || /^plant$/i.test(t)) {
      return {
        example_en:
          'The garden had a couple of trees, and a cluster of colourful plants around the border.',
        example_cn: '花园里有几棵树，边界周围有一丛色彩鲜艳的植物。',
        source: 'local',
      };
    }
    return {
      example_en: 'The company built a new plant to increase production capacity.',
      example_cn: '公司新建了一座工厂以提高产能。',
      source: 'local',
    };
  }
  if (/植物|草木|花卉/.test(m)) {
    return {
      example_en: 'She watered the plant every morning so it would keep growing.',
      example_cn: '她每天早上给这株植物浇水，好让它继续生长。',
      source: 'local',
    };
  }
  return {
    example_en: `After reading the passage, she finally understood what "${t}" meant.`,
    example_cn: `读完文章后，她终于理解了「${m}」（${t}）的意思。`,
    source: 'local',
  };
}

/**
 * Prefer network dictionary; fall back to a sense-aware local sentence.
 * @param {{ allowLocal?: boolean, translate?: boolean }} [opts]
 */
async function resolveExample(term, meaningCn, opts = {}) {
  const allowLocal = opts.allowLocal !== false;
  try {
    const remote = await fetchDictExample(term, meaningCn, {
      translate: opts.translate !== false,
    });
    if (remote?.example_en) return remote;
  } catch (err) {
    if (!allowLocal) throw err;
  }
  if (!allowLocal) return null;
  return localFallbackExample(term, meaningCn);
}

function collectDefinitions(payload) {
  const out = [];
  for (const entry of payload || []) {
    for (const meaning of entry.meanings || []) {
      const pos = String(meaning.partOfSpeech || '').trim();
      for (const def of meaning.definitions || []) {
        const text = String(def.definition || '').trim();
        if (!text) continue;
        out.push({ pos, definition: text, example: String(def.example || '').trim() });
      }
    }
  }
  return out;
}

function pickPhonetic(payload) {
  for (const entry of payload || []) {
    if (entry.phonetic) return String(entry.phonetic).trim();
    for (const p of entry.phonetics || []) {
      if (p.text) return String(p.text).trim();
    }
  }
  return '';
}

function shortenDef(text, max = 80) {
  let t = String(text || '').trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const sp = cut.lastIndexOf(' ');
  return `${(sp > 40 ? cut.slice(0, sp) : cut).trim()}…`;
}

const POS_CN = {
  noun: 'n.',
  verb: 'v.',
  adjective: 'a.',
  adverb: 'ad.',
  preposition: 'prep.',
  conjunction: 'conj.',
  pronoun: 'pron.',
  interjection: 'int.',
};

/**
 * Online lookup: phonetic + Chinese gloss + example sentence.
 * @returns {Promise<{
 *   term: string,
 *   phonetic: string,
 *   meaning_cn: string,
 *   example_en: string,
 *   example_cn: string,
 *   source: string
 * }|null>}
 */
async function lookupWordOnline(term, opts = {}) {
  const word = String(term || '').trim();
  if (!word || word.length > 80) return null;

  // Multi-word phrases: translate term + local example fallback
  if (/\s/.test(word) || word.length > 40) {
    let meaning_cn = '';
    try {
      meaning_cn = await translateToCn(word);
    } catch {
      meaning_cn = '';
    }
    const ex = localFallbackExample(word, meaning_cn || word);
    return {
      term: word,
      phonetic: '',
      meaning_cn: meaning_cn || word,
      example_en: ex.example_en,
      example_cn: ex.example_cn,
      source: 'translate+local',
    };
  }

  const res = await fetch(`${DICT_URL}${encodeURIComponent(word.toLowerCase())}`, {
    headers: { Accept: 'application/json' },
  });
  if (res.status === 404) {
    // Still try translating the headword
    let meaning_cn = '';
    try {
      meaning_cn = await translateToCn(word);
    } catch {
      meaning_cn = '';
    }
    if (!meaning_cn) return null;
    const ex = localFallbackExample(word, meaning_cn);
    return {
      term: word,
      phonetic: '',
      meaning_cn,
      example_en: ex.example_en,
      example_cn: ex.example_cn,
      source: 'translate+local',
    };
  }
  if (!res.ok) {
    const err = new Error(`词典接口失败（${res.status}）`);
    err.status = res.status;
    throw err;
  }

  const payload = await res.json();
  const phonetic = pickPhonetic(payload);
  const defs = collectDefinitions(payload);

  // Build Chinese gloss from first definition per POS (max 3)
  const byPos = [];
  const seenPos = new Set();
  for (const d of defs) {
    const key = d.pos || '_';
    if (seenPos.has(key)) continue;
    seenPos.add(key);
    byPos.push(d);
    if (byPos.length >= 3) break;
  }

  const glossParts = [];
  for (const d of byPos) {
    const prefix = POS_CN[d.pos] || (d.pos ? `${d.pos}.` : '');
    let cn = '';
    try {
      cn = await translateToCn(shortenDef(d.definition, 70));
    } catch {
      cn = '';
    }
    if (cn) glossParts.push(`${prefix}${cn}`.replace(/\.\./g, '.'));
  }

  // Also try direct word translation as a compact head gloss
  let wordCn = '';
  try {
    wordCn = await translateToCn(word);
  } catch {
    wordCn = '';
  }

  let meaning_cn = '';
  if (wordCn && /[\u4e00-\u9fff]/.test(wordCn) && wordCn.length <= 20) {
    meaning_cn = wordCn;
    // Append up to 2 POS glosses when they add information
    const extras = glossParts
      .map((p) => p.replace(/^[a-z]+\./i, '').trim())
      .filter((p) => p && !meaning_cn.includes(p.slice(0, 4)))
      .slice(0, 2);
    if (extras.length) {
      const posJoined = byPos
        .slice(0, extras.length)
        .map((d, i) => {
          const prefix = POS_CN[d.pos] || '';
          return `${prefix}${extras[i]}`;
        })
        .filter(Boolean)
        .join('；');
      if (posJoined) meaning_cn = `${meaning_cn}；${posJoined}`;
    }
  } else if (glossParts.length) {
    meaning_cn = glossParts.slice(0, 2).join('；');
  }

  meaning_cn = String(meaning_cn || '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 500);

  const example = await resolveExample(word, meaning_cn, {
    allowLocal: true,
    translate: opts.translate !== false,
  });

  if (!meaning_cn && !example?.example_en) return null;

  return {
    term: word,
    phonetic,
    meaning_cn: meaning_cn || word,
    example_en: example?.example_en || '',
    example_cn: example?.example_cn || '',
    source: 'dictionaryapi.dev',
  };
}

module.exports = {
  isWeakExample,
  fetchDictExample,
  resolveExample,
  localFallbackExample,
  lookupWordOnline,
  translateToCn,
};
