import {
  BadgeCheck,
  Boxes,
  Camera,
  ClipboardList,
  Clock,
  FileText,
  Gift,
  Handshake,
  HeartHandshake,
  Leaf,
  MapPinned,
  MessageCircle,
  PackageCheck,
  Scale,
  ShieldCheck,
  ShoppingBasket,
  Store,
  Truck,
  Users,
  Utensils
} from "lucide-react";

export const brand = {
  name: "思雨的水果小纸条",
  title: "思雨帮你挑，少踩一点水果坑",
  subtitle:
    "从抖音一路看到这里的朋友，可以先看看这周有什么水果。想自己吃、给家里买、朋友一起团，或者小批量拿货，都可以先问问我。",
  douyinLine: "不是每一批水果都完美，但我会尽量把话讲清楚。",
  contacts: {
    wechat: "待填写",
    phone: "待填写",
    douyin: "待填写"
  }
};

export const navItems = [
  { href: "/#weekly", label: "这周水果" },
  { href: "/#how-to-buy", label: "怎么买" },
  { href: "/#group-buy", label: "朋友团购" },
  { href: "/#after-sales", label: "售后小提醒" },
  { href: "/#contact", label: "找思雨" }
];

export const seasonalFruits = [
  {
    name: "西瓜",
    origin: "海南、广西、江苏东台、宁夏中卫等",
    spec: "8-12斤装、礼盒装、产地筐装",
    taste: "脆甜多汁，适合夏季走量，重点看成熟度和空心情况。",
    salesPoint: "清爽解暑，适合家庭囤货和团购走量。",
    scenes: "自吃 / 团购 / 小批量",
    friendNote: "夏天买西瓜最怕开出来不甜。当天有合适批次的话，我会优先放出来。",
    fit: "家庭 / 聚会 / 朋友团",
    customers: "自吃、朋友团、小批量",
    afterSale: "切开空心、熟过头或运输压伤，需要保留外箱和果面照片。",
    theme: "from-emerald-100 via-lime-100 to-rose-100",
    accent: "bg-emerald-600",
    dot: "bg-rose-500"
  },
  {
    name: "荔枝",
    origin: "广东茂名、广西灵山、海南等",
    spec: "3斤装、5斤装、冷链泡沫箱",
    taste: "香甜爆汁，货期短，重点看新鲜度、枝叶状态和冷链时效。",
    salesPoint: "上市期短，适合尝鲜、送礼和社群预售。",
    scenes: "自吃 / 送礼 / 团购",
    friendNote: "荔枝别只看红不红，主要看新鲜度和口感。想吃甜一点的，可以先问当天批次。",
    fit: "尝鲜 / 家庭 / 朋友团",
    customers: "尝鲜、朋友团、小礼盒",
    afterSale: "荔枝易发黑，签收后建议尽快验货，异常按批次拍照反馈。",
    theme: "from-rose-100 via-red-50 to-lime-100",
    accent: "bg-rose-600",
    dot: "bg-lime-500"
  },
  {
    name: "水蜜桃",
    origin: "无锡阳山、山东蒙阴、河北深州等",
    spec: "12枚装、15枚装、5斤精品箱",
    taste: "香气足，软糯多汁，适合做品质团购和礼盒。",
    salesPoint: "香气足，适合送礼、家庭分享和品质团购。",
    scenes: "自吃 / 送礼 / 团购",
    friendNote: "好桃子不是只看大不大，香气和成熟度更重要。怕买硬桃、寡淡桃的可以先问。",
    fit: "自吃 / 送家人 / 小礼盒",
    customers: "自吃、送家人、朋友团",
    afterSale: "桃子怕压，收到后先看外箱和果面压伤，再区分自然软熟和运输损伤。",
    theme: "from-pink-100 via-orange-50 to-yellow-100",
    accent: "bg-pink-600",
    dot: "bg-orange-400"
  },
  {
    name: "葡萄",
    origin: "云南、陕西、河北、新疆等",
    spec: "阳光玫瑰2斤装、巨峰5斤装、散装筐货",
    taste: "清甜带香，重点看果粉、果梗、掉粒和大小均匀度。",
    salesPoint: "清甜好入口，适合门店陈列和家庭购买。",
    scenes: "自吃 / 团购 / 小批量",
    friendNote: "葡萄我会先看果梗、果粉和掉粒情况。想要脆甜一点还是香味重一点，可以先说。",
    fit: "自吃 / 给家里买 / 朋友团",
    customers: "自吃、朋友团、小店",
    afterSale: "轻微掉粒属于运输常见情况，大面积脱粒、霉变需及时拍照。",
    theme: "from-violet-100 via-emerald-50 to-yellow-50",
    accent: "bg-violet-600",
    dot: "bg-emerald-500"
  },
  {
    name: "芒果",
    origin: "海南、广西百色、云南元江等",
    spec: "大果箱、中果箱、礼盒装",
    taste: "果香浓，甜度高，适合家庭装和团购预售。",
    salesPoint: "果香明显，适合家庭装、切果和礼盒搭配。",
    scenes: "自吃 / 送礼 / 餐饮",
    friendNote: "芒果有后熟过程，不是越软越好。怕太生或太熟，可以先问我怎么放。",
    fit: "自吃 / 送朋友 / 小批量",
    customers: "自吃、送朋友、茶饮小店",
    afterSale: "芒果有后熟过程，黑斑、压伤、熟烂要分开判断并拍照。",
    theme: "from-amber-100 via-yellow-50 to-green-100",
    accent: "bg-amber-500",
    dot: "bg-green-500"
  },
  {
    name: "哈密瓜",
    origin: "新疆、甘肃民勤、海南等",
    spec: "单果3-6斤、整箱装、礼盒装",
    taste: "脆甜清香，适合家庭囤货和门店陈列。",
    salesPoint: "脆甜清香，适合自吃、门店走量和福利礼盒。",
    scenes: "自吃 / 小批量 / 送礼",
    friendNote: "哈密瓜看熟度很重要，太生不香，太熟又不耐放。想买回去慢慢吃可以先问。",
    fit: "家庭 / 聚会 / 小批量",
    customers: "自吃、朋友团、小批量",
    afterSale: "瓜类重点看碰伤、裂口和熟度，整箱异常按箱号记录。",
    theme: "from-orange-100 via-lime-50 to-emerald-100",
    accent: "bg-orange-500",
    dot: "bg-lime-500"
  }
];

export const knowledgeArticles = [
  {
    title: "西瓜怎么挑才甜？",
    slug: "watermelon",
    fruit: "西瓜",
    summary: "别只拍声音，先看瓜脐、纹路、瓜藤，再结合重量和成熟度判断。",
    points: ["瓜脐别太大", "纹路要清楚", "同大小里掂重量", "瓜藤状态只能作参考"],
    cta: "看西瓜挑选要点"
  },
  {
    title: "荔枝别只看红不红",
    slug: "lychee",
    fruit: "荔枝",
    summary: "红不代表一定新鲜，果壳弹性、枝叶状态、果柄颜色更能说明问题。",
    points: ["看果壳弹性", "看果柄发黑程度", "看枝叶水分", "别迷信越红越好"],
    cta: "看荔枝避坑"
  },
  {
    title: "水蜜桃怎么挑不踩雷？",
    slug: "honey-peach",
    fruit: "水蜜桃",
    summary: "桃子好不好，不只看颜色，香气、绒毛、硬度和成熟节奏都要看。",
    points: ["闻香气", "看绒毛完整", "轻按肩部", "区分脆桃和软桃"],
    cta: "看桃子挑法"
  },
  {
    title: "买葡萄看哪几个地方？",
    slug: "grape",
    fruit: "葡萄",
    summary: "果粉、果梗、掉粒情况和大小均匀度，能看出一批葡萄的新鲜度。",
    points: ["果粉自然不乱擦", "果梗别干枯", "少量掉粒正常", "尝一颗看酸甜"],
    cta: "看葡萄挑选"
  },
  {
    title: "芒果怎么判断熟没熟？",
    slug: "mango",
    fruit: "芒果",
    summary: "芒果有后熟过程，别一看到青就说没熟，也别一软就以为正好吃。",
    points: ["闻果香", "看果肩", "轻按回弹", "黑点和压伤要分清"],
    cta: "看芒果熟度"
  }
];

export const wholesaleClients = [
  {
    name: "水果店老板",
    icon: Store,
    need: "要稳定规格、好陈列、损耗别太高的货。",
    service: "帮你先看产地、规格、包装和售后口径，减少反复试货。"
  },
  {
    name: "社区团长",
    icon: Users,
    need: "要适合预售、好讲卖点、客户反馈稳定的水果。",
    service: "提供当季卖点、到货提醒和售后拍照标准。"
  },
  {
    name: "朋友团主",
    icon: MessageCircle,
    need: "要价格有空间，品质不能飘得太厉害。",
    service: "按预算和客群推荐箱规，避免一味追低价。"
  },
  {
    name: "小店老板",
    icon: ShoppingBasket,
    need: "要批次稳定、包装清楚、到货时间可控。",
    service: "优先整理规格、产地、装箱和批次记录。"
  },
  {
    name: "茶饮小店",
    icon: Utensils,
    need: "要出汁率、甜酸度和供货节奏稳定。",
    service: "按用途匹配果型，比如榨汁、切杯、甜品配料。"
  },
  {
    name: "送家人朋友",
    icon: Gift,
    need: "要包装体面、口感稳、送出去少出售后。",
    service: "优先看礼盒规格、果面、成熟度和运输保护。"
  }
];

export const reliabilityChecks = [
  {
    title: "看产地和货期",
    icon: MapPinned,
    detail: "同一种水果，不同产区、不同批次口感差很多。先看现在是不是这批货的好时间。"
  },
  {
    title: "看规格是否实在",
    icon: Scale,
    detail: "几斤装、几个果、果径多大、是否混装，都要说清楚，别只看一张漂亮图。"
  },
  {
    title: "看成熟度",
    icon: Clock,
    detail: "有的水果适合到手即吃，有的需要后熟。拿货前先确认客户能不能接受。"
  },
  {
    title: "看包装抗不抗压",
    icon: PackageCheck,
    detail: "泡沫箱、冰袋、纸箱、隔层和托盘，决定了运输路上能不能少出问题。"
  },
  {
    title: "看售后口径",
    icon: ShieldCheck,
    detail: "坏果怎么拍、多久反馈、按个赔还是按箱处理，先讲清楚比事后扯皮好。"
  }
];

export const afterSalesRules = [
  {
    title: "反馈时间",
    detail: "普通水果建议签收后24小时内反馈，荔枝、杨梅、草莓这类损耗快的水果建议12小时内反馈。"
  },
  {
    title: "照片要求",
    detail: "需要拍外箱、面单、整箱状态、坏果近照。照片越完整，越方便判断是运输、成熟度还是批次问题。"
  },
  {
    title: "个别坏果",
    detail: "少量坏果按实际数量、重量或双方约定比例处理，具体以当批货源售后口径为准。"
  },
  {
    title: "整箱异常",
    detail: "整箱发霉、严重压伤、规格明显不符，需要保留原包装并第一时间反馈，不建议先分发再统计。"
  },
  {
    title: "不支持情况",
    detail: "签收时间过久、保存不当、已二次转运、照片缺失、个人口感偏好差异，一般不作为售后依据。"
  },
  {
    title: "小批量记录",
    detail: "量大一点建议按批次记录箱数、箱号、到货时间和异常数量，后续沟通更清楚。"
  }
];

export const cooperationSteps = [
  {
    title: "说清需求",
    detail: "你告诉我们客户类型、预算、发货城市、预计数量和想要的水果。"
  },
  {
    title: "匹配货源",
    detail: "按当季产地、箱规、成熟度和售后口径筛选适合的批次。"
  },
  {
    title: "确认细节",
    detail: "确认价格、规格、装箱、发货时间、运输方式和售后标准。"
  },
  {
    title: "到货反馈",
    detail: "签收后按要求验货，正常批次沉淀下来，异常批次及时处理。"
  }
];

export const suitableFruitTypes = [
  "当季应季水果",
  "团购预售款",
  "水果店走量款",
  "礼盒福利款",
  "餐饮茶饮用果",
  "产地整箱咨询"
];

export const trustNotes = [
  {
    title: "从挑选科普开始",
    icon: Camera,
    detail: "我们先把西瓜、荔枝、水蜜桃这些怎么挑讲清楚，不靠一句“包甜”糊弄人。"
  },
  {
    title: "从一批货讲起",
    icon: Boxes,
    detail: "不同产地、不同箱规、不同成熟度，适合的客户不一样，拿货前先把话说细。"
  },
  {
    title: "从售后规则落地",
    icon: ClipboardList,
    detail: "水果是鲜活品，损耗不可避免。我们更看重异常怎么判断、怎么留证、怎么处理。"
  }
];

export const footerBadges = [
  { label: "这周水果", icon: Leaf },
  { label: "自吃推荐", icon: FileText },
  { label: "朋友团购", icon: Handshake },
  { label: "小批量拿货", icon: BadgeCheck },
  { label: "送家人朋友", icon: Truck },
  { label: "售后先说清", icon: HeartHandshake }
];
