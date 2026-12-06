(() => {
  document.documentElement.classList.add('is-enhanced');

  const toc = document.getElementById('tocNav');
  const filter = document.getElementById('tocSearch');
  const filterStatus = document.getElementById('tocStatus');
  const toggle = document.getElementById('auraContentsToggle');
  const rail = document.querySelector('.rail');
  const mobile = window.matchMedia('(max-width: 62rem)');
  const runTitle = document.getElementById('runTitle');
  const runPct = document.getElementById('runPct');
  const runBar = document.getElementById('runBar');

  /* ── Index filter ── */
  const modules = [...toc.querySelectorAll('.toc-group')].map(group => {
    const link = group.querySelector('.toc-link');
    return {
      group, link,
      title: link.textContent.toLowerCase(),
      target: document.getElementById(link.hash.slice(1)),
      lessons: [...group.querySelectorAll('.toc-sub li')].map(item => {
        const lessonLink = item.querySelector('a');
        const lesson = document.getElementById(lessonLink.hash.slice(1));
        const text = (item.textContent + ' ' + (lesson?.textContent || '')).toLowerCase().replace(/\s+/g, ' ');
        return { item, text };
      }),
    };
  });

  filter.addEventListener('input', () => {
    const query = filter.value.trim().toLowerCase();
    let hasMatches = false;
    for (const m of modules) {
      const moduleMatches = m.title.includes(query);
      let lessonMatches = false;
      for (const lesson of m.lessons) {
        const matches = moduleMatches || lesson.text.includes(query);
        lesson.item.hidden = !matches;
        if (matches) lessonMatches = true;
      }
      m.group.hidden = !moduleMatches && !lessonMatches;
      if (!m.group.hidden) hasMatches = true;
    }
    filterStatus.hidden = hasMatches;
  });

  /* ── Mobile rail ── */
  const setRailOpen = open => toggle.setAttribute('aria-expanded', String(open));
  toggle.addEventListener('click', () => setRailOpen(toggle.getAttribute('aria-expanded') === 'false'));
  rail.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mobile.matches && toggle.getAttribute('aria-expanded') === 'true') {
      setRailOpen(false); toggle.focus();
    }
  });
  toc.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || !mobile.matches || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;
    setRailOpen(false);
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  });

  /* ── Scroll spy ── */
  let currentLink;
  let queued = false;
  const heads = [...document.querySelectorAll('main h2, main h3')];

  function runLabel(el) {
    if (!el) return 'Study Guide — Artificial Intelligence for CA Students';
    const article = el.closest('article.lesson');
    let text = el.textContent.replace(/\s+/g, ' ').trim();
    if (article && /^m\d+-\d+$/.test(article.id)) {
      const code = article.id.slice(1).replace('-', '.');
      text = code + ' · ' + text;
    }
    return text;
  }

  function updateCurrent() {
    queued = false;
    const edge = (mobile.matches ? toggle.offsetHeight : 0) + 90;

    let visible = modules[0];
    for (const m of modules) {
      if (m.target && m.target.getBoundingClientRect().top <= edge) visible = m;
    }
    if (visible.link !== currentLink) {
      currentLink?.removeAttribute('aria-current');
      currentLink = visible.link;
      currentLink.setAttribute('aria-current', 'location');
    }

    let head = heads[0];
    for (const h of heads) {
      if (h.getBoundingClientRect().top <= edge) head = h;
    }
    const label = runLabel(head);
    if (runTitle.textContent !== label) runTitle.textContent = label;

    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, Math.round((window.scrollY / max) * 100))) : 0;
    runPct.textContent = pct + '%';
    runBar.style.width = pct + '%';
  }
  function queueUpdate() { if (queued) return; queued = true; requestAnimationFrame(updateCurrent); }
  window.addEventListener('scroll', queueUpdate, { passive: true });
  window.addEventListener('resize', queueUpdate);
  window.addEventListener('hashchange', queueUpdate);

  /* ── Scrollable table affordance ── */
  const tableFrames = [...document.querySelectorAll('.table-wrap')];
  function updateTableFrames() {
    for (const frame of tableFrames) {
      if (frame.scrollWidth > frame.clientWidth + 1) {
        frame.tabIndex = 0;
        frame.setAttribute('role', 'region');
        frame.setAttribute('aria-label', 'Horizontally scrollable table');
      } else {
        frame.removeAttribute('tabindex');
        frame.removeAttribute('role');
        frame.removeAttribute('aria-label');
      }
    }
  }
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(updateTableFrames);
    tableFrames.forEach(frame => observer.observe(frame));
  } else {
    window.addEventListener('resize', updateTableFrames);
  }

  /* ── Copy buttons ── */
  const copyTimeouts = new WeakMap();
  document.querySelectorAll('.btn-copy').forEach(button => {
    const label = button.textContent;
    const code = button.closest('.code-container').querySelector('pre code');
    button.addEventListener('click', async () => {
      const text = code.textContent;
      try {
        await navigator.clipboard.writeText(text);
        button.textContent = 'Copied';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(code);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        let copied = false;
        try { copied = document.execCommand('copy'); } catch (e) {}
        button.textContent = copied ? 'Copied' : 'Selected';
        if (copied) selection.removeAllRanges();
      }
      clearTimeout(copyTimeouts.get(button));
      copyTimeouts.set(button, setTimeout(() => { button.textContent = label; }, 1700));
    });
  });

  /* ── Practice answers ── */
  const answers = [...document.querySelectorAll('details.qa-item')];
  const syncSigns = () => answers.forEach(a => {
    const sign = a.querySelector('.qa-sign');
    if (sign) sign.textContent = a.open ? '–' : '+';
  });
  answers.forEach(a => a.addEventListener('toggle', syncSigns));
  syncSigns();

  document.getElementById('btnExpandAll').addEventListener('click', () => { answers.forEach(a => { a.open = true; }); syncSigns(); });
  document.getElementById('btnCollapseAll').addEventListener('click', () => { answers.forEach(a => { a.open = false; }); syncSigns(); });
  document.getElementById('btnPrintGuide').addEventListener('click', () => window.print());

  let printClosed = [];
  window.addEventListener('beforeprint', () => {
    printClosed = answers.filter(a => !a.open);
    printClosed.forEach(a => { a.open = true; });
  });
  window.addEventListener('afterprint', () => {
    printClosed.forEach(a => { a.open = false; });
    printClosed = [];
    syncSigns();
  });

  updateTableFrames();
  updateCurrent();
})();
