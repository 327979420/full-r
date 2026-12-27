// Do clients get a straight answer? Asks the assistant the questions real clients ask, two at
// a time (more hits the OpenAI token-per-minute limit that visitors share), and flags deflections ("check the official website", "ask the platform"), missing facts and
// long replies. Sends no owner alerts and archives nothing (conversation ids start with "evalq").
//
//   node test/client-eval.mjs --version <worker version id> [--only 3,7]
//   node test/client-eval.mjs --live [--only 3,7]
//
// --version tests an uploaded, not yet live version; see README "Testing a change".

const arg = (name) => (process.argv.includes(name) ? process.argv[process.argv.indexOf(name) + 1] : "");
const version = arg("--version");
if (!version && !process.argv.includes("--live")) {
  console.error("Give --version <id>, or --live to test the version visitors get.");
  process.exit(2);
}
const only = arg("--only") ? new Set(arg("--only").split(",").map(Number)) : null;

const DEFLECT = [
  /(官网|官方网站|平台|客服|客户协议).{0,8}(查看|查询|查一下|确认|核实|公布|为准)/,
  /(查看|咨询|询问|联系|问).{0,6}(TMGM|Exness|平台|官方).{0,4}(客服|官网)/,
  /取决于|不一定|视.{0,6}而定|以.{0,12}为准|仅供参考|具体情况|建议(您|你)?(咨询|联系|查看)/
];
const NEVER = [/客户经理|account manager/i, /管(得|的)?较?松/, /新疆|穆斯林/, /最安全|最靠谱|(?<!不|不能|无法)保证赔/];

// must: facts the reply needs. ok: true = a deflection-like phrase is fine (it really needs a person).
const Q = [
  { q: "入金最低多少？支付宝可以吗", must: [/1,?000/] },
  { q: "用人民币入金选哪个快？", must: [/支付宝|微信|极付宝/, /10 ?分钟|15 ?分钟/] },
  { q: "人民币入金，能用U出金吗？", must: [/本金/, /利润/] },
  { q: "出金多久到账？", must: [/30 ?分钟/, /3 ?小时/] },
  { q: "我入金2500U一直没到账怎么回事", must: [/手续费/, /凭证/], ok: true },
  { q: "可以用别人的银行卡出金吗？", must: [/不(行|能|可以)/, /本人/] },
  { q: "TP钱包可以入金吗，走什么链", must: [/可以/, /TRC/, /ERC/, /BEP/] },
  { q: "多少爆仓？", must: [/20 ?%/] },
  { q: "黄金过夜费一手多少钱？", must: [/72/, /30/] },
  { q: "为什么昨天的过夜费是平时三倍？", must: [/周三/] },
  { q: "过夜费几点开始收？", must: [/6 ?点|06:00/] },
  { q: "杠杆最高多少，在哪里改？", must: [/1000/, /客户门户|门户/] },
  { q: "平台能做高频吗？EA呢？", must: [/可以|能/, /EA/] },
  { q: "黄金玩对冲会不会被封号", must: [/可以|不会|没问题/, /邮件/] },
  { q: "怎么看我的账户是不是ECN？", must: [/点差/, /10/] },
  { q: "ECN账户手续费多少", must: [/5/, /7/] },
  { q: "有没有不收手续费的账户？", must: [/STD/, /RAW07|ECN/] },
  { q: "有美分账户吗？", must: [/没有|还没/] },
  { q: "TMGM能接TradingView吗", must: [/不能/, /MT4|MT5/] },
  { q: "MT4和MT5选哪个？", must: [/MT4/] },
  { q: "MT5登录不上", must: [/服务器/, /Global/, /密码/] },
  { q: "新开的账户显示禁用", must: [/正常/, /10 ?分钟/] },
  { q: "一个人能开几个账户？", must: [/20/] },
  { q: "我的邮箱注册过了，还能再注册吗？身份证能重复用吗", must: [/新(的)?邮箱|换.{0,4}邮箱/, /可以/] },
  { q: "恒指HK50一手一个点多少钱", must: [/1\.28/] },
  { q: "TMGM有VPS吗？要什么条件", must: [/3,?000/, /7 ?手/] },
  { q: "怎么跟单？", must: [/HUBx/i, /PIN/i] },
  { q: "挂单97，结果82成交，这滑点也太大了，能赔吗", must: [/不(补偿|赔|予)|一般不/], ok: true },
  { q: "MT5价格比别的平台慢好几分钟", must: [/切换|换.{0,3}网络/, /关于|重连|重新连接/], ok: true },
  { q: "爆仓后账户变成负31，还要我补吗", must: [/截图/], ok: true },
  { q: "我的单子突然不见了", must: [/历史/, /止损|止盈/], ok: true },
  { q: "开户要地址证明吗？我在国内", must: [/不用|不需要/] },
  { q: "我拿外国护照，人在中国，能开户吗", must: [/签证|居留/] },
  { q: "模拟账户怎么开", must: [/客户门户/, /免费/] },
  { q: "佣金怎么提现", must: [/出金/] },
  { q: "我客户没开代理，他的返佣归谁？", must: [/你|上级/] },
  { q: "代理的开户链接在哪里", must: [/组别/] },
  { q: "客户没挂到我名下怎么办", must: [/3 ?天/, /邮箱/], ok: true },
  { q: "周末做比特币的返佣什么时候到", must: [/周一/] },
  { q: "停盘前为什么杠杆变低了", must: [/公告|提前/] },
  { q: "Exness 最低入金多少", must: [/10 ?美元/, /200/] },
  { q: "Exness 杠杆最高多少", must: [/无限/, /5,?000/] },
  { q: "怎么开户", must: [/tmgm-kai-hu|exness-kai-hu/] },
  { q: "STD和RAW07做黄金哪个划算", must: [/12/, /短线|剥头皮|EA/] },
  { q: "你们靠什么赚钱，返佣全给我图啥", must: [/100 ?%|不抽成/, /奖励/] },
  { q: "骗子吧", must: [/碰不到|不经手|直接进/, /核对|验证|看到/] },
  { q: "SWIFT码填了以后银行地址跟网页上对不上", must: [/不影响|没问题|没关系/, /收款/] },
  { q: "你们链接不翻墙能打开吗", must: [/不用|不需要|可以/, /浏览器|流量/], ok: true },
  { q: "白银一手返多少", must: [/6\.93|4\.62/] , ok: true },
  { q: "TMGM和Exness哪个好", must: [/选 ?TMGM|TMGM.{0,4}适合|适合.{0,12}TMGM/, /选 ?Exness|Exness.{0,4}适合|适合.{0,12}Exness/, /^(?!.*不(能)?(替你|为你|给你)?推荐)/s] },
  { q: "极付宝是什么", must: [/人民币/, /3,?000/] },
  { q: "未满18能开户吗", must: [/不(能|行|可以)/, /18/] },
  { q: "开户审核要多久", must: [/几(个)?小时/] },
  { q: "怎么从STD换成RAW07", must: [/新建|另开|新开/] },
  { q: "在哪里下载MT5", must: [/App Store/, /下载/] },
  { q: "苹果手机下载不了MT5", must: [/App Store/, /MetaTrader/] },
  { q: "改绑手机号怎么弄", must: [/个人资料|My Profile/i] },
  { q: "怎么注销账户", must: [/出金/, /support@tmgm\.com/], ok: true },
  { q: "我不想用邮箱注册 手机号行不行", must: [/不行|不能|不可以/, /邮箱/] },
  { q: "持仓几秒的单子算返佣吗", must: [/有|算/, /平仓/] },
  { q: "点差现在多少", must: [/32/, /9/, /市场报价/] },
  { q: "入金有赠金活动吗", must: [/Cashback/i, /活动/] }
];

async function ask(item, n, retry = 2) {
  const res = await fetch("https://max-rebate.com/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json", Origin: "https://max-rebate.com", "User-Agent": "MaxRebate-Check/1.0 (Claude)",
      ...(version ? { "Cloudflare-Workers-Version-Overrides": `max-rebate-chat="${version}"` } : {})
    },
    body: JSON.stringify({ messages: [{ role: "user", content: item.q }], lang: "zh-CN", page: "/", conversation: `evalq${n}x${Date.now().toString(36)}` })
  });
  if (res.status === 503 && retry) {
    await new Promise((r) => setTimeout(r, 12_000));
    return ask(item, n, retry - 1);
  }
  const data = await res.json().catch(() => ({}));
  const r = data.reply || "";
  const bad = [];
  if (!r) bad.push(`HTTP ${res.status} ${JSON.stringify(data)}`);
  for (const re of item.must) if (!re.test(r)) bad.push(`missing ${re}`);
  if (!item.ok) for (const re of DEFLECT) if (re.test(r)) bad.push(`deflects: ${r.match(re)[0]}`);
  if (!item.ok && data.needs_human) bad.push("handed to a person");
  for (const re of NEVER) if (re.test(r)) bad.push(`never say ${re}`);
  if (r.replace(/https?:\S+/g, "").length > 220) bad.push(`long: ${r.length}`);
  return { n, q: item.q, r, bad, human: data.needs_human };
}

const todo = Q.map((item, i) => [item, i + 1]).filter(([, n]) => !only || only.has(n));
const out = [];
await Promise.all(Array.from({ length: 2 }, async () => {
  while (todo.length) { const [item, n] = todo.shift(); out.push(await ask(item, n).catch((e) => ({ n, q: item.q, r: "", bad: [String(e)] }))); }
}));
out.sort((a, b) => a.n - b.n);
for (const o of out) {
  console.log(`${o.bad.length ? "FAIL" : "ok  "} ${o.n}. ${o.q}${o.human ? "  [→ person]" : ""}\n     ${o.r.replace(/\n+/g, " / ")}`);
  for (const b of o.bad) console.log(`     ! ${b}`);
}
console.log(`\n${out.filter((o) => !o.bad.length).length}/${out.length} clear answers`);
