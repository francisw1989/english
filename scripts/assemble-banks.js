#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const week2 = require('./_week2.json');

function w(term, meaning, pack, tag) {
  return [term, meaning, pack, tag];
}

const week3 = require('./_week3-data.js');
const { weeks4to12 } = require('./_weeks4-12-data.js');

const TARGET = 165;

function trimWeek(entries, weekNum) {
  if (entries.length < 150) {
    throw new Error(`Week ${weekNum} has only ${entries.length} entries (min 150)`);
  }
  if (entries.length > 175) {
    console.warn(`Week ${weekNum}: trimming ${entries.length} -> ${TARGET}`);
    return entries.slice(0, TARGET);
  }
  return entries;
}

const raw = {
  2: week2,
  3: week3,
  ...weeks4to12,
};

const banks = {};
const seen = new Set();

for (const [wk, entries] of Object.entries(raw)) {
  const trimmed = trimWeek(entries, wk);
  banks[wk] = [];
  for (const row of trimmed) {
    const [term, meaning_cn, pack, tag] = row;
    const key = term.toLowerCase();
    if (seen.has(key)) {
      throw new Error(`Duplicate term across weeks: "${term}" (week ${wk})`);
    }
    seen.add(key);
    banks[wk].push([term, meaning_cn, pack, tag]);
  }
  if (banks[wk].length < 150 || banks[wk].length > 175) {
    throw new Error(`Week ${wk}: ${banks[wk].length} entries after trim`);
  }
}

function serializeBanks(banks) {
  const lines = ['const banks = {'];
  for (const wk of Object.keys(banks).sort((a, b) => Number(a) - Number(b))) {
    lines.push(`  ${wk}: ${JSON.stringify(banks[wk], null, 4).replace(/^/gm, '  ').trim()},`);
  }
  lines.push('};');
  return lines.join('\n');
}

const out = `'use strict';\n\n${serializeBanks(banks)}\n\nmodule.exports = { banks };\n`;
fs.writeFileSync(path.join(__dirname, 'vocab-banks.js'), out, 'utf8');

let total = 0;
for (const [wk, entries] of Object.entries(banks)) {
  console.log(`Week ${wk}: ${entries.length} entries`);
  total += entries.length;
}
console.log(`Total weeks 2-12: ${total} unique terms`);
console.log('Written scripts/vocab-banks.js');
