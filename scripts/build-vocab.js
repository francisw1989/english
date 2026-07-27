'use strict';

const path = require('path');
const fs = require('fs');
const { banks } = require('./vocab-banks');

const SEED_DIR = path.join(__dirname, '..', 'data', 'seeds');

const PACK_SUFFIX = {
  biz_comms: 'biz-comms',
  biz_quote: 'biz-quote',
  power_basics: 'power-basics',
  power_products: 'power-products',
  power_project: 'power-project',
};

const EXAMPLE_TEMPLATES = {
  biz_comms: [
    (term) => `During our call with the utility, we used "${term}" to align on next steps.`,
    (term) => `Please note "${term}" when preparing your visit to the substation project.`,
    (term) => `Our regional manager highlighted "${term}" in the customer development plan.`,
    (term) => `In the meeting minutes, "${term}" was listed as a key action for the sales team.`,
  ],
  biz_quote: [
    (term) => `The commercial team confirmed "${term}" before releasing the revised GIS quotation.`,
    (term) => `Your RFQ response should clearly state "${term}" in the payment section.`,
    (term) => `We included "${term}" in the offer letter for the 220 kV switchgear package.`,
    (term) => `Buyers often ask about "${term}" when comparing bids from EPC contractors.`,
  ],
  power_basics: [
    (term) => `The grid study referenced "${term}" when defining the substation voltage class.`,
    (term) => `Operators must understand "${term}" to assess fault levels on the transmission network.`,
    (term) => `Our proposal explains how "${term}" affects equipment selection for desert climates.`,
    (term) => `"${term}" is a core parameter in the single-line diagram review with the end user.`,
  ],
  power_products: [
    (term) => `The datasheet lists "${term}" for each bay of the 145 kV GIS.`,
    (term) => `Site engineers asked us to clarify "${term}" during the technical clarification meeting.`,
    (term) => `Our breaker design meets the tender requirement for "${term}" under IEC 62271-100.`,
    (term) => `"${term}" was highlighted as a differentiator versus the competing switchgear offer.`,
  ],
  power_project: [
    (term) => `The project manager updated the client on "${term}" at the weekly execution meeting.`,
    (term) => `"${term}" must be completed before energization of the prefabricated substation.`,
    (term) => `The FAT protocol includes a checklist item for "${term}" with witness sign-off.`,
    (term) => `After SAT, the utility requested documentation related to "${term}" for their O&M team.`,
  ],
};

const EXAMPLE_CN = {
  biz_comms: [
    (term, cn) => `与电力公司通话时，我们用「${cn}（${term}）」来对齐下一步安排。`,
    (term, cn) => `拜访变电站项目前，请注意「${cn}（${term}）」相关表达。`,
    (term, cn) => `区域经理在客户开发计划中强调了「${cn}（${term}）」。`,
    (term, cn) => `会议纪要中将「${cn}（${term}）」列为销售团队的关键行动项。`,
  ],
  biz_quote: [
    (term, cn) => `商务团队在发布修订后的 GIS 报价前确认了「${cn}（${term}）」。`,
    (term, cn) => `询价回复的付款章节应明确写出「${cn}（${term}）」。`,
    (term, cn) => `我们在 220 千伏开关设备报价函中写明了「${cn}（${term}）」。`,
    (term, cn) => `EPC 承包商比价时，采购方常会询问「${cn}（${term}）」。`,
  ],
  power_basics: [
    (term, cn) => `电网研究在确定变电站电压等级时引用了「${cn}（${term}）」。`,
    (term, cn) => `调度运行人员需理解「${cn}（${term}）」以评估输电网短路水平。`,
    (term, cn) => `我方方案说明了「${cn}（${term}）」如何影响沙漠环境下的设备选型。`,
    (term, cn) => `「${cn}（${term}）」是与最终用户评审单线图时的核心参数。`,
  ],
  power_products: [
    (term, cn) => `数据表为每个 145 千伏 GIS 间隔列出了「${cn}（${term}）」。`,
    (term, cn) => `现场工程师在技术澄清会上要求我方说明「${cn}（${term}）」。`,
    (term, cn) => `我方断路器设计满足 IEC 62271-100 对「${cn}（${term}）」的招标要求。`,
    (term, cn) => `「${cn}（${term}）」被作为相对竞品开关柜方案的差异化优势。`,
  ],
  power_project: [
    (term, cn) => `项目经理在每周执行会上向客户更新了「${cn}（${term}）」进展。`,
    (term, cn) => `预制式变电站送电前必须完成「${cn}（${term}）」。`,
    (term, cn) => `FAT 方案包含「${cn}（${term}）」见证签字检查项。`,
    (term, cn) => `SAT 后，电力公司向运维团队索要与「${cn}（${term}）」有关的资料。`,
  ],
};

let exampleCounter = 0;

function buildExamples(term, meaning_cn, pack) {
  const enTemplates = EXAMPLE_TEMPLATES[pack] || EXAMPLE_TEMPLATES.biz_comms;
  const cnTemplates = EXAMPLE_CN[pack] || EXAMPLE_CN.biz_comms;
  const idx = exampleCounter++ % enTemplates.length;
  return {
    example_en: enTemplates[idx](term),
    example_cn: cnTemplates[idx](term, meaning_cn),
  };
}

function loadWeek1Keys() {
  const keys = new Set();
  const files = fs.readdirSync(SEED_DIR).filter((f) => f.startsWith('week1-') && f.endsWith('.json'));
  for (const file of files) {
    const arr = JSON.parse(fs.readFileSync(path.join(SEED_DIR, file), 'utf8'));
    for (const item of arr) {
      keys.add(`${item.pack}::${item.term.toLowerCase()}`);
    }
  }
  return keys;
}

function patchWeek1Files() {
  const files = fs.readdirSync(SEED_DIR).filter((f) => f.startsWith('week1-') && f.endsWith('.json'));
  let patched = 0;
  for (const file of files) {
    const full = path.join(SEED_DIR, file);
    const arr = JSON.parse(fs.readFileSync(full, 'utf8'));
    let changed = false;
    for (const item of arr) {
      if (item.week == null) {
        item.week = 1;
        changed = true;
        patched += 1;
      }
    }
    if (changed) {
      fs.writeFileSync(full, JSON.stringify(arr, null, 2) + '\n', 'utf8');
      console.log(`Patched week field in ${file}`);
    }
  }
  return patched;
}

function entryToCard(week, term, meaning_cn, pack, tag) {
  const { example_en, example_cn } = buildExamples(term, meaning_cn, pack);
  return {
    week,
    pack,
    term,
    phonetic: '',
    meaning_cn,
    example_en,
    example_cn,
    tags: [tag],
  };
}

function main() {
  console.log('=== build-vocab.js ===\n');

  const week1Patched = patchWeek1Files();
  if (week1Patched) console.log(`Added week:1 to ${week1Patched} week1 entries\n`);

  const week1Keys = loadWeek1Keys();
  let week1Count = week1Keys.size;

  const weekCounts = { 1: week1Count };
  let skippedDup = 0;
  let grandTotal = week1Count;
  const writtenFiles = [];

  for (let week = 2; week <= 12; week += 1) {
    const entries = banks[week];
    if (!entries) {
      console.warn(`No bank for week ${week}`);
      continue;
    }

    const byPack = {};
    let weekAdded = 0;

    for (const [term, meaning_cn, pack, tag] of entries) {
      const key = `${pack}::${term.toLowerCase()}`;
      if (week1Keys.has(key)) {
        skippedDup += 1;
        continue;
      }
      if (!byPack[pack]) byPack[pack] = [];
      byPack[pack].push(entryToCard(week, term, meaning_cn, pack, tag));
      weekAdded += 1;
    }

    weekCounts[week] = weekAdded;
    grandTotal += weekAdded;

    console.log(`Week ${week}: ${weekAdded} words (${entries.length} in bank, ${entries.length - weekAdded} skipped)`);

    for (const [pack, cards] of Object.entries(byPack)) {
      if (cards.length === 0) continue;
      const suffix = PACK_SUFFIX[pack];
      const filename = `week${week}-${suffix}.json`;
      const outPath = path.join(SEED_DIR, filename);
      fs.writeFileSync(outPath, JSON.stringify(cards, null, 2) + '\n', 'utf8');
      writtenFiles.push({ filename, count: cards.length });
      console.log(`  -> ${filename} (${cards.length})`);
    }
  }

  console.log('\n--- Summary ---');
  console.log('Per-week totals:');
  for (const [wk, count] of Object.entries(weekCounts).sort((a, b) => Number(a[0]) - Number(b[0]))) {
    console.log(`  Week ${wk}: ${count}`);
  }
  console.log(`\nGrand total (week1 + weeks 2-12): ${grandTotal}`);
  console.log(`Skipped duplicates (already in week1): ${skippedDup}`);
  console.log(`Seed files written/updated: ${writtenFiles.length}`);
  console.log('\nDone.');
}

main();
