'use strict';

const fs = require('fs');
const path = require('path');
const data = require('./fix-biz-template-examples-data');
const dump = require('./_template_words_dump.json');

const ROOT = path.join(__dirname, '..');
const SEED_FILES = [
  'business-english-expand.json',
  'business-english-expand-2.json',
];

function assertCoverage() {
  const missing = dump.filter((w) => !data[w.term]);
  if (missing.length) {
    console.error(
      'Missing examples for:',
      missing.map((w) => w.term).join(', ')
    );
    process.exit(1);
  }
}

function updateDb() {
  const db = require(path.join(ROOT, 'server', 'src', 'db'));
  const stmt = db.prepare(
    'UPDATE words SET example_en = ?, example_cn = ? WHERE id = ?'
  );
  const tx = db.transaction((rows) => {
    let n = 0;
    for (const row of rows) {
      const ex = data[row.term];
      if (!ex) continue;
      stmt.run(ex.example_en, ex.example_cn, row.id);
      n += 1;
    }
    return n;
  });
  return tx(dump);
}

function patchSeedFile(filename) {
  const full = path.join(ROOT, 'data', 'seeds', filename);
  const arr = JSON.parse(fs.readFileSync(full, 'utf8'));
  let n = 0;
  for (const item of arr) {
    const en = String(item.example_en || '');
    if (!/we often say/i.test(en) && !/we often use/i.test(en)) continue;
    const ex = data[item.term];
    if (!ex) {
      console.warn(`No replacement for seed term: ${item.term} in ${filename}`);
      continue;
    }
    item.example_en = ex.example_en;
    item.example_cn = ex.example_cn;
    n += 1;
  }
  fs.writeFileSync(full, JSON.stringify(arr, null, 2) + '\n', 'utf8');
  return n;
}

function main() {
  assertCoverage();
  const dbCount = updateDb();
  console.log(`DB updated: ${dbCount}`);
  for (const file of SEED_FILES) {
    const n = patchSeedFile(file);
    console.log(`Seed ${file}: ${n}`);
  }
  const left = require(path.join(ROOT, 'server', 'src', 'db'))
    .prepare(
      "SELECT COUNT(*) AS c FROM words WHERE example_en LIKE '%we often say%' OR example_en LIKE '%we often use%'"
    )
    .get().c;
  console.log(`Remaining template sentences in DB: ${left}`);
}

main();
