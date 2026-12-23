(() => {
  'use strict';

  // Support assistant, served by the Worker in chat-worker/ on /api/chat. The widget only appears
  // when GET /api/chat/status says it is enabled (CHAT_ENABLED in chat-worker/wrangler.toml), so
  // nothing shows before the Worker is deployed. Add ?chat=on to a URL to preview it in that tab
  // while CHAT_ENABLED is still "false".
  const ENDPOINT = '/api/chat';
  const config = window.MAX_REBATE_CONFIG || {};
  let preview = false;
  try {
    if (new URLSearchParams(location.search).get('chat') === 'on') sessionStorage.setItem('mr-chat-preview', '1');
    preview = sessionStorage.getItem('mr-chat-preview') === '1';
  } catch (e) { /* storage blocked: no preview */ }

  const TEXT = {
    'zh-CN': {
      open: '在线客服', title: '满返网在线客服', status: '在线 · 一般几秒内回复',
      hours: '人工客服北京时间白天在线，一般 1–3 小时内回复。',
      greeting: '你好！这里是满返网在线客服。TMGM、Exness 的返佣标准、开户和申请流程，都可以直接问。',
      placeholder: '输入你的问题…', send: '发送', thinking: '正在输入',
      human: '转人工', humanTitle: '转给人工客服',
      handoff: '已通知人工客服。北京时间白天一般 1–3 小时内在这个窗口回复。',
      contactAsk: '离开页面也想收到回复？留下 Telegram、微信或邮箱：', contactPlaceholder: 'Telegram / 微信 / 邮箱',
      contactSave: '提交', contactSaved: '收到了，人工客服会联系你：',
      team: '满返网人工客服', bot: '在线客服', sent: '已发送给人工客服，回复会显示在这里。',
      error: '暂时连不上，请稍后再试，或点「转人工」。', limited: '发送太频繁，请一分钟后再试。',
      note: '自动回复由 AI 生成，不构成投资建议。请勿发送密码、验证码或证件。对话会保存，用于回复你。', privacy: '隐私政策',
      channels: '也可以加入', teaser: '有返佣问题？直接问，几秒回复。', closeTeaser: '关闭提示', close: '关闭',
      cardTitle: '在线客服', cardButton: '开始提问', cardText: '直接在网站上问：几秒内自动回复，答不了的转人工客服，回复显示在同一个聊天窗口。',
      suggestions: ['TMGM 黄金返佣多少？', '返佣多久到账？', '已有 TMGM 账户能申请吗？']
    },
    'zh-TW': {
      open: '線上客服', title: '滿返網線上客服', status: '在線 · 一般幾秒內回覆',
      hours: '真人客服北京時間白天在線，一般 1–3 小時內回覆。',
      greeting: '你好！這裡是滿返網線上客服。TMGM、Exness 的返佣標準、開戶和申請流程，都可以直接問。',
      placeholder: '輸入你的問題…', send: '發送', thinking: '正在輸入',
      human: '轉真人', humanTitle: '轉給真人客服',
      handoff: '已通知真人客服。北京時間白天一般 1–3 小時內在這個視窗回覆。',
      contactAsk: '離開頁面也想收到回覆？留下 Telegram、微信或電郵：', contactPlaceholder: 'Telegram / 微信 / 電郵',
      contactSave: '提交', contactSaved: '收到了，真人客服會聯絡你：',
      team: '滿返網真人客服', bot: '線上客服', sent: '已發送給真人客服，回覆會顯示在這裡。',
      error: '暫時連不上，請稍後再試，或點「轉真人」。', limited: '發送太頻繁，請一分鐘後再試。',
      note: '自動回覆由 AI 生成，不構成投資建議。請勿發送密碼、驗證碼或證件。對話會保存，用於回覆你。', privacy: '私隱政策',
      channels: '也可以加入', teaser: '有返佣問題？直接問，幾秒回覆。', closeTeaser: '關閉提示', close: '關閉',
      cardTitle: '線上客服', cardButton: '開始提問', cardText: '直接在網站上問：幾秒內自動回覆，答不了的轉真人客服，回覆顯示在同一個聊天視窗。',
      suggestions: ['TMGM 黃金返佣多少？', '返佣多久到帳？', '已有 TMGM 帳戶能申請嗎？']
    },
    en: {
      open: 'Live support', title: 'Max Rebate live support', status: 'Online · usually replies in seconds',
      hours: 'Our team is online during Beijing daytime and usually replies within 1–3 hours.',
      greeting: 'Hi! This is Max Rebate live support. Ask about TMGM and Exness rebates, opening an account or how to apply.',
      placeholder: 'Type your question…', send: 'Send', thinking: 'Typing',
      human: 'Talk to a person', humanTitle: 'Talk to a person',
      handoff: 'Our team has been notified and usually replies here within 1–3 hours (Beijing daytime).',
      contactAsk: 'Want a reply after you leave? Leave your Telegram, WeChat or email:', contactPlaceholder: 'Telegram / WeChat / email',
      contactSave: 'Send', contactSaved: 'Got it. Our team will contact you at:',
      team: 'Max Rebate team', bot: 'Live support', sent: 'Sent to our team. Their reply will appear here.',
      error: "Can't connect right now. Try again shortly, or tap “Talk to a person”.", limited: 'Too many messages. Please try again in a minute.',
      note: 'Automatic replies are written by AI and are not investment advice. Never send passwords, codes or ID documents. Chats are saved so we can reply.', privacy: 'Privacy',
      channels: 'Also on', teaser: 'Questions about rebates? Ask here. Replies in seconds.', closeTeaser: 'Dismiss', close: 'Close',
      cardTitle: 'Live support', cardButton: 'Start a chat', cardText: 'Ask here on the site: automatic replies in seconds, and anything else goes to our team, who reply in the same chat window.',
      suggestions: ['How much is the TMGM gold rebate?', 'When is the rebate credited?', 'Can an existing TMGM account apply?']
    },
    ms: {
      open: 'Khidmat pelanggan', title: 'Khidmat pelanggan Max Rebate', status: 'Dalam talian · biasanya membalas dalam beberapa saat',
      hours: 'Pasukan kami dalam talian pada waktu siang Beijing dan biasanya membalas dalam 1–3 jam.',
      greeting: 'Hai! Ini khidmat pelanggan Max Rebate. Tanya tentang rebat TMGM dan Exness, membuka akaun atau cara memohon.',
      placeholder: 'Taip soalan anda…', send: 'Hantar', thinking: 'Sedang menaip',
      human: 'Cakap dengan staf', humanTitle: 'Cakap dengan staf',
      handoff: 'Pasukan kami telah dimaklumkan dan biasanya membalas di sini dalam 1–3 jam (waktu siang Beijing).',
      contactAsk: 'Mahu balasan selepas anda keluar? Tinggalkan Telegram, WeChat atau e-mel:', contactPlaceholder: 'Telegram / WeChat / e-mel',
      contactSave: 'Hantar', contactSaved: 'Diterima. Pasukan kami akan menghubungi anda di:',
      team: 'Pasukan Max Rebate', bot: 'Khidmat pelanggan', sent: 'Dihantar kepada pasukan kami. Balasan akan muncul di sini.',
      error: 'Tidak dapat disambung sekarang. Cuba lagi sebentar, atau tekan “Cakap dengan staf”.', limited: 'Terlalu banyak mesej. Sila cuba lagi dalam seminit.',
      note: 'Balasan automatik ditulis oleh AI dan bukan nasihat pelaburan. Jangan hantar kata laluan, kod atau dokumen pengenalan. Perbualan disimpan supaya kami boleh membalas.', privacy: 'Privasi',
      channels: 'Juga di', teaser: 'Ada soalan tentang rebat? Tanya di sini.', closeTeaser: 'Tutup', close: 'Tutup',
      suggestions: ['Berapakah rebat emas TMGM?', 'Bilakah rebat dikreditkan?', 'Bolehkah akaun TMGM sedia ada memohon?']
    },
    th: {
      open: 'บริการลูกค้า', title: 'บริการลูกค้า Max Rebate', status: 'ออนไลน์ · ปกติตอบภายในไม่กี่วินาที',
      hours: 'ทีมงานออนไลน์ช่วงกลางวันตามเวลาปักกิ่ง และปกติตอบภายใน 1–3 ชั่วโมง',
      greeting: 'สวัสดี! ที่นี่คือบริการลูกค้า Max Rebate ถามเรื่องรีเบต TMGM และ Exness การเปิดบัญชี หรือวิธีสมัครได้เลย',
      placeholder: 'พิมพ์คำถามของคุณ…', send: 'ส่ง', thinking: 'กำลังพิมพ์',
      human: 'คุยกับเจ้าหน้าที่', humanTitle: 'คุยกับเจ้าหน้าที่',
      handoff: 'แจ้งทีมงานแล้ว ปกติจะตอบในหน้าต่างนี้ภายใน 1–3 ชั่วโมง (กลางวันเวลาปักกิ่ง)',
      contactAsk: 'อยากได้คำตอบแม้ออกจากหน้านี้? ฝาก Telegram, WeChat หรืออีเมล:', contactPlaceholder: 'Telegram / WeChat / อีเมล',
      contactSave: 'ส่ง', contactSaved: 'ได้รับแล้ว ทีมงานจะติดต่อคุณที่:',
      team: 'ทีม Max Rebate', bot: 'บริการลูกค้า', sent: 'ส่งถึงทีมของเราแล้ว คำตอบจะแสดงที่นี่',
      error: 'เชื่อมต่อไม่ได้ในขณะนี้ ลองใหม่อีกครั้ง หรือกด “คุยกับเจ้าหน้าที่”', limited: 'ส่งข้อความถี่เกินไป โปรดลองใหม่ในอีกหนึ่งนาที',
      note: 'คำตอบอัตโนมัติเขียนโดย AI ไม่ใช่คำแนะนำการลงทุน ห้ามส่งรหัสผ่าน รหัสยืนยัน หรือเอกสารยืนยันตัวตน แชตจะถูกบันทึกเพื่อใช้ตอบกลับ', privacy: 'ความเป็นส่วนตัว',
      channels: 'ช่องทางอื่น', teaser: 'มีคำถามเรื่องรีเบต? ถามที่นี่ได้เลย', closeTeaser: 'ปิด', close: 'ปิด',
      suggestions: ['รีเบตทองคำ TMGM เท่าไร?', 'รีเบตเข้าบัญชีเมื่อไร?', 'บัญชี TMGM เดิมสมัครได้ไหม?']
    }
  };

  const pageLang = document.documentElement.dataset.pageLang || document.documentElement.lang || 'zh-CN';
  const lang = /^zh-(tw|hant|hk)/i.test(pageLang) ? 'zh-TW' : /^zh/i.test(pageLang) ? 'zh-CN' : TEXT[pageLang.slice(0, 2)] ? pageLang.slice(0, 2) : 'zh-CN';
  const t = TEXT[lang];
  const MAX_SENT = 12;
  const KEEP_MS = 7 * 24 * 60 * 60 * 1000;
  const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Human-agent icon (person with headset) for the button, avatar and "talk to a person".
  const AGENT_ICON = (size) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">` +
    '<circle cx="12" cy="9.5" r="3.6"/><path d="M5.5 21a6.5 6.5 0 0 1 13 0"/><path d="M5.6 10.5V9a6.4 6.4 0 0 1 12.8 0v1.5"/>' +
    '<rect x="3.9" y="9" width="2.6" height="4.2" rx="1.2"/><rect x="17.5" y="9" width="2.6" height="4.2" rx="1.2"/><path d="M18.8 13.2v.3a2.6 2.6 0 0 1-2.6 2.6h-2"/></svg>';
  const SEND_ICON = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.4 20.4 21 12 3.4 3.6 3.4 10.2l12.6 1.8-12.6 1.8z"/></svg>';

  // Kept in localStorage for 7 days, so the conversation (and team replies) survive new pages and visits.
  const store = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key) ?? sessionStorage.getItem(key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (e) { return fallback; }
    },
    set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* not persisted */ } }
  };
  const saved = store.get('mr-chat-state', null);
  const fresh = !saved || !saved.at || Date.now() - saved.at > KEEP_MS || !/^[a-z0-9]{12,32}$/.test(saved.id || '');
  // history items: {role: 'user' | 'assistant' | 'team' | 'status', content, at}. 'team' = a reply from a person.
  const state = fresh
    ? { id: crypto.randomUUID().replace(/-/g, '').slice(0, 24), history: [], after: 0, until: 0, contact: '', handoff: false, at: Date.now() }
    : saved;
  if (!Array.isArray(state.history)) state.history = [];
  const conversation = state.id;
  function save() {
    state.history = state.history.slice(-40);
    state.at = Date.now();
    store.set('mr-chat-state', state);
  }

  // After a handoff, check for team replies every few seconds for 30 minutes (extended by activity).
  const POLL_MS = 8000;
  const WAIT_MS = 30 * 60 * 1000;

  const channels = ['qq', 'telegram', 'discord']
    .filter((name) => config.contacts && config.contacts[name])
    .map((name) => `<a href="${escapeHtml(config.contacts[name])}" target="_blank" rel="noopener">${name === 'qq' ? 'QQ' : name === 'telegram' ? 'Telegram' : 'Discord'}</a>`)
    .join('');

  const panel = document.createElement('section');
  panel.className = 'mr-chat-panel';
  panel.id = 'mr-chat-panel';
  panel.hidden = true;
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-labelledby', 'mr-chat-title');
  panel.innerHTML =
    '<div class="mr-chat-head">' +
      `<span class="mr-chat-avatar mr-chat-avatar--lg">${AGENT_ICON(24)}<i class="mr-chat-online" aria-hidden="true"></i></span>` +
      `<div class="mr-chat-titles"><h2 id="mr-chat-title">${escapeHtml(t.title)}</h2><p>${escapeHtml(t.status)}</p></div>` +
      `<button type="button" class="mr-chat-human-btn" title="${escapeHtml(t.humanTitle)}">${AGENT_ICON(16)}<span>${escapeHtml(t.human)}</span></button>` +
      `<button type="button" class="mr-chat-close" aria-label="${escapeHtml(t.close)}">×</button>` +
    '</div>' +
    `<div class="mr-chat-hours">${escapeHtml(t.hours)}</div>` +
    '<div class="mr-chat-log" role="log" aria-live="polite"></div>' +
    `<div class="mr-chat-suggest">${t.suggestions.map((s) => `<button type="button">${escapeHtml(s)}</button>`).join('')}</div>` +
    '<form class="mr-chat-form">' +
      `<textarea rows="1" maxlength="1000" aria-label="${escapeHtml(t.placeholder)}" placeholder="${escapeHtml(t.placeholder)}"></textarea>` +
      `<button type="submit" aria-label="${escapeHtml(t.send)}" title="${escapeHtml(t.send)}">${SEND_ICON}</button>` +
    '</form>' +
    `<p class="mr-chat-note">${escapeHtml(t.note)} <a href="privacy.html" target="_blank" rel="noopener">${escapeHtml(t.privacy)}</a>` +
      (channels ? `<span class="mr-chat-channels">${escapeHtml(t.channels)} ${channels}</span>` : '') + '</p>';

  const log = panel.querySelector('.mr-chat-log');
  const suggest = panel.querySelector('.mr-chat-suggest');
  const form = panel.querySelector('.mr-chat-form');
  const input = form.querySelector('textarea');
  const sendButton = form.querySelector('button');
  const humanButton = panel.querySelector('.mr-chat-human-btn');

  const clock = (at) => {
    try { return new Date(at || Date.now()).toLocaleTimeString(lang, { hour: '2-digit', minute: '2-digit', hour12: false }); } catch (e) { return ''; }
  };
  const linkify = (text) => escapeHtml(text).replace(/https:\/\/max-rebate\.com\/[\w./#?=&;-]*/g, (url) => `<a href="${url}">${url}</a>`);

  function row(role, html, at) {
    const out = role === 'user';
    const div = document.createElement('div');
    div.className = `mr-chat-row mr-chat-row--${out ? 'out' : role === 'status' || role === 'notice' ? role : 'in'}`;
    const who = role === 'team' ? t.team : t.bot;
    div.innerHTML = (out || role === 'status' || role === 'notice' ? '' : `<span class="mr-chat-avatar${role === 'team' ? ' mr-chat-avatar--team' : ''}">${AGENT_ICON(16)}</span>`) +
      '<div class="mr-chat-bubblewrap">' +
        (out || role === 'status' || role === 'notice' ? '' : `<span class="mr-chat-who">${escapeHtml(who)}</span>`) +
        `<div class="mr-chat-msg mr-chat-msg--${role}">${html}</div>` +
        (role === 'status' || role === 'notice' ? '' : `<time class="mr-chat-time">${escapeHtml(clock(at))}</time>`) +
      '</div>';
    log.append(div);
    log.scrollTop = log.scrollHeight;
    return div;
  }
  const bubble = (role, text, at) => row(role, linkify(text), at);

  function typingRow() {
    const div = row('assistant', `<span class="mr-chat-dots" aria-label="${escapeHtml(t.thinking)}"><i></i><i></i><i></i></span>`);
    div.querySelector('.mr-chat-time').remove();
    return div;
  }

  // Shown after a handoff: lets the visitor leave a way to be reached once they close the page.
  function contactCard() {
    if (panel.querySelector('.mr-chat-contact')) return;
    const div = document.createElement('div');
    div.className = 'mr-chat-row mr-chat-row--status';
    if (state.contact) {
      div.innerHTML = `<div class="mr-chat-contact mr-chat-contact--done">${escapeHtml(t.contactSaved)} <strong>${escapeHtml(state.contact)}</strong></div>`;
    } else {
      div.innerHTML = `<form class="mr-chat-contact"><label>${escapeHtml(t.contactAsk)}</label>` +
        `<div><input maxlength="120" autocomplete="off" placeholder="${escapeHtml(t.contactPlaceholder)}"><button type="submit">${escapeHtml(t.contactSave)}</button></div></form>`;
      div.querySelector('form').addEventListener('submit', async (event) => {
        event.preventDefault();
        const value = div.querySelector('input').value.trim();
        if (!value) return;
        div.querySelector('button').disabled = true;
        try {
          const response = await fetch(`${ENDPOINT}/handoff`, {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ conversation, lang, page: location.pathname, contact: value })
          });
          if (!response.ok) throw new Error(String(response.status));
          state.contact = value;
          save();
          div.innerHTML = `<div class="mr-chat-contact mr-chat-contact--done">${escapeHtml(t.contactSaved)} <strong>${escapeHtml(value)}</strong></div>`;
          track('chat_contact_left');
        } catch (e) {
          div.querySelector('button').disabled = false;
          bubble('notice', t.error);
        }
      });
    }
    log.append(div);
    log.scrollTop = log.scrollHeight;
  }

  function renderHistory() {
    log.textContent = '';
    bubble('assistant', t.greeting, state.history[0] ? state.history[0].at : Date.now());
    state.history.forEach((m) => bubble(m.role, m.content, m.at));
    suggest.hidden = state.history.length > 0;
    if (state.handoff) contactCard();
  }

  const track = (event, props = {}) => {
    if (window.posthog && typeof window.posthog.capture === 'function') window.posthog.capture(event, { from: location.pathname, ...props });
  };

  let returnFocus = null;
  let launcher = null;
  let teaser = null;
  function setUnread(n) {
    if (!launcher) return;
    let badge = launcher.querySelector('.mr-chat-unread');
    if (!n) return badge && badge.remove();
    if (!badge) {
      badge = document.createElement('span');
      badge.className = 'mr-chat-unread';
      launcher.append(badge);
    }
    badge.textContent = String(n);
  }
  function openPanel(from, focusInput = true) {
    returnFocus = from;
    if (!log.childElementCount) renderHistory();
    panel.hidden = false;
    document.documentElement.classList.add('mr-chat-open');
    log.scrollTop = log.scrollHeight;
    if (launcher) launcher.setAttribute('aria-expanded', 'true');
    setUnread(0);
    hideTeaser(true);
    if (focusInput) input.focus();
  }
  function closePanel() {
    panel.hidden = true;
    document.documentElement.classList.remove('mr-chat-open');
    if (launcher) launcher.setAttribute('aria-expanded', 'false');
    if (returnFocus) returnFocus.focus();
  }

  let busy = false;
  async function send(raw) {
    const text = raw.trim().slice(0, 1000);
    if (!text || busy) return;
    busy = true;
    sendButton.disabled = true;
    suggest.hidden = true;
    state.history.push({ role: 'user', content: text, at: Date.now() });
    save();
    bubble('user', text);
    input.value = '';
    resize();
    const typing = typingRow();
    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: state.history
            .filter((m) => m.role === 'user' || m.role === 'assistant' || m.role === 'team')
            .slice(-MAX_SENT)
            .map((m) => (m.role === 'team' ? { role: 'assistant', content: `[Max Rebate team] ${m.content}` } : { role: m.role, content: m.content })),
          lang,
          page: location.pathname,
          conversation
        })
      });
      typing.remove();
      if (response.ok) {
        const data = await response.json();
        if (data.forwarded) {
          bubble('status', t.sent);
        } else {
          state.history.push({ role: 'assistant', content: data.reply, at: Date.now() });
          save();
          bubble('assistant', data.reply);
        }
        if (data.needs_human) startHandoff(false);
      } else {
        bubble('notice', response.status === 429 ? t.limited : t.error);
      }
    } catch (e) {
      typing.remove();
      bubble('notice', t.error);
    } finally {
      busy = false;
      sendButton.disabled = false;
      input.focus();
    }
  }

  // Visitor pressed "talk to a person" (notify = true), or the bot handed the question over.
  async function startHandoff(notify) {
    if (notify) {
      humanButton.disabled = true;
      try {
        await fetch(`${ENDPOINT}/handoff`, {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ conversation, lang, page: location.pathname })
        });
        track('chat_human_requested');
      } catch (e) { /* the contact form below still works */ }
      humanButton.disabled = false;
      suggest.hidden = true;
      state.history.push({ role: 'status', content: t.handoff, at: Date.now() });
      bubble('status', t.handoff);
    }
    state.handoff = true;
    save();
    contactCard();
    waitForTeam();
  }

  let pollTimer = null;
  function waitForTeam() {
    state.until = Date.now() + WAIT_MS;
    save();
    if (!pollTimer) pollTimer = setTimeout(checkInbox, POLL_MS);
  }
  async function checkInbox(once = false) {
    pollTimer = null;
    if (!once && Date.now() > state.until) return;
    if (document.visibilityState === 'visible') {
      try {
        const response = await fetch(`${ENDPOINT}/inbox?c=${conversation}&after=${state.after || 0}`);
        const data = response.ok ? await response.json() : { messages: [] };
        for (const m of data.messages) {
          state.after = Math.max(state.after || 0, m.n);
          state.history.push({ role: 'team', content: m.text, at: Date.now() });
          if (log.childElementCount) bubble('team', m.text);
        }
        if (data.messages.length) {
          state.until = Date.now() + WAIT_MS;
          save();
          if (panel.hidden) {
            if (launcher) setUnread(data.messages.length);
            else openPanel(null, false);
          }
        }
      } catch (e) { /* offline: try again next time */ }
    }
    if (!once) pollTimer = setTimeout(checkInbox, POLL_MS);
  }

  function resize() {
    input.style.height = 'auto';
    input.style.height = `${Math.min(input.scrollHeight, 120)}px`;
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    send(input.value);
  });
  input.addEventListener('input', resize);
  input.addEventListener('keydown', (event) => {
    // Enter sends; Shift+Enter adds a line. Ignore Enter while an IME (Chinese, Thai…) is composing.
    if (event.key === 'Enter' && !event.shiftKey && !event.isComposing && event.keyCode !== 229) {
      event.preventDefault();
      send(input.value);
    }
  });
  suggest.addEventListener('click', (event) => {
    if (event.target.closest('button')) send(event.target.closest('button').textContent);
  });
  humanButton.addEventListener('click', () => startHandoff(true));
  panel.querySelector('.mr-chat-close').addEventListener('click', closePanel);
  panel.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closePanel();
  });

  // A small, dismissible prompt next to the button, once per visit, for visitors who haven't spoken yet.
  function showTeaser() {
    if (!launcher || !panel.hidden || state.history.length || store.get('mr-chat-teased', false)) return;
    teaser = document.createElement('div');
    teaser.className = 'mr-chat-teaser';
    teaser.innerHTML = `<button type="button" class="mr-chat-teaser-text">${escapeHtml(t.teaser)}</button>` +
      `<button type="button" class="mr-chat-teaser-close" aria-label="${escapeHtml(t.closeTeaser)}">×</button>`;
    teaser.querySelector('.mr-chat-teaser-text').addEventListener('click', () => { track('chat_opened', { via: 'teaser' }); openPanel(launcher); });
    teaser.querySelector('.mr-chat-teaser-close').addEventListener('click', () => hideTeaser(true));
    document.body.append(teaser);
    try { sessionStorage.setItem('mr-chat-teased', 'true'); } catch (e) { /* shown again next page */ }
  }
  function hideTeaser() {
    if (teaser) teaser.remove();
    teaser = null;
  }

  // Buttons marked data-open-chat (and the mobile bar's contact link) open the chat instead of the
  // contact page. Without the chat they stay ordinary links to contact.html.
  function bindOpeners() {
    document.querySelectorAll('.mobilebar a[data-mr-label="contact"]').forEach((link) => {
      link.setAttribute('data-open-chat', '');
      link.classList.add('mr-chat-mobilelink');
      link.innerHTML = `${AGENT_ICON(16)}<span>${escapeHtml(t.open)}</span>`;
    });
    document.addEventListener('click', (event) => {
      const opener = event.target.closest('[data-open-chat]');
      if (!opener || opener.closest('.mr-chat-panel')) return;
      event.preventDefault();
      track('chat_opened');
      openPanel(opener);
    });
    const page = document.body.dataset.page === 'contact' && document.getElementById('page-content');
    if (page && !document.getElementById('mr-chat-card')) {
      const card = document.createElement('section');
      card.id = 'mr-chat-card';
      card.className = 'mr-chat-card';
      card.innerHTML = `<h2>${escapeHtml(t.cardTitle || t.open)}</h2><p>${escapeHtml(t.cardText || t.hours)}</p>` +
        `<button type="button" data-open-chat>${AGENT_ICON(18)}<span>${escapeHtml(t.cardButton || t.open)}</span></button>`;
      page.before(card);
    }
  }

  function mount() {
    document.body.append(panel);
    bindOpeners();
    // The homepage's floating "联系我们" button becomes the live-support button; its channel menu goes.
    const contactWidget = document.getElementById('contact-widget');
    const contactToggle = document.getElementById('contact-toggle');
    if (contactWidget && contactToggle) {
      const chooser = document.getElementById('contact-chooser');
      if (chooser) chooser.remove();
      launcher = contactToggle.cloneNode(false);
      launcher.removeAttribute('aria-controls');
      contactToggle.replaceWith(launcher);
      launcher.classList.add('mr-chat-launcher--home');
    } else {
      launcher = document.createElement('button');
      launcher.type = 'button';
      launcher.className = 'mr-chat-launcher';
      if (document.querySelector('.mobilebar')) launcher.classList.add('mr-chat--above-bar');
      document.body.append(launcher);
    }
    launcher.setAttribute('aria-expanded', 'false');
    launcher.setAttribute('aria-controls', 'mr-chat-panel');
    launcher.innerHTML = `${AGENT_ICON(22)}<span>${escapeHtml(t.open)}</span><i class="mr-chat-online" aria-hidden="true"></i>`;
    launcher.addEventListener('click', () => {
      if (panel.hidden) { track('chat_opened', { via: 'button' }); openPanel(launcher); } else closePanel();
    });

    // Replies the team sent while the visitor was away show as an unread badge.
    if (state.handoff) checkInbox(true);
    if (state.until > Date.now()) pollTimer = setTimeout(checkInbox, 1000);
    // Checks pause while the tab is hidden; look again as soon as the visitor comes back.
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState !== 'visible' || !pollTimer || state.until < Date.now()) return;
      clearTimeout(pollTimer);
      pollTimer = setTimeout(checkInbox, 0);
    });
    setTimeout(showTeaser, 12000);
  }

  // Ask the Worker whether chat is on, then load the stylesheet (same ?v= as this script) and show
  // the widget once it has loaded, so nothing flashes unstyled.
  const script = document.currentScript;
  fetch(`${ENDPOINT}/status`)
    .then((response) => (response.ok ? response.json() : null))
    .then((status) => {
      if (!status || (!status.enabled && !preview)) return;
      const stylesheet = document.createElement('link');
      stylesheet.rel = 'stylesheet';
      stylesheet.href = script ? script.src.replace(/chat-widget\.js/, 'chat-widget.css') : 'assets/chat-widget.css';
      stylesheet.addEventListener('load', mount, { once: true });
      document.head.append(stylesheet);
    })
    .catch(() => { /* Worker not deployed or offline: no widget */ });
})();
