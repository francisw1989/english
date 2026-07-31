const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const db = require('./db');

const themes = [
  {
    code: 'power_sales',
    name: '海外电力销售',
    description: '商务沟通与电力行业英语，面向海外销售场景',
    sort_order: 1,
  },
  {
    code: 'english_ii',
    name: '考研英语二',
    description: '管理类联考 / MEM 英语二词汇',
    sort_order: 2,
  },
];

const packs = [
  {
    code: 'biz_comms',
    name: '商务沟通',
    description: '客户联络、拜访、邮件跟进常用表达',
    sort_order: 1,
    theme: 'power_sales',
  },
  {
    code: 'biz_quote',
    name: '报价交付',
    description: '询盘、报价、交期、付款与贸易术语',
    sort_order: 2,
    theme: 'power_sales',
  },
  {
    code: 'power_basics',
    name: '电力系统基础',
    description: '发输配、变电站与电压等级基础词',
    sort_order: 3,
    theme: 'power_sales',
  },
  {
    code: 'power_products',
    name: '电力产品',
    description: 'GIS、断路器、开关柜等一次设备',
    sort_order: 4,
    theme: 'power_sales',
  },
  {
    code: 'power_project',
    name: '项目交付',
    description: '招投标、测试、安装调试与售后',
    sort_order: 5,
    theme: 'power_sales',
  },
  {
    code: 'english_ii_core',
    name: '英语二核心词',
    description: '考研英语二 / 管理类联考核心词汇',
    sort_order: 1,
    theme: 'english_ii',
  },
];

function weekFromFilename(file) {
  const m = String(file).match(/week(\d+)/i);
  return m ? Number(m[1]) : 1;
}

function loadSeedFiles() {
  const seedDir = path.join(__dirname, '..', '..', 'data', 'seeds');
  const files = fs
    .readdirSync(seedDir)
    .filter((f) => f.endsWith('.json'))
    .sort();
  const words = [];
  for (const file of files) {
    const raw = fs.readFileSync(path.join(seedDir, file), 'utf8');
    const parsed = JSON.parse(raw);
    const list = Array.isArray(parsed) ? parsed : parsed.words || [];
    const fallbackWeek = weekFromFilename(file);
    for (const w of list) {
      words.push({ ...w, week: Number(w.week) || fallbackWeek, _file: file });
    }
  }
  return words;
}

function seed() {
  const insertTheme = db.prepare(
    `
    INSERT INTO themes (code, name, description, sort_order)
    VALUES (@code, @name, @description, @sort_order)
    ON CONFLICT(code) DO UPDATE SET
      name = excluded.name,
      description = excluded.description,
      sort_order = excluded.sort_order
  `
  );

  const getThemeId = db.prepare('SELECT id FROM themes WHERE code = ?');

  const insertPack = db.prepare(
    `
    INSERT INTO packs (code, name, description, sort_order, theme_id)
    VALUES (@code, @name, @description, @sort_order, @theme_id)
    ON CONFLICT(code) DO UPDATE SET
      name = excluded.name,
      description = excluded.description,
      sort_order = excluded.sort_order,
      theme_id = excluded.theme_id
  `
  );

  const getPackId = db.prepare('SELECT id FROM packs WHERE code = ?');

  const insertWord = db.prepare(
    `
    INSERT INTO words (pack_id, term, phonetic, meaning_cn, example_en, example_cn, tags, week)
    VALUES (@pack_id, @term, @phonetic, @meaning_cn, @example_en, @example_cn, @tags, @week)
    ON CONFLICT(pack_id, term) DO UPDATE SET
      phonetic = excluded.phonetic,
      meaning_cn = excluded.meaning_cn,
      example_en = excluded.example_en,
      example_cn = excluded.example_cn,
      tags = excluded.tags,
      week = excluded.week
  `
  );

  const words = loadSeedFiles();

  const tx = db.transaction(() => {
    for (const t of themes) insertTheme.run(t);
    for (const p of packs) {
      const theme = getThemeId.get(p.theme);
      if (!theme) {
        console.warn(`Skip pack "${p.code}": unknown theme ${p.theme}`);
        continue;
      }
      insertPack.run({
        code: p.code,
        name: p.name,
        description: p.description,
        sort_order: p.sort_order,
        theme_id: theme.id,
      });
    }
    let count = 0;
    const byWeek = {};
    for (const w of words) {
      const pack = getPackId.get(w.pack);
      if (!pack) {
        console.warn(`Skip word "${w.term}": unknown pack ${w.pack}`);
        continue;
      }
      insertWord.run({
        pack_id: pack.id,
        term: w.term,
        phonetic: w.phonetic || '',
        meaning_cn: w.meaning_cn,
        example_en: w.example_en,
        example_cn: w.example_cn,
        tags: JSON.stringify(w.tags || []),
        week: w.week || 1,
      });
      count += 1;
      byWeek[w.week] = (byWeek[w.week] || 0) + 1;
    }
    return { count, byWeek };
  });

  const { count, byWeek } = tx();
  console.log(`Seeded ${themes.length} themes, ${packs.length} packs, upserted ${count} words.`);
  console.log('By week:', byWeek);
}

seed();
