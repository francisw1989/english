'use strict';

/**
 * Re-group english-ii-core.json by pedagogical weeks, then optionally reseed.
 *
 *   node scripts/regroup-english-ii-weeks.js
 *   node scripts/regroup-english-ii-weeks.js --seed
 */

const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const { classifyCards } = require('./lib/english-ii-week-classify');

const ROOT = path.join(__dirname, '..');
const SEED = path.join(ROOT, 'data', 'seeds', 'english-ii-core.json');
const PLAN = path.join(ROOT, 'data', 'plans', 'english_ii.json');

function main() {
  const cards = JSON.parse(fs.readFileSync(SEED, 'utf8'));
  const classified = classifyCards(cards);
  fs.writeFileSync(SEED, JSON.stringify(classified, null, 2) + '\n', 'utf8');

  const counts = {};
  const samples = {};
  for (const c of classified) {
    counts[c.week] = (counts[c.week] || 0) + 1;
    if (!samples[c.week]) samples[c.week] = [];
    if (samples[c.week].length < 6) {
      samples[c.week].push(`${c.term}（${c.meaning_cn.slice(0, 18)}）`);
    }
  }

  let planTitles = {};
  try {
    const plan = JSON.parse(fs.readFileSync(PLAN, 'utf8'));
    for (const w of plan.weeks || []) planTitles[w.week] = w.title;
  } catch (_) {
    /* ignore */
  }

  console.log(`Updated ${SEED}`);
  console.log('Week distribution:');
  for (let w = 1; w <= 12; w += 1) {
    const title = planTitles[w] || '';
    console.log(
      `  W${String(w).padStart(2, '0')} ${counts[w] || 0}\t${title}`
    );
    console.log(`       e.g. ${(samples[w] || []).join(' · ')}`);
  }

  if (process.argv.includes('--seed')) {
    console.log('\nReseeding database…');
    const r = spawnSync('npm', ['run', 'seed'], {
      cwd: ROOT,
      stdio: 'inherit',
      shell: process.platform === 'win32',
    });
    process.exit(r.status || 0);
  }
}

main();
