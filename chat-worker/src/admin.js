// Owner page for chat records: max-rebate.com/api/chat/admin. No data is embedded; the page asks for
// the admin password (secret CHAT_ADMIN_PASSWORD) and reads the archive through the API.
export const ADMIN_HTML = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>聊天记录 · 满返网在线客服</title>
<style>
*{box-sizing:border-box}
body{margin:0;font-family:Inter,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;color:#10213f;background:#f3f6fa;font-size:14px}
header{display:flex;align-items:center;gap:12px;padding:12px 18px;background:#061a44;color:#fff}
header h1{margin:0;font-size:16px;flex:1}
header button,header a{color:#d8e5fa;background:none;border:1px solid #ffffff33;border-radius:8px;padding:7px 11px;font:inherit;cursor:pointer;text-decoration:none}
header button:hover{background:#ffffff14;color:#fff}
#login{max-width:360px;margin:12vh auto;padding:28px;background:#fff;border:1px solid #dbe3ef;border-radius:16px}
#login h2{margin:0 0 6px;font-size:18px}#login p{margin:0 0 16px;color:#617086}
input{width:100%;padding:11px 12px;border:1px solid #c9d8ec;border-radius:10px;font:inherit;font-size:15px}
.primary{margin-top:12px;width:100%;padding:11px;border:0;border-radius:10px;background:#1267b5;color:#fff;font:inherit;font-weight:800;cursor:pointer}
.err{color:#b42318;margin-top:10px;min-height:1em}
#app{display:grid;grid-template-columns:minmax(280px,380px) 1fr;height:calc(100vh - 54px)}
#side{display:flex;flex-direction:column;border-right:1px solid #dbe3ef;background:#fff;min-height:0}
.tools{padding:12px;border-bottom:1px solid #dbe3ef;display:grid;gap:8px}
.filters{display:flex;gap:6px;flex-wrap:wrap}
.filters button{padding:6px 10px;border:1px solid #c9d8ec;border-radius:999px;background:#fff;color:#0a4f96;font:inherit;font-size:13px;cursor:pointer}
.filters button[aria-pressed=true]{background:#1267b5;border-color:#1267b5;color:#fff}
.stats{color:#617086;font-size:12px}
#list{overflow-y:auto;flex:1;margin:0;padding:0;list-style:none}
#list li{padding:11px 14px;border-bottom:1px solid #eef2f7;cursor:pointer}
#list li:hover{background:#f5f9ff}#list li[aria-current=true]{background:#e8f1fd}
.row1{display:flex;justify-content:space-between;gap:8px;color:#617086;font-size:12px}
.first{margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tag{display:inline-block;margin-left:4px;padding:1px 6px;border-radius:6px;font-size:11px;font-weight:800}
.tag.h{background:#fff1e0;color:#9a5300}.tag.c{background:#e3f8ee;color:#05603a}
#detail{overflow-y:auto;padding:18px 22px;min-height:0}
#detail .meta{color:#617086;font-size:13px;margin-bottom:14px;line-height:1.7}
.msg{max-width:78%;margin:0 0 10px;padding:9px 12px;border-radius:12px;background:#fff;border:1px solid #dbe3ef;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.55}
.msg small{display:block;margin-top:4px;color:#8a97ab;font-size:11px}
.msg.visitor{margin-left:auto;background:#1267b5;color:#fff;border-color:#1267b5}.msg.visitor small{color:#cfe0f7}
.msg.team{border-left:4px solid #16b8d7}.msg.system{max-width:none;background:#fff8e6;border-color:#f3dfa8;color:#6b4a00;font-size:13px}
.who{font-size:11px;font-weight:800;color:#0a4f96;margin-bottom:2px}.msg.visitor .who{color:#cfe0f7}
.empty{color:#617086;padding:30px;text-align:center}
.back{display:none}
@media (max-width:760px){#app{grid-template-columns:1fr}#app.show-detail #side{display:none}#app:not(.show-detail) #detail{display:none}.back{display:inline-block;margin-bottom:12px}}
</style>
</head>
<body>
<header><h1>满返网在线客服 · 聊天记录</h1><button id="export" hidden>导出全部（JSON）</button><button id="csv" hidden>导出 CSV</button><button id="logout" hidden>退出</button></header>
<form id="login" hidden><h2>查看聊天记录</h2><p>输入你设置的管理员密码。</p><input id="key" type="password" autocomplete="current-password" placeholder="管理员密码"><button class="primary">进入</button><div class="err" id="err"></div></form>
<div id="app" hidden>
  <aside id="side"><div class="tools"><input id="q" type="search" placeholder="搜索问题、联系方式、页面…"><div class="filters"><button data-f="all" aria-pressed="true">全部</button><button data-f="human" aria-pressed="false">转人工</button><button data-f="contact" aria-pressed="false">留了联系方式</button></div><div class="stats" id="stats"></div></div><ul id="list"></ul></aside>
  <main id="detail"><div class="empty">选一条对话查看完整记录</div></main>
</div>
<script>
(() => {
  const $ = (id) => document.getElementById(id);
  let key = localStorage.getItem('mr-admin-key') || '';
  let all = [], filter = 'all', current = '';
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const bj = (ms) => ms ? new Date(ms).toLocaleString('zh-CN', { timeZone: 'Asia/Shanghai', hour12: false, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }) : '';
  const WHO = { visitor: '访客', bot: '自动回复', team: '人工（你）', system: '系统' };
  async function api(path) {
    const r = await fetch(path, { headers: { Authorization: 'Bearer ' + key } });
    if (r.status === 401) throw new Error('auth');
    if (!r.ok) throw new Error('http ' + r.status);
    return r;
  }
  function showLogin(msg) {
    $('app').hidden = true; $('login').hidden = false; ['export', 'csv', 'logout'].forEach((b) => $(b).hidden = true);
    $('err').textContent = msg || ''; $('key').focus();
  }
  async function load() {
    try {
      const data = await (await api('/api/chat/conversations')).json();
      all = data.conversations;
      $('login').hidden = true; $('app').hidden = false; ['export', 'csv', 'logout'].forEach((b) => $(b).hidden = false);
      render();
    } catch (e) {
      if (e.message === 'auth') { localStorage.removeItem('mr-admin-key'); showLogin(key ? '密码不对' : ''); }
      else $('stats').textContent = '加载失败，稍后自动重试';
    }
  }
  function render() {
    const q = $('q').value.trim().toLowerCase();
    const rows = all.filter((c) => (filter === 'all' || (filter === 'human' && c.human) || (filter === 'contact' && c.contact)) &&
      (!q || (c.first || '').toLowerCase().includes(q) || c.id.includes(q)));
    const today = new Date().toLocaleDateString('zh-CN', { timeZone: 'Asia/Shanghai' });
    const todayCount = all.filter((c) => new Date(c.updated).toLocaleDateString('zh-CN', { timeZone: 'Asia/Shanghai' }) === today).length;
    $('stats').textContent = '共 ' + all.length + ' 段对话 · 今天 ' + todayCount + ' · 转人工 ' + all.filter((c) => c.human).length + ' · 留联系方式 ' + all.filter((c) => c.contact).length;
    $('list').innerHTML = rows.map((c) => '<li data-id="' + c.id + '"' + (c.id === current ? ' aria-current="true"' : '') + '><div class="row1"><span>' + esc(bj(c.updated)) + ' · ' + esc(c.lang) + '</span><span>' + (c.count || 0) + ' 条' +
      (c.human ? '<span class="tag h">转人工</span>' : '') + (c.contact ? '<span class="tag c">联系方式</span>' : '') + '</span></div><div class="first">' + esc(c.first || '（还没提问）') + '</div></li>').join('') ||
      '<li class="empty">没有符合的对话</li>';
  }
  async function open(id) {
    current = id; render();
    $('app').classList.add('show-detail');
    $('detail').innerHTML = '<div class="empty">加载中…</div>';
    try {
      const log = await (await api('/api/chat/conversations/' + id)).json();
      $('detail').innerHTML = '<button class="back filters" type="button">← 返回列表</button>' +
        '<div class="meta">开始：' + esc(bj(log.started)) + ' · 最后：' + esc(bj(log.updated)) + ' · 语言：' + esc(log.lang) +
        '<br>页面：' + esc((log.pages || []).join('、')) + (log.contact ? '<br><strong>联系方式：' + esc(log.contact) + '</strong>' : '') + '<br>对话编号：' + esc(log.id) + '</div>' +
        log.messages.map((m) => '<div class="msg ' + esc(m.role) + '">' + (m.role !== 'system' ? '<div class="who">' + WHO[m.role] + '</div>' : '') + esc(m.text) +
          '<small>' + esc(bj(m.at)) + (m.page ? ' · ' + esc(m.page) : '') + '</small></div>').join('');
      $('detail').querySelector('.back').onclick = () => $('app').classList.remove('show-detail');
    } catch (e) { $('detail').innerHTML = '<div class="empty">打不开这段对话</div>'; }
  }
  async function download(name, text, type) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type }));
    a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  async function exportAll(asCsv) {
    const btn = asCsv ? $('csv') : $('export'); const label = btn.textContent; btn.textContent = '导出中…';
    try {
      const data = await (await api('/api/chat/export')).json();
      const day = new Date().toISOString().slice(0, 10);
      if (!asCsv) return download('max-rebate-chats-' + day + '.json', JSON.stringify(data, null, 1), 'application/json');
      const cell = (v) => '"' + String(v ?? '').replace(/"/g, '""') + '"';
      const lines = [['对话编号', '时间（北京）', '谁', '内容', '页面', '语言', '联系方式'].map(cell).join(',')];
      for (const c of data.conversations) for (const m of c.messages) lines.push([c.id, bj(m.at), WHO[m.role] || m.role, m.text, m.page || '', c.lang || '', c.contact || ''].map(cell).join(','));
      download('max-rebate-chats-' + day + '.csv', '\\ufeff' + lines.join('\\n'), 'text/csv');
    } catch (e) { alert('导出失败'); } finally { btn.textContent = label; }
  }
  $('login').onsubmit = (e) => { e.preventDefault(); key = $('key').value.trim(); if (!key) return; localStorage.setItem('mr-admin-key', key); load(); };
  $('logout').onclick = () => { localStorage.removeItem('mr-admin-key'); key = ''; showLogin(); };
  $('export').onclick = () => exportAll(false);
  $('csv').onclick = () => exportAll(true);
  $('q').oninput = render;
  document.querySelector('.filters').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; filter = b.dataset.f; document.querySelectorAll('.filters button[data-f]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); render(); };
  $('list').onclick = (e) => { const li = e.target.closest('li[data-id]'); if (li) open(li.dataset.id); };
  if (key) load(); else showLogin();
  setInterval(() => { if (key && !document.hidden && !$('app').hidden) load(); }, 60000);
})();
</script>
</body>
</html>`;
