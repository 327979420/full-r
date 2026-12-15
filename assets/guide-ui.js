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
