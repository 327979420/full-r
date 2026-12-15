// Build one static homepage per language so search engines and AI crawlers can index every
// language, not only Simplified Chinese.
//
// index.html (zh-CN) stays the source. Its text comes from assets/home-i18n.js through
// data-i18n attributes, which home.js swaps in the browser. This script applies the same
// translations at build time and writes en.html, zh-hant.html, ms.html and th.html with their
// own <title>, description, canonical URL, structured data (including FAQPage from the visible
// FAQ) and hreflang links. It also keeps
// the head of index.html (title, description, hreflang) in step with the translation file.
//
//   node scripts/build-locales.mjs          -> update files
//   node scripts/build-locales.mjs --check  -> exit 1 if any page is out of date

import { readFile, writeFile } from "node:fs/promises";
import vm from "node:vm";
import process from "node:process";
import { syncFaq } from "./faq-schema.mjs";
import { checkHomeCards, renderHomeCards } from "./platform-cards.mjs";

const SITE = "https://max-rebate.com";
// key = translation key in home-i18n.js; hreflang/htmlLang = what crawlers see.
const LOCALES = [
  { key: "zh-CN", file: "index.html", hreflang: "zh-CN", htmlLang: "zh-CN" },
  { key: "zh-TW", file: "zh-hant.html", hreflang: "zh-Hant", htmlLang: "zh-Hant" },
  { key: "en", file: "en.html", hreflang: "en", htmlLang: "en" },
  { key: "ms", file: "ms.html", hreflang: "ms", htmlLang: "ms" },
  { key: "th", file: "th.html", hreflang: "th", htmlLang: "th" }
];
// Links that have a page in the reader's language. Tutorials translate themselves with ?lang=.
const LOCAL_LINKS = {
  en: { "tmgm-fan-yong.html": "rebate-ib-guide-en.html", "tmgm-dai-li.html": "tutorial-ib.html?lang=en", "shipin.html": "videos-en.html" },
  ms: { "shipin.html": "videos-en.html" },
  th: { "shipin.html": "videos-en.html" }
};
const checkOnly = process.argv.includes("--check");

const escapeText = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escapeAttr = (s) => escapeText(s).replace(/"/g, "&quot;");
const urlOf = (file) => (file === "index.html" ? `${SITE}/` : `${SITE}/${file}`);

const context = { window: {} };
vm.createContext(context);
vm.runInContext(await readFile("assets/home-i18n.js", "utf8"), context);
const T = context.window.MAX_REBATE_TRANSLATIONS;
vm.runInContext(await readFile("assets/site-config.js", "utf8"), context);
const registry = JSON.parse(await readFile("data/platforms.json", "utf8"));
const cardErrors = checkHomeCards(registry, LOCALES.map((l) => l.key), context.window.MAX_REBATE_CONFIG.referrals);
if (cardErrors.length) {
  console.error(cardErrors.join("\n"));
  process.exit(1);
}

// Homepage platform picker: rendered from data/platforms.json between the platform-cards markers.
function setCards(html, locale) {
  return setTag(
    html,
    /<!-- platform-cards -->[\s\S]*?<!-- \/platform-cards -->/,
    () => `<!-- platform-cards -->${renderHomeCards(registry, locale.key, T[locale.key])}<!-- /platform-cards -->`,
    "platform-cards markers"
  ).replace(/(<small class="platform-names">)[^<]*(<\/small>)/g, (_, open, close) =>
    `${open}${escapeText(registry.platforms.filter((p) => p.status === "live").map((p) => p.name).join(" · "))}${close}`
  );
}

function setTag(html, re, replacement, label) {
  if (!re.test(html)) throw new Error(`index.html: cannot find ${label}`);
  return html.replace(re, replacement);
}

function setHead(html, locale) {
  // Walkthrough videos: the Mandarin one is kept on zh-CN and zh-TW pages only. The English one sits
  // in index.html inside <!--non-zh:…:non-zh--> comments (inert on the Chinese homepage) and is unwrapped
  // on every other language page. index.html is the source, so it keeps them.
  if (locale.key.startsWith("zh")) {
    if (locale.file !== "index.html") html = html.replace(/<!--non-zh:[\s\S]*?:non-zh-->\n?/g, "");
  } else {
    html = html.replace(/<!--zh-only-->[\s\S]*?<!--\/zh-only-->\n?/g, "");
    html = html.replace(/<!--non-zh:([\s\S]*?):non-zh-->/g, "$1");
  }
  const t = T[locale.key];
  const url = urlOf(locale.file);
  html = setTag(html, /<html\b[^>]*>/i, `<html lang="${locale.htmlLang}" data-page-lang="${locale.key}">`, "<html>");
  html = setTag(html, /<title>[\s\S]*?<\/title>/i, `<title>${escapeText(t.metaTitle)}</title>`, "<title>");
  html = setTag(html, /<meta name="description" content="[^"]*">/i, `<meta name="description" content="${escapeAttr(t.metaDesc)}">`, "meta description");
  html = setTag(html, /<meta property="og:title" content="[^"]*">/i, `<meta property="og:title" content="${escapeAttr(t.metaTitle)}">`, "og:title");
  html = setTag(html, /<meta property="og:description" content="[^"]*">/i, `<meta property="og:description" content="${escapeAttr(t.metaDesc)}">`, "og:description");
  html = setTag(html, /<meta property="og:url" content="[^"]*">/i, `<meta property="og:url" content="${url}">`, "og:url");
  html = setTag(html, /<link rel="canonical" href="[^"]*">/i, `<link rel="canonical" href="${url}">`, "canonical");

  // hreflang: every language version lists all versions, with the Chinese homepage as default.
  html = html.replace(/<link rel="alternate" hreflang="[^"]*" href="[^"]*">\n?/gi, "");
  const alternates = [
    ...LOCALES.map((l) => `<link rel="alternate" hreflang="${l.hreflang}" href="${urlOf(l.file)}">`),
    `<link rel="alternate" hreflang="x-default" href="${SITE}/">`
  ].join("\n");
  html = html.replace(/(<link rel="canonical" href="[^"]*">)/i, `$1\n${alternates}`);
  return html;
}

function setStructuredData(html, locale) {
  const t = T[locale.key];
  const url = urlOf(locale.file);
  return setTag(
    html,
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/i,
    (_, json) => {
      const data = JSON.parse(json);
      const graph = (data["@graph"] || []).filter((node) => node["@type"] !== "WebPage");
      graph.unshift({
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: t.metaTitle,
        description: t.metaDesc,
        inLanguage: locale.htmlLang,
        isPartOf: { "@id": `${SITE}/#website` },
        about: { "@id": `${SITE}/#organization` }
      });
      return `<script type="application/ld+json">${JSON.stringify({ ...data, "@graph": graph })}</script>`;
    },
    "JSON-LD"
  );
}

function setBody(html, locale) {
  const t = T[locale.key];
  html = html.replace(/(<([a-z0-9]+)\b[^>]*\bdata-i18n="([^"]+)"[^>]*>)([\s\S]*?)(<\/\2>)/gi, (whole, open, _tag, key, _old, close) => {
    if (typeof t[key] !== "string") return whole;
    const text = key === "heroTitle" ? t[key].split("\n").map(escapeText).join("<br>") : escapeText(t[key]);
    return `${open}${text}${close}`;
  });
  html = html.replace(/(<a\b[^>]*\bhref=")([^"#?]+\.html)"/gi, (whole, start, href) => {
    const local = LOCAL_LINKS[locale.key]?.[href] || (href.startsWith("tutorial-") ? `${href}?lang=${locale.key}` : href);
    return `${start}${local}"`;
  });
  // Application links say which homepage sent the visitor and open the form in its language.
  html = html.replace(/(href="apply\.html\?[^"]*from=home)"/g, `$1-${locale.key}&amp;lang=${locale.key}"`);
  // Pre-select this language in the switcher.
  html = html.replace(/<option value="([^"]+)"( selected)?>/g, (_, value) =>
    `<option value="${value}"${value === locale.key ? " selected" : ""}>`
  );
  return html;
}

const stale = [];
const root = LOCALES[0];
const original = await readFile(root.file, "utf8");
const source = setCards(setStructuredData(setHead(original, root), root), root);
const outputs = new Map([[root.file, syncFaq(source)]]);
for (const locale of LOCALES.slice(1)) {
  outputs.set(locale.file, syncFaq(setBody(setCards(setStructuredData(setHead(source, locale), locale), locale), locale)));
}

for (const [file, next] of outputs) {
  let current = "";
  try {
    current = await readFile(file, "utf8");
  } catch {
    /* new page */
  }
  if (next !== current) {
    stale.push(file);
    if (!checkOnly) await writeFile(file, next);
  }
}

if (checkOnly && stale.length) {
  console.error(`Language pages out of date: ${stale.join(", ")}\nRun: node scripts/build-locales.mjs`);
  process.exit(1);
}
console.log(stale.length ? `Language pages updated: ${stale.join(", ")}` : "Language pages: everything up to date.");
