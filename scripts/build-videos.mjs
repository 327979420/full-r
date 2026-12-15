// Video watch pages and the video hubs (shipin.html, videos-en.html) from data/videos.json.
// One page per video, with the video as the page's main content so search engines index it
// as a video; VideoObject with key moments (Clip), captions, narration and actions.
// Run after editing the registry, then node scripts/seo-sync.mjs. --check fails if stale.
import { readFile, writeFile, stat } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const check = process.argv.includes("--check");
const SITE = "https://max-rebate.com";
const { videos } = JSON.parse(await readFile(path.join(root, "data/videos.json"), "utf8"));

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const json = (o) => JSON.stringify(o).replace(/</g, "\\u003c");
const clock = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const iso = (s) => `PT${s >= 60 ? `${Math.floor(s / 60)}M` : ""}${s % 60 ? `${s % 60}S` : ""}`;
const stem = (title) => title.replace(/\s*[｜|]\s*((外汇)?满返网|Max Rebate)\s*$/, "");

// Script versions follow the rest of the site, so a site-wide version bump keeps these pages in step.
const shell = { zh: await readFile(path.join(root, "zhinan.html"), "utf8") };
const version = (asset) => (shell.zh.match(new RegExp(`${asset.replace(/[.]/g, "\\.")}\\?v=([\\w-]+)`)) || [])[1];
const v = Object.fromEntries(["assets/guide-ui.css", "assets/site-config.js", "assets/analytics.js", "assets/chat-widget.js", "assets/site-links.js", "assets/guide-ui.js"].map((a) => [a, version(a)]));
for (const [asset, ver] of Object.entries(v)) if (!ver) throw new Error(`zhinan.html: cannot find the version of ${asset}`);

const L = {
  "zh-CN": {
    home: "index.html", hub: "shipin.html", hubName: "视频教程", homeName: "首页",
    navAria: "主导航", guides: "zhinan.html",
    nav: (from) => [["fan-yong-ping-tai.html", "rebates", "返佣"], ["tmgm-dai-li.html", "ib", "代理"], ["tmgm-kai-hu.html", "open", "开户"], [`apply.html?from=${from}`, "apply", "提交申请"], ["zhinan.html", "guides", "指南"], ["shipin.html", "videos", "视频"]],
    yt: '<a class="yt-link" href="https://www.youtube.com/@MaxRebater" target="_blank" rel="noopener" aria-label="YouTube 频道" title="YouTube 频道" style="display:inline-flex;align-items:center;gap:5px;padding:6px 10px;border-radius:8px;background:#ff0000;color:#fff;font-size:12px;font-weight:800;line-height:1;white-space:nowrap;text-decoration:none"><svg width="10" height="12" viewBox="0 0 10 12" aria-hidden="true"><path d="M0 0v12l10-6z" fill="#fff"/></svg>YouTube</a>',
    footer: (pair) => `<footer class="footer"><div class="wrap"><strong>Max Rebate · 外汇满返网</strong><p>独立交易返佣服务网站，并非任何交易平台的官方网站。</p><p class="risk">差价合约、外汇及其他杠杆产品具有高风险，可能导致快速亏损。本网站不提供个人投资建议。</p><p><a href="about.html">关于我们</a> · <a href="risk-disclaimer.html">风险声明</a> · <a href="contact.html">联系我们</a> · <a href="https://www.youtube.com/@MaxRebater" target="_blank" rel="noopener">YouTube</a>${pair ? ` · <a href="${pair}" lang="en">English</a>` : ""}</p></div></footer>`,
    mobile: (from) => `<nav class="mobilebar" aria-label="快捷操作"><a class="referral" href="tutorial-open.html" target="_blank" rel="noopener" data-mr-label="open">开户</a><a class="mobile-apply" href="apply.html?from=${from}" data-mr-label="apply">提交申请</a><a href="contact.html" data-mr-label="contact">联系</a></nav>`,
    captions: "中文字幕", narration: "视频要点与旁白", narrationNote: "点时间可跳到对应位置。",
    next: "下一步", allVideos: "全部视频", duration: "时长",
    hubTitle: "视频教程：TMGM、Exness 返佣实操与问答｜外汇满返网",
    hubH1: "视频教程", hubEyebrow: "VIDEO GUIDES",
    hubIntro: "实操演示和半分钟问答：返佣怎么拿、多久到账、出金多快，带字幕和旁白全文。",
    hubDesc: "满返网视频教程：TMGM、Exness 返佣怎么拿、怎么算、多久到账，出金多久到账，老账户怎么办。实操演示和半分钟问答，带中文字幕、旁白全文和开户、申请入口。",
    otherHub: ["videos-en.html", "English videos →", "en"], publisher: "外汇满返网 Max Rebate"
  },
  en: {
    home: "en.html", hub: "videos-en.html", hubName: "Video guides", homeName: "Home",
    navAria: "Main navigation", guides: "zhinan.html#english",
    nav: (from) => [["en.html#rebates", "rebates", "Rebates"], ["rebate-ib-guide-en.html", "ib", "IB"], ["tutorial-open.html?lang=en", "open", "Open account"], [`apply.html?lang=en&amp;from=${from}`, "apply", "Apply"], ["zhinan.html#english", "guides", "Guides"], ["videos-en.html", "videos", "Videos"]],
    yt: '<a class="yt-link" href="https://www.youtube.com/@MaxRebater" target="_blank" rel="noopener" aria-label="YouTube channel" title="YouTube channel" style="display:inline-flex;align-items:center;gap:5px;padding:6px 10px;border-radius:8px;background:#ff0000;color:#fff;font-size:12px;font-weight:800;line-height:1;white-space:nowrap;text-decoration:none"><svg width="10" height="12" viewBox="0 0 10 12" aria-hidden="true"><path d="M0 0v12l10-6z" fill="#fff"/></svg>YouTube</a>',
    footer: (pair) => `<footer class="footer"><div class="wrap"><strong>Max Rebate</strong><p>Independent trading rebate service. Not the official website of any trading platform.</p><p class="risk">CFDs are high-risk leveraged products and can cause rapid losses. Rebates may reduce part of trading costs but do not constitute investment advice or a profit guarantee.</p><p><a href="privacy.html">Privacy notice</a> · <a href="https://www.youtube.com/@MaxRebater" target="_blank" rel="noopener">YouTube</a>${pair ? ` · <a href="${pair}" lang="zh-CN">中文版</a>` : ""}</p></div></footer>`,
    mobile: (from) => `<nav class="mobilebar" aria-label="Quick actions"><a class="referral" href="tutorial-open.html" target="_blank" rel="noopener" data-mr-label="open">Open account</a><a class="mobile-apply" href="apply.html?lang=en&amp;from=${from}" data-mr-label="apply">Apply</a><a href="contact.html?lang=en" data-mr-label="contact">Contact</a></nav>`,
    captions: "English", narration: "Key moments and narration", narrationNote: "Select a time to jump to that point.",
    next: "Next steps", allVideos: "All videos", duration: "Length",
    hubTitle: "Video Guides: TMGM & Exness Rebates | Max Rebate",
    hubH1: "Video guides", hubEyebrow: "VIDEO GUIDES",
    hubIntro: "Short demos of the real site showing how to get your trading rebates, with captions and full narration.",
    hubDesc: "Max Rebate video guides: short demos of the real site showing how to get TMGM and Exness rebates, with English captions, full narration and links to open an account or apply.",
    otherHub: ["shipin.html", "中文视频 →", "zh-CN"], publisher: "Max Rebate"
  }
};
const HUB_PAIR = { "shipin.html": "videos-en.html", "videos-en.html": "shipin.html" };

const errors = [];
const exists = async (f) => stat(path.join(root, f)).then((s) => s.isFile(), () => false);
for (const video of videos) {
  if (!L[video.lang]) errors.push(`${video.page}: unsupported lang ${video.lang}`);
  for (const ext of ["mp4", "jpg", `${video.captions}.vtt`]) {
    if (!(await exists(`assets/video/${video.file}.${ext}`))) errors.push(`${video.page}: missing assets/video/${video.file}.${ext}`);
  }
  if (video.pair && !videos.some((o) => o.page === video.pair && o.pair === video.page)) errors.push(`${video.page}: pair ${video.pair} must exist and point back`);
  const times = video.chapters.map((c) => c.t);
  if (times[0] !== 0 || times.some((t, i) => i && t <= times[i - 1]) || times.at(-1) >= video.seconds) errors.push(`${video.page}: chapter times must start at 0, increase and stay under ${video.seconds}s`);
}
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }

const url = (file) => `${SITE}/${file}`;
const crumbs = (items) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, file], i) => ({ "@type": "ListItem", position: i + 1, name, item: file === "index.html" ? `${SITE}/` : url(file) }))
});

function head({ lang, title, description, file, image, ogType, alternates, ld }) {
  const alt = alternates
    ? Object.entries(alternates).map(([hl, f]) => `<link rel="alternate" hreflang="${hl}" href="${url(f)}">`).join("\n") +
      `\n<link rel="alternate" hreflang="x-default" href="${url(alternates["zh-CN"])}">\n`
    : "";
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="index,follow,max-image-preview:large,max-video-preview:-1">
<link rel="canonical" href="${url(file)}">
${alt}<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<meta property="og:type" content="${ogType}">
<meta property="og:title" content="${esc(stem(title))}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url(file)}">
<meta property="og:image" content="${image.src}">
<meta property="og:image:width" content="${image.w}">
<meta property="og:image:height" content="${image.h}">
<meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="seo-pages.css">
<link rel="stylesheet" href="assets/guide-ui.css?v=${v["assets/guide-ui.css"]}">
<link rel="stylesheet" href="assets/video-page.css?v=20261210-1">
<script type="application/ld+json" data-seo="video">${json(ld)}</script>
</head>
<body class="secondary-page has-mobile-actions">
`;
}

function top(t, from) {
  return `<header class="top"><div class="wrap nav"><a class="brand" href="${t.home}"><span class="brand-mark" aria-hidden="true">MR</span><span class="brand-copy"><span class="brand-word">MAX <span>REBATE</span></span><span class="brand-sub">外汇满返网</span></span></a><nav class="navlinks" aria-label="${t.navAria}">${t.nav(from).map(([href, key, label]) => `<a href="${href}" data-mr-label="${key}">${label}</a>`).join("")}</nav>${t.yt}</div></header>\n`;
}

function tail(t, from, pair) {
  return `${t.footer(pair)}
<script src="assets/site-config.js?v=${v["assets/site-config.js"]}" defer></script>
<script src="assets/analytics.js?v=${v["assets/analytics.js"]}" defer></script>
<script src="assets/chat-widget.js?v=${v["assets/chat-widget.js"]}" defer></script>
${t.mobile(from)}
<script src="assets/site-links.js?v=${v["assets/site-links.js"]}" defer></script>
<script src="assets/guide-ui.js?v=${v["assets/guide-ui.js"]}" defer></script>
<script src="assets/video-page.js?v=20261210-1" defer></script>
</body>
</html>
`;
}

function actionLink(a, i) {
  const cls = `btn ${i === 0 ? "btn-primary" : "btn-ghost"}`;
  if (a.referral) return `<a class="${cls}" href="${esc(a.fallback)}" data-referral="${esc(a.referral)}" target="_blank" rel="noopener">${esc(a.label)}</a>`;
  return `<a class="${cls}" href="${esc(a.href)}">${esc(a.label)}</a>`;
}

function watchPage(video) {
  const t = L[video.lang];
  const from = video.page.replace(/\.html$/, "");
  const media = `assets/video/${video.file}`;
  const end = (i) => (video.chapters[i + 1]?.t ?? video.seconds);
  const object = {
    "@type": "VideoObject",
    "@id": `${url(video.page)}#video`,
    name: stem(video.metaTitle),
    description: video.description,
    thumbnailUrl: [url(`${media}.jpg`)],
    uploadDate: video.uploadDate,
    duration: iso(video.seconds),
    contentUrl: url(`${media}.mp4`),
    inLanguage: video.lang,
    isFamilyFriendly: true,
    transcript: video.chapters.map((c) => c.text).join(video.lang === "en" ? " " : ""),
    hasPart: video.chapters.map((c, i) => ({ "@type": "Clip", name: c.title, startOffset: c.t, endOffset: end(i), url: `${url(video.page)}?t=${c.t}` })),
    publisher: { "@id": `${SITE}/#organization`, name: t.publisher, logo: { "@type": "ImageObject", url: `${SITE}/assets/logo-512.png` } },
    mainEntityOfPage: url(video.page),
    ...(video.youtube ? { sameAs: [video.youtube] } : {})
  };
  const ld = { "@context": "https://schema.org", "@graph": [object, crumbs([[t.homeName, t.home], [t.hubName, t.hub], [video.crumb, video.page]])] };
  const alternates = video.pair ? { [video.lang]: video.page, [videos.find((o) => o.page === video.pair).lang]: video.pair } : null;
  // Up to three other videos in the same language: the ones after this one in the registry, wrapping round.
  const same = videos.filter((o) => o.lang === video.lang);
  const others = same.slice(same.indexOf(video) + 1).concat(same.slice(0, same.indexOf(video))).slice(0, 3);
  return head({ lang: video.lang, title: video.metaTitle, description: video.description, file: video.page, image: { src: url(`${media}.jpg`), w: 1280, h: 720 }, ogType: "video.other", alternates, ld }) +
    top(t, from) +
    `<section class="hero video-hero"><div class="wrap"><div class="breadcrumb"><a href="${t.home}">${t.homeName}</a> / <a href="${t.hub}">${t.hubName}</a> / ${esc(video.crumb)}</div><div class="eyebrow">${esc(video.eyebrow)}</div><h1>${esc(video.h1)}</h1><p>${esc(video.intro)}</p></div></section>
<main><div class="wrap">
<section class="watch" aria-label="${esc(stem(video.metaTitle))}"><video controls preload="metadata" playsinline width="1280" height="720" poster="${media}.jpg" data-video="${esc(from)}"><source src="${media}.mp4" type="video/mp4"><track kind="captions" src="${media}.${video.captions}.vtt" srclang="${video.captions}" label="${t.captions}" default></video>
<div class="watch-actions">${video.actions.map(actionLink).join("")}</div></section>
<section class="card" id="narration"><h2>${t.narration}</h2><p class="muted">${t.narrationNote} ${t.duration} ${clock(video.seconds)}</p><ol class="chapters">${video.chapters.map((c) => `<li><a class="chapter-time" href="${video.page}?t=${c.t}" data-t="${c.t}">${clock(c.t)}</a><div><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></div></li>`).join("")}</ol></section>
<section class="card" id="next"><h2>${t.next}</h2><div class="related">${video.related.map((r) => `<a href="${esc(r.href)}">${esc(r.label)}</a>`).join("")}${others.map((o) => `<a href="${o.page}">${esc(o.h1)}</a>`).join("")}<a href="${t.hub}">${t.allVideos}</a></div></section>
</div></main>
` + tail(t, from, video.pair);
}

function hubPage(file, lang) {
  const t = L[lang];
  const list = videos.filter((o) => o.lang === lang).sort((a, b) => b.uploadDate.localeCompare(a.uploadDate));
  const from = file.replace(/\.html$/, "");
  const pair = HUB_PAIR[file];
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CollectionPage", name: t.hubH1, description: t.hubDesc, url: url(file), inLanguage: lang,
        mainEntity: { "@type": "ItemList", itemListElement: list.map((o, i) => ({ "@type": "ListItem", position: i + 1, url: url(o.page), name: stem(o.metaTitle) })) } },
      crumbs([[t.homeName, t.home], [t.hubName, file]])
    ]
  };
  const [otherFile, otherLabel, otherLang] = t.otherHub;
  return head({ lang, title: t.hubTitle, description: t.hubDesc, file, image: { src: url(`assets/video/${list[0].file}.jpg`), w: 1280, h: 720 }, ogType: "website", alternates: { [lang]: file, [otherLang]: otherFile }, ld }) +
    top(t, from) +
    `<section class="hero video-hero"><div class="wrap"><div class="breadcrumb"><a href="${t.home}">${t.homeName}</a> / ${t.hubName}</div><div class="eyebrow">${t.hubEyebrow}</div><h1>${t.hubH1}</h1><p>${t.hubIntro}</p></div></section>
<main><div class="wrap">
<div class="video-grid">${list.map((o) => `<a class="video-tile" href="${o.page}"><span class="video-thumb"><img src="assets/video/${o.file}.jpg" width="1280" height="720" alt="" loading="lazy" decoding="async"><span class="video-len">${clock(o.seconds)}</span></span><strong>${esc(o.h1)}</strong><span>${esc(o.intro)}</span></a>`).join("")}</div>
<p class="other-hub"><a href="${otherFile}" lang="${otherLang}">${otherLabel}</a></p>
</div></main>
` + tail(t, from, pair);
}

const outputs = new Map();
for (const video of videos) outputs.set(video.page, watchPage(video));
outputs.set("shipin.html", hubPage("shipin.html", "zh-CN"));
outputs.set("videos-en.html", hubPage("videos-en.html", "en"));

const stale = [];
for (const [file, html] of outputs) {
  const current = await readFile(path.join(root, file), "utf8").catch(() => "");
  if (current === html) continue;
  stale.push(file);
  if (!check) await writeFile(path.join(root, file), html);
}
if (check && stale.length) { console.error(`Video pages are stale (${stale.join(", ")}): run node scripts/build-videos.mjs`); process.exit(1); }
console.log(stale.length ? `Video pages updated: ${stale.join(", ")}` : "Video pages: up to date.");
