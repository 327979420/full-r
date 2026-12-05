// Renders the platform cards and comparison table on fan-yong-ping-tai.html
// from data/platforms.json. Run after editing the registry; --check fails if stale.
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const check = process.argv.includes("--check");
const data = JSON.parse(await readFile(path.join(root, "data/platforms.json"), "utf8"));
const live = data.platforms.filter((p) => p.status === "live");

const context = { window: {} };
vm.createContext(context);
vm.runInContext(await readFile(path.join(root, "assets/site-config.js"), "utf8"), context);
const referrals = context.window.MAX_REBATE_CONFIG.referrals;

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const errors = [];
for (const p of live) {
  if (!referrals[p.id]) errors.push(`${p.id}: no referrals.${p.id} in assets/site-config.js`);
  for (const key of ["page", "logo", "rate", "facts"]) if (!p[key]) errors.push(`${p.id}: missing ${key}`);
}
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }

const labels = data.factLabels;
const cards = live.map((p) => `<article class="pf-card" id="pf-${p.id}">` +
  `<div class="pf-logo${p.logo.dark ? " is-dark" : ""}"><img src="${esc(p.logo.src)}" width="${p.logo.width}" height="${p.logo.height}" alt="${esc(p.name)} logo" loading="lazy" decoding="async"></div>` +
  `<div class="pf-head"><h2>${esc(p.name)}</h2><span class="pf-status">已上线</span></div>` +
  `<p class="pf-rate"><strong>${esc(p.rate.value)}</strong><span>${esc(p.rate.unit)}</span><small>${esc(p.rate.note)}</small></p>` +
  `<dl class="pf-facts">${["method", "payout", "join"].map((k) => `<div><dt>${esc(labels[k])}</dt><dd>${esc(p.facts[k])}</dd></div>`).join("")}</dl>` +
  `<div class="pf-actions"><a class="btn btn-primary" href="${esc(p.page)}">查看 ${esc(p.name)} 返佣</a><a class="btn btn-ghost" href="#" data-referral="${esc(p.id)}">开户 ↗</a></div>` +
  `</article>`).join("\n");

const compare = `<div class="table-scroll" role="region" aria-label="返佣平台对比" tabindex="0"><table><thead><tr><th>项目</th>${live.map((p) => `<th>${esc(p.name)}</th>`).join("")}</tr></thead><tbody>` +
  ["method", "payout", "join", "existing"].map((k) => `<tr><td>${esc(labels[k])}</td>${live.map((p) => `<td>${esc(p.facts[k])}</td>`).join("")}</tr>`).join("") +
  `</tbody></table></div>`;

const file = path.join(root, "fan-yong-ping-tai.html");
const source = await readFile(file, "utf8");
const replace = (s, name, html) => {
  const re = new RegExp(`(<!-- platforms:${name} -->)[\\s\\S]*?(<!-- /platforms:${name} -->)`);
  if (!re.test(s)) throw new Error(`fan-yong-ping-tai.html is missing the platforms:${name} markers`);
  return s.replace(re, (_, open, close) => `${open}\n${html}\n${close}`);
};
const next = replace(replace(source, "cards", cards), "compare", compare);

if (check) {
  if (next !== source) { console.error("Platforms page is stale: run node scripts/build-platforms.mjs"); process.exit(1); }
  console.log("Platforms page: up to date.");
} else if (next !== source) {
  await writeFile(file, next);
  console.log("Platforms page: updated.");
} else {
  console.log("Platforms page: up to date.");
}
