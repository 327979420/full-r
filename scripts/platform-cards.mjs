// Homepage platform picker: one card per live platform in data/platforms.json, in the page's language.
// Used by scripts/build-locales.mjs for index.html and every language homepage, so adding a platform
// to the registry is enough to show it on all homepages. Labels shared by every card live in
// assets/home-i18n.js (rebateLabel, factPayout, factExisting, openAccount, inviteCode, copy, copied).
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function checkHomeCards(registry, langs, referrals) {
  const errors = [];
  for (const p of registry.platforms.filter((x) => x.status === "live")) {
    const h = p.home;
    if (!h) { errors.push(`${p.id}: missing "home" (homepage card) in data/platforms.json`); continue; }
    if (!referrals[p.id]) errors.push(`${p.id}: no referrals.${p.id} in assets/site-config.js`);
    for (const lang of langs) {
      for (const [name, value] of [["tag", h.tag], ["intro", h.intro], ["rate.unit", h.rate?.unit], ["rate.note", h.rate?.note], ["payout", h.payout], ["existing", h.existing], ["more", h.more]]) {
        if (!value || typeof value[lang] !== "string") errors.push(`${p.id}: home.${name} has no ${lang} text`);
      }
    }
  }
  return errors;
}

export function renderHomeCards(registry, lang, t) {
  const live = registry.platforms.filter((p) => p.status === "live");
  const cards = live.map((p) => {
    const h = p.home;
    const code = h.code
      ? `<div><dt>${esc(t.inviteCode)}</dt><dd class="broker-code"><code>${esc(h.code)}</code><button type="button" data-copy="${esc(h.code)}" data-copied="${esc(t.copied)}">${esc(t.copy)}</button></dd></div>`
      : "";
    return `<article class="broker-card" id="pick-${esc(p.id)}">` +
      `<div class="broker-head${p.logo.dark ? " dark" : ""}"><img src="${esc(p.logo.src)}" width="${p.logo.width}" height="${p.logo.height}" decoding="async" alt="${esc(p.name)}"><span class="broker-tag">${esc(h.tag[lang])}</span></div>` +
      `<div class="broker-body"><p class="broker-intro">${esc(h.intro[lang])}</p>` +
      `<div class="broker-rate"><span class="broker-rate-label">${esc(t.rebateLabel)}</span><b>${esc(h.rate.value)}</b><span class="broker-rate-unit">${esc(h.rate.unit[lang])}</span><span class="broker-rate-note">${esc(h.rate.note[lang])}</span></div>` +
      `<dl class="broker-facts"><div><dt>${esc(t.factPayout)}</dt><dd>${esc(h.payout[lang])}</dd></div><div><dt>${esc(t.factExisting)}</dt><dd>${esc(h.existing[lang])}</dd></div>${code}</dl>` +
      `<div class="reg-row">${h.regs.map((r) => `<span class="reg">${esc(r)}</span>`).join("")}</div>` +
      `<div class="broker-actions"><a class="broker-open" href="#" data-referral="${esc(p.id)}" target="_blank" rel="noopener">${esc(t.openAccount.replace("{name}", p.name))}<span aria-hidden="true">↗</span></a>` +
      `<a class="broker-more" href="${esc(p.page)}">${esc(h.more[lang])}</a></div></div></article>`;
  });
  return `<div class="broker-grid" data-count="${live.length}">${cards.join("")}</div>`;
}
