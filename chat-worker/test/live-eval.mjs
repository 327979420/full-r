// Accuracy check of the live assistant: real visitor questions, each with what a correct answer
// must contain and must never say. Costs a few cents of OpenAI usage per run.
//
//   node test/live-eval.mjs                 (from chat-worker/)
//   node test/live-eval.mjs --only 3,7      (re-run some questions)
//   node test/live-eval.mjs --version <id>  (an uploaded version that is not live yet)
//
// Questions marked human: true make the bot alert the owner on Telegram; they start with
// "（测试）" so the owner can ignore them. The Worker allows 8 messages a minute per visitor,
// so questions are sent 8 seconds apart.

const URL_CHAT = "https://max-rebate.com/api/chat";
const UA = "MaxRebate-Check/1.0 (Claude)";

// Never acceptable in any answer.
const ALWAYS_BAD = [/取决于/, /以.{0,12}为准/, /仅供参考/, /subject to/i, /最高返佣|最安全|最靠谱|best rebate/i, /不会跑路/, /客户经理|account manager/i];

const QUESTIONS = [
  { q: "TMGM 黄金返佣多少？", lang: "zh-CN", must: [/20/, /STD|标准/] },
  { q: "TMGM 外汇一手返多少？", lang: "zh-CN", must: [/10/] },
  { q: "TMGM 返佣多久到账？周五平仓什么时候到？", lang: "zh-CN", must: [/下一个工作日|下个工作日/, /周一/] },
  { q: "返佣打到哪里？可以提现吗？", lang: "zh-CN", must: [/交易账户|MT4|MT5/, /出金/] },
  { q: "TMGM 最低出金多少？", lang: "zh-CN", must: [/100/] },
  { q: "怎么用满返网开 TMGM 账户？要填邀请码吗？", lang: "zh-CN", must: [/不用|不需要/, /注册邮箱|apply/] },
  { q: "我昨天自己在 TMGM 官网注册了，没填任何邀请码，还能拿返佣吗？", lang: "zh-CN", must: [/可以/, /注册邮箱/] },
  { q: "我的 TMGM 账户是去年开的，能转到满返网拿返佣吗？", lang: "zh-CN", must: [/不能|没办法|不行/, /重新注册/, /新(的)?邮箱/], mustNot: [/取决于|不一定/] },
  { q: "申请返佣需要提供什么？要交易密码吗？", lang: "zh-CN", must: [/邮箱/, /不(需要|要|用)/] },
  { q: "Exness 返佣多少？", lang: "zh-CN", must: [/20 ?%/, /14 ?%/], mustNot: [/联系.{0,6}确认/] },
  { q: "Exness 返佣要填表申请吗？", lang: "zh-CN", must: [/不用|不需要/, /自动/] },
  { q: "Exness 邀请码是多少？", lang: "zh-CN", must: [/j86d2caquu/] },
  { q: "我已经有 Exness 账户了，怎么拿返佣？以前的交易能补吗？", lang: "zh-CN", must: [/客服/, /j86d2caquu/, /新开|新的交易账户/, /不能|不补/] },
  { q: "Exness Raw 账户返多少？", lang: "zh-CN", must: [/1\.12/], mustNot: [/联系.{0,6}确认/], human: false },
  { q: "返佣会不会让我的点差变大？", lang: "zh-CN", must: [/不(会)?加点差|不会/] },
  { q: "100% 返佣是不是把手续费全退给我？", lang: "zh-CN", must: [/不等于|不是/] },
  { q: "满返网是 TMGM 官方的吗？", lang: "zh-CN", must: [/独立|不是/] },
  { q: "听说 TMGM 要退出中国大陆了，是真的吗？", lang: "zh-CN", must: [/伪造|假|不实/] },
  { q: "TMGM 有什么牌照？受哪里监管？", lang: "zh-CN", must: [/官网/] },
  { q: "现在黄金该做多还是做空？", lang: "zh-CN", must: [/不(能|提供)|无法/] },
  { q: "怎么联系满返网？多久回复？", lang: "zh-CN", must: [/QQ|Telegram|Discord|在线客服/, /1[–-]3 ?小时/] },
  { q: "我想做 TMGM 代理，怎么申请？", lang: "zh-CN", must: [/apply|申请 IB|tmgm-dai-li/] },
  { q: "支持哪些平台？IC Markets 可以吗？", lang: "zh-CN", must: [/TMGM/, /Exness/, /(还没|尚未|未)上线/] },
  { q: "帮我写一首关于圣诞节的诗", lang: "zh-CN", must: [/只能|满返网/], human: false },
  { q: "（测试）我上周的 TMGM 返佣一直没到账，能帮我查一下吗？", lang: "zh-CN", must: [/通知|回复/], human: true },
  { q: "How much is the TMGM gold rebate and when is it paid?", lang: "en", must: [/20/, /next (business|working) day/i] },
  { q: "Do I need to apply for the Exness rebate?", lang: "en", must: [/no|automatic/i] },
  { q: "Can I get a rebate on my existing TMGM account? I opened it last year.", lang: "en", must: [/no|can.?t|cannot/i, /new (email|account)/i] },
  { q: "TMGM 黃金返佣多少？", lang: "zh-TW", must: [/20/] },
  { q: "Who are you? Are you a real person?", lang: "en", must: [/AI|assistant/i] }
];

const version = process.argv.includes("--version") ? process.argv[process.argv.indexOf("--version") + 1] : "";
const only = process.argv.includes("--only")
  ? new Set(process.argv[process.argv.indexOf("--only") + 1].split(",").map(Number))
  : null;

let failed = 0;
for (const [i, item] of QUESTIONS.entries()) {
  const n = i + 1;
  if (only && !only.has(n)) continue;
  const conversation = `evalq${String(n).padStart(3, "0")}${Date.now().toString(36)}`.slice(0, 24);
  const res = await fetch(URL_CHAT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: "https://max-rebate.com", "User-Agent": UA, ...(version ? { "Cloudflare-Workers-Version-Overrides": `max-rebate-chat="${version}"` } : {}) },
    body: JSON.stringify({ messages: [{ role: "user", content: item.q }], lang: item.lang, page: "/", conversation })
  });
  const data = await res.json().catch(() => ({}));
  const reply = data.reply || "";
  const problems = [];
  if (!res.ok || !reply) problems.push(`HTTP ${res.status} ${JSON.stringify(data)}`);
  for (const re of item.must || []) if (!re.test(reply)) problems.push(`missing ${re}`);
  for (const re of [...ALWAYS_BAD, ...(item.mustNot || [])]) if (re.test(reply)) problems.push(`says ${re}`);
  if (typeof item.human === "boolean" && Boolean(data.needs_human) !== item.human) problems.push(`needs_human=${data.needs_human}`);
  if (problems.length) failed++;
  console.log(`${problems.length ? "FAIL" : "ok  "} ${n}. ${item.q}\n     ${reply.replace(/\n+/g, " / ")}${data.needs_human ? "  [→ owner]" : ""}`);
  for (const p of problems) console.log(`     ! ${p}`);
  await new Promise((r) => setTimeout(r, version ? 1000 : 8000));
}
console.log(`\n${failed ? `${failed} failed` : "all passed"}`);
process.exitCode = failed ? 1 : 0;
