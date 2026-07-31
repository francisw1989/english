'use strict';

/**
 * Pedagogical week assignment for 考研英语二 core vocab.
 * Weeks align with data/plans/english_ii.json titles.
 *
 * Method: keyword / structure scoring on term + meaning_cn, then capacity balance.
 */

const TARGET_PER_WEEK = Math.ceil(2304 / 12); // ~192

/** Very common stems — prefer Week 1 when not strongly topic-tagged. */
const HIGH_FREQ = new Set(
  `
about above across after again against almost already also always among
another around because before behind below beside between both bring build
business buy call can care carry change child city close come company
complete consider continue control cost country create culture decide
develop difference different difficult do during early easy economy
education effect effort enough especially even every example experience
family far feel few find first follow food force form free friend
future general get give go good government great group grow hand happen
hard have help high history home hope however human idea important
include increase individual information interest international job keep
know large late lead learn leave less level life like likely little
local long look lose major make man many mean member mind money month
more most move much must nation national need never new next night
number offer often old open order other own part particular people
person personal place plan point political possible power present
problem process produce product provide public put question rather real
reason receive recent relate report result right run same school science
second seem sense service set several show similar since small social
society some something special start state still stop strong student
study such support system take talk technology than that their then
there these they thing think this those though through time today
together too toward trade try turn under understand until use usual
value very view want water way week well what when where which while
who whole why will with within without word work world would write year
young ability accept according achieve action activity add advantage
affect agree allow appear apply argue arrive ask available avoid base
become begin believe benefit better big black body book both break
bring build buy cause certain clear common compare complete concern
condition connect contain continue contribute correct cover cut deal
demand depend describe design detail determine develop direct discuss
draw drive drop due each earn ease eat edge empty end energy enjoy
enter equal especially expect express face fail fair fall family fast
fear feature field fill final finish fire fit fix flow focus follow
force forget former forward free fresh front full fun gain game garden
gather generate get gift girl glass goal gold grade green ground grow
guess guide happen happy hard harm hate head health hear heat heavy
hide high hit hold hole hope hot house huge human hunt hurry hurt idea
ignore image impact improve include increase indicate industry influence
inform inside instead intend interest into introduce involve issue item
join joke judge jump just keep key kick kill kind know labor lack land
language large last late laugh launch law lay lead learn least leave
left legal less let letter level lie life lift light like limit line
link list listen little live load local long look lose lot love low
main major make man manage many map mark market marry match material
matter may mean measure media meet member memory mention merely method
middle might mind minute miss mix model modern moment money month mood
moral more morning most mother mouth move much music must name nation
native nature near nearly necessary need neither network never new news
next nice night nine none nor normal north note notice novel now number
object observe obtain occur of off offer office often oil old on once
one only open operate opportunity or order other ought our out outside
over own page pain paint pair paper parent part particular pass past
path patient pattern pay peace people per perform perhaps period person
personal physical pick picture piece place plan plant play please plenty
point police policy political poor popular population position positive
possible post pot potential pound pour power practical practice prepare
present press pressure pretty prevent previous price primary prince
principal principle print prior private probably problem process produce
product professional professor profit program progress project promise
promote proper property protect prove provide public pull purpose push
put quality quarter question quick quiet quite race radio raise range
rate rather reach read ready real reality realize reason receive recent
recognize recommend record reduce refer reflect refuse regard region
relate relative release relevant remain remember remove repeat replace
reply report represent require research resource respect respond
responsibility rest result return reveal rich ride right rise risk river
road rock role roll room rose rough round route row rub rule run safe
safety sail sale salt same sample sand save say scale scene schedule
scheme school science scientific scientist score sea search season seat
second secret section secure see seek seem select self sell send sense
sentence separate series serious serve service set seven several severe
sex shade shadow shake shall shape share sharp she sheet shelf shell
shelter shift shine ship shirt shock shoe shoot shop shore short shot
should shoulder shout show shut sick side sight sign signal significant
silence silent silk silly silver similar simple simply since sing single
sink sir sister sit site situation six size skill skin sky slave sleep
slide slight slightly slip slow small smart smell smile smoke smooth
snake snow so soap social society sock soft soil solar soldier solid
solve some somehow someone something sometimes somewhat somewhere son
song soon sophisticated sorry sort soul sound soup source south southern
space speak special specialist species specific speech speed spell spend
spirit spiritual spite split spoil spoke sponsor sport spot spring square
stable staff stage stain stair stamp stand standard star stare start
state statement station statistics status stay steady steal steam steel
steep steer step stick still stimulate sting stock stomach stone stop
storage store storm story straight strange stranger strategy stream
street strength strengthen stress stretch strict strike string strip
stroke strong structure struggle student studio study stuff stupid style
subject substance succeed success successful such sudden suddenly suffer
sufficient sugar suggest suit suitable sum summer sun sunny super
superior supply support suppose sure surface surprise surround survey
survive suspect sustain swallow swear sweat sweep sweet swell swim swing
switch symbol sympathy system table tackle tag tail take talk tall tank
tap tape target task taste tax tea teach team tear technical technique
technology telephone television tell temper temperature temporary ten
tend tendency tennis tense term terminal terrible territory terror test
text than thank that the theater their them theme themselves then theory
there therefore these they thick thin thing think third this thorough
those though thought thousand threat threaten three through throughout
throw thus ticket tide tidy tie tight till time tin tiny tip tire tired
title to tobacco today toe together toilet tomato tomorrow tone tongue
tonight too tool tooth top topic total touch tough tour toward towel
tower town toy track trade tradition traffic train transfer transform
translate transport trap travel treat treatment tree tremendous trend
trial tribe trick trip troop tropical trouble truck true truly trust
truth try tube tune turn twelve twenty twice twin twist type typical
ugly ultimate ultimately umbrella unable uncle under undergo understand
undertake unemployment unexpected unfortunately uniform union unique unit
unite university unknown unless unlike until unusual up upon upper
upset upstairs urban urge us usage use useful usual usually utility
vacation vacuum vague valid valley valuable value van vanish variable
variation variety various vary vast vegetable vehicle venture verb
verify version vertical very vessel via victim victory video view
village violence violent virtual virtue virus visible vision visit
visitor visual vital vocabulary vocational voice volume voluntary vote
wage wait wake walk wall want war warm warn wash waste watch water wave
way we weak wealth weapon wear weather week weekend weekly weigh weight
welcome welfare well west western wet what whatever wheat wheel when
whenever where whereas wherever whether which while whisper white who
whole whom whose why wide widely widespread wife wild will willing win
wind window wine wing winter wipe wire wisdom wise wish wit with
withdraw within without witness woman wonder wonderful wood wooden wool
word work worker workplace workshop world worry worse worth would wound
wrap write writer writing wrong yard yeah year yellow yes yesterday yet
yield you young your yourself youth zero zone
  `
    .trim()
    .split(/\s+/)
);

const RULES = [
  {
    week: 8,
    weight: 6,
    cn: [
      '图表',
      '图示',
      '柱状',
      '饼图',
      '曲线',
      '上升',
      '下降',
      '增长',
      '减少',
      '波动',
      '趋势',
      '比例',
      '百分比',
      '数据',
      '统计',
      '峰值',
      '最低',
      '最高',
      '显著',
      '急剧',
      '缓慢',
      '稳定',
      '对比',
      '相比',
      '大约',
      '约占',
      '翻倍',
      '减半',
      '幅度',
      '份额',
      '构成',
      '描述',
      '表明',
      '显示',
      '反映',
    ],
    en: [
      'chart',
      'graph',
      'figure',
      'table',
      'percent',
      'percentage',
      'proportion',
      'ratio',
      'increase',
      'decrease',
      'rise',
      'fall',
      'drop',
      'grow',
      'growth',
      'decline',
      'trend',
      'fluctuate',
      'peak',
      'statistics',
      'statistic',
      'data',
      'survey',
      'bar',
      'pie',
      'line',
      'soar',
      'plunge',
      'surge',
      'account',
      'constitute',
      'illustrate',
      'depict',
      'demonstrate',
    ],
  },
  {
    week: 9,
    weight: 5.5,
    cn: [
      '建议',
      '措施',
      '观点',
      '认为',
      '主张',
      '赞成',
      '反对',
      '结论',
      '因此',
      '总之',
      '综上所述',
      '应该',
      '必须',
      '呼吁',
      '解决',
      '应对',
      '改善',
      '提高',
      '加强',
      '重视',
      '意识',
      '责任',
      '态度',
      '看法',
      '评论',
      '论述',
      '论证',
      '说服',
      '提倡',
      '鼓励',
      '支持',
      '反对',
      '利弊',
      '优缺点',
      '好处',
      '坏处',
      '危害',
      '意义',
      '重要性',
    ],
    en: [
      'suggest',
      'suggestion',
      'recommend',
      'recommendation',
      'propose',
      'proposal',
      'measure',
      'solution',
      'solve',
      'conclude',
      'conclusion',
      'opinion',
      'view',
      'argue',
      'argument',
      'claim',
      'assert',
      'advocate',
      'urge',
      'persuade',
      'convince',
      'advantage',
      'disadvantage',
      'benefit',
      'drawback',
      'essential',
      'critical',
      'vital',
      'importance',
      'awareness',
      'attitude',
      'responsibility',
      'should',
      'must',
      'ought',
      'therefore',
      'thus',
      'hence',
      'overall',
      'summarize',
    ],
  },
  {
    week: 4,
    weight: 5.5,
    cn: [
      '因为',
      '由于',
      '因此',
      '所以',
      '导致',
      '引起',
      '造成',
      '然而',
      '但是',
      '尽管',
      '虽然',
      '即使',
      '相反',
      '对比',
      '比较',
      '例如',
      '比如',
      '举例',
      '换言之',
      '也就是说',
      '此外',
      '另外',
      '而且',
      '并且',
      '首先',
      '其次',
      '最后',
      '总之',
      '一方面',
      '另一方面',
      '一方面',
      '前提',
      '条件',
      '除非',
      '只要',
      '无论',
      '无论',
      '结果',
      '原因',
      '因果',
    ],
    en: [
      'because',
      'therefore',
      'hence',
      'consequently',
      'accordingly',
      'cause',
      'result',
      'however',
      'although',
      'though',
      'despite',
      'whereas',
      'nevertheless',
      'nonetheless',
      'instead',
      'contrast',
      'compare',
      'comparison',
      'example',
      'instance',
      'namely',
      'furthermore',
      'moreover',
      'besides',
      'additionally',
      'firstly',
      'secondly',
      'finally',
      'lastly',
      'overall',
      'unless',
      'provided',
      'whatever',
      'whenever',
      'wherever',
    ],
  },
  {
    week: 5,
    weight: 5,
    cn: [
      '搭配',
      '短语',
      '习语',
      '近义',
      '同义',
      '反义',
      '辨析',
      '逻辑',
      '衔接',
      '连贯',
      '转折',
      '递进',
      '并列',
      '定语',
      '状语',
      '介词',
      '连词',
      '副词',
      '代词',
      '冠词',
      '时态',
      '语态',
      '语气',
      '固定',
    ],
    en: [
      'although',
      'though',
      'despite',
      'whereas',
      'nevertheless',
      'nonetheless',
      'meanwhile',
      'likewise',
      'similarly',
      'conversely',
      'otherwise',
      'either',
      'neither',
      'whenever',
      'wherever',
      'whatever',
      'whichever',
      'hardly',
      'scarcely',
      'barely',
      'merely',
      'nearly',
      'primarily',
      'especially',
      'particularly',
      'specifically',
      'generally',
      'typically',
      'frequently',
      'occasionally',
      'rarely',
      'seldom',
      'collocation',
      'synonym',
      'antonym',
    ],
  },
  {
    week: 6,
    weight: 5,
    cn: [
      '标题',
      '小标题',
      '段落',
      '主题',
      '主旨',
      '大意',
      '概括',
      '总结',
      '匹配',
      '对应',
      '信息',
      '细节',
      '要点',
      '关键',
      '核心',
      '中心思想',
      '作者',
      '意图',
      '目的',
      '态度',
      '语气',
      '暗示',
      '推断',
      '推测',
      '提及',
      '涉及',
      '关于',
      '有关',
    ],
    en: [
      'title',
      'heading',
      'headline',
      'paragraph',
      'passage',
      'section',
      'theme',
      'topic',
      'main',
      'idea',
      'summary',
      'summarize',
      'outline',
      'overview',
      'match',
      'corresponding',
      'relevant',
      'relate',
      'concerning',
      'regarding',
      'involve',
      'mention',
      'imply',
      'imply',
      'infer',
      'inference',
      'attitude',
      'tone',
      'purpose',
      'intention',
      'focus',
      'emphasize',
      'highlight',
      'key',
      'core',
      'central',
      'essential',
      'primary',
      'chief',
      'major',
    ],
  },
  {
    week: 2,
    weight: 4.5,
    cn: [
      '社会',
      '教育',
      '学校',
      '学生',
      '教师',
      '大学',
      '学习',
      '知识',
      '科技',
      '技术',
      '科学',
      '研究',
      '网络',
      '互联网',
      '数字',
      '信息',
      '媒体',
      '文化',
      '艺术',
      '文学',
      '历史',
      '传统',
      '家庭',
      '父母',
      '儿童',
      '孩子',
      '青年',
      '老年',
      '健康',
      '医疗',
      '疾病',
      '体育',
      '运动',
      '环境',
      '污染',
      '气候',
      '能源',
      '生态',
      '道德',
      '伦理',
      '价值观',
      '平等',
      '公平',
      '歧视',
      '性别',
      '人口',
      '城市化',
      '社区',
      '公众',
      '舆论',
    ],
    en: [
      'society',
      'social',
      'education',
      'educational',
      'school',
      'university',
      'college',
      'student',
      'teacher',
      'professor',
      'learn',
      'learning',
      'knowledge',
      'science',
      'scientific',
      'technology',
      'technical',
      'digital',
      'internet',
      'online',
      'computer',
      'research',
      'media',
      'culture',
      'cultural',
      'art',
      'literature',
      'history',
      'tradition',
      'family',
      'parent',
      'child',
      'youth',
      'health',
      'medical',
      'disease',
      'sport',
      'environment',
      'pollution',
      'climate',
      'ecology',
      'energy',
      'ethic',
      'moral',
      'equality',
      'discrimination',
      'gender',
      'population',
      'urban',
      'community',
      'public',
    ],
  },
  {
    week: 3,
    weight: 4.5,
    cn: [
      '经济',
      '金融',
      '市场',
      '贸易',
      '商业',
      '企业',
      '公司',
      '管理',
      '经营',
      '投资',
      '消费',
      '生产',
      '产业',
      '工业',
      '农业',
      '就业',
      '失业',
      '职业',
      '工作',
      '职场',
      '员工',
      '雇主',
      '工资',
      '薪酬',
      '利润',
      '成本',
      '价格',
      '税收',
      '政策',
      '政府',
      '法律',
      '法规',
      '制度',
      '改革',
      '发展',
      '增长',
      '竞争',
      '合作',
      '国际',
      '全球',
      '出口',
      '进口',
      '货币',
      '银行',
      '财政',
      '预算',
      '危机',
      '风险',
      '战略',
      '营销',
      '品牌',
      '客户',
      '服务',
      '质量',
      '效率',
      '绩效',
      '领导',
      '团队',
      '组织',
      '会议',
      '谈判',
      '合同',
    ],
    en: [
      'economy',
      'economic',
      'finance',
      'financial',
      'market',
      'trade',
      'business',
      'enterprise',
      'company',
      'corporation',
      'firm',
      'manage',
      'management',
      'manager',
      'invest',
      'investment',
      'consume',
      'consumer',
      'consumption',
      'produce',
      'production',
      'industry',
      'industrial',
      'agriculture',
      'employ',
      'employment',
      'unemployment',
      'employee',
      'employer',
      'career',
      'job',
      'workplace',
      'salary',
      'wage',
      'profit',
      'cost',
      'price',
      'tax',
      'policy',
      'government',
      'law',
      'legal',
      'regulation',
      'reform',
      'develop',
      'development',
      'compete',
      'competition',
      'cooperate',
      'cooperation',
      'global',
      'international',
      'export',
      'import',
      'currency',
      'bank',
      'budget',
      'crisis',
      'risk',
      'strategy',
      'marketing',
      'brand',
      'customer',
      'client',
      'service',
      'quality',
      'efficiency',
      'performance',
      'leadership',
      'leader',
      'team',
      'organization',
      'meeting',
      'negotiate',
      'negotiation',
      'contract',
    ],
  },
  {
    week: 7,
    weight: 4,
    cn: [
      '抽象',
      '概念',
      '本质',
      '性质',
      '特征',
      '属性',
      '现象',
      '过程',
      '机制',
      '结构',
      '系统',
      '理论',
      '原则',
      '原理',
      '假设',
      '推论',
      '分析',
      '综合',
      '评估',
      '评价',
      '判断',
      '界定',
      '定义',
      '阐述',
      '陈述',
      '表明',
      '揭示',
      '体现',
      '反映',
      '构成',
      '形成',
      '产生',
      '导致',
      '促使',
      '使得',
      '使得',
      '加以',
      '予以',
      '进行',
      '开展',
      '实施',
      '执行',
      '维持',
      '保持',
      '具备',
      '具有',
      '存在',
      '缺乏',
      '不足',
      '充分',
      '必要',
      '可能',
      '潜在',
      '显著',
      '相对',
      '绝对',
      '客观',
      '主观',
      '长远',
      '短期',
      '根本上',
      '实质上',
      '在某种程度上',
    ],
    en: [
      'abstract',
      'concept',
      'notion',
      'essence',
      'nature',
      'characteristic',
      'attribute',
      'phenomenon',
      'mechanism',
      'structure',
      'system',
      'theory',
      'principle',
      'hypothesis',
      'analyze',
      'analysis',
      'synthesize',
      'evaluate',
      'evaluation',
      'assess',
      'assessment',
      'define',
      'definition',
      'elaborate',
      'illustrate',
      'demonstrate',
      'reveal',
      'reflect',
      'constitute',
      'comprise',
      'generate',
      'facilitate',
      'enable',
      'maintain',
      'sustain',
      'possess',
      'exist',
      'absence',
      'lack',
      'sufficient',
      'necessary',
      'potential',
      'significant',
      'relative',
      'absolute',
      'objective',
      'subjective',
      'fundamental',
      'substantial',
      'respectively',
      'namely',
      'whereby',
      'wherein',
      'thereby',
      'thereof',
      'undergo',
      'undertake',
      'undergo',
      'render',
      'deem',
      'regard',
      'consider',
      'perceive',
      'conceive',
      'comprehend',
      'interpret',
      'interpretation',
    ],
  },
];
function hasEnKey(term, keys) {
  const t = String(term || '').toLowerCase();
  for (const k of keys) {
    const key = String(k || '').toLowerCase();
    if (!key || key.length < 3) continue;
    if (t === key) return true;
    if (key.length >= 5 && (t.startsWith(key) || key.startsWith(t))) {
      if (Math.abs(t.length - key.length) <= 4) return true;
    }
  }
  return false;
}

function hasCnKey(meaning, keys) {
  const m = String(meaning || '');
  for (const k of keys) {
    if (k && m.includes(k)) return true;
  }
  return false;
}

function isPolysemous(meaning) {
  const m = String(meaning || '');
  const posHits = (m.match(/\b(?:n|v|a|ad|vt|vi|prep|conj|pron)\./gi) || [])
    .length;
  const semis = (m.match(/[;；]/g) || []).length;
  return posHits >= 2 || semis >= 2;
}

function isConfusableCandidate(term, meaning) {
  const t = String(term || '').toLowerCase();
  if (t.length <= 3) return true;
  if (t.length <= 5 && /^(un|in|im|ir|dis|re|pre)/.test(t)) return true;
  if (/(ence|ance|able|ible|sion|tion|ative|itive)$/.test(t) && t.length <= 10)
    return true;
  if (isPolysemous(meaning) && t.length <= 7) return true;
  return false;
}

function isFunctionWord(meaning) {
  return /\b(?:ad|prep|conj|pron)\./i.test(String(meaning || ''));
}

function scoreCard(card) {
  const term = String(card.term || '').toLowerCase().trim();
  const meaning = String(card.meaning_cn || '');
  const scores = Object.fromEntries(
    Array.from({ length: 12 }, (_, i) => [i + 1, 0])
  );

  for (const rule of RULES) {
    let hit = 0;
    if (hasCnKey(meaning, rule.cn)) hit += 1;
    if (hasEnKey(term, rule.en)) hit += 1.4;
    if (hit > 0) scores[rule.week] += rule.weight * hit;
  }

  if (HIGH_FREQ.has(term)) scores[1] += 5.5;
  if (term.length <= 5 && HIGH_FREQ.has(term)) scores[1] += 1.5;

  if (isFunctionWord(meaning)) scores[5] += 4.2;

  if (isPolysemous(meaning)) scores[10] += 5;
  if ((meaning.match(/[;；]/g) || []).length >= 1) scores[10] += 1.2;

  if (/tion$|sion$|ment$|ance$|ence$|ity$|ness$|ism$|ology$/.test(term)) {
    scores[11] += 3;
  }
  if (/\b(?:vt|vi)\./i.test(meaning) && term.length >= 7) scores[11] += 1.2;

  if (isConfusableCandidate(term, meaning)) scores[12] += 3;
  if (HIGH_FREQ.has(term) && isPolysemous(meaning)) scores[12] += 1.2;

  return scores;
}

function bestWeek(scores, allowed) {
  let best = null;
  let bestScore = -1;
  for (const w of allowed) {
    const s = scores[w] || 0;
    if (s > bestScore) {
      bestScore = s;
      best = w;
    }
  }
  return { week: best, score: bestScore };
}

/**
 * Topic weeks (2–9) only take real keyword hits;
 * leftovers go to 打底 / 复盘 / 易混 so titles stay meaningful.
 */
function assignPedagogicalWeeks(cards) {
  const n = cards.length;
  const softCap = Math.ceil(n / 12) + 40;
  const counts = Object.fromEntries(
    Array.from({ length: 12 }, (_, i) => [i + 1, 0])
  );
  const assigned = new Array(n).fill(0);

  const scored = cards.map((card, index) => ({
    index,
    card,
    scores: scoreCard(card),
  }));

  scored.sort((a, b) => {
    const aMax = Math.max(...Object.values(a.scores));
    const bMax = Math.max(...Object.values(b.scores));
    return bMax - aMax;
  });

  function place(item, week) {
    assigned[item.index] = week;
    counts[week] += 1;
  }

  function placeBest(item, weeks, minScore) {
    const ordered = [...weeks].sort(
      (x, y) => (item.scores[y] || 0) - (item.scores[x] || 0)
    );
    for (const w of ordered) {
      if ((item.scores[w] || 0) < minScore) continue;
      if (counts[w] < softCap) {
        place(item, w);
        return true;
      }
    }
    return false;
  }

  const TOPIC = [2, 3, 4, 5, 6, 7, 8, 9];
  const BUCKET = [1, 10, 11, 12];

  for (const item of scored) {
    if (assigned[item.index]) continue;
    placeBest(item, TOPIC, 4.5);
  }

  for (const item of scored) {
    if (assigned[item.index]) continue;
    if ((item.scores[1] || 0) >= 5) placeBest(item, [1, ...BUCKET], 5);
  }

  for (const item of scored) {
    if (assigned[item.index]) continue;
    placeBest(item, [10, 12, 11, 1], 3);
  }

  for (const item of scored) {
    if (assigned[item.index]) continue;
    const prefer = [...BUCKET].sort((a, b) => counts[a] - counts[b]);
    const { week } = bestWeek(item.scores, prefer);
    place(item, week || prefer[0]);
  }

  // Top-up thin topic weeks from review/base pools using secondary scores
  const MIN_WEEK = Math.max(80, Math.floor(n / 18));
  const MAX_BUCKET = Math.ceil(n / 10);
  for (const topic of TOPIC) {
    if (counts[topic] >= MIN_WEEK) continue;
    const need = MIN_WEEK - counts[topic];
    const donors = [];
    for (let i = 0; i < n; i += 1) {
      const w = assigned[i];
      if (!BUCKET.includes(w)) continue;
      if (counts[w] <= MIN_WEEK) continue;
      const s = scoreCard(cards[i])[topic] || 0;
      if (s >= 1.5) donors.push({ i, s, w });
    }
    donors.sort((a, b) => b.s - a.s);
    let moved = 0;
    for (const d of donors) {
      if (moved >= need) break;
      if (counts[d.w] <= MIN_WEEK) continue;
      assigned[d.i] = topic;
      counts[d.w] -= 1;
      counts[topic] += 1;
      moved += 1;
    }
  }

  // Cap oversized bucket weeks by spilling to other underfilled buckets
  const idealBucket = Math.floor(
    BUCKET.reduce((s, w) => s + counts[w], 0) / BUCKET.length
  );
  for (let iter = 0; iter < 3; iter += 1) {
    for (let i = 0; i < n; i += 1) {
      const w = assigned[i];
      if (!BUCKET.includes(w) || counts[w] <= Math.max(idealBucket + 30, MAX_BUCKET))
        continue;
      const scores = scoreCard(cards[i]);
      let dest = null;
      let best = -1;
      for (const u of BUCKET) {
        if (u === w || counts[u] >= idealBucket + 10) continue;
        const s = scores[u] || 0;
        if (s >= best) {
          best = s;
          dest = u;
        }
      }
      if (dest != null) {
        assigned[i] = dest;
        counts[w] -= 1;
        counts[dest] += 1;
      }
    }
  }

  return assigned;
}

function classifyCards(cards) {
  const weeks = assignPedagogicalWeeks(cards);
  return cards.map((c, i) => {
    const tags = (c.tags || []).filter(
      (t) => !/^week\d+$/.test(t) && t !== 'imported'
    );
    return {
      ...c,
      week: weeks[i],
      tags: Array.from(
        new Set([...tags, 'kaoyan', 'english_ii', 'imported', `week${weeks[i]}`])
      ),
    };
  });
}

module.exports = {
  assignPedagogicalWeeks,
  classifyCards,
  scoreCard,
  TARGET_PER_WEEK,
};
