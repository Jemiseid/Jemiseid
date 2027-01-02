/* ==========================================================================
   ከዝምታ እስከ መገለጥ — Reader interactions
   Vanilla JS, no dependencies, progressively enhanced
   ========================================================================== */
(function () {
  'use strict';

  const htmlEl = document.documentElement;
  const body = document.body;
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('drawerBackdrop');
  const menuToggle = document.getElementById('menuToggle');
  const progressFill = document.getElementById('progressFill');
  const progressPct = document.getElementById('progressPct');
  const activeLabel = document.getElementById('activeSectionLabel');
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  const printBtn = document.getElementById('printBtn');
  const themeBtns = Array.from(document.querySelectorAll('.theme-btn'));
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = Array.from(document.querySelectorAll('.book-section'));
  // Book 1 also tracks its seven standalone remedy subsections in the TOC.
  const trackedSections = Array.from(document.querySelectorAll('.book-section, .remedy-section'));
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  const mobileQuery = window.matchMedia('(max-width: 980px)');

  const store = {
    get(key) { try { return localStorage.getItem(key); } catch (_) { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch (_) { /* private mode */ } }
  };

  /* --- Reading theme ---------------------------------------------------- */
  const themeColors = { light: '#1B5E56', sepia: '#1E574F', dark: '#10151B' };
  const validThemes = ['light', 'sepia', 'dark'];

  function applyTheme(theme) {
    const next = validThemes.includes(theme) ? theme : 'light';
    htmlEl.setAttribute('data-theme', next);
    store.set('metshaf_theme', next);
    if (themeColorMeta && themeColors[next]) themeColorMeta.setAttribute('content', themeColors[next]);
    themeBtns.forEach(btn => {
      const selected = btn.dataset.themeVal === next;
      btn.classList.toggle('active', selected);
      btn.setAttribute('aria-pressed', String(selected));
    });
    // Preserve the native Android WebView bridge hook from the original reader.
    try {
      if (window.AndroidBridge && window.AndroidBridge.setTheme) window.AndroidBridge.setTheme(next);
    } catch (_) { /* bridge unavailable */ }
  }

  const savedTheme = store.get('metshaf_theme');
  applyTheme(savedTheme || htmlEl.getAttribute('data-theme') || 'light');
  themeBtns.forEach(btn => btn.addEventListener('click', () => applyTheme(btn.dataset.themeVal)));

  /* --- Font size controls (14px – 26px) --------------------------------- */
  const DEFAULT_FONT_SIZE = 18;
  let currentSize = parseInt(store.get('metshaf_font_size'), 10);
  currentSize = Number.isFinite(currentSize) ? Math.max(14, Math.min(26, currentSize)) : DEFAULT_FONT_SIZE;

  function applyFontSize(size) {
    currentSize = Math.max(14, Math.min(26, size));
    htmlEl.style.setProperty('--font-size', currentSize + 'px');
    store.set('metshaf_font_size', String(currentSize));
  }

  applyFontSize(currentSize);
  const fontDec = document.getElementById('fontDec');
  const fontInc = document.getElementById('fontInc');
  const fontReset = document.getElementById('fontReset');
  if (fontDec) fontDec.addEventListener('click', () => applyFontSize(currentSize - 1));
  if (fontInc) fontInc.addEventListener('click', () => applyFontSize(currentSize + 1));
  if (fontReset) fontReset.addEventListener('click', () => applyFontSize(DEFAULT_FONT_SIZE));

  /* --- Mobile navigation drawer ----------------------------------------- */
  function setDrawer(open, restoreFocus) {
    if (!sidebar || !backdrop || !menuToggle) return;
    const shouldOpen = Boolean(open) && mobileQuery.matches;
    sidebar.classList.toggle('open', shouldOpen);
    backdrop.classList.toggle('open', shouldOpen);
    body.classList.toggle('drawer-open', shouldOpen);
    menuToggle.setAttribute('aria-expanded', String(shouldOpen));
    menuToggle.setAttribute('aria-label', shouldOpen ? 'ማውጫ ዝጋ' : 'ማውጫ ክፈት');

    if (shouldOpen) {
      const firstLink = sidebar.querySelector('.nav-link');
      if (firstLink) firstLink.focus();
    } else if (restoreFocus) {
      menuToggle.focus();
    }
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      if (!mobileQuery.matches) {
        // On wide screens the TOC is always visible; move keyboard focus into it.
        const firstLink = sidebar ? sidebar.querySelector('.nav-link') : null;
        if (firstLink) firstLink.focus();
        return;
      }
      setDrawer(!sidebar.classList.contains('open'), false);
    });
  }
  if (backdrop) backdrop.addEventListener('click', () => setDrawer(false, true));

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && sidebar && sidebar.classList.contains('open')) {
      setDrawer(false, true);
    }
  });

  mobileQuery.addEventListener('change', event => {
    if (!event.matches) setDrawer(false, false);
  });

  /* --- Anchor links: close drawer and move focus to section ------------- */
  trackedSections.forEach(sec => { sec.setAttribute('tabindex', '-1'); });

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', () => {
      if (sidebar && sidebar.classList.contains('open')) setDrawer(false, false);
      const id = anchor.getAttribute('href').slice(1);
      const target = id ? document.getElementById(id) : null;
      if (target) {
        window.setTimeout(() => target.focus({ preventScroll: true }), 350);
      }
    });
  });

  /* --- Previous / next chapter pager ------------------------------------ */
  sections.forEach((sec, idx) => {
    if (sec.id === 'sec-cover') return;
    const pager = document.createElement('div');
    pager.className = 'section-pager no-print';
    const prev = sections[idx - 1];
    const next = sections[idx + 1];
    const prevHtml = prev
      ? '<a class="pager-btn" rel="prev" href="#' + prev.id + '">← ' + prev.dataset.sectionTitle + '</a>'
      : '<span></span>';
    const nextHtml = next
      ? '<a class="pager-btn" rel="next" href="#' + next.id + '">' + next.dataset.sectionTitle + ' →</a>'
      : '<span></span>';
    pager.innerHTML = prevHtml + nextHtml;
    sec.appendChild(pager);
  });

  /* --- Progress bar + active section highlighting ----------------------- */
  let ticking = false;

  function updateOnScroll() {
    ticking = false;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docH > 0 ? Math.min(1, Math.max(0, window.scrollY / docH)) : 0;
    const pct = Math.round(ratio * 100);

    if (progressFill) progressFill.style.width = pct + '%';
    if (progressPct) progressPct.textContent = pct + '%';
    if (scrollTopBtn) scrollTopBtn.classList.toggle('visible', window.scrollY > 450);

    const probe = window.innerHeight * 0.28;
    let activeId = trackedSections.length ? trackedSections[0].id : 'sec-cover';
    for (const sec of trackedSections) {
      if (sec.getBoundingClientRect().top <= probe) activeId = sec.id;
    }
    // At the very bottom, highlight the final section.
    if (docH > 0 && window.scrollY >= docH - 4 && trackedSections.length) {
      activeId = trackedSections[trackedSections.length - 1].id;
    }

    navLinks.forEach(link => {
      const isActive = link.dataset.target === activeId;
      link.classList.toggle('active', isActive);
      if (isActive) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });

    const activeSec = document.getElementById(activeId);
    if (activeSec && activeLabel) activeLabel.textContent = activeSec.dataset.sectionTitle || '';
  }

  function requestScrollUpdate() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(updateOnScroll);
  }

  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUpdate, { passive: true });
  window.addEventListener('hashchange', requestScrollUpdate);
  updateOnScroll();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* --- Print (with Android WebView bridge fallback) --------------------- */
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      try {
        if (window.AndroidBridge && window.AndroidBridge.printPage) {
          window.AndroidBridge.printPage();
          return;
        }
      } catch (_) { /* fall through to browser print */ }
      window.print();
    });
  }

  /* --- Glossary search & category filter -------------------------------- */
  const searchInput = document.getElementById('glossarySearch');
  const filterBtns = Array.from(document.querySelectorAll('.tab-btn'));
  const cards = Array.from(document.querySelectorAll('.glossary-card'));
  const status = document.getElementById('glossaryStatus');
  let activeFilter = 'all';

  function filterGlossary() {
    const query = (searchInput ? searchInput.value : '').trim().toLocaleLowerCase();
    let shown = 0;
    cards.forEach(card => {
      const matchesCategory = activeFilter === 'all' || card.dataset.category === activeFilter;
      const matchesText = !query || card.textContent.toLocaleLowerCase().includes(query);
      const visible = matchesCategory && matchesText;
      card.classList.toggle('hidden', !visible);
      if (visible) shown += 1;
    });
    if (status) status.textContent = shown + ' / ' + cards.length;
  }

  if (searchInput) searchInput.addEventListener('input', filterGlossary);
  filterBtns.forEach(btn => {
    btn.setAttribute('aria-pressed', String(btn.classList.contains('active')));
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      filterBtns.forEach(other => {
        const selected = other === btn;
        other.classList.toggle('active', selected);
        other.setAttribute('aria-pressed', String(selected));
      });
      filterGlossary();
    });
  });
  filterGlossary();

  /* --- Book 1: 10-question self-check ----------------------------------- */
  const selfCheck = document.querySelector('[data-selfcheck]');
  const selfCheckStatus = document.getElementById('selfCheckStatus');
  if (selfCheck && selfCheckStatus) {
    const groups = Array.from(selfCheck.querySelectorAll('.check-options'));
    const tally = { 'አዎ': 0, 'አንዳንዴ': 0, 'አይ': 0 };

    function updateSelfCheck() {
      const answered = Object.values(tally).reduce((a, b) => a + b, 0);
      selfCheckStatus.textContent = answered === 0
        ? 'ምልክት እስካደረጉ ድረስ ውጤት አይታይም።'
        : 'የተመለሱ ጥያቄዎች፦ ' + answered + ' / ' + groups.length
          + ' · አዎ፦ ' + tally['አዎ']
          + ' · አንዳንዴ፦ ' + tally['አንዳንዴ']
          + ' · አይ፦ ' + tally['አይ'];
    }

    groups.forEach(group => {
      const buttons = Array.from(group.querySelectorAll('.check-btn'));
      buttons.forEach(btn => {
        btn.addEventListener('click', () => {
          const wasPressed = btn.getAttribute('aria-pressed') === 'true';
          const previous = buttons.find(b => b.getAttribute('aria-pressed') === 'true');
          if (previous) tally[previous.dataset.choice] -= 1;
          buttons.forEach(b => b.setAttribute('aria-pressed', 'false'));
          if (!wasPressed) {
            btn.setAttribute('aria-pressed', 'true');
            tally[btn.dataset.choice] += 1;
          }
          updateSelfCheck();
        });
      });
    });
  }
})();
