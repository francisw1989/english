# 自学英语

按学习主题背单词的自学站点：海外电力销售、考研英语二等主题可切换；词库与生词本统一，间隔重复巩固词量。

（原 VoltVocab / 海外电力销售词库）

## 技术栈

- 前端：React + Vite
- 后端：Node.js + Express
- 数据库：SQLite（`server/data/vocab.db`）

## 快速开始

需要 **Node.js 18+**（推荐 20）。项目根目录有 `.nvmrc`：

```bash
nvm use   # 或 nvm use 20

# 根目录
npm install
npm run install:all

# 导入词库（第 1 阶段种子词）
npm run seed

# 同时启动 API(3001) 与前端(5173)
npm run dev
```

浏览器打开：http://localhost:5173

1. 注册账号  
2. 今日页查看新词额度与词量进度  
3. 「学新词」→ 翻面 → 评分  
4. 「复习」清掉到期卡片  

## 学习方式

- 每日新词默认 30（可在数据库 `user_settings` 调整）
- 评分：忘记 / 困难 / 认识 / 简单（精简 SM-2）
- 词包：商务沟通、报价交付、电力系统基础、电力产品、项目交付

## 学习主题

顶栏可切换 **学习主题**，学新词 / 复习 / 今日 / 考试 / 词包按主题隔离：

- `power_sales`：海外电力销售（现有 5 个词包）
- `english_ii`：考研英语二（词包 `english_ii_core`，已从 `data/raw/dc.txt` 导入约 2300 词）

导入 / 重建英语二词表：

```bash
node scripts/import-dc-english-ii.js data/raw/dc.txt
npm run seed
```

**词库**与**生词本**仍是统一入口；词库可用「全部主题」查看跨主题词条。

## 追加后续阶段词表 / 重建词库

词库已覆盖 **12 阶段约 1950 词**。若改了 `scripts/vocab-banks.js`：

```bash
npm run build:vocab   # 重新生成 data/seeds/*.json
npm run seed          # 写入 SQLite
```

或只手工往 `data/seeds/` 加 JSON，再执行 `npm run seed`。

每项格式：

```json
{
  "week": 2,
  "pack": "biz_comms",
  "term": "lead",
  "phonetic": "",
  "meaning_cn": "销售线索",
  "example_en": "We qualified this lead after the site survey.",
  "example_cn": "现场勘察后我们确认了这条销售线索。",
  "tags": ["sales"]
}
```

可用 `pack` 值：

- `biz_comms`
- `biz_quote`
- `power_basics`
- `power_products`
- `power_project`

已有词按 `pack + term` 更新；用户学习进度保留。

整体计划按主题配置在 `data/plans/{themeCode}.json`（如 `power_sales.json`、`english_ii.json`），前端「计划」页展示当前主题进度。新主题只要补一份 JSON 即可启用计划。

各阶段短文在 `data/readings.json`（英中对照 + 关键词高亮），计划页/今日页可进入「本阶段短文」，支持标记已读与已记忆。

## 单独启动

```bash
npm run dev:server
npm run dev:client
```

## 说明

- JWT 密钥见 `server/.env`
- 生产环境请修改 `JWT_SECRET`
- Node 需要 **18+**（推荐 `nvm use 20`，见 `.nvmrc`）
