'use strict';

/**
 * Parse wyyxdgm/dc dc.txt → 自学英语 seed JSON (english_ii_core).
 *
 * Usage:
 *   node scripts/import-dc-english-ii.js [path-to-dc.txt]
 */

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DEFAULT_SRC = path.join(
  process.env.HOME || '',
  '.cursor/projects/Users-Apple-Documents-shangwuyingyu-code/uploads/dc-0.txt'
);
const OUT = path.join(ROOT, 'data', 'seeds', 'english-ii-core.json');
const { classifyCards } = require('./lib/english-ii-week-classify');

const NOISE = /^(Source URL:|Title:|www\.|400-|第\s*\d+\s*页)/;

function isEntryHead(line) {
  return /^\d+\s+[A-Za-z]/.test(line);
}

function cleanPhonetic(s) {
  const m = String(s || '').match(/\[[^\]]+\]/);
  return m ? m[0] : '';
}

function stripExamTags(s) {
  return String(s || '')
    .replace(/（\s*\d{2,4}\s*,\s*[^）]*）/g, ' ')
    .replace(/\(\s*\d{2,4}\s*,\s*[^)]*\)/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function parseBlock(blockLines) {
  const head = blockLines[0].match(/^(\d+)\s+(.+)$/);
  if (!head) return null;

  const id = Number(head[1]);
  let term = head[2].replace(/\s+/g, ' ').trim();
  // Reject bogus heads that swallowed example text
  if (!/^[A-Za-z][A-Za-z0-9'’\-\s]*$/.test(term) || term.split(/\s+/).length > 4) {
    return null;
  }
  term = term.toLowerCase();

  let i = 1;
  let phonetic = '';
  if (blockLines[i] && /^\[[^\]]+\]/.test(blockLines[i])) {
    phonetic = cleanPhonetic(blockLines[i]);
    i += 1;
  } else if (blockLines[i] && blockLines[i].includes('[') && blockLines[i].includes(']')) {
    // phonetic glued with meaning on same line
    phonetic = cleanPhonetic(blockLines[i]);
  }

  let rest = blockLines.slice(i).join(' ').replace(/\s+/g, ' ').trim();
  rest = stripExamTags(rest);

  // If phonetic was embedded at start of rest
  if (!phonetic) {
    const pm = rest.match(/^(\[[^\]]+\])\s*/);
    if (pm) {
      phonetic = pm[1];
      rest = rest.slice(pm[0].length).trim();
    }
  }

  let meaning_cn = '';
  let examplePart = '';

  // Split meaning / example: first Latin capital after we've seen Chinese
  let splitAt = -1;
  for (let j = 0; j < rest.length; j += 1) {
    if (/[A-Z]/.test(rest[j])) {
      const before = rest.slice(0, j);
      if (/[\u4e00-\u9fff]/.test(before)) {
        splitAt = j;
        break;
      }
    }
  }

  if (splitAt < 0) {
    if (/[\u4e00-\u9fff]/.test(rest)) {
      // Maybe Chinese-only phrase example glued: try last CJK run as example_cn
      const m = rest.match(
        /^((?:[a-z]+\.\s*\/?\s*)*[^\x00-\x7F，,；;、．.]*[^\x00-\x7F])(.*)$/u
      );
      if (m && /[A-Za-z]/.test(m[2])) {
        meaning_cn = m[1].replace(/\s+/g, '');
        examplePart = m[2].trim();
      } else {
        meaning_cn = rest.replace(/\s+/g, '');
      }
    } else {
      examplePart = rest;
    }
  } else {
    meaning_cn = rest.slice(0, splitAt).replace(/\s+/g, '').trim();
    examplePart = rest.slice(splitAt).trim();
  }

  // meaning may still contain a short Chinese phrase example without English
  // e.g. n.(长篇)小说a.新奇的sciencefictionnovels科幻小说
  meaning_cn = meaning_cn
    .replace(/([a-z]\.)\s*/gi, '$1')
    .replace(/;+$/g, '')
    .trim();

  let example_en = '';
  let example_cn = '';
  const cnIdx = examplePart.search(/[\u4e00-\u9fff]/);
  if (cnIdx >= 0) {
    example_en = examplePart.slice(0, cnIdx).replace(/\s+/g, ' ').trim();
    example_cn = examplePart.slice(cnIdx).replace(/\s+/g, '').trim();
  } else if (examplePart) {
    example_en = examplePart.replace(/\s+/g, ' ').trim();
  }

  // Clean trailing punctuation junk on EN
  example_en = example_en.replace(/\s*[，,；;]\s*$/, '').trim();
  if (example_en && !/[.!?…"”']$/.test(example_en)) {
    // leave as-is; many are questions ending with ?
  }

  // Fallback examples when missing (still usable for cloze)
  if (!example_en || example_en.length < 8) {
    example_en = `In the reading passage, the key word is "${term}".`;
    example_cn = example_cn || `阅读文章中的关键词是「${term}」。`;
  } else if (!example_cn) {
    example_cn = `（例句翻译暂缺）请结合释义理解「${meaning_cn || term}」。`;
  }

  if (!meaning_cn || meaning_cn.length < 2) {
    return null;
  }

  // Strip accidental English glued into meaning
  meaning_cn = meaning_cn.replace(/[A-Za-z]{4,}.*$/, '').trim();
  if (!meaning_cn || meaning_cn.length < 2) return null;

  return {
    id,
    term,
    phonetic,
    meaning_cn,
    example_en,
    example_cn,
  };
}

function parseDc(text) {
  const lines = String(text || '')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !NOISE.test(l));

  const blocks = [];
  let cur = null;
  for (const L of lines) {
    if (isEntryHead(L)) {
      if (cur) blocks.push(cur);
      cur = [L];
    } else if (cur) {
      cur.push(L);
    }
  }
  if (cur) blocks.push(cur);

  const parsed = [];
  const seen = new Set();
  for (const block of blocks) {
    const item = parseBlock(block);
    if (!item) continue;
    const key = item.term.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    parsed.push(item);
  }
  return parsed;
}

function toSeedCards(items) {
  const base = items.map((item) => ({
    week: 1,
    pack: 'english_ii_core',
    term: item.term,
    phonetic: item.phonetic || '',
    meaning_cn: item.meaning_cn,
    example_en: item.example_en,
    example_cn: item.example_cn,
    tags: ['kaoyan', 'english_ii', 'imported'],
  }));
  // Pedagogical weeks (align with data/plans/english_ii.json)
  return classifyCards(base);
}

function main() {
  const src =
    process.argv[2] ||
    (fs.existsSync(DEFAULT_SRC) ? DEFAULT_SRC : null) ||
    path.join(ROOT, 'data', 'raw', 'dc.txt');

  if (!fs.existsSync(src)) {
    console.error('Source not found:', src);
    process.exit(1);
  }

  const raw = fs.readFileSync(src, 'utf8');
  const items = parseDc(raw);
  const cards = toSeedCards(items);

  const withRealExample = items.filter(
    (x) =>
      x.example_en &&
      !x.example_en.startsWith('In the reading passage, the key word is')
  ).length;

  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(cards, null, 2) + '\n', 'utf8');

  console.log(`Source: ${src}`);
  console.log(`Parsed unique terms: ${items.length}`);
  console.log(`With real examples: ${withRealExample}`);
  console.log(`Fallback examples: ${items.length - withRealExample}`);
  console.log(`Wrote: ${OUT}`);
  console.log('Sample:', JSON.stringify(cards[0], null, 2));
  console.log('Sample mid:', JSON.stringify(cards[Math.floor(cards.length / 2)], null, 2));
}

main();
