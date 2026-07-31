'use strict';

/**
 * Refresh weak/template example sentences via Free Dictionary API.
 *
 *   node scripts/refresh-template-examples.js
 *   node scripts/refresh-template-examples.js --limit 400
 *   node scripts/refresh-template-examples.js --translate
 *   node scripts/refresh-template-examples.js --concurrency 4
 */

const path = require('path');
const Module = require('module');

const ROOT = path.join(__dirname, '..');
const serverRoot = path.join(ROOT, 'server');

process.env.NODE_PATH = [
  path.join(serverRoot, 'node_modules'),
  process.env.NODE_PATH || '',
]
  .filter(Boolean)
  .join(path.delimiter);
Module._initPaths();

process.chdir(serverRoot);
require('dotenv').config({ path: path.join(serverRoot, '.env') });

const db = require(path.join(serverRoot, 'src', 'db'));
const {
  isWeakExample,
  resolveExample,
} = require(path.join(serverRoot, 'src', 'dictExample'));

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function argValue(args, name, fallback) {
  const eq = args.find((a) => a.startsWith(`${name}=`));
  if (eq) return eq.slice(name.length + 1);
  const idx = args.indexOf(name);
  if (idx >= 0 && args[idx + 1] && !args[idx + 1].startsWith('--')) {
    return args[idx + 1];
  }
  return fallback;
}

async function mapPool(items, concurrency, worker) {
  const results = new Array(items.length);
  let next = 0;
  async function run() {
    while (next < items.length) {
      const i = next;
      next += 1;
      results[i] = await worker(items[i], i);
    }
  }
  const runners = Array.from(
    { length: Math.min(concurrency, items.length) },
    () => run()
  );
  await Promise.all(runners);
  return results;
}

async function main() {
  const args = process.argv.slice(2);
  const limit = Number(argValue(args, '--limit', '500')) || 500;
  const concurrency = Math.max(
    1,
    Math.min(8, Number(argValue(args, '--concurrency', '4')) || 4)
  );
  const translate = args.includes('--translate');

  const rows = db
    .prepare(
      `
    SELECT id, term, meaning_cn, example_en
    FROM words
    ORDER BY id ASC
  `
    )
    .all()
    .filter((r) => isWeakExample(r.example_en, r.term))
    .slice(0, limit);

  console.log(
    `Candidates: ${rows.length} · concurrency=${concurrency} · translate=${translate}`
  );

  const update = db.prepare(
    'UPDATE words SET example_en = ?, example_cn = ? WHERE id = ?'
  );

  let okDict = 0;
  let okLocal = 0;
  let fail = 0;

  await mapPool(rows, concurrency, async (row) => {
    try {
      const resolved = await resolveExample(row.term, row.meaning_cn, {
        allowLocal: true,
        translate,
      });
      if (!resolved?.example_en) {
        fail += 1;
        console.log(`fail ${row.term}: empty`);
        return;
      }
      if (resolved.example_en === row.example_en) {
        fail += 1;
        console.log(`skip ${row.term}: unchanged`);
        return;
      }
      update.run(resolved.example_en, resolved.example_cn, row.id);
      if (resolved.source === 'dictionaryapi.dev') okDict += 1;
      else okLocal += 1;
      if ((okDict + okLocal) % 25 === 0) {
        console.log(`… progress ${okDict + okLocal}/${rows.length}`);
      }
    } catch (err) {
      fail += 1;
      console.warn(`fail ${row.term}:`, err.message);
    }
    await sleep(80);
  });

  const left = db
    .prepare(
      `
    SELECT id, term, example_en FROM words
  `
    )
    .all()
    .filter((r) => isWeakExample(r.example_en, r.term)).length;

  console.log(
    `Done. dict=${okDict} local=${okLocal} fail/skip=${fail} weak_left=${left}`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
