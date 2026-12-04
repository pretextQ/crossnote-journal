/* ============================================================
   岗位实训场景与样例数据
   ============================================================ */
var ERP_NAME = '广告工作台';
var TOOL_NAME = '市场观察';

var P = {
  brand: 'VOLTPEAK',
  shop: 'US-VOLTPEAK 旗舰店',
  title: '65W USB-C Car Charger, 3-Port Fast Charging Adapter with PD & QC 3.0 for iPhone 16/15, Samsung S24, iPad, Laptop',
  asin: 'B0CQ7X2K9M',
  price: 19.99,
  listPrice: 25.99,
  rating: 4.3,
  ratings: 1286,
  bsr: 1204,
  bsrCat: 'Cell Phones & Accessories',
  bsrSub: 'Car Chargers',
  seller: 'VOLTPEAK Official',
  hijacker: 'CheapDeal Store',
  onSale: 'Aug 12, 2024',
  bought: '5K+ bought in past month'
};

var REVIEW_DIST = [
  { star: 5, pct: 68 }, { star: 4, pct: 17 }, { star: 3, pct: 6 },
  { star: 2, pct: 3 },  { star: 1, pct: 6 }
];

var BULLETS = [
  '\u26A1 65W Total Output \u2014 Charge a laptop and two phones at the same time without slowing down.',
  '\uD83D\uDD0C 3 Ports, 3 Protocols \u2014 USB-C PD 45W + USB-C 20W + USB-A QC 3.0, auto-detects your device.',
  '\uD83D\uDE97 Flush & Compact \u2014 Fits flush in the socket, no wobble, no blocking the gear shift.',
  '\u2744\uFE0F Smart Chip Protection \u2014 Over-current, over-voltage and over-heat protection built in.',
  '\u2705 18-Month Warranty \u2014 Worry-free replacement, ships from US warehouse in 2 days.'
];

var REVIEWS = [
  {
    star: 1, title: 'Died after two weeks',
    body: 'Bought this in August, worked great for exactly two weeks and then both ports just stopped. Tried three different cables and two cars. Nothing. Complete waste of money.',
    author: 'Mike R.', date: '2 days ago', verified: true, issue: true
  },
  {
    star: 5, title: 'Actually charges my laptop in the car',
    body: 'Charged my MacBook Air from 20% to 70% on a 40 minute drive. The 45W port is no joke. Build quality feels solid, fits tight in the socket.',
    author: 'Sarah K.', date: '1 week ago', verified: true
  },
  {
    star: 4, title: 'Gets warm but works fine',
    body: 'Does what it says. It does get noticeably warm when charging two devices at once, but nothing alarming. Would buy again.',
    author: 'Daniel T.', date: '2 weeks ago', verified: true
  }
];

/* ---------------- 术语表 ---------------- */
var TERMS = {
  ACOS: { name: 'ACOS', en: 'Advertising Cost of Sales', short: '广告花费 ÷ 广告销售额',
    detail: '花 10 块广告费换来 100 块广告销售额，ACOS 就是 10%。它是运营天天盯的“广告效率”指标。没有统一的健康百分比。先用同口径的广告前贡献率测算保本 ACOS，再结合新品探索或盈利目标设定预算；不要只看 ACOS 判断整款商品的盈亏。' },
  CPC: { name: 'CPC', en: 'Cost Per Click 单次点击成本', short: '平均每次点击花多少钱',
    detail: 'CPC = 广告花费 ÷ 点击量。它由你的出价和竞争激烈程度共同决定。旺季同行抢流量，CPC 会明显上涨。' },
  CTR: { name: 'CTR', en: 'Click Through Rate 点击率', short: '点击 ÷ 曝光',
    detail: '曝光是“有人看到了你的商品”，CTR 是“有多少人点进来了”。CTR 低，通常说明主图不行、价格没优势、或者标题不吸引人——问题出在“门外”，不在“门内”。' },
  CVR: { name: 'CVR', en: 'Conversion Rate 转化率', short: '订单 ÷ 点击',
    detail: 'CVR 是“点进来的人里有多少下单”。CVR 低说明详情页留不住人：评论太差、图片没讲清楚、或者价格比竞品高。记住这条分界线——CTR 管“进来”，CVR 管“留下”。' },
  ROAS: { name: 'ROAS', en: 'Return On Ad Spend', short: '广告销售额 ÷ 广告花费',
    detail: 'ROAS 是 ACOS 的倒数视角。ROAS 2.5 就等于 ACOS 40%。有些团队习惯看 ROAS，意思是一样的。' },
  BSR: { name: 'BSR', en: 'Best Sellers Rank 类目排名', short: '商品在类目里的销售排名',
    detail: '数字越小卖得越好。它按销量算，不按销售额算，所以低价品也能冲高排名。BSR 每天都在动，掉得快通常意味着竞品在做活动，或者你断货了。' },
  BuyBox: { name: '黄金购物车', en: 'Buy Box', short: '详情页右侧那个“加入购物车”的位置',
    detail: '同一款商品可能有好几个卖家在卖（跟卖），但页面只有一个购物车位置，获得推荐报价通常更容易成交。失去推荐报价会降低曝光和转化，买家仍可能通过其他购买选项找到你的报价。常见原因：别人价格更低、发货更快、或者你被恶意跟卖。' },
  SP: { name: '商品推广', en: 'Sponsored Products (SP)', short: '按点击付费的关键词广告',
    detail: '最基础也最主要的广告类型。你为一个关键词出价，买家搜这个词看到你的广告、点进来，你才付钱。' },
  SB: { name: '品牌推广', en: 'Sponsored Brands (SB)', short: '搜索结果顶部的品牌横幅',
    detail: '需要完成品牌备案才能投。曝光大、点击单价高，但转化往往不如 SP——因为它更像“广告位”而不是“搜索结果”。' },
  SD: { name: '展示型推广', en: 'Sponsored Display (SD)', short: '投到站内商品页和站外网站',
    detail: '可以定向竞品的详情页，把看过竞品的人再捞回来。适合做再营销。' },
  BID: { name: '广告位竞价调整', en: 'Placement Bid Adjustment（俗称 BID+）', short: '针对特定广告位加价',
    detail: '在基础竞价上加一个百分比，专门用来抢某个位置。可以对表现较好的广告位设置调整，但先核对样本、竞价策略和广告前贡献，不预设哪个位置一定最好。加多少要看利润率，加到没有利润就失去意义了。' },
  LD: { name: '秒杀', en: 'Lightning Deal (LD)', short: '限时几小时的闪购活动',
    detail: '一种限时促销。应核对站点后台的商品资格、库存、参考价、费用与可选档期；效果取决于商品和实际流量，不保证报名或盈利。' },
  BD: { name: '7 天促销', en: 'Best Deal (BD)', short: '持续 7 天的促销活动',
    detail: '比秒杀时间长、爆发弱一些，但持续拉排名更稳。同样有库存和价格门槛。' },
  Coupon: { name: '优惠券', en: 'Coupon', short: '前台显示绿色优惠标',
    detail: '优惠券有商品资格、价格和费用要求，具体以对应站点后台为准。先核算优惠后贡献和费用，再评估是否值得测试；它不保证提高点击率，也不保证不影响后续参考价。' },
  Negative: { name: '否定词', en: 'Negative Keyword', short: '告诉系统“这个词别投了”',
    detail: '最有用的止损工具。一个词花了很多钱却不出单，就把它否定掉，预算才能流向真正出单的词。分精确否定（只否这一个词）和词组否定（含这组词的全否）。' },
  Match: { name: '匹配方式', en: 'Match Type', short: '广泛 / 词组 / 精准',
    detail: '广泛匹配：买家搜的词跟你有关就可能触发，流量大但不精准。词组匹配：必须包含你的词组。精准匹配：匹配该词及平台允许的近似变体。匹配范围不同，但转化率不会必然按广泛、词组、精准递增，要看实际搜索词和承接情况。' },
  Variation: { name: '变体', en: 'Variation', short: '同款不同颜色/尺寸的多个 ASIN',
    detail: '一个父 ASIN 下面挂多个子 ASIN，评论是否共享取决于类目、变体关系与平台规则。合并变体应帮助买家选择同一商品的规格，但不同产品强行合并属于违规，会被判滥用变体。' },
  Placement: { name: '广告位', en: 'Placement', short: '搜索结果顶部 / 商品页面 / 其余位置',
    detail: '同一个关键词，出现在“搜索结果顶部”和出现在“某个商品详情页底部”，效果天差地别。各位置的流量、点击成本和转化因商品与投放而异。应查看广告位报告，不能预设顶部一定最好、商品页面一定次之。' },
  Budget: { name: '日预算', en: 'Daily Budget', short: '按自然月平均的每日预算',
    detail: '日预算是按自然月平均的金额，单日可能超过设置值。预算不足只是检查信号：先核对归因是否完整、投放是否有效、库存和利润是否支持，再决定扩量或止损。' },

  /* ---------- Day 2 新增 ---------- */
  PriceBand: { name: '价格带', en: 'Price Band', short: '同类产品集中在哪几个价位',
    detail: '把 BS 榜单前 100 个竞品按售价分段，看每一段有多少卖家、平均月销多少、平均评论多少。选价格带就是选战场：高价位评论门槛高，低价位利润薄，中间那档通常最好进。' },
  Embed: { name: '埋词', en: 'Keyword Embedding', short: '把关键词自然写进标题和五点',
    detail: '买家搜什么词，你的链接里就得有什么词。但埋词不是堆砌——标题读起来要像人话，硬塞一堆词反而会被系统判为低质，转化也会掉。' },
  Banned: { name: '违禁词', en: 'Restricted Terms', short: '标题和五点里不能出现的词',
    detail: '“Best”“#1”“Cheapest”这类排名和绝对化用语，“Guarantee”“FDA”这类承诺和资质，都属于高风险词。轻则被下架，重则影响账号健康。新手最容易栽在这。' },
  HeadTerm: { name: '大词', en: 'Head Term', short: '搜索量最大、竞争最激烈的词',
    detail: '比如“car charger”。流量最大，但点一次贵、转化低，新链接直接打大词很容易烧穿预算。它的作用是“占位”，不是“出单”。' },
  LongTail: { name: '长尾词', en: 'Long-tail Term', short: '更长更具体的搜索词',
    detail: '比如“car charger for iphone 15”。搜索量小，但意图明确、竞争少、转化高。新链接的订单通常先来自长尾词。' },
  RivalTerm: { name: '竞品词', en: 'Competitor Term', short: '竞争对手的品牌词',
    detail: '投竞品词能抢它的流量，但转化率天然偏低、ACOS 偏高，而且有被投诉的风险。通常是“有预算时试探”，不是主战场。' },
  VarTheme: { name: '变体主题', en: 'Variation Theme', short: '父子变体靠什么区分',
    detail: '颜色、尺寸、款式，都是变体主题。同一个父体下的子体必须是“同一款产品的不同规格”——把不同的产品合并进来，就是滥用变体，会被强制拆分甚至处罚。' }
};

/* ---------------- 面试表达练习 ---------------- */
var INTERVIEW = {
  l1: [{ q: '你每天上班第一件事做什么？',
    a: '先巡检在售链接的前台页面——图片有没有裂、标题有没有被改、有没有新差评、购物车还在不在。记录异常发生的时间，优先处理影响购买的情况，并核对转化数据。' }],
  l2: [{ q: 'ACOS 是什么？多少算正常？',
    a: 'ACOS 是广告花费除以广告销售额，衡量广告效率。没有统一健康线；在本题单一商品口径下，先扣除广告以外的成本，用广告前贡献率算保本线，再结合投放目标和总商品贡献判断。' }],
  l3: [{ q: '广告效果不好你怎么调？',
    a: '先看是哪个环节漏的：CPC 高就调出价，CTR 低就换主图或调价格，CVR 低就修详情页和评论。还要看预算有没有在下午就烧光，先核对广告前贡献、归因完整性和库存，再决定是否小幅加预算；花得快本身不能证明值得扩量。' }],
  l4: [{ q: '竞品降价你怎么应对？',
    a: '先判断意图——清库存、新品冲量还是长期价格战。不急着跟价，先核对降价后的贡献、库存与活动参考价要求。优惠券也可能计入参考价且有费用，确认规则和利润后再做小幅测试。' }],
  l5: [{ q: '活动报不上是什么原因？',
    a: '先读后台给出的资格与费用提示，核对库存、评分、参考价和活动名额。优惠券也需要资格审核；算清优惠后贡献后，再决定测试促销还是等待补货。' }],
  l6: [{ q: '一个关键词花了很多钱不出单，你怎么办？',
    a: '先核对归因窗口和搜索意图。明显无关的搜索词可考虑否定；相关词先看样本量、竞价和详情页承接，小幅测试后再决定是否停投。' }],

  d2r: [{ q: '给你一个新品类，你怎么做市场调研？',
    a: '先拉类目 BS 榜单前 100 个竞品，按价格带分段统计竞品数、平均月销和平均评论数，找到“销量够、评论门槛又跨得过去”的那一档。再看差评，找可以差异化的痛点。' }],
  d2p: [{ q: '新品怎么定价？',
    a: '先算清成本结构——采购、头程、FBA、佣金、广告费，得出每个价位的单件利润；再看价格弹性，价格往上销量会掉。定价不是“越低越好卖”，是让总利润最大。' }],
  d2c: [{ q: '竞品突然冲上去了，你怎么看？',
    a: '看曲线：如果是几天内排名快速改善，可以把促销、供货恢复和广告变化列为假设；评论增加不能直接证明同期销量。再看它活动结束后的排名有没有守住，守得住后仍需核对活动、广告和库存数据，不能只看曲线证明原因。' }],
  d2w: [{ q: '广告词表怎么搭？',
    a: '按意图分层：大词占位、精准词打转化、长尾词出单、竞品词抢流量，再把明显不相关的词放进否定。一个广告活动只放一类词，不然预算会被大词吃光。' }],
  d2l: [{ q: '写 Listing 要注意什么？',
    a: '三件事：核心关键词要覆盖、标题读起来要像人话、绝对不能碰违禁词。品牌名要放开头，卖点前置，长度控制在亚马逊允许的范围内。' }],
  d2v: [{ q: '什么是滥用变体？',
    a: '把不属于同一款产品的不同规格强行合并到一个父体下面，比如把支架和数据线合成一个变体。这样做能骗到评论共享，但属于违规，会被强制拆分甚至影响账号。' }]
};

/* 术语 → 出现在哪一关、哪个元素。知识手册里点一下就跳过去高亮。
   screen 为 null 表示这个知识点在 Day 2 才出现。 */
var TERM_TARGET = {
  ACOS:      { screen: 'l2', sel: '[data-term="ACOS"]' },
  CPC:       { screen: 'l2', sel: '[data-term="CPC"]' },
  CTR:       { screen: 'l2', sel: '[data-term="CTR"]' },
  CVR:       { screen: 'l2', sel: '[data-term="CVR"]' },
  ROAS:      { screen: 'l2', sel: '[data-term="ROAS"]' },
  Budget:    { screen: 'l2', sel: '[data-term="Budget"]' },
  SP:        { screen: 'l2', sel: '[data-term="SP"]' },
  SB:        { screen: 'l2', sel: '[data-term="SB"]' },
  SD:        { screen: null },
  BSR:       { screen: 'l1', sel: '[data-term="BSR"]' },
  BuyBox:    { screen: 'l1', sel: '[data-term="BuyBox"]' },
  Placement: { screen: 'l3', sel: '[data-term="Placement"]' },
  BID:       { screen: 'l3', sel: '[data-term="BID"]' },
  LD:        { screen: 'l5', sel: '[data-term="LD"]' },
  BD:        { screen: 'l5', sel: '[data-term="BD"]' },
  Coupon:    { screen: 'l5', sel: '[data-term="Coupon"]' },
  Negative:  { screen: 'l6', sel: '[data-term="Negative"]' },
  Match:     { screen: 'l6', sel: '[data-term="Match"]' },
  Variation: { screen: 'd2v', sel: '[data-term="Variation"]' },

  PriceBand: { screen: 'd2r', sel: '[data-term="PriceBand"]' },
  Embed:     { screen: 'd2l', sel: '[data-term="Embed"]' },
  Banned:    { screen: 'd2l', sel: '[data-term="Banned"]' },
  HeadTerm:  { screen: 'd2w', sel: '[data-term="HeadTerm"]' },
  LongTail:  { screen: 'd2w', sel: '[data-term="LongTail"]' },
  RivalTerm: { screen: 'd2w', sel: '[data-term="RivalTerm"]' },
  VarTheme:  { screen: 'd2v', sel: '[data-term="VarTheme"]' }
};

;
/* ---------- 车充 SVG 插画 ---------- */
function carCharger(opt) {
  opt = opt || {};
  var body = opt.body || '#2b2f36';
  var dark = opt.dark || '#111418';
  var accent = opt.accent || '#8b95a3';
  var label = opt.label || '65W';
  var w = opt.w || 240;
  var id = body.replace('#', '');
  return '' +
  '<svg width="' + w + '" height="' + w + '" viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg">' +
    '<defs>' +
      '<linearGradient id="g' + id + '" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="' + body + '" stop-opacity="0.95"/>' +
        '<stop offset="55%" stop-color="' + body + '"/>' +
        '<stop offset="100%" stop-color="' + dark + '"/>' +
      '</linearGradient>' +
      '<linearGradient id="metal" x1="0" y1="0" x2="1" y2="0">' +
        '<stop offset="0%" stop-color="#6b7280"/><stop offset="18%" stop-color="#e5e7eb"/>' +
        '<stop offset="45%" stop-color="#9aa3af"/><stop offset="70%" stop-color="#f3f4f6"/>' +
        '<stop offset="100%" stop-color="#6b7280"/>' +
      '</linearGradient>' +
    '</defs>' +
    '<ellipse cx="120" cy="212" rx="62" ry="10" fill="#000" opacity="0.10"/>' +
    '<rect x="86" y="176" width="68" height="30" rx="4" fill="url(#metal)"/>' +
    '<rect x="72" y="40" width="96" height="140" rx="22" fill="url(#g' + id + ')"/>' +
    '<rect x="72" y="40" width="96" height="140" rx="22" fill="none" stroke="#000" stroke-opacity="0.25"/>' +
    '<rect x="80" y="48" width="26" height="124" rx="13" fill="#fff" opacity="0.07"/>' +
    '<rect x="72" y="152" width="96" height="9" fill="url(#metal)" opacity="0.9"/>' +
    '<rect x="82" y="66" width="76" height="72" rx="12" fill="#0f1216" opacity="0.55"/>' +
    '<rect x="92" y="80" width="24" height="11" rx="5.5" fill="#05070a" stroke="' + accent + '" stroke-opacity="0.55"/>' +
    '<rect x="124" y="80" width="24" height="11" rx="5.5" fill="#05070a" stroke="' + accent + '" stroke-opacity="0.55"/>' +
    '<rect x="92" y="104" width="56" height="15" rx="3" fill="#05070a" stroke="' + accent + '" stroke-opacity="0.5"/>' +
    '<rect x="98" y="110" width="44" height="3" rx="1.5" fill="' + accent + '" opacity="0.35"/>' +
    '<circle cx="120" cy="128" r="2.6" fill="#4ade80"/>' +
    '<circle cx="120" cy="128" r="5" fill="#4ade80" opacity="0.18"/>' +
    '<text x="120" y="60" text-anchor="middle" font-size="15" font-weight="700" fill="' + accent + '" opacity="0.85" letter-spacing="1">' + label + '</text>' +
  '</svg>';
}

/* ---------- 变体：颜色 / 规格 ---------- */
var VAR_COLORS = {
  black: { name: 'Black',     body: '#20242b', dark: '#0d1013', accent: '#8b95a3', sw: '#20242b' },
  white: { name: 'White',     body: '#e9eaee', dark: '#b9bcc4', accent: '#6f7783', sw: '#e9eaee' },
  navy:  { name: 'Navy Blue', body: '#2f5d8a', dark: '#1b3a57', accent: '#c9d7e6', sw: '#2f5d8a' },
  red:   { name: 'Red',       body: '#c0392b', dark: '#7d241b', accent: '#f2c6c0', sw: '#c0392b' }
};

var VAR_PATTERNS = {
  p1: { name: '1-Pack', label: '65W', price: 19.99, listPrice: 25.99, off: '-23%' },
  p2: { name: '2-Pack', label: '65W', price: 34.99, listPrice: 45.99, off: '-24%' }
};

/* 按当前变体画商品图；2-Pack 画两个 */
function chargerArt(colorId, patternId, w) {
  var c = VAR_COLORS[colorId] || VAR_COLORS.black;
  var p = VAR_PATTERNS[patternId] || VAR_PATTERNS.p1;
  function one(ww) {
    return carCharger({ w: ww, body: c.body, dark: c.dark, accent: c.accent, label: p.label });
  }
  if (patternId === 'p2') {
    var s = Math.round(w * 0.52);
    return '<div class="duo">' + one(s) + one(s) + '</div>';
  }
  return one(w);
}

/* ---------- 星级 ---------- */
function stars(v, size) {
  size = size || 15;
  var full = Math.floor(v);
  var half = (v - full) >= 0.4;
  var out = '';
  for (var i = 0; i < 5; i++) {
    var cls = i < full ? 'st on' : (i === full && half ? 'st half' : 'st');
    out += '<span class="' + cls + '">\u2605</span>';
  }
  return '<span class="stars" style="font-size:' + size + 'px">' + out + '</span>';
}

/* ---------- 裂图 ---------- */
function brokenImg(size) {
  size = size || 46;
  return '<div class="broken-img" style="width:' + size + 'px;height:' + size + 'px">' +
    '<svg viewBox="0 0 24 24" width="' + (size * 0.45) + '" height="' + (size * 0.45) + '" fill="none" stroke="#9ca3af" stroke-width="1.6">' +
      '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 15l4-4 3 3 3-4 5 5"/><circle cx="8.5" cy="9" r="1.4"/>' +
    '</svg></div>';
}

;
/* ---------------- 通用小组件 ---------------- */
function term(k) {
  var t = TERMS[k];
  return '<span class="t-term" data-k="' + k + '" data-term="' + k +
    '" tabindex="0" role="button" onfocus="APP.learn(this.dataset.k)" onclick="APP.learn(this.dataset.k)" onmouseenter="APP.learn(this.dataset.k)">' +
    t.name + '<span class="t-tip">' + t.short + '</span></span>';
}

function btn(label, onclick, cls) {
  return '<button class="btn ' + (cls || '') + '" onclick="' + onclick + '">' + label + '</button>';
}

function quote(html) {
  return '<div class="quote">' + html + '</div>';
}

function kpi(label, value, delta, good) {
  return '<div class="kpi">' +
    '<div class="kpi-l">' + label + '</div>' +
    '<div class="kpi-v">' + value + '</div>' +
    (delta ? '<div class="kpi-d ' + (good ? 'up' : 'down') + '">' + delta + '</div>' : '') +
    '</div>';
}

function bar(pct) {
  var tone = pct >= 95 ? 'red' : (pct >= 80 ? 'amber' : 'green');
  return '<span class="minibar"><i class="' + tone + '" style="width:' + Math.min(pct, 100) + '%"></i>' +
    '<em>' + Math.round(pct) + '%</em></span>';
}

function levelBar(time, task, right) {
  return '<div class="lv-bar">' +
    '<div class="lv-bar-l"><span class="lv-time">' + time + '</span>' +
    '<span class="lv-task">' + task + '</span></div>' +
    '<div class="lv-bar-r">' + (right || '') + '</div>' +
    '</div>';
}

function frow(ok, title, body) {
  return '<div class="frow ' + (ok ? 'ok' : 'no') + '">' +
    '<span class="fi">' + (ok ? '\u2713' : '\u2717') + '</span>' +
    '<b>' + title + '</b><p>' + body + '</p></div>';
}

/* 答错时补出正确答案（答对不重复显示自己的解析） */
function answerBox(opts, pickedId) {
  var picked = null;
  for (var i = 0; i < opts.length; i++) { if (opts[i].id === pickedId) picked = opts[i]; }
  if (!picked || picked.ok) return '';
  var right = opts.filter(function (o) { return o.ok; });
  if (!right.length) return '';
  var names = right.map(function (o) { return o.t; }).join(' ／ ');
  var why = right.map(function (o) { return o.fb; }).join(' ');
  return '<div class="ansbox"><div class="ansbox-h">' +
    '<span>\u2713</span>正确答案：' + names + '</div>' +
    '<p>' + why + '</p></div>';
}

/* ============================================================
   模拟广告工作台
   ============================================================ */
var ERP_NAV = [
  { k: '首页' }, { k: '商品' }, { k: '销售' }, { k: '订单' }, { k: '客服' },
  { k: '广告', sub: ['广告管理', '广告全景仪', '产品广告透视', '关键词库', '广告日志'] },
  { k: '采购' }, { k: '仓库' }, { k: '物流' }, { k: '数据' }, { k: '财务' }
];

function erpNav(activeSub) {
  return ERP_NAV.map(function (n) {
    if (!n.sub) return '<div class="erp-nav">' + n.k + '</div>';
    return '<div class="erp-nav on-parent">' + n.k + '</div>' +
      n.sub.map(function (s) {
        return '<div class="erp-sub' + (s === activeSub ? ' on' : '') + '">' + s + '</div>';
      }).join('');
  }).join('');
}

function erpTop(sync, alert) {
  return '<div class="erp-top">' +
    '<div class="erp-logo">' + ERP_NAME + '</div>' +
    '<div class="erp-shop">店铺 \u25BE <b>' + P.shop + '</b></div>' +
    '<div class="erp-site">US \u25BE</div>' +
    '<div class="erp-date">\uD83D\uDCC5 2024-11-13 ~ 2024-11-19 \u25BE</div>' +
    '<div class="erp-cur">USD \u25BE</div>' +
    '<div class="erp-sync">数据更新于 ' + (sync || '08:57') + '</div>' +
    '<div class="erp-spacer"></div>' +
    (alert || '') +
    '<div class="erp-user">张运营 \u25BE</div>' +
    '</div>';
}

/* 广告模块的二级页面外壳（开 / 合 两段，方便各关卡塞内容） */
function erpOpen(cfg) {
  cfg = cfg || {};
  return '<div class="erp">' +
    erpTop(cfg.sync, cfg.alert) +
    '<div class="erp-main">' +
      '<div class="erp-side">' + erpNav(cfg.sub || '广告管理') + '</div>' +
      '<div class="erp-content">' +
        '<div class="erp-crumb">' +
        (cfg.crumb || ('广告 / <b>' + (cfg.sub || '广告管理') + '</b>')) +
      '</div>';
}

function erpClose() {
  return '</div></div>' +
    '<div class="erp-source">数据源：亚马逊广告活动报告 \u00B7 每 10\u201315 分钟同步一次</div>' +
    '</div>';
}

function erpShell(cfg) {
  return erpOpen(cfg) + (cfg.body || '') + erpClose();
}

;
/* ============================================================
   关卡 0-2：入职 / 09:00 巡检 / 09:40 广告后台
   ============================================================ */

/* ---------------- 入职 ---------------- */
function renderIntro() {
  return `
  <div class="intro">
    <div class="intro-card">
      <div class="intro-k">入职第一天 · 08:55</div>
      <h1>你好，新来的运营。</h1>
      <p class="intro-lead">
        深圳，一家做亚马逊的跨境电商公司。你手上这条链接卖的是车载充电器，
        品牌叫 <b>${P.brand}</b>，售价 <b>$${P.price}</b>，评分 <b>${P.rating}</b> 分。
      </p>
      <div class="intro-grid">
        <div class="intro-row"><span class="intro-l">岗位</span><span class="intro-v">亚马逊运营专员（助理级）</span></div>
        <div class="intro-row"><span class="intro-l">负责</span><span class="intro-v">1 条在售链接 · 多组模拟广告活动</span></div>
        <div class="intro-row"><span class="intro-l">作息</span><span class="intro-v">09:00 – 18:30，午休 12:00–13:30</span></div>
        <div class="intro-row"><span class="intro-l">方式</span><span class="intro-v">先独立判断，再看解析与对应课时。</span></div>
      </div>
      <p class="intro-note">
        接下来的一天，你会依次打开亚马逊前台、模拟广告工作台、竞品工具、活动提报页。
        界面为教学模拟，商品与数据均为虚构；用模拟任务理解岗位判断。<br>
        找到的每个问题、做出的每个判断，最后都会变成你面试时能说出口的话。
      </p>
      ${btn('09:00 · 开始上班', 'APP.go()', 'primary big')}
      <div class="intro-foot">
        提示：带 <span class="hot-demo">虚线框</span> 的地方是可以点的。右上角可以切换
        <b>教学模式 / 独立模式 / 复习模式</b>——独立模式关掉所有提示，复习模式可以直接跳到任意关卡，并解锁整本知识手册。
      </div>
    </div>
  </div>`;
}

/* ---------------- 09:00 链接巡检 ---------------- */
var L1_FB = {
  buybox: { ok: true, title: '黄金购物车丢了',
    body: '右侧没有「Add to Cart」，变成了 See All Buying Options —— 现在页面上卖这款货的是 CheapDeal Store，不是你。应先检查其他购买选项中自己的报价是否仍有效。这是今天最严重的问题，因为差评只影响“想买的人犹豫”，推荐报价丢失会显著增加购买阻力。' },
  image2: { ok: true, title: '第 2 张主图裂图',
    body: '缩略图 2 是一张空图（404）。主图直接决定点击率，6 张里少一张不只是少一张，还会让买家觉得这家店没人管。' },
  review: { ok: true, title: '1 星差评被顶在第一条',
    body: '整体 4.3 分看着还行，但最新一条 1 星「两周就坏」排在最前面。差评置顶会直接压转化率。而且这条吐槽的是产品本身（两个口都失效），不是物流破损——这类问题会反复出现。' },
  title: { ok: false, title: '标题没问题', body: '关键词覆盖是完整的：65W / USB-C / 3-Port / PD / iPhone / Samsung 都在。不用动。' },
  bullets: { ok: false, title: '五点没问题', body: '卖点覆盖了功率、接口、体积、保护、售后，结构完整。不用动。' },
  aplus: { ok: false, info: true, title: 'A+ 内容（品牌描述）',
    body: '这一整块就是 <b>A+</b> —— 详情页里的图文模块，可以放品牌故事、卖点拆解、对比表、参数表。它只有<b>完成品牌备案</b>的卖家才能用，位置固定在商品信息下面、评论区上面。作用是把“参数”讲成“场景”：同样的产品，有 A+ 的链接转化率通常更高。没做品牌备案的链接，这一块是空白的。' },
  bsr: { ok: false, title: 'BSR 正常', body: '#1,204 在 Cell Phones & Accessories 属于正常区间，没有掉得离谱。不用动。' }
};

var L1_OPTS = [
  { id: 'a', t: '先处理购物车 —— 查跟卖、抢回购物车', ok: true,
    fb: '对。购物车丢了，成交直接归零：买家连下单按钮都没有。差评影响的是“犹豫”，购物车影响的是“买不了”。优先级永远按“是否直接阻断成交”来排。' },
  { id: 'b', t: '先处理差评 —— 联系买家、准备申诉', ok: false,
    fb: '差评重要，但它是“慢性病”——影响的是转化率几个点。购物车是“急症”，今天不解决，今天的单全部归零。两者都要做，但顺序不能反。' },
  { id: 'c', t: '先补图 —— 换个主图重传', ok: false,
    fb: '补图是最不急的。主图裂了会掉点击率，但购物车丢了连“点进来买”的机会都没有。先救急症。' }
];

function renderL1() {
  var s = APP.l1;
  var hot = APP.mode === 'teach';
  var found = s.found;
  var vc = VAR_COLORS[s.color] || VAR_COLORS.black;
  var vp = VAR_PATTERNS[s.pattern] || VAR_PATTERNS.p1;
  var has = function (id) { return found.indexOf(id) >= 0; };

  var f = s.fb ? L1_FB[s.fb] : null;
  var fbModal = f ? `
    <div class="modal" onclick="APP.l1.closeFb()">
      <div class="modal-card narrow" onclick="event.stopPropagation()">
        <div class="fbc-top">
          <span class="fbc-badge ${f.ok ? 'ok' : (f.info ? 'info' : 'no')}">${f.ok ? '\u2713 发现问题' : (f.info ? '\u2139 知识点' : '\u2014 这里没问题')}</span>
          <span class="fbc-prog">已找到 ${found.length}/3</span>
        </div>
        <h3>${f.title}</h3>
        <p class="fbc-body">${f.body}</p>
        <div class="fbc-foot">
          <button class="btn primary" onclick="APP.l1.closeFb()">${found.length >= 3 ? '继续 →' : '继续巡检'}</button>
        </div>
      </div>
    </div>` : '';

  var dots = ['buybox', 'image2', 'review'].map(function (k) {
    return `<i class="dot ${has(k) ? 'on' : ''}"></i>`;
  }).join('');

  var dist = REVIEW_DIST.map(function (d) {
    return `<div class="az-dist-row"><span>${d.star} star</span>
      <span class="az-dist-bar"><i style="width:${d.pct}%"></i></span><span>${d.pct}%</span></div>`;
  }).join('');

  var revs = REVIEWS.map(function (r) {
    var clickable = r.issue ? 'clickable' : '';
    var hotc = (r.issue && hot) ? 'hot' : '';
    var flag = (r.issue && has('review')) ? 'flagged' : '';
    return `<div class="az-rev ${clickable} ${hotc} ${flag}" ${r.issue ? `onclick="APP.l1.hit('review')"` : ''}>
      <div class="az-rev-head">${stars(r.star, 13)}<b>${r.title}</b></div>
      <div class="az-rev-by">${r.author} · <span class="az-mut2">${r.date}</span>
        ${r.verified ? '<span class="az-verified">Verified Purchase</span>' : ''}</div>
      <p>${r.body}</p></div>`;
  }).join('');

  var modalHtml = '';
  if (s.phase === 'priority' && !APP.reviewing) {
    var opts = L1_OPTS.map(function (o) {
      var cls = s.picked === o.id ? (o.ok ? 'ok' : 'no') : '';
      return `<button class="opt ${cls}" ${s.picked ? 'disabled' : ''} onclick="APP.l1.pick('${o.id}')">
        <b>${o.t}</b>${s.picked === o.id ? `<p>${o.fb}</p>` : ''}</button>`;
    }).join('');

    modalHtml = `
      <div class="modal"><div class="modal-card">
        <div class="modal-k">巡检完成 · 3 个问题已记录</div>
        <h3>三个问题都得处理，但你只有一个下午。先动哪个？</h3>
        <div class="opts">${opts}</div>
        ${s.picked ? answerBox(L1_OPTS, s.picked) : ''}
        ${s.picked ? `<div class="modal-foot">
          ${quote('面试这么说：<b>「每天先巡检前台——图片、标题、差评、购物车。这几项任何一项出问题，当天转化就掉。」</b>')}
          ${btn('处理完毕，去上班 →', 'APP.go()', 'primary')}
        </div>` : ''}
      </div></div>`;
  }

  var apHtml = `
    <div class="az-aplus clickable ${hot ? 'hot' : ''}" onclick="APP.l1.hit('aplus')">
      <div class="ap-hero">
        <div class="ap-hero-copy">
          <div class="ap-brand">VOLTPEAK</div>
          <h3>Built for the road.</h3>
          <p>Sixty-five watts that actually fit in your socket.</p>
          <div class="ap-hero-meta">65W \u00B7 3 PORTS \u00B7 ZERO COMPROMISE</div>
        </div>
        <div class="ap-hero-art">${chargerArt(s.color, s.pattern, 300)}</div>
      </div>

      <div class="ap-feats">
        <div class="ap-feat"><span class="ap-ico">\u26A1</span><b>65W Total Output</b>
          <p>A laptop and two phones, at full speed, at the same time.</p></div>
        <div class="ap-feat"><span class="ap-ico">\uD83D\uDD0C</span><b>3 Ports, 3 Protocols</b>
          <p>USB-C PD, USB-C 20W and USB-A QC 3.0 auto-detect your device.</p></div>
        <div class="ap-feat"><span class="ap-ico">\uD83D\uDEE1\uFE0F</span><b>Smart Chip Protection</b>
          <p>Over-current, over-voltage and over-heat protection, built in.</p></div>
      </div>

      <div class="ap-split">
        <div class="ap-split-art">${chargerArt(s.color, 'p1', 230)}</div>
        <div class="ap-split-copy">
          <div class="ap-kick">DESIGNED TO DISAPPEAR</div>
          <h4>Sits flush. Doesn't block the gear shift.</h4>
          <p>Most car chargers stick out far enough to catch your knuckles. Ours clears the socket face by 4mm.</p>
          <ul>
            <li>Flush-fit aluminum ring</li>
            <li>No wobble at speed</li>
            <li>Works with 12V and 24V sockets</li>
          </ul>
        </div>
      </div>

      <div class="ap-compare">
        <h4>Compare with similar items</h4>
        <table>
          <thead><tr><th></th><th class="cur">This item</th><th>45W 2-Port</th><th>30W Mini</th></tr></thead>
          <tbody>
            <tr><th>Total output</th><td class="cur">65W</td><td>45W</td><td>30W</td></tr>
            <tr><th>USB-C PD output</th><td class="cur">45W</td><td>30W</td><td>30W</td></tr>
            <tr><th>Number of ports</th><td class="cur">3</td><td>2</td><td>1</td></tr>
            <tr><th>Charges a laptop</th><td class="cur">Yes</td><td>Yes</td><td>No</td></tr>
            <tr><th>Flush fit</th><td class="cur">Yes</td><td>No</td><td>Yes</td></tr>
            <tr><th>Price</th><td class="cur">$${vp.price}</td><td>$14.99</td><td>$9.99</td></tr>
          </tbody>
        </table>
      </div>

      <div class="ap-spec">
        <h4>Technical Details</h4>
        <table>
          <tr><th>Brand</th><td>VOLTPEAK</td></tr>
          <tr><th>Model Number</th><td>VP-CC65</td></tr>
          <tr><th>Total Output</th><td>65W (Max)</td></tr>
          <tr><th>Ports</th><td>2 \u00D7 USB-C, 1 \u00D7 USB-A</td></tr>
          <tr><th>Input</th><td>12V \u2013 24V DC</td></tr>
          <tr><th>Dimensions</th><td>1.2 \u00D7 1.2 \u00D7 2.1 in</td></tr>
          <tr><th>Weight</th><td>1.3 oz</td></tr>
          <tr><th>Warranty</th><td>18 Months</td></tr>
          <tr><th>ASIN</th><td>${P.asin}</td></tr>
        </table>
      </div>
    </div>`;

  var prodInfo = `
    <div class="az-prodinfo">
      <h2>Product information</h2>
      <table>
        <tr>
          <th>ASIN</th><td>${P.asin}</td>
          <th>Brand</th><td>${P.brand}</td>
        </tr>
        <tr>
          <th>Best Sellers Rank</th>
          <td colspan="3" class="pi-bsr clickable ${hot ? 'hot' : ''}" data-term="BSR"
              onclick="APP.l1.hit('bsr')">
            #${P.bsr.toLocaleString()} in ${P.bsrCat}
            <span class="az-mut2">（See Top 100 in ${P.bsrCat}）</span>
            <div class="az-mut2">#${Math.floor(P.bsr / 9)} in ${P.bsrSub}</div>
          </td>
        </tr>
        <tr>
          <th>Date First Available</th><td>${P.onSale}</td>
          <th>Manufacturer</th><td>${P.brand}</td>
        </tr>
        <tr>
          <th>Item model number</th><td>VP-CC65</td>
          <th>Country of Origin</th><td>China</td>
        </tr>
        <tr>
          <th>Item Weight</th><td>1.3 ounces</td>
          <th>Product Dimensions</th><td>1.2 \u00D7 1.2 \u00D7 2.1 inches</td>
        </tr>
      </table>
    </div>`;

  var reviewBar = (s.phase === 'priority' && APP.reviewing) ? `
    <div class="reviewbar">
      <span>巡检已完成 · ${found.length} 个问题已记录</span>
      <button class="btn sm" onclick="APP.reviewDecision()">重看决策</button>
      <button class="btn sm primary" onclick="APP.go()">下一关 →</button>
    </div>` : '';

  return `
  <div class="lv">
    ${levelBar('09:00',
      `巡检 <b>${P.brand}</b> 这条链接的前台页面 —— <b>找出 3 个问题</b>`,
      `<span class="dots">${dots}</span><span class="lv-count">${found.length}/3</span>`)}
    ${reviewBar}
    ${fbModal}
    <div class="az ${s.phase === 'priority' && !APP.reviewing ? 'dim' : ''}">
      <header class="sample-store-head">
        <div><span class="sample-store-label">前台巡检 · 模拟商品页</span><strong>商品样例库</strong></div>
        <p>美国站 · 车载充电器</p>
      </header>
      <div class="az-crumb">Cell Phones &amp; Accessories \u203A Car Chargers \u203A ${P.brand}</div>

      <div class="az-main">
        <div class="az-gallery">
          <div class="az-thumbs">
            <div class="az-thumb sel">${chargerArt(s.color, 'p1', 46)}</div>
            <div class="az-thumb clickable ${hot ? 'hot' : ''} ${has('image2') ? 'flagged' : ''}"
                 aria-label="检查第 2 张商品图" onclick="APP.l1.hit('image2')">${brokenImg(46)}</div>
            <div class="az-thumb">${chargerArt(s.color, 'p1', 46)}</div>
            <div class="az-thumb">${chargerArt(s.color, s.pattern, 46)}</div>
          </div>
          <div class="az-hero">${chargerArt(s.color, s.pattern, 380)}</div>
        </div>

        <div class="az-info">
          <div class="az-byline">Visit the ${P.brand} Store</div>
          <h1 class="az-title clickable ${hot ? 'hot' : ''}" onclick="APP.l1.hit('title')">${P.title}</h1>
          <div class="az-rating"><span class="az-score">${P.rating}</span>${stars(P.rating)}
            <span class="az-link">${P.ratings.toLocaleString()} ratings</span></div>
          <div class="az-bought">${P.bought}</div>
          <hr class="az-hr">
          <div class="az-pricebox">
            <span class="az-off">${vp.off}</span><span class="az-price">$${vp.price}</span>
            <span class="az-old">List Price: <s>$${vp.listPrice}</s></span>
          </div>
          <div class="az-coupon"><span class="az-coupon-badge">Coupon</span> Save 10% with coupon</div>
          <div class="az-prime"><span class="az-prime-logo">\u2713prime</span><span class="az-mut">|</span> FREE Returns</div>
          <div class="az-variants">
            <div class="az-vlabel">Color: <b>${vc.name}</b></div>
            <div class="az-swatches">
              ${['black', 'white', 'navy', 'red'].map(function (k) {
                var c = VAR_COLORS[k];
                return `<i class="sw ${s.color === k ? 'sel' : ''}" style="background:${c.sw}"
                  title="${c.name}" onclick="APP.l1.setColor('${k}')"></i>`;
              }).join('')}
            </div>
            <div class="az-vlabel" style="margin-top:8px">Pattern: <b>${vp.name}</b></div>
            <div class="az-swatches">
              ${['p1', 'p2'].map(function (k) {
                return `<i class="sw sw-sq ${s.pattern === k ? 'sel' : ''}"
                  onclick="APP.l1.setPattern('${k}')">${VAR_PATTERNS[k].name}</i>`;
              }).join('')}
            </div>
          </div>
          <div class="az-about">
            <h2>About this item</h2>
            <ul class="clickable ${hot ? 'hot' : ''}" onclick="APP.l1.hit('bullets')">
              ${BULLETS.map(function (b) { return '<li>' + b + '</li>'; }).join('')}
            </ul>
          </div>
        </div>

        <div class="az-buycol">
          <div class="az-buybox clickable ${hot ? 'hot' : ''} ${has('buybox') ? 'flagged' : ''}"
               data-term="BuyBox" onclick="APP.l1.hit('buybox')">
            <div class="az-buy-price">$${vp.price}</div>
            <div class="az-buy-ship">FREE delivery <b>Thursday, November 20</b></div>
            <div class="az-buy-loc">Deliver to Beijing 100000 \u25BE</div>
            <div class="az-instock">In Stock</div>
            <div class="az-qty">Qty: 1 \u25BE</div>
            <div class="az-other">
              <div class="az-other-h">See All Buying Options</div>
              <div class="az-other-p">$${vp.price} + $4.99 shipping</div>
              <div class="az-other-s">Sold by <b style="color:#B12704">${P.hijacker}</b></div>
            </div>
            <div class="az-sold">
              <div>Ships from <b>Marketplace fulfillment</b></div>
              <div>Sold by <b>${P.hijacker}</b></div>
            </div>
            <div class="az-addlist">Add to List</div>
          </div>
          <div class="az-buy-note">${hot ? '\uD83D\uDC46 这一整块是“黄金购物车”的位置' : ''}</div>
        </div>
      </div>

      ${apHtml}

      ${prodInfo}

      <div class="az-reviews">
        <h2>Customer reviews</h2>
        <div class="az-rev-wrap">
          <div class="az-rev-left">
            <div class="az-rev-big">${P.rating} <span>out of 5</span></div>
            ${stars(P.rating, 18)}
            <div class="az-mut2">${P.ratings.toLocaleString()} global ratings</div>
            <div class="az-dist">${dist}</div>
          </div>
          <div class="az-rev-list">${revs}<div class="az-rev-more">See more reviews \u25BE</div></div>
        </div>
      </div>
    </div>
    ${modalHtml}
  </div>`;
}

/* ---------------- 09:40 广告后台 ---------------- */
var CAMPS = [
  { id: 'c1', name: 'SP-Auto-CC65-US-自动', type: 'SP', budget: 30, used: 100, spend: 30.00, sales: 62.40, acos: 48.1, orders: 3, ctr: 0.31, cpc: 0.92, problem: true,
    why: '预算 100% 烧光 —— 上午就花完了，下午等于没有广告。而且 ACOS 48% 已经在亏钱。' },
  { id: 'c2', name: 'SP-Manual-核心词-US', type: 'SP', budget: 50, used: 84, spend: 42.10, sales: 191.40, acos: 22.0, orders: 11, ctr: 0.52, cpc: 0.84, problem: false,
    why: 'ACOS 22%，是低于本题 35% 保本线。预算使用较快，值得检查是否受限，再结合归因、库存与利润决定是否测试扩量。' },
  { id: 'c3', name: 'SP-Manual-长尾-US', type: 'SP', budget: 25, used: 45, spend: 11.20, sales: 62.20, acos: 18.0, orders: 4, ctr: 0.48, cpc: 0.71, problem: false,
    why: 'ACOS 18%，预算只用了一半 —— 花得少、赚得稳，可以再加点量。' },
  { id: 'c4', name: 'SB-品牌-US', type: 'SB', budget: 40, used: 95, spend: 38.00, sales: 62.30, acos: 61.0, orders: 2, ctr: 0.22, cpc: 1.34, problem: true,
    why: 'ACOS 61%，花 $38 只换来 2 单。品牌广告曝光大但转化差，这个钱现在花得不值。' }
];

var L2_QUIZ = {
  q: '判断一个 ACOS 健不健康，最该拿它跟什么比？',
  opts: [
    { id: 'a', t: '跟同口径的广告前贡献率比', ok: true,
      fb: '对。本题用单一商品的广告前贡献率作为保本 ACOS；成本须包含佣金、履约和退货损耗等。超过这条线说明广告归因销售的贡献不足以覆盖广告费，不等于整款商品一定亏损。' },
    { id: 'b', t: '跟竞品的 ACOS 比', ok: false,
      fb: '竞品的真值你拿不到，而且它的成本结构跟你完全不同。比了也没用。' },
    { id: 'c', t: '跟上个月的 ACOS 比', ok: false,
      fb: '环比只能看出趋势，判断不了“健不健康”。旺季 CPC 涨、ACOS 涨是正常的。' }
  ]
};

function renderL2() {
  var s = APP.l2;
  var rows = CAMPS.map(function (c) {
    var acosBad = c.acos > 40;
    var cls = (s.marks.indexOf(c.id) >= 0 ? 'marked ' : '') + (s.stage === 'result' ? 'locked' : 'clickable');
    return `<tr class="${cls}" onclick="APP.l2.toggle('${c.id}')">
      <td><span class="toggle on"></span></td>
      <td class="tl name">${c.name}</td>
      <td><span class="pill" data-term="${c.type}">${c.type}</span></td>
      <td class="tr">$${c.budget.toFixed(2)}</td>
      <td>${bar(c.used)}</td>
      <td class="tr">$${c.spend.toFixed(2)}</td>
      <td class="tr">$${c.sales.toFixed(2)}</td>
      <td class="tr ${acosBad ? 'bad' : 'good'}">${c.acos.toFixed(1)}%</td>
      <td class="tr">${c.orders}</td>
      <td class="tr">${c.ctr.toFixed(2)}%</td>
      <td class="tr">$${c.cpc.toFixed(2)}</td>
      <td class="tr"><span class="mark ${s.marks.indexOf(c.id) >= 0 ? 'on' : ''}">${s.marks.indexOf(c.id) >= 0 ? '已标记' : '标记'}</span></td>
    </tr>`;
  }).join('');

  var result = '';
  if (s.stage === 'result') {
    var fr = CAMPS.map(function (c) {
      var picked = s.marks.indexOf(c.id) >= 0;
      var right = picked === c.problem;
      return `<div class="frow ${right ? 'ok' : 'no'}">
        <span class="fi">${right ? '\u2713' : '\u2717'}</span><b>${c.name}</b>
        <span class="ftag">${c.problem ? '有问题' : '正常'} / 你标了 ${picked ? '有问题' : '正常'}</span>
        <p>${c.why}</p></div>`;
    }).join('');
    result = `<div class="fbpanel">
      <h4>看看你挑的对不对</h4>${fr}
      ${quote('记住两个信号：<b>ACOS 高于同口径广告前贡献率</b>（在亏钱）、<b>预算下午就烧光</b>（需核对扩量价值）。')}
      ${btn('继续 →', 'APP.l2.toQuiz()', 'primary')}
    </div>`;
  }

  var quiz = '';
  if (s.stage === 'quiz' && !APP.reviewing) {
    var opts = L2_QUIZ.opts.map(function (o) {
      var cls = s.quiz === o.id ? (o.ok ? 'ok' : 'no') : '';
      return `<button class="opt ${cls}" ${s.quiz ? 'disabled' : ''} onclick="APP.l2.answer('${o.id}')">
        <b>${o.t}</b>${s.quiz === o.id ? `<p>${o.fb}</p>` : ''}</button>`;
    }).join('');
    quiz = `<div class="modal"><div class="modal-card narrow">
      <div class="modal-k">知识点</div>
      <h3>${L2_QUIZ.q}</h3>
      <div class="opts">${opts}</div>
      ${s.quiz ? answerBox(L2_QUIZ.opts, s.quiz) : ''}
      ${s.quiz ? `<div class="modal-foot">
        ${quote('面试这么说：<b>「ACOS 是广告花费除以广告销售额，保本线要按广告前贡献率算，并结合总商品贡献和投放目的判断。」</b>')}
        <button class="btn primary" onclick="APP.go()">10:00 · 去调预算 →</button>
      </div>` : ''}
    </div></div>`;
  }

  var reviewBar = (s.stage === 'quiz' && APP.reviewing) ? `
    <div class="reviewbar">
      <span>知识点题已完成（你当时选了第 ${s.quiz ? escapeTraining(s.quiz.toUpperCase()) : '\u2014'} 项）</span>
      <button class="btn sm" onclick="APP.reviewDecision()">重看题目</button>
      <button class="btn sm primary" onclick="APP.go()">下一关 →</button>
    </div>` : '';

  return `
  <div class="lv">
    ${levelBar('09:40', '打开广告工作台 看昨天的广告 —— <b>挑出有问题的广告活动</b>',
      `<button class="btn sm" ${s.marks.length !== 2 || s.stage !== 'mark' ? 'disabled' : ''}
        onclick="APP.l2.submit()">提交判断（已选 ${s.marks.length}/2）</button>`)}
    ${reviewBar}
    ${result}
    ${erpOpen({ sync: '08:57', sub: '广告管理',
      alert: '<div class="erp-alert">\u26A0 2 个活动 ACOS 超阈值</div>' })}
          <div class="erp-kpis">
            ${kpi('花费', '$121.30', '\u2191 12.4%')}
            ${kpi('广告销售额', '$378.30', '\u2191 8.1%', true)}
            ${kpi(term('ACOS'), '32.1%', '\u2191 3.2pt')}
            ${kpi(term('ROAS'), '3.12', '\u2193 0.4')}
            ${kpi('订单', '20', '\u2191 2', true)}
            ${kpi(term('CTR'), '0.46%', '\u2193 0.03pt')}
            ${kpi(term('CVR'), '10.8%', '\u2191 0.6pt', true)}
            ${kpi(term('CPC'), '$0.87', '\u2191 $0.05')}
          </div>
          <div class="erp-tabs">
            ${['广告活动','广告组','商品','关键词','搜索词','否定词'].map(function (t, i) {
              return `<span class="${i === 0 ? 'on' : ''}">${t}</span>`;
            }).join('')}
            <span class="erp-tabs-r">列设置 \u2699</span>
          </div>
          <table class="erp-table">
            <thead><tr>
              <th>状态</th><th class="tl">广告活动</th><th>类型</th>
              <th class="tr" data-term="Budget">日预算</th>
              <th>预算使用</th><th class="tr">花费</th><th class="tr">广告销售额</th>
              <th class="tr">ACOS</th><th class="tr">订单</th><th class="tr">CTR</th>
              <th class="tr">CPC</th><th></th>
            </tr></thead>
            <tbody>${rows}</tbody>
          </table>
          <div class="erp-foot">共 4 个广告活动 · 点击任意一行可标记「有问题」· 只改判断，不动真实预算</div>
    ${erpClose()}
    ${quiz}
  </div>`;
}

;
/* ============================================================
   关卡 3-6 + 下班：10:00 调预算 / 10:30 竞品 / 11:00 活动 / 15:00 复盘
   ============================================================ */

/* ---------------- 10:00 调预算 + BID+ ---------------- */
var L3_ACTIONS = [
  { id: 'a1', t: '把「SP-Manual-核心词」日预算 50 \u2192 80', ok: true,
    fb: 'ACOS 22% 低于题设保本线。题设假定归因已成熟、库存允许，并已确认出现预算受限。可加至题设测试上限，再观察新增成交与贡献。' },
  { id: 'a2', t: '把「SB-品牌」日预算 40 \u2192 15', ok: true,
    fb: '对。ACOS 61% 在亏钱，但先别一刀切关掉——降预算观察一周，品牌广告有长期曝光价值。' },
  { id: 'a3', t: '给核心词活动的「搜索结果顶部」广告位加价 30%', ok: true,
    fb: '对。核心词转化好，说明它值得抢更好的位置。但要控制在利润能承受的范围内，不是加越多越好。' },
  { id: 'a4', t: '把「SP-Manual-核心词」日预算 50 \u2192 20', ok: false,
    fb: '反了。这是全场 ACOS 最低（22%）的活动，是赚钱的那一个。砍它等于砍掉最赚钱的流量。' },
  { id: 'a5', t: '所有活动广告位统一 +100%', ok: false,
    fb: '危险。给亏损活动也加价，等于花更多钱买亏损。广告位加价只该加在“转化好、有利润”的活动上。' },
  { id: 'a6', t: '直接把「SB-品牌」归档关停', ok: false,
    fb: '太激进。先降预算观察，暂停和归档是不同操作。暂时止损可以暂停；本题希望先缩小预算观察，不能仅凭广告类型断言它会提升自然排名。' }
];

/* 后台里当前生效的广告位加价（调整前的基线） */
var CUR_PLACE = { top: 10, prod: 20, rest: 0 };

function renderL3() {
  var s = APP.l3;
  var acts = L3_ACTIONS.map(function (a) {
    var on = s.chosen.indexOf(a.id) >= 0;
    var cls = s.submitted ? (a.ok ? 'ok' : 'no') : (on ? 'on' : '');
    return `<button class="action ${cls}" ${s.submitted ? 'disabled' : ''} onclick="APP.l3.toggle('${a.id}')">
      <span class="action-box">${on ? '\u2713' : ''}</span>
      <span class="action-t">${a.t}</span>
      ${s.submitted ? `<span class="action-fb">${a.fb}</span>` : ''}
    </button>`;
  }).join('');

  var submitBar = s.submitted ? '' : `<div class="adj-foot">
    <button class="btn primary" ${s.chosen.length !== 3 ? 'disabled' : ''}
      onclick="APP.l3.submit()">提交调整方案（${s.chosen.length}/3）</button></div>`;

  var bidPanel = '';
  if (s.submitted && !s.bidDone) {
    bidPanel = `<div class="bidpanel" data-term="BID">
      <div class="bidpanel-h">
        <h4>广告位竞价调整（BID+）</h4>
        <p>下面三个滑块<b>已经填好当前生效的值</b>，需要改的直接拖。<br>
        <span class="mut">加价是在基础竞价上加百分比。加对了抢到好位置，加过头就是花钱买亏损。</span></p>
      </div>
      <div class="bidrow">
        <div class="bidrow-l"><b>搜索结果顶部</b><span class="mut">Top of Search · 曝光最大、转化最好、也最贵</span></div>
        <input type="range" min="0" max="100" step="5" value="${s.bids.top}"
          oninput="APP.l3.setBid('top', this.value)">
        <span class="bidval" id="bidval-top">+${s.bids.top}%</span>
      </div>
      <div class="bidrow">
        <div class="bidrow-l"><b>商品页面</b><span class="mut">Product Pages · 出现在竞品详情页，转化中等</span></div>
        <input type="range" min="0" max="100" step="5" value="${s.bids.prod}"
          oninput="APP.l3.setBid('prod', this.value)">
        <span class="bidval" id="bidval-prod">+${s.bids.prod}%</span>
      </div>
      <div class="bidrow">
        <div class="bidrow-l"><b>其余搜索位置</b><span class="mut">Rest of Search · 便宜但杂，一般不加价</span></div>
        <input type="range" min="0" max="100" step="5" value="${s.bids.rest}"
          oninput="APP.l3.setBid('rest', this.value)">
        <span class="bidval" id="bidval-rest">+${s.bids.rest}%</span>
      </div>
      <div class="bidhint">本题测试方案：<b>顶部 +30% ~ +60%</b>、商品页面 0~15%。这些范围只适用于题设；实际调整应结合竞价策略、样本量与广告前贡献验证。</div>
      <button class="btn primary" onclick="APP.l3.confirmBid()">确认调整</button>
    </div>`;
  }

  var PLACES = [
    { key: 'top',  name: '搜索结果顶部', share: 62,
      note: '曝光最大、转化最好，也最贵' },
    { key: 'prod', name: '商品页面', share: 21,
      note: '出现在竞品详情页，转化中等' },
    { key: 'rest', name: '其余搜索位置', share: 17,
      note: '便宜但杂，一般不加价' }
  ];

  var placeRows = PLACES.map(function (p) {
    return `<tr${p.key === 'top' ? ' data-term="Placement"' : ''}>
      <td class="tl name">${p.name}</td>
      <td>${p.share}%</td>
      <td class="tr"><b>+${CUR_PLACE[p.key]}%</b></td>
      <td class="tl mut" style="font-size:11px">${p.note}</td>
    </tr>`;
  }).join('');

  var done = '';
  if (s.bidDone) {
    function verdict(key, v) {
      if (key === 'top') {
        if (v >= 30 && v <= 60) return [true, '合适。核心词值得抢顶部，30%–60% 是利润能承受的区间。'];
        return [false, v < 30 ? '偏低了。核心词在顶部转化最好，+10% 抢不到好位置，等于把流量让给竞品。'
                              : '偏高了。CPC 会被推高，ACOS 很容易越过广告前贡献率。'];
      }
      if (key === 'prod') {
        return v <= 15 ? [true, '合适。商品页面转化一般，不该给太高的加价。']
                       : [false, '偏高了。商品页面的流量本来就便宜，加价会直接拖低利润。'];
      }
      return v === 0 ? [true, '其余位置保持 0，正确——那里又杂又不精准。']
                     : [false, '其余位置又杂又不精准，不值得加价。'];
    }

    var placeFb = PLACES.map(function (p) {
      var v = s.bids[p.key];
      var r = verdict(p.key, v);
      return frow(r[0], p.name + '：+' + CUR_PLACE[p.key] + '% \u2192 +' + v + '%', r[1]);
    }).join('');

    done = `<div class="fbpanel">
      <h4>今天的广告动作</h4>
      ${frow(true, '核心词预算 50 \u2192 80', '让赚钱的活动跑满全天，不再下午断流。')}
      ${frow(true, 'SB 品牌广告预算 40 \u2192 15', '止损，但保留曝光，观察一周再决定去留。')}
      ${placeFb}
      ${quote('面试这么说：<b>「广告位加价是放大器——它只放大本来就跑得好的东西。所以先看广告位的曝光占比和转化，再决定加在哪个位置、加多少。」</b>')}
      <button class="btn primary" onclick="APP.go()">10:30 · 去看竞品 →</button>
    </div>`;
  }

  var echoRows = CAMPS.map(function (c) {
    var acosCls = c.acos > 40 ? 'bad' : (c.acos <= 25 ? 'good' : '');
    return `<tr>
      <td class="tl name">${c.name}</td>
      <td><span class="pill">${c.type}</span></td>
      <td class="tr">$${c.budget.toFixed(2)}</td>
      <td>${bar(c.used)}</td>
      <td class="tr">$${c.spend.toFixed(2)}</td>
      <td class="tr">$${c.sales.toFixed(2)}</td>
      <td class="tr ${acosCls}">${c.acos.toFixed(1)}%</td>
      <td class="tr">${c.orders}</td>
    </tr>`;
  }).join('');

  return `
  <div class="lv">
    ${levelBar('10:00', '根据刚才的判断动手调 —— <b>选出 3 个正确的操作</b>',
      `<span class="lv-count">${s.chosen.length}/3</span>`)}
    ${erpOpen({ sync: '08:57', sub: '广告管理' })}
          <div class="adj-head">
            <h3>今日广告调整</h3>
            <span class="adj-sub">现状：核心词预算 $50 已用 84%；近期连续多天预算受限，库存允许小范围测试</span>
          </div>
          <div class="dataecho">
            <div class="dataecho-h"><b>广告后台 · 昨日数据</b><em>对着这张表选，别凭印象</em></div>
            <table class="erp-table">
              <thead><tr>
                <th class="tl">广告活动</th><th>类型</th><th class="tr">日预算</th><th>预算使用</th>
                <th class="tr">花费</th><th class="tr">广告销售额</th><th class="tr">ACOS</th><th class="tr">订单</th>
              </tr></thead>
              <tbody>${echoRows}</tbody>
            </table>
          </div>
          <div class="dataecho" data-term="Placement">
            <div class="dataecho-h"><b>广告位竞价调整 · 当前生效</b>
              <em>这就是你待会儿要改的那三个数</em></div>
            <table class="erp-table">
              <thead><tr>
                <th class="tl">广告位</th><th>曝光占比</th><th class="tr">当前加价</th><th class="tl">说明</th>
              </tr></thead>
              <tbody>${placeRows}</tbody>
            </table>
          </div>
          <div class="action-grid">${acts}</div>
          ${submitBar}
          ${bidPanel}
          ${done}
    ${erpClose()}
  </div>`;
}

/* ---------------- 10:30 竞品情报 ---------------- */
var PRICE_A = (function () {
  var a = [];
  for (var i = 0; i < 27; i++) a.push(19.99);
  a.push(16.99); a.push(16.99); a.push(16.99);
  return a;
})();

var COMPS = [
  { name: 'TurboCharge 65W', price: 16.99, was: 19.99, bsr: 640, rating: 4.5, reviews: 3120,
    action: '3 天前降价 15%，同时开了 10% 优惠券', tone: 'danger',
    read: '价格和流量双压。但一次性降这么多、还叠优惠券，更像是在冲量或者清库存。' },
  { name: 'PowerNest 3-Port', price: 21.99, was: 21.99, bsr: 890, rating: 4.4, reviews: 2040,
    action: '价格没动，已报名 11/20 秒杀', tone: 'warn',
    read: '不打价格战，靠活动拉量。11/20 那天它会有一波流量爆发，别跟它撞车。' },
  { name: 'VoltGo 45W Basic', price: 12.99, was: 12.99, bsr: 2100, rating: 3.9, reviews: 860,
    action: '常年低价，评分 3.9', tone: 'ok',
    read: '低价低质，抢的是价格敏感人群。跟它不构成正面竞争——你们卖的不是同一个人。' }
];

var L4_Q1 = {
  q: 'TurboCharge 三天前从 $19.99 降到 $16.99。你现在怎么做？',
  opts: [
    { id: 'a', t: '立刻跟到 $16.99，同价竞争', ok: false,
      fb: '先算清跟价后的贡献，再核对活动参考价规则。价格历史可能影响后续促销资格；仅凭竞品降价，无法证明自己也应该跟价。' },
    { id: 'b', t: '核算 5% 优惠券的费用与利润，确认资格后小额测试', ok: true,
      fb: '先核对优惠后成交价、券费和参考价规则。符合资格且贡献可接受时，小范围测试一周，观察转化和总贡献；不保证优惠券不会影响后续参考价。' },
    { id: 'c', t: '完全不动，等它自己涨回去', ok: false,
      fb: '太被动。它降价 15% 直接抢走你的价格带流量，什么都不做等于把订单拱手让人。可以观察，但应设定复盘时间和触发条件，而不是无限期等待。' },
    { id: 'd', t: '直接报一个秒杀，用活动打回去', ok: false,
      fb: '方向对但时机不对。你库存只有 86 件，秒杀门槛是 200 件——现在报不上（下一关你就会看到）。' }
  ]
};

var L4_Q2 = {
  q: 'PowerNest 报的是 11/20 秒杀。你自己的活动排哪天？',
  opts: [
    { id: 'a', t: '11/18 —— 提前两天卡位', ok: true,
      fb: '可以。提前卡位能吃到秒杀前的预热流量，而且你的活动结束后它的爆发还没开始，不浪费。' },
    { id: 'b', t: '11/20 —— 同一天正面刚', ok: false,
      fb: '不建议。同一天两个同类产品抢同一批流量，CPC 会被一起推高，谁都讨不到好。' },
    { id: 'c', t: '11/24 —— 等它结束再上', ok: true,
      fb: '也可以。错峰可以捡它活动结束后的余温，而且那时它的活动价已经恢复，你的价格更有优势。' }
  ]
};

function renderL4() {
  var s = APP.l4;
  var min = 15, max = 21;
  function yOf(v) { return (1 - (v - min) / (max - min)) * 100; }
  var pts = PRICE_A.map(function (v, i) {
    return ((i / (PRICE_A.length - 1)) * 100).toFixed(2) + ',' + yOf(v).toFixed(2);
  }).join(' ');
  var grid = [20, 18, 16].map(function (v) {
    return `<line x1="0" y1="${yOf(v)}" x2="100" y2="${yOf(v)}" stroke="#eef1f5"
      vector-effect="non-scaling-stroke"/>`;
  }).join('');
  var ourY = yOf(19.99);

  var comps = COMPS.map(function (c) {
    return `<div class="compcard ${c.tone}">
      <div class="compcard-h"><b>${c.name}</b><span class="compcard-bsr">BSR #${c.bsr}</span></div>
      <div class="compcard-price">$${c.price}${c.was !== c.price ? `<s>$${c.was}</s>` : ''}</div>
      <div class="compcard-rate">\u2605 ${c.rating} · ${c.reviews.toLocaleString()} 条评论</div>
      <div class="compcard-act">${c.action}</div>
      <div class="compcard-read">${c.read}</div>
    </div>`;
  }).join('');

  var cal = '';
  for (var d = 13; d <= 30; d++) {
    var isComp = d === 20;
    cal += `<div class="calcell ${isComp ? 'comp' : ''}"><span class="calnum">${d}</span>
      ${isComp ? '<span class="calbar">竞品秒杀</span>' : ''}</div>`;
  }

  function optList(q, picked, handler) {
    return q.opts.map(function (o) {
      var cls = picked === o.id ? (o.ok ? 'ok' : 'no') : '';
      return `<button class="opt ${cls}" ${picked ? 'disabled' : ''} onclick="${handler}('${o.id}')">
        <b>${o.t}</b>${picked === o.id ? `<p>${o.fb}</p>` : ''}</button>`;
    }).join('');
  }

  return `
  <div class="lv">
    ${levelBar('10:30', `打开 ${TOOL_NAME} 看竞品动态 —— <b>判断意图，规划自己的活动时间</b>`, '')}
    <div class="tool">
      <div class="tool-top">
        <div class="tool-logo">${TOOL_NAME} · 竞品监控</div>
        <div class="tool-tabs"><span class="on">竞品列表</span><span>价格监控</span><span>活动日历</span><span>上新监控</span></div>
        <div class="tool-r">监控中 3 个 ASIN</div>
      </div>
      <div class="comp-grid">${comps}</div>

      <div class="chartwrap">
        <div class="chart-h"><b>TurboCharge 65W · 近 30 天售价</b>
          <span class="mut">灰色虚线 = 你的售价 $19.99</span></div>
        <div class="chartbox">
          <div class="chart-y"><i>$20</i><i>$18</i><i>$16</i></div>
          <div class="chart-plot">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none">
              ${grid}
              <line x1="0" y1="${ourY}" x2="100" y2="${ourY}" stroke="#94a3b8"
                stroke-dasharray="5 4" vector-effect="non-scaling-stroke"/>
              <polyline points="${pts}" fill="none" stroke="#ef4444" stroke-width="2.5"
                vector-effect="non-scaling-stroke" stroke-linejoin="round"/>
            </svg>
          </div>
        </div>
        <div class="chart-x"><span>30 天前</span><span>20 天前</span><span>10 天前</span><span>3 天前降价</span><span>今天</span></div>
      </div>

      <div class="calwrap">
        <div class="chart-h"><b>活动日历</b></div>
        <div class="cal">${cal}</div>
        <div class="cal-legend"><i class="lg comp"></i> 竞品 PowerNest 秒杀 11/20</div>
      </div>

      <div class="tool-q">
        <h3>${L4_Q1.q}</h3>
        <div class="opts grid2">${optList(L4_Q1, s.p1, 'APP.l4.pick1')}</div>
        ${s.p1 ? answerBox(L4_Q1.opts, s.p1) : ''}
      </div>

      ${s.p1 ? `<div class="tool-q">
        <h3>${L4_Q2.q}</h3>
        <div class="opts grid3">${optList(L4_Q2, s.p2, 'APP.l4.pick2')}</div>
        ${s.p2 ? answerBox(L4_Q2.opts, s.p2) : ''}
      </div>` : ''}

      ${s.p2 ? `<div class="fbpanel">
        ${quote('面试这么说：<b>「看竞品不只看价格，要看节奏——它什么时候降价、什么时候报活动、量是怎么起来的。排期要和它错开，不然就是两个人抢同一批流量、一起把 CPC 推高。」</b>')}
        <button class="btn primary" onclick="APP.go()">11:00 · 去后台报活动 →</button>
      </div>` : ''}
    </div>
  </div>`;
}

/* ---------------- 11:00 活动提报 ---------------- */
var DEALS = [
  { id: 'd1', type: 'Lightning Deal 秒杀', name: 'LD-CC65-1122', date: '11/22 00:00 – 11/22 06:00',
    discount: '15%', needStock: 200, stock: 86, fee: '$150', ok: false, term: 'LD',
    reason: '库存不足 —— 要求 \u2265 200 件，你现有 86 件' },
  { id: 'd2', type: 'Best Deal 7 天促销', name: 'BD-CC65-1125', date: '11/25 – 12/01',
    discount: '10%', needStock: 100, stock: 86, fee: '$80', ok: false, term: 'BD',
    reason: '库存不足 —— 要求 \u2265 100 件，你现有 86 件' },
  { id: 'd3', type: 'Coupon 优惠券', name: 'CPN-CC65-10', date: '资格通过后测试',
    discount: '10%', needStock: 0, stock: 86, fee: '按后台规则核算', ok: true, term: 'Coupon',
    reason: '本题假定已通过优惠券资格且费用已核算；可用库存支持小额测试' },
  { id: 'd4', type: 'Prime 专享折扣', name: 'PD-CC65-20', date: '11/28 – 12/02',
    discount: '20%', needStock: 150, stock: 86, fee: '按后台规则核算', ok: false, term: '',
    reason: '库存不足 —— 要求 \u2265 150 件（评分 4.3 已达标）' }
];

function renderL5() {
  var s = APP.l5;
  var rows = DEALS.map(function (d) {
    var sel = s.picked === d.id;
    var cls = (s.locked ? 'locked' : 'clickable') + (sel ? (d.ok ? ' row-ok' : ' row-no') : '');
    var termAttr = d.term ? ` data-term="${d.term}"` : '';
    return `<tr class="${cls}"${termAttr} onclick="APP.l5.pick('${d.id}')">
      <td class="tl"><div class="deal-type">${d.type}</div><div class="deal-name">${d.name}</div></td>
      <td class="tl">${d.date}</td>
      <td>${d.discount}</td>
      <td>${d.needStock || '\u2014'}</td>
      <td class="${d.stock < d.needStock ? 'bad' : ''}">${d.stock}</td>
      <td>${d.fee}</td>
      <td class="tl"><span class="elig ${d.ok ? 'yes' : 'no'}">${d.ok ? '符合' : '不符合'}</span>
        <div class="elig-reason">${d.reason}</div></td>
      <td>${sel ? `<span class="pickmark">${d.ok ? '\u2713 报这个' : '\u2717'}</span>` : ''}</td>
    </tr>`;
  }).join('');

  var panel = '';
  var d = DEALS.find(function (x) { return x.id === s.picked; });
  if (d) {
    if (d.ok) {
      panel = `<div class="fbpanel">
        ${frow(true, '对，现在只有优惠券报得上',
          '本题其他三个方案因样例库存要求未通过。实际活动应逐项核对<b>资格、价格历史、库存、费用与名额</b>；本题数字不是平台统一门槛。')}
        ${frow(true, '也别为了赶 11/22 的秒杀去空运补货',
          '空运每件多 $2.1 × 114 件 ≈ $239，加活动费 $150，再加 15% 折扣让出的钱——这波活动大概率是亏的。先报优惠券保住当下的流量和排名，等 12 月那批海运的货到仓再打活动。')}
        ${quote('面试这么说：<b>「先核对后台资格、库存、参考价和费用。本题优惠券资格已通过；实操仍要计算贡献和核对规则后再选择替代活动。」</b>')}
        <button class="btn primary" onclick="APP.l5.finish()">11:20 · 报好优惠券，去吃饭 →</button>
      </div>`;
    } else {
      panel = `<div class="fbpanel">${frow(false, '这个报不上',
        d.reason + '。报活动前先看“资格”这一列，别急着点提报。')}
        <div style="margin-top:12px;font-size:12.5px;color:#b45309">
          \u21BA 别担心，表格还能点 —— 重新选一个真正报得上的。
        </div></div>`;
    }
  }

  return `
  <div class="lv">
    ${levelBar('11:00', '去后台看活动资格 —— <b>选出你现在真正报得上的那个</b>', '')}
    <div class="sc">
      <div class="sc-top">
        <div class="sc-crumb">卖家平台 \u203A 广告 \u203A 秒杀</div>
        <div class="sc-title">活动管理</div>
        <div class="sc-tabs"><span class="on">秒杀</span><span>7 天促销</span><span>优惠券</span><span>Prime 专享折扣</span></div>
      </div>
      <table class="sc-table">
        <thead><tr>
          <th class="tl">活动</th><th class="tl">活动时间</th><th>折扣</th><th>要求库存</th>
          <th>现有库存</th><th>活动费</th><th class="tl">资格</th><th></th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
    ${panel}
  </div>`;
}

/* ---------------- 15:00 广告复盘 ---------------- */
var CYCLE = ['保持', '提高竞价', '降低竞价', '否定'];

var KW_ROWS = [
  { kw: 'car charger', match: '广泛', bid: 1.20, clicks: 56, spend: 48.10, orders: 3, acos: 62, answer: '降低竞价',
    why: '大词，流量最大也最杂。花了 $48 只出 3 单，但直接否定会丢掉大词的曝光——先降出价，让它便宜点跑，观察转化。' },
  { kw: '65w usb c car charger', match: '精准', bid: 1.45, clicks: 26, spend: 22.10, orders: 5, acos: 24, answer: '提高竞价',
    why: 'ACOS 24%、单量最多，在本题成本假设下有测试空间，可小幅提高竞价，再观察新增成交和贡献。' },
  { kw: 'usb wall charger', match: '广泛', bid: 1.10, clicks: 24, spend: 19.40, orders: 0, acos: null, answer: '否定',
    why: '意图明确指向墙插充电器，与车充不符。在核对实际搜索词后，可对这个无关查询做精准否定。零订单只是辅助信号。' },
  { kw: 'iphone 16 car charger', match: '精准', bid: 1.30, clicks: 15, spend: 12.30, orders: 2, acos: 29, answer: '保持',
    why: 'ACOS 29% 在健康区间，跑得也稳。不用动，别没事找事。' },
  { kw: 'car charger fast charging', match: '词组', bid: 1.15, clicks: 18, spend: 15.20, orders: 1, acos: 82, answer: '降低竞价',
    why: 'ACOS 82% 严重超标。词本身相关（快充是核心卖点），先降低竞价并核对承接情况，救不回来再否。' },
  { kw: 'anker car charger', match: '精准', bid: 1.05, clicks: 12, spend: 9.10, orders: 1, acos: 51, answer: '保持',
    why: '竞品词，本来就是抢别人流量用的，ACOS 容忍度比自己的词高。先保持观察，别急着砍。' },
  { kw: 'car charger for iphone', match: '精准', bid: 1.25, clicks: 8, spend: 7.20, orders: 2, acos: 18, answer: '提高竞价',
    why: 'ACOS 18%，全场最好。目前样本较少，不能断定低花费的原因；可小幅测试竞价并观察新增成交是否保持效率。' },
  { kw: 'usb car charger', match: '广泛', bid: 1.35, clicks: 34, spend: 31.20, orders: 1, acos: 168, answer: '降低竞价',
    why: '当前 ACOS 明显超出本题保本线。相关广泛词先降低竞价、检查实际搜索词；只有确认意图无关时才对搜索词做否定。' }
];
/* 广告活动 / 广告组 的聚合数据（近 7 天）
   层级关系：广告活动 → 广告组（聚合） → 关键词（单条） */
var L6_CAMPAIGNS = [
  { id: 'c1', name: 'SP-Manual-核心词-US', type: 'SP', drill: true,
    spend: 164.60, sales: 307.02, acos: 53.6, orders: 15, clicks: 193 },
  { id: 'c2', name: 'SP-Manual-长尾-US', type: 'SP', drill: false,
    spend: 71.20, sales: 402.30, acos: 17.7, orders: 21, clicks: 96 },
  { id: 'c3', name: 'SP-Auto-CC65-US-自动', type: 'SP', drill: false,
    spend: 118.40, sales: 241.60, acos: 49.0, orders: 9, clicks: 112 },
  { id: 'c4', name: 'SB-品牌-US', type: 'SB', drill: false,
    spend: 96.00, sales: 158.90, acos: 60.4, orders: 4, clicks: 64 }
];

var L6_GROUPS = [
  { id: 'g1', cid: 'c1', name: 'AG-核心词-精准', match: '精准',
    spend: 50.70, sales: 192.33, acos: 26.4, orders: 10, clicks: 61 },
  { id: 'g2', cid: 'c1', name: 'AG-核心词-广泛', match: '广泛',
    spend: 98.70, sales: 96.15, acos: 102.7, orders: 4, clicks: 114 },
  { id: 'g3', cid: 'c1', name: 'AG-核心词-词组', match: '词组',
    spend: 15.20, sales: 18.54, acos: 82.0, orders: 1, clicks: 18 }
];

/* 每个关键词属于哪个广告组（顺序与 KW_ROWS 一致） */
var KW_GID = ['g2', 'g1', 'g2', 'g1', 'g3', 'g1', 'g1', 'g2'];

/* 广告位今日表现 */
var PLACE_TODAY = [
  { key: 'top',  name: '搜索结果顶部', share: 62, spend: 58.40, acos: 46, orders: 8,
    note: '被大词拖累，性价比一般' },
  { key: 'prod', name: '商品页面', share: 21, spend: 19.10, acos: 12, orders: 9,
    note: '最便宜的出单位，只占 21% 曝光' },
  { key: 'rest', name: '其余搜索位置', share: 17, spend: 12.30, acos: 91, orders: 1,
    note: '基本在烧钱' }
];

var PLACE_NAME = { top: '搜索结果顶部', prod: '商品页面', rest: '其余搜索位置' };

function placeVerdict(key, v) {
  if (key === 'top') {
    if (v >= 25 && v <= 60) return [true, '合适。顶部今天花了 $58 出了 8 单，位置值得守，但也不用再加。'];
    return [false, v < 25 ? '低了。顶部是主力出单位，砍太多等于把曝光让出去。'
                          : '高了。顶部 ACOS 已经 46%，再加就是在亏钱的流量上多付钱。'];
  }
  if (key === 'prod') {
    if (v >= 30) return [true, '对。商品页面今天 ACOS 只有 12%，花 $19 出了 9 单——全店最划算的流量，可它只占 21% 曝光。'];
    return [false, '还是太保守。早上给 0–15% 是因为没数据；今天已经证明它是全店最便宜的出单位，不加就是浪费。'];
  }
  return v === 0 ? [true, '保持 0，正确。其余位置 ACOS 91%，花 $12 出 1 单，不该给钱。']
                 : [false, '其余位置 ACOS 91%，纯烧钱，不该加价。'];
}

function renderL6() {
  var s = APP.l6;
  s.initBids();

  var correct = KW_ROWS.filter(function (r, i) {
    return (s.labels[i] || '保持') === r.answer;
  }).length;

  var view = s.view || 'campaigns';
  var camp = null, group = null;
  for (var ci = 0; ci < L6_CAMPAIGNS.length; ci++) {
    if (L6_CAMPAIGNS[ci].id === s.cid) camp = L6_CAMPAIGNS[ci];
  }
  for (var gi = 0; gi < L6_GROUPS.length; gi++) {
    if (L6_GROUPS[gi].id === s.gid) group = L6_GROUPS[gi];
  }

  /* ---------- 面包屑 ---------- */
  var crumb = '广告 / <b>广告管理</b> / ';
  if (view === 'campaigns') {
    crumb += '<b>广告活动</b>';
  } else if (view === 'groups' && camp) {
    crumb += '<a onclick="APP.l6.toCampaigns()">广告活动</a> / <b>' + camp.name + '</b>';
  } else if (view === 'keywords' && camp && group) {
    crumb += '<a onclick="APP.l6.toCampaigns()">广告活动</a> / ' +
      '<a onclick="APP.l6.toGroups()">' + camp.name + '</a> / <b>' + group.name + '</b>';
  } else {
    crumb += '<b>广告活动</b>';
  }

  /* ---------- 层级 tab ---------- */
  var tabs = ['广告活动', '广告组', '商品', '关键词', '搜索词', '否定词'].map(function (t) {
    var on = (t === '广告活动' && view === 'campaigns') ||
             (t === '广告组' && view === 'groups') ||
             (t === '关键词' && view === 'keywords');
    var handler = t === '广告活动' ? 'APP.l6.toCampaigns()'
      : (t === '广告组' ? 'APP.l6.toGroups()'
      : (t === '关键词' ? 'APP.l6.toKeywords()' : ''));
    return '<span class="' + (on ? 'on' : '') + (handler ? ' clickable' : '') + '"' +
      (handler ? ' onclick="' + handler + '"' : '') + '>' + t + '</span>';
  }).join('');

  /* ---------- 第一层：广告活动 ---------- */
  var body = '';

  if (view === 'campaigns') {
    var cRows = L6_CAMPAIGNS.map(function (c) {
      return '<tr class="' + (c.drill ? 'clickable' : 'muted') + '"' +
        (c.drill ? ' onclick="APP.l6.openCampaign(\'' + c.id + '\')"' : '') + '>' +
        '<td class="tl name">' + c.name + '</td>' +
        '<td><span class="pill" data-term="' + c.type + '">' + c.type + '</span></td>' +
        '<td class="tr">' + c.clicks + '</td>' +
        '<td class="tr">$' + c.spend.toFixed(2) + '</td>' +
        '<td class="tr">$' + c.sales.toFixed(2) + '</td>' +
        '<td class="tr ' + (c.acos > 40 ? 'bad' : (c.acos <= 25 ? 'good' : '')) + '">' + c.acos.toFixed(1) + '%</td>' +
        '<td class="tr">' + c.orders + '</td>' +
        '<td class="tr">' + (c.drill ? '<span class="drill">查看广告组 \u2192</span>' : '<span class="mut" style="font-size:11px">不诊断</span>') + '</td>' +
        '</tr>';
    }).join('');

    body = '<table class="erp-table"><thead><tr>' +
      '<th class="tl">广告活动</th><th>类型</th><th class="tr">点击</th>' +
      '<th class="tr">花费</th><th class="tr">广告销售额</th><th class="tr">ACOS</th>' +
      '<th class="tr">订单</th><th class="tr"></th></tr></thead>' +
      '<tbody>' + cRows + '</tbody></table>' +
      '<div class="erp-foot">点一行进入下一层 · 自动投放和品牌活动由系统匹配关键词，本关只诊断手动活动</div>';
  }

  /* ---------- 第二层：广告组（聚合） ---------- */
  if (view === 'groups' && camp) {
    var gRows = L6_GROUPS.filter(function (g) { return g.cid === camp.id; }).map(function (g) {
      return '<tr class="clickable" onclick="APP.l6.openGroup(\'' + g.id + '\')">' +
        '<td class="tl name">' + g.name + '</td>' +
        '<td><span class="pill blue">' + g.match + '</span></td>' +
        '<td class="tr">' + g.clicks + '</td>' +
        '<td class="tr">$' + g.spend.toFixed(2) + '</td>' +
        '<td class="tr">$' + g.sales.toFixed(2) + '</td>' +
        '<td class="tr ' + (g.acos > 40 ? 'bad' : (g.acos <= 25 ? 'good' : '')) + '">' + g.acos.toFixed(1) + '%</td>' +
        '<td class="tr">' + g.orders + '</td>' +
        '<td class="tr"><span class="drill">查看关键词 \u2192</span></td>' +
        '</tr>';
    }).join('');

    body =
      (s.bidApplied ? '' :
        '<div class="need-hint"><span class="need-dot"></span>' +
          '<span>别漏了：右上角「广告位调整 BID+」今天还没按数据改过。</span>' +
          '<button class="btn sm" onclick="APP.l6.togglePanel()">现在去调 \u2192</button></div>') +
      '<div class="agg-note">广告组是<b>聚合数据</b>——同组的词共享预算和竞价策略，所以先看组，再点进去看单个词。</div>' +
      '<table class="erp-table"><thead><tr>' +
      '<th class="tl">广告组</th><th>匹配方式</th><th class="tr">点击</th>' +
      '<th class="tr">花费</th><th class="tr">广告销售额</th><th class="tr">ACOS</th>' +
      '<th class="tr">订单</th><th class="tr"></th></tr></thead>' +
      '<tbody>' + gRows + '</tbody></table>' +
      '<div class="erp-foot">点一行进入关键词 · 要调广告位，点右上角「广告位调整 BID+」</div>';
  }

  /* ---------- 第三层：关键词（单条） ---------- */
  if (view === 'keywords' && group) {
    var rows = KW_ROWS.map(function (r, i) {
      if (KW_GID[i] !== group.id) return '';
      var lb = s.labels[i] || '保持';
      var isRight = lb === r.answer;
      var cls = s.submitted ? (isRight ? 'row-ok' : 'row-no') : '';
      var tagCls = { '提高竞价': 'up', '降低竞价': 'down', '否定': 'neg' }[lb] || '';
      var pillCls = r.match === '精准' ? 'blue' : (r.match === '词组' ? 'purple' : '');
      return '<tr class="' + cls + '">' +
        '<td class="tl name">' + r.kw + '</td>' +
        '<td><span class="pill ' + pillCls + '">' + r.match + '</span></td>' +
        '<td class="tr">$' + r.bid.toFixed(2) + '</td>' +
        '<td class="tr">' + r.clicks + '</td>' +
        '<td class="tr">$' + r.spend.toFixed(2) + '</td>' +
        '<td class="tr">' + r.orders + '</td>' +
        '<td class="tr ' + (r.acos ? (r.acos > 40 ? 'bad' : 'good') : '') + '">' +
          (r.acos ? r.acos + '%' : '\u2014') + '</td>' +
        '<td><button class="tagbtn ' + tagCls + '" ' + (s.submitted ? 'disabled' : '') +
          ' onclick="APP.l6.cycle(' + i + ')">' + escapeTraining(lb) + (s.submitted ? '' : '<i>\u21BB</i>') + '</button></td>' +
        (s.submitted ? '<td class="tl why">' +
          (isRight ? '<b class="good">\u2713 </b>' : '<b class="bad">\u2717 应为「' + r.answer + '」\u00B7</b> ') +
          r.why + '</td>' : '') +
        '</tr>';
    }).join('');

    body = '<table class="erp-table kw"><thead><tr>' +
      '<th class="tl">关键词</th><th data-term="Match">匹配</th><th class="tr">竞价</th><th class="tr">点击</th>' +
      '<th class="tr">花费</th><th class="tr">订单</th><th class="tr">ACOS</th><th>你的处理</th>' +
      (s.submitted ? '<th class="tl">为什么</th>' : '') + '</tr></thead>' +
      '<tbody>' + rows + '</tbody></table>' +
      '<div class="erp-foot">这里是单个词的数据 · 点「保持」循环：' + CYCLE.join(' → ') + '。提交后不能修改。</div>';
  }

  /* ---------- 结果小结 ---------- */
  var summary = '';
  if (s.submitted) {
    var verdictText = correct >= 7 ? '已经是能上手的状态了。'
      : (correct >= 5 ? '方向对了，细节还要再练。' : '别急，这套逻辑练两遍就顺了。');
    summary = '<div class="fbpanel">' +
      '<h4>你判断对了 ' + correct + '/8。' + verdictText + '</h4>' +
      '<div class="quad">' +
        '<div class="quad-i g"><b>高转化 · 低花费 \u2192 提价</b><span>便宜又出单的词，说明位置还没抢够，加钱放大。</span></div>' +
        '<div class="quad-i y"><b>高转化 · 高花费 \u2192 保持</b><span>健康区间，别乱动。运营最常见的错误就是“手痒”。</span></div>' +
        '<div class="quad-i o"><b>低转化 · 高花费 \u2192 降价</b><span>词是对的但太贵，先降低竞价并核对承接情况，救不回来再否。</span></div>' +
        '<div class="quad-i r"><b>零转化 · 高花费 \u2192 否定</b><span>纯亏钱。果断否掉，预算让给赚钱的词。</span></div>' +
      '</div>' +
      quote('面试这么说：<b>「一个词表现差，先看搜索词报告确认是不是词不精准。词相关但转化差，就先小幅降低竞价或广告位加价；还不行就否定掉，把预算挪给已验证有效的流量。」</b>') +
      '</div>';
  }

  /* ---------- BID+ 侧边抽屉 ---------- */
  var panel = '';
  if (s.panel) {
    var pRows = PLACE_TODAY.map(function (p) {
      return '<tr><td class="tl name">' + p.name + '</td>' +
        '<td>' + p.share + '%</td>' +
        '<td class="tr">$' + p.spend.toFixed(2) + '</td>' +
        '<td class="tr">' + p.orders + '</td>' +
        '<td class="tr ' + (p.acos > 40 ? 'bad' : (p.acos <= 20 ? 'good' : '')) + '">' + p.acos + '%</td></tr>';
    }).join('');

    var sliders = ['top', 'prod', 'rest'].map(function (k) {
      return '<div class="bidrow sp-bidrow">' +
        '<div class="bidrow-l"><b>' + PLACE_NAME[k] + '</b>' +
          '<span class="mut">早上设的是 +' + APP.l3.bids[k] + '%</span></div>' +
        '<input type="range" min="0" max="100" step="5" value="' + s.bids[k] + '"' +
          ' oninput="APP.l6.setBid(\'' + k + '\', this.value)">' +
        '<span class="bidval" id="b6-' + k + '">+' + s.bids[k] + '%</span></div>';
    }).join('');

    var verdicts = ['top', 'prod', 'rest'].map(function (k) {
      var r = placeVerdict(k, s.bids[k]);
      return frow(r[0], PLACE_NAME[k] + '：早 +' + APP.l3.bids[k] + '% \u2192 现 +' + s.bids[k] + '%', r[1]);
    }).join('');

    panel =
      '<div class="sidepanel-mask" onclick="APP.l6.togglePanel()"></div>' +
      '<div class="sidepanel" data-term="Placement">' +
        '<div class="sidepanel-h">' +
          '<div><b>广告位竞价调整</b>' +
            '<span class="sidepanel-sub">' + (group ? group.name : (camp ? camp.name : '')) + ' \u00B7 近 7 天</span></div>' +
          '<button class="sidepanel-x" onclick="APP.l6.togglePanel()">\u2715</button>' +
        '</div>' +
        '<div class="sidepanel-body">' +
          '<div class="sp-h">广告位今日表现</div>' +
          '<table class="erp-table sp-table"><thead><tr>' +
            '<th class="tl">广告位</th><th>曝光占比</th><th class="tr">花费</th>' +
            '<th class="tr">订单</th><th class="tr">ACOS</th>' +
          '</tr></thead><tbody>' + pRows + '</tbody></table>' +
          '<div class="sp-h" style="margin-top:16px">调整加价</div>' +
          '<p class="sp-tip">滑块里是你<b>早上设的那组值</b>。商品页面 ACOS 只有 12%，却只占 21% 曝光——钱该往哪挪，数据已经说了。</p>' +
          (s.bidApplied ? '' : sliders) +
          (s.bidApplied
            ? verdicts + quote('面试这么说：<b>「广告位不是设一次就完事。早上按经验设，晚上用数据修——哪个位置花的钱多、出的单少，钱就该从那里挪走。」</b>')
            : '<button class="btn primary" style="width:100%;margin-top:14px" onclick="APP.l6.applyBid()">应用调整</button>') +
        '</div>' +
      '</div>';
  }

  /* ---------- 顶部任务栏右侧 ---------- */
  var right = '';
  if (!s.submitted) {
    right = '<button class="btn sm" onclick="APP.l6.submit()">提交诊断</button>';
  } else if (!s.bidApplied) {
    right = '<span class="lv-count">还差一步：进广告组调一次「广告位」</span>';
  } else {
    right = '<button class="btn primary sm" onclick="APP.l6.finish(' + correct + ')">16:30 · 归因 \u2192</button>';
  }

  /* ---------- 底部行动条：别让玩家以为卡关 ---------- */
  var nextBar = '';
  if (s.submitted) {
    if (s.bidApplied) {
      nextBar = '<div class="l6-next">' +
        '<div class="l6-next-l"><b>今天的关键词和广告位都盘完了</b>' +
          '<span>8 个关键词已诊断 · 广告位已按今天的数据调整 · 接下来把这组数据归因</span></div>' +
        '<button class="btn primary big" onclick="APP.l6.finish(' + correct + ')">16:30 · 归因分析 \u2192</button>' +
        '</div>';
    } else {
      nextBar = '<div class="l6-next pending">' +
        '<div class="l6-next-l"><b>还差最后一步：广告位加价</b>' +
          '<span>进任意广告组，点右上角「广告位调整 BID+」，按今天的数据改一次就能下班。</span></div>' +
        '<button class="btn primary big" onclick="APP.l6.gotoPanel()">去调广告位 \u2192</button>' +
        '</div>';
    }
  }

  return `
  <div class="lv">
    ${levelBar('15:00', '逐层看广告数据 —— <b>活动 → 广告组 → 关键词</b>',
      right)}
    ${erpOpen({
      sync: '15:02',
      sub: '广告管理',
      crumb: crumb,
      alert: '<div class="erp-alert warn">近 7 天</div>'
    })}
      <div class="erp-tabs">
        ${tabs}
        <span class="erp-tabs-r">
          ${view === 'groups'
            ? '<span class="bidwrap"><button class="btn sm" onclick="APP.l6.togglePanel()">广告位调整 BID+</button>' +
              (s.bidApplied ? '' : '<i class="att-dot"></i>') + '</span>'
            : '列设置 \u2699'}
        </span>
      </div>
      ${body}
    ${erpClose()}
    ${summary}
    ${nextBar}
    ${panel}
  </div>`;
}

/* ---------------- 18:30 下班 ---------------- */
var TIMELINE = [
  { t: '09:00', d: '巡检前台链接，找出 3 个问题', tag: '链接维护' },
  { t: '09:40', d: '看广告后台，挑出 2 个亏损活动', tag: '广告' },
  { t: '10:00', d: '调预算、调广告位加价', tag: '广告' },
  { t: '10:30', d: '看竞品降价与活动排期', tag: '竞品' },
  { t: '11:00', d: '查活动资格，报上优惠券', tag: '活动' },
  { t: '13:30', d: '合并变体（今天跳过）', tag: 'Listing' },
  { t: '15:00', d: '逐行诊断 8 个关键词', tag: '广告' }
];

function renderOutro() {
  var totalTerms = Object.keys(TERMS).length;
  var lines = [];
  ['l1', 'l2', 'l3', 'l4', 'l5', 'l6'].forEach(function (k) {
    (INTERVIEW[k] || []).forEach(function (x) { lines.push(x); });
  });

  return `
  <div class="outro">
    <div class="outro-hero">
      <div class="outro-time">18:30</div>
      <h1>第一天，结束了。</h1>
      <p>你今天做的事，就是这个岗位的全部日常：<b>看数据 → 找问题 → 做取舍 → 等结果</b>。
        没有一件事是“创意”，全都是判断。</p>
    </div>

    <div class="outro-stats">
      <div class="ostat"><div class="ostat-n">3</div><div class="ostat-l">个链接问题被找出来</div></div>
      <div class="ostat"><div class="ostat-n">3</div><div class="ostat-l">项广告调整被做出</div></div>
      <div class="ostat"><div class="ostat-n">${APP.stats.keywords}<span>/8</span></div>
        <div class="ostat-l">个关键词判断正确</div></div>
      <div class="ostat"><div class="ostat-n">${APP.learned.length}<span>/${totalTerms}</span></div>
        <div class="ostat-l">个术语已解锁</div></div>
    </div>

    <section class="outro-sec">
      <h2>你这一天的时间线</h2>
      <div class="tl">
        ${TIMELINE.map(function (x) {
          return `<div class="tl-row"><span class="tl-t">${x.t}</span><span class="tl-line"></span>
            <span class="tl-d">${x.d}</span><span class="tl-tag">${x.tag}</span></div>`;
        }).join('')}
      </div>
    </section>

    <section class="outro-sec">
      <h2>面试表达练习 · 用自己的话解释这 6 个问题</h2>
      <div class="ammo">
        ${lines.map(function (l, i) {
          return `<div class="ammo-item">
            <div class="ammo-q"><span>Q${i + 1}</span>${l.q}</div>
            <div class="ammo-a">${l.a}</div></div>`;
        }).join('')}
      </div>
    </section>

    <section class="outro-sec">
      <h2>一句话记住这个岗位</h2>
      <div class="outro-quote">
        亚马逊运营不是“上架卖货”，是<b>在有限的预算和时间里，把曝光一步步变成利润</b>。
        每天盯的就三件事：<b>流量进不进来（CTR）、进来买不买（CVR）、买的划不划算（ACOS）</b>。
      </div>
    </section>

    <div class="outro-foot">
      <button class="btn primary" onclick="APP.go()">Day 2 · 从 0 到 1 \u2192</button>
      <button class="btn" onclick="APP.openBook()">打开知识手册（${APP.learned.length}/${totalTerms}）</button>
      <button class="btn" onclick="APP.requestReset()">重走一遍</button>
    </div>
    <div class="outro-fine">Day 1 结束 · 明天：接一个新链接，从调研一路做到上线</div>
  </div>`;
}

;
/* ============================================================
   Day 2 · 从 0 到 1（新品上线）
   ============================================================ */

var D2_BANDS = [
  { id: 'b1', range: '$9 – $13',  n: 22, units: 380, reviews: 210,  rating: 4.1 },
  { id: 'b2', range: '$13 – $15', n: 26, units: 590, reviews: 300,  rating: 4.2 },
  { id: 'b3', range: '$15 – $19', n: 31, units: 640, reviews: 420,  rating: 4.4, best: true },
  { id: 'b4', range: '$19 – $25', n: 14, units: 300, reviews: 890,  rating: 4.4 },
  { id: 'b5', range: '$25 – $35', n: 7,  units: 130, reviews: 1500, rating: 4.5 }
];

var D2_DIFF = [
  { id: 'a', t: '主打“三台设备同时充不掉速”', ok: true,
    fb: '对。差评里出现最多的就是“多口一起充就变慢”，这是真实痛点，而且能讲清楚、能拍出来。差异化的前提是“竞品没解决 + 用户在意”。' },
  { id: 'b', t: '主打“比竞品便宜 2 美元”', ok: false,
    fb: '这不叫差异化，叫同质化竞争。你降价，竞品明天也能降，最后两边都没利润，而且价格战会锁死你后面的活动空间。' },
  { id: 'c', t: '主打“更酷的外观设计”', ok: false,
    fb: '外观不构成决策理由——车载充电器插在点烟器里，用户根本看不见。卖点要落在用户能感知、能验证的地方。' }
];

/* ---------------- 09:30 市场调研 ---------------- */
function renderD2Research() {
  var s = APP.d2r;
  var maxUnits = 640;
  var rows = D2_BANDS.map(function (b) {
    var pct = Math.round(b.units / maxUnits * 100);
    var sel = s.band === b.id;
    var cls = 'clickable' + (sel ? ' row-ok' : '') + (s.band && !sel ? ' muted' : '');
    return '<tr class="' + cls + '" data-term="PriceBand" onclick="APP.d2r.pickBand(\'' + b.id + '\')">' +
      '<td class="tl name">' + b.range + '</td>' +
      '<td class="tr">' + b.n + '</td>' +
      '<td class="tl" style="width:210px"><span class="d2-bar"><i style="width:' +
        Math.round(pct * 1.7) + 'px"></i><em>' + b.units + '</em></span></td>' +
      '<td class="tr ' + (b.reviews > 800 ? 'bad' : '') + '">' + b.reviews + '</td>' +
      '<td class="tr">' + b.rating.toFixed(1) + '</td>' +
      '<td class="tr">' + (sel ? '<span class="drill">\u2713 选它</span>' : '<span class="drill">选这个 \u2192</span>') + '</td>' +
      '</tr>';
  }).join('');

  var band = null;
  for (var i = 0; i < D2_BANDS.length; i++) if (D2_BANDS[i].id === s.band) band = D2_BANDS[i];

  var diffBlock = '';
  if (band) {
    var opts = D2_DIFF.map(function (o) {
      var cls = s.diff === o.id ? (o.ok ? 'ok' : 'no') : '';
      return '<button class="opt ' + cls + '" ' + (s.diff ? 'disabled' : '') +
        ' onclick="APP.d2r.pickDiff(\'' + o.id + '\')"><b>' + o.t + '</b>' +
        (s.diff === o.id ? '<p>' + o.fb + '</p>' : '') + '</button>';
    }).join('');
    diffBlock = '<div class="fbpanel">' +
      (band.best
        ? frow(true, '对，$15 – $19 是最好进的一档',
            '这一档竞品最多（31 个）说明需求集中，平均月销 640 是全榜最高；而平均评论只有 420 条——你想挤进前几名，不至于要先攒两千条评论。高价位那档评论门槛 1500 条，新链接基本没戏；低价位那档月销只有 380，量太小摊不平广告费。')
        : frow(false, '这一档不是最优解',
            '你选的这一档：平均月销 ' + band.units + '，平均评论门槛 ' + band.reviews + '。' +
            (band.units < 500 ? '量偏小，广告费摊不平。' : (band.reviews > 800 ? '评论门槛太高，新链接短期挤不进去。' : '还有更合适的一档。')))) +
      '<h4 style="margin-top:16px">那卖点打什么？看差评</h4>' +
      '<div class="d2-pain">' +
        '<span>充电慢 / 不识别设备 <b>34%</b></span>' +
        '<span>多口同时充会掉速 <b>23%</b></span>' +
        '<span>插头松动 <b>21%</b></span>' +
        '<span>发热明显 <b>12%</b></span>' +
      '</div>' +
      '<div class="opts" style="margin-top:10px">' + opts + '</div>' +
      (s.diff ? quote('面试这么说：<b>「选价格带看三件事——竞品数量、平均月销、评论门槛。销量高但评论门槛低的那一档，才是新链接能进的。」</b>') : '') +
      (s.diff ? '<button class="btn primary" onclick="APP.go()">10:40 · 去定价 \u2192</button>' : '') +
      '</div>';
  }

  return `
  <div class="lv">
    ${levelBar('09:30', '接一个新链接 —— <b>先定打哪个价格带</b>', '')}
    <div class="d2-card">
      <div class="d2-brief">
        <div class="d2-brief-k">新任务</div>
        <h3>车充类目要补一个 SKU，价格带你定</h3>
        <p>产品已经从 BS 榜单抓了 Top 100 的竞品数据。先看分布，决定我们进哪一档、打什么卖点。</p>
      </div>

      <div class="d2-h">价格带分布 · 100 个竞品</div>
      <table class="erp-table">
        <thead><tr>
          <th class="tl">价格带</th><th class="tr">竞品数</th>
          <th class="tl">平均月销</th><th class="tr">平均评论</th><th class="tr">平均评分</th><th class="tr"></th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <div class="erp-foot">点一行选价格带 · 高价位评论门槛高，低价位量小摊不平广告费</div>
    </div>
    ${diffBlock}
  </div>`;
}

/* ---------------- 10:40 定价 ---------------- */
var D2_COSTS = { purchase: 3.20, freight: 0.90, fulfillment: 4.15, commission: 0.15, ads: 0.14 };
function d2Calc(price) {
  var units = Math.round(480 * Math.pow(price / 15.99, -3.4));
  var fixed = D2_COSTS.purchase + D2_COSTS.freight + D2_COSTS.fulfillment;
  var unit = price * (1 - D2_COSTS.commission - D2_COSTS.ads) - fixed;
  return { units: units, unit: unit, total: Math.round(units * unit) };
}

var D2_PRICE_MIN = 11.99;
var D2_PRICE_MAX = 21.99;
function d2PricePercent(price) {
  return (price - D2_PRICE_MIN) / (D2_PRICE_MAX - D2_PRICE_MIN) * 100;
}

function d2BestPrice() {
  var best = { price: D2_PRICE_MIN, total: -Infinity };
  for (var cents = 1199; cents <= 2199; cents += 50) {
    var price = cents / 100, total = d2Calc(price).total;
    if (total > best.total) best = { price: price, total: total };
  }
  return best;
}

function renderD2Price() {
  var s = APP.d2p;
  var c = d2Calc(s.price);

  /* 利润曲线（负数一律压到底部，表示这个价位是亏的） */
  var pts = [];
  var maxP = 1;
  for (var p = D2_PRICE_MIN; p <= D2_PRICE_MAX + 0.001; p += 0.5) {
    var v = Math.max(0, d2Calc(p).total);
    if (v > maxP) maxP = v;
  }
  for (var q = D2_PRICE_MIN; q <= D2_PRICE_MAX + 0.001; q += 0.5) {
    var x = d2PricePercent(q);
    var y = 100 - (Math.max(0, d2Calc(q).total) / maxP) * 100;
    pts.push(x.toFixed(2) + ',' + y.toFixed(2));
  }
  var markX = d2PricePercent(s.price).toFixed(2);
  var xTicks = [D2_PRICE_MIN, 15.99, 19.99, D2_PRICE_MAX].map(function (price) {
    return '<span style="left:' + d2PricePercent(price).toFixed(2) + '%">$' + price.toFixed(2) + '</span>';
  }).join('');

  var result = '';
  if (s.submitted) {
    var best = d2BestPrice();
    var ok = c.total >= best.total * 0.98;
    result = '<div class="fbpanel">' +
      frow(ok, ok ? '定得不错：$' + s.price.toFixed(2) : '这个价格不是利润最优',
        ok
          ? '这个位置月贡献大约 $' + c.total + '，是这条弹性曲线的高点附近。再往上销量掉得太快，再往下单件利润撑不住广告费。'
          : '你定在 $' + s.price.toFixed(2) + '，月贡献约 $' + c.total + '。本题可选价位的最高点约为 $' + best.price.toFixed(2) + '——价格再高，销量掉的速度超过利润涨的速度；再低，单件利润盖不住固定成本。') +
      quote('面试这么说：<b>「定价不是越低越好卖。先算清成本结构，再看价格弹性——本题假定价格越高、需求越少；真实需求曲线需要用市场数据与试价验证。要找的是总利润最大的那个点，不是单价最高的点。」</b>') +
      '<button class="btn primary" onclick="APP.go()">11:20 · 去拆竞品 \u2192</button>' +
      '</div>';
  }

  return `
  <div class="lv">
    ${levelBar('10:40', '定价 —— <b>找到利润最大点，不是卖得最多的点</b>',
      '<span class="lv-count">采购 $' + D2_COSTS.purchase.toFixed(2) + ' · 头程 $' + D2_COSTS.freight.toFixed(2) + ' · FBA $' + D2_COSTS.fulfillment.toFixed(2) + ' · 佣金 ' + Math.round(D2_COSTS.commission * 100) + '% · 广告占商品总销售额 ' + Math.round(D2_COSTS.ads * 100) + '%</span>')}
    <div class="d2-card">
      <div class="d2-price-row">
        <div class="d2-price-main">
          <span class="d2-price-l">你的定价</span>
          <span class="d2-price-v" id="pr-price">$${s.price.toFixed(2)}</span>
        </div>
        <div class="d2-price-stats">
          <div><span>预估月销</span><b id="pr-units">${c.units} 台</b></div>
          <div><span>单件贡献</span><b id="pr-unit">$${c.unit.toFixed(2)}</b></div>
          <div><span>月贡献</span><b id="pr-total">$${c.total}</b></div>
        </div>
      </div>

      <div class="d2-chart">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <polyline points="${pts.join(' ')}" fill="none" stroke="#1677ff"
            stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>
          <line id="pr-marker" x1="${markX}" y1="0" x2="${markX}" y2="100"
            stroke="#f59e0b" stroke-width="2" vector-effect="non-scaling-stroke"/>
        </svg>
        <div class="d2-chart-x">${xTicks}</div>
        <div class="d2-chart-t">纵轴 = 月贡献</div>
      </div>

      <div class="d2-slider">
        <input type="range" min="${D2_PRICE_MIN}" max="${D2_PRICE_MAX}" step="0.5"
          value="${s.price}" ${s.submitted ? 'disabled' : ''}
          aria-label="新品售价（美元）" oninput="APP.d2p.setPrice(this.value)">
        <span class="mut">拖动看看：往右走单价更高但卖得更少</span>
      </div>

      <p class="scenario-note">本题固定成本为 $8.25；广告占比按商品总销售额计。暂不计退货、税费和固定运营支出，因此结果称为贡献。销量随价格变化的曲线是教学假设，不是销量预测。</p>
      ${s.submitted ? '' : '<button class="btn primary" onclick="APP.d2p.submit()">就用这个价</button>'}
    </div>
    ${result}
  </div>`;
}

/* ---------------- 11:20 竞品起量拆解 ---------------- */
var D2_BSR = (function () {
  var a = [];
  for (var d = 0; d < 60; d++) {
    if (d < 30) a.push(4200 - d * 8);
    else if (d === 30) a.push(380);
    else if (d < 38) a.push(900 - (d - 31) * 25);
    else if (d === 38) a.push(520);
    else a.push(700 + (d - 40) * 3);
  }
  return a;
})();

var D2_BSR_AFTER_PROMOTION = D2_BSR.slice(39);
var D2_BSR_RANGE = '#' + Math.min.apply(null, D2_BSR_AFTER_PROMOTION) + ' 至 #' + Math.max.apply(null, D2_BSR_AFTER_PROMOTION);

var D2_Q1 = {
  q: 'TurboCharge 从 #4200 一度升到 #380。结合图上标注，当前能确认什么？',
  opts: [
    { id: 'a', t: '排名跳升与秒杀时点重合，广告作用仍需核对', ok: true,
      fb: '对。第 31 天排名升到 #380，第 39 天再次改善，与图上标注的促销时间重合。第 40 至 60 天的排名在 ' + D2_BSR_RANGE + ' 之间。广告是否帮助稳住排名，还需核对投放和归因订单。' },
    { id: 'b', t: '评论增长足以证明排名由自然销量带动', ok: false,
      fb: '第 31 天排名跳升，与促销事件重合。排名曲线不能单独证明是自然增长，也不能仅凭斜率确定哪项操作产生了效果。' },
    { id: 'c', t: '排名突变说明存在站外违规交易', ok: false,
      fb: '单凭排名和评论走势不能判断是否存在违规交易。先对照已知活动时点，再核对订单和广告数据。' }
  ]
};

var D2_Q2 = {
  q: '如果想检验本题的活动与广告方案，第一步该做什么？',
  opts: [
    { id: 'a', t: '先核对活动资格、库存和利润，再设广告测试预算', ok: true,
      fb: '对。先核对活动资格、库存、费用和利润，再单独记录活动期间和活动后的广告数据，以便检验广告是否起到承接作用。' },
    { id: 'b', t: '先把广告预算翻倍，把排名推上去', ok: false,
      fb: '先翻倍预算会多花钱，却不能验证活动和广告各自的效果。应先定观察窗口和预算上限，再按同一口径记录结果。' },
    { id: 'c', t: '直接降价到竞品的一半，用价格换排名', ok: false,
      fb: '降价会改变本题原有条件，也可能影响单件利润和后续活动参考价。先核对规则和利润，避免同时改变过多变量。' }
  ]
};

function renderD2Comp() {
  var s = APP.d2c;

  var minB = 300, maxB = 4400;
  var pts = D2_BSR.map(function (v, i) {
    var x = (i / (D2_BSR.length - 1)) * 100;
    var y = (v - minB) / (maxB - minB) * 100;
    return x.toFixed(2) + ',' + y.toFixed(2);
  }).join(' ');

  function opts(q, picked, handler) {
    return q.opts.map(function (o) {
      var cls = picked === o.id ? (o.ok ? 'ok' : 'no') : '';
      return '<button class="opt ' + cls + '" ' + (picked ? 'disabled' : '') +
        ' onclick="' + handler + '(\'' + o.id + '\')"><b>' + o.t + '</b>' +
        (picked === o.id ? '<p>' + o.fb + '</p>' : '') + '</button>';
    }).join('');
  }

  return `
  <div class="lv">
    ${levelBar('11:20', '拆一个竞品的起量过程 —— <b>看曲线反推打法</b>', '')}
    <div class="d2-card">
      <div class="d2-h">TurboCharge 65W · 近 60 天 BSR &amp; 评论</div>
      <div class="d2-chart tall">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          ${[0, 25, 50, 75, 100].map(function (v) {
            return '<line x1="0" y1="' + v + '" x2="100" y2="' + v + '" stroke="#eef1f5" vector-effect="non-scaling-stroke"/>';
          }).join('')}
          <polyline points="${pts}" fill="none" stroke="#ef4444" stroke-width="2.5"
            vector-effect="non-scaling-stroke" stroke-linejoin="round"/>
          <line x1="${30 / 59 * 100}" y1="0" x2="${30 / 59 * 100}" y2="100"
            stroke="#f59e0b" stroke-dasharray="4 3" vector-effect="non-scaling-stroke"/>
          <line x1="${38 / 59 * 100}" y1="0" x2="${38 / 59 * 100}" y2="100"
            stroke="#8b5cf6" stroke-dasharray="4 3" vector-effect="non-scaling-stroke"/>
        </svg>
        <div class="d2-chart-tag" style="left:${30 / 59 * 100}%">秒杀</div>
        <div class="d2-chart-tag" style="left:${38 / 59 * 100}%;background:#8b5cf6">7天促销</div>
        <div class="d2-chart-x">${[1, 20, 40, D2_BSR.length].map(function (day) {
          var position = (day - 1) / (D2_BSR.length - 1) * 100;
          return '<span style="left:' + position + '%">第 ' + day + ' 天</span>';
        }).join('')}</div>
        <div class="d2-chart-t">纵轴越往上 = 排名越差（BSR 数字越大）</div>
      </div>

      <div class="d2-facts">
        <span>评论：180 \u2192 720 条</span>
        <span>第 40 至 60 天：${D2_BSR_RANGE}</span>
        <span>售价全程没变（$21.99）</span>
      </div>

      <p class="mut">每题选择后会显示解析，本次选择不能更改。</p>
      <div class="d2-h">第 1 问</div>
      <div class="opts">${opts(D2_Q1, s.q1, 'APP.d2c.pick1')}</div>

      ${s.q1 ? '<div class="d2-h" style="margin-top:16px">第 2 问</div><div class="opts">' +
        opts(D2_Q2, s.q2, 'APP.d2c.pick2') + '</div>' : ''}
    </div>

    ${s.q2 ? '<div class="fbpanel">' +
      quote('面试这么说：<b>「我先把排名变化和已知活动时点对齐，再看活动后能否维持。排名与评论只能提供线索。要判断广告是否帮助维持排名，还得核对同周期的广告花费、归因订单和总销量。」</b>') +
      '<button class="btn primary" onclick="APP.go()">13:30 · 去做词表 \u2192</button></div>' : ''}
  </div>`;
}

/* ---------------- 13:30 广告词表 ---------------- */
var D2_WCYCLE = ['未分配', '大词', '精准词', '长尾词', '竞品词', '否定'];

var D2_WORDS = [
  { w: 'car charger', ans: '大词', why: '类目词根，搜索量最大也最贵。用来占位，不指望它出单。' },
  { w: 'usb c car charger', ans: '大词', why: '还是类目级别的词，竞争一样激烈。' },
  { w: '65w car charger', ans: '精准词', why: '带功率，意图明确。这是你的核心出单词。' },
  { w: 'car charger fast charging', ans: '精准词', why: '带核心卖点（快充），转化意图强。' },
  { w: 'car charger for iphone 15', ans: '长尾词', why: '机型长尾，竞争小、转化高，新链接的订单先来自这里。' },
  { w: 'car charger for samsung s24', ans: '长尾词', why: '同上，机型长尾。' },
  { w: '3 port car charger', ans: '长尾词', why: '带规格的长尾，正好对上你的差异化卖点。' },
  { w: 'anker car charger', ans: '竞品词', why: '竞品品牌词，能抢流量但转化低、ACOS 高，试探性投。' },
  { w: 'baseus car charger', ans: '竞品词', why: '同上，竞品品牌词。' },
  { w: 'free car charger', ans: '否定', why: '搜“free”的人不会买，纯烧钱。' },
  { w: 'car charger wholesale', ans: '否定', why: '批发意图，跟零售买家不是一个人。' },
  { w: 'car charger replacement parts', ans: '否定', why: '找配件的，不是买整机的。' }
];

function renderD2Words() {
  var s = APP.d2w;
  var correct = 0;
  var rows = D2_WORDS.map(function (r, i) {
    var lb = s.labels[i] || '未分配';
    var isRight = lb === r.ans;
    if (s.submitted && isRight) correct++;
    var cls = lb === '未分配' ? '' : (lb === '大词' ? 'w-head' : lb === '精准词' ? 'w-exact'
      : lb === '长尾词' ? 'w-long' : lb === '竞品词' ? 'w-rival' : 'w-neg');
    return '<tr class="' + (s.submitted ? (isRight ? 'row-ok' : 'row-no') : '') + '">' +
      '<td class="tl name">' + r.w + '</td>' +
      '<td><button class="tagbtn ' + cls + '" ' + (s.submitted ? 'disabled' : '') +
        ' onclick="APP.d2w.cycle(' + i + ')">' + escapeTraining(lb) + (s.submitted ? '' : '<i>\u21BB</i>') + '</button></td>' +
      (s.submitted ? '<td class="tl why">' + (isRight ? '<b class="good">\u2713 </b>' : '<b class="bad">\u2717 应为「' + r.ans + '」\u00B7</b> ') + r.why + '</td>' : '') +
      '</tr>';
  }).join('');

  var sum = '';
  if (s.submitted) {
    sum = '<div class="fbpanel"><h4>你分对了 ' + correct + '/12</h4>' +
      '<div class="quad">' +
        '<div class="quad-i g"><b data-term="HeadTerm">大词</b><span>占位用。流量最大、最贵，新链接别拿它当主战场。</span></div>' +
        '<div class="quad-i y"><b>精准词</b><span>带规格/卖点，转化最好，是预算的主要去向。</span></div>' +
        '<div class="quad-i o"><b data-term="LongTail">长尾词</b><span>机型、场景长尾。新链接的订单先从这里来。</span></div>' +
        '<div class="quad-i r"><b data-term="RivalTerm">竞品词</b><span>抢流量用，转化低、ACOS 高，预算够了再试探。</span></div>' +
      '</div>' +
      quote('面试这么说：<b>「词表要按意图分层，一个广告活动只放一类词。全塞在一起，预算会被大词吃光，长尾词根本跑不出来。」</b>') +
      '<button class="btn primary" onclick="APP.go()">14:40 · 去写 Listing \u2192</button></div>';
  }

  return `
  <div class="lv">
    ${levelBar('13:30', '把抓来的词分组 —— <b>点右边的标签循环切换</b>',
      s.submitted ? '<span class="lv-count">' + correct + '/12 分对了</span>'
        : '<button class="btn sm" onclick="APP.d2w.submit()">提交词表</button>')}
    <div class="d2-card" data-term="HeadTerm">
      <div class="d2-h">SIF 抓取的 12 个词</div>
      <table class="erp-table d2-narrow">
        <thead><tr>
          <th class="tl">关键词</th><th>你的分组</th>
          ${s.submitted ? '<th class="tl">为什么</th>' : ''}
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <div class="erp-foot">点击标签循环：未分配 \u2192 大词 \u2192 精准词 \u2192 长尾词 \u2192 竞品词 \u2192 否定</div>
    </div>
    ${sum}
  </div>`;
}

/* ---------------- 14:40 Listing 编写 ---------------- */
var D2_BANNED = /(?:^|[^a-z0-9])(?:best|#1|no\.1|cheapest|guarantee|fda)(?=$|[^a-z0-9])/i;

/* 标题的七段结构（参考《标题五行——述句》）：
   品牌词 + 主关键词 + 核心属性词 + 关键功能 + 长尾/设备词 + 合规 + 长度 */
function d2CheckTitle(t) {
  var low = t.toLowerCase();
  return [
    { k: 'brand', seg: '品牌词', ok: /^voltpeak/i.test(t.trim()), t: '开头是品牌词 VOLTPEAK' },
    { k: 'core', seg: '主关键词', ok: low.indexOf('car charger') >= 0, t: '包含主关键词 car charger' },
    { k: 'spec', seg: '核心属性词', ok: /65w|3-port|3 port|usb-c/.test(low), t: '包含核心属性（65W / 3-Port / USB-C）' },
    { k: 'func', seg: '关键功能', ok: /fast charging|pd|qc/.test(low), t: '包含关键功能（Fast Charging / PD / QC）' },
    { k: 'device', seg: '长尾+设备词', ok: /iphone|samsung|ipad|galaxy/.test(low), t: '包含兼容设备（iPhone / Samsung / iPad）' },
    { k: 'safe', seg: '用词初筛', ok: t.trim().length > 0 && !D2_BANNED.test(t), t: '未发现本练习的风险用词（不能替代平台审核）' },
    { k: 'len', seg: '长度', ok: t.trim().length > 0 && t.trim().length <= 180, t: '本练习长度 ≤ 180 个字符（当前 ' + t.trim().length + '）' }
  ];
}

/* 五点：每条 = 全大写卖点短语 + 破折号 + 一句展开 */
var D2_BULLETS = [
  { body: 'Charge a laptop and two phones at the same time without slowing down.', ans: 'b1' },
  { body: 'USB-C PD 45W + USB-C 20W + USB-A QC 3.0 auto-detect your device.', ans: 'b2' },
  { body: 'Fits flush in the socket — no wobble, no blocking the gear shift.', ans: 'b3' },
  { body: 'Over-current, over-voltage and over-heat protection built in.', ans: 'b4' },
  { body: 'Worry-free replacement within 18 months, ships from US warehouse.', ans: 'b5' }
];

var D2_WORDS_POOL = [
  { id: 'b1', t: '65W TOTAL OUTPUT', why: '第一条讲“是什么、有多强”——总功率是买家最先看的。' },
  { id: 'b2', t: '3 PORTS, 3 PROTOCOLS', why: '第二条讲接口和协议，解决“能不能充我的设备”。' },
  { id: 'b3', t: 'FLUSH & COMPACT DESIGN', why: '第三条讲体积和安装，解决“装上去会不会挡事”。' },
  { id: 'b4', t: 'SMART CHIP PROTECTION', why: '第四条讲安全，这是车载充电器的高频顾虑。' },
  { id: 'b5', t: '18-MONTH WORRY-FREE WARRANTY', why: '第五条讲售后，降低下单风险。' },
  { id: 'x1', t: 'BEST CAR CHARGER EVER', why: '“BEST”是绝对化用语，属于违禁词，而且毫无信息量。' },
  { id: 'x2', t: 'FREE SHIPPING WORLDWIDE', why: '运费不是产品卖点，平台政策也不允许随便承诺。' },
  { id: 'x3', t: 'AVAILABLE IN 4 COLORS', why: '颜色是变体信息，不该占用五点里的一条。' }
];

function d2Word(id) {
  for (var i = 0; i < D2_WORDS_POOL.length; i++) {
    if (D2_WORDS_POOL[i].id === id) return D2_WORDS_POOL[i];
  }
  return null;
}

function renderD2Listing() {
  var s = APP.d2l;
  var checks = d2CheckTitle(s.title);
  var passed = checks.filter(function (c) { return c.ok; }).length;

  var list = checks.map(function (c) {
    return '<div class="d2-check ' + (c.ok ? 'ok' : '') + '" id="ck-' + c.k + '">' +
      '<span>' + (c.ok ? '\u2713' : '\u25CB') + '</span>' + c.t + '</div>';
  }).join('');

  /* ---------- 五点填词 ---------- */
  var filledCount = 0;
  var rows = D2_BULLETS.map(function (b, i) {
    var wid = s.slots[i];
    var w = wid ? d2Word(wid) : null;
    if (w) filledCount++;
    var state = s.submitted ? (wid === b.ans ? 'ok' : 'no') : '';
    return '<div class="bl-row ' + state + '">' +
      '<div class="bl-slot' + (s.sel === i ? ' sel' : '') + (w ? ' filled' : '') + '"' +
        ' onclick="APP.d2l.pickSlot(' + i + ')">' + (w ? w.t : '点这里放入卖点标题') + '</div>' +
      '<div class="bl-body"><span class="bl-dash">—</span>' + b.body + '</div>' +
      (s.submitted
        ? '<div class="bl-fb">' + (wid === b.ans
            ? '\u2713 ' + (w ? w.why : '')
            : '\u2717 应该是「' + d2Word(b.ans).t + '」——' + d2Word(b.ans).why) + '</div>'
        : '') +
      '</div>';
  }).join('');

  var bank = D2_WORDS_POOL.map(function (w) {
    var used = false;
    for (var k in s.slots) if (s.slots[k] === w.id) used = true;
    return '<button class="bl-word' + (used ? ' used' : '') + '"' + (s.submitted ? ' disabled' : '') +
      ' onclick="APP.d2l.fill(\'' + w.id + '\')">' + w.t + '</button>';
  }).join('');

  var canSubmit = s.title.trim().length > 0 && filledCount === D2_BULLETS.length;

  var result = '';
  if (s.submitted) {
    var bulletOk = 0;
    D2_BULLETS.forEach(function (b, i) { if (s.slots[i] === b.ans) bulletOk++; });

    result = '<div class="fbpanel">' +
      (passed === checks.length && bulletOk === D2_BULLETS.length
        ? frow(true, '完成本练习的结构检查', '已完成本练习的结构检查。上架前仍需核实参数、图片、兼容性和对应类目规则；自动关键词检查不等于审核通过。')
        : frow(false, '还有要改的地方', '标题 ' + passed + '/7 段到位，五点 ' + bulletOk + '/5 条放对。下面逐条看。')) +
      '<h4 style="margin-top:14px">标题结构拆解：' + passed + '/' + checks.length + ' 段到位</h4>' +
      checks.map(function (c) {
        return '<div class="frow ' + (c.ok ? 'ok' : 'no') + '" style="padding:5px 0">' +
          '<span class="fi">' + (c.ok ? '\u2713' : '\u2717') + '</span>' +
          '<b>' + c.seg + '</b><p>' + c.t + '</p></div>';
      }).join('') +
      '<h4 style="margin-top:16px">五点：' + bulletOk + '/5 条放对</h4>' +
      '<div class="d2-ref"><b>参考结构（本题虚构商品）</b><br>' +
        'VOLTPEAK 65W USB-C Car Charger, 3-Port Fast Charging Adapter with PD for iPhone and Samsung' +
        '<br><span class="mut">品牌词 → 主关键词 → 核心属性 → 关键功能 → 长尾词 → 泛词 → 兼容设备词</span></div>' +
      quote('五点这样组织：<b>「本题每条五点 = 简短卖点短语 + 破折号 + 一句人话。五条要覆盖五个不同卖点，不是把同一件事说五遍；上架前核对用词、参数与适用类目规则。」</b>') +
      '<button class="btn primary" onclick="APP.go()">16:10 · 去合并变体 \u2192</button></div>';
  }

  return `
  <div class="lv">
    ${levelBar('14:40', '写标题和五点 —— <b>标题边写边看检查项，五点把卖点标题填进去</b>',
      s.submitted ? '<span class="lv-count">已提交</span>' : '')}

    <div class="d2-card" data-term="Embed">
      <div class="d2-h">商品标题 · 七段结构</div>
      <p class="mut">提交后会显示各项反馈，本次标题与五点不能再编辑。</p>
      <label for="d2-title" class="field-label">写下商品标题</label><input class="d2-input" id="d2-title" maxlength="300" value="${escapeTraining(s.title)}"
        ${s.submitted ? 'disabled' : ''}
        placeholder="VOLTPEAK 65W USB-C Car Charger, 3-Port Fast Charging for iPhone 15"
        oninput="APP.d2l.typing(this.value)">
      <div class="d2-checks" data-term="Banned">${list}</div>
    </div>

    <div class="d2-card">
      <div class="d2-h">五点描述 · 填词</div>
      <div class="bl-rule">
        本题写法：每条 = <b>简短卖点短语</b> + 破折号 + 一句展开；5 条要覆盖 <b>5 个不同卖点</b>；不能出现绝对化用语。
        <br><span class="mut">先点一个空位，再点下面的词。</span>
      </div>
      <div class="bl-list">${rows}</div>
      <div class="bl-bank">${bank}</div>
      ${s.submitted ? '' : '<button class="btn primary" style="margin-top:16px" ' + (canSubmit ? '' : 'disabled') +
        ' id="listing-submit" onclick="APP.d2l.submit()">提交 Listing（五点 ' + filledCount + '/' + D2_BULLETS.length + '）</button>'}
    </div>

    ${result}
  </div>`;
}

/* ---------------- 16:10 合并变体 ---------------- */
var D2_SKUS = [
  { sku: 'VP-CC65', name: '65W 三合一车充', ans: '父体',
    why: 'VP-CC65 没有颜色后缀，它是新建的父体——只用来当“壳”，不卖货、没库存、也不承接流量。' },
  { sku: 'VP-CC65-BLK', name: '65W 三合一车充 · 黑色', ans: '子体',
    why: '黑色是真正在卖的那个 SKU，挂在父体下面。' },
  { sku: 'VP-CC65-WHT', name: '65W 三合一车充 · 白色', ans: '子体',
    why: '同款不同颜色，标准变体，和黑色共享评论。' },
  { sku: 'VP-CC65-NVY', name: '65W 三合一车充 · 深蓝', ans: '子体',
    why: '同上，颜色变体。' },
  { sku: 'VP-CBL-C2C', name: 'USB-C to USB-C 数据线 1m', ans: '不合并',
    why: '这是另一个产品，不是颜色/规格变体。合进来就是滥用变体，会被强制拆分。' }
];

var D2_VROLE = ['未设置', '父体', '子体', '不合并'];

function renderD2Variation() {
  var s = APP.d2v;
  var correct = 0;
  var rows = D2_SKUS.map(function (r, i) {
    var role = s.roles[i] || '未设置';
    var isRight = role === r.ans;
    if (s.submitted && isRight) correct++;
    var cls = role === '父体' ? 'up' : (role === '子体' ? 'down' : (role === '不合并' ? 'neg' : ''));
    return '<tr class="' + (s.submitted ? (isRight ? 'row-ok' : 'row-no') : '') + '">' +
      '<td class="tl"><b>' + r.sku + '</b></td>' +
      '<td class="tl">' + r.name + '</td>' +
      '<td><button class="tagbtn ' + cls + '" ' + (s.submitted ? 'disabled' : '') +
        ' onclick="APP.d2v.cycle(' + i + ')">' + escapeTraining(role) + (s.submitted ? '' : '<i>\u21BB</i>') + '</button></td>' +
      (s.submitted ? '<td class="tl why">' + (isRight ? '<b class="good">\u2713 </b>' : '<b class="bad">\u2717 应为「' + r.ans + '」\u00B7</b> ') + r.why + '</td>' : '') +
      '</tr>';
  }).join('');

  var rep = '';
  if (s.submitted) {
    rep = '<div class="fbpanel">' +
      '<h4>合并结果：' + correct + '/' + D2_SKUS.length + ' 正确</h4>' +
      (correct === D2_SKUS.length
        ? frow(true, '合并正确', '父体用一个新建的 VP-CC65 当壳，三个颜色挂在它下面——评论和销量会合并计算，新链接能直接继承老链接的评论基础。数据线单独留着，不该合。')
        : frow(false, '有一处要改', '记住两条：父体是单独创建的壳 SKU，不是拿某个颜色顶上去；同一个产品的不同颜色才能当子体，不同产品绝对不能合。')) +
      quote('面试这么说：<b>「合并变体的边界很清楚——先建一个父体当壳，再把同一款产品的不同颜色挂上去。把支架和数据线合成一个变体，就是滥用变体，会被强制拆分甚至影响账号。」</b>') +
      '<button class="btn primary" onclick="APP.go()">18:30 · 下班 \u2192</button></div>';
  }

  return `
  <div class="lv">
    ${levelBar('16:10', '把同款的颜色合成变体 —— <b>但有个不该合的</b>',
      s.submitted ? '<span class="lv-count">' + correct + '/' + D2_SKUS.length + ' 正确</span>'
        : '<button class="btn sm" onclick="APP.d2v.submit()">提交合并方案</button>')}
    <div class="d2-card" data-term="VarTheme">
      <div class="d2-h">待处理的 SKU</div>
      <table class="erp-table d2-mid">
        <thead><tr>
          <th class="tl">SKU</th><th class="tl">商品</th><th>你的设置</th>
          ${s.submitted ? '<th class="tl">为什么</th>' : ''}
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <div class="erp-foot">点击循环：未设置 \u2192 父体 \u2192 子体 \u2192 不合并</div>
    </div>
    ${rep}
  </div>`;
}

/* ---------------- 18:30 Day 2 小结 ---------------- */
function renderD2Outro() {
  return `
  <div class="outro">
    <div class="outro-hero">
      <div class="outro-time">18:30</div>
      <h1>Day 2 结束，链接上线了。</h1>
      <p>昨天你在守一条老链接，今天你把一个新链接从零做到了能上架：
        <b>定价格带 → 定价 → 拆竞品 → 搭词表 → 写标题 → 合并变体</b>。</p>
    </div>

    <div class="outro-stats">
      <div class="ostat"><div class="ostat-n">$15–19</div><div class="ostat-l">你选的价格带</div></div>
      <div class="ostat"><div class="ostat-n">$18–20</div><div class="ostat-l">利润最优定价区间</div></div>
      <div class="ostat"><div class="ostat-n">12</div><div class="ostat-l">个词分进 5 类</div></div>
      <div class="ostat"><div class="ostat-n">3+1</div><div class="ostat-l">3 个颜色合成变体、1 个不合并</div></div>
    </div>

    <section class="outro-sec">
      <h2>这两天你其实在做同一件事</h2>
      <div class="outro-quote">
        Day 1 你是在<b>已经跑起来的东西上做取舍</b>——砍哪个活动、报哪场活动、否哪个词。<br>
        Day 2 你是在<b>从零搭一套东西</b>——定价格带、定价、搭词表、写标题。<br>
        本质是同一个循环：<b>看数据 → 做判断 → 等结果 → 用结果修正判断</b>。
      </div>
    </section>

    <section class="outro-sec">
      <h2>明天</h2>
      <div class="timeline-note">
        Day 3 不干活了——把这两天做过的判断，变成面试时能说出口的话。
        会有一轮<b>故障诊断</b>、一次<b>模拟面试</b>，最后出一份你自己的<b>岗位认知报告</b>。
      </div>
    </section>

    <div class="outro-foot">
      <button class="btn primary" onclick="APP.openBook()">打开知识手册</button>
      <button class="btn" onclick="APP.requestReset()">从第一天重来</button>
    </div>
    <div class="outro-fine">Day 3 · 复盘与面试 —— 建设中</div>
  </div>`;
}

;
/* ============================================================
   Day 1 · 16:30 归因分析（材料 1《广告归因分析》的七步框架）
   ============================================================ */

var ATTR_DATA = [
  { k: '广告花费',   a: '$163.80', b: '$142.10', d: '-13%',    bad: false },
  { k: '广告销售额', a: '$306.00', b: '$172.00', d: '-44%',    bad: true },
  { k: 'ACOS',       a: '53.5%',   b: '82.6%',   d: '+29.1pt', bad: true },
  { k: '广告订单',   a: '15',      b: '8',       d: '-47%',    bad: true },
  { k: '曝光',       a: '42,800',  b: '34,600',  d: '-19%',    bad: true },
  { k: '点击',       a: '180',     b: '138',     d: '-23%',    bad: true },
  { k: 'CTR',        a: '0.42%',   b: '0.40%',   d: '-0.02pt', bad: false },
  { k: 'CPC',        a: '$0.91',   b: '$1.03',   d: '+13%',    bad: true },
  { k: 'CVR',        a: '8.3%',    b: '5.8%',    d: '-2.5pt',  bad: true },
  { k: '总销量',     a: '42',      b: '31',      d: '-26%',    bad: true },
  { k: '自然订单',   a: '27',      b: '23',      d: '-15%',    bad: true },
  { k: '广告订单占比', a: '35.7%', b: '25.8%', d: '-9.9pt', bad: false }
];

var ATTR_STEPS = [
  {
    title: '先确认广告目的',
    q: 'SP-Manual-核心词-US 这个活动，主要目的是什么？',
    opts: [
      { id: 'a', t: '抢竞品流量', ok: false,
        fb: '抢竞品流量应该用 ASIN 定位或类目投放，而且看的是"具体竞品详情页的转化率和抢量价值"，不是这个结构。' },
      { id: 'b', t: '推核心词的自然排名', ok: true,
        fb: '对。精准关键词、单独预算、单词可控——这是典型的"推自然排名"结构。不同目的看不同指标：推排名要看核心词自然位和出单，不能只盯 ACOS。' },
      { id: 'c', t: '品牌曝光', ok: false,
        fb: '品牌曝光是 SB 和 SD 的活。SP 精准词是效果型广告，不是拿来做认知的。' }
    ],
    note: '目的 = 推核心词自然排名'
  },
  {
    title: '看整体有没有变化',
    q: '这组数据属于哪种情况？',
    opts: [
      { id: 'a', t: '只是广告效率变差，整体销量没受影响', ok: false,
        fb: '总销量从 42 掉到 31（-26%），自然订单也从 27 掉到 23。不是"只有广告变差"。' },
      { id: 'b', t: '广告和整体销量同时变差', ok: true,
        fb: '对。广告订单 15→8、总销量 42→31、自然单也掉了——这是"广告和整体销量同时下降"，比单纯效率变差更严重。反过来说，如果只有 ACOS 涨、总销量和自然单还在涨，那可能只是放量成本，不用急着压广告。' },
      { id: 'c', t: '只是缩量，不是真变差', ok: false,
        fb: '缩量的特征是"点击和订单大幅缩水，但 ACOS 反而下降"。这里 ACOS 从 53.5% 冲到 82.6%，是变差不是缩量。' }
    ],
    note: '范围 = 广告与整体同时变差'
  },
  {
    title: '拆流量端：曝光 → 点击',
    q: '曝光 -19%、CTR 基本没动、CPC +13%。先怀疑哪里？',
    opts: [
      { id: 'a', t: '主图或价格出了问题', ok: false,
        fb: '如果主图或价格出问题，最先掉的是 CTR——"看到了但不想点"。这里 CTR 从 0.42% 到 0.40%，几乎没动。' },
      { id: 'b', t: '问题在"能不能被看见"：查预算、竞价、Buy Box', ok: true,
        fb: '对。CTR 没掉说明"看到的人还是愿意点"，门内没问题；曝光掉了说明门外没人路过——优先查预算是不是下午就烧完了、竞价是不是被竞争压下去、购物车还在不在。' },
      { id: 'c', t: 'CPC 涨了，先把竞价降下来', ok: false,
        fb: '危险。CPC 涨 13% 是竞争变贵的结果，你降竞价会把曝光压得更低——本来就已经掉了 19%。' }
    ],
    note: '流量端 = 曝光缩水，CTR 正常'
  },
  {
    title: '拆转化端：点击 → 订单',
    q: 'CPC 涨了 13%，但 CVR 从 8.3% 掉到 5.8%。先怀疑什么？',
    opts: [
      { id: 'a', t: 'CPC 太贵，先把出价压下去', ok: false,
        fb: 'CPC 只涨 13%，CVR 掉了 30%。ACOS ≈ CPC ÷ (CVR × 客单价)——分子只涨一点，分母塌了一大截，主因不在 CPC。' },
      { id: 'b', t: '进来的人变了，或者页面接不住', ok: true,
        fb: '对。CVR 掉了近三分之一，只有两种可能：一是流量变得不精准（进来的人本来就不想买），二是 Listing 承接不住（价格、评分、竞品变了）。下一步必须下钻到搜索词和广告位。' },
      { id: 'c', t: '预算不够导致流量少', ok: false,
        fb: '预算不足影响的是曝光和点击，不会让"点进来的人"变得不买。CVR 是转化环节的事。' }
    ],
    note: '转化端 = CVR 大幅下滑，不是 CPC 的锅'
  },
  {
    title: '下钻到广告位',
    q: '商品页面的 ACOS 从 12% 恶化到 118%，曝光占比也从 21% 涨到 34%。这说明什么？',
    opts: [
      { id: 'a', t: '商品页面流量便宜，占比变高是好事', ok: false,
        fb: '流量便宜不等于划算。ACOS 118% 意味着在那里花 1 块钱只能带回 0.85 块销售额，是净亏。' },
      { id: 'b', t: '预算被推到了转化最差的位置，该下调这个地方的位置加价', ok: true,
        fb: '对。位置加价是"放大器"——你早上给商品页面 +20%，系统就把钱往那儿推；可它承接不住，结果就是同样的钱买了更差的流量。' },
      { id: 'c', t: '直接关掉商品页面', ok: false,
        fb: '太急了。商品页面还有 12% ACOS 的历史，说明它本身能出单，问题是加价太高、进来的位置太杂。先降加价观察，别一刀切。' }
    ],
    note: '下钻 = 商品页面加价过高，把预算推到差流量'
  },
  {
    title: '写成一句归因结论',
    q: '下面三句，哪一句是合格的归因结论？',
    opts: [
      { id: 'a', t: '近 7 天 ACOS 从 53.5% 涨到 82.6%，因为转化率下降了。',
        ok: false,
        fb: '这是最典型的偷懒结论。CVR 为什么下降？谁导致的？下一步做什么？一个都没说，而且把相关性当成了因果。' },
      { id: 'b', t: '近 7 天 ACOS 由 53.5% 升至 82.6%，主因是 CVR 从 8.3% 降到 5.8%（CPC 涨约 13%，也有贡献，但不是唯一因素）；同期曝光下降 19%、CTR 基本持平，说明展示端也在收缩。下钻显示核心精准词转化稳定，恶化集中在商品页面广告位（ACOS 12%→118%，曝光占比 21%→34%）。初步判断是位置加价把预算推给了低效流量，而非 Listing 整体承接能力下降。建议先下调商品页面加价、否定新增低效词，暂不整体降核心词竞价。',
        ok: true,
        fb: '对。这就是标准的归因结论：事实 → 拆解 → 下钻 → 初步判断 → 具体动作。注意它用了"初步判断"而不是"因为所以"——后台的"广告归因"只代表订单被算给谁，不等于证明某次调整导致了结果变化。' },
      { id: 'c', t: 'ACOS 升高说明广告投手能力不行，建议把广告全部关掉重建。',
        ok: false,
        fb: '这是把结果当原因，而且结论直接跳到"关掉重建"。专业判断一定是可验证、可回滚的。' }
    ],
    note: '结论 = 事实 + 拆解 + 下钻 + 初步判断 + 动作'
  }
];

function renderAttribution() {
  var s = APP.attr;
  var i = Math.min(s.step, ATTR_STEPS.length - 1);
  var st = ATTR_STEPS[i];
  var picked = s.picks[i] || null;
  var chosen = null;
  for (var k = 0; k < st.opts.length; k++) if (st.opts[k].id === picked) chosen = st.opts[k];

  var rows = ATTR_DATA.map(function (r) {
    return '<tr>' +
      '<td class="tl name">' + r.k + '</td>' +
      '<td class="tr">' + r.a + '</td>' +
      '<td class="tr">' + r.b + '</td>' +
      '<td class="tr ' + (r.bad ? 'bad' : '') + '">' + r.d + '</td>' +
      '</tr>';
  }).join('');

  var dots = ATTR_STEPS.map(function (_, n) {
    var cls = n < i ? 'done' : (n === i ? 'on' : '');
    return '<span class="attr-dot ' + cls + '">' + (n + 1) + '</span>';
  }).join('');

  var opts = st.opts.map(function (o) {
    var cls = picked === o.id ? (o.ok ? 'ok' : 'no') : '';
    return '<button class="opt ' + cls + '" ' + (picked ? 'disabled' : '') +
      ' onclick="APP.attr.pick(' + i + ', \'' + o.id + '\')"><b>' + o.t + '</b>' +
      (picked === o.id ? '<p>' + o.fb + '</p>' : '') + '</button>';
  }).join('');

  var notes = '';
  for (var n = 0; n < i; n++) {
    notes += '<div class="attr-note-row"><span>' + (n + 1) + '</span>' + ATTR_STEPS[n].note + '</div>';
  }

  var isLast = i === ATTR_STEPS.length - 1;
  var nextBtn = '';
  if (picked) {
    if (chosen && !chosen.ok) {
      /* 选错不往前走，让玩家重新选 */
      nextBtn = '<button class="btn" onclick="APP.attr.retry(' + i + ')">\u21BA 重新选一个</button>';
    } else if (!isLast) {
      nextBtn = '<button class="btn primary" onclick="APP.attr.next()">下一步 \u2192</button>';
    } else {
      nextBtn = quote('面试这么说：<b>「ACOS 变差先别急着降价。先看是流量端的问题还是转化端的问题——CTR 没掉说明门外正常，CVR 掉了才是门内的事。再下钻到广告位和搜索词，找到是哪个位置、哪个词在拖，最后才动刀。」</b>') +
        '<button class="btn primary" onclick="APP.go()">18:30 · 下班 \u2192</button>';
    }
  }

  return `
  <div class="lv">
    ${levelBar('16:30', '把这组数据归因 —— <b>一步一步来，别跳步</b>',
      '<span class="lv-count">第 ' + (i + 1) + ' / ' + ATTR_STEPS.length + ' 步</span>')}
    <div class="attr-wrap">

      <div class="attr-data">
        <div class="d2-h">SP-Manual-核心词-US · 上周 vs 本周</div>
        <table class="erp-table">
          <thead><tr>
            <th class="tl">指标</th><th class="tr">上周</th><th class="tr">本周</th><th class="tr">变化</th>
          </tr></thead>
          <tbody>${rows}</tbody>
        </table>
        <div class="erp-foot">先看整体，再拆流量，再拆转化，最后下钻</div>
      </div>

      <div class="attr-main">
        <div class="attr-steps">${dots}</div>
        <div class="attr-q">
          <div class="attr-q-k">第 ${i + 1} 步</div>
          <h3>${st.title}</h3>
          <p>${st.q}</p>
        </div>
        <div class="opts">${opts}</div>
        <div class="attr-next">${nextBtn}</div>
        ${notes ? '<div class="attr-notes"><div class="attr-notes-h">归因笔记</div>' + notes + '</div>' : ''}
      </div>

    </div>
  </div>`;
}

;
/* ============================================================
   Day 3 · 复盘与面试（不干活，把两天的判断变成能说出口的话）
   ============================================================ */

/* ---------------- 09:30 故障诊断 ---------------- */
var D3_DIAG = [
  {
    sym: '曝光腰斩',
    data: '曝光 42,800 → 9,600（-78%）· 点击 180 → 40 · CTR 0.42% → 0.41% · CVR 8.3% → 8.1%',
    q: 'CTR 和 CVR 都没变，只有曝光塌了。先查什么？',
    opts: [
      { id: 'a', t: '主图不行了，换图', ok: false,
        fb: '主图不行，最先掉的是 CTR——"看到了但不想点"。这里 CTR 几乎没动。' },
      { id: 'b', t: '能不能展示：购物车、预算、竞价、关键词相关性', ok: true,
        fb: '对。曝光是"有没有被看见"。丢了 Buy Box、预算下午烧完、竞价被压下去、关键词相关性变差——这四样任何一个都会让曝光瞬间塌掉，而 CTR 和 CVR 完全不受影响。' },
      { id: 'c', t: '差评变多了，先处理评论', ok: false,
        fb: '差评影响的是"点进来之后买不买"，会先体现在 CVR 上。' }
    ],
    check: '曝光异常 → 查 Buy Box / 库存 / 预算 / 竞价 / 相关性'
  },
  {
    sym: 'CTR 掉一半',
    data: '曝光 42,800 → 43,100（正常）· 点击 180 → 88 · CTR 0.42% → 0.20% · CVR 8.3% → 8.4%',
    q: '曝光正常、CVR 正常，只有 CTR 掉了。问题在哪？',
    opts: [
      { id: 'a', t: '主图、价格、评分、优惠变了——"门外"的吸引力下降', ok: true,
        fb: '对。CTR 只跟"搜索结果页上看到的那一眼"有关：主图、标题、价格、评分、Coupon、是不是 FBA。CVR 没变说明进来的人还是愿意买——问题全在门口。' },
      { id: 'b', t: '出价太低了，加价', ok: false,
        fb: '出价影响的是"能不能拿到曝光"，不是"拿到曝光后有没有人点"。这里曝光是正常的。' },
      { id: 'c', t: 'Listing 承接能力下降', ok: false,
        fb: '承接能力下降会体现在 CVR 上，不是 CTR。' }
    ],
    check: '点击异常 → 查主图 / 标题 / 价格 / 评分 / Coupon / 广告位'
  },
  {
    sym: 'CVR 掉一半',
    data: '曝光正常 · 点击 180 → 176 · CTR 0.42% → 0.41% · CVR 8.3% → 4.1%',
    q: '流量没变，转化掉了一半。按顺序先查什么？',
    opts: [
      { id: 'a', t: '搜索词报告 → 看进来的人对不对；再查 Listing 和竞品', ok: true,
        fb: '对。CVR 掉了只有两种可能：一是流量不精准（搜索词跑偏了），二是页面接不住（差评、价格、竞品活动、详情页被改）。先看搜索词是最快的分流方式。' },
      { id: 'b', t: '直接降竞价，减少花费', ok: false,
        fb: '降竞价解决的是成本问题，不会让"进来的人"变得愿意买。' },
      { id: 'c', t: '曝光太少，加预算', ok: false,
        fb: '曝光和点击都正常，问题不在量。' }
    ],
    check: '转化异常 → 搜索词 → Listing 承接 → 竞品 → 广告位匹配'
  },
  {
    sym: 'ACOS 上涨',
    data: 'CPC $0.91 → $1.28（+41%）· CVR 8.3% 不变 · 客单价 $20.4 不变 · ACOS 53.5% → 76.1%',
    q: '用 ACOS ≈ CPC ÷（CVR × 客单价）拆一下，是哪一项变了？',
    opts: [
      { id: 'a', t: 'CPC 变贵了：竞争加剧，或者流量往更贵的广告位挪了', ok: true,
        fb: '对。CVR 和客单价都没动，只有 CPC 涨了 41%，ACOS 就跟着涨了 41% 左右。下一步要查：是整体竞争变贵，还是位置加价把流量推到了顶部。' },
      { id: 'b', t: '转化变差了，要先修 Listing', ok: false,
        fb: 'CVR 8.3% 一点没变，不背这个锅。' },
      { id: 'c', t: '客单价太低，低价品天生 ACOS 高', ok: false,
        fb: '低价确实天然更容易 ACOS 偏高，但那是长期结构问题。这里客单价没变，是这一周才涨的，要找变化量。' }
    ],
    check: 'ACOS = CPC ÷（CVR × 客单价），先定位是哪一项在动'
  }
];

function renderD3Diag() {
  var s = APP.d3diag;
  var answered = 0;
  var correct = 0;

  var cards = D3_DIAG.map(function (d, i) {
    var picked = s.picks[i];
    if (picked) answered++;
    var chosen = null;
    d.opts.forEach(function (o) { if (o.id === picked) chosen = o; });
    if (chosen && chosen.ok) correct++;

    var opts = d.opts.map(function (o) {
      var cls = picked === o.id ? (o.ok ? 'ok' : 'no') : '';
      return '<button class="opt ' + cls + '" ' + (picked ? 'disabled' : '') +
        ' onclick="APP.d3diag.pick(' + i + ', \'' + o.id + '\')"><b>' + o.t + '</b>' +
        (picked === o.id ? '<p>' + o.fb + '</p>' : '') + '</button>';
    }).join('');

    return '<div class="d2-card">' +
      '<div class="diag-h"><span class="diag-tag">症状 ' + (i + 1) + '</span>' +
        '<b>' + d.sym + '</b></div>' +
      '<div class="diag-data">' + d.data + '</div>' +
      '<div class="attr-q" style="margin-top:10px"><p>' + d.q + '</p></div>' +
      '<div class="opts">' + opts + '</div>' +
      (picked ? '<div class="diag-check">检查顺序：' + d.check + '</div>' : '') +
      '</div>';
  }).join('');

  return `
  <div class="lv">
    ${levelBar('09:30', '四个异常，分别定位 —— <b>先判断漏在哪一段</b>',
      answered === D3_DIAG.length
        ? '<button class="btn primary sm" onclick="APP.go()">11:00 · 去看广告类型 \u2192</button>'
        : '<span class="lv-count">' + answered + '/' + D3_DIAG.length + ' 已答</span>')}
    <p class="mut">每题选择后会显示解析，本次选择不能更改。</p>
    ${cards}
    ${answered === D3_DIAG.length
      ? '<div class="fbpanel">' + quote('面试这么说：<b>「广告出问题先别急着调价。先分清楚是曝光、点击还是转化出了问题——曝光看能不能展示，点击看门口吸引力，转化看进来的人和页面承接。三段定位完了，才知道该动哪儿。」</b>') + '</div>'
      : ''}
  </div>`;
}

/* ---------------- 11:00 广告类型与竞价策略 ---------------- */
var D3_TYPE_OPTS = ['SP自动', 'SP手动-精准', 'SP手动-广泛', 'SP手动-ASIN定位'];
var D3_BID_OPTS = ['动态竞价-只降低', '动态竞价-提高和降低', '固定竞价'];

var D3_TYPES = [
  { goal: '推某个核心词的自然排名',
    why: '单个词需要独立预算、独立竞价，订单归属清楚，才能观察它和自然位的关系。',
    type: 'SP手动-精准', bid: '动态竞价-提高和降低' },
  { goal: '拓展新的搜索词',
    why: '目的是"发现"，不是"收割"，所以用系统匹配 + 低竞价控制花费，把跑出来的好词再提到精准组。',
    type: 'SP自动', bid: '动态竞价-只降低' },
  { goal: '抢竞品的详情页流量',
    why: '直接指定竞品 ASIN，控制最精准；但竞品强的时候容易点了不买，先用低竞价试探。',
    type: 'SP手动-ASIN定位', bid: '动态竞价-只降低' },
  { goal: '品牌词防守，不让竞品截走',
    why: '品牌词竞争小、转化稳，固定竞价可以稳定控成本，也方便做变量测试。',
    type: 'SP手动-精准', bid: '固定竞价' }
];

function renderD3Types() {
  var s = APP.d3type;
  var rightType = 0, rightBid = 0, total = D3_TYPES.length * 2;

  var rows = D3_TYPES.map(function (t, i) {
    var ty = s.types[i] || '未选';
    var bd = s.bids[i] || '未选';
    var tyOk = ty === t.type;
    var bdOk = bd === t.bid;
    if (s.submitted) { if (tyOk) rightType++; if (bdOk) rightBid++; }
    return '<tr class="' + (s.submitted ? ((tyOk && bdOk) ? 'row-ok' : 'row-no') : '') + '">' +
      '<td class="tl name">' + t.goal + '</td>' +
      '<td><button class="tagbtn ' + (ty === '未选' ? '' : (s.submitted ? (tyOk ? 'up' : 'neg') : 'up')) + '" ' +
        (s.submitted ? 'disabled' : '') + ' onclick="APP.d3type.cycleType(' + i + ')">' + escapeTraining(ty) +
        (s.submitted ? '' : '<i>\u21BB</i>') + '</button></td>' +
      '<td><button class="tagbtn ' + (bd === '未选' ? '' : (s.submitted ? (bdOk ? 'up' : 'neg') : 'down')) + '" ' +
        (s.submitted ? 'disabled' : '') + ' onclick="APP.d3type.cycleBid(' + i + ')">' + escapeTraining(bd) +
        (s.submitted ? '' : '<i>\u21BB</i>') + '</button></td>' +
      (s.submitted ? '<td class="tl why">' +
        (tyOk && bdOk ? '<b class="good">\u2713 </b>' : '<b class="bad">\u2717 应为「' + t.type + ' + ' + t.bid + '」\u00B7</b> ') +
        t.why + '</td>' : '') +
      '</tr>';
  }).join('');

  var done = s.types[0] && s.bids[0] && s.types[1] && s.bids[1] && s.types[2] && s.bids[2] && s.types[3] && s.bids[3];

  return `
  <div class="lv">
    ${levelBar('11:00', '同一个产品，四种投放目的 —— <b>各配什么广告类型和竞价策略</b>',
      s.submitted
        ? '<button class="btn primary sm" onclick="APP.go()">14:00 · 去查报表 \u2192</button>'
        : '<button class="btn sm" ' + (done ? '' : 'disabled') + ' onclick="APP.d3type.submit()">提交匹配</button>')}
    <div class="d2-card">
      <div class="d2-h">目的 → 类型 + 竞价策略</div>
      <p class="mut">核对全部配对后提交。提交后可查看解析，答案不能更改。</p>
      <table class="erp-table">
        <thead><tr>
          <th class="tl">投放目的</th><th>广告类型</th><th>竞价策略</th>
          ${s.submitted ? '<th class="tl">为什么</th>' : ''}
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <div class="erp-foot">点标签循环切换 · 类型：${D3_TYPE_OPTS.join(' / ')} · 策略：${D3_BID_OPTS.join(' / ')}</div>
    </div>
    ${s.submitted
      ? '<div class="fbpanel"><h4>' + (rightType + rightBid) + '/' + total + ' 项正确</h4>' +
        quote('面试这么说：<b>「先有目的，再选广告类型。推排名用精准、拓词用自动和广泛、抢竞品用 ASIN 定位。竞价策略跟着词的验证程度走——没验证过的用只降低控制成本，验证过能出单的才敢用提高和降低。」</b>') +
        '</div>'
      : ''}
  </div>`;
}

/* ---------------- 14:00 报表速查 ---------------- */
var D3_REPORTS = ['搜索词报告', '定向策略报告', '已购买商品报告', '广告位报告', '预算报告', '展示量份额报告'];

var D3_REPORT_Q = [
  { q: '哪个搜索词花了我最多钱、却一单没出？',
    ans: '搜索词报告',
    why: '搜索词报告是消费者真正输入的词，也是"高花费零订单"这类问题的唯一来源。' },
  { q: '自动广告的四种匹配（紧密/宽泛/同类/关联），哪种表现最好？',
    ans: '定向策略报告',
    why: '它专门拆自动广告里的四种匹配方式，决定预算该往哪个方向倾斜。' },
  { q: '消费者点了我的广告，最后买的却是什么？',
    ans: '已购买商品报告',
    why: '"被广告的商品"和"最终购买的商品"不一定相同，这张表用来看关联购买和带动其他变体。' },
  { q: '我的广告在 magsafe car charger 这个词下，占了多少曝光份额？',
    ans: '展示量份额报告',
    why: '它给的是"在该词的全部广告曝光里你占多少、排第几"，不是你的绝对曝光量。' },
  { q: '广告是不是经常下午就把预算花完了？',
    ans: '预算报告',
    why: '预算报告看预算何时用完、是否提前停投、加预算后有没有增量订单。' }
];

function renderD3Report() {
  var s = APP.d3rep;
  var answered = 0, correct = 0;

  var cards = D3_REPORT_Q.map(function (r, i) {
    var picked = s.picks[i];
    if (picked) answered++;
    if (picked === r.ans) correct++;
    var opts = D3_REPORTS.map(function (name) {
      var cls = picked === name ? (name === r.ans ? 'ok' : 'no') : '';
      return '<button class="opt ' + cls + '" ' + (picked ? 'disabled' : '') +
        ' onclick="APP.d3rep.pick(' + i + ', \'' + name + '\')"><b>' + name + '</b>' +
        (picked === name ? '<p>' + r.why + '</p>' : '') + '</button>';
    }).join('');
    return '<div class="d2-card">' +
      '<div class="diag-h"><span class="diag-tag">问题 ' + (i + 1) + '</span></div>' +
      '<div class="attr-q"><p style="font-size:14px;color:#111827">' + r.q + '</p></div>' +
      '<div class="rep-grid">' + opts + '</div>' +
      '</div>';
  }).join('');

  return `
  <div class="lv">
    ${levelBar('14:00', '十个业务问题 —— <b>给每个问题选报表</b>',
      answered === D3_REPORT_Q.length
        ? '<button class="btn primary sm" onclick="APP.go()">16:00 · 去面试 \u2192</button>'
        : '<span class="lv-count">' + answered + '/' + D3_REPORT_Q.length + ' 已答</span>')}
    <p class="mut">每题选择后会显示解析，本次选择不能更改。</p>
    ${cards}
    ${answered === D3_REPORT_Q.length
      ? '<div class="fbpanel">' + quote('面试这么说：<b>「报表不是越多越好，每张表回答一个问题。要找浪费的搜索词看搜索词报告，要看位置效果看广告位报告，要判断预算够不够看预算报告。先想清楚问题，再去打开对应的表。」</b>') + '</div>'
      : ''}
  </div>`;
}

/* ---------------- 16:00 面试模拟 ---------------- */
var D3_ASK = [
  { q: '你每天上班第一件事做什么？',
    opts: [
      { t: '看昨天的销售额，然后开会', ok: false, fb: '太粗了。销售额是结果，面试官问的是"你怎么发现问题的"。' },
      { t: '巡检在售链接的前台：图片、标题、差评、购物车，再去看广告', ok: true, fb: '标准答案。先守住"能不能卖"，再看"卖得好不好"。' },
      { t: '先回客户邮件和差评', ok: false, fb: '客服优先级低于链接健康度，急事要按"是否直接阻断成交"排。' }
    ] },
  { q: 'ACOS 多少算健康？',
    opts: [
      { t: '越低越好，10% 以下才健康', ok: false, fb: '太低反而可能说明没放量。ACOS 不是越低越好。' },
      { t: '结合广告前贡献率、归因口径和投放目标判断', ok: true, fb: '对。先比较同口径保本线，再看投放目标、总商品贡献和数据完整性。不能只凭一个百分比判断全部业务。' },
      { t: '50% 左右都正常', ok: false, fb: '要看毛利。50% 对大多数品类已经在亏钱了。' }
    ] },
  { q: '广告效果不好，你怎么调？',
    opts: [
      { t: '直接把竞价降 20%', ok: false, fb: '这是最典型的"不看原因就动手"。降竞价可能把曝光一起砍掉。' },
      { t: '先分是曝光、CTR 还是 CVR 出问题，再决定动价、动图还是动词', ok: true, fb: '对。先定位环节，再选动作。三段定位法是最稳的说法。' },
      { t: '把不好的活动全关掉重建', ok: false, fb: '重建会丢历史数据，而且你并不知道上次为什么失败。' }
    ] },
  { q: '一个词花了很多钱却不出单，怎么办？',
    opts: [
      { t: '立刻否定', ok: false, fb: '太急。可能只是出价太高、位置太贵，词本身是相关的。' },
      { t: '先看搜索词报告确认词准不准，再决定降价、降位还是否定', ok: true, fb: '对。先分清"词不相关"还是"太贵"，这两种处理方式完全不同。' },
      { t: '加预算继续观察', ok: false, fb: '已经在亏了，加预算只是亏得快一点。' }
    ] },
  { q: '竞品降价，你怎么应对？',
    opts: [
      { t: '立刻跟到同价', ok: false, fb: '直接改售价会拉低 30 天最低价，把后面活动提报的空间锁死。' },
      { t: '核对竞品变化、优惠后利润和规则，再决定是否测试优惠券', ok: true, fb: '先核对优惠后贡献、券费和参考价规则，再做小范围测试；优惠券不保证不会影响后续参考价。' },
      { t: '不管它，等它涨回去', ok: false, fb: '太被动，等于把价格带的流量让出去。' }
    ] },
  { q: '新品怎么定价？',
    opts: [
      { t: '比竞品低 20% 冲量', ok: false, fb: '价格战会锁死利润和后续活动空间。' },
      { t: '算清成本结构，看价格弹性，找总利润最大的点', ok: true, fb: '对。定价是让"单件利润 × 销量"最大，不是让单价最高。' },
      { t: '按老板给的价', ok: false, fb: '没有判断依据，面试官会追问你为什么这个价。' }
    ] },
  { q: '活动报不上，是什么原因？',
    opts: [
      { t: '名额被抢完了', ok: false, fb: '大多数情况不是名额，是门槛。' },
      { t: '库存、评分、近 30 天最低价，三道门槛没过', ok: true, fb: '对。库存是最常卡住的那道，其次是价格历史。' },
      { t: '账号权重不够', ok: false, fb: '这是把不知道的原因推给一个玄学解释。' }
    ] },
  { q: '你怎么判断一个广告位值不值得加价？',
    opts: [
      { t: '顶部一定最好，直接加', ok: false, fb: '顶部流量最大也最贵，评论不够的时候未必转化得动。' },
      { t: '比三个位置的 CTR、CVR、CPC、ACOS，再结合毛利决定加多少', ok: true, fb: '对。位置加价是放大器，只放大本来就跑得好的东西。' },
      { t: '看别人加多少', ok: false, fb: '别人的成本结构跟你不一样。' }
    ] }
];

function renderD3Interview() {
  var s = APP.d3ask;
  var i = Math.min(s.i, D3_ASK.length - 1);
  var item = D3_ASK[i];
  var picked = s.picks[i];
  var chosenTxt = null;
  item.opts.forEach(function (o) { if (o.t === picked) chosenTxt = o; });

  var opts = item.opts.map(function (o, oi) {
    var cls = picked === o.t ? (o.ok ? 'ok' : 'no') : '';
    return '<button class="opt ' + cls + '" ' + (picked ? 'disabled' : '') +
      ' onclick="APP.d3ask.pick(' + i + ', ' + oi + ')">' +
      '<b>' + o.t + '</b>' + (picked === o.t ? '<p>' + o.fb + '</p>' : '') + '</button>';
  }).join('');

  var isLast = i === D3_ASK.length - 1;
  var nextBtn = '';
  if (picked) {
    if (!chosenTxt || !chosenTxt.ok) {
      nextBtn = '<button class="btn" onclick="APP.d3ask.retry(' + i + ')">\u21BA 重新答</button>';
    } else if (!isLast) {
      nextBtn = '<button class="btn primary" onclick="APP.d3ask.next()">下一题 \u2192</button>';
    } else {
      nextBtn = '<button class="btn primary" onclick="APP.go()">18:00 · 生成报告 \u2192</button>';
    }
  }

  return `
  <div class="lv">
    ${levelBar('16:00', '模拟面试 —— <b>每题选一个最专业的答法</b>',
      '<span class="lv-count">第 ' + (i + 1) + ' / ' + D3_ASK.length + ' 题</span>')}
    <div class="d2-card">
      <div class="attr-steps">${D3_ASK.map(function (_, n) {
        return '<span class="attr-dot ' + (n < i ? 'done' : (n === i ? 'on' : '')) + '">' + (n + 1) + '</span>';
      }).join('')}</div>
      <div class="attr-q">
        <div class="attr-q-k">面试官问</div>
        <h3>${item.q}</h3>
      </div>
      <div class="opts" style="margin-top:12px">${opts}</div>
      <div class="attr-next">${nextBtn}</div>
    </div>
    ${picked ? '<div class="fbpanel">' + quote('<b>面试官视角：</b>选对只是及格。真正加分的是你能补一句"为什么"——上面那条对的解析就是可以接着说下去的内容。') + '</div>' : ''}
  </div>`;
}

/* ---------------- 18:00 岗位认知报告 ---------------- */
function d3Scores() {
  var out = [];

  out.push({ k: '关键词诊断', got: APP.stats.keywords, total: 8 });

  var a = 0;
  for (var i = 0; i < ATTR_STEPS.length; i++) {
    var p = APP.attr.picks[i];
    if (!p) continue;
    ATTR_STEPS[i].opts.forEach(function (o) { if (o.id === p && o.ok) a++; });
  }
  out.push({ k: '归因分析', got: a, total: ATTR_STEPS.length });

  var tc = d2CheckTitle(APP.d2l.title);
  out.push({ k: '标题结构', got: tc.filter(function (c) { return c.ok; }).length, total: tc.length });

  var b = 0;
  D2_BULLETS.forEach(function (x, n) { if (APP.d2l.slots[n] === x.ans) b++; });
  out.push({ k: '五点写作', got: b, total: D2_BULLETS.length });

  var dg = 0;
  D3_DIAG.forEach(function (d, n) {
    var p2 = APP.d3diag.picks[n];
    if (!p2) return;
    d.opts.forEach(function (o) { if (o.id === p2 && o.ok) dg++; });
  });
  out.push({ k: '故障诊断', got: dg, total: D3_DIAG.length });

  var tp = 0;
  D3_TYPES.forEach(function (t, n) {
    if (APP.d3type.types[n] === t.type) tp++;
    if (APP.d3type.bids[n] === t.bid) tp++;
  });
  out.push({ k: '广告类型与竞价', got: tp, total: D3_TYPES.length * 2 });

  var rp = 0;
  D3_REPORT_Q.forEach(function (r, n) { if (APP.d3rep.picks[n] === r.ans) rp++; });
  out.push({ k: '报表速查', got: rp, total: D3_REPORT_Q.length });

  var as = 0;
  D3_ASK.forEach(function (q, n) {
    var p3 = APP.d3ask.picks[n];
    if (!p3) return;
    q.opts.forEach(function (o) { if (o.t === p3 && o.ok) as++; });
  });
  out.push({ k: '面试模拟', got: as, total: D3_ASK.length });

  return out;
}

function escapeTraining(value) {
  return String(value).replace(/[&<>"']/g, function (ch) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
  });
}

function trainingReport() {
  var rows = d3Scores(), got = 0, total = 0;
  rows.forEach(function (row) { got += row.got; total += row.total; });
  return { got: got, total: total, reflections: ['diagnosis', 'experiment'].filter(function (key) {
    return APP.reflections[key].trim().length > 0;
  }).length };
}

function reflectionFields() {
  return '<section class="d2-card reflection"><h2>写下你自己的复盘</h2>' +
    '<p>这里不自动判分。写完检查：数据依据是否明确、是否区分事实与推测、下一步是否可验证。</p>' +
    [['diagnosis', '面对广告效率下降，你会先核对什么？用题中的数据解释你的判断。'],
      ['experiment', '你会先做哪一个调整？写下观察周期、验证指标和停止条件。']].map(function (item) {
      return '<label for="reflection-' + item[0] + '">' + item[1] + '</label><textarea id="reflection-' + item[0] +
        '" maxlength="2000" rows="5" oninput="APP.reflect(\'' + item[0] + '\',this.value)">' + escapeTraining(APP.reflections[item[0]]) +
        '</textarea><div class="reflection-print" id="print-' + item[0] + '">' + escapeTraining(APP.reflections[item[0]]) + '</div>';
    }).join('') + '<p id="reflection-status" role="status">已记录 ' + trainingReport().reflections + ' / 2 项复盘，可随站点备份导出。</p></section>';
}

function trainingResources(id) {
  var step = window.__TRAINING.steps.find(function (item) { return item[0] === id; });
  var assumption = '';
  if (['l2', 'l3', 'l6', 'attr'].indexOf(id) >= 0) assumption = '广告题假定已核对归因窗口，单品广告前贡献率为 35%。读数来自题设指定的时间范围，竞价区间仅是本题测试方案，不代表通用建议。';
  if (id === 'l5' || id === 'l4') assumption = '活动门槛、库存要求与费用是本题样例，不是平台统一标准。优惠券也需核对资格、费用和参考价规则。';
  if (id === 'd2l') assumption = '标题规则用于结构练习，关键词匹配不能代替内容与合规审核。180 字符是本题要求。';
  return '<footer class="training-resources"><h2>回手册查一查</h2>' + (assumption ? '<p>' + assumption + '</p>' : '') +
    '<div><a href="../../index.html#/lesson/' + (step ? step[3] : 'm01l2') + '" target="_blank" rel="noopener">对应课时（新标签页）</a>' +
    '<a href="../../index.html#/glossary" target="_blank" rel="noopener">术语词典</a>' +
    '<a href="../../index.html#/calc" target="_blank" rel="noopener">利润计算器</a>' +
    '<a href="../../index.html#/backup" target="_blank" rel="noopener">导出学习记录</a></div>' +
    '<details><summary>规则核对来源</summary><p>平台规则以对应站点最新说明为准。</p>' +
    '<a href="https://advertising.amazon.com/library/guides/acos-advertising-cost-of-sales" target="_blank" rel="noopener">Amazon Ads：ACOS 与保本线</a> · ' +
    '<a href="https://advertising.amazon.com/en-gb/resources/whats-new/sponsored-ads-daily-budgeting-policy-and-options" target="_blank" rel="noopener">Amazon Ads：平均日预算</a></details></footer>';
}

function enhanceTrainingControls() {
  document.querySelectorAll('table').forEach(function (table) {
    if (table.parentElement.classList.contains('table-scroll')) return;
    var wrap = document.createElement('div');
    wrap.className = 'table-scroll';
    wrap.setAttribute('tabindex', '0');
    wrap.setAttribute('role', 'region');
    wrap.setAttribute('aria-label', '数据表，可横向滚动查看');
    table.parentNode.insertBefore(wrap, table);
    wrap.appendChild(table);
  });
  document.querySelectorAll('[onclick]').forEach(function (el) {
    if (!/^(BUTTON|A|INPUT|SELECT|TEXTAREA)$/.test(el.tagName) && !el.classList.contains('drawer-mask') && !el.classList.contains('drawer') && !el.classList.contains('modal') && !el.classList.contains('sidepanel-mask')) {
      el.setAttribute('tabindex', '0');
      el.setAttribute('role', 'button');
    }
  });
  document.querySelectorAll('input[type="range"]').forEach(function (el) {
    if (!el.hasAttribute('aria-label')) el.setAttribute('aria-label', '广告位竞价调整百分比');
  });
  document.querySelectorAll('.modal-card').forEach(function (el) {
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', '练习反馈');
  });
}

function renderD3ReportCard() {
  var rows = d3Scores();
  var got = 0, total = 0;
  rows.forEach(function (r) { got += r.got; total += r.total; });

  var pct = total ? Math.round(got / total * 100) : 0;
  var grade = pct >= 90 ? 'S' : (pct >= 75 ? 'A' : (pct >= 60 ? 'B' : 'C'));
  var gradeTxt = {
    S: '当前答案正确率较高，请尝试脱离选项独立解释依据。',
    A: '框架是通的，个别细节再补一补就稳了。',
    B: '知道每个环节在做什么，但"为什么"还不够熟。',
    C: '建议用复习模式再过一遍，重点看每个解析的推理过程。'
  }[grade];

  var totalTerms = Object.keys(TERMS).length;
  var lines = [];
  ['l1', 'l2', 'l3', 'l4', 'l5', 'l6', 'd2r', 'd2p', 'd2c', 'd2w', 'd2l', 'd2v'].forEach(function (k) {
    (INTERVIEW[k] || []).forEach(function (x) { lines.push(x); });
  });

  var scoreRows = rows.map(function (r) {
    var p = r.total ? r.got / r.total : 0;
    return '<tr>' +
      '<td class="tl name">' + r.k + '</td>' +
      '<td class="tr">' + r.got + ' / ' + r.total + '</td>' +
      '<td class="tl"><span class="rp-bar"><i style="width:' + Math.round(p * 100) + '%"></i></span></td>' +
      '</tr>';
  }).join('');

  return `
  <div class="lv">
    ${levelBar('18:00', '生成你的岗位认知报告', '')}

    <div class="rp-hero">
      <div class="rp-k">三天 · 跨境电商运营</div>
      <h1>你的实训记录</h1>
      <div class="rp-grade">
        <div class="rp-grade-n">${grade}</div>
        <div class="rp-grade-t">
          <b>${got} / ${total} 分</b>
          <span>${pct}% · ${gradeTxt}</span>
        </div>
      </div>
    </div>

    <div class="d2-card">
      <div class="d2-h">各环节当前答案</div>
      <table class="erp-table">
        <thead><tr><th class="tl">环节</th><th class="tr">得分</th><th class="tl">进度</th></tr></thead>
        <tbody>${scoreRows}</tbody>
      </table>
      <div class="erp-foot">术语已阅读 ${APP.learned.length} / ${totalTerms} · 得分反映本次答案。归因与面试情境中有重选按钮的题目可以重试。</div>
    </div>

    ${reflectionFields()}
    <div class="d2-card">
      <div class="d2-h">面试表达练习 · 参考表达，请补上自己的判断依据</div>
      <div class="ammo">
        ${lines.map(function (l, n) {
          return '<div class="ammo-item">' +
            '<div class="ammo-q"><span>Q' + (n + 1) + '</span>' + l.q + '</div>' +
            '<div class="ammo-a">' + l.a + '</div></div>';
        }).join('')}
      </div>
    </div>

    <div class="d2-card">
      <div class="d2-h">一句话总结这三天</div>
      <div class="outro-quote">
        Day 1 你在<b>已经跑起来的东西上做取舍</b>——砍哪个活动、报哪场活动、否哪个词。<br>
        Day 2 你在<b>从零搭一套东西</b>——定价格带、定价、搭词表、写标题和五点。<br>
        Day 3 你在<b>把这些判断变成话</b>——定位问题、选对工具、写清归因。<br>
        本质是同一个循环：<b>看数据 → 做判断 → 等结果 → 用结果修正判断</b>。
      </div>
    </div>

    <div class="outro-foot">
      <button class="btn primary" onclick="window.print()">打印这份报告</button>
      <button class="btn" onclick="APP.openBook()">打开知识手册</button>
      <button class="btn" onclick="APP.requestReset()">从第一天重来</button>
    </div>
    <div class="outro-fine">产品 VOLTPEAK · 数据为教学模拟，非真实店铺</div>
  </div>`;
}

;
/* ============================================================
   主控：状态机 / 外壳 / 知识手册
   ============================================================ */

var DAYS = [
  { id: 'd1', label: 'Day 1', title: '守成' },
  { id: 'd2', label: 'Day 2', title: '从 0 到 1' },
  { id: 'd3', label: 'Day 3', title: '复盘面试' }
];

var STEPS = [
  { id: 'intro', day: 'd1', time: '08:55', label: '入职',     render: renderIntro },
  { id: 'l1',    day: 'd1', time: '09:00', label: '巡检',     render: renderL1 },
  { id: 'l2',    day: 'd1', time: '09:40', label: '广告后台', render: renderL2 },
  { id: 'l3',    day: 'd1', time: '10:00', label: '调预算',   render: renderL3 },
  { id: 'l4',    day: 'd1', time: '10:30', label: '竞品',     render: renderL4 },
  { id: 'l5',    day: 'd1', time: '11:00', label: '活动',     render: renderL5 },
  { id: 'l6',    day: 'd1', time: '15:00', label: '复盘',     render: renderL6 },
  { id: 'attr',  day: 'd1', time: '16:30', label: '归因',     render: renderAttribution },
  { id: 'outro', day: 'd1', time: '18:30', label: '下班',     render: renderOutro },

  { id: 'd2r', day: 'd2', time: '09:30', label: '调研',    render: renderD2Research },
  { id: 'd2p', day: 'd2', time: '10:40', label: '定价',    render: renderD2Price },
  { id: 'd2c', day: 'd2', time: '11:20', label: '竞品拆解', render: renderD2Comp },
  { id: 'd2w', day: 'd2', time: '13:30', label: '词表',    render: renderD2Words },
  { id: 'd2l', day: 'd2', time: '14:40', label: 'Listing', render: renderD2Listing },
  { id: 'd2v', day: 'd2', time: '16:10', label: '变体',    render: renderD2Variation },
  { id: 'd2o', day: 'd2', time: '18:30', label: '下班',    render: renderD2Outro },

  { id: 'd3d', day: 'd3', time: '09:30', label: '诊断',    render: renderD3Diag },
  { id: 'd3t', day: 'd3', time: '11:00', label: '类型竞价', render: renderD3Types },
  { id: 'd3r', day: 'd3', time: '14:00', label: '报表',    render: renderD3Report },
  { id: 'd3i', day: 'd3', time: '16:00', label: '面试',    render: renderD3Interview },
  { id: 'd3p', day: 'd3', time: '18:00', label: '报告',    render: renderD3ReportCard }
];

/* 某一天的第一步索引；没排期返回 -1 */
function firstStepOfDay(dayId) {
  for (var i = 0; i < STEPS.length; i++) if (STEPS[i].day === dayId) return i;
  return -1;
}

/* ---------- 存档 ---------- */
// 实训与课程共用 CJ.store，随站点备份一起导出。

/* 这些对象里既有状态也有方法，存的时候只挑非函数字段 */
var SAVE_SLOTS = [
  'l1', 'l2', 'l3', 'l4', 'l5', 'l6',
  'd2r', 'd2p', 'd2c', 'd2w', 'd2l', 'd2v',
  'attr', 'd3diag', 'd3type', 'd3rep', 'd3ask'
];

var APP = {
  step: 0,
  maxStep: 0,
  reviewing: false,
  freeMode: false,
  mode: 'teach',
  learned: [],
  visited: [],
  reflections: { diagnosis: '', experiment: '' },
  stats: { keywords: 0 },
  bookOpen: false,
  ready: false,
  pendingSave: null,
  resumePrompt: null,

  /* ---------- 通用 ---------- */
  learn: function (k) {
    if (k && TERMS[k] && this.learned.indexOf(k) < 0) {
      this.learned.push(k);
      /* 只更新角标，不整页重绘——否则术语悬停卡会被销毁、闪烁 */
      var badge = document.querySelector('.app-book b');
      if (badge) badge.textContent = this.learned.length;
      if (this.bookOpen) this.renderDrawer();
      if (this.ready) this.save();
    }
  },

  setMode: function (m) { this.mode = m; this.render(); },

  /* 三档视图：教学模式 / 独立模式 / 复习模式 */
  viewMode: 'teach',
  setViewMode: function (vm) {
    this.viewMode = vm;
    this.mode = vm === 'teach' ? 'teach' : 'real';   // 复习模式也关掉提示
    this.freeMode = vm === 'review';                 // 复习模式放开跳关
    if (!this.freeMode && this.step > this.maxStep) {
      this.step = this.maxStep;
      this.reviewing = false;
      window.scrollTo(0, 0);
    }
    this.render();
  },

  /* 点击顶部时间条跳转：已解锁过的时段都能来回走 */
  goTo: function (target) {
    if (typeof target !== 'number' || isNaN(target)) return;
    if (target < 0 || target > STEPS.length - 1) return;
    if (target === this.step) return;
    if (target > this.maxStep && !this.freeMode) return;   // 复习模式下不设限
    this.reviewing = target < this.step;    // 往回走 = 回看模式（不弹已完成弹窗）
    this.step = target;
    window.scrollTo(0, 0);
    this.render();
  },

  go: function () {
    var t = this.step + 1;
    if (t > STEPS.length - 1) return;
    this.reviewing = false;
    this.step = t;
    if (!this.freeMode && t > this.maxStep) this.maxStep = t;
    window.scrollTo(0, 0);
    this.render();
  },

  /* 回看模式下点「重看决策 / 重看题目」，把已完成弹窗调出来 */
  reviewDecision: function () { this.reviewing = false; this.render(); },

  /* 跳到某一天的第一步 */
  jumpDay: function (dayId) {
    var fi = firstStepOfDay(dayId);
    if (fi < 0) { this.toast('这一天还在建设中'); return; }
    if (fi > this.maxStep && !this.freeMode) { this.toast('先把前一天走完'); return; }
    this.goTo(fi);
  },

  /* 走到最后一屏之后，知识手册永久全解锁；复习模式下也全解锁 */
  allUnlocked: function () { return this.maxStep === STEPS.length - 1 || this.freeMode; },

  /* 从知识手册跳到术语出现的那个界面，并高亮几秒 */
  jumpTerm: function (key) {
    var t = TERM_TARGET[key];
    if (!t) return;
    this.bookOpen = false;
    this.renderDrawer();
    if (!t.screen) { this.toast('这个知识点在 Day 2 的关卡里出现'); return; }

    var idx = -1;
    for (var i = 0; i < STEPS.length; i++) { if (STEPS[i].id === t.screen) idx = i; }
    if (idx < 0) return;
    if (!this.freeMode && idx > this.maxStep) { this.toast('先解锁这个环节，或切换到复习模式'); return; }
    this.reviewing = true;              // 别让完成弹窗挡住目标
    this.step = idx;
    this.render();

    var self = this;
    setTimeout(function () {
      var el = t.sel ? document.querySelector(t.sel) : null;
      if (!el) { self.toast('没找到对应界面，可能在后面的关卡'); return; }
      el.scrollIntoView({ block: 'center' });
      el.classList.add('flash-hit');
      setTimeout(function () { el.classList.remove('flash-hit'); }, 3000);
    }, 160);
  },

  toast: function (msg) {
    var el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(function () { el.classList.add('out'); }, 1800);
    setTimeout(function () { el.remove(); }, 2300);
  },

  reset: function () {
    this.clearSave();
    this.pendingSave = null;
    this.resumePrompt = null;
    this.ready = true;
    this.visited = [];
    this.reflections = { diagnosis: '', experiment: '' };
    this.step = 0;
    this.maxStep = 0;
    this.reviewing = false;
    this.freeMode = false;
    this.viewMode = 'teach';
    this.mode = 'teach';
    this.learned = [];
    this.stats = { keywords: 0 };
    this.l1.found = []; this.l1.fb = null; this.l1.phase = 'scan'; this.l1.picked = null;
    this.l1.color = 'black'; this.l1.pattern = 'p1';
    this.l2.marks = []; this.l2.stage = 'mark'; this.l2.quiz = null;
    this.l3.chosen = []; this.l3.submitted = false;
    this.l3.bids = { top: 10, prod: 20, rest: 0 }; this.l3.bidDone = false;
    this.l4.p1 = null; this.l4.p2 = null;
    this.l5.picked = null; this.l5.locked = false;
    this.l6.labels = {}; this.l6.submitted = false;
    this.l6.view = 'campaigns'; this.l6.cid = null; this.l6.gid = null; this.l6.panel = false;
    this.l6.bids = { top: 0, prod: 0, rest: 0 };
    this.l6.bidInit = false; this.l6.bidApplied = false;

    /* Day 2 */
    this.d2r.band = null; this.d2r.diff = null;
    this.d2p.price = 15.99; this.d2p.submitted = false;
    this.d2c.q1 = null; this.d2c.q2 = null;
    this.d2w.labels = {}; this.d2w.submitted = false;
    this.d2l.title = ''; this.d2l.submitted = false;
    this.d2l.slots = {}; this.d2l.sel = null;
    this.d2v.roles = {}; this.d2v.submitted = false;

    /* Day 1 归因 */
    this.attr.step = 0; this.attr.picks = {};

    /* Day 3 */
    this.d3diag.picks = {};
    this.d3type.types = {}; this.d3type.bids = {}; this.d3type.submitted = false;
    this.d3rep.picks = {};
    this.d3ask.i = 0; this.d3ask.picks = {};
    window.scrollTo(0, 0);
    this.render();
  },

  openBook: function () { this.bookOpen = true; this.renderDrawer(); },
  closeBook: function () { this.bookOpen = false; this.renderDrawer(); },

  /* ---------- 存档 / 读档 ---------- */
  snapshot: function () {
    var out = {
      v: 2,
      visited: this.visited.slice(),
      reflections: { diagnosis: this.reflections.diagnosis, experiment: this.reflections.experiment },
      report: this.visited.indexOf('d3p') >= 0 ? trainingReport() : null,
      step: this.step,
      maxStep: this.maxStep,
      reviewing: this.reviewing,
      freeMode: this.freeMode,
      viewMode: this.viewMode,
      mode: this.mode,
      learned: this.learned.slice(),
      stats: { keywords: this.stats.keywords }
    };
    SAVE_SLOTS.forEach(function (k) {
      var src = APP[k];
      var dst = {};
      for (var p in src) {
        if (typeof src[p] !== 'function') dst[p] = src[p];
      }
      out[k] = dst;
    });
    return out;
  },

  save: function () {
    if (!this.ready || this.resumePrompt) return;
    CJ.store.saveTraining(this.snapshot());
  },

  load: function () {
    var s = CJ.store.state.training;
    return s && s.v === 2 && Number.isInteger(s.step) ? s : null;
  },

  clearSave: function () {
    CJ.store.saveTraining(null);
  },

  restoreFrom: function (s) {
    this.step = Math.min(Math.max(0, s.step), STEPS.length - 1);
    this.maxStep = Math.min(Math.max(0, s.maxStep || 0), STEPS.length - 1);
    this.viewMode = s.viewMode || (s.freeMode ? 'review' : (s.mode === 'real' ? 'real' : 'teach'));
    this.freeMode = this.viewMode === 'review';
    this.mode = this.viewMode === 'teach' ? 'teach' : 'real';
    this.reviewing = !!s.reviewing;
    if (!this.freeMode && this.step > this.maxStep) {
      this.step = this.maxStep;
      this.reviewing = false;
    }
    this.learned = Array.isArray(s.learned) ? s.learned.slice() : [];
    this.learned = this.learned.filter(function (key, i, all) { return TERMS[key] && all.indexOf(key) === i; });
    this.visited = Array.isArray(s.visited) ? s.visited.filter(function (id, i, all) {
      return all.indexOf(id) === i && STEPS.some(function (step) { return step.id === id; });
    }) : [];
    var reflections = s.reflections || {};
    this.reflections = { diagnosis: String(reflections.diagnosis || '').slice(0, 2000), experiment: String(reflections.experiment || '').slice(0, 2000) };
    this.stats = { keywords: (s.stats && s.stats.keywords) || 0 };
    SAVE_SLOTS.forEach(function (k) {
      var dst = APP[k];
      var src = s[k];
      if (!src || typeof src !== 'object' || Array.isArray(src)) return;
      Object.keys(dst).forEach(function (p) {
        var current = dst[p], value = src[p];
        if (!Object.prototype.hasOwnProperty.call(src, p) || typeof current === 'function') return;
        if (Array.isArray(current) && !Array.isArray(value)) return;
        if (current && typeof current === 'object' && !Array.isArray(current) && (!value || typeof value !== 'object' || Array.isArray(value))) return;
        if (current !== null && typeof current !== typeof value) return;
        if (typeof current === 'number' && !Number.isFinite(value)) return;
        dst[p] = value;
      });
    });
    this.d2p.price = Math.max(D2_PRICE_MIN, Math.min(D2_PRICE_MAX, this.d2p.price));
    this.attr.step = Math.max(0, Math.min(this.attr.step | 0, ATTR_STEPS.length - 1));
    this.d3ask.i = Math.max(0, Math.min(this.d3ask.i | 0, D3_ASK.length - 1));
  },

  resume: function () {
    var s = this.pendingSave;
    this.pendingSave = null;
    this.resumePrompt = null;
    if (s) this.restoreFrom(s);
    this.ready = true;
    this.render();
  },

  restart: function () {
    this.requestReset();
  },

  requestReset: function () {
    var box = document.createElement('div');
    box.className = 'modal';
    box.innerHTML = '<div class="modal-card narrow" role="dialog" aria-modal="true" aria-labelledby="reset-title"><h3 id="reset-title">重新开始实训？</h3><p>这会清除本次实训答案和复盘。课程进度、笔记与其他练习记录会保留。需要留存时，请先到主站导出备份。</p><div class="resume-btns"><button class="btn" data-cancel>取消</button><button class="btn primary" data-confirm>确认重新开始</button></div></div>';
    document.body.appendChild(box);
    box.querySelector('[data-cancel]').onclick = function () { box.remove(); };
    box.querySelector('[data-confirm]').onclick = function () { box.remove(); APP.reset(); };
    box.querySelector('[data-cancel]').focus();
  },

  reflect: function (key, value) {
    if (key !== 'diagnosis' && key !== 'experiment') return;
    this.reflections[key] = value.slice(0, 2000);
    this.save();
    var status = document.getElementById('reflection-status');
    if (status) status.textContent = '已记录 ' + trainingReport().reflections + ' / 2 项复盘，可随站点备份导出。';
    var printed = document.getElementById('print-' + key);
    if (printed) printed.textContent = this.reflections[key];
  },

  /* ---------- 渲染 ---------- */
  render: function () {
    var y = window.scrollY;
    var focused = document.activeElement;
    var focusId = focused && focused.id;
    var focusAction = focused && focused.getAttribute('onclick');
    var idx = this.step;
    var step = STEPS[idx];
    if (!this.resumePrompt && this.visited.indexOf(step.id) < 0) this.visited.push(step.id);

    var self = this;
    var curDay = STEPS[idx].day;

    var dayHtml = DAYS.map(function (d) {
      var fi = firstStepOfDay(d.id);
      var on = d.id === curDay;
      var unlocked = self.freeMode ? fi >= 0 : (fi >= 0 && fi <= self.maxStep);
      var click = d.soon ? 'APP.toast(\'Day 3 \u5efa\u8bbe\u4e2d\')'
        : (unlocked ? 'APP.jumpDay(\'' + d.id + '\')' : 'APP.toast(\'\u5148\u8d70\u5b8c\u524d\u4e00\u5929\uff0c\u6216\u5f00\u542f\u590d\u4e60\u6a21\u5f0f\')');
      return '<button class="day-tab' + (on ? ' on' : '') + (unlocked || d.soon ? '' : ' locked') +
        '" onclick="' + click + '">' + d.label + '<span>' + d.title + '</span></button>';
    }).join('');

    var stepsHtml = STEPS.map(function (s, i) {
      if (s.day !== curDay) return '';
      var cls = i === idx ? 'on' : (i < idx ? 'done' : '');
      var reachable = self.freeMode || i <= self.maxStep;
      var nav = reachable && i !== idx;
      return '<div class="app-step ' + cls + (reachable ? '' : ' locked') + (nav ? ' nav' : '') + '"' +
        (nav ? ' onclick="APP.goTo(' + i + ')" title="跳到 ' + s.time + ' ' + s.label + '"' : '') +
        '><span class="app-step-t">' + s.time +
        '</span><span class="app-step-l">' + s.label + '</span></div>';
    }).join('');

    var vm = this.viewMode || 'teach';
    var vmIdx = vm === 'review' ? 2 : (vm === 'real' ? 1 : 0);

    var hint = (step.id !== 'intro' && step.id !== 'outro')
      ? '<div class="app-hint">' +
        (this.freeMode ? '复习模式 · 任意关卡可跳 · 知识手册已解锁'
          : (this.mode === 'teach' ? '教学模式 · 虚线框可以点' : '独立模式 · 自己找')) +
        ' · 顶部时间条可来回跳</div>'
      : '';

    /* 上次进度提示 */
    var resumeHtml = '';
    if (this.resumePrompt) {
      var rs = this.resumePrompt;
      var rst = STEPS[Math.min(rs.step, STEPS.length - 1)] || STEPS[0];
      var rday = null;
      for (var di = 0; di < DAYS.length; di++) if (DAYS[di].id === rst.day) rday = DAYS[di];
      var pct = Math.round(rs.step / (STEPS.length - 1) * 100);
      var termsN = (rs.learned && rs.learned.length) || 0;
      resumeHtml =
        '<div class="modal"><div class="modal-card narrow">' +
          '<div class="modal-k">发现上次的进度</div>' +
          '<h3>你上次停在 ' + (rday ? rday.label : '') + ' · ' + rst.time + ' ' + rst.label + '</h3>' +
          '<p class="resume-sub">上次浏览到第 ' + (rs.step + 1) + ' / ' + STEPS.length + ' 个环节（' + pct + '%）· 术语阅读 ' + termsN + ' 个</p>' +
          '<div class="resume-btns">' +
            '<button class="btn primary big" onclick="APP.resume()">继续上次</button>' +
            '<button class="btn" onclick="APP.restart()">重新开始</button>' +
          '</div>' +
        '</div></div>';
    }

    document.getElementById('root').innerHTML =
      '<div class="app">' +
        '<header class="app-top">' +
          '<div class="app-brand"><a class="site-back" href="../../index.html#/training">PretextQ <span>返回手册</span></a>' +
            '<span class="app-name">三天岗位实训</span></div>' +
          '<nav class="app-days" aria-label="实训天数">' + dayHtml + '</nav>' +
          '<nav class="app-steps" aria-label="当天任务">' + stepsHtml + '</nav>' +
          '<div class="app-right">' +
            '<div class="modesw">' +
              '<span class="modesw-pill" style="transform:translateX(' + (vmIdx * 100) + '%)"></span>' +
              '<button class="' + (vm === 'teach' ? 'on' : '') + '" onclick="APP.setViewMode(\'teach\')">教学模式</button>' +
              '<button class="' + (vm === 'real' ? 'on' : '') + '" onclick="APP.setViewMode(\'real\')">独立模式</button>' +
              '<button class="' + (vm === 'review' ? 'on' : '') + '" onclick="APP.setViewMode(\'review\')">复习模式</button>' +
            '</div>' +
            '<button class="app-book" onclick="APP.openBook()">知识手册 <b>' + this.learned.length + '</b></button>' +
          '</div>' +
        '</header>' +
        '<main class="app-main" id="training-main"><p class="training-context">教学模拟 · 商品、数据及后台界面为虚构；费率与门槛按题设练习。</p>' + step.render() + trainingResources(step.id) + '</main>' +
        hint +
      '</div>' +
      resumeHtml;

    window.scrollTo(0, y);
    this.renderDrawer();
    enhanceTrainingControls();
    var focusTarget = focusId ? document.getElementById(focusId) : null;
    if (!focusTarget && focusAction) focusTarget = Array.from(document.querySelectorAll('[onclick]')).find(function (el) { return el.getAttribute('onclick') === focusAction; });
    var dialog = document.querySelector('.modal-card');
    if (dialog) focusTarget = dialog.querySelector('button');
    if (focusTarget && !focusTarget.disabled) focusTarget.focus({ preventScroll: true });
    if (this.ready && !this.resumePrompt) this.save();
  },

  renderDrawer: function () {
    var el = document.getElementById('drawer-root');
    if (!el) return;
    if (!this.bookOpen) { el.innerHTML = ''; return; }
    var keys = Object.keys(TERMS);
    var self = this;
    var allOn = this.allUnlocked();
    var list = keys.map(function (k) {
      var t = TERMS[k];
      var on = self.learned.indexOf(k) >= 0 || allOn;
      var tgt = TERM_TARGET[k];
      var jump = on && tgt && tgt.screen;
      return '<div class="kb ' + (on ? 'on' : 'off') + (jump ? ' jump' : '') + '"' +
        (jump ? ' onclick="APP.jumpTerm(\'' + k + '\')" title="跳到它第一次出现的界面"' : '') + '>' +
        '<div class="kb-h"><b>' + t.name + '</b><em>' + t.en + '</em>' +
        (jump ? '<span class="kb-go">定位 \u2197</span>' : '') +
        (on ? '' : '<span class="kb-lock">未解锁</span>') + '</div>' +
        (on
          ? '<div class="kb-s">' + t.short + '</div><div class="kb-d">' + t.detail + '</div>'
          : '<div class="kb-s">在界面里点击或聚焦这个词即可阅读</div>') +
        '</div>';
    }).join('');

    el.innerHTML = '<div class="drawer-mask" onclick="APP.closeBook()">' +
      '<div class="drawer" onclick="event.stopPropagation()">' +
        '<div class="drawer-h"><b>知识手册</b>' +
          '<span class="drawer-n">' + (allOn ? '全部 ' + keys.length + ' 条已展开 · 点条目可定位' :
            this.learned.length + '/' + keys.length + ' 已解锁') + '</span>' +
          '<button class="drawer-x" onclick="APP.closeBook()">\u2715</button></div>' +
        '<div class="drawer-body">' + list + '</div>' +
      '</div></div>';
  },

  /* ============================================================
     各关卡状态 + 交互（状态与方法放在同一个对象上，渲染函数直接读）
     ============================================================ */
  l1: {
    found: [], fb: null, phase: 'scan', picked: null,
    color: 'black', pattern: 'p1',
    setColor: function (id) {
      if (VAR_COLORS[id]) { this.color = id; APP.render(); }
    },
    setPattern: function (id) {
      if (VAR_PATTERNS[id]) { this.pattern = id; APP.render(); }
    },
    hit: function (id) {
      if (this.phase !== 'scan') return;
      var f = L1_FB[id];
      if (!f) return;
      if (f.ok && this.found.indexOf(id) < 0) this.found.push(id);
      this.fb = id;
      APP.render();
    },
    /* 先让玩家看完第 3 个问题的解析，关掉之后再进入决策 */
    closeFb: function () {
      this.fb = null;
      if (this.found.length >= 3) this.phase = 'priority';
      APP.render();
    },
    pick: function (id) { this.picked = id; APP.render(); }
  },

  l2: {
    marks: [], stage: 'mark', quiz: null,
    toggle: function (id) {
      if (this.stage !== 'mark') return;
      var i = this.marks.indexOf(id);
      if (i >= 0) this.marks.splice(i, 1); else this.marks.push(id);
      APP.render();
    },
    submit: function () {
      if (this.marks.length === 2) { this.stage = 'result'; APP.render(); }
    },
    toQuiz: function () { this.stage = 'quiz'; APP.render(); },
    answer: function (id) {
      if (this.quiz) return;
      this.quiz = id;
      var o = L2_QUIZ.opts.filter(function (x) { return x.id === id; })[0];
      if (o && o.ok) APP.learn('ACOS');
      APP.render();
    }
  },

  l3: {
    /* 当前广告位出价（不是 0，是后台里真实生效的那组数） */
    chosen: [], submitted: false, bids: { top: 10, prod: 20, rest: 0 }, bidDone: false,
    toggle: function (id) {
      if (this.submitted) return;
      var i = this.chosen.indexOf(id);
      if (i >= 0) this.chosen.splice(i, 1);
      else if (this.chosen.length < 3) this.chosen.push(id);
      APP.render();
    },
    submit: function () {
      if (this.chosen.length === 3) { this.submitted = true; APP.render(); }
    },
    setBid: function (k, v) {
      v = Number(v);
      this.bids[k] = v;
      var el = document.getElementById('bidval-' + k);
      if (!el) return;
      el.textContent = '+' + v + '%';
      if (k === 'top') el.className = 'bidval ' + ((v >= 30 && v <= 60) ? 'ok' : 'warn');
      else if (k === 'prod') el.className = 'bidval ' + (v <= 15 ? 'ok' : 'warn');
      else el.className = 'bidval';
    },
    confirmBid: function () {
      this.bidDone = true;
      APP.learn('BID');
      APP.learn('Placement');
      APP.render();
    }
  },

  l4: {
    p1: null, p2: null,
    pick1: function (id) { if (!this.p1) { this.p1 = id; APP.render(); } },
    pick2: function (id) { if (!this.p2) { this.p2 = id; APP.learn('LD'); APP.render(); } }
  },

  l5: {
    picked: null, locked: false,
    /* 选错不锁死：只有选中「报得上」的那个之后才锁定，避免卡关 */
    pick: function (id) {
      if (this.locked) return;
      var d = null;
      for (var i = 0; i < DEALS.length; i++) { if (DEALS[i].id === id) d = DEALS[i]; }
      if (!d) return;
      this.picked = id;
      if (d.ok) this.locked = true;
      APP.render();
    },
    finish: function () { APP.learn('Coupon'); APP.learn('LD'); APP.go(); }
  },

  l6: {
    labels: {}, submitted: false,
    view: 'campaigns', cid: null, gid: null, panel: false,
    bids: { top: 0, prod: 0, rest: 0 }, bidInit: false, bidApplied: false,
    /* 进入 15:00 时，把早上设置的广告位值带过来 */
    initBids: function () {
      if (this.bidInit) return;
      this.bids = {
        top: APP.l3.bids.top,
        prod: APP.l3.bids.prod,
        rest: APP.l3.bids.rest
      };
      this.bidInit = true;
    },

    /* ---- 三层导航：广告活动 → 广告组 → 关键词 ---- */
    toCampaigns: function () {
      this.view = 'campaigns'; this.cid = null; this.gid = null; this.panel = false;
      APP.render();
    },
    openCampaign: function (id) {
      var c = null;
      for (var i = 0; i < L6_CAMPAIGNS.length; i++) {
        if (L6_CAMPAIGNS[i].id === id) c = L6_CAMPAIGNS[i];
      }
      if (!c || !c.drill) return;
      this.cid = id; this.gid = null; this.view = 'groups'; this.panel = false;
      this.initBids();
      APP.render();
    },
    toGroups: function () {
      if (!this.cid) { this.toCampaigns(); return; }
      this.view = 'groups'; this.gid = null; this.panel = false;
      APP.render();
    },
    openGroup: function (id) {
      this.gid = id; this.view = 'keywords';
      APP.render();
    },
    toKeywords: function () {
      if (!this.gid) { this.toGroups(); return; }
      this.view = 'keywords';
      APP.render();
    },
    togglePanel: function () {
      this.panel = !this.panel;
      APP.render();
    },
    /* 底部「去调广告位」按钮：直接到广告组层并把抽屉打开 */
    gotoPanel: function () {
      if (!this.cid) this.cid = 'c1';
      this.view = 'groups';
      this.panel = true;
      this.initBids();
      APP.render();
    },

    setBid: function (k, v) {
      v = Number(v);
      this.bids[k] = v;
      var el = document.getElementById('b6-' + k);
      if (el) el.textContent = '+' + v + '%';
    },
    applyBid: function () { this.bidApplied = true; APP.render(); },
    cycle: function (i) {
      if (this.submitted) return;
      var cur = this.labels[i] || '保持';
      this.labels[i] = CYCLE[(CYCLE.indexOf(cur) + 1) % CYCLE.length];
      APP.render();
    },
    submit: function () { this.submitted = true; APP.render(); },
    finish: function (correct) {
      APP.stats.keywords = correct;
      APP.learn('Negative');
      APP.learn('Match');
      APP.go();
    }
  },

  /* ============================================================
     Day 1 · 16:30 归因
     ============================================================ */
  attr: {
    step: 0, picks: {},
    pick: function (i, id) {
      if (this.picks[i]) return;
      this.picks[i] = id;
      APP.render();
    },
    next: function () {
      if (this.step < ATTR_STEPS.length - 1) this.step++;
      APP.render();
    },
    /* 选错了：清掉这一步的选择，让玩家重选 */
    retry: function (i) {
      this.picks[i] = null;
      APP.render();
    }
  },

  /* ============================================================
     Day 2 · 从 0 到 1
     ============================================================ */
  d2r: {
    band: null, diff: null,
    pickBand: function (id) {
      if (this.diff) return;
      this.band = id;
      APP.render();
    },
    pickDiff: function (id) {
      if (this.diff) return;
      this.diff = id;
      APP.learn('PriceBand');
      APP.render();
    }
  },

  d2p: {
    price: 15.99, submitted: false,
    setPrice: function (v) {
      var p = Number(v);
      if (!Number.isFinite(p)) return;
      p = Math.max(D2_PRICE_MIN, Math.min(D2_PRICE_MAX, p));
      this.price = p;
      APP.save();
      var c = d2Calc(p);
      var set = function (id, txt) {
        var el = document.getElementById(id);
        if (el) el.textContent = txt;
      };
      set('pr-price', '$' + p.toFixed(2));
      set('pr-units', c.units + ' 台');
      set('pr-unit', '$' + c.unit.toFixed(2));
      set('pr-total', '$' + c.total);
      var m = document.getElementById('pr-marker');
      if (m) {
        var pct = d2PricePercent(p);
        m.setAttribute('x1', pct);
        m.setAttribute('x2', pct);
      }
    },
    submit: function () { this.submitted = true; APP.render(); }
  },

  d2c: {
    q1: null, q2: null,
    pick1: function (id) { if (!this.q1) { this.q1 = id; APP.render(); } },
    pick2: function (id) { if (!this.q2) { this.q2 = id; APP.render(); } }
  },

  d2w: {
    labels: {}, submitted: false,
    cycle: function (i) {
      if (this.submitted) return;
      var cur = this.labels[i] || '未分配';
      this.labels[i] = D2_WCYCLE[(D2_WCYCLE.indexOf(cur) + 1) % D2_WCYCLE.length];
      APP.render();
    },
    submit: function () { this.submitted = true; APP.render(); }
  },

  d2l: {
    title: '', slots: {}, sel: null, submitted: false,
    typing: function (v) {
      this.title = v.slice(0, 300);
      APP.save();
      if (this.submitted) return;
      var submit = document.getElementById('listing-submit');
      if (submit) submit.disabled = !this.title.trim() || Object.keys(this.slots).length !== D2_BULLETS.length;
      var checks = d2CheckTitle(v);
      for (var i = 0; i < checks.length; i++) {
        var el = document.getElementById('ck-' + checks[i].k);
        if (!el) continue;
        el.className = 'd2-check ' + (checks[i].ok ? 'ok' : '');
        if (el.firstChild) el.firstChild.textContent = checks[i].ok ? '\u2713' : '\u25CB';
        if (el.lastChild && el.lastChild.nodeType === 3) el.lastChild.nodeValue = checks[i].t;
      }
    },
    /* 点空位：选中它；点已填的：取回这个词 */
    pickSlot: function (i) {
      if (this.submitted) return;
      if (this.slots[i]) {
        delete this.slots[i];
        this.sel = i;
      } else {
        this.sel = i;
      }
      APP.render();
    },
    /* 点词库：放进当前选中的空位（没选就放第一个空位） */
    fill: function (w) {
      if (this.submitted) return;
      var slot = (this.sel != null && !this.slots[this.sel]) ? this.sel : null;
      if (slot == null) {
        for (var i = 0; i < D2_BULLETS.length; i++) {
          if (!this.slots[i]) { slot = i; break; }
        }
      }
      if (slot == null) return;
      for (var k in this.slots) { if (this.slots[k] === w) delete this.slots[k]; }
      this.slots[slot] = w;
      this.sel = null;
      APP.render();
    },
    submit: function () {
      var n = 0;
      for (var k in this.slots) { if (this.slots[k]) n++; }
      if (this.title.trim().length === 0 || n !== D2_BULLETS.length) return;
      this.submitted = true;
      APP.render();
    }
  },

  d2v: {
    roles: {}, submitted: false,
    cycle: function (i) {
      if (this.submitted) return;
      var cur = this.roles[i] || '未设置';
      this.roles[i] = D2_VROLE[(D2_VROLE.indexOf(cur) + 1) % D2_VROLE.length];
      APP.render();
    },
    submit: function () { this.submitted = true; APP.render(); }
  },

  /* ============================================================
     Day 3 · 复盘与面试
     ============================================================ */
  d3diag: {
    picks: {},
    pick: function (i, id) {
      if (this.picks[i]) return;
      this.picks[i] = id;
      APP.render();
    }
  },

  d3type: {
    types: {}, bids: {}, submitted: false,
    cycleType: function (i) {
      if (this.submitted) return;
      var cur = this.types[i] || '未选';
      var n = D3_TYPE_OPTS.indexOf(cur);
      this.types[i] = D3_TYPE_OPTS[(n + 1) % D3_TYPE_OPTS.length];
      APP.render();
    },
    cycleBid: function (i) {
      if (this.submitted) return;
      var cur = this.bids[i] || '未选';
      var n = D3_BID_OPTS.indexOf(cur);
      this.bids[i] = D3_BID_OPTS[(n + 1) % D3_BID_OPTS.length];
      APP.render();
    },
    submit: function () { this.submitted = true; APP.render(); }
  },

  d3rep: {
    picks: {},
    pick: function (i, name) {
      if (this.picks[i]) return;
      this.picks[i] = name;
      APP.render();
    }
  },

  d3ask: {
    i: 0, picks: {},
    pick: function (qi, oi) {
      if (this.picks[qi]) return;
      this.picks[qi] = D3_ASK[qi].opts[oi].t;
      APP.render();
    },
    retry: function (qi) {
      this.picks[qi] = null;
      APP.render();
    },
    next: function () {
      if (this.i < D3_ASK.length - 1) this.i++;
      APP.render();
    }
  }
};

/* 启动：先恢复答案；复习入口可定位任意关卡，不把跳转计作完成。 */
(function () {
  CJ.store.load();
  var saved = APP.load();
  if (saved) APP.restoreFrom(saved);
  var review = new URLSearchParams(location.search).get('mode') === 'review';
  var h = (location.hash || '').replace('#', '').trim();
  if (review) {
    APP.viewMode = 'review'; APP.mode = 'real'; APP.freeMode = true;
    for (var i = 0; i < STEPS.length; i++) {
      if (STEPS[i].id === h) { APP.step = i; break; }
    }
  }
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && APP.bookOpen) { APP.closeBook(); return; }
    if ((event.key === 'Enter' || event.key === ' ') && event.target.getAttribute('role') === 'button' && !/^(BUTTON|A|INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName)) {
      event.preventDefault(); event.target.click();
    }
  });
  APP.ready = true;
  APP.render();
})();
