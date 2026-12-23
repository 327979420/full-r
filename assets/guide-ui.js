/* Localized labels for the shared shell; all essential links also exist in HTML. */
(() => {
  const labels = {
    'zh-CN': ['返佣','代理','开户','提交申请','指南','联系','视频'],
    'zh-TW': ['返佣','代理','開戶','提交申請','指南','聯絡','影片'],
    en: ['Rebates','IB','Open account','Apply','Guides','Contact','Videos'],
    ms: ['Rebat','IB','Buka akaun','Mohon','Panduan','Hubungi','Video'],
    th: ['รีเบต','IB','เปิดบัญชี','สมัคร','คู่มือ','ติดต่อ','วิดีโอ']
  };
  function update() {
    const lang = document.documentElement.lang;
    const words = labels[lang] || labels.en;
    const keys = ['rebates','ib','open','apply','guides','contact','videos'];
    document.querySelectorAll('[data-mr-label]').forEach(link => {
      const key = link.dataset.mrLabel;
      link.textContent = words[keys.indexOf(key)];
      if (!link.classList.contains('referral')) {
        const url = new URL(link.getAttribute('href'), location.href);
        if (['apply','contact'].includes(key)) url.searchParams.set('lang', lang);
        // Chinese video hub for zh, the English video page for everyone else.
        if (key === 'videos') url.pathname = url.pathname.replace(/[^/]*$/, lang.startsWith('zh') ? 'shipin.html' : 'videos-en.html');
        if (key === 'open' && lang !== 'zh-CN') {
          url.pathname = url.pathname.replace(/[^/]*$/, 'tutorial-open.html');
          url.searchParams.set('lang', lang);
        }
        link.setAttribute('href', url.pathname.split('/').pop() + url.search + url.hash);
        if (url.pathname === location.pathname && !url.hash) link.setAttribute('aria-current', 'page');
      }
    });
  }
  update();
  document.getElementById('lang')?.addEventListener('change', update);
})();

/* Tabs ([data-tabs]) and copy buttons ([data-copy]). Content stays readable without JS. */
(() => {
  document.querySelectorAll('[data-tabs]').forEach((box) => {
    const panels = [...box.querySelectorAll(':scope > .tab-panel')];
    if (panels.length < 2) return;
    const list = document.createElement('div');
    list.className = 'tabs-list';
    list.setAttribute('role', 'tablist');
    const tabs = panels.map((panel, i) => {
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.id = `${panel.id}-tab`;
      tab.textContent = panel.dataset.tab;
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', panel.id);
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tab.id);
      tab.addEventListener('click', () => select(i, true));
      tab.addEventListener('keydown', (event) => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
        if (!step) return;
        event.preventDefault();
        select((i + step + panels.length) % panels.length, true);
      });
      list.append(tab);
      return tab;
    });
    box.insertBefore(list, panels[0]);
    function select(index, focus) {
      tabs.forEach((tab, i) => {
        tab.setAttribute('aria-selected', String(i === index));
        tab.tabIndex = i === index ? 0 : -1;
        panels[i].hidden = i !== index;
      });
      if (focus) tabs[index].focus();
    }
    const fromHash = () => {
      const index = panels.findIndex((panel) => `#${panel.id}` === location.hash);
      if (index >= 0) { select(index, false); box.scrollIntoView({ block: 'start' }); }
      return index;
    };
    if (fromHash() < 0) select(0, false);
    window.addEventListener('hashchange', fromHash);
    panels.forEach((panel) => { const h = panel.querySelector('h3'); if (h) h.hidden = true; });
  });

  document.querySelectorAll('[data-copy]').forEach((chip) => {
    if (!navigator.clipboard) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = '复制';
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(chip.dataset.copy);
        button.textContent = '已复制';
      } catch (error) {
        button.textContent = '复制失败';
      }
      setTimeout(() => { button.textContent = '复制'; }, 1800);
    });
    chip.append(button);
  });
})();

/* Rebate box under the "简单说" answer of each guide: what the rebate is worth, one main button,
   and a way to ask (opens the chat when it is on, otherwise the contact page). Rates match
   tmgm-fan-yong.html (STD) and exness-fan-yong.html. */
(() => {
  const answer = document.querySelector('main section#answer');
  if (!answer) return;
  const page = location.pathname.split('/').pop() || 'index.html';
  const skip = ['tmgm-fan-yong.html', 'exness-fan-yong.html', 'tmgm-kai-hu.html', 'exness-kai-hu.html', 'tmgm-new-account-rebate-en.html',
    'exness-rebate-en.html', 'tmgm-dai-li.html', 'hezuo.html', 'rebate-ib-guide.html', 'rebate-ib-guide-en.html', 'zhinan.html'];
  if (skip.includes(page)) return;
  const lang = document.documentElement.lang || 'zh-CN';
  const en = !lang.startsWith('zh');
  const exness = page.startsWith('exness-');
  const std = (window.MAX_REBATE_CONFIG && window.MAX_REBATE_CONFIG.rebateAccounts && window.MAX_REBATE_CONFIG.rebateAccounts.STD) || { min: 20 };
  const gold = std.min;
  const copy = exness
    ? (en
      ? { lead: 'Open your Exness account through Max Rebate and the full partner commission comes back to you.', body: '20% of the spread on Standard accounts, 14% on Pro, paid automatically by Exness. No form to fill in.', main: 'Open an Exness account', href: 'exness-rebate-en.html', ask: 'Questions? Ask us' }
      : { lead: '用满返网链接开 Exness 账户，代理佣金 100% 返给你。', body: '标准账户返点差的 20%，Pro 账户 14%，Exness 系统自动打进账户，不用申请。', main: 'Exness 开户拿返佣', href: 'exness-kai-hu.html', ask: '有问题？直接问' })
    : (en
      ? { lead: 'Open your TMGM account through Max Rebate and every closed lot earns a rebate.', body: `Standard account: USD ${gold} per lot of gold, USD 10 per lot of forex, paid into your trading account the next business day. 10 lots of gold a month is USD ${gold * 10}.`, main: 'Open a TMGM account', href: 'tmgm-new-account-rebate-en.html', ask: 'Already have an account? Ask us' }
      : { lead: '用满返网链接开 TMGM 账户，每平仓一手都有返佣。', body: `STD 账户黄金每手返 ${gold} 美元、外汇 10 美元，下一个工作日打进交易账户。一个月做 10 手黄金，就是 ${gold * 10} 美元。`, main: '开户拿返佣', href: 'tmgm-kai-hu.html', ask: '已有账户？问一下能不能返' });
  const box = document.createElement('aside');
  box.className = 'card rebate-box';
  box.setAttribute('aria-label', en ? 'Rebate' : '返佣');
  const lead = document.createElement('p');
  lead.className = 'rebate-box-lead';
  lead.textContent = copy.lead;
  const body = document.createElement('p');
  body.textContent = copy.body;
  const actions = document.createElement('div');
  actions.className = 'rebate-box-actions';
  const main = document.createElement('a');
  main.className = 'btn btn-primary';
  main.href = copy.href;
  main.dataset.mrCta = 'rebate-box';
  main.textContent = copy.main;
  const ask = document.createElement('a');
  ask.className = 'rebate-box-ask';
  ask.href = 'contact.html';
  ask.setAttribute('data-open-chat', '');
  ask.textContent = copy.ask;
  actions.append(main, ask);
  box.append(lead, body, actions);
  answer.after(box);
})();
