'use strict';

const banks = {
  2: [
      [
          "qualify a lead",
          "确认/筛选销售线索",
          "biz_comms",
          "sales"
      ],
      [
          "cold call",
          "陌生拜访/电话开发",
          "biz_comms",
          "sales"
      ],
      [
          "site visit",
          "现场拜访",
          "biz_comms",
          "meeting"
      ],
      [
          "kick the tires",
          "初步考察/试探",
          "biz_comms",
          "sales"
      ],
      [
          "gatekeeper",
          "门卫型对接人",
          "biz_comms",
          "sales"
      ],
      [
          "champion",
          "内部推动者",
          "biz_comms",
          "sales"
      ],
      [
          "buying committee",
          "采购决策委员会",
          "biz_comms",
          "sales"
      ],
      [
          "discovery call",
          "需求挖掘通话",
          "biz_comms",
          "sales"
      ],
      [
          "agenda",
          "会议议程",
          "biz_comms",
          "meeting"
      ],
      [
          "minutes",
          "会议纪要",
          "biz_comms",
          "meeting"
      ],
      [
          "action item",
          "待办事项",
          "biz_comms",
          "meeting"
      ],
      [
          "touch base",
          "通个气/简单同步",
          "biz_comms",
          "email"
      ],
      [
          "circle back",
          "回头再沟通",
          "biz_comms",
          "email"
      ],
      [
          "loop in",
          "把某人拉进沟通",
          "biz_comms",
          "email"
      ],
      [
          "cc",
          "抄送",
          "biz_comms",
          "email"
      ],
      [
          "bcc",
          "密送",
          "biz_comms",
          "email"
      ],
      [
          "as discussed",
          "如先前讨论",
          "biz_comms",
          "email"
      ],
      [
          "per our conversation",
          "根据我们的谈话",
          "biz_comms",
          "email"
      ],
      [
          "look forward to",
          "期待",
          "biz_comms",
          "email"
      ],
      [
          "at your earliest convenience",
          "在您方便时尽快",
          "biz_comms",
          "email"
      ],
      [
          "kindly",
          "烦请",
          "biz_comms",
          "email"
      ],
      [
          "please be advised",
          "敬请知悉",
          "biz_comms",
          "email"
      ],
      [
          "for your reference",
          "供您参考",
          "biz_comms",
          "email"
      ],
      [
          "for your information",
          "供您了解（FYI）",
          "biz_comms",
          "email"
      ],
      [
          "as soon as possible",
          "尽快",
          "biz_comms",
          "email"
      ],
      [
          "priority",
          "优先级",
          "biz_comms",
          "sales"
      ],
      [
          "urgent",
          "紧急的",
          "biz_comms",
          "email"
      ],
      [
          "postpone",
          "推迟",
          "biz_comms",
          "meeting"
      ],
      [
          "reschedule",
          "改期",
          "biz_comms",
          "meeting"
      ],
      [
          "no-show",
          "爽约未到",
          "biz_comms",
          "meeting"
      ],
      [
          "rapport",
          "融洽关系",
          "biz_comms",
          "sales"
      ],
      [
          "credibility",
          "可信度",
          "biz_comms",
          "sales"
      ],
      [
          "value proposition",
          "价值主张",
          "biz_comms",
          "sales"
      ],
      [
          "elevator pitch",
          "电梯演讲/一分钟介绍",
          "biz_comms",
          "sales"
      ],
      [
          "talking points",
          "发言要点",
          "biz_comms",
          "meeting"
      ],
      [
          "grid code",
          "电网规程",
          "power_basics",
          "standard"
      ],
      [
          "system voltage",
          "系统电压",
          "power_basics",
          "param"
      ],
      [
          "nominal voltage",
          "标称电压",
          "power_basics",
          "param"
      ],
      [
          "highest voltage",
          "最高电压",
          "power_basics",
          "param"
      ],
      [
          "frequency",
          "频率",
          "power_basics",
          "param"
      ],
      [
          "Hz",
          "赫兹",
          "power_basics",
          "unit"
      ],
      [
          "three-phase",
          "三相",
          "power_basics",
          "tech"
      ],
      [
          "single-phase",
          "单相",
          "power_basics",
          "tech"
      ],
      [
          "neutral",
          "中性点/中性线",
          "power_basics",
          "tech"
      ],
      [
          "grounding",
          "接地",
          "power_basics",
          "safety"
      ],
      [
          "fault current",
          "故障电流",
          "power_basics",
          "param"
      ],
      [
          "load flow",
          "潮流",
          "power_basics",
          "grid"
      ],
      [
          "power factor",
          "功率因数",
          "power_basics",
          "param"
      ],
      [
          "reactive power",
          "无功功率",
          "power_basics",
          "param"
      ],
      [
          "active power",
          "有功功率",
          "power_basics",
          "param"
      ],
      [
          "MW",
          "兆瓦",
          "power_basics",
          "unit"
      ],
      [
          "MVA",
          "兆伏安",
          "power_basics",
          "unit"
      ],
      [
          "A",
          "安培",
          "power_basics",
          "unit"
      ],
      [
          "switching",
          "倒闸/开关操作",
          "power_basics",
          "ops"
      ],
      [
          "blackout",
          "大面积停电",
          "power_basics",
          "ops"
      ],
      [
          "brownout",
          "电压降低/限电",
          "power_basics",
          "ops"
      ],
      [
          "peak demand",
          "峰值需求",
          "power_basics",
          "grid"
      ],
      [
          "base load",
          "基荷",
          "power_basics",
          "grid"
      ],
      [
          "spinning reserve",
          "旋转备用",
          "power_basics",
          "grid"
      ],
      [
          "interconnection",
          "互联/并网连接",
          "power_basics",
          "grid"
      ],
      [
          "grid connection",
          "并网",
          "power_basics",
          "grid"
      ],
      [
          "step-up",
          "升压",
          "power_basics",
          "grid"
      ],
      [
          "step-down",
          "降压",
          "power_basics",
          "grid"
      ],
      [
          "incoming",
          "进线",
          "power_basics",
          "grid"
      ],
      [
          "outgoing",
          "出线",
          "power_basics",
          "grid"
      ],
      [
          "ring main",
          "环网",
          "power_basics",
          "grid"
      ],
      [
          "radial network",
          "放射式网络",
          "power_basics",
          "grid"
      ],
      [
          "n-1 criterion",
          "N-1 准则",
          "power_basics",
          "grid"
      ],
      [
          "redundancy",
          "冗余",
          "power_basics",
          "grid"
      ],
      [
          "contingency",
          "事故备用/应急工况",
          "power_basics",
          "grid"
      ],
      [
          "islanding",
          "孤岛运行",
          "power_basics",
          "grid"
      ],
      [
          "harmonic",
          "谐波",
          "power_basics",
          "tech"
      ],
      [
          "transient",
          "暂态",
          "power_basics",
          "tech"
      ],
      [
          "overvoltage",
          "过电压",
          "power_basics",
          "tech"
      ],
      [
          "undervoltage",
          "欠电压",
          "power_basics",
          "tech"
      ],
      [
          "short-circuit level",
          "短路水平",
          "power_basics",
          "param"
      ],
      [
          "withstand",
          "耐受",
          "power_basics",
          "param"
      ],
      [
          "creepage",
          "爬电",
          "power_basics",
          "tech"
      ],
      [
          "clearance",
          "电气间隙",
          "power_basics",
          "tech"
      ],
      [
          "pollution level",
          "污秽等级",
          "power_basics",
          "env"
      ],
      [
          "altitude",
          "海拔",
          "power_basics",
          "env"
      ],
      [
          "ambient temperature",
          "环境温度",
          "power_basics",
          "env"
      ],
      [
          "humidity",
          "湿度",
          "power_basics",
          "env"
      ],
      [
          "seismic",
          "抗震的",
          "power_basics",
          "env"
      ],
      [
          "indoor",
          "户内",
          "power_basics",
          "scenario"
      ],
      [
          "outdoor",
          "户外",
          "power_basics",
          "scenario"
      ],
      [
          "switchyard",
          "开关站",
          "power_basics",
          "grid"
      ],
      [
          "control building",
          "控制室建筑",
          "power_basics",
          "grid"
      ],
      [
          "relay room",
          "继电保护室",
          "power_basics",
          "grid"
      ],
      [
          "SCADA",
          "数据采集与监控系统",
          "power_basics",
          "secondary"
      ],
      [
          "RTU",
          "远程终端单元",
          "power_basics",
          "secondary"
      ],
      [
          "IED",
          "智能电子设备",
          "power_basics",
          "secondary"
      ],
      [
          "bay controller",
          "间隔控制器",
          "power_basics",
          "secondary"
      ],
      [
          "protection scheme",
          "保护方案",
          "power_basics",
          "secondary"
      ],
      [
          "differential protection",
          "差动保护",
          "power_basics",
          "secondary"
      ],
      [
          "overcurrent protection",
          "过流保护",
          "power_basics",
          "secondary"
      ],
      [
          "distance protection",
          "距离保护",
          "power_basics",
          "secondary"
      ],
      [
          "lockout",
          "闭锁",
          "power_basics",
          "ops"
      ],
      [
          "interlock",
          "联锁",
          "power_basics",
          "ops"
      ],
      [
          "permit to work",
          "工作许可",
          "power_basics",
          "safety"
      ],
      [
          "LOTO",
          "上锁挂牌",
          "power_basics",
          "safety"
      ],
      [
          "PPE",
          "个人防护装备",
          "power_basics",
          "safety"
      ],
      [
          "arc flash",
          "电弧闪光",
          "power_basics",
          "safety"
      ],
      [
          "touch potential",
          "接触电位",
          "power_basics",
          "safety"
      ],
      [
          "step potential",
          "跨步电位",
          "power_basics",
          "safety"
      ],
      [
          "earthing grid",
          "接地网",
          "power_basics",
          "safety"
      ],
      [
          "equipotential",
          "等电位",
          "power_basics",
          "safety"
      ],
      [
          "insulation coordination",
          "绝缘配合",
          "power_basics",
          "tech"
      ],
      [
          "BIL",
          "基本绝缘水平",
          "power_basics",
          "param"
      ],
      [
          "power quality",
          "电能质量",
          "power_basics",
          "grid"
      ],
      [
          "voltage dip",
          "电压暂降",
          "power_basics",
          "grid"
      ],
      [
          "flicker",
          "闪变",
          "power_basics",
          "grid"
      ],
      [
          "inrush current",
          "励磁涌流",
          "power_basics",
          "tech"
      ],
      [
          "energize",
          "送电/充电",
          "power_basics",
          "ops"
      ],
      [
          "de-energize",
          "停电/断电",
          "power_basics",
          "ops"
      ],
      [
          "live line",
          "带电线路",
          "power_basics",
          "ops"
      ],
      [
          "dead tank",
          "落地罐式",
          "power_products",
          "product"
      ],
      [
          "live tank",
          "瓷柱式",
          "power_products",
          "product"
      ],
      [
          "vacuum interrupter",
          "真空灭弧室",
          "power_products",
          "product"
      ],
      [
          "operating mechanism",
          "操动机构",
          "power_products",
          "product"
      ],
      [
          "spring mechanism",
          "弹簧机构",
          "power_products",
          "product"
      ],
      [
          "hydraulic mechanism",
          "液压机构",
          "power_products",
          "product"
      ],
      [
          "motor drive",
          "电动机构",
          "power_products",
          "product"
      ],
      [
          "gas density",
          "气体密度",
          "power_products",
          "tech"
      ],
      [
          "density monitor",
          "密度继电器/密度监控",
          "power_products",
          "product"
      ],
      [
          "bursting disc",
          "防爆膜",
          "power_products",
          "product"
      ],
      [
          "absorber",
          "吸附剂",
          "power_products",
          "product"
      ],
      [
          "bushing",
          "套管",
          "power_products",
          "product"
      ],
      [
          "cable sealing end",
          "电缆终端",
          "power_products",
          "product"
      ],
      [
          "plug-in",
          "插拔式",
          "power_products",
          "tech"
      ],
      [
          "plug-and-play",
          "即插即用",
          "power_products",
          "value"
      ],
      [
          "compact GIS",
          "紧凑型 GIS",
          "power_products",
          "product"
      ],
      [
          "hybrid switchgear",
          "混合式开关设备",
          "power_products",
          "product"
      ],
      [
          "PASS",
          "复合式开关设备",
          "power_products",
          "product"
      ],
      [
          "RMU",
          "环网柜",
          "power_products",
          "product"
      ],
      [
          "pad-mounted",
          "箱式/落地式",
          "power_products",
          "product"
      ],
      [
          "kiosk",
          "箱式电站/亭式",
          "power_products",
          "product"
      ],
      [
          "bus duct",
          "母线槽",
          "power_products",
          "product"
      ],
      [
          "conductor",
          "导体",
          "power_products",
          "tech"
      ],
      [
          "enclosure",
          "外壳",
          "power_products",
          "tech"
      ],
      [
          "compartment",
          "隔室",
          "power_products",
          "tech"
      ],
      [
          "partition",
          "隔板",
          "power_products",
          "tech"
      ],
      [
          "viewing window",
          "观察窗",
          "power_products",
          "product"
      ],
      [
          "pressure relief",
          "泄压",
          "power_products",
          "safety"
      ],
      [
          "internal arc",
          "内部电弧",
          "power_products",
          "safety"
      ],
      [
          "IAC",
          "内部电弧等级",
          "power_products",
          "param"
      ],
      [
          "IP rating",
          "防护等级",
          "power_products",
          "param"
      ],
      [
          "IK rating",
          "抗冲击等级",
          "power_products",
          "param"
      ],
      [
          "corrosion",
          "腐蚀",
          "power_products",
          "env"
      ],
      [
          "coating",
          "涂层",
          "power_products",
          "tech"
      ],
      [
          "galvanized",
          "镀锌的",
          "power_products",
          "tech"
      ],
      [
          "stainless steel",
          "不锈钢",
          "power_products",
          "tech"
      ],
      [
          "aluminum",
          "铝",
          "power_products",
          "tech"
      ],
      [
          "copper",
          "铜",
          "power_products",
          "tech"
      ],
      [
          "silver plating",
          "镀银",
          "power_products",
          "tech"
      ],
      [
          "contact resistance",
          "接触电阻",
          "power_products",
          "param"
      ],
      [
          "mechanical endurance",
          "机械寿命",
          "power_products",
          "param"
      ],
      [
          "electrical endurance",
          "电气寿命",
          "power_products",
          "param"
      ],
      [
          "CO operation",
          "合分操作",
          "power_products",
          "ops"
      ],
      [
          "O-CO",
          "分-合分操作循环",
          "power_products",
          "ops"
      ],
      [
          "auto-reclosing",
          "自动重合闸",
          "power_products",
          "ops"
      ],
      [
          "sync check",
          "同期检定",
          "power_products",
          "ops"
      ],
      [
          "anti-pumping",
          "防跳跃",
          "power_products",
          "ops"
      ]
  ],
  3: [
      [
          "subject line",
          "邮件主题行",
          "biz_comms",
          "email"
      ],
      [
          "dear sir or madam",
          "尊敬的先生/女士",
          "biz_comms",
          "email"
      ],
      [
          "dear team",
          "各位同事/团队",
          "biz_comms",
          "email"
      ],
      [
          "I hope this email finds you well",
          "希望您一切安好",
          "biz_comms",
          "email"
      ],
      [
          "I am writing to",
          "我写信是为了",
          "biz_comms",
          "email"
      ],
      [
          "I am reaching out regarding",
          "就…事宜联系您",
          "biz_comms",
          "email"
      ],
      [
          "please find attached",
          "请查收附件",
          "biz_comms",
          "email"
      ],
      [
          "attached please find",
          "附件请查收",
          "biz_comms",
          "email"
      ],
      [
          "see attachment",
          "见附件",
          "biz_comms",
          "email"
      ],
      [
          "enclosed herewith",
          "随函附上",
          "biz_comms",
          "email"
      ],
      [
          "further to",
          "继…之后",
          "biz_comms",
          "email"
      ],
      [
          "with reference to",
          "关于/参照",
          "biz_comms",
          "email"
      ],
      [
          "in response to",
          "回复/回应",
          "biz_comms",
          "email"
      ],
      [
          "thank you for your prompt reply",
          "感谢您的及时回复",
          "biz_comms",
          "email"
      ],
      [
          "acknowledge receipt",
          "确认收到",
          "biz_comms",
          "email"
      ],
      [
          "we confirm receipt of",
          "我们确认收到",
          "biz_comms",
          "email"
      ],
      [
          "could you please",
          "能否请您",
          "biz_comms",
          "email"
      ],
      [
          "would you mind",
          "您介意…吗",
          "biz_comms",
          "email"
      ],
      [
          "I would appreciate it if",
          "如能…我将不胜感激",
          "biz_comms",
          "email"
      ],
      [
          "please advise",
          "请告知",
          "biz_comms",
          "email"
      ],
      [
          "please confirm",
          "请确认",
          "biz_comms",
          "email"
      ],
      [
          "please revert",
          "请回复",
          "biz_comms",
          "email"
      ],
      [
          "awaiting your feedback",
          "等待您的反馈",
          "biz_comms",
          "email"
      ],
      [
          "looking forward to hearing from you",
          "期待您的回复",
          "biz_comms",
          "email"
      ],
      [
          "feel free to contact me",
          "欢迎随时联系我",
          "biz_comms",
          "email"
      ],
      [
          "do not hesitate to reach out",
          "请随时联系",
          "biz_comms",
          "email"
      ],
      [
          "best regards",
          "此致敬礼",
          "biz_comms",
          "email"
      ],
      [
          "kind regards",
          "谨致问候",
          "biz_comms",
          "email"
      ],
      [
          "sincerely",
          "诚挚地",
          "biz_comms",
          "email"
      ],
      [
          "warm regards",
          "亲切问候",
          "biz_comms",
          "email"
      ],
      [
          "thanks in advance",
          "预先感谢",
          "biz_comms",
          "email"
      ],
      [
          "much appreciated",
          "非常感谢",
          "biz_comms",
          "email"
      ],
      [
          "noted with thanks",
          "已知悉，谢谢",
          "biz_comms",
          "email"
      ],
      [
          "well received",
          "已收到",
          "biz_comms",
          "email"
      ],
      [
          "under review",
          "审核中",
          "biz_comms",
          "email"
      ],
      [
          "pending approval",
          "待批准",
          "biz_comms",
          "email"
      ],
      [
          "pending clarification",
          "待澄清",
          "biz_comms",
          "email"
      ],
      [
          "action required",
          "需采取行动",
          "biz_comms",
          "email"
      ],
      [
          "for immediate attention",
          "请立即处理",
          "biz_comms",
          "email"
      ],
      [
          "high priority",
          "高优先级",
          "biz_comms",
          "email"
      ],
      [
          "reminder",
          "提醒",
          "biz_comms",
          "email"
      ],
      [
          "gentle reminder",
          "温馨提示",
          "biz_comms",
          "email"
      ],
      [
          "second follow-up",
          "第二次跟进",
          "biz_comms",
          "email"
      ],
      [
          "final reminder",
          "最后提醒",
          "biz_comms",
          "email"
      ],
      [
          "no response yet",
          "尚未收到回复",
          "biz_comms",
          "email"
      ],
      [
          "bounce back",
          "邮件被退回",
          "biz_comms",
          "email"
      ],
      [
          "out of office",
          "不在办公室",
          "biz_comms",
          "email"
      ],
      [
          "auto-reply",
          "自动回复",
          "biz_comms",
          "email"
      ],
      [
          "read receipt",
          "已读回执",
          "biz_comms",
          "email"
      ],
      [
          "thread",
          "邮件往来串",
          "biz_comms",
          "email"
      ],
      [
          "forward",
          "转发",
          "biz_comms",
          "email"
      ],
      [
          "reply all",
          "回复全部",
          "biz_comms",
          "email"
      ],
      [
          "draft",
          "草稿",
          "biz_comms",
          "email"
      ],
      [
          "signature block",
          "邮件签名栏",
          "biz_comms",
          "email"
      ],
      [
          "disclaimer",
          "免责声明",
          "biz_comms",
          "email"
      ],
      [
          "confidential",
          "机密",
          "biz_comms",
          "email"
      ],
      [
          "internal use only",
          "仅供内部使用",
          "biz_comms",
          "email"
      ],
      [
          "quote validity",
          "报价有效期",
          "biz_quote",
          "quote"
      ],
      [
          "price validity",
          "价格有效期",
          "biz_quote",
          "quote"
      ],
      [
          "valid until",
          "有效期至",
          "biz_quote",
          "quote"
      ],
      [
          "offer subject to",
          "报价以…为条件",
          "biz_quote",
          "quote"
      ],
      [
          "subject to confirmation",
          "以确认为准",
          "biz_quote",
          "quote"
      ],
      [
          "subject to prior sale",
          "以先售为准",
          "biz_quote",
          "quote"
      ],
      [
          "firm offer",
          "实盘报价",
          "biz_quote",
          "quote"
      ],
      [
          "indicative price",
          "参考价",
          "biz_quote",
          "quote"
      ],
      [
          "budgetary quote",
          "预算报价",
          "biz_quote",
          "quote"
      ],
      [
          "ballpark figure",
          "大致数字",
          "biz_quote",
          "quote"
      ],
      [
          "rough estimate",
          "粗略估算",
          "biz_quote",
          "quote"
      ],
      [
          "detailed quotation",
          "详细报价",
          "biz_quote",
          "quote"
      ],
      [
          "revise the quote",
          "修订报价",
          "biz_quote",
          "quote"
      ],
      [
          "revised offer",
          "修订后的报价",
          "biz_quote",
          "quote"
      ],
      [
          "counter-offer",
          "还价/反报价",
          "biz_quote",
          "quote"
      ],
      [
          "price breakdown",
          "价格明细",
          "biz_quote",
          "quote"
      ],
      [
          "line item",
          "明细行",
          "biz_quote",
          "quote"
      ],
      [
          "optional item",
          "可选项",
          "biz_quote",
          "quote"
      ],
      [
          "alternate offer",
          "备选方案报价",
          "biz_quote",
          "quote"
      ],
      [
          "FOB price",
          "FOB 价格",
          "biz_quote",
          "quote"
      ],
      [
          "CIF price",
          "CIF 价格",
          "biz_quote",
          "quote"
      ],
      [
          "EXW price",
          "EXW 价格",
          "biz_quote",
          "quote"
      ],
      [
          "DDP price",
          "DDP 价格",
          "biz_quote",
          "quote"
      ],
      [
          "landed cost",
          "到岸成本",
          "biz_quote",
          "quote"
      ],
      [
          "freight cost",
          "运费",
          "biz_quote",
          "quote"
      ],
      [
          "insurance premium",
          "保险费",
          "biz_quote",
          "quote"
      ],
      [
          "customs duty",
          "关税",
          "biz_quote",
          "quote"
      ],
      [
          "VAT",
          "增值税",
          "biz_quote",
          "quote"
      ],
      [
          "withholding tax",
          "预扣税",
          "biz_quote",
          "quote"
      ],
      [
          "currency",
          "币种",
          "biz_quote",
          "quote"
      ],
      [
          "USD quotation",
          "美元报价",
          "biz_quote",
          "quote"
      ],
      [
          "EUR quotation",
          "欧元报价",
          "biz_quote",
          "quote"
      ],
      [
          "exchange rate",
          "汇率",
          "biz_quote",
          "quote"
      ],
      [
          "FX risk",
          "汇率风险",
          "biz_quote",
          "quote"
      ],
      [
          "fixed price",
          "固定价格",
          "biz_quote",
          "quote"
      ],
      [
          "escalation clause",
          "价格调整条款",
          "biz_quote",
          "quote"
      ],
      [
          "price adjustment",
          "价格调整",
          "biz_quote",
          "quote"
      ],
      [
          "raw material index",
          "原材料指数",
          "biz_quote",
          "quote"
      ],
      [
          "copper surcharge",
          "铜价附加费",
          "biz_quote",
          "quote"
      ],
      [
          "steel surcharge",
          "钢价附加费",
          "biz_quote",
          "quote"
      ],
      [
          "packing cost",
          "包装费",
          "biz_quote",
          "quote"
      ],
      [
          "handling charge",
          "操作费",
          "biz_quote",
          "quote"
      ],
      [
          "documentation fee",
          "单证费",
          "biz_quote",
          "quote"
      ],
      [
          "bank charge",
          "银行手续费",
          "biz_quote",
          "quote"
      ],
      [
          "LC opening fee",
          "信用证开证费",
          "biz_quote",
          "quote"
      ],
      [
          "payment schedule",
          "付款计划",
          "biz_quote",
          "quote"
      ],
      [
          "advance payment",
          "预付款",
          "biz_quote",
          "quote"
      ],
      [
          "progress payment",
          "进度款",
          "biz_quote",
          "quote"
      ],
      [
          "retention money",
          "质保金/保留款",
          "biz_quote",
          "quote"
      ],
      [
          "final payment",
          "尾款",
          "biz_quote",
          "quote"
      ],
      [
          "net 30",
          "净 30 天付款",
          "biz_quote",
          "quote"
      ],
      [
          "net 60",
          "净 60 天付款",
          "biz_quote",
          "quote"
      ],
      [
          "payment upon delivery",
          "货到付款",
          "biz_quote",
          "quote"
      ],
      [
          "payment against documents",
          "凭单付款",
          "biz_quote",
          "quote"
      ],
      [
          "irrevocable LC",
          "不可撤销信用证",
          "biz_quote",
          "quote"
      ],
      [
          "confirmed LC",
          "保兑信用证",
          "biz_quote",
          "quote"
      ],
      [
          "at sight",
          "即期",
          "biz_quote",
          "quote"
      ],
      [
          "usance",
          "远期",
          "biz_quote",
          "quote"
      ],
      [
          "delivery schedule",
          "交货计划",
          "biz_quote",
          "quote"
      ],
      [
          "partial shipment",
          "分批装运",
          "biz_quote",
          "quote"
      ],
      [
          "split delivery",
          "分批交货",
          "biz_quote",
          "quote"
      ],
      [
          "earliest delivery",
          "最早交货",
          "biz_quote",
          "quote"
      ],
      [
          "latest delivery",
          "最迟交货",
          "biz_quote",
          "quote"
      ],
      [
          "ex-stock",
          "现货",
          "biz_quote",
          "quote"
      ],
      [
          "made to order",
          "按单生产",
          "biz_quote",
          "quote"
      ],
      [
          "production slot",
          "生产排期",
          "biz_quote",
          "quote"
      ],
      [
          "manufacturing lead time",
          "生产周期",
          "biz_quote",
          "quote"
      ],
      [
          "expedite",
          "加急",
          "biz_quote",
          "quote"
      ],
      [
          "rush order",
          "急单",
          "biz_quote",
          "quote"
      ],
      [
          "standard lead time",
          "标准交期",
          "biz_quote",
          "quote"
      ],
      [
          "FOB Shanghai",
          "上海 FOB",
          "biz_quote",
          "quote"
      ],
      [
          "CIF destination port",
          "目的港 CIF",
          "biz_quote",
          "quote"
      ],
      [
          "Incoterms 2020",
          "国际贸易术语 2020",
          "biz_quote",
          "quote"
      ],
      [
          "risk transfer",
          "风险转移",
          "biz_quote",
          "quote"
      ],
      [
          "title transfer",
          "所有权转移",
          "biz_quote",
          "quote"
      ],
      [
          "quote reference",
          "报价编号",
          "biz_quote",
          "quote"
      ],
      [
          "revision number",
          "修订号",
          "biz_quote",
          "quote"
      ],
      [
          "version control",
          "版本控制",
          "biz_quote",
          "quote"
      ],
      [
          "commercial offer",
          "商务报价",
          "biz_quote",
          "quote"
      ],
      [
          "technical offer",
          "技术报价",
          "biz_quote",
          "quote"
      ],
      [
          "combined offer",
          "综合报价",
          "biz_quote",
          "quote"
      ],
      [
          "sealed bid",
          "密封投标",
          "biz_quote",
          "tender"
      ],
      [
          "bid bond amount",
          "投标保证金金额",
          "biz_quote",
          "tender"
      ],
      [
          "bid opening date",
          "开标日期",
          "biz_quote",
          "tender"
      ],
      [
          "clarification request",
          "澄清请求",
          "biz_quote",
          "tender"
      ],
      [
          "addendum",
          "补遗/附录",
          "biz_quote",
          "tender"
      ],
      [
          "amendment",
          "修改/变更",
          "biz_quote",
          "tender"
      ],
      [
          "BOQ",
          "工程量清单",
          "biz_quote",
          "quote"
      ],
      [
          "bill of quantities",
          "工程量清单",
          "biz_quote",
          "quote"
      ],
      [
          "unit rate",
          "综合单价",
          "biz_quote",
          "quote"
      ],
      [
          "lump sum",
          "总价包干",
          "biz_quote",
          "quote"
      ],
      [
          "reimbursable",
          "实报实销",
          "biz_quote",
          "quote"
      ],
      [
          "cost plus",
          "成本加成",
          "biz_quote",
          "quote"
      ],
      [
          "all-in price",
          "全包价",
          "biz_quote",
          "quote"
      ],
      [
          "exclusions",
          "不含项",
          "biz_quote",
          "quote"
      ],
      [
          "inclusions",
          "含项",
          "biz_quote",
          "quote"
      ],
      [
          "assumptions",
          "假设条件",
          "biz_quote",
          "quote"
      ],
      [
          "qualifications",
          "限定条件",
          "biz_quote",
          "quote"
      ],
      [
          "deviation list",
          "偏差表",
          "biz_quote",
          "quote"
      ],
      [
          "compliance matrix",
          "符合性矩阵",
          "biz_quote",
          "tender"
      ],
      [
          "evaluation criteria",
          "评标标准",
          "biz_quote",
          "tender"
      ],
      [
          "lowest responsive bid",
          "最低有效投标",
          "biz_quote",
          "tender"
      ],
      [
          "price competitiveness",
          "价格竞争力",
          "biz_quote",
          "quote"
      ],
      [
          "value for money",
          "性价比",
          "biz_quote",
          "quote"
      ],
      [
          "total cost of ownership",
          "总拥有成本",
          "biz_quote",
          "quote"
      ],
      [
          "TCO",
          "总拥有成本",
          "biz_quote",
          "quote"
      ],
      [
          "lifecycle cost",
          "全生命周期成本",
          "biz_quote",
          "quote"
      ],
      [
          "OPEX",
          "运营成本",
          "biz_quote",
          "quote"
      ],
      [
          "CAPEX",
          "资本支出",
          "biz_quote",
          "quote"
      ],
      [
          "ROI",
          "投资回报率",
          "biz_quote",
          "quote"
      ],
      [
          "payback period",
          "回收期",
          "biz_quote",
          "quote"
      ]
  ],
  4: [
      [
          "primary equipment",
          "一次设备",
          "power_products",
          "product"
      ],
      [
          "secondary equipment",
          "二次设备",
          "power_products",
          "product"
      ],
      [
          "HV switchgear",
          "高压开关设备",
          "power_products",
          "product"
      ],
      [
          "MV switchgear",
          "中压开关设备",
          "power_products",
          "product"
      ],
      [
          "LV switchgear",
          "低压开关设备",
          "power_products",
          "product"
      ],
      [
          "metal-enclosed",
          "金属封闭",
          "power_products",
          "product"
      ],
      [
          "gas-insulated",
          "气体绝缘",
          "power_products",
          "product"
      ],
      [
          "air-insulated",
          "空气绝缘",
          "power_products",
          "product"
      ],
      [
          "withdrawable",
          "可移开式",
          "power_products",
          "product"
      ],
      [
          "fixed type",
          "固定式",
          "power_products",
          "product"
      ],
      [
          "front-connected",
          "前接式",
          "power_products",
          "product"
      ],
      [
          "rear-connected",
          "后接式",
          "power_products",
          "product"
      ],
      [
          "double busbar",
          "双母线",
          "power_products",
          "product"
      ],
      [
          "single busbar",
          "单母线",
          "power_products",
          "product"
      ],
      [
          "bus coupler",
          "母联",
          "power_products",
          "product"
      ],
      [
          "bus section",
          "分段",
          "power_products",
          "product"
      ],
      [
          "transfer bus",
          "旁路母线",
          "power_products",
          "product"
      ],
      [
          "main bus",
          "主母线",
          "power_products",
          "product"
      ],
      [
          "auxiliary bus",
          "辅助母线",
          "power_products",
          "product"
      ],
      [
          "feeder bay",
          "馈线间隔",
          "power_products",
          "product"
      ],
      [
          "transformer bay",
          "主变间隔",
          "power_products",
          "product"
      ],
      [
          "coupler bay",
          "母联间隔",
          "power_products",
          "product"
      ],
      [
          "line bay",
          "线路间隔",
          "power_products",
          "product"
      ],
      [
          "capacitor bay",
          "电容器间隔",
          "power_products",
          "product"
      ],
      [
          "reactor bay",
          "电抗器间隔",
          "power_products",
          "product"
      ],
      [
          "breaker and a half",
          "一个半断路器",
          "power_products",
          "product"
      ],
      [
          "double breaker",
          "双断路器",
          "power_products",
          "product"
      ],
      [
          "ring bus",
          "环形母线",
          "power_products",
          "product"
      ],
      [
          "rated frequency",
          "额定频率",
          "power_products",
          "rating"
      ],
      [
          "rated short-time withstand current",
          "额定短时耐受电流",
          "power_products",
          "rating"
      ],
      [
          "rated peak withstand current",
          "额定峰值耐受电流",
          "power_products",
          "rating"
      ],
      [
          "rated duration of short circuit",
          "额定短路持续时间",
          "power_products",
          "rating"
      ],
      [
          "rated operating sequence",
          "额定操作顺序",
          "power_products",
          "rating"
      ],
      [
          "rated insulation level",
          "额定绝缘水平",
          "power_products",
          "rating"
      ],
      [
          "power frequency withstand voltage",
          "工频耐受电压",
          "power_products",
          "rating"
      ],
      [
          "lightning impulse withstand voltage",
          "雷电冲击耐受电压",
          "power_products",
          "rating"
      ],
      [
          "switching impulse withstand voltage",
          "操作冲击耐受电压",
          "power_products",
          "rating"
      ],
      [
          "rated normal current",
          "额定正常电流",
          "power_products",
          "rating"
      ],
      [
          "rated continuous current",
          "额定持续电流",
          "power_products",
          "rating"
      ],
      [
          "rated short-circuit breaking current",
          "额定短路开断电流",
          "power_products",
          "rating"
      ],
      [
          "rated short-circuit making current",
          "额定短路关合电流",
          "power_products",
          "rating"
      ],
      [
          "rated operating duty",
          "额定操作任务",
          "power_products",
          "rating"
      ],
      [
          "rated gas pressure",
          "额定气体压力",
          "power_products",
          "rating"
      ],
      [
          "minimum functional pressure",
          "最低功能压力",
          "power_products",
          "rating"
      ],
      [
          "alarm pressure",
          "报警压力",
          "power_products",
          "rating"
      ],
      [
          "lockout pressure",
          "闭锁压力",
          "power_products",
          "rating"
      ],
      [
          "SF6 density",
          "SF6 密度",
          "power_products",
          "rating"
      ],
      [
          "leakage rate",
          "泄漏率",
          "power_products",
          "rating"
      ],
      [
          "annual leakage rate",
          "年泄漏率",
          "power_products",
          "rating"
      ],
      [
          "gas compartment",
          "气室",
          "power_products",
          "product"
      ],
      [
          "separate gas compartment",
          "独立气室",
          "power_products",
          "product"
      ],
      [
          "common gas compartment",
          "共用气室",
          "power_products",
          "product"
      ],
      [
          "monitoring unit",
          "监测单元",
          "power_products",
          "product"
      ],
      [
          "local control cabinet",
          "就地控制柜",
          "power_products",
          "product"
      ],
      [
          "LCC",
          "就地控制柜",
          "power_products",
          "product"
      ],
      [
          "marshalling box",
          "端子箱",
          "power_products",
          "product"
      ],
      [
          "cable compartment",
          "电缆室",
          "power_products",
          "product"
      ],
      [
          "VT compartment",
          "电压互感器室",
          "power_products",
          "product"
      ],
      [
          "CT compartment",
          "电流互感器室",
          "power_products",
          "product"
      ],
      [
          "CB compartment",
          "断路器室",
          "power_products",
          "product"
      ],
      [
          "DS compartment",
          "隔离开关室",
          "power_products",
          "product"
      ],
      [
          "ES compartment",
          "接地开关室",
          "power_products",
          "product"
      ],
      [
          "main contact",
          "主触头",
          "power_products",
          "tech"
      ],
      [
          "arcing contact",
          "弧触头",
          "power_products",
          "tech"
      ],
      [
          "nozzle",
          "喷口",
          "power_products",
          "tech"
      ],
      [
          "puffer type",
          "压气式",
          "power_products",
          "tech"
      ],
      [
          "self-blast",
          "自能式",
          "power_products",
          "tech"
      ],
      [
          "double motion",
          "双动",
          "power_products",
          "tech"
      ],
      [
          "single motion",
          "单动",
          "power_products",
          "tech"
      ],
      [
          "stored energy",
          "储能",
          "power_products",
          "tech"
      ],
      [
          "closing coil",
          "合闸线圈",
          "power_products",
          "tech"
      ],
      [
          "tripping coil",
          "分闸线圈",
          "power_products",
          "tech"
      ],
      [
          "auxiliary switch",
          "辅助开关",
          "power_products",
          "tech"
      ],
      [
          "position indicator",
          "位置指示器",
          "power_products",
          "tech"
      ],
      [
          "mechanical indicator",
          "机械指示",
          "power_products",
          "tech"
      ],
      [
          "electrical indicator",
          "电气指示",
          "power_products",
          "tech"
      ],
      [
          "interphase barrier",
          "相间隔板",
          "power_products",
          "tech"
      ],
      [
          "phase segregation",
          "分相",
          "power_products",
          "tech"
      ],
      [
          "three-phase common",
          "三相共箱",
          "power_products",
          "tech"
      ],
      [
          "single-phase enclosure",
          "单相封闭",
          "power_products",
          "tech"
      ],
      [
          "support insulator",
          "支持绝缘子",
          "power_products",
          "tech"
      ],
      [
          "post insulator",
          "支柱绝缘子",
          "power_products",
          "tech"
      ],
      [
          "long rod insulator",
          "长棒绝缘子",
          "power_products",
          "tech"
      ],
      [
          "composite insulator",
          "复合绝缘子",
          "power_products",
          "tech"
      ],
      [
          "porcelain insulator",
          "瓷绝缘子",
          "power_products",
          "tech"
      ],
      [
          "silicone rubber",
          "硅橡胶",
          "power_products",
          "tech"
      ],
      [
          "hydrophobicity",
          "憎水性",
          "power_products",
          "tech"
      ],
      [
          "pollution performance",
          "污闪性能",
          "power_products",
          "rating"
      ],
      [
          "creepage distance",
          "爬电距离",
          "power_products",
          "rating"
      ],
      [
          "specific creepage distance",
          "比爬电距离",
          "power_products",
          "rating"
      ],
      [
          "arcing distance",
          "弧距",
          "power_products",
          "rating"
      ],
      [
          "disconnector type",
          "隔离开关型式",
          "power_products",
          "product"
      ],
      [
          "center break",
          "中心断口",
          "power_products",
          "product"
      ],
      [
          "double break",
          "双断口",
          "power_products",
          "product"
      ],
      [
          "vertical break",
          "垂直断口",
          "power_products",
          "product"
      ],
      [
          "horizontal break",
          "水平断口",
          "power_products",
          "product"
      ],
      [
          "pantograph type",
          "垂直伸缩式",
          "power_products",
          "product"
      ],
      [
          "semi-pantograph",
          "半垂直伸缩式",
          "power_products",
          "product"
      ],
      [
          "motorized operation",
          "电动操作",
          "power_products",
          "ops"
      ],
      [
          "manual operation",
          "手动操作",
          "power_products",
          "ops"
      ],
      [
          "motor-wound spring",
          "弹簧储能电动",
          "power_products",
          "ops"
      ],
      [
          "rated making current",
          "额定关合电流",
          "power_products",
          "rating"
      ],
      [
          "rated breaking current",
          "额定开断电流",
          "power_products",
          "rating"
      ],
      [
          "capacitive switching",
          "容性投切",
          "power_products",
          "ops"
      ],
      [
          "inductive switching",
          "感性投切",
          "power_products",
          "ops"
      ],
      [
          "no-load switching",
          "空载投切",
          "power_products",
          "ops"
      ],
      [
          "load switching",
          "负载投切",
          "power_products",
          "ops"
      ],
      [
          "fast earthing switch",
          "快速接地开关",
          "power_products",
          "product"
      ],
      [
          "maintenance earthing switch",
          "检修接地开关",
          "power_products",
          "product"
      ],
      [
          "make-proof earthing switch",
          "关合能力接地开关",
          "power_products",
          "product"
      ],
      [
          "rated short-circuit duration",
          "额定短路持续时间",
          "power_products",
          "rating"
      ],
      [
          "thermal rating",
          "热稳定",
          "power_products",
          "rating"
      ],
      [
          "dynamic rating",
          "动稳定",
          "power_products",
          "rating"
      ],
      [
          "temperature rise limit",
          "温升限值",
          "power_products",
          "rating"
      ],
      [
          "ambient temperature range",
          "环境温度范围",
          "power_products",
          "rating"
      ],
      [
          "service conditions",
          "使用条件",
          "power_products",
          "rating"
      ],
      [
          "normal service conditions",
          "正常使用条件",
          "power_products",
          "rating"
      ],
      [
          "special service conditions",
          "特殊使用条件",
          "power_products",
          "rating"
      ],
      [
          "altitude correction",
          "海拔修正",
          "power_products",
          "rating"
      ],
      [
          "temperature derating",
          "降容/温度降额",
          "power_products",
          "rating"
      ],
      [
          "current transformer ratio",
          "电流互感器变比",
          "power_products",
          "rating"
      ],
      [
          "accuracy class",
          "准确级",
          "power_products",
          "rating"
      ],
      [
          "protection class",
          "保护级",
          "power_products",
          "rating"
      ],
      [
          "metering class",
          "计量级",
          "power_products",
          "rating"
      ],
      [
          "burden",
          "负荷/二次负荷",
          "power_products",
          "rating"
      ],
      [
          "knee point voltage",
          "拐点电压",
          "power_products",
          "rating"
      ],
      [
          "saturation",
          "饱和",
          "power_products",
          "rating"
      ],
      [
          "VT ratio",
          "电压互感器变比",
          "power_products",
          "rating"
      ],
      [
          "VT burden",
          "电压互感器负荷",
          "power_products",
          "rating"
      ],
      [
          "ferroresonance",
          "铁磁谐振",
          "power_products",
          "tech"
      ],
      [
          "surge counter",
          "放电计数器",
          "power_products",
          "product"
      ],
      [
          "discharge recorder",
          "放电记录仪",
          "power_products",
          "product"
      ],
      [
          "leakage current monitor",
          "泄漏电流监测",
          "power_products",
          "product"
      ],
      [
          "online monitoring",
          "在线监测",
          "power_products",
          "product"
      ],
      [
          "condition monitoring",
          "状态监测",
          "power_products",
          "product"
      ],
      [
          "partial discharge monitoring",
          "局部放电监测",
          "power_products",
          "product"
      ],
      [
          "PD sensor",
          "局放传感器",
          "power_products",
          "product"
      ],
      [
          "UHF sensor",
          "特高频传感器",
          "power_products",
          "product"
      ],
      [
          "acoustic emission",
          "声发射",
          "power_products",
          "product"
      ],
      [
          "thermal imaging",
          "红外热成像",
          "power_products",
          "product"
      ],
      [
          "dissolved gas analysis",
          "溶解气体分析",
          "power_products",
          "product"
      ],
      [
          "nameplate data",
          "铭牌数据",
          "power_products",
          "rating"
      ],
      [
          "type designation",
          "型号标识",
          "power_products",
          "rating"
      ],
      [
          "serial number",
          "序列号",
          "power_products",
          "rating"
      ],
      [
          "manufacturing date",
          "制造日期",
          "power_products",
          "rating"
      ],
      [
          "factory test report",
          "出厂试验报告",
          "power_products",
          "rating"
      ],
      [
          "routine test certificate",
          "例行试验证书",
          "power_products",
          "rating"
      ],
      [
          "design verification",
          "设计验证",
          "power_products",
          "rating"
      ],
      [
          "IEC 62271-100",
          "IEC 62271-100 标准",
          "power_products",
          "standard"
      ],
      [
          "IEC 62271-102",
          "IEC 62271-102 标准",
          "power_products",
          "standard"
      ],
      [
          "IEC 62271-203",
          "IEC 62271-203 标准",
          "power_products",
          "standard"
      ],
      [
          "IEEE C37",
          "IEEE C37 标准",
          "power_products",
          "standard"
      ],
      [
          "GB standard",
          "国标",
          "power_products",
          "standard"
      ],
      [
          "DL standard",
          "电力行业标准",
          "power_products",
          "standard"
      ],
      [
          "rated voltage class",
          "额定电压等级",
          "power_basics",
          "param"
      ],
      [
          "voltage class",
          "电压等级",
          "power_basics",
          "param"
      ],
      [
          "extra high voltage",
          "特高压",
          "power_basics",
          "param"
      ],
      [
          "ultra high voltage",
          "特高压",
          "power_basics",
          "param"
      ],
      [
          "EHV",
          "超高压",
          "power_basics",
          "param"
      ],
      [
          "UHV",
          "特高压",
          "power_basics",
          "param"
      ],
      [
          "765 kV",
          "765 千伏",
          "power_basics",
          "param"
      ],
      [
          "400 kV",
          "400 千伏",
          "power_basics",
          "param"
      ],
      [
          "230 kV",
          "230 千伏",
          "power_basics",
          "param"
      ],
      [
          "161 kV",
          "161 千伏",
          "power_basics",
          "param"
      ],
      [
          "69 kV",
          "69 千伏",
          "power_basics",
          "param"
      ]
  ],
  5: [
      [
          "needs analysis",
          "需求分析",
          "biz_comms",
          "sales"
      ],
      [
          "pain point mapping",
          "痛点梳理",
          "biz_comms",
          "sales"
      ],
      [
          "stakeholder mapping",
          "利益相关方梳理",
          "biz_comms",
          "sales"
      ],
      [
          "decision process",
          "决策流程",
          "biz_comms",
          "sales"
      ],
      [
          "buying signal",
          "购买信号",
          "biz_comms",
          "sales"
      ],
      [
          "budget cycle",
          "预算周期",
          "biz_comms",
          "sales"
      ],
      [
          "fiscal year",
          "财年",
          "biz_comms",
          "sales"
      ],
      [
          "capital budget",
          "资本预算",
          "biz_comms",
          "sales"
      ],
      [
          "operating budget",
          "运营预算",
          "biz_comms",
          "sales"
      ],
      [
          "project pipeline",
          "项目储备",
          "biz_comms",
          "sales"
      ],
      [
          "opportunity qualification",
          "机会确认",
          "biz_comms",
          "sales"
      ],
      [
          "BANT",
          "预算/权限/需求/时间框架",
          "biz_comms",
          "sales"
      ],
      [
          "MEDDIC",
          "MEDDIC 销售法",
          "biz_comms",
          "sales"
      ],
      [
          "SPIN selling",
          "SPIN 销售法",
          "biz_comms",
          "sales"
      ],
      [
          "situation question",
          "现状问题",
          "biz_comms",
          "sales"
      ],
      [
          "problem question",
          "问题提问",
          "biz_comms",
          "sales"
      ],
      [
          "implication question",
          "影响提问",
          "biz_comms",
          "sales"
      ],
      [
          "need-payoff question",
          "需求-收益提问",
          "biz_comms",
          "sales"
      ],
      [
          "consultative selling",
          "顾问式销售",
          "biz_comms",
          "sales"
      ],
      [
          "solution selling",
          "解决方案销售",
          "biz_comms",
          "sales"
      ],
      [
          "value selling",
          "价值销售",
          "biz_comms",
          "sales"
      ],
      [
          "technical selling",
          "技术销售",
          "biz_comms",
          "sales"
      ],
      [
          "relationship selling",
          "关系销售",
          "biz_comms",
          "sales"
      ],
      [
          "account planning",
          "客户规划",
          "biz_comms",
          "sales"
      ],
      [
          "key account",
          "重点客户",
          "biz_comms",
          "sales"
      ],
      [
          "strategic account",
          "战略客户",
          "biz_comms",
          "sales"
      ],
      [
          "wallet share",
          "份额",
          "biz_comms",
          "sales"
      ],
      [
          "share of wallet",
          "客户支出占比",
          "biz_comms",
          "sales"
      ],
      [
          "cross-sell",
          "交叉销售",
          "biz_comms",
          "sales"
      ],
      [
          "upsell",
          "向上销售",
          "biz_comms",
          "sales"
      ],
      [
          "land and expand",
          "先落地再扩展",
          "biz_comms",
          "sales"
      ],
      [
          "proof of concept",
          "概念验证",
          "biz_comms",
          "sales"
      ],
      [
          "POC",
          "概念验证",
          "biz_comms",
          "sales"
      ],
      [
          "pilot project",
          "试点项目",
          "biz_comms",
          "sales"
      ],
      [
          "reference visit",
          "参考项目参观",
          "biz_comms",
          "sales"
      ],
      [
          "site reference",
          "现场参考",
          "biz_comms",
          "sales"
      ],
      [
          "customer testimonial",
          "客户证言",
          "biz_comms",
          "sales"
      ],
      [
          "success story",
          "成功案例",
          "biz_comms",
          "sales"
      ],
      [
          "ROI analysis",
          "投资回报分析",
          "biz_comms",
          "sales"
      ],
      [
          "business case",
          "商业论证",
          "biz_comms",
          "sales"
      ],
      [
          "cost-benefit analysis",
          "成本效益分析",
          "biz_comms",
          "sales"
      ],
      [
          "total value proposition",
          "总价值主张",
          "biz_comms",
          "sales"
      ],
      [
          "differentiator",
          "差异化优势",
          "biz_comms",
          "sales"
      ],
      [
          "competitive advantage",
          "竞争优势",
          "biz_comms",
          "sales"
      ],
      [
          "unique selling point",
          "独特卖点",
          "biz_comms",
          "sales"
      ],
      [
          "USP",
          "独特卖点",
          "biz_comms",
          "sales"
      ],
      [
          "feature",
          "功能特性",
          "biz_comms",
          "sales"
      ],
      [
          "benefit",
          "客户收益",
          "biz_comms",
          "sales"
      ],
      [
          "feature-benefit",
          "特性-收益",
          "biz_comms",
          "sales"
      ],
      [
          "so what",
          "那又怎样（收益导向）",
          "biz_comms",
          "sales"
      ],
      [
          "customer outcome",
          "客户成果",
          "biz_comms",
          "sales"
      ],
      [
          "operational efficiency",
          "运行效率",
          "power_products",
          "value"
      ],
      [
          "space saving",
          "节省空间",
          "power_products",
          "value"
      ],
      [
          "footprint reduction",
          "占地面积减少",
          "power_products",
          "value"
      ],
      [
          "installation time saving",
          "缩短安装时间",
          "power_products",
          "value"
      ],
      [
          "maintenance interval",
          "维护周期",
          "power_products",
          "value"
      ],
      [
          "maintenance-free",
          "免维护",
          "power_products",
          "value"
      ],
      [
          "extended service life",
          "延长使用寿命",
          "power_products",
          "value"
      ],
      [
          "high availability",
          "高可用性",
          "power_products",
          "value"
      ],
      [
          "uptime",
          "正常运行时间",
          "power_products",
          "value"
      ],
      [
          "MTBF",
          "平均无故障时间",
          "power_products",
          "value"
      ],
      [
          "MTTR",
          "平均修复时间",
          "power_products",
          "value"
      ],
      [
          "failure rate",
          "故障率",
          "power_products",
          "value"
      ],
      [
          "reliability improvement",
          "可靠性提升",
          "power_products",
          "value"
      ],
      [
          "grid stability",
          "电网稳定",
          "power_products",
          "value"
      ],
      [
          "power continuity",
          "供电连续性",
          "power_products",
          "value"
      ],
      [
          "blackout prevention",
          "防大面积停电",
          "power_products",
          "value"
      ],
      [
          "environmental benefit",
          "环保效益",
          "power_products",
          "value"
      ],
      [
          "carbon footprint reduction",
          "碳足迹降低",
          "power_products",
          "value"
      ],
      [
          "SF6 reduction",
          "SF6 减排",
          "power_products",
          "value"
      ],
      [
          "green switchgear",
          "绿色开关设备",
          "power_products",
          "value"
      ],
      [
          "eco-design",
          "生态设计",
          "power_products",
          "value"
      ],
      [
          "recyclability",
          "可回收性",
          "power_products",
          "value"
      ],
      [
          "safety enhancement",
          "安全提升",
          "power_products",
          "value"
      ],
      [
          "arc fault protection",
          "弧光保护",
          "power_products",
          "value"
      ],
      [
          "remote operation",
          "远程操作",
          "power_products",
          "value"
      ],
      [
          "unmanned substation",
          "无人值守变电站",
          "power_products",
          "value"
      ],
      [
          "digitalization",
          "数字化",
          "power_products",
          "value"
      ],
      [
          "smart substation",
          "智能变电站",
          "power_products",
          "value"
      ],
      [
          "IoT connectivity",
          "物联网连接",
          "power_products",
          "value"
      ],
      [
          "predictive maintenance",
          "预测性维护",
          "power_products",
          "value"
      ],
      [
          "asset management",
          "资产管理",
          "power_products",
          "value"
      ],
      [
          "lifecycle management",
          "全生命周期管理",
          "power_products",
          "value"
      ],
      [
          "TCO reduction",
          "降低总拥有成本",
          "power_products",
          "value"
      ],
      [
          "energy loss reduction",
          "降低能量损耗",
          "power_products",
          "value"
      ],
      [
          "contact loss",
          "触头损耗",
          "power_products",
          "value"
      ],
      [
          "low resistance path",
          "低电阻通路",
          "power_products",
          "value"
      ],
      [
          "compact design benefit",
          "紧凑设计优势",
          "power_products",
          "value"
      ],
      [
          "modular expansion",
          "模块化扩展",
          "power_products",
          "value"
      ],
      [
          "future-proof",
          "面向未来",
          "power_products",
          "value"
      ],
      [
          "scalability",
          "可扩展性",
          "power_products",
          "value"
      ],
      [
          "standardization benefit",
          "标准化优势",
          "power_products",
          "value"
      ],
      [
          "interoperability",
          "互操作性",
          "power_products",
          "value"
      ],
      [
          "plug compatibility",
          "接口兼容",
          "power_products",
          "value"
      ],
      [
          "local content",
          "本地化含量",
          "power_products",
          "value"
      ],
      [
          "local manufacturing",
          "本地制造",
          "power_products",
          "value"
      ],
      [
          "technology transfer",
          "技术转让",
          "power_products",
          "value"
      ],
      [
          "training benefit",
          "培训价值",
          "power_products",
          "value"
      ],
      [
          "spare parts availability",
          "备件可得性",
          "power_products",
          "value"
      ],
      [
          "global service network",
          "全球服务网络",
          "power_products",
          "value"
      ],
      [
          "local service team",
          "本地服务团队",
          "power_products",
          "value"
      ],
      [
          "response time",
          "响应时间",
          "power_products",
          "value"
      ],
      [
          "24/7 support",
          "全天候支持",
          "power_products",
          "value"
      ],
      [
          "SLA commitment",
          "SLA 承诺",
          "power_products",
          "value"
      ],
      [
          "performance guarantee",
          "性能保证",
          "power_products",
          "value"
      ],
      [
          "availability guarantee",
          "可用率保证",
          "power_products",
          "value"
      ],
      [
          "efficiency guarantee",
          "效率保证",
          "power_products",
          "value"
      ],
      [
          "proven track record",
          "成熟业绩",
          "power_products",
          "value"
      ],
      [
          "global reference",
          "全球参考项目",
          "power_products",
          "value"
      ],
      [
          "regional reference",
          "区域参考项目",
          "power_products",
          "value"
      ],
      [
          "similar project experience",
          "同类项目经验",
          "power_products",
          "value"
      ],
      [
          "lessons learned",
          "经验教训",
          "power_products",
          "value"
      ],
      [
          "best practice",
          "最佳实践",
          "power_products",
          "value"
      ],
      [
          "benchmark",
          "标杆/基准",
          "power_products",
          "value"
      ],
      [
          "competitive benchmark",
          "竞品对标",
          "power_products",
          "value"
      ],
      [
          "head-to-head comparison",
          "正面对比",
          "power_products",
          "value"
      ],
      [
          "side-by-side comparison",
          "并列对比",
          "power_products",
          "value"
      ],
      [
          "comparison table",
          "对比表",
          "power_products",
          "value"
      ],
      [
          "scorecard",
          "评分卡",
          "power_products",
          "value"
      ],
      [
          "weighted scoring",
          "加权评分",
          "power_products",
          "value"
      ],
      [
          "technical score",
          "技术得分",
          "power_products",
          "value"
      ],
      [
          "commercial score",
          "商务得分",
          "power_products",
          "value"
      ],
      [
          "qualification criteria",
          "资格标准",
          "power_products",
          "value"
      ],
      [
          "prequalification",
          "资格预审",
          "power_products",
          "value"
      ],
      [
          "vendor list",
          "合格供应商名单",
          "power_products",
          "value"
      ],
      [
          "approved vendor",
          "批准供应商",
          "power_products",
          "value"
      ],
      [
          "preferred supplier",
          "优选供应商",
          "power_products",
          "value"
      ],
      [
          "sole source",
          "单一来源",
          "power_products",
          "value"
      ],
      [
          "dual source",
          "双来源",
          "power_products",
          "value"
      ],
      [
          "multi-source",
          "多来源",
          "power_products",
          "value"
      ],
      [
          "incumbent supplier",
          "现有供应商",
          "power_products",
          "value"
      ],
      [
          "new entrant",
          "新进入者",
          "power_products",
          "value"
      ],
      [
          "market share",
          "市场份额",
          "power_products",
          "value"
      ],
      [
          "brand recognition",
          "品牌认知",
          "power_products",
          "value"
      ],
      [
          "reputation",
          "声誉",
          "power_products",
          "value"
      ],
      [
          "trust building",
          "建立信任",
          "power_products",
          "value"
      ],
      [
          "long-term partnership",
          "长期合作",
          "power_products",
          "value"
      ],
      [
          "strategic alliance",
          "战略联盟",
          "power_products",
          "value"
      ],
      [
          "framework agreement",
          "框架协议",
          "power_products",
          "value"
      ],
      [
          "master supply agreement",
          "主供应协议",
          "power_products",
          "value"
      ],
      [
          "call-off order",
          "按需订单",
          "power_products",
          "value"
      ],
      [
          "blanket order",
          "总括订单",
          "power_products",
          "value"
      ],
      [
          "annual contract",
          "年度合同",
          "power_products",
          "value"
      ],
      [
          "volume discount",
          "批量折扣",
          "power_products",
          "value"
      ],
      [
          "tiered pricing",
          "阶梯定价",
          "power_products",
          "value"
      ],
      [
          "loyalty program",
          "忠诚计划",
          "power_products",
          "value"
      ],
      [
          "early adopter",
          "早期采用者",
          "power_products",
          "value"
      ],
      [
          "innovation leader",
          "创新引领者",
          "power_products",
          "value"
      ],
      [
          "first mover advantage",
          "先发优势",
          "power_products",
          "value"
      ],
      [
          "patent portfolio",
          "专利组合",
          "power_products",
          "value"
      ],
      [
          "intellectual property",
          "知识产权",
          "power_products",
          "value"
      ],
      [
          "R&D capability",
          "研发能力",
          "power_products",
          "value"
      ],
      [
          "in-house testing",
          "内部试验",
          "power_products",
          "value"
      ],
      [
          "test laboratory",
          "试验室",
          "power_products",
          "value"
      ],
      [
          "accredited lab",
          "认可实验室",
          "power_products",
          "value"
      ],
      [
          "third-party verification",
          "第三方验证",
          "power_products",
          "value"
      ],
      [
          "independent witness",
          "独立见证",
          "power_products",
          "value"
      ],
      [
          "customer witness test",
          "客户见证试验",
          "power_products",
          "value"
      ],
      [
          "virtual factory tour",
          "虚拟工厂参观",
          "power_products",
          "value"
      ],
      [
          "factory acceptance visit",
          "出厂验收参观",
          "power_products",
          "value"
      ],
      [
          "quality assurance system",
          "质量保证体系",
          "power_products",
          "value"
      ],
      [
          "ISO 9001 certified",
          "ISO 9001 认证",
          "power_products",
          "value"
      ],
      [
          "ISO 14001 certified",
          "ISO 14001 认证",
          "power_products",
          "value"
      ],
      [
          "ISO 45001 certified",
          "ISO 45001 认证",
          "power_products",
          "value"
      ],
      [
          "zero defect",
          "零缺陷",
          "power_products",
          "value"
      ]
  ],
  6: [
      [
          "tender document",
          "招标文件",
          "power_project",
          "tender"
      ],
      [
          "invitation to bid",
          "投标邀请",
          "power_project",
          "tender"
      ],
      [
          "ITB",
          "投标邀请书",
          "power_project",
          "tender"
      ],
      [
          "RFP",
          "方案征求书",
          "power_project",
          "tender"
      ],
      [
          "RFI",
          "信息请求",
          "power_project",
          "tender"
      ],
      [
          "EOI",
          "表达兴趣",
          "power_project",
          "tender"
      ],
      [
          "pre-bid meeting",
          "标前会议",
          "power_project",
          "tender"
      ],
      [
          "pre-bid clarification",
          "标前澄清",
          "power_project",
          "tender"
      ],
      [
          "site inspection",
          "现场踏勘",
          "power_project",
          "tender"
      ],
      [
          "bid submission deadline",
          "投标截止",
          "power_project",
          "tender"
      ],
      [
          "bid opening",
          "开标",
          "power_project",
          "tender"
      ],
      [
          "technical bid",
          "技术标",
          "power_project",
          "tender"
      ],
      [
          "commercial bid",
          "商务标",
          "power_project",
          "tender"
      ],
      [
          "price bid",
          "价格标",
          "power_project",
          "tender"
      ],
      [
          "two-envelope system",
          "双信封制",
          "power_project",
          "tender"
      ],
      [
          "single envelope",
          "单信封",
          "power_project",
          "tender"
      ],
      [
          "bid validity period",
          "投标有效期",
          "power_project",
          "tender"
      ],
      [
          "bid security",
          "投标保证金",
          "power_project",
          "tender"
      ],
      [
          "bid bond validity",
          "投标保函有效期",
          "power_project",
          "tender"
      ],
      [
          "performance bond",
          "履约保函",
          "power_project",
          "tender"
      ],
      [
          "advance payment guarantee",
          "预付款保函",
          "power_project",
          "tender"
      ],
      [
          "retention guarantee",
          "保留金保函",
          "power_project",
          "tender"
      ],
      [
          "warranty bond",
          "质保保函",
          "power_project",
          "tender"
      ],
      [
          "bank guarantee format",
          "银行保函格式",
          "power_project",
          "tender"
      ],
      [
          "unconditional guarantee",
          "无条件保函",
          "power_project",
          "tender"
      ],
      [
          "conditional guarantee",
          "有条件保函",
          "power_project",
          "tender"
      ],
      [
          "bid evaluation",
          "评标",
          "power_project",
          "tender"
      ],
      [
          "technical evaluation",
          "技术评标",
          "power_project",
          "tender"
      ],
      [
          "commercial evaluation",
          "商务评标",
          "power_project",
          "tender"
      ],
      [
          "combined evaluation",
          "综合评标",
          "power_project",
          "tender"
      ],
      [
          "lowest bid",
          "最低价投标",
          "power_project",
          "tender"
      ],
      [
          "best value bid",
          "最优价值投标",
          "power_project",
          "tender"
      ],
      [
          "quality and cost based selection",
          "质量与成本综合选择",
          "power_project",
          "tender"
      ],
      [
          "QCBS",
          "质量与成本综合选择",
          "power_project",
          "tender"
      ],
      [
          "technical pass/fail",
          "技术合格/不合格",
          "power_project",
          "tender"
      ],
      [
          "mandatory requirement",
          "强制性要求",
          "power_project",
          "compliance"
      ],
      [
          "shall requirement",
          "应满足要求",
          "power_project",
          "compliance"
      ],
      [
          "should requirement",
          "宜满足要求",
          "power_project",
          "compliance"
      ],
      [
          "may requirement",
          "可选项要求",
          "power_project",
          "compliance"
      ],
      [
          "technical specification compliance",
          "技术规范符合性",
          "power_project",
          "compliance"
      ],
      [
          "no deviation",
          "无偏差",
          "power_project",
          "compliance"
      ],
      [
          "minor deviation",
          "微小偏差",
          "power_project",
          "compliance"
      ],
      [
          "major deviation",
          "重大偏差",
          "power_project",
          "compliance"
      ],
      [
          "material deviation",
          "实质性偏差",
          "power_project",
          "compliance"
      ],
      [
          "deviation approval",
          "偏差批准",
          "power_project",
          "compliance"
      ],
      [
          "exception request",
          "例外申请",
          "power_project",
          "compliance"
      ],
      [
          "waiver request",
          "豁免申请",
          "power_project",
          "compliance"
      ],
      [
          "equivalent standard",
          "等效标准",
          "power_project",
          "compliance"
      ],
      [
          "or equal",
          "或同等",
          "power_project",
          "compliance"
      ],
      [
          "approved equal",
          "批准同等",
          "power_project",
          "compliance"
      ],
      [
          "reference standard list",
          "引用标准清单",
          "power_project",
          "compliance"
      ],
      [
          "applicable standard",
          "适用标准",
          "power_project",
          "compliance"
      ],
      [
          "latest edition",
          "最新版",
          "power_project",
          "compliance"
      ],
      [
          "including amendments",
          "含修订",
          "power_project",
          "compliance"
      ],
      [
          "type test report",
          "型式试验报告",
          "power_project",
          "compliance"
      ],
      [
          "routine test report",
          "例行试验报告",
          "power_project",
          "compliance"
      ],
      [
          "special test report",
          "特殊试验报告",
          "power_project",
          "compliance"
      ],
      [
          "design test",
          "设计试验",
          "power_project",
          "compliance"
      ],
      [
          "production test",
          "生产试验",
          "power_project",
          "compliance"
      ],
      [
          "witness test",
          "见证试验",
          "power_project",
          "compliance"
      ],
      [
          "third-party test",
          "第三方试验",
          "power_project",
          "compliance"
      ],
      [
          "accredited test body",
          "认可试验机构",
          "power_project",
          "compliance"
      ],
      [
          "test certificate validity",
          "试验证书有效期",
          "power_project",
          "compliance"
      ],
      [
          "factory audit",
          "工厂审核",
          "power_project",
          "compliance"
      ],
      [
          "quality audit",
          "质量审核",
          "power_project",
          "compliance"
      ],
      [
          "technical audit",
          "技术审核",
          "power_project",
          "compliance"
      ],
      [
          "prequalification document",
          "资格预审文件",
          "power_project",
          "tender"
      ],
      [
          "PQ document",
          "资格预审文件",
          "power_project",
          "tender"
      ],
      [
          "financial capability",
          "财务能力",
          "power_project",
          "tender"
      ],
      [
          "experience requirement",
          "业绩要求",
          "power_project",
          "tender"
      ],
      [
          "similar contract value",
          "类似合同金额",
          "power_project",
          "tender"
      ],
      [
          "minimum experience years",
          "最低经验年限",
          "power_project",
          "tender"
      ],
      [
          "key personnel CV",
          "关键人员简历",
          "power_project",
          "tender"
      ],
      [
          "project reference list",
          "项目参考清单",
          "power_project",
          "tender"
      ],
      [
          "client reference letter",
          "客户推荐信",
          "power_project",
          "tender"
      ],
      [
          "performance certificate",
          "履约证明",
          "power_project",
          "tender"
      ],
      [
          "completion certificate",
          "竣工证明",
          "power_project",
          "tender"
      ],
      [
          "litigation history",
          "诉讼历史",
          "power_project",
          "tender"
      ],
      [
          "blacklist check",
          "黑名单核查",
          "power_project",
          "tender"
      ],
      [
          "debarment",
          "禁止投标",
          "power_project",
          "tender"
      ],
      [
          "conflict of interest",
          "利益冲突",
          "power_project",
          "tender"
      ],
      [
          "joint venture bid",
          "联合体投标",
          "power_project",
          "tender"
      ],
      [
          "consortium agreement",
          "联合体协议",
          "power_project",
          "tender"
      ],
      [
          "lead member",
          "牵头方",
          "power_project",
          "tender"
      ],
      [
          "subcontractor declaration",
          "分包商声明",
          "power_project",
          "tender"
      ],
      [
          "local partner requirement",
          "本地合作伙伴要求",
          "power_project",
          "tender"
      ],
      [
          "local content requirement",
          "本地化要求",
          "power_project",
          "compliance"
      ],
      [
          "indigenous content",
          "本土含量",
          "power_project",
          "compliance"
      ],
      [
          "BEE compliance",
          "黑人经济振兴合规",
          "power_project",
          "compliance"
      ],
      [
          "Saudi localization",
          "沙特本地化",
          "power_project",
          "compliance"
      ],
      [
          "IKTVA",
          "沙特本地化计划",
          "power_project",
          "compliance"
      ],
      [
          "technical proposal format",
          "技术方案格式",
          "power_project",
          "tender"
      ],
      [
          "method statement",
          "施工/方法说明",
          "power_project",
          "tender"
      ],
      [
          "project execution plan",
          "项目执行计划",
          "power_project",
          "tender"
      ],
      [
          "organization chart",
          "组织架构图",
          "power_project",
          "tender"
      ],
      [
          "project team structure",
          "项目团队结构",
          "power_project",
          "tender"
      ],
      [
          "work schedule",
          "工期计划",
          "power_project",
          "tender"
      ],
      [
          "Gantt chart",
          "甘特图",
          "power_project",
          "tender"
      ],
      [
          "critical path",
          "关键路径",
          "power_project",
          "tender"
      ],
      [
          "resource plan",
          "资源计划",
          "power_project",
          "tender"
      ],
      [
          "risk register",
          "风险登记册",
          "power_project",
          "tender"
      ],
      [
          "risk mitigation plan",
          "风险缓解计划",
          "power_project",
          "tender"
      ],
      [
          "HSE plan",
          "健康安全环保计划",
          "power_project",
          "tender"
      ],
      [
          "quality plan",
          "质量计划",
          "power_project",
          "tender"
      ],
      [
          "inspection and test plan",
          "检验试验计划",
          "power_project",
          "tender"
      ],
      [
          "ITP",
          "检验试验计划",
          "power_project",
          "tender"
      ],
      [
          "document submission list",
          "文件提交清单",
          "power_project",
          "tender"
      ],
      [
          "drawing list",
          "图纸清单",
          "power_project",
          "tender"
      ],
      [
          "data sheet submission",
          "数据表提交",
          "power_project",
          "tender"
      ],
      [
          "catalogue submission",
          "样本提交",
          "power_project",
          "tender"
      ],
      [
          "calculation report",
          "计算报告",
          "power_project",
          "tender"
      ],
      [
          "short-circuit calculation",
          "短路计算",
          "power_project",
          "compliance"
      ],
      [
          "insulation coordination study",
          "绝缘配合研究",
          "power_project",
          "compliance"
      ],
      [
          "earthing study",
          "接地研究",
          "power_project",
          "compliance"
      ],
      [
          "protection coordination study",
          "保护配合研究",
          "power_project",
          "compliance"
      ],
      [
          "arc flash study",
          "电弧闪光研究",
          "power_project",
          "compliance"
      ],
      [
          "seismic analysis",
          "抗震分析",
          "power_project",
          "compliance"
      ],
      [
          "foundation load",
          "基础荷载",
          "power_project",
          "compliance"
      ],
      [
          "civil interface drawing",
          "土建接口图",
          "power_project",
          "compliance"
      ],
      [
          "electrical interface",
          "电气接口",
          "power_project",
          "compliance"
      ],
      [
          "secondary interface",
          "二次接口",
          "power_project",
          "compliance"
      ],
      [
          "SCADA interface",
          "SCADA 接口",
          "power_project",
          "compliance"
      ],
      [
          "communication protocol",
          "通信协议",
          "power_project",
          "compliance"
      ],
      [
          "IEC 61850 compliance",
          "IEC 61850 符合性",
          "power_project",
          "compliance"
      ],
      [
          "GOOSE message",
          "GOOSE 报文",
          "power_project",
          "compliance"
      ],
      [
          "MMS protocol",
          "MMS 协议",
          "power_project",
          "compliance"
      ],
      [
          "substation automation",
          "变电站自动化",
          "power_project",
          "compliance"
      ],
      [
          "SAS",
          "变电站自动化系统",
          "power_project",
          "compliance"
      ],
      [
          "protection relay list",
          "保护继电器清单",
          "power_project",
          "compliance"
      ],
      [
          "single line diagram approval",
          "单线图审批",
          "power_project",
          "compliance"
      ],
      [
          "general arrangement drawing",
          "总布置图",
          "power_project",
          "compliance"
      ],
      [
          "GA drawing",
          "总布置图",
          "power_project",
          "compliance"
      ],
      [
          "section drawing",
          "剖面图",
          "power_project",
          "compliance"
      ],
      [
          "foundation drawing",
          "基础图",
          "power_project",
          "compliance"
      ],
      [
          "cable schedule",
          "电缆清册",
          "power_project",
          "compliance"
      ],
      [
          "terminal diagram",
          "端子图",
          "power_project",
          "compliance"
      ],
      [
          "wiring diagram",
          "接线图",
          "power_project",
          "compliance"
      ],
      [
          "nameplate drawing",
          "铭牌图",
          "power_project",
          "compliance"
      ],
      [
          "O&M manual draft",
          "运维手册草案",
          "power_project",
          "compliance"
      ],
      [
          "spare parts list submission",
          "备件清单提交",
          "power_project",
          "compliance"
      ],
      [
          "recommended spare parts",
          "推荐备件",
          "power_project",
          "compliance"
      ],
      [
          "mandatory spare parts",
          "强制备件",
          "power_project",
          "compliance"
      ],
      [
          "special tools list",
          "专用工具清单",
          "power_project",
          "compliance"
      ],
      [
          "training plan submission",
          "培训计划提交",
          "power_project",
          "compliance"
      ],
      [
          "warranty terms compliance",
          "质保条款符合性",
          "power_project",
          "compliance"
      ],
      [
          "LD cap",
          "违约金上限",
          "power_project",
          "compliance"
      ],
      [
          "limitation of liability",
          "责任限制",
          "power_project",
          "compliance"
      ],
      [
          "force majeure clause",
          "不可抗力条款",
          "power_project",
          "compliance"
      ],
      [
          "governing law",
          "适用法律",
          "power_project",
          "compliance"
      ],
      [
          "dispute resolution",
          "争议解决",
          "power_project",
          "compliance"
      ],
      [
          "arbitration clause",
          "仲裁条款",
          "power_project",
          "compliance"
      ],
      [
          "ICC arbitration",
          "ICC 仲裁",
          "power_project",
          "compliance"
      ],
      [
          "SIAC arbitration",
          "新加坡国际仲裁",
          "power_project",
          "compliance"
      ],
      [
          "UNCITRAL rules",
          "联合国国际贸易法委员会规则",
          "power_project",
          "compliance"
      ],
      [
          "bid protest",
          "投标质疑",
          "power_project",
          "tender"
      ],
      [
          "clarification log",
          "澄清记录",
          "power_project",
          "tender"
      ],
      [
          "Q&A register",
          "问答登记",
          "power_project",
          "tender"
      ],
      [
          "addendum issuance",
          "补遗发布",
          "power_project",
          "tender"
      ],
      [
          "bid extension",
          "投标延期",
          "power_project",
          "tender"
      ],
      [
          "bid withdrawal",
          "撤标",
          "power_project",
          "tender"
      ],
      [
          "no-bid decision",
          "放弃投标",
          "power_project",
          "tender"
      ],
      [
          "go/no-go meeting",
          "投/不投决策会",
          "power_project",
          "tender"
      ],
      [
          "bid strategy",
          "投标策略",
          "power_project",
          "tender"
      ],
      [
          "pricing strategy",
          "定价策略",
          "power_project",
          "tender"
      ],
      [
          "competitive intelligence",
          "竞争情报",
          "power_project",
          "tender"
      ]
  ],
  7: [
      [
          "objection",
          "异议",
          "biz_comms",
          "negotiation"
      ],
      [
          "handle an objection",
          "处理异议",
          "biz_comms",
          "negotiation"
      ],
      [
          "price objection",
          "价格异议",
          "biz_comms",
          "negotiation"
      ],
      [
          "too expensive",
          "太贵了",
          "biz_comms",
          "negotiation"
      ],
      [
          "budget constraint",
          "预算限制",
          "biz_comms",
          "negotiation"
      ],
      [
          "cost concern",
          "成本顾虑",
          "biz_comms",
          "negotiation"
      ],
      [
          "delivery objection",
          "交期异议",
          "biz_comms",
          "negotiation"
      ],
      [
          "lead time concern",
          "交期顾虑",
          "biz_comms",
          "negotiation"
      ],
      [
          "technical objection",
          "技术异议",
          "biz_comms",
          "negotiation"
      ],
      [
          "specification mismatch",
          "规格不匹配",
          "biz_comms",
          "negotiation"
      ],
      [
          "competitor comparison",
          "竞品对比",
          "biz_comms",
          "negotiation"
      ],
      [
          "incumbent advantage",
          "现有供应商优势",
          "biz_comms",
          "negotiation"
      ],
      [
          "trust issue",
          "信任问题",
          "biz_comms",
          "negotiation"
      ],
      [
          "risk concern",
          "风险顾虑",
          "biz_comms",
          "negotiation"
      ],
      [
          "reframe",
          "重新框架",
          "biz_comms",
          "negotiation"
      ],
      [
          "acknowledge and respond",
          "认可并回应",
          "biz_comms",
          "negotiation"
      ],
      [
          "feel-felt-found",
          "感受-他人-发现法",
          "biz_comms",
          "negotiation"
      ],
      [
          "isolate the objection",
          "隔离异议",
          "biz_comms",
          "negotiation"
      ],
      [
          "trial close",
          "试探性成交",
          "biz_comms",
          "negotiation"
      ],
      [
          "closing technique",
          "成交技巧",
          "biz_comms",
          "negotiation"
      ],
      [
          "assume the close",
          "假设成交",
          "biz_comms",
          "negotiation"
      ],
      [
          "alternative close",
          "选择成交",
          "biz_comms",
          "negotiation"
      ],
      [
          "summary close",
          "总结成交",
          "biz_comms",
          "negotiation"
      ],
      [
          "urgency close",
          "紧迫成交",
          "biz_comms",
          "negotiation"
      ],
      [
          "negotiation table",
          "谈判桌",
          "biz_comms",
          "negotiation"
      ],
      [
          "opening position",
          "开局立场",
          "biz_comms",
          "negotiation"
      ],
      [
          "target price",
          "目标价",
          "biz_comms",
          "negotiation"
      ],
      [
          "walk-away price",
          "底线价",
          "biz_comms",
          "negotiation"
      ],
      [
          "BATNA",
          "最佳替代方案",
          "biz_comms",
          "negotiation"
      ],
      [
          "ZOPA",
          "可达成协议区间",
          "biz_comms",
          "negotiation"
      ],
      [
          "anchoring",
          "锚定",
          "biz_comms",
          "negotiation"
      ],
      [
          "concession trading",
          "让步交换",
          "biz_comms",
          "negotiation"
      ],
      [
          "give and take",
          "有舍有得",
          "biz_comms",
          "negotiation"
      ],
      [
          "conditional concession",
          "有条件让步",
          "biz_comms",
          "negotiation"
      ],
      [
          "if you then we",
          "若您…则我们…",
          "biz_comms",
          "negotiation"
      ],
      [
          "package deal",
          "一揽子方案",
          "biz_comms",
          "negotiation"
      ],
      [
          "bundle pricing",
          "捆绑定价",
          "biz_comms",
          "negotiation"
      ],
      [
          "unbundle",
          "拆分报价",
          "biz_comms",
          "negotiation"
      ],
      [
          "scope reduction",
          "缩小范围",
          "biz_comms",
          "negotiation"
      ],
      [
          "value engineering",
          "价值工程",
          "biz_comms",
          "negotiation"
      ],
      [
          "VE study",
          "价值工程研究",
          "biz_comms",
          "negotiation"
      ],
      [
          "cost down proposal",
          "降本方案",
          "biz_comms",
          "negotiation"
      ],
      [
          "alternative design",
          "替代设计",
          "biz_comms",
          "negotiation"
      ],
      [
          "spec downgrade",
          "规格降级",
          "biz_comms",
          "negotiation"
      ],
      [
          "spec upgrade",
          "规格升级",
          "biz_comms",
          "negotiation"
      ],
      [
          "meet in the middle",
          "各让一步",
          "biz_comms",
          "negotiation"
      ],
      [
          "split the difference",
          "折中",
          "biz_comms",
          "negotiation"
      ],
      [
          "deadlock",
          "僵局",
          "biz_comms",
          "negotiation"
      ],
      [
          "break the deadlock",
          "打破僵局",
          "biz_comms",
          "negotiation"
      ],
      [
          "cooling-off period",
          "冷静期",
          "biz_comms",
          "negotiation"
      ],
      [
          "escalation to management",
          "升级至管理层",
          "biz_comms",
          "negotiation"
      ],
      [
          "senior executive meeting",
          "高层会晤",
          "biz_comms",
          "negotiation"
      ],
      [
          "C-level negotiation",
          "高管层谈判",
          "biz_comms",
          "negotiation"
      ],
      [
          "good cop bad cop",
          "红脸白脸策略",
          "biz_comms",
          "negotiation"
      ],
      [
          "hard bargaining",
          "强硬议价",
          "biz_comms",
          "negotiation"
      ],
      [
          "collaborative negotiation",
          "协作式谈判",
          "biz_comms",
          "negotiation"
      ],
      [
          "principled negotiation",
          "原则性谈判",
          "biz_comms",
          "negotiation"
      ],
      [
          "interest-based negotiation",
          "利益导向谈判",
          "biz_comms",
          "negotiation"
      ],
      [
          "win-win outcome",
          "双赢结果",
          "biz_comms",
          "negotiation"
      ],
      [
          "mutual gain",
          "共同获益",
          "biz_comms",
          "negotiation"
      ],
      [
          "relationship preservation",
          "维护关系",
          "biz_comms",
          "negotiation"
      ],
      [
          "long-term view",
          "长远眼光",
          "biz_comms",
          "negotiation"
      ],
      [
          "short-term sacrifice",
          "短期牺牲",
          "biz_comms",
          "negotiation"
      ],
      [
          "strategic discount",
          "战略折扣",
          "biz_quote",
          "negotiation"
      ],
      [
          "volume commitment",
          "批量承诺",
          "biz_quote",
          "negotiation"
      ],
      [
          "take-or-pay",
          "照付不议",
          "biz_quote",
          "negotiation"
      ],
      [
          "minimum order commitment",
          "最低订购承诺",
          "biz_quote",
          "negotiation"
      ],
      [
          "price lock",
          "锁价",
          "biz_quote",
          "negotiation"
      ],
      [
          "price escalation cap",
          "涨价上限",
          "biz_quote",
          "negotiation"
      ],
      [
          "most favored customer",
          "最惠客户",
          "biz_quote",
          "negotiation"
      ],
      [
          "MFC clause",
          "最惠客户条款",
          "biz_quote",
          "negotiation"
      ],
      [
          "rebate program",
          "返利计划",
          "biz_quote",
          "negotiation"
      ],
      [
          "retroactive rebate",
          "追溯返利",
          "biz_quote",
          "negotiation"
      ],
      [
          "marketing allowance",
          "市场支持费",
          "biz_quote",
          "negotiation"
      ],
      [
          "agent commission",
          "代理佣金",
          "biz_quote",
          "negotiation"
      ],
      [
          "commission rate",
          "佣金率",
          "biz_quote",
          "negotiation"
      ],
      [
          "override commission",
          "超额佣金",
          "biz_quote",
          "negotiation"
      ],
      [
          "finders fee",
          "介绍费",
          "biz_quote",
          "negotiation"
      ],
      [
          "success fee",
          "成功费",
          "biz_quote",
          "negotiation"
      ],
      [
          "penalty waiver",
          "违约金豁免",
          "biz_quote",
          "negotiation"
      ],
      [
          "LD negotiation",
          "违约金谈判",
          "biz_quote",
          "negotiation"
      ],
      [
          "cap on LD",
          "违约金上限谈判",
          "biz_quote",
          "negotiation"
      ],
      [
          "LD reduction",
          "降低违约金",
          "biz_quote",
          "negotiation"
      ],
      [
          "extended warranty offer",
          "延长质保报价",
          "biz_quote",
          "negotiation"
      ],
      [
          "free spare parts",
          "免费备件",
          "biz_quote",
          "negotiation"
      ],
      [
          "free training",
          "免费培训",
          "biz_quote",
          "negotiation"
      ],
      [
          "free supervision",
          "免费督导",
          "biz_quote",
          "negotiation"
      ],
      [
          "payment term extension",
          "延长付款条件",
          "biz_quote",
          "negotiation"
      ],
      [
          "early payment discount",
          "早付折扣",
          "biz_quote",
          "negotiation"
      ],
      [
          "2/10 net 30",
          "10 天内付 2% 折扣",
          "biz_quote",
          "negotiation"
      ],
      [
          "LC at sight negotiation",
          "即期信用证谈判",
          "biz_quote",
          "negotiation"
      ],
      [
          "open account request",
          "赊账请求",
          "biz_quote",
          "negotiation"
      ],
      [
          "credit limit",
          "信用额度",
          "biz_quote",
          "negotiation"
      ],
      [
          "credit insurance",
          "信用保险",
          "biz_quote",
          "negotiation"
      ],
      [
          "D&B report",
          "邓白氏报告",
          "biz_quote",
          "negotiation"
      ],
      [
          "financial guarantee request",
          "财务担保要求",
          "biz_quote",
          "negotiation"
      ],
      [
          "parent company guarantee",
          "母公司担保",
          "biz_quote",
          "negotiation"
      ],
      [
          "PCG",
          "母公司担保",
          "biz_quote",
          "negotiation"
      ],
      [
          "delivery acceleration",
          "交期加速",
          "biz_quote",
          "negotiation"
      ],
      [
          "partial early delivery",
          "部分提前交货",
          "biz_quote",
          "negotiation"
      ],
      [
          "phased delivery",
          "分阶段交货",
          "biz_quote",
          "negotiation"
      ],
      [
          "Incoterms negotiation",
          "贸易术语谈判",
          "biz_quote",
          "negotiation"
      ],
      [
          "DDP pushback",
          "拒绝 DDP",
          "biz_quote",
          "negotiation"
      ],
      [
          "FOB preference",
          "偏好 FOB",
          "biz_quote",
          "negotiation"
      ],
      [
          "freight negotiation",
          "运费谈判",
          "biz_quote",
          "negotiation"
      ],
      [
          "insurance negotiation",
          "保险谈判",
          "biz_quote",
          "negotiation"
      ],
      [
          "packing requirement pushback",
          "包装要求协商",
          "biz_quote",
          "negotiation"
      ],
      [
          "inspection cost sharing",
          "检验费用分摊",
          "biz_quote",
          "negotiation"
      ],
      [
          "third-party inspection cost",
          "第三方检验费",
          "biz_quote",
          "negotiation"
      ],
      [
          "SGS inspection fee",
          "SGS 检验费",
          "biz_quote",
          "negotiation"
      ],
      [
          "Bureau Veritas fee",
          "必维检验费",
          "biz_quote",
          "negotiation"
      ],
      [
          "TUV inspection",
          "TUV 检验",
          "biz_quote",
          "negotiation"
      ],
      [
          "technical compromise",
          "技术妥协",
          "power_products",
          "negotiation"
      ],
      [
          "equivalent product offer",
          "等效产品报价",
          "power_products",
          "negotiation"
      ],
      [
          "alternative brand",
          "替代品牌",
          "power_products",
          "negotiation"
      ],
      [
          "local assembly offer",
          "本地组装方案",
          "power_products",
          "negotiation"
      ],
      [
          "CKD offer",
          "散件供应方案",
          "power_products",
          "negotiation"
      ],
      [
          "SKD offer",
          "半散件供应方案",
          "power_products",
          "negotiation"
      ],
      [
          "partial localization",
          "部分本地化",
          "power_products",
          "negotiation"
      ],
      [
          "technology licensing",
          "技术许可",
          "power_products",
          "negotiation"
      ],
      [
          "joint development",
          "联合开发",
          "power_products",
          "negotiation"
      ],
      [
          "co-branding",
          "联合品牌",
          "power_products",
          "negotiation"
      ],
      [
          "white label",
          "贴牌",
          "power_products",
          "negotiation"
      ],
      [
          "OEM arrangement",
          "OEM 安排",
          "power_products",
          "negotiation"
      ],
      [
          "ODM arrangement",
          "ODM 安排",
          "power_products",
          "negotiation"
      ],
      [
          "exclusivity request",
          "独家要求",
          "power_products",
          "negotiation"
      ],
      [
          "non-compete clause",
          "竞业禁止",
          "power_products",
          "negotiation"
      ],
      [
          "territory restriction",
          "区域限制",
          "power_products",
          "negotiation"
      ],
      [
          "market exclusivity",
          "市场独家",
          "power_products",
          "negotiation"
      ],
      [
          "MOQ negotiation",
          "起订量谈判",
          "power_products",
          "negotiation"
      ],
      [
          "MOQ reduction",
          "降低起订量",
          "power_products",
          "negotiation"
      ],
      [
          "trial order",
          "试单",
          "power_products",
          "negotiation"
      ],
      [
          "sample order",
          "样品订单",
          "power_products",
          "negotiation"
      ],
      [
          "prototype supply",
          "样机供应",
          "power_products",
          "negotiation"
      ],
      [
          "pilot batch",
          "小批量试产",
          "power_products",
          "negotiation"
      ],
      [
          "ramp-up schedule",
          "产能爬坡计划",
          "power_products",
          "negotiation"
      ],
      [
          "capacity reservation",
          "产能预留",
          "power_products",
          "negotiation"
      ],
      [
          "slot booking",
          "排产占位",
          "power_products",
          "negotiation"
      ],
      [
          "priority customer",
          "优先客户",
          "power_products",
          "negotiation"
      ],
      [
          "VIP treatment",
          "VIP 待遇",
          "power_products",
          "negotiation"
      ],
      [
          "dedicated project manager",
          "专属项目经理",
          "power_products",
          "negotiation"
      ],
      [
          "single point of contact",
          "单一联系人",
          "power_products",
          "negotiation"
      ],
      [
          "SPOC",
          "单一联系人",
          "power_products",
          "negotiation"
      ],
      [
          "executive sponsor",
          "高管赞助人",
          "power_products",
          "negotiation"
      ],
      [
          "quarterly business review",
          "季度业务回顾",
          "power_products",
          "negotiation"
      ],
      [
          "QBR",
          "季度业务回顾",
          "power_products",
          "negotiation"
      ],
      [
          "annual review meeting",
          "年度回顾会",
          "power_products",
          "negotiation"
      ],
      [
          "performance review",
          "绩效回顾",
          "power_products",
          "negotiation"
      ],
      [
          "contract renewal negotiation",
          "续约谈判",
          "power_products",
          "negotiation"
      ],
      [
          "renewal discount",
          "续约折扣",
          "power_products",
          "negotiation"
      ],
      [
          "loyalty bonus",
          "忠诚奖励",
          "power_products",
          "negotiation"
      ],
      [
          "referral incentive",
          "推荐奖励",
          "power_products",
          "negotiation"
      ],
      [
          "partnership deepening",
          "深化合作",
          "power_products",
          "negotiation"
      ],
      [
          "memorandum of understanding",
          "谅解备忘录",
          "power_products",
          "negotiation"
      ],
      [
          "MOU signing",
          "签署 MOU",
          "power_products",
          "negotiation"
      ],
      [
          "term sheet",
          "条款清单",
          "power_products",
          "negotiation"
      ],
      [
          "heads of agreement",
          "协议要点",
          "power_products",
          "negotiation"
      ],
      [
          "letter of award negotiation",
          "中标函谈判",
          "power_project",
          "negotiation"
      ],
      [
          "contract redlining",
          "合同红线修改",
          "power_project",
          "negotiation"
      ],
      [
          "markup review",
          "批注审阅",
          "power_project",
          "negotiation"
      ],
      [
          "legal review cycle",
          "法务审阅周期",
          "power_project",
          "negotiation"
      ],
      [
          "clause by clause review",
          "逐条审阅",
          "power_project",
          "negotiation"
      ],
      [
          "indemnity negotiation",
          "赔偿条款谈判",
          "power_project",
          "negotiation"
      ],
      [
          "limitation of liability cap",
          "责任上限",
          "power_project",
          "negotiation"
      ],
      [
          "consequential damages exclusion",
          "间接损失免责",
          "power_project",
          "negotiation"
      ]
  ],
  8: [
      [
          "project kickoff",
          "项目启动",
          "power_project",
          "delivery"
      ],
      [
          "project charter",
          "项目章程",
          "power_project",
          "delivery"
      ],
      [
          "project manager assignment",
          "项目经理任命",
          "power_project",
          "delivery"
      ],
      [
          "project team mobilization",
          "项目团队动员",
          "power_project",
          "delivery"
      ],
      [
          "design phase",
          "设计阶段",
          "power_project",
          "delivery"
      ],
      [
          "detailed engineering",
          "详细设计",
          "power_project",
          "delivery"
      ],
      [
          "basic design",
          "基本设计",
          "power_project",
          "delivery"
      ],
      [
          "conceptual design",
          "概念设计",
          "power_project",
          "delivery"
      ],
      [
          "design review meeting",
          "设计评审会",
          "power_project",
          "delivery"
      ],
      [
          "30% design review",
          "30% 设计评审",
          "power_project",
          "delivery"
      ],
      [
          "60% design review",
          "60% 设计评审",
          "power_project",
          "delivery"
      ],
      [
          "90% design review",
          "90% 设计评审",
          "power_project",
          "delivery"
      ],
      [
          "IFC drawing",
          "施工用图",
          "power_project",
          "delivery"
      ],
      [
          "issued for construction",
          "发布施工",
          "power_project",
          "delivery"
      ],
      [
          "IFC",
          "施工用图",
          "power_project",
          "delivery"
      ],
      [
          "IFR drawing",
          "供审图",
          "power_project",
          "delivery"
      ],
      [
          "issued for review",
          "供审图",
          "power_project",
          "delivery"
      ],
      [
          "IFA drawing",
          "供批准图",
          "power_project",
          "delivery"
      ],
      [
          "issued for approval",
          "供批准图",
          "power_project",
          "delivery"
      ],
      [
          "design freeze",
          "设计冻结",
          "power_project",
          "delivery"
      ],
      [
          "change order",
          "变更令",
          "power_project",
          "delivery"
      ],
      [
          "variation order",
          "变更单",
          "power_project",
          "delivery"
      ],
      [
          "VO",
          "变更单",
          "power_project",
          "delivery"
      ],
      [
          "scope change",
          "范围变更",
          "power_project",
          "delivery"
      ],
      [
          "impact assessment",
          "影响评估",
          "power_project",
          "delivery"
      ],
      [
          "cost impact",
          "成本影响",
          "power_project",
          "delivery"
      ],
      [
          "schedule impact",
          "进度影响",
          "power_project",
          "delivery"
      ],
      [
          "manufacturing release",
          "下达生产",
          "power_project",
          "delivery"
      ],
      [
          "production order",
          "生产订单",
          "power_project",
          "delivery"
      ],
      [
          "material procurement",
          "材料采购",
          "power_project",
          "delivery"
      ],
      [
          "long-lead item",
          "长交期物料",
          "power_project",
          "delivery"
      ],
      [
          "critical component",
          "关键部件",
          "power_project",
          "delivery"
      ],
      [
          "incoming inspection",
          "来料检验",
          "power_project",
          "delivery"
      ],
      [
          "IQC",
          "来料检验",
          "power_project",
          "delivery"
      ],
      [
          "in-process inspection",
          "过程检验",
          "power_project",
          "delivery"
      ],
      [
          "IPQC",
          "过程检验",
          "power_project",
          "delivery"
      ],
      [
          "final inspection",
          "最终检验",
          "power_project",
          "delivery"
      ],
      [
          "FQC",
          "最终检验",
          "power_project",
          "delivery"
      ],
      [
          "factory acceptance test",
          "出厂验收试验",
          "power_project",
          "delivery"
      ],
      [
          "FAT procedure",
          "FAT 程序",
          "power_project",
          "delivery"
      ],
      [
          "FAT protocol",
          "FAT 方案",
          "power_project",
          "delivery"
      ],
      [
          "FAT report",
          "FAT 报告",
          "power_project",
          "delivery"
      ],
      [
          "test witness attendance",
          "试验见证出席",
          "power_project",
          "delivery"
      ],
      [
          "non-conformance report",
          "不合格报告",
          "power_project",
          "delivery"
      ],
      [
          "NCR",
          "不合格报告",
          "power_project",
          "delivery"
      ],
      [
          "corrective action",
          "纠正措施",
          "power_project",
          "delivery"
      ],
      [
          "CAR",
          "纠正措施报告",
          "power_project",
          "delivery"
      ],
      [
          "preventive action",
          "预防措施",
          "power_project",
          "delivery"
      ],
      [
          "root cause analysis",
          "根因分析",
          "power_project",
          "delivery"
      ],
      [
          "RCA",
          "根因分析",
          "power_project",
          "delivery"
      ],
      [
          "8D report",
          "8D 报告",
          "power_project",
          "delivery"
      ],
      [
          "rework",
          "返工",
          "power_project",
          "delivery"
      ],
      [
          "repair",
          "返修",
          "power_project",
          "delivery"
      ],
      [
          "scrap",
          "报废",
          "power_project",
          "delivery"
      ],
      [
          "hold point",
          "停工待检点",
          "power_project",
          "delivery"
      ],
      [
          "witness point",
          "见证点",
          "power_project",
          "delivery"
      ],
      [
          "surveillance audit",
          "监督审核",
          "power_project",
          "delivery"
      ],
      [
          "packing inspection",
          "包装检验",
          "power_project",
          "delivery"
      ],
      [
          "shipping mark check",
          "唛头检查",
          "power_project",
          "delivery"
      ],
      [
          "container loading",
          "集装箱装货",
          "power_project",
          "delivery"
      ],
      [
          "export clearance",
          "出口清关",
          "power_project",
          "delivery"
      ],
      [
          "bill of lading",
          "提单",
          "power_project",
          "delivery"
      ],
      [
          "BL",
          "提单",
          "power_project",
          "delivery"
      ],
      [
          "commercial invoice",
          "商业发票",
          "power_project",
          "delivery"
      ],
      [
          "packing list",
          "装箱单",
          "power_project",
          "delivery"
      ],
      [
          "certificate of origin",
          "原产地证",
          "power_project",
          "delivery"
      ],
      [
          "CO",
          "原产地证",
          "power_project",
          "delivery"
      ],
      [
          "insurance certificate shipping",
          "货运保险单",
          "power_project",
          "delivery"
      ],
      [
          "arrival notification",
          "到货通知",
          "power_project",
          "delivery"
      ],
      [
          "customs clearance import",
          "进口清关",
          "power_project",
          "delivery"
      ],
      [
          "duty payment",
          "关税缴纳",
          "power_project",
          "delivery"
      ],
      [
          "port handling",
          "港口操作",
          "power_project",
          "delivery"
      ],
      [
          "inland transportation",
          "内陆运输",
          "power_project",
          "delivery"
      ],
      [
          "site delivery",
          "现场交货",
          "power_project",
          "delivery"
      ],
      [
          "unloading at site",
          "现场卸货",
          "power_project",
          "delivery"
      ],
      [
          "site storage",
          "现场仓储",
          "power_project",
          "delivery"
      ],
      [
          "warehouse management",
          "仓库管理",
          "power_project",
          "delivery"
      ],
      [
          "inventory tracking",
          "库存跟踪",
          "power_project",
          "delivery"
      ],
      [
          "serial number tracking",
          "序列号跟踪",
          "power_project",
          "delivery"
      ],
      [
          "installation phase",
          "安装阶段",
          "power_project",
          "delivery"
      ],
      [
          "erection work",
          "安装作业",
          "power_project",
          "delivery"
      ],
      [
          "assembly on site",
          "现场组装",
          "power_project",
          "delivery"
      ],
      [
          "crane lifting",
          "吊装",
          "power_project",
          "delivery"
      ],
      [
          "rigging plan",
          "吊装方案",
          "power_project",
          "delivery"
      ],
      [
          "foundation preparation",
          "基础准备",
          "power_project",
          "delivery"
      ],
      [
          "anchor bolt setting",
          "地脚螺栓设置",
          "power_project",
          "delivery"
      ],
      [
          "grouting",
          "灌浆",
          "power_project",
          "delivery"
      ],
      [
          "alignment check",
          "对中检查",
          "power_project",
          "delivery"
      ],
      [
          "torque check",
          "力矩检查",
          "power_project",
          "delivery"
      ],
      [
          "cable pulling",
          "电缆敷设",
          "power_project",
          "delivery"
      ],
      [
          "cable termination",
          "电缆终端制作",
          "power_project",
          "delivery"
      ],
      [
          "secondary wiring",
          "二次接线",
          "power_project",
          "delivery"
      ],
      [
          "control wiring",
          "控制接线",
          "power_project",
          "delivery"
      ],
      [
          "grounding connection",
          "接地连接",
          "power_project",
          "delivery"
      ],
      [
          "SF6 gas filling",
          "SF6 充气",
          "power_project",
          "delivery"
      ],
      [
          "vacuum filling",
          "真空注气",
          "power_project",
          "delivery"
      ],
      [
          "leak test site",
          "现场检漏",
          "power_project",
          "delivery"
      ],
      [
          "pressure test",
          "压力试验",
          "power_project",
          "delivery"
      ],
      [
          "high potential test",
          "耐压试验",
          "power_project",
          "delivery"
      ],
      [
          "Hi-Pot test",
          "耐压试验",
          "power_project",
          "delivery"
      ],
      [
          "insulation resistance test",
          "绝缘电阻试验",
          "power_project",
          "delivery"
      ],
      [
          "contact resistance measurement",
          "接触电阻测量",
          "power_project",
          "delivery"
      ],
      [
          "timing test",
          "时间特性试验",
          "power_project",
          "delivery"
      ],
      [
          "mechanical operation test",
          "机械操作试验",
          "power_project",
          "delivery"
      ],
      [
          "interlock test",
          "联锁试验",
          "power_project",
          "delivery"
      ],
      [
          "protection relay test",
          "保护继电器试验",
          "power_project",
          "delivery"
      ],
      [
          "secondary injection test",
          "二次注入试验",
          "power_project",
          "delivery"
      ],
      [
          "primary injection test",
          "一次注入试验",
          "power_project",
          "delivery"
      ],
      [
          "functional test",
          "功能试验",
          "power_project",
          "delivery"
      ],
      [
          "integrated test",
          "综合试验",
          "power_project",
          "delivery"
      ],
      [
          "site acceptance test",
          "现场验收试验",
          "power_project",
          "delivery"
      ],
      [
          "SAT procedure",
          "SAT 程序",
          "power_project",
          "delivery"
      ],
      [
          "SAT report",
          "SAT 报告",
          "power_project",
          "delivery"
      ],
      [
          "punch list",
          "尾项清单",
          "power_project",
          "delivery"
      ],
      [
          "snag list",
          "遗留问题清单",
          "power_project",
          "delivery"
      ],
      [
          "deficiency list",
          "缺陷清单",
          "power_project",
          "delivery"
      ],
      [
          "rectification",
          "整改",
          "power_project",
          "delivery"
      ],
      [
          "re-inspection",
          "复检",
          "power_project",
          "delivery"
      ],
      [
          "mechanical completion",
          "机械竣工",
          "power_project",
          "delivery"
      ],
      [
          "MC certificate",
          "机械竣工证书",
          "power_project",
          "delivery"
      ],
      [
          "pre-commissioning",
          "预调试",
          "power_project",
          "delivery"
      ],
      [
          "cold commissioning",
          "冷调试",
          "power_project",
          "delivery"
      ],
      [
          "hot commissioning",
          "热调试",
          "power_project",
          "delivery"
      ],
      [
          "energization test",
          "送电试验",
          "power_project",
          "delivery"
      ],
      [
          "first energization",
          "首次送电",
          "power_project",
          "delivery"
      ],
      [
          "trial operation",
          "试运行",
          "power_project",
          "delivery"
      ],
      [
          "performance test",
          "性能试验",
          "power_project",
          "delivery"
      ],
      [
          "guaranteed values test",
          "保证值试验",
          "power_project",
          "delivery"
      ],
      [
          "provisional acceptance",
          "临时验收",
          "power_project",
          "delivery"
      ],
      [
          "PAC",
          "临时验收",
          "power_project",
          "delivery"
      ],
      [
          "final acceptance",
          "最终验收",
          "power_project",
          "delivery"
      ],
      [
          "FAC",
          "最终验收",
          "power_project",
          "delivery"
      ],
      [
          "taking-over certificate",
          "接管证书",
          "power_project",
          "delivery"
      ],
      [
          "TOC",
          "接管证书",
          "power_project",
          "delivery"
      ],
      [
          "practical completion",
          "实质竣工",
          "power_project",
          "delivery"
      ],
      [
          "DLP",
          "缺陷责任期",
          "power_project",
          "delivery"
      ],
      [
          "defects liability period",
          "缺陷责任期",
          "power_project",
          "delivery"
      ],
      [
          "warranty period start",
          "质保期开始",
          "power_project",
          "aftersales"
      ],
      [
          "warranty claim",
          "质保索赔",
          "power_project",
          "aftersales"
      ],
      [
          "defect notification",
          "缺陷通知",
          "power_project",
          "aftersales"
      ],
      [
          "warranty repair",
          "质保维修",
          "power_project",
          "aftersales"
      ],
      [
          "field service engineer",
          "现场服务工程师",
          "power_project",
          "aftersales"
      ],
      [
          "FSE",
          "现场服务工程师",
          "power_project",
          "aftersales"
      ],
      [
          "service ticket",
          "服务工单",
          "power_project",
          "aftersales"
      ],
      [
          "trouble call",
          "故障呼叫",
          "power_project",
          "aftersales"
      ],
      [
          "emergency response",
          "应急响应",
          "power_project",
          "aftersales"
      ],
      [
          "response within 24 hours",
          "24 小时内响应",
          "power_project",
          "aftersales"
      ],
      [
          "on-site visit within 48 hours",
          "48 小时内到场",
          "power_project",
          "aftersales"
      ],
      [
          "remote diagnostics",
          "远程诊断",
          "power_project",
          "aftersales"
      ],
      [
          "troubleshooting guide",
          "故障排查指南",
          "power_project",
          "aftersales"
      ],
      [
          "fault diagnosis",
          "故障诊断",
          "power_project",
          "aftersales"
      ],
      [
          "root cause investigation",
          "根因调查",
          "power_project",
          "aftersales"
      ],
      [
          "temporary fix",
          "临时修复",
          "power_project",
          "aftersales"
      ],
      [
          "permanent fix",
          "永久修复",
          "power_project",
          "aftersales"
      ],
      [
          "replacement part dispatch",
          "备件发运",
          "power_project",
          "aftersales"
      ],
      [
          "express shipping for spare",
          "备件快递",
          "power_project",
          "aftersales"
      ],
      [
          "warranty spare parts",
          "质保备件",
          "power_project",
          "aftersales"
      ],
      [
          "recommended spare parts stock",
          "推荐备件库存",
          "power_project",
          "aftersales"
      ],
      [
          "critical spare parts",
          "关键备件",
          "power_project",
          "aftersales"
      ],
      [
          "consumable parts",
          "消耗件",
          "power_project",
          "aftersales"
      ],
      [
          "annual maintenance contract",
          "年度维保合同",
          "power_project",
          "aftersales"
      ],
      [
          "AMC",
          "年度维保合同",
          "power_project",
          "aftersales"
      ],
      [
          "preventive maintenance visit",
          "预防性维护访问",
          "power_project",
          "aftersales"
      ],
      [
          "PM schedule",
          "预防性维护计划",
          "power_project",
          "aftersales"
      ],
      [
          "overhaul",
          "大修",
          "power_project",
          "aftersales"
      ]
  ],
  9: [
      [
          "sales contract",
          "销售合同",
          "biz_quote",
          "contract"
      ],
      [
          "purchase agreement",
          "采购协议",
          "biz_quote",
          "contract"
      ],
      [
          "supply agreement",
          "供应协议",
          "biz_quote",
          "contract"
      ],
      [
          "framework contract",
          "框架合同",
          "biz_quote",
          "contract"
      ],
      [
          "EPC contract",
          "EPC 合同",
          "biz_quote",
          "contract"
      ],
      [
          "turnkey contract",
          "交钥匙合同",
          "biz_quote",
          "contract"
      ],
      [
          "contract effective date",
          "合同生效日",
          "biz_quote",
          "contract"
      ],
      [
          "contract expiry",
          "合同到期",
          "biz_quote",
          "contract"
      ],
      [
          "contract termination",
          "合同终止",
          "biz_quote",
          "contract"
      ],
      [
          "termination for convenience",
          "便利终止",
          "biz_quote",
          "contract"
      ],
      [
          "termination for cause",
          "因故终止",
          "biz_quote",
          "contract"
      ],
      [
          "notice period",
          "通知期",
          "biz_quote",
          "contract"
      ],
      [
          "contract amendment",
          "合同修订",
          "biz_quote",
          "contract"
      ],
      [
          "side letter",
          "补充函",
          "biz_quote",
          "contract"
      ],
      [
          "general conditions",
          "通用条件",
          "biz_quote",
          "contract"
      ],
      [
          "special conditions",
          "特殊条件",
          "biz_quote",
          "contract"
      ],
      [
          "particular conditions",
          "专用条件",
          "biz_quote",
          "contract"
      ],
      [
          "FIDIC conditions",
          "FIDIC 条件",
          "biz_quote",
          "contract"
      ],
      [
          "FIDIC Red Book",
          "FIDIC 红皮书",
          "biz_quote",
          "contract"
      ],
      [
          "FIDIC Yellow Book",
          "FIDIC 黄皮书",
          "biz_quote",
          "contract"
      ],
      [
          "scope of work",
          "工作范围",
          "biz_quote",
          "contract"
      ],
      [
          "SOW",
          "工作范围",
          "biz_quote",
          "contract"
      ],
      [
          "technical appendix",
          "技术附录",
          "biz_quote",
          "contract"
      ],
      [
          "commercial appendix",
          "商务附录",
          "biz_quote",
          "contract"
      ],
      [
          "price schedule",
          "价格表",
          "biz_quote",
          "contract"
      ],
      [
          "contract price",
          "合同价",
          "biz_quote",
          "contract"
      ],
      [
          "contract value",
          "合同金额",
          "biz_quote",
          "contract"
      ],
      [
          "fixed contract price",
          "固定合同价",
          "biz_quote",
          "contract"
      ],
      [
          "re-measurement contract",
          "重新计量合同",
          "biz_quote",
          "contract"
      ],
      [
          "cost reimbursable",
          "成本补偿",
          "biz_quote",
          "contract"
      ],
      [
          "provisional sum",
          "暂列金额",
          "biz_quote",
          "contract"
      ],
      [
          "contingency sum",
          "预备费",
          "biz_quote",
          "contract"
      ],
      [
          "daywork rate",
          "计日工单价",
          "biz_quote",
          "contract"
      ],
      [
          "variation procedure",
          "变更程序",
          "biz_quote",
          "contract"
      ],
      [
          "claim procedure",
          "索赔程序",
          "biz_quote",
          "contract"
      ],
      [
          "extension of time",
          "工期延长",
          "biz_quote",
          "contract"
      ],
      [
          "EOT",
          "工期延长",
          "biz_quote",
          "contract"
      ],
      [
          "delay claim",
          "延误索赔",
          "biz_quote",
          "contract"
      ],
      [
          "disruption claim",
          "干扰索赔",
          "biz_quote",
          "contract"
      ],
      [
          "acceleration cost",
          "赶工费用",
          "biz_quote",
          "contract"
      ],
      [
          "payment certificate",
          "付款证书",
          "biz_quote",
          "payment"
      ],
      [
          "interim payment",
          "期中付款",
          "biz_quote",
          "payment"
      ],
      [
          "milestone payment",
          "里程碑付款",
          "biz_quote",
          "payment"
      ],
      [
          "payment application",
          "付款申请",
          "biz_quote",
          "payment"
      ],
      [
          "invoice submission",
          "发票提交",
          "biz_quote",
          "payment"
      ],
      [
          "tax invoice",
          "税务发票",
          "biz_quote",
          "payment"
      ],
      [
          "proforma invoice",
          "形式发票",
          "biz_quote",
          "payment"
      ],
      [
          "commercial invoice payment",
          "商业发票付款",
          "biz_quote",
          "payment"
      ],
      [
          "payment due date",
          "付款到期日",
          "biz_quote",
          "payment"
      ],
      [
          "overdue payment",
          "逾期付款",
          "biz_quote",
          "payment"
      ],
      [
          "late payment interest",
          "逾期利息",
          "biz_quote",
          "payment"
      ],
      [
          "payment reminder",
          "付款提醒",
          "biz_quote",
          "payment"
      ],
      [
          "dunning letter",
          "催款函",
          "biz_quote",
          "payment"
      ],
      [
          "collection agency",
          "催收机构",
          "biz_quote",
          "payment"
      ],
      [
          "bad debt provision",
          "坏账准备",
          "biz_quote",
          "payment"
      ],
      [
          "write-off",
          "核销",
          "biz_quote",
          "payment"
      ],
      [
          "payment reconciliation",
          "付款对账",
          "biz_quote",
          "payment"
      ],
      [
          "bank reconciliation",
          "银行对账",
          "biz_quote",
          "payment"
      ],
      [
          "SWIFT transfer",
          "SWIFT 转账",
          "biz_quote",
          "payment"
      ],
      [
          "wire transfer",
          "电汇",
          "biz_quote",
          "payment"
      ],
      [
          "TT payment confirmation",
          "电汇付款确认",
          "biz_quote",
          "payment"
      ],
      [
          "beneficiary bank",
          "受益行",
          "biz_quote",
          "payment"
      ],
      [
          "correspondent bank",
          "代理行",
          "biz_quote",
          "payment"
      ],
      [
          "intermediary bank",
          "中间行",
          "biz_quote",
          "payment"
      ],
      [
          "IBAN",
          "国际银行账号",
          "biz_quote",
          "payment"
      ],
      [
          "SWIFT code",
          "SWIFT 代码",
          "biz_quote",
          "payment"
      ],
      [
          "LC document presentation",
          "信用证交单",
          "biz_quote",
          "payment"
      ],
      [
          "documentary collection",
          "跟单托收",
          "biz_quote",
          "payment"
      ],
      [
          "D/P",
          "付款交单",
          "biz_quote",
          "payment"
      ],
      [
          "D/A",
          "承兑交单",
          "biz_quote",
          "payment"
      ],
      [
          "discrepancy in LC",
          "信用证不符点",
          "biz_quote",
          "payment"
      ],
      [
          "LC amendment fee",
          "信用证修改费",
          "biz_quote",
          "payment"
      ],
      [
          "negotiating bank",
          "议付行",
          "biz_quote",
          "payment"
      ],
      [
          "confirming bank fee",
          "保兑行费用",
          "biz_quote",
          "payment"
      ],
      [
          "LC expiry",
          "信用证到期",
          "biz_quote",
          "payment"
      ],
      [
          "latest shipment date",
          "最迟装运日",
          "biz_quote",
          "payment"
      ],
      [
          "partial shipment allowed",
          "允许分批装运",
          "biz_quote",
          "payment"
      ],
      [
          "transshipment allowed",
          "允许转运",
          "biz_quote",
          "payment"
      ],
      [
          "retention release",
          "保留金释放",
          "biz_quote",
          "payment"
      ],
      [
          "performance certificate payment",
          "履约证书付款",
          "biz_quote",
          "payment"
      ],
      [
          "final account settlement",
          "最终结算",
          "biz_quote",
          "payment"
      ],
      [
          "set-off",
          "抵扣",
          "biz_quote",
          "payment"
      ],
      [
          "back-to-back LC",
          "背对背信用证",
          "biz_quote",
          "payment"
      ],
      [
          "standby LC",
          "备用信用证",
          "biz_quote",
          "payment"
      ],
      [
          "SBLC",
          "备用信用证",
          "biz_quote",
          "payment"
      ],
      [
          "bank comfort letter",
          "银行安慰函",
          "biz_quote",
          "payment"
      ],
      [
          "financial covenant",
          "财务契约",
          "biz_quote",
          "compliance"
      ],
      [
          "audit rights",
          "审计权",
          "biz_quote",
          "compliance"
      ],
      [
          "anti-bribery clause",
          "反贿赂条款",
          "biz_quote",
          "compliance"
      ],
      [
          "FCPA compliance",
          "FCPA 合规",
          "biz_quote",
          "compliance"
      ],
      [
          "UK Bribery Act",
          "英国反贿赂法",
          "biz_quote",
          "compliance"
      ],
      [
          "anti-corruption policy",
          "反腐败政策",
          "biz_quote",
          "compliance"
      ],
      [
          "gift and hospitality policy",
          "礼品招待政策",
          "biz_quote",
          "compliance"
      ],
      [
          "due diligence check",
          "尽职调查",
          "biz_quote",
          "compliance"
      ],
      [
          "KYC check",
          "了解你的客户",
          "biz_quote",
          "compliance"
      ],
      [
          "sanctions screening",
          "制裁筛查",
          "biz_quote",
          "compliance"
      ],
      [
          "OFAC screening",
          "OFAC 筛查",
          "biz_quote",
          "compliance"
      ],
      [
          "export control compliance",
          "出口管制合规",
          "biz_quote",
          "compliance"
      ],
      [
          "EAR compliance",
          "EAR 合规",
          "biz_quote",
          "compliance"
      ],
      [
          "ITAR",
          "国际武器贸易条例",
          "biz_quote",
          "compliance"
      ],
      [
          "dual-use goods",
          "两用物项",
          "biz_quote",
          "compliance"
      ],
      [
          "export license",
          "出口许可证",
          "biz_quote",
          "compliance"
      ],
      [
          "end-user certificate",
          "最终用户证书",
          "biz_quote",
          "compliance"
      ],
      [
          "EUC",
          "最终用户证书",
          "biz_quote",
          "compliance"
      ],
      [
          "end-use statement",
          "最终用途声明",
          "biz_quote",
          "compliance"
      ],
      [
          "embargo country",
          "禁运国",
          "biz_quote",
          "compliance"
      ],
      [
          "restricted party list",
          "受限方名单",
          "biz_quote",
          "compliance"
      ],
      [
          "denied party screening",
          "拒绝方筛查",
          "biz_quote",
          "compliance"
      ],
      [
          "customs compliance",
          "海关合规",
          "biz_quote",
          "compliance"
      ],
      [
          "HS code classification",
          "HS 编码归类",
          "biz_quote",
          "compliance"
      ],
      [
          "customs valuation",
          "海关估价",
          "biz_quote",
          "compliance"
      ],
      [
          "transfer pricing",
          "转让定价",
          "biz_quote",
          "compliance"
      ],
      [
          "tax compliance",
          "税务合规",
          "biz_quote",
          "compliance"
      ],
      [
          "permanent establishment",
          "常设机构",
          "biz_quote",
          "compliance"
      ],
      [
          "withholding tax certificate",
          "预扣税证明",
          "biz_quote",
          "compliance"
      ],
      [
          "tax treaty benefit",
          "税收协定优惠",
          "biz_quote",
          "compliance"
      ],
      [
          "double taxation avoidance",
          "避免双重征税",
          "biz_quote",
          "compliance"
      ],
      [
          "VAT registration",
          "增值税登记",
          "biz_quote",
          "compliance"
      ],
      [
          "import VAT",
          "进口增值税",
          "biz_quote",
          "compliance"
      ],
      [
          "customs bond",
          "海关保证金",
          "biz_quote",
          "compliance"
      ],
      [
          "ATA carnet",
          "ATA 单证册",
          "biz_quote",
          "compliance"
      ],
      [
          "temporary import",
          "暂时进口",
          "biz_quote",
          "compliance"
      ],
      [
          "bonded warehouse",
          "保税仓库",
          "biz_quote",
          "compliance"
      ],
      [
          "free trade zone",
          "自由贸易区",
          "biz_quote",
          "compliance"
      ],
      [
          "FTZ",
          "自由贸易区",
          "biz_quote",
          "compliance"
      ],
      [
          "rules of origin",
          "原产地规则",
          "biz_quote",
          "compliance"
      ],
      [
          "preferential tariff",
          "优惠关税",
          "biz_quote",
          "compliance"
      ],
      [
          "Form A",
          "普惠制原产地证",
          "biz_quote",
          "compliance"
      ],
      [
          "Form E",
          "中国-东盟原产地证",
          "biz_quote",
          "compliance"
      ],
      [
          "RCEP certificate",
          "RCEP 原产地证",
          "biz_quote",
          "compliance"
      ],
      [
          "legal entity",
          "法律实体",
          "biz_quote",
          "compliance"
      ],
      [
          "contracting party",
          "签约方",
          "biz_quote",
          "contract"
      ],
      [
          "authorized signatory",
          "授权签字人",
          "biz_quote",
          "contract"
      ],
      [
          "power of attorney",
          "授权委托书",
          "biz_quote",
          "contract"
      ],
      [
          "POA",
          "授权委托书",
          "biz_quote",
          "contract"
      ],
      [
          "company chop",
          "公司公章",
          "biz_quote",
          "contract"
      ],
      [
          "legalization",
          "领事认证",
          "biz_quote",
          "compliance"
      ],
      [
          "apostille",
          "海牙认证",
          "biz_quote",
          "compliance"
      ],
      [
          "notarization",
          "公证",
          "biz_quote",
          "compliance"
      ],
      [
          "chamber of commerce certification",
          "商会认证",
          "biz_quote",
          "compliance"
      ],
      [
          "embassy legalization",
          "使馆认证",
          "biz_quote",
          "compliance"
      ],
      [
          "document authentication",
          "文件认证",
          "biz_quote",
          "compliance"
      ],
      [
          "confidentiality agreement",
          "保密协议",
          "biz_quote",
          "compliance"
      ],
      [
          "NDA breach",
          "NDA 违约",
          "biz_quote",
          "compliance"
      ],
      [
          "non-disclosure period",
          "保密期限",
          "biz_quote",
          "compliance"
      ],
      [
          "data protection clause",
          "数据保护条款",
          "biz_quote",
          "compliance"
      ],
      [
          "GDPR compliance",
          "GDPR 合规",
          "biz_quote",
          "compliance"
      ],
      [
          "personal data processing",
          "个人数据处理",
          "biz_quote",
          "compliance"
      ],
      [
          "cybersecurity requirement",
          "网络安全要求",
          "biz_quote",
          "compliance"
      ],
      [
          "information security audit",
          "信息安全审计",
          "biz_quote",
          "compliance"
      ],
      [
          "ISO 27001",
          "ISO 27001 认证",
          "biz_quote",
          "compliance"
      ],
      [
          "business continuity plan",
          "业务连续性计划",
          "biz_quote",
          "compliance"
      ],
      [
          "BCP",
          "业务连续性计划",
          "biz_quote",
          "compliance"
      ],
      [
          "disaster recovery plan",
          "灾难恢复计划",
          "biz_quote",
          "compliance"
      ],
      [
          "insurance requirement compliance",
          "保险要求合规",
          "biz_quote",
          "compliance"
      ],
      [
          "contract insurance",
          "合同保险",
          "biz_quote",
          "compliance"
      ],
      [
          "third-party liability",
          "第三方责任",
          "biz_quote",
          "compliance"
      ],
      [
          "product recall insurance",
          "产品召回保险",
          "biz_quote",
          "compliance"
      ],
      [
          "environmental liability",
          "环境责任",
          "biz_quote",
          "compliance"
      ],
      [
          "HSE compliance",
          "HSE 合规",
          "biz_quote",
          "compliance"
      ],
      [
          "ISO 45001 compliance",
          "ISO 45001 合规",
          "biz_quote",
          "compliance"
      ],
      [
          "local regulation compliance",
          "当地法规合规",
          "biz_quote",
          "compliance"
      ],
      [
          "grid code compliance",
          "电网规程合规",
          "power_basics",
          "compliance"
      ],
      [
          "utility standard compliance",
          "电力公司标准合规",
          "power_basics",
          "compliance"
      ],
      [
          "national standard compliance",
          "国家标准合规",
          "power_basics",
          "compliance"
      ]
  ],
  10: [
      [
          "logistics planning",
          "物流规划",
          "biz_quote",
          "logistics"
      ],
      [
          "shipping schedule",
          "发运计划",
          "biz_quote",
          "logistics"
      ],
      [
          "delivery note",
          "交货单",
          "biz_quote",
          "logistics"
      ],
      [
          "DN",
          "交货单",
          "biz_quote",
          "logistics"
      ],
      [
          "goods receipt",
          "收货",
          "biz_quote",
          "logistics"
      ],
      [
          "GRN",
          "收货单",
          "biz_quote",
          "logistics"
      ],
      [
          "warehouse receipt",
          "入库单",
          "biz_quote",
          "logistics"
      ],
      [
          "export packing",
          "出口包装",
          "biz_quote",
          "logistics"
      ],
      [
          "sea-worthy packing",
          "海运包装",
          "biz_quote",
          "logistics"
      ],
      [
          "export crate",
          "出口木箱",
          "biz_quote",
          "logistics"
      ],
      [
          "plywood case",
          "胶合板箱",
          "biz_quote",
          "logistics"
      ],
      [
          "vapor barrier bag",
          "防潮袋",
          "biz_quote",
          "logistics"
      ],
      [
          "desiccant",
          "干燥剂",
          "biz_quote",
          "logistics"
      ],
      [
          "shock indicator",
          "震动指示器",
          "biz_quote",
          "logistics"
      ],
      [
          "tilt indicator",
          "倾斜指示器",
          "biz_quote",
          "logistics"
      ],
      [
          "humidity indicator card",
          "湿度指示卡",
          "biz_quote",
          "logistics"
      ],
      [
          "fumigation certificate",
          "熏蒸证书",
          "biz_quote",
          "logistics"
      ],
      [
          "ISPM 15",
          "国际植物检疫措施标准",
          "biz_quote",
          "logistics"
      ],
      [
          "wood treatment certificate",
          "木材处理证书",
          "biz_quote",
          "logistics"
      ],
      [
          "shipping mark",
          "唛头",
          "biz_quote",
          "logistics"
      ],
      [
          "handling mark",
          "操作标志",
          "biz_quote",
          "logistics"
      ],
      [
          "this side up",
          "此面朝上",
          "biz_quote",
          "logistics"
      ],
      [
          "keep dry",
          "保持干燥",
          "biz_quote",
          "logistics"
      ],
      [
          "fragile",
          "易碎",
          "biz_quote",
          "logistics"
      ],
      [
          "gross weight",
          "毛重",
          "biz_quote",
          "logistics"
      ],
      [
          "net weight",
          "净重",
          "biz_quote",
          "logistics"
      ],
      [
          "tare weight",
          "皮重",
          "biz_quote",
          "logistics"
      ],
      [
          "dimension",
          "尺寸",
          "biz_quote",
          "logistics"
      ],
      [
          "CBM",
          "立方米",
          "biz_quote",
          "logistics"
      ],
      [
          "chargeable weight",
          "计费重量",
          "biz_quote",
          "logistics"
      ],
      [
          "volumetric weight",
          "体积重量",
          "biz_quote",
          "logistics"
      ],
      [
          "container type",
          "集装箱类型",
          "biz_quote",
          "logistics"
      ],
      [
          "20-foot container",
          "20 尺柜",
          "biz_quote",
          "logistics"
      ],
      [
          "40-foot container",
          "40 尺柜",
          "biz_quote",
          "logistics"
      ],
      [
          "40HQ",
          "40 尺高柜",
          "biz_quote",
          "logistics"
      ],
      [
          "open-top container",
          "开顶柜",
          "biz_quote",
          "logistics"
      ],
      [
          "flat rack container",
          "框架柜",
          "biz_quote",
          "logistics"
      ],
      [
          "break bulk cargo",
          "散货",
          "biz_quote",
          "logistics"
      ],
      [
          "LCL shipment",
          "拼箱",
          "biz_quote",
          "logistics"
      ],
      [
          "FCL shipment",
          "整箱",
          "biz_quote",
          "logistics"
      ],
      [
          "consolidation",
          "集拼",
          "biz_quote",
          "logistics"
      ],
      [
          "deconsolidation",
          "拆拼",
          "biz_quote",
          "logistics"
      ],
      [
          "freight forwarder",
          "货运代理",
          "biz_quote",
          "logistics"
      ],
      [
          "shipping agent",
          "船代",
          "biz_quote",
          "logistics"
      ],
      [
          "customs broker",
          "报关行",
          "biz_quote",
          "logistics"
      ],
      [
          "clearing agent",
          "清关代理",
          "biz_quote",
          "logistics"
      ],
      [
          "port of loading",
          "装运港",
          "biz_quote",
          "logistics"
      ],
      [
          "POL",
          "装运港",
          "biz_quote",
          "logistics"
      ],
      [
          "port of discharge",
          "卸货港",
          "biz_quote",
          "logistics"
      ],
      [
          "POD",
          "卸货港",
          "biz_quote",
          "logistics"
      ],
      [
          "place of delivery",
          "交货地点",
          "biz_quote",
          "logistics"
      ],
      [
          "Incoterms delivery point",
          "贸易术语交货点",
          "biz_quote",
          "logistics"
      ],
      [
          "Ex Works pickup",
          "工厂自提",
          "biz_quote",
          "logistics"
      ],
      [
          "FCA delivery",
          "FCA 交货",
          "biz_quote",
          "logistics"
      ],
      [
          "CPT carriage",
          "CPT 运费",
          "biz_quote",
          "logistics"
      ],
      [
          "CIP insurance",
          "CIP 保险",
          "biz_quote",
          "logistics"
      ],
      [
          "DAP delivery",
          "DAP 交货",
          "biz_quote",
          "logistics"
      ],
      [
          "DPU delivery",
          "DPU 卸货交货",
          "biz_quote",
          "logistics"
      ],
      [
          "DDP clearance",
          "DDP 清关",
          "biz_quote",
          "logistics"
      ],
      [
          "shipping instruction",
          "发运指示",
          "biz_quote",
          "logistics"
      ],
      [
          "SI",
          "发运指示",
          "biz_quote",
          "logistics"
      ],
      [
          "booking confirmation",
          "订舱确认",
          "biz_quote",
          "logistics"
      ],
      [
          "vessel name",
          "船名",
          "biz_quote",
          "logistics"
      ],
      [
          "voyage number",
          "航次",
          "biz_quote",
          "logistics"
      ],
      [
          "ETD",
          "预计离港",
          "biz_quote",
          "logistics"
      ],
      [
          "ETA",
          "预计到港",
          "biz_quote",
          "logistics"
      ],
      [
          "ATD",
          "实际离港",
          "biz_quote",
          "logistics"
      ],
      [
          "ATA",
          "实际到港",
          "biz_quote",
          "logistics"
      ],
      [
          "transit time",
          "运输时间",
          "biz_quote",
          "logistics"
      ],
      [
          "transshipment port",
          "中转港",
          "biz_quote",
          "logistics"
      ],
      [
          "direct shipment",
          "直航",
          "biz_quote",
          "logistics"
      ],
      [
          "feeder vessel",
          "支线船",
          "biz_quote",
          "logistics"
      ],
      [
          "mother vessel",
          "母船",
          "biz_quote",
          "logistics"
      ],
      [
          "roll-on roll-off",
          "滚装",
          "biz_quote",
          "logistics"
      ],
      [
          "Ro-Ro",
          "滚装",
          "biz_quote",
          "logistics"
      ],
      [
          "heavy lift",
          "超重吊装",
          "biz_quote",
          "logistics"
      ],
      [
          "out-of-gauge cargo",
          "超限货物",
          "biz_quote",
          "logistics"
      ],
      [
          "OOG",
          "超限货物",
          "biz_quote",
          "logistics"
      ],
      [
          "special transport permit",
          "特种运输许可",
          "biz_quote",
          "logistics"
      ],
      [
          "escort vehicle",
          "护送车辆",
          "biz_quote",
          "logistics"
      ],
      [
          "road survey",
          "道路勘测",
          "biz_quote",
          "logistics"
      ],
      [
          "bridge load check",
          "桥梁荷载检查",
          "biz_quote",
          "logistics"
      ],
      [
          "low-bed trailer",
          "低平板拖车",
          "biz_quote",
          "logistics"
      ],
      [
          "multi-axle trailer",
          "多轴拖车",
          "biz_quote",
          "logistics"
      ],
      [
          "crane hire",
          "吊车租赁",
          "biz_quote",
          "logistics"
      ],
      [
          "air freight",
          "空运",
          "biz_quote",
          "logistics"
      ],
      [
          "charter flight",
          "包机",
          "biz_quote",
          "logistics"
      ],
      [
          "AWB",
          "空运单",
          "biz_quote",
          "logistics"
      ],
      [
          "air waybill",
          "空运单",
          "biz_quote",
          "logistics"
      ],
      [
          "express courier",
          "快递",
          "biz_quote",
          "logistics"
      ],
      [
          "DHL shipment",
          "DHL 发运",
          "biz_quote",
          "logistics"
      ],
      [
          "FedEx shipment",
          "FedEx 发运",
          "biz_quote",
          "logistics"
      ],
      [
          "tracking number",
          "跟踪号",
          "biz_quote",
          "logistics"
      ],
      [
          "proof of delivery",
          "交付证明",
          "biz_quote",
          "logistics"
      ],
      [
          "POD signature",
          "签收",
          "biz_quote",
          "logistics"
      ],
      [
          "damage survey",
          "货损检验",
          "biz_quote",
          "logistics"
      ],
      [
          "survey report",
          "检验报告",
          "biz_quote",
          "logistics"
      ],
      [
          "cargo claim",
          "货损索赔",
          "biz_quote",
          "logistics"
      ],
      [
          "insurance claim",
          "保险索赔",
          "biz_quote",
          "logistics"
      ],
      [
          "marine insurance",
          "海运保险",
          "biz_quote",
          "logistics"
      ],
      [
          "all risks coverage",
          "一切险",
          "biz_quote",
          "logistics"
      ],
      [
          "war risk surcharge",
          "战争险附加费",
          "biz_quote",
          "logistics"
      ],
      [
          "general average",
          "共同海损",
          "biz_quote",
          "logistics"
      ],
      [
          "salvage charge",
          "救助费",
          "biz_quote",
          "logistics"
      ],
      [
          "demurrage",
          "滞港费",
          "biz_quote",
          "logistics"
      ],
      [
          "detention",
          "滞箱费",
          "biz_quote",
          "logistics"
      ],
      [
          "storage charge",
          "仓储费",
          "biz_quote",
          "logistics"
      ],
      [
          "terminal handling charge",
          "码头操作费",
          "biz_quote",
          "logistics"
      ],
      [
          "THC",
          "码头操作费",
          "biz_quote",
          "logistics"
      ],
      [
          "documentation charge",
          "单证费",
          "biz_quote",
          "logistics"
      ],
      [
          "customs examination",
          "海关查验",
          "biz_quote",
          "logistics"
      ],
      [
          "physical inspection",
          "实物查验",
          "biz_quote",
          "logistics"
      ],
      [
          "X-ray scanning",
          "X 光扫描",
          "biz_quote",
          "logistics"
      ],
      [
          "customs declaration",
          "报关单",
          "biz_quote",
          "logistics"
      ],
      [
          "import declaration",
          "进口申报",
          "biz_quote",
          "logistics"
      ],
      [
          "export declaration",
          "出口申报",
          "biz_quote",
          "logistics"
      ],
      [
          "single window",
          "单一窗口",
          "biz_quote",
          "logistics"
      ],
      [
          "customs release",
          "海关放行",
          "biz_quote",
          "logistics"
      ],
      [
          "green channel",
          "绿色通道",
          "biz_quote",
          "logistics"
      ],
      [
          "red channel",
          "红色通道",
          "biz_quote",
          "logistics"
      ],
      [
          "duty exemption",
          "免税",
          "biz_quote",
          "logistics"
      ],
      [
          "duty drawback",
          "退税",
          "biz_quote",
          "logistics"
      ],
      [
          "temporary admission",
          "暂时进境",
          "biz_quote",
          "logistics"
      ],
      [
          "re-export",
          "再出口",
          "biz_quote",
          "logistics"
      ],
      [
          "transit customs",
          "转关",
          "biz_quote",
          "logistics"
      ],
      [
          "cross-border transport",
          "跨境运输",
          "biz_quote",
          "logistics"
      ],
      [
          "land border crossing",
          "陆路口岸",
          "biz_quote",
          "logistics"
      ],
      [
          "rail transport",
          "铁路运输",
          "biz_quote",
          "logistics"
      ],
      [
          "block train",
          "班列",
          "biz_quote",
          "logistics"
      ],
      [
          "China-Europe railway",
          "中欧班列",
          "biz_quote",
          "logistics"
      ],
      [
          "intermodal transport",
          "多式联运",
          "biz_quote",
          "logistics"
      ],
      [
          "door-to-door delivery",
          "门到门交货",
          "biz_quote",
          "logistics"
      ],
      [
          "last mile delivery",
          "最后一公里",
          "biz_quote",
          "logistics"
      ],
      [
          "white glove delivery",
          "精细交付",
          "biz_quote",
          "logistics"
      ],
      [
          "site access permit",
          "现场通行许可",
          "biz_quote",
          "logistics"
      ],
      [
          "delivery appointment",
          "交货预约",
          "biz_quote",
          "logistics"
      ],
      [
          "unloading equipment",
          "卸货设备",
          "biz_quote",
          "logistics"
      ],
      [
          "forklift",
          "叉车",
          "biz_quote",
          "logistics"
      ],
      [
          "reach stacker",
          "正面吊",
          "biz_quote",
          "logistics"
      ],
      [
          "delivery discrepancy",
          "交货差异",
          "biz_quote",
          "logistics"
      ],
      [
          "short shipment",
          "短装",
          "biz_quote",
          "logistics"
      ],
      [
          "over shipment",
          "溢装",
          "biz_quote",
          "logistics"
      ],
      [
          "wrong delivery",
          "错发",
          "biz_quote",
          "logistics"
      ],
      [
          "return shipment",
          "退运",
          "biz_quote",
          "logistics"
      ],
      [
          "reverse logistics",
          "逆向物流",
          "biz_quote",
          "logistics"
      ],
      [
          "spare parts logistics",
          "备件物流",
          "biz_quote",
          "logistics"
      ],
      [
          "emergency shipment",
          "紧急发运",
          "biz_quote",
          "logistics"
      ],
      [
          "AOG shipment",
          "飞机停飞急件",
          "biz_quote",
          "logistics"
      ],
      [
          "consignment stock",
          "寄售库存",
          "biz_quote",
          "logistics"
      ],
      [
          "VMI",
          "供应商管理库存",
          "biz_quote",
          "logistics"
      ],
      [
          "vendor managed inventory",
          "供应商管理库存",
          "biz_quote",
          "logistics"
      ],
      [
          "safety stock level",
          "安全库存水平",
          "biz_quote",
          "logistics"
      ],
      [
          "reorder point",
          "再订购点",
          "biz_quote",
          "logistics"
      ],
      [
          "lead time variability",
          "交期波动",
          "biz_quote",
          "logistics"
      ],
      [
          "supply chain visibility",
          "供应链可视化",
          "biz_quote",
          "logistics"
      ],
      [
          "shipment tracking portal",
          "发运跟踪门户",
          "biz_quote",
          "logistics"
      ],
      [
          "GPS tracking",
          "GPS 跟踪",
          "biz_quote",
          "logistics"
      ],
      [
          "temperature monitoring",
          "温度监控",
          "biz_quote",
          "logistics"
      ],
      [
          "cold chain logistics",
          "冷链物流",
          "biz_quote",
          "logistics"
      ],
      [
          "hazmat shipping",
          "危险品运输",
          "biz_quote",
          "logistics"
      ],
      [
          "DG declaration",
          "危险品申报",
          "biz_quote",
          "logistics"
      ],
      [
          "UN number",
          "UN 编号",
          "biz_quote",
          "logistics"
      ],
      [
          "MSDS shipping",
          "MSDS 运输",
          "biz_quote",
          "logistics"
      ],
      [
          "SF6 transport regulation",
          "SF6 运输规定",
          "power_products",
          "logistics"
      ],
      [
          "pressure vessel transport",
          "压力容器运输",
          "power_products",
          "logistics"
      ]
  ],
  11: [
      [
          "tell me about yourself",
          "介绍一下你自己",
          "biz_comms",
          "interview"
      ],
      [
          "walk me through your resume",
          "请介绍你的简历",
          "biz_comms",
          "interview"
      ],
      [
          "why this company",
          "为什么选择这家公司",
          "biz_comms",
          "interview"
      ],
      [
          "why this role",
          "为什么选择这个岗位",
          "biz_comms",
          "interview"
      ],
      [
          "career goal",
          "职业目标",
          "biz_comms",
          "interview"
      ],
      [
          "five-year plan",
          "五年规划",
          "biz_comms",
          "interview"
      ],
      [
          "strengths and weaknesses",
          "优缺点",
          "biz_comms",
          "interview"
      ],
      [
          "biggest achievement",
          "最大成就",
          "biz_comms",
          "interview"
      ],
      [
          "challenge you overcame",
          "克服的挑战",
          "biz_comms",
          "interview"
      ],
      [
          "conflict resolution example",
          "冲突解决案例",
          "biz_comms",
          "interview"
      ],
      [
          "teamwork example",
          "团队合作案例",
          "biz_comms",
          "interview"
      ],
      [
          "leadership example",
          "领导力案例",
          "biz_comms",
          "interview"
      ],
      [
          "pressure handling",
          "压力应对",
          "biz_comms",
          "interview"
      ],
      [
          "time management",
          "时间管理",
          "biz_comms",
          "interview"
      ],
      [
          "self-motivated",
          "自驱力",
          "biz_comms",
          "interview"
      ],
      [
          "proactive attitude",
          "主动态度",
          "biz_comms",
          "interview"
      ],
      [
          "detail-oriented",
          "注重细节",
          "biz_comms",
          "interview"
      ],
      [
          "analytical thinking",
          "分析思维",
          "biz_comms",
          "interview"
      ],
      [
          "problem-solving skill",
          "解决问题能力",
          "biz_comms",
          "interview"
      ],
      [
          "communication skill",
          "沟通能力",
          "biz_comms",
          "interview"
      ],
      [
          "cross-cultural communication",
          "跨文化沟通",
          "biz_comms",
          "interview"
      ],
      [
          "language proficiency",
          "语言能力",
          "biz_comms",
          "interview"
      ],
      [
          "business English fluency",
          "商务英语流利度",
          "biz_comms",
          "interview"
      ],
      [
          "presentation skill",
          "演讲能力",
          "biz_comms",
          "interview"
      ],
      [
          "negotiation experience",
          "谈判经验",
          "biz_comms",
          "interview"
      ],
      [
          "overseas experience",
          "海外经验",
          "biz_comms",
          "interview"
      ],
      [
          "expatriate assignment",
          "外派经历",
          "biz_comms",
          "interview"
      ],
      [
          "willingness to travel",
          "出差意愿",
          "biz_comms",
          "interview"
      ],
      [
          "relocation willingness",
          "Relocation 意愿",
          "biz_comms",
          "interview"
      ],
      [
          "salary expectation",
          "薪资期望",
          "biz_comms",
          "interview"
      ],
      [
          "compensation package",
          "薪酬包",
          "biz_comms",
          "interview"
      ],
      [
          "notice period current job",
          "现职通知期",
          "biz_comms",
          "interview"
      ],
      [
          "availability to start",
          "可到岗时间",
          "biz_comms",
          "interview"
      ],
      [
          "reference check",
          "背景调查",
          "biz_comms",
          "interview"
      ],
      [
          "do you have any questions",
          "你有什么问题",
          "biz_comms",
          "interview"
      ],
      [
          "good morning everyone",
          "各位早上好",
          "biz_comms",
          "dialogue"
      ],
      [
          "thank you for having me",
          "感谢邀请",
          "biz_comms",
          "dialogue"
      ],
      [
          "pleasure to meet you",
          "很高兴见到您",
          "biz_comms",
          "dialogue"
      ],
      [
          "long time no see",
          "好久不见",
          "biz_comms",
          "dialogue"
      ],
      [
          "how have you been",
          "近来好吗",
          "biz_comms",
          "dialogue"
      ],
      [
          "I represent",
          "我代表",
          "biz_comms",
          "dialogue"
      ],
      [
          "on behalf of our company",
          "代表我公司",
          "biz_comms",
          "dialogue"
      ],
      [
          "let me introduce",
          "请允许我介绍",
          "biz_comms",
          "dialogue"
      ],
      [
          "this is my colleague",
          "这是我的同事",
          "biz_comms",
          "dialogue"
      ],
      [
          "shall we begin",
          "我们开始吧",
          "biz_comms",
          "dialogue"
      ],
      [
          "may I proceed",
          "我可以继续吗",
          "biz_comms",
          "dialogue"
      ],
      [
          "if I may",
          "请允许我",
          "biz_comms",
          "dialogue"
      ],
      [
          "with your permission",
          "经您允许",
          "biz_comms",
          "dialogue"
      ],
      [
          "could I ask",
          "请问",
          "biz_comms",
          "dialogue"
      ],
      [
          "may I clarify",
          "我可以澄清吗",
          "biz_comms",
          "dialogue"
      ],
      [
          "just to confirm",
          "确认一下",
          "biz_comms",
          "dialogue"
      ],
      [
          "if I understand correctly",
          "如果我理解正确",
          "biz_comms",
          "dialogue"
      ],
      [
          "correct me if I am wrong",
          "如有不对请纠正",
          "biz_comms",
          "dialogue"
      ],
      [
          "that is a good question",
          "这是个好问题",
          "biz_comms",
          "dialogue"
      ],
      [
          "I see your point",
          "我理解您的观点",
          "biz_comms",
          "dialogue"
      ],
      [
          "I take your point",
          "我接受您的观点",
          "biz_comms",
          "dialogue"
      ],
      [
          "fair enough",
          "有道理",
          "biz_comms",
          "dialogue"
      ],
      [
          "that makes sense",
          "说得通",
          "biz_comms",
          "dialogue"
      ],
      [
          "I agree with you",
          "我同意您",
          "biz_comms",
          "dialogue"
      ],
      [
          "I partially agree",
          "我部分同意",
          "biz_comms",
          "dialogue"
      ],
      [
          "I see it differently",
          "我有不同看法",
          "biz_comms",
          "dialogue"
      ],
      [
          "from our perspective",
          "从我们的角度",
          "biz_comms",
          "dialogue"
      ],
      [
          "from the customer side",
          "从客户角度",
          "biz_comms",
          "dialogue"
      ],
      [
          "in our experience",
          "根据我们的经验",
          "biz_comms",
          "dialogue"
      ],
      [
          "based on our track record",
          "基于我们的业绩",
          "biz_comms",
          "dialogue"
      ],
      [
          "let me explain",
          "让我解释一下",
          "biz_comms",
          "dialogue"
      ],
      [
          "allow me to elaborate",
          "请允许我详述",
          "biz_comms",
          "dialogue"
      ],
      [
          "to put it simply",
          "简单来说",
          "biz_comms",
          "dialogue"
      ],
      [
          "in other words",
          "换句话说",
          "biz_comms",
          "dialogue"
      ],
      [
          "the bottom line is",
          "归根结底",
          "biz_comms",
          "dialogue"
      ],
      [
          "the key point is",
          "关键是",
          "biz_comms",
          "dialogue"
      ],
      [
          "what I mean is",
          "我的意思是",
          "biz_comms",
          "dialogue"
      ],
      [
          "what we propose is",
          "我们的建议是",
          "biz_comms",
          "dialogue"
      ],
      [
          "our recommendation is",
          "我们建议",
          "biz_comms",
          "dialogue"
      ],
      [
          "we would suggest",
          "我们建议",
          "biz_comms",
          "dialogue"
      ],
      [
          "we strongly recommend",
          "我们强烈推荐",
          "biz_comms",
          "dialogue"
      ],
      [
          "it would be advisable to",
          "建议",
          "biz_comms",
          "dialogue"
      ],
      [
          "we need to consider",
          "我们需要考虑",
          "biz_comms",
          "dialogue"
      ],
      [
          "have you considered",
          "您是否考虑过",
          "biz_comms",
          "dialogue"
      ],
      [
          "what are your requirements",
          "您的要求是什么",
          "biz_comms",
          "dialogue"
      ],
      [
          "what is your timeline",
          "您的时间表是",
          "biz_comms",
          "dialogue"
      ],
      [
          "what is your budget range",
          "您的预算范围",
          "biz_comms",
          "dialogue"
      ],
      [
          "who is the decision maker",
          "决策人是谁",
          "biz_comms",
          "dialogue"
      ],
      [
          "who else is involved",
          "还有谁参与",
          "biz_comms",
          "dialogue"
      ],
      [
          "what are the next steps",
          "下一步是什么",
          "biz_comms",
          "dialogue"
      ],
      [
          "how would you like to proceed",
          "您希望如何推进",
          "biz_comms",
          "dialogue"
      ],
      [
          "shall we schedule a meeting",
          "我们安排个会议吧",
          "biz_comms",
          "dialogue"
      ],
      [
          "are you available next week",
          "您下周有空吗",
          "biz_comms",
          "dialogue"
      ],
      [
          "does Tuesday work for you",
          "周二可以吗",
          "biz_comms",
          "dialogue"
      ],
      [
          "I will send a calendar invite",
          "我会发日历邀请",
          "biz_comms",
          "dialogue"
      ],
      [
          "please block your calendar",
          "请预留时间",
          "biz_comms",
          "dialogue"
      ],
      [
          "looking forward to our meeting",
          "期待会面",
          "biz_comms",
          "dialogue"
      ],
      [
          "thank you for your time today",
          "感谢您今天的时间",
          "biz_comms",
          "dialogue"
      ],
      [
          "it was a productive discussion",
          "讨论很有成效",
          "biz_comms",
          "dialogue"
      ],
      [
          "we will follow up shortly",
          "我们会尽快跟进",
          "biz_comms",
          "dialogue"
      ],
      [
          "I will get back to you by Friday",
          "周五前回复您",
          "biz_comms",
          "dialogue"
      ],
      [
          "please do not hesitate",
          "请随时",
          "biz_comms",
          "dialogue"
      ],
      [
          "we appreciate your business",
          "感谢您的业务",
          "biz_comms",
          "dialogue"
      ],
      [
          "we value our partnership",
          "我们重视合作",
          "biz_comms",
          "dialogue"
      ],
      [
          "customer first",
          "客户第一",
          "biz_comms",
          "dialogue"
      ],
      [
          "your satisfaction is our priority",
          "您的满意是我们的首要",
          "biz_comms",
          "dialogue"
      ],
      [
          "we are committed to",
          "我们致力于",
          "biz_comms",
          "dialogue"
      ],
      [
          "we stand behind our products",
          "我们对产品负责",
          "biz_comms",
          "dialogue"
      ],
      [
          "quality is our hallmark",
          "质量是我们的标志",
          "biz_comms",
          "dialogue"
      ],
      [
          "safety is paramount",
          "安全至上",
          "biz_comms",
          "dialogue"
      ],
      [
          "environmental responsibility",
          "环境责任",
          "biz_comms",
          "dialogue"
      ],
      [
          "innovation drives us",
          "创新驱动我们",
          "biz_comms",
          "dialogue"
      ],
      [
          "global presence local service",
          "全球布局本地服务",
          "biz_comms",
          "dialogue"
      ],
      [
          "what voltage level do you need",
          "您需要什么电压等级",
          "power_basics",
          "dialogue"
      ],
      [
          "how many bays are required",
          "需要几个间隔",
          "power_basics",
          "dialogue"
      ],
      [
          "indoor or outdoor installation",
          "户内还是户外安装",
          "power_basics",
          "dialogue"
      ],
      [
          "what is the ambient temperature range",
          "环境温度范围是多少",
          "power_basics",
          "dialogue"
      ],
      [
          "what is the altitude at site",
          "现场海拔多少",
          "power_basics",
          "dialogue"
      ],
      [
          "what pollution level applies",
          "适用什么污秽等级",
          "power_basics",
          "dialogue"
      ],
      [
          "what is the fault level",
          "短路水平是多少",
          "power_basics",
          "dialogue"
      ],
      [
          "do you have a single-line diagram",
          "有单线图吗",
          "power_basics",
          "dialogue"
      ],
      [
          "can you share the technical specification",
          "能否分享技术规范",
          "power_basics",
          "dialogue"
      ],
      [
          "what standard do you follow",
          "你们遵循什么标准",
          "power_basics",
          "dialogue"
      ],
      [
          "IEC or IEEE",
          "IEC 还是 IEEE",
          "power_basics",
          "dialogue"
      ],
      [
          "what is the project schedule",
          "项目进度如何",
          "power_basics",
          "dialogue"
      ],
      [
          "when do you need delivery",
          "何时需要交货",
          "power_basics",
          "dialogue"
      ],
      [
          "is this a new substation or extension",
          "新建站还是扩建",
          "power_basics",
          "dialogue"
      ],
      [
          "who is the EPC contractor",
          "EPC 承包商是谁",
          "power_basics",
          "dialogue"
      ],
      [
          "who is the end user utility",
          "最终用户电力公司是谁",
          "power_basics",
          "dialogue"
      ],
      [
          "is financing required",
          "需要融资吗",
          "power_basics",
          "dialogue"
      ],
      [
          "do you need type test reports",
          "需要型式试验报告吗",
          "power_products",
          "dialogue"
      ],
      [
          "GIS or AIS preference",
          "偏好 GIS 还是 AIS",
          "power_products",
          "dialogue"
      ],
      [
          "SF6 or SF6-free",
          "SF6 还是环保气体",
          "power_products",
          "dialogue"
      ],
      [
          "what breaking capacity is needed",
          "需要多大开断容量",
          "power_products",
          "dialogue"
      ],
      [
          "what is the rated current",
          "额定电流是多少",
          "power_products",
          "dialogue"
      ],
      [
          "motorized or manual operation",
          "电动还是手动操作",
          "power_products",
          "dialogue"
      ],
      [
          "do you need online monitoring",
          "需要在线监测吗",
          "power_products",
          "dialogue"
      ],
      [
          "what is the expected service life",
          "预期使用寿命",
          "power_products",
          "dialogue"
      ],
      [
          "do you have a reference project list",
          "有参考项目清单吗",
          "power_products",
          "dialogue"
      ],
      [
          "can we visit a reference site",
          "能参观参考现场吗",
          "power_products",
          "dialogue"
      ],
      [
          "what is included in scope of supply",
          "供货范围包括什么",
          "power_products",
          "dialogue"
      ],
      [
          "who handles installation",
          "谁负责安装",
          "power_products",
          "dialogue"
      ],
      [
          "do you need supervision service",
          "需要督导服务吗",
          "power_products",
          "dialogue"
      ],
      [
          "what warranty period do you expect",
          "您期望的质保期",
          "power_products",
          "dialogue"
      ],
      [
          "what spare parts do you need",
          "需要什么备件",
          "power_products",
          "dialogue"
      ],
      [
          "how about the payment terms",
          "付款条件如何",
          "biz_quote",
          "dialogue"
      ],
      [
          "what Incoterms do you prefer",
          "您偏好什么贸易术语",
          "biz_quote",
          "dialogue"
      ],
      [
          "can you open an LC",
          "能开信用证吗",
          "biz_quote",
          "dialogue"
      ],
      [
          "what is the bid deadline",
          "投标截止是什么时候",
          "biz_quote",
          "dialogue"
      ],
      [
          "when will you award the contract",
          "何时定标",
          "biz_quote",
          "dialogue"
      ],
      [
          "how many bidders are there",
          "有多少投标者",
          "biz_quote",
          "dialogue"
      ],
      [
          "what is the evaluation criteria",
          "评标标准是什么",
          "biz_quote",
          "dialogue"
      ],
      [
          "price or quality weighted more",
          "价格还是质量权重更大",
          "biz_quote",
          "dialogue"
      ],
      [
          "can we submit a deviation list",
          "能提交偏差表吗",
          "biz_quote",
          "dialogue"
      ],
      [
          "is a bid bond required",
          "需要投标保证金吗",
          "biz_quote",
          "dialogue"
      ],
      [
          "what is the performance bond percentage",
          "履约保函比例多少",
          "biz_quote",
          "dialogue"
      ],
      [
          "do you accept bank guarantee from China",
          "接受中国银行保函吗",
          "biz_quote",
          "dialogue"
      ],
      [
          "what is the liquidated damages rate",
          "违约金比例多少",
          "biz_quote",
          "dialogue"
      ],
      [
          "is there a cap on LD",
          "违约金有上限吗",
          "biz_quote",
          "dialogue"
      ],
      [
          "what documents are required at FAT",
          "FAT 需要什么文件",
          "power_project",
          "dialogue"
      ],
      [
          "will you witness the FAT",
          "您会见证 FAT 吗",
          "power_project",
          "dialogue"
      ],
      [
          "how many days for SAT",
          "SAT 需要几天",
          "power_project",
          "dialogue"
      ],
      [
          "who provides the test equipment",
          "谁提供试验设备",
          "power_project",
          "dialogue"
      ],
      [
          "what is the acceptance criteria",
          "验收标准是什么",
          "power_project",
          "dialogue"
      ],
      [
          "what happens if tests fail",
          "试验不通过怎么办",
          "power_project",
          "dialogue"
      ],
      [
          "how long is the warranty period",
          "质保期多长",
          "power_project",
          "dialogue"
      ],
      [
          "what is the response time for service",
          "服务响应时间",
          "power_project",
          "dialogue"
      ],
      [
          "do you have a local service team",
          "有本地服务团队吗",
          "power_project",
          "dialogue"
      ],
      [
          "can you train our operators",
          "能培训我们的操作员吗",
          "power_project",
          "dialogue"
      ],
      [
          "how many trainees",
          "多少培训人员",
          "power_project",
          "dialogue"
      ]
  ],
  12: [
      [
          "strategic alignment",
          "战略对齐",
          "biz_comms",
          "advanced"
      ],
      [
          "go-to-market strategy",
          "上市/市场策略",
          "biz_comms",
          "advanced"
      ],
      [
          "market penetration",
          "市场渗透",
          "biz_comms",
          "advanced"
      ],
      [
          "market development",
          "市场开发",
          "biz_comms",
          "advanced"
      ],
      [
          "product-market fit",
          "产品市场契合",
          "biz_comms",
          "advanced"
      ],
      [
          "competitive positioning",
          "竞争定位",
          "biz_comms",
          "advanced"
      ],
      [
          "blue ocean strategy",
          "蓝海战略",
          "biz_comms",
          "advanced"
      ],
      [
          "red ocean competition",
          "红海竞争",
          "biz_comms",
          "advanced"
      ],
      [
          "disruptive innovation",
          "颠覆式创新",
          "biz_comms",
          "advanced"
      ],
      [
          "first-mover advantage retention",
          "保持先发优势",
          "biz_comms",
          "advanced"
      ],
      [
          "platform strategy",
          "平台战略",
          "biz_comms",
          "advanced"
      ],
      [
          "ecosystem play",
          "生态布局",
          "biz_comms",
          "advanced"
      ],
      [
          "channel strategy",
          "渠道策略",
          "biz_comms",
          "advanced"
      ],
      [
          "direct sales model",
          "直销模式",
          "biz_comms",
          "advanced"
      ],
      [
          "indirect sales model",
          "间接销售模式",
          "biz_comms",
          "advanced"
      ],
      [
          "hybrid sales model",
          "混合销售模式",
          "biz_comms",
          "advanced"
      ],
      [
          "inside sales team",
          "内部销售团队",
          "biz_comms",
          "advanced"
      ],
      [
          "field sales force",
          "外勤销售队伍",
          "biz_comms",
          "advanced"
      ],
      [
          "sales enablement",
          "销售赋能",
          "biz_comms",
          "advanced"
      ],
      [
          "sales playbook",
          "销售手册",
          "biz_comms",
          "advanced"
      ],
      [
          "battle card",
          "竞品作战卡",
          "biz_comms",
          "advanced"
      ],
      [
          "competitive teardown",
          "竞品拆解分析",
          "biz_comms",
          "advanced"
      ],
      [
          "win-loss analysis",
          "赢单/丢单分析",
          "biz_comms",
          "advanced"
      ],
      [
          "pipeline hygiene",
          "管线健康度",
          "biz_comms",
          "advanced"
      ],
      [
          "forecast accuracy",
          "预测准确度",
          "biz_comms",
          "advanced"
      ],
      [
          "commit forecast",
          "承诺预测",
          "biz_comms",
          "advanced"
      ],
      [
          "best case forecast",
          "最佳情况预测",
          "biz_comms",
          "advanced"
      ],
      [
          "worst case forecast",
          "最差情况预测",
          "biz_comms",
          "advanced"
      ],
      [
          "quota attainment",
          "指标完成率",
          "biz_comms",
          "advanced"
      ],
      [
          "ramp-up period",
          "爬坡期",
          "biz_comms",
          "advanced"
      ],
      [
          "ramp-to-quota",
          "达到指标",
          "biz_comms",
          "advanced"
      ],
      [
          "sales funnel optimization",
          "销售漏斗优化",
          "biz_comms",
          "advanced"
      ],
      [
          "conversion rate improvement",
          "转化率提升",
          "biz_comms",
          "advanced"
      ],
      [
          "deal velocity",
          "交易速度",
          "biz_comms",
          "advanced"
      ],
      [
          "sales cycle reduction",
          "缩短销售周期",
          "biz_comms",
          "advanced"
      ],
      [
          "average deal size",
          "平均订单金额",
          "biz_comms",
          "advanced"
      ],
      [
          "bookings vs billings",
          "订单 vs 开票",
          "biz_comms",
          "advanced"
      ],
      [
          "backlog management",
          "在手订单管理",
          "biz_comms",
          "advanced"
      ],
      [
          "order intake",
          "订单 intake",
          "biz_comms",
          "advanced"
      ],
      [
          "revenue recognition timing",
          "收入确认时点",
          "biz_comms",
          "advanced"
      ],
      [
          "multi-year agreement",
          "多年期协议",
          "biz_comms",
          "advanced"
      ],
      [
          "subscription model",
          "订阅模式",
          "biz_comms",
          "advanced"
      ],
      [
          "service revenue stream",
          "服务收入流",
          "biz_comms",
          "advanced"
      ],
      [
          "recurring revenue",
          "经常性收入",
          "biz_comms",
          "advanced"
      ],
      [
          "ARR",
          "年度经常性收入",
          "biz_comms",
          "advanced"
      ],
      [
          "customer lifetime value",
          "客户终身价值",
          "biz_comms",
          "advanced"
      ],
      [
          "CLV",
          "客户终身价值",
          "biz_comms",
          "advanced"
      ],
      [
          "customer acquisition cost",
          "客户获取成本",
          "biz_comms",
          "advanced"
      ],
      [
          "CAC",
          "客户获取成本",
          "biz_comms",
          "advanced"
      ],
      [
          "CLV to CAC ratio",
          "CLV/CAC 比率",
          "biz_comms",
          "advanced"
      ],
      [
          "churn rate",
          "流失率",
          "biz_comms",
          "advanced"
      ],
      [
          "customer retention rate",
          "客户保留率",
          "biz_comms",
          "advanced"
      ],
      [
          "net revenue retention",
          "净收入留存",
          "biz_comms",
          "advanced"
      ],
      [
          "NRR",
          "净收入留存",
          "biz_comms",
          "advanced"
      ],
      [
          "land-and-expand motion",
          "先落地再扩展策略",
          "biz_comms",
          "advanced"
      ],
      [
          "expansion revenue",
          "扩展收入",
          "biz_comms",
          "advanced"
      ],
      [
          "whitespace analysis",
          "空白机会分析",
          "biz_comms",
          "advanced"
      ],
      [
          "account penetration strategy",
          "客户渗透策略",
          "biz_comms",
          "advanced"
      ],
      [
          "executive sponsorship program",
          "高管赞助计划",
          "biz_comms",
          "advanced"
      ],
      [
          "customer advisory board",
          "客户顾问委员会",
          "biz_comms",
          "advanced"
      ],
      [
          "CAB",
          "客户顾问委员会",
          "biz_comms",
          "advanced"
      ],
      [
          "voice-of-customer program",
          "客户之声项目",
          "biz_comms",
          "advanced"
      ],
      [
          "customer success manager",
          "客户成功经理",
          "biz_comms",
          "advanced"
      ],
      [
          "CSM",
          "客户成功经理",
          "biz_comms",
          "advanced"
      ],
      [
          "customer health score",
          "客户健康度评分",
          "biz_comms",
          "advanced"
      ],
      [
          "at-risk account",
          "风险客户",
          "biz_comms",
          "advanced"
      ],
      [
          "save plan",
          "挽留计划",
          "biz_comms",
          "advanced"
      ],
      [
          "renewal strategy",
          "续约策略",
          "biz_comms",
          "advanced"
      ],
      [
          "multi-threaded relationship",
          "多线关系",
          "biz_comms",
          "advanced"
      ],
      [
          "executive alignment meeting",
          "高管对齐会议",
          "biz_comms",
          "advanced"
      ],
      [
          "QBR presentation",
          "QBR 汇报",
          "biz_comms",
          "advanced"
      ],
      [
          "business review deck",
          "业务回顾材料",
          "biz_comms",
          "advanced"
      ],
      [
          "strategic account plan",
          "战略客户计划",
          "biz_comms",
          "advanced"
      ],
      [
          "joint business plan",
          "联合商业计划",
          "biz_comms",
          "advanced"
      ],
      [
          "JBP",
          "联合商业计划",
          "biz_comms",
          "advanced"
      ],
      [
          "co-innovation roadmap",
          "联合创新路线图",
          "biz_comms",
          "advanced"
      ],
      [
          "technology roadmap alignment",
          "技术路线图对齐",
          "biz_comms",
          "advanced"
      ],
      [
          "R&D collaboration framework",
          "研发合作框架",
          "biz_comms",
          "advanced"
      ],
      [
          "intellectual property sharing",
          "知识产权共享",
          "biz_comms",
          "advanced"
      ],
      [
          "licensing revenue model",
          "许可收入模式",
          "biz_comms",
          "advanced"
      ],
      [
          "OEM partnership model",
          "OEM 合作模式",
          "biz_comms",
          "advanced"
      ],
      [
          "strategic supplier status",
          "战略供应商地位",
          "biz_comms",
          "advanced"
      ],
      [
          "preferred vendor program",
          "优选供应商计划",
          "biz_comms",
          "advanced"
      ],
      [
          "vendor scorecard program",
          "供应商评分计划",
          "biz_comms",
          "advanced"
      ],
      [
          "supplier performance review",
          "供应商绩效回顾",
          "biz_comms",
          "advanced"
      ],
      [
          "SLA penalty mechanism",
          "SLA 罚则机制",
          "biz_comms",
          "advanced"
      ],
      [
          "gain-sharing arrangement",
          "收益分享安排",
          "biz_comms",
          "advanced"
      ],
      [
          "risk-reward sharing",
          "风险收益共担",
          "biz_comms",
          "advanced"
      ],
      [
          "alliance governance model",
          "联盟治理模式",
          "biz_comms",
          "advanced"
      ],
      [
          "steering committee",
          "指导委员会",
          "biz_comms",
          "advanced"
      ],
      [
          "program management office",
          "项目管理办公室",
          "biz_comms",
          "advanced"
      ],
      [
          "PMO",
          "项目管理办公室",
          "biz_comms",
          "advanced"
      ],
      [
          "stage-gate process",
          "阶段门流程",
          "biz_comms",
          "advanced"
      ],
      [
          "gated review",
          "门控评审",
          "biz_comms",
          "advanced"
      ],
      [
          "go-live readiness review",
          "上线就绪评审",
          "biz_comms",
          "advanced"
      ],
      [
          "benefits realization",
          "收益实现",
          "biz_comms",
          "advanced"
      ],
      [
          "change management plan",
          "变革管理计划",
          "biz_comms",
          "advanced"
      ],
      [
          "stakeholder engagement plan",
          "利益相关方参与计划",
          "biz_comms",
          "advanced"
      ],
      [
          "communication cascade",
          "信息逐级传达",
          "biz_comms",
          "advanced"
      ],
      [
          "town hall meeting",
          "全员大会",
          "biz_comms",
          "advanced"
      ],
      [
          "all-hands meeting",
          "全员会议",
          "biz_comms",
          "advanced"
      ],
      [
          "post-mortem review",
          "事后复盘",
          "biz_comms",
          "advanced"
      ],
      [
          "retrospective session",
          "回顾会议",
          "biz_comms",
          "advanced"
      ],
      [
          "continuous learning culture",
          "持续学习文化",
          "biz_comms",
          "advanced"
      ],
      [
          "knowledge management system",
          "知识管理系统",
          "biz_comms",
          "advanced"
      ],
      [
          "best practice sharing",
          "最佳实践分享",
          "biz_comms",
          "advanced"
      ],
      [
          "center of excellence",
          "卓越中心",
          "biz_comms",
          "advanced"
      ],
      [
          "CoE",
          "卓越中心",
          "biz_comms",
          "advanced"
      ],
      [
          "digital sales tools",
          "数字化销售工具",
          "biz_comms",
          "advanced"
      ],
      [
          "CRM adoption",
          "CRM 采用",
          "biz_comms",
          "advanced"
      ],
      [
          "Salesforce pipeline",
          "Salesforce 管线",
          "biz_comms",
          "advanced"
      ],
      [
          "CPQ system",
          "配置报价系统",
          "biz_comms",
          "advanced"
      ],
      [
          "configure price quote",
          "配置定价报价",
          "biz_comms",
          "advanced"
      ],
      [
          "product configurator",
          "产品配置器",
          "biz_comms",
          "advanced"
      ],
      [
          "rules-based pricing",
          "规则定价",
          "biz_comms",
          "advanced"
      ],
      [
          "dynamic pricing engine",
          "动态定价引擎",
          "biz_comms",
          "advanced"
      ],
      [
          "deal desk review",
          "交易台审核",
          "biz_comms",
          "advanced"
      ],
      [
          "approval matrix",
          "审批矩阵",
          "biz_comms",
          "advanced"
      ],
      [
          "delegation of authority",
          "授权委托",
          "biz_comms",
          "advanced"
      ],
      [
          "DoA",
          "授权委托",
          "biz_comms",
          "advanced"
      ],
      [
          "margin guardrail",
          "利润护栏",
          "biz_comms",
          "advanced"
      ],
      [
          "floor price policy",
          "底价政策",
          "biz_comms",
          "advanced"
      ],
      [
          "pricing governance",
          "定价治理",
          "biz_comms",
          "advanced"
      ],
      [
          "global pricing harmonization",
          "全球定价协调",
          "biz_comms",
          "advanced"
      ],
      [
          "transfer pricing policy",
          "转让定价政策",
          "biz_comms",
          "advanced"
      ],
      [
          "intercompany billing",
          "公司间结算",
          "biz_comms",
          "advanced"
      ],
      [
          "hub-and-spoke supply model",
          "中心辐射供应模式",
          "power_project",
          "advanced"
      ],
      [
          "regional staging hub",
          "区域 staging 枢纽",
          "power_project",
          "advanced"
      ],
      [
          "bonded staging area",
          "保税 staging 区",
          "power_project",
          "advanced"
      ],
      [
          "project finance structure",
          "项目融资结构",
          "power_project",
          "advanced"
      ],
      [
          "limited recourse financing",
          "有限追索融资",
          "power_project",
          "advanced"
      ],
      [
          "non-recourse project finance",
          "无追索项目融资",
          "power_project",
          "advanced"
      ],
      [
          "sovereign guarantee",
          "主权担保",
          "power_project",
          "advanced"
      ],
      [
          "partial risk guarantee",
          "部分风险担保",
          "power_project",
          "advanced"
      ],
      [
          "PRG",
          "部分风险担保",
          "power_project",
          "advanced"
      ],
      [
          "multilateral development bank",
          "多边开发银行",
          "power_project",
          "advanced"
      ],
      [
          "MDB financing",
          "多边开发银行融资",
          "power_project",
          "advanced"
      ],
      [
          "World Bank procurement",
          "世界银行采购",
          "power_project",
          "advanced"
      ],
      [
          "ADB procurement guidelines",
          "亚行采购指南",
          "power_project",
          "advanced"
      ],
      [
          "AfDB procurement rules",
          "非开行采购规则",
          "power_project",
          "advanced"
      ],
      [
          "IsDB procurement",
          "伊斯兰开发银行采购",
          "power_project",
          "advanced"
      ],
      [
          "EIB financing",
          "欧洲投资银行融资",
          "power_project",
          "advanced"
      ],
      [
          "export credit supported deal",
          "出口信贷支持交易",
          "power_project",
          "advanced"
      ],
      [
          "Untied loan",
          "不绑贷",
          "power_project",
          "advanced"
      ],
      [
          "tied aid package",
          "绑援方案",
          "power_project",
          "advanced"
      ],
      [
          "mixed credit scheme",
          "混合信贷方案",
          "power_project",
          "advanced"
      ],
      [
          "concessional loan",
          "优惠贷款",
          "power_project",
          "advanced"
      ],
      [
          "commercial tranche",
          "商业贷款部分",
          "power_project",
          "advanced"
      ],
      [
          "grace period",
          "宽限期",
          "power_project",
          "advanced"
      ],
      [
          "repayment schedule",
          "还款计划",
          "power_project",
          "advanced"
      ],
      [
          "debt service coverage ratio",
          "偿债覆盖率",
          "power_project",
          "advanced"
      ],
      [
          "DSCR",
          "偿债覆盖率",
          "power_project",
          "advanced"
      ],
      [
          "project IRR",
          "项目内部收益率",
          "power_project",
          "advanced"
      ],
      [
          "equity IRR",
          "股权内部收益率",
          "power_project",
          "advanced"
      ],
      [
          "NPV analysis",
          "净现值分析",
          "power_project",
          "advanced"
      ],
      [
          "sensitivity analysis",
          "敏感性分析",
          "power_project",
          "advanced"
      ],
      [
          "Monte Carlo simulation",
          "蒙特卡洛模拟",
          "power_project",
          "advanced"
      ],
      [
          "risk-adjusted return",
          "风险调整后回报",
          "power_project",
          "advanced"
      ],
      [
          "hurdle rate",
          "门槛收益率",
          "power_project",
          "advanced"
      ],
      [
          "WACC",
          "加权平均资本成本",
          "power_project",
          "advanced"
      ],
      [
          "capital structure optimization",
          "资本结构优化",
          "power_project",
          "advanced"
      ],
      [
          "refinancing option",
          "再融资选项",
          "power_project",
          "advanced"
      ],
      [
          "asset securitization",
          "资产证券化",
          "power_project",
          "advanced"
      ],
      [
          "infrastructure fund",
          "基础设施基金",
          "power_project",
          "advanced"
      ],
      [
          "green bond issuance",
          "绿色债券发行",
          "power_project",
          "advanced"
      ]
  ],
};

module.exports = { banks };
