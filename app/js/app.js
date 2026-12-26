/* Pensiona — Complete Interactive Mobile-Friendly Application Controller */
(function () {
  const Data = window.PensionaData;
  const { icon, logo, welcomeIllustration } = window.PensionaIcons;
  const Store = window.PensionaStorage;
  const Calc = window.PensionaCalculator;

  let state = Store.load();
  let navHistory = [];
  let route = { view: 'home', param: null };
  let activeQuiz = null; // { mode, questions, index, answers }
  let lastQuizResult = null;
  let searchFilter = 'all';
  let searchQuery = '';
  let glossaryFilter = 'ALL';
  let glossarySearch = '';
  let faqGroup = 'All';
  let openFaqIdx = 0;
  let phonePreview = false;
  let confirmCallback = null;
  let toastTimer = null;

  let calcInputs = {
    currentAge: 28,
    retirementAge: 60,
    monthlyContribution: 5000,
    currentSavings: 25000,
    annualReturnPct: 8,
    payoutYears: 20
  };

  const NAV_ITEMS = [
    { id: 'home', label: 'Home', icon: 'home' },
    { id: 'guide', label: 'Guide', icon: 'guide' },
    { id: 'categories', label: 'Categories', icon: 'categories' },
    { id: 'quiz', label: 'Quiz', icon: 'quiz' },
    { id: 'reference', label: 'Reference', icon: 'reference' },
    { id: 'settings', label: 'Settings', icon: 'settings' }
  ];

  const VIEW_META = {
    home: { kicker: 'Pensiona Dashboard', title: 'Home', nav: 'home' },
    guide: { kicker: 'Learning Hub', title: 'Pension Guide', nav: 'guide' },
    categories: { kicker: '6 Core Schemes', title: 'Categories', nav: 'categories' },
    categoryDetail: { kicker: 'Category Guide', title: 'Category', nav: 'categories' },
    topicDetail: { kicker: 'Beginner Topic', title: 'Topic', nav: 'categories' },
    eligibility: { kicker: 'Pension Guide', title: 'Eligibility', nav: 'guide' },
    documents: { kicker: 'Pension Guide', title: 'Documents Guide', nav: 'guide' },
    steps: { kicker: 'Pension Guide', title: 'Application Steps', nav: 'guide' },
    glossary: { kicker: 'Pension Guide', title: 'Glossary', nav: 'guide' },
    faq: { kicker: 'Pension Guide', title: 'FAQs', nav: 'guide' },
    calculator: { kicker: 'Illustrative Tool', title: 'Pension Calculator', nav: 'guide' },
    quiz: { kicker: 'Test Knowledge', title: 'Pension Quiz', nav: 'quiz' },
    quizResult: { kicker: 'Quiz Summary', title: 'Quiz Results', nav: 'quiz' },
    reference: { kicker: 'Quick Sheet', title: 'Reference', nav: 'reference' },
    saved: { kicker: 'My Library', title: 'Saved Guides', nav: 'home' },
    progress: { kicker: 'My Journey', title: 'Learning Progress', nav: 'home' },
    settings: { kicker: 'Preferences', title: 'Settings', nav: 'settings' }
  };

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function highlightMatch(text, query) {
    const safe = esc(text);
    const q = (query || '').trim();
    if (!q) return safe;
    const escapedQ = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return safe.replace(new RegExp(`(${escapedQ})`, 'ig'), '<mark>$1</mark>');
  }

  function persist() {
    Store.save(state);
    updateChrome();
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2400);
  }

  function applyTextSize() {
    document.documentElement.setAttribute('data-text-size', state.textSize || 'normal');
  }

  function isBookmarked(id) {
    return state.bookmarks.includes(id);
  }

  function isCompleted(id) {
    return state.completedTopics.includes(id);
  }

  function overallProgressPct() {
    const total = Data.topics.length;
    if (!total) return 0;
    return Math.round((state.completedTopics.length / total) * 100);
  }

  function bestQuizPct() {
    if (!state.quizHistory.length) return 0;
    return Math.max(...state.quizHistory.map(q => q.pct || 0));
  }

  function avgQuizPct() {
    if (!state.quizHistory.length) return 0;
    const sum = state.quizHistory.reduce((s, q) => s + (q.pct || 0), 0);
    return Math.round(sum / state.quizHistory.length);
  }

  function formatShortDate(iso) {
    if (!iso) return '';
    try {
      const d = new Date(iso);
      return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
    } catch (e) {
      return '';
    }
  }

  function openConfirm(title, message, onConfirm, okLabel) {
    document.getElementById('confirm-title').textContent = title;
    document.getElementById('confirm-message').textContent = message;
    document.getElementById('confirm-ok-btn').textContent = okLabel || 'Confirm';
    confirmCallback = onConfirm;
    document.getElementById('confirm-modal').classList.remove('hidden');
  }

  function closeConfirm() {
    confirmCallback = null;
    document.getElementById('confirm-modal').classList.add('hidden');
  }

  function navigate(view, param, options) {
    const opts = options || {};
    if (!opts.skipHistory && (route.view !== view || route.param !== param)) {
      navHistory.push({ view: route.view, param: route.param });
      if (navHistory.length > 30) navHistory.shift();
    }
    route = { view, param: param || null };

    if (view === 'categoryDetail' && param) {
      const cat = Data.getCategory(param);
      if (cat) {
        Store.addRecent(state, { id: cat.id, type: 'category', title: cat.name, subtitle: 'Category Overview' });
        Store.save(state);
      }
    } else if (view === 'topicDetail' && param) {
      const topic = Data.getTopic(param);
      if (topic) {
        const cat = Data.getCategory(topic.categoryId);
        Store.addRecent(state, { id: topic.id, type: 'topic', title: topic.title, subtitle: cat ? cat.name : 'Pension Topic' });
        Store.save(state);
      }
    } else if (['eligibility', 'documents', 'steps', 'glossary', 'faq', 'calculator', 'reference'].includes(view)) {
      const meta = VIEW_META[view];
      Store.addRecent(state, { id: view, type: 'guide', title: meta.title, subtitle: 'Pension Guide' });
      Store.save(state);
    }

    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function goBack() {
    const searchModal = document.getElementById('search-modal');
    if (searchModal && !searchModal.classList.contains('hidden')) {
      closeSearch();
      return true;
    }
    const confirmModal = document.getElementById('confirm-modal');
    if (confirmModal && !confirmModal.classList.contains('hidden')) {
      closeConfirm();
      return true;
    }
    if (navHistory.length > 0) {
      const prev = navHistory.pop();
      route = prev;
      render();
      window.scrollTo({ top: 0, behavior: 'auto' });
      return true;
    }
    if (route.view !== 'home') {
      route = { view: 'home', param: null };
      render();
      return true;
    }
    return false;
  }

  // Hook for Android WebView hardware back button
  window.pensionaGoBack = goBack;

  function renderWelcome() {
    const ws = document.getElementById('welcome-screen');
    if (!ws) return;
    document.getElementById('welcome-logo').innerHTML = logo(42);
    document.getElementById('welcome-illustration').innerHTML = welcomeIllustration();
    document.getElementById('welcome-arrow').innerHTML = icon('arrowRight', 20);
    if (!state.onboardingDone) {
      ws.classList.remove('hidden');
    } else {
      ws.classList.add('hidden');
    }
  }

  function updateReminderBanner() {
    const banner = document.getElementById('reminder-banner');
    if (!banner) return;
    const today = new Date().toISOString().slice(0, 10);
    const shouldShow = state.reminders.enabled && state.reminders.lastShownDate !== today && state.onboardingDone;
    if (!shouldShow) {
      banner.classList.add('hidden');
      return;
    }
    banner.innerHTML = `
      <div class="reminder-banner-text">
        ${icon('bell', 18)}
        <span><strong>Daily Reminder:</strong> ${esc(state.reminders.focus)} (${esc(state.reminders.time)})</span>
      </div>
      <button type="button" class="btn-soft btn-sm" data-action="dismiss-reminder">Got it</button>
    `;
    banner.classList.remove('hidden');
  }

  function updateChrome() {
    applyTextSize();
    document.getElementById('sidebar-logo').innerHTML = logo(40);
    document.getElementById('topbar-logo-wrap').innerHTML = logo(32);
    document.getElementById('back-icon').innerHTML = icon('back', 20);
    document.getElementById('topbar-search-icon').innerHTML = icon('search', 20);
    document.getElementById('topbar-bookmark-icon').innerHTML = icon('bookmark', 20);
    document.getElementById('close-search-icon').innerHTML = icon('close', 20);
    document.getElementById('modal-search-icon').innerHTML = icon('search', 18);
    document.getElementById('close-confirm-icon').innerHTML = icon('close', 20);
    document.getElementById('phone-preview-icon').innerHTML = icon(phonePreview ? 'monitor' : 'smartphone', 17);
    document.getElementById('phone-preview-label').textContent = phonePreview ? 'Full Desktop View' : 'Phone Preview';

    const savedBadge = document.getElementById('topbar-saved-badge');
    if (state.bookmarks.length > 0) {
      savedBadge.textContent = String(state.bookmarks.length);
      savedBadge.classList.remove('hidden');
    } else {
      savedBadge.classList.add('hidden');
    }

    const meta = VIEW_META[route.view] || VIEW_META.home;
    const isRootTab = NAV_ITEMS.some(n => n.id === route.view);
    const backBtn = document.getElementById('back-btn');
    const logoWrap = document.getElementById('topbar-logo-wrap');
    if (isRootTab) {
      backBtn.classList.add('hidden');
      logoWrap.classList.remove('hidden');
    } else {
      backBtn.classList.remove('hidden');
      logoWrap.classList.add('hidden');
    }

    let kicker = meta.kicker;
    let title = meta.title;
    if (route.view === 'categoryDetail') {
      const cat = Data.getCategory(route.param);
      if (cat) { kicker = 'Pension Category'; title = cat.name; }
    } else if (route.view === 'topicDetail') {
      const topic = Data.getTopic(route.param);
      const cat = topic ? Data.getCategory(topic.categoryId) : null;
      if (topic) { kicker = cat ? cat.name : 'Pension Topic'; title = topic.title; }
    }

    document.getElementById('topbar-kicker').textContent = kicker;
    document.getElementById('topbar-title').textContent = title;

    const sideNav = document.getElementById('side-nav');
    sideNav.innerHTML = NAV_ITEMS.map(item => `
      <button type="button" class="nav-item ${meta.nav === item.id ? 'active' : ''}" data-action="nav" data-view="${item.id}">
        ${icon(item.icon, 19)}
        <span>${item.label}</span>
      </button>
    `).join('');

    const bottomNav = document.getElementById('bottom-nav');
    bottomNav.innerHTML = NAV_ITEMS.map(item => `
      <button type="button" class="bottom-nav-item ${meta.nav === item.id ? 'active' : ''}" data-action="nav" data-view="${item.id}" aria-label="${item.label}">
        <span class="bn-icon">${icon(item.icon, 19)}</span>
        <span>${item.label}</span>
      </button>
    `).join('');

    const pct = overallProgressPct();
    document.getElementById('sidebar-progress').innerHTML = `
      <div style="display:flex;justify-content:space-between;font-weight:700;margin-bottom:6px;">
        <span>Learning Progress</span>
        <span style="color:#34D399;">${pct}%</span>
      </div>
      <div class="progress-track progress-track-light"><div class="progress-fill" style="width:${pct}%"></div></div>
      <div style="margin-top:8px;font-size:0.74rem;opacity:0.82;">${state.completedTopics.length}/${Data.topics.length} topics • ${state.bookmarks.length} saved</div>
    `;

    updateReminderBanner();
  }

  /* ================= VIEW RENDERERS ================= */

  function renderHome() {
    const pct = overallProgressPct();
    const popular = Data.getPopularTopics();
    const recents = state.recentlyViewed.slice(0, 4);
    const name = state.profile.name && state.profile.name.trim() ? state.profile.name.trim() : 'Learner';

    return `
      <button type="button" class="search-bar-btn" data-action="open-search">
        ${icon('search', 18)}
        <span>Search pensions, terms, FAQs, steps...</span>
      </button>

      <section class="hero-card">
        <div class="eyebrow">Hello, ${esc(name)}</div>
        <h2>Build Strong Pension Knowledge</h2>
        <p>${esc(state.profile.goal || 'Simple, beginner-friendly guides to plan for a confident future.')}</p>
        <div style="margin-top:12px;">
          <div style="display:flex;justify-content:space-between;font-size:0.78rem;font-weight:700;margin-bottom:5px;">
            <span>Learning Progress</span>
            <span style="color:#6EE7B7;">${pct}% Complete</span>
          </div>
          <div class="progress-track progress-track-light"><div class="progress-fill" style="width:${pct}%"></div></div>
        </div>
        <div class="stats-row">
          <div class="stat-tile">
            <div class="stat-val">${state.completedTopics.length}/${Data.topics.length}</div>
            <div class="stat-label">Topics Done</div>
          </div>
          <div class="stat-tile">
            <div class="stat-val">${state.quizHistory.length ? bestQuizPct() + '%' : '—'}</div>
            <div class="stat-label">Best Quiz</div>
          </div>
          <div class="stat-tile">
            <div class="stat-val">${state.bookmarks.length}</div>
            <div class="stat-label">Saved</div>
          </div>
        </div>
        <div class="action-row" style="margin-top:12px;">
          <button type="button" class="btn-green btn-sm" data-action="nav" data-view="progress">${icon('award', 16)} View Progress</button>
          <button type="button" class="btn-outline btn-sm" style="background:rgba(255,255,255,0.95);border:none;" data-action="nav" data-view="calculator">${icon('calculator', 16)} Estimator</button>
        </div>
      </section>

      <section>
        <div class="section-header">
          <h2 class="section-title">Quick Reference</h2>
          <button type="button" class="link-btn" data-action="nav" data-view="guide">All Guides ${icon('chevronRight', 15)}</button>
        </div>
        <div class="quick-grid">
          <button type="button" class="quick-tile" data-action="nav" data-view="eligibility">
            <span class="quick-tile-icon">${icon('shield', 18)}</span><span>Eligibility</span>
          </button>
          <button type="button" class="quick-tile" data-action="nav" data-view="documents">
            <span class="quick-tile-icon">${icon('fileCheck', 18)}</span><span>Documents</span>
          </button>
          <button type="button" class="quick-tile" data-action="nav" data-view="steps">
            <span class="quick-tile-icon">${icon('listSteps', 18)}</span><span>How to Apply</span>
          </button>
          <button type="button" class="quick-tile" data-action="nav" data-view="glossary">
            <span class="quick-tile-icon">${icon('bookOpen', 18)}</span><span>Glossary</span>
          </button>
          <button type="button" class="quick-tile" data-action="nav" data-view="faq">
            <span class="quick-tile-icon">${icon('help', 18)}</span><span>FAQs</span>
          </button>
          <button type="button" class="quick-tile" data-action="nav" data-view="saved">
            <span class="quick-tile-icon">${icon('bookmark', 18)}</span><span>Saved (${state.bookmarks.length})</span>
          </button>
        </div>
      </section>

      <section>
        <div class="section-header">
          <h2 class="section-title">Pension Categories</h2>
          <button type="button" class="link-btn" data-action="nav" data-view="categories">View All ${icon('chevronRight', 15)}</button>
        </div>
        <div class="category-grid">
          ${Data.categories.map(renderCategoryCard).join('')}
        </div>
      </section>

      <section>
        <div class="section-header">
          <h2 class="section-title">Popular Topics</h2>
          <button type="button" class="link-btn" data-action="nav" data-view="quiz">Take Quiz ${icon('chevronRight', 15)}</button>
        </div>
        <div class="topic-list">
          ${popular.map(renderTopicRow).join('')}
        </div>
      </section>

      <section>
        <div class="section-header">
          <h2 class="section-title">Recently Viewed</h2>
          ${recents.length ? `<button type="button" class="link-btn" data-action="nav" data-view="progress">History ${icon('chevronRight', 15)}</button>` : ''}
        </div>
        ${recents.length ? `
          <div class="topic-list">
            ${recents.map(r => `
              <button type="button" class="topic-row" style="text-align:left;width:100%;" data-action="open-recent" data-type="${esc(r.type)}" data-id="${esc(r.id)}">
                <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;">
                  <span class="quick-tile-icon">${icon('clock', 17)}</span>
                  <div style="min-width:0;">
                    <div class="topic-row-title">${esc(r.title)}</div>
                    <div class="topic-row-sub">${esc(r.subtitle)} • ${formatShortDate(r.viewedAt)}</div>
                  </div>
                </div>
                ${icon('chevronRight', 18)}
              </button>
            `).join('')}
          </div>
        ` : `
          <div class="card" style="text-align:center;color:var(--text-muted);font-size:0.87rem;">
            Topics and guides you open will appear here automatically for quick access.
          </div>
        `}
      </section>
    `;
  }

  function renderCategoryCard(cat) {
    const catTopics = Data.getTopicsByCategory(cat.id);
    const doneCount = catTopics.filter(t => isCompleted(t.id)).length;
    return `
      <button type="button" class="cat-card" data-action="open-category" data-id="${esc(cat.id)}">
        <span class="cat-icon-box" style="background:${cat.softBg};color:${cat.accent};">${icon(cat.icon, 21)}</span>
        <h3>${esc(cat.name)}</h3>
        <p>${esc(cat.tagline)}</p>
        <div class="cat-meta">
          <span>${doneCount}/${catTopics.length} done</span>
          ${icon('chevronRight', 15)}
        </div>
      </button>
    `;
  }

  function renderTopicRow(topic) {
    const cat = Data.getCategory(topic.categoryId);
    const saved = isBookmarked(topic.id);
    const done = isCompleted(topic.id);
    return `
      <div class="topic-row">
        <button type="button" class="topic-row-main" data-action="open-topic" data-id="${esc(topic.id)}">
          <div class="topic-row-title">${esc(topic.title)}</div>
          <div class="topic-row-sub">${esc(topic.summary)}</div>
          <div class="topic-row-badges">
            <span class="pill">${esc(cat ? cat.shortName : '')}</span>
            <span class="pill">${esc(topic.readTime)}</span>
            <span class="pill pill-green">${done ? 'Completed' : 'Example included'}</span>
          </div>
        </button>
        <button type="button" class="bookmark-btn ${saved ? 'saved' : ''}" data-action="toggle-bookmark" data-id="${esc(topic.id)}" aria-label="${saved ? 'Remove bookmark' : 'Save bookmark'} for ${esc(topic.title)}">
          ${icon(saved ? 'bookmarkFill' : 'bookmark', 18)}
        </button>
      </div>
    `;
  }

  function renderGuideHub() {
    const docDone = state.documentChecks.length;
    const docTotal = Data.getTotalDocCount();
    const tiles = [
      { view: 'eligibility', icon: 'shield', title: 'Eligibility Information', desc: 'General age criteria, service rules, and scheme variations.' },
      { view: 'documents', icon: 'fileCheck', title: 'Documents Guide', desc: `Interactive checklist of required documents (${docDone}/${docTotal} checked).` },
      { view: 'steps', icon: 'listSteps', title: 'Step-by-Step Application Guide', desc: '8 clear steps from eligibility check to first monthly payout.' },
      { view: 'calculator', icon: 'calculator', title: 'Pension Estimation Calculator', desc: 'Illustrative growth simulator with visual chart & payout estimate.' },
      { view: 'glossary', icon: 'bookOpen', title: 'Pension Glossary', desc: `${Data.glossary.length} important terms explained in plain English.` },
      { view: 'faq', icon: 'help', title: 'Frequently Asked Questions', desc: `${Data.faqs.length} common beginner questions with clear answers.` },
      { view: 'saved', icon: 'bookmark', title: 'Saved Guides', desc: `${state.bookmarks.length} bookmarked topic(s) stored on your device.` },
      { view: 'progress', icon: 'award', title: 'Learning Progress', desc: `${overallProgressPct()}% topics completed • Quiz scores & study history.` }
    ];

    return `
      <section class="hero-card">
        <div class="eyebrow">Step-by-Step Learning</div>
        <h2>Complete Pension Guide</h2>
        <p>Everything a beginner needs—eligibility rules, document checklists, application steps, key terms, FAQs, and an educational calculator.</p>
      </section>

      <div class="guide-grid">
        ${tiles.map(t => `
          <button type="button" class="guide-tile" data-action="nav" data-view="${t.view}">
            <span class="guide-tile-icon">${icon(t.icon, 22)}</span>
            <div class="guide-tile-body">
              <h3>${t.title}</h3>
              <p>${t.desc}</p>
            </div>
            ${icon('chevronRight', 18)}
          </button>
        `).join('')}
      </div>
    `;
  }

  function renderCategories() {
    return `
      <section class="hero-card">
        <div class="eyebrow">6 Core Categories</div>
        <h2>Explore Pension Types</h2>
        <p>Tap any category to read a clear beginner explanation, real-life example, and 3 focused learning topics.</p>
      </section>

      <div class="category-grid">
        ${Data.categories.map(renderCategoryCard).join('')}
      </div>

      <section class="card">
        <div class="eyebrow-dark">Quick Comparison Tip</div>
        <p style="margin:6px 0 0;font-size:0.88rem;">Government and National Pension Schemes are public/regulated systems, Private Pensions come from employers or personal plans, Retirement Planning ties them together, and Family &amp; Disability Pensions protect loved ones and workers against unexpected life events.</p>
      </section>
    `;
  }

  function renderCategoryDetail(catId) {
    const cat = Data.getCategory(catId) || Data.categories[0];
    const catTopics = Data.getTopicsByCategory(cat.id);
    const ex = cat.example;

    return `
      <section class="detail-header-card">
        <div class="detail-header-top">
          <span class="pill" style="background:rgba(52,211,153,0.22);color:#A7F3D0;">${icon(cat.icon, 14)} ${esc(cat.shortName)}</span>
          <span class="pill" style="background:rgba(255,255,255,0.16);color:#fff;">${catTopics.length} Topics</span>
        </div>
        <h2>${esc(cat.name)}</h2>
        <p>${esc(cat.tagline)}</p>
      </section>

      <section class="card">
        <div class="eyebrow-dark">Simple Explanation</div>
        <p style="margin:6px 0 10px;font-size:0.92rem;">${esc(cat.overview)}</p>
        <div style="background:var(--navy-50);padding:10px 12px;border-radius:10px;font-size:0.86rem;">
          <strong style="color:var(--navy-900);">Who is it for?</strong> ${esc(cat.whoFor)}
        </div>
      </section>

      <section class="card">
        <h3 class="section-title">How It Works</h3>
        <ul class="info-list">
          ${cat.howItWorks.map(p => `<li>${esc(p)}</li>`).join('')}
        </ul>
      </section>

      <section class="card">
        <h3 class="section-title">Key Benefits</h3>
        <ul class="info-list">
          ${cat.benefits.map(p => `<li>${esc(p)}</li>`).join('')}
        </ul>
      </section>

      <section class="example-box">
        <div class="example-header">${icon('lightbulb', 18)} Real-Life Educational Example: ${esc(ex.person)}</div>
        <p>${esc(ex.story)}</p>
        <div class="metrics-grid">
          ${ex.metrics.map(m => `<div class="metric-chip"><div class="mv">${esc(m.value)}</div><div class="ml">${esc(m.label)}</div></div>`).join('')}
        </div>
        <div class="takeaway-line">${esc(ex.lesson)}</div>
      </section>

      <div class="disclaimer-box">
        ${icon('warning', 18)}
        <div><strong>Remember:</strong> ${esc(cat.watchOut)}</div>
      </div>

      <section>
        <div class="section-header">
          <h2 class="section-title">Topics in ${esc(cat.shortName)}</h2>
        </div>
        <div class="topic-list">
          ${catTopics.map(renderTopicRow).join('')}
        </div>
      </section>
    `;
  }

  function renderTopicDetail(topicId) {
    const topic = Data.getTopic(topicId) || Data.topics[0];
    const cat = Data.getCategory(topic.categoryId);
    const saved = isBookmarked(topic.id);
    const done = isCompleted(topic.id);
    const idx = Data.topics.findIndex(t => t.id === topic.id);
    const nextTopic = Data.topics[(idx + 1) % Data.topics.length];

    return `
      <section class="detail-header-card">
        <div class="detail-header-top">
          <button type="button" class="pill" style="border:none;background:rgba(52,211,153,0.22);color:#A7F3D0;cursor:pointer;" data-action="open-category" data-id="${esc(cat.id)}">${esc(cat.name)}</button>
          <span class="pill" style="background:rgba(255,255,255,0.16);color:#fff;">${esc(topic.readTime)} read</span>
        </div>
        <h2>${esc(topic.title)}</h2>
        <p>${esc(topic.summary)}</p>
      </section>

      <section class="card">
        <div class="eyebrow-dark">Easy-to-Understand Guide</div>
        <p style="margin:8px 0 0;font-size:0.94rem;">${esc(topic.explanation)}</p>
      </section>

      <section class="card">
        <h3 class="section-title">Key Points to Remember</h3>
        <ul class="info-list">
          ${topic.keyPoints.map(k => `<li>${esc(k)}</li>`).join('')}
        </ul>
      </section>

      <section class="example-box">
        <div class="example-header">${icon('lightbulb', 18)} ${esc(topic.example.title)}</div>
        <p>${esc(topic.example.story)}</p>
        <div class="metrics-grid">
          ${topic.example.metrics.map(m => `<div class="metric-chip"><div class="mv">${esc(m.value)}</div><div class="ml">${esc(m.label)}</div></div>`).join('')}
        </div>
        <div class="takeaway-line">${esc(topic.example.takeaway)}</div>
      </section>

      <section class="card">
        <div class="action-row">
          <button type="button" class="${done ? 'btn-soft' : 'btn-green'}" data-action="toggle-complete" data-id="${esc(topic.id)}">
            ${icon(done ? 'checkCircle' : 'check', 18)} ${done ? 'Completed!' : 'Mark as Completed'}
          </button>
          <button type="button" class="${saved ? 'btn-soft' : 'btn-outline'}" data-action="toggle-bookmark" data-id="${esc(topic.id)}">
            ${icon(saved ? 'bookmarkFill' : 'bookmark', 18)} ${saved ? 'Saved in Guides' : 'Bookmark Topic'}
          </button>
        </div>
        ${nextTopic ? `
          <button type="button" class="btn-primary btn-block" style="margin-top:10px;" data-action="open-topic" data-id="${esc(nextTopic.id)}">
            Next Topic: ${esc(nextTopic.title)} ${icon('arrowRight', 17)}
          </button>
        ` : ''}
      </section>
    `;
  }

  function renderEligibility() {
    const el = Data.eligibility;
    return `
      <section class="hero-card">
        <div class="eyebrow">Eligibility Basics</div>
        <h2>Who Can Qualify for a Pension?</h2>
        <p>Understand general age criteria, service requirements, and common scheme conditions.</p>
      </section>

      <div class="disclaimer-box">
        ${icon('warning', 20)}
        <div>${esc(el.disclaimer)}</div>
      </div>

      ${el.sections.map(sec => `
        <section class="card">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
            <span class="quick-tile-icon" style="background:var(--green-100);color:var(--green-700);">${icon(sec.icon, 18)}</span>
            <h3 class="section-title">${esc(sec.title)}</h3>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${sec.points.map(p => `
              <div style="background:var(--navy-50);border-radius:10px;padding:10px 12px;">
                <div style="font-weight:800;font-size:0.88rem;color:var(--navy-900);">${esc(p.label)}</div>
                <div style="font-size:0.84rem;color:var(--text-body);">${esc(p.desc)}</div>
              </div>
            `).join('')}
          </div>
        </section>
      `).join('')}

      <section class="card">
        <h3 class="section-title" style="margin-bottom:10px;">Quick Scheme Comparison (*Illustrative Ranges)</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Scheme</th><th>Typical Age</th><th>Service / Rule</th><th>Notes</th></tr>
            </thead>
            <tbody>
              ${el.matrix.map(r => `
                <tr>
                  <td><strong>${esc(r.scheme)}</strong></td>
                  <td>${esc(r.age)}</td>
                  <td>${esc(r.service)}</td>
                  <td>${esc(r.note)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <div class="action-row">
        <button type="button" class="btn-primary" data-action="nav" data-view="documents">${icon('fileCheck', 18)} Documents Guide</button>
        <button type="button" class="btn-green" data-action="nav" data-view="steps">${icon('listSteps', 18)} Application Steps</button>
      </div>
    `;
  }

  function renderDocuments() {
    const total = Data.getTotalDocCount();
    const done = state.documentChecks.length;
    const pct = total ? Math.round((done / total) * 100) : 0;

    return `
      <section class="hero-card">
        <div class="eyebrow">Interactive Checklist</div>
        <h2>Required Documents Guide</h2>
        <p>Tap items to track your readiness. Everything saves automatically on your device.</p>
        <div style="margin-top:12px;">
          <div style="display:flex;justify-content:space-between;font-size:0.8rem;font-weight:700;margin-bottom:5px;">
            <span>${done} of ${total} documents checked</span>
            <span style="color:#6EE7B7;">${pct}%</span>
          </div>
          <div class="progress-track progress-track-light"><div class="progress-fill" style="width:${pct}%"></div></div>
        </div>
      </section>

      ${Data.documents.map(group => `
        <section class="card">
          <h3 class="section-title">${esc(group.group)}</h3>
          <p style="margin:3px 0 6px;font-size:0.83rem;color:var(--text-muted);">${esc(group.why)}</p>
          ${group.items.map(item => {
            const checked = state.documentChecks.includes(item.id);
            return `
              <label class="check-item ${checked ? 'checked' : ''}">
                <input type="checkbox" data-action="toggle-doc" data-id="${esc(item.id)}" ${checked ? 'checked' : ''}>
                <div>
                  <div class="check-title">${esc(item.label)}</div>
                  <div class="check-tip">Tip: ${esc(item.tip)}</div>
                </div>
              </label>
            `;
          }).join('')}
        </section>
      `).join('')}

      <div class="action-row">
        <button type="button" class="btn-outline" data-action="clear-docs">${icon('refresh', 17)} Reset Checklist</button>
        <button type="button" class="btn-green" data-action="nav" data-view="steps">${icon('listSteps', 17)} Application Steps</button>
      </div>
    `;
  }

  function renderSteps() {
    return `
      <section class="hero-card">
        <div class="eyebrow">8 Easy Steps</div>
        <h2>Step-by-Step Application Guide</h2>
        <p>Follow this simple roadmap to understand how to apply, where to go, and what details to prepare.</p>
      </section>

      <div class="steps-list">
        ${Data.applicationSteps.map(s => `
          <div class="step-card">
            <div class="step-num">${s.step}</div>
            <div class="step-body">
              <h3>${esc(s.title)}</h3>
              <div class="step-where">Where: ${esc(s.where)}</div>
              <p>${esc(s.summary)}</p>
              <div class="topic-row-badges">
                ${s.infoNeeded.map(i => `<span class="pill pill-green">${esc(i)}</span>`).join('')}
              </div>
            </div>
          </div>
        `).join('')}
      </div>

      <div class="disclaimer-box">
        ${icon('info', 18)}
        <div><strong>Tip:</strong> Only apply through your official employer HR desk, verified government portal, or authorized bank/nodal office—never share OTPs or PINs with strangers.</div>
      </div>
    `;
  }

  function renderGlossary() {
    const letters = ['ALL', ...Array.from(new Set(Data.glossary.map(g => g.term[0].toUpperCase()))).sort()];
    const q = glossarySearch.trim().toLowerCase();
    const filtered = Data.glossary.filter(g => {
      const okLetter = glossaryFilter === 'ALL' || g.term[0].toUpperCase() === glossaryFilter;
      const okQ = !q || g.term.toLowerCase().includes(q) || g.def.toLowerCase().includes(q);
      return okLetter && okQ;
    });

    return `
      <section class="hero-card">
        <div class="eyebrow">${Data.glossary.length} Key Terms</div>
        <h2>Pension Glossary</h2>
        <p>Simple, beginner-friendly definitions for important pension words.</p>
      </section>

      <input type="search" class="form-input" id="glossary-search" placeholder="Filter glossary terms..." value="${esc(glossarySearch)}" aria-label="Filter glossary terms">

      <div class="filter-chips">
        ${letters.map(l => `<button type="button" class="chip-btn ${glossaryFilter === l ? 'active' : ''}" data-action="glossary-letter" data-letter="${l}">${l}</button>`).join('')}
      </div>

      <div class="topic-list">
        ${filtered.length ? filtered.map(g => `
          <article class="glossary-card">
            <div class="glossary-term">
              <span>${highlightMatch(g.term, glossarySearch)}</span>
              <span class="pill">${esc(g.term[0].toUpperCase())}</span>
            </div>
            <p class="glossary-def">${highlightMatch(g.def, glossarySearch)}</p>
          </article>
        `).join('') : `
          <div class="empty-state"><h3>No matching terms</h3><p>Try another word or tap ALL to see every term.</p></div>
        `}
      </div>
    `;
  }

  function renderFaq() {
    const groups = ['All', ...Array.from(new Set(Data.faqs.map(f => f.group)))];
    const filtered = faqGroup === 'All' ? Data.faqs : Data.faqs.filter(f => f.group === faqGroup);

    return `
      <section class="hero-card">
        <div class="eyebrow">Simple Answers</div>
        <h2>Frequently Asked Questions</h2>
        <p>Quick, clear answers to the most common questions beginners ask about pensions.</p>
      </section>

      <div class="filter-chips">
        ${groups.map(g => `<button type="button" class="chip-btn ${faqGroup === g ? 'active' : ''}" data-action="faq-group" data-group="${esc(g)}">${esc(g)}</button>`).join('')}
      </div>

      <div class="topic-list">
        ${filtered.map((f, idx) => {
          const isOpen = openFaqIdx === idx;
          return `
            <div class="faq-item ${isOpen ? 'open' : ''}">
              <button type="button" class="faq-q" data-action="toggle-faq" data-idx="${idx}" aria-expanded="${isOpen}">
                <span>${esc(f.q)}</span>
                <span style="transform:${isOpen ? 'rotate(180deg)' : 'rotate(0)'};transition:transform 0.15s;">${icon('chevronDown', 18)}</span>
              </button>
              ${isOpen ? `<div class="faq-a">${esc(f.a)}</div>` : ''}
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderCalculator() {
    const cur = state.profile.currency || '₹';
    const res = Calc.calculate(calcInputs);

    return `
      <div class="disclaimer-box">
        ${icon('warning', 20)}
        <div><strong>Illustrative Educational Estimate Only:</strong> These figures show how savings <em>may</em> grow using sample assumptions. They are <strong>NOT</strong> guaranteed pension benefits, official quotes, or financial advice.</div>
      </div>

      <section class="card">
        <div class="section-header" style="margin-bottom:8px;">
          <h2 class="section-title">Your Sample Inputs</h2>
          <select class="form-select" id="calc-currency" style="width:auto;min-height:36px;padding:4px 10px;" aria-label="Currency symbol">
            <option value="₹" ${cur === '₹' ? 'selected' : ''}>₹ INR</option>
            <option value="$" ${cur === '$' ? 'selected' : ''}>$ USD</option>
            <option value="£" ${cur === '£' ? 'selected' : ''}>£ GBP</option>
            <option value="€" ${cur === '€' ? 'selected' : ''}>€ EUR</option>
          </select>
        </div>

        <div class="calc-field">
          <label for="calc-age"><span>Current Age</span><span id="lbl-age">${res.currentAge} yrs</span></label>
          <input type="range" id="calc-age" min="18" max="60" value="${res.currentAge}">
        </div>

        <div class="calc-field">
          <label for="calc-ret-age"><span>Target Retirement Age</span><span id="lbl-ret-age">${res.retirementAge} yrs (${res.years} yrs left)</span></label>
          <input type="range" id="calc-ret-age" min="40" max="75" value="${res.retirementAge}">
        </div>

        <div class="calc-field">
          <label for="calc-monthly"><span>Sample Monthly Contribution (${cur})</span><span id="lbl-monthly">${Calc.formatMoney(res.monthlyContribution, cur)}</span></label>
          <input type="number" class="calc-input" id="calc-monthly" min="0" max="1000000" step="500" value="${res.monthlyContribution}">
        </div>

        <div class="calc-field">
          <label for="calc-current"><span>Current Retirement Savings (${cur})</span><span id="lbl-current">${Calc.formatMoney(res.currentSavings, cur)}</span></label>
          <input type="number" class="calc-input" id="calc-current" min="0" max="100000000" step="1000" value="${res.currentSavings}">
        </div>

        <div class="calc-field">
          <label for="calc-return"><span>Assumed Annual Return (Illustrative)</span><span id="lbl-return">${res.annualReturnPct}% / yr</span></label>
          <input type="range" id="calc-return" min="0" max="15" step="0.5" value="${res.annualReturnPct}">
        </div>

        <div class="calc-field" style="margin-bottom:0;">
          <label for="calc-payout-yrs"><span>Assumed Payout Period</span><span id="lbl-payout-yrs">${res.payoutYears} yrs</span></label>
          <input type="range" id="calc-payout-yrs" min="10" max="35" step="1" value="${res.payoutYears}">
        </div>
      </section>

      <section class="calc-output-grid" id="calc-outputs">
        <div class="calc-out-box highlight">
          <div class="calc-out-label">Illustrative Corpus</div>
          <div class="calc-out-val">${Calc.formatMoney(res.futureCorpus, cur)}</div>
        </div>
        <div class="calc-out-box green">
          <div class="calc-out-label">Est. Monthly Payout*</div>
          <div class="calc-out-val">${Calc.formatMoney(res.monthlyPayout, cur)}</div>
        </div>
        <div class="calc-out-box">
          <div class="calc-out-label">Total Contributed</div>
          <div class="calc-out-val">${Calc.formatMoney(res.totalOwnContributions, cur)}</div>
        </div>
        <div class="calc-out-box">
          <div class="calc-out-label">Illustrative Growth</div>
          <div class="calc-out-val" style="color:var(--green-700);">${Calc.formatMoney(res.estimatedGrowth, cur)}</div>
        </div>
      </section>

      <section class="card">
        <h3 class="section-title" style="margin-bottom:6px;">Illustrative Growth Curve</h3>
        <div id="calc-chart-wrap">${Calc.buildGrowthSvg(res, cur)}</div>
        <div class="chart-legend">
          <span><span class="legend-dot" style="background:#16A34A;"></span>Illustrative Balance</span>
          <span><span class="legend-dot" style="background:#0F2A4A;"></span>Own Contributions</span>
        </div>
        <p style="margin:10px 0 0;font-size:0.78rem;color:var(--text-muted);text-align:center;">*Monthly payout assumes a 5% annual post-retirement rate over ${res.payoutYears} years. Inflation, taxes, fees, and scheme rules are not included.</p>
      </section>
    `;
  }

  function refreshCalcOutputs() {
    const cur = state.profile.currency || '₹';
    const res = Calc.calculate(calcInputs);
    const setText = (id, t) => { const el = document.getElementById(id); if (el) el.textContent = t; };
    setText('lbl-age', `${res.currentAge} yrs`);
    setText('lbl-ret-age', `${res.retirementAge} yrs (${res.years} yrs left)`);
    setText('lbl-monthly', Calc.formatMoney(res.monthlyContribution, cur));
    setText('lbl-current', Calc.formatMoney(res.currentSavings, cur));
    setText('lbl-return', `${res.annualReturnPct}% / yr`);
    setText('lbl-payout-yrs', `${res.payoutYears} yrs`);

    const out = document.getElementById('calc-outputs');
    if (out) {
      out.innerHTML = `
        <div class="calc-out-box highlight">
          <div class="calc-out-label">Illustrative Corpus</div>
          <div class="calc-out-val">${Calc.formatMoney(res.futureCorpus, cur)}</div>
        </div>
        <div class="calc-out-box green">
          <div class="calc-out-label">Est. Monthly Payout*</div>
          <div class="calc-out-val">${Calc.formatMoney(res.monthlyPayout, cur)}</div>
        </div>
        <div class="calc-out-box">
          <div class="calc-out-label">Total Contributed</div>
          <div class="calc-out-val">${Calc.formatMoney(res.totalOwnContributions, cur)}</div>
        </div>
        <div class="calc-out-box">
          <div class="calc-out-label">Illustrative Growth</div>
          <div class="calc-out-val" style="color:var(--green-700);">${Calc.formatMoney(res.estimatedGrowth, cur)}</div>
        </div>
      `;
    }
    const chartWrap = document.getElementById('calc-chart-wrap');
    if (chartWrap) chartWrap.innerHTML = Calc.buildGrowthSvg(res, cur);
  }

  function startQuiz(mode) {
    const all = Data.quizQuestions.slice();
    const questions = mode === 'quick' ? all.slice(0, 5) : all;
    activeQuiz = {
      mode: mode === 'quick' ? 'Quick 5-Question Quiz' : 'Full 15-Question Quiz',
      questions,
      index: 0,
      answers: {}
    };
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function submitQuiz() {
    if (!activeQuiz) return;
    const qs = activeQuiz.questions;
    let correctCount = 0;
    const details = qs.map(q => {
      const picked = activeQuiz.answers[q.id];
      const ok = picked === q.answerIndex;
      if (ok) correctCount++;
      return {
        id: q.id,
        question: q.question,
        category: q.category,
        options: q.options,
        picked: picked === undefined ? -1 : picked,
        answerIndex: q.answerIndex,
        explanation: q.explanation,
        isCorrect: ok
      };
    });
    const total = qs.length;
    const wrongCount = total - correctCount;
    const pct = total ? Math.round((correctCount / total) * 100) : 0;

    const resultObj = {
      id: 'qz-' + Date.now(),
      date: new Date().toISOString(),
      mode: activeQuiz.mode,
      score: correctCount,
      total,
      pct,
      correctCount,
      wrongCount,
      details
    };

    lastQuizResult = resultObj;
    state.quizHistory.unshift({
      id: resultObj.id,
      date: resultObj.date,
      mode: resultObj.mode,
      score: resultObj.score,
      total: resultObj.total,
      pct: resultObj.pct,
      correctCount: resultObj.correctCount,
      wrongCount: resultObj.wrongCount
    });
    state.quizHistory = state.quizHistory.slice(0, 20);
    Store.touchStreak(state);
    persist();
    activeQuiz = null;
    navigate('quizResult', resultObj.id);
  }

  function renderQuiz() {
    if (activeQuiz) {
      const q = activeQuiz.questions[activeQuiz.index];
      const total = activeQuiz.questions.length;
      const pct = Math.round(((activeQuiz.index + 1) / total) * 100);
      const picked = activeQuiz.answers[q.id];
      const answeredCount = Object.keys(activeQuiz.answers).length;
      const letters = ['A', 'B', 'C', 'D'];

      return `
        <section class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <span class="pill pill-navy">${esc(activeQuiz.mode)}</span>
            <span style="font-size:0.82rem;font-weight:800;color:var(--navy-900);">Question ${activeQuiz.index + 1} / ${total}</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
          <div style="margin-top:12px;"><span class="pill pill-green">${esc(q.category)}</span></div>
          <h2 style="margin:10px 0 6px;font-size:1.12rem;color:var(--navy-900);line-height:1.35;">${esc(q.question)}</h2>

          <div class="quiz-options">
            ${q.options.map((opt, idx) => `
              <button type="button" class="quiz-option ${picked === idx ? 'selected' : ''}" data-action="pick-option" data-qid="${esc(q.id)}" data-idx="${idx}">
                <span class="opt-letter">${letters[idx]}</span>
                <span>${esc(opt)}</span>
              </button>
            `).join('')}
          </div>

          <div class="action-row" style="margin-top:16px;">
            <button type="button" class="btn-outline" data-action="quiz-prev" ${activeQuiz.index === 0 ? 'disabled' : ''}>${icon('back', 16)} Previous</button>
            ${activeQuiz.index < total - 1 ? `
              <button type="button" class="btn-primary" data-action="quiz-next">Next ${icon('arrowRight', 16)}</button>
            ` : `
              <button type="button" class="btn-green" data-action="quiz-submit">${icon('checkCircle', 17)} Submit Quiz (${answeredCount}/${total})</button>
            `}
          </div>
          <button type="button" class="link-btn" style="margin:10px auto 0;display:flex;" data-action="quiz-cancel">Exit Quiz</button>
        </section>
      `;
    }

    return `
      <section class="hero-card">
        <div class="eyebrow">Interactive Quiz</div>
        <h2>Test Your Pension Knowledge</h2>
        <p>Multiple-choice questions with 4 options, automatic scoring, and detailed explanations on the results page.</p>
        <div class="stats-row">
          <div class="stat-tile"><div class="stat-val">${state.quizHistory.length}</div><div class="stat-label">Attempts</div></div>
          <div class="stat-tile"><div class="stat-val">${state.quizHistory.length ? bestQuizPct() + '%' : '—'}</div><div class="stat-label">Best Score</div></div>
          <div class="stat-tile"><div class="stat-val">${state.quizHistory.length ? avgQuizPct() + '%' : '—'}</div><div class="stat-label">Average</div></div>
        </div>
      </section>

      <div class="guide-grid">
        <div class="card">
          <span class="pill pill-green">Fast Practice</span>
          <h3 class="section-title" style="margin-top:8px;">Quick 5-Question Quiz</h3>
          <p style="font-size:0.86rem;color:var(--text-muted);margin:6px 0 14px;">Perfect for a 2-minute daily review of core pension ideas.</p>
          <button type="button" class="btn-green btn-block" data-action="start-quiz" data-mode="quick">${icon('quiz', 18)} Start Quick Quiz</button>
        </div>

        <div class="card">
          <span class="pill pill-navy">Complete Challenge</span>
          <h3 class="section-title" style="margin-top:8px;">Full 15-Question Quiz</h3>
          <p style="font-size:0.86rem;color:var(--text-muted);margin:6px 0 14px;">Covers all 6 categories, eligibility, documents, glossary, and calculator tips.</p>
          <button type="button" class="btn-primary btn-block" data-action="start-quiz" data-mode="full">${icon('award', 18)} Start Full Quiz</button>
        </div>
      </div>

      ${state.quizHistory.length ? `
        <section class="card">
          <h3 class="section-title" style="margin-bottom:8px;">Recent Quiz Scores</h3>
          <div class="topic-list">
            ${state.quizHistory.slice(0, 6).map(h => `
              <div style="display:flex;align-items:center;justify-content:space-between;padding:10px 12px;background:var(--navy-50);border-radius:10px;">
                <div>
                  <div style="font-weight:800;font-size:0.88rem;color:var(--navy-900);">${esc(h.mode)}</div>
                  <div style="font-size:0.76rem;color:var(--text-muted);">${formatShortDate(h.date)} • ${h.correctCount} correct, ${h.wrongCount} incorrect</div>
                </div>
                <span class="pill ${h.pct >= 70 ? 'pill-green' : 'pill-amber'}">${h.score}/${h.total} (${h.pct}%)</span>
              </div>
            `).join('')}
          </div>
        </section>
      ` : ''}
    `;
  }

  function renderQuizResult() {
    const r = lastQuizResult;
    if (!r) {
      return `
        <div class="empty-state">
          <h3>No active quiz result</h3>
          <p>Take a quiz to see your score and detailed answer explanations.</p>
          <button type="button" class="btn-green" data-action="nav" data-view="quiz">Go to Quiz</button>
        </div>
      `;
    }

    const grade = r.pct >= 90 ? 'Outstanding! Pension Pro!' :
      r.pct >= 70 ? 'Great job! Solid understanding!' :
      r.pct >= 50 ? 'Good effort! Review the explanations below.' :
      'Nice start! Read the guides and try again.';

    return `
      <section class="hero-card" style="text-align:center;">
        <div class="score-circle" style="--pct:${r.pct};">
          <div class="score-circle-inner">
            <strong>${r.score}/${r.total}</strong>
            <span>${r.pct}%</span>
          </div>
        </div>
        <h2>${grade}</h2>
        <p>${esc(r.mode)} • Completed ${formatShortDate(r.date)}</p>
        <div class="stats-row">
          <div class="stat-tile"><div class="stat-val" style="color:#6EE7B7;">${r.correctCount}</div><div class="stat-label">Correct</div></div>
          <div class="stat-tile"><div class="stat-val" style="color:#FCA5A5;">${r.wrongCount}</div><div class="stat-label">Incorrect</div></div>
          <div class="stat-tile"><div class="stat-val">${r.pct}%</div><div class="stat-label">Score</div></div>
        </div>
      </section>

      <div class="action-row">
        <button type="button" class="btn-green" data-action="start-quiz" data-mode="${r.total === 5 ? 'quick' : 'full'}">${icon('refresh', 17)} Retake Quiz</button>
        <button type="button" class="btn-primary" data-action="nav" data-view="progress">${icon('award', 17)} View Progress</button>
      </div>

      <section>
        <h3 class="section-title" style="margin-bottom:10px;">Answer Review &amp; Explanations</h3>
        <div class="topic-list">
          ${r.details.map((d, i) => `
            <article class="review-card ${d.isCorrect ? '' : 'wrong'}">
              <div class="review-status ${d.isCorrect ? 'ok' : 'bad'}">
                ${icon(d.isCorrect ? 'checkCircle' : 'xCircle', 16)}
                ${d.isCorrect ? 'Correct' : 'Incorrect'} • Q${i + 1} (${esc(d.category)})
              </div>
              <div style="font-weight:800;font-size:0.93rem;color:var(--navy-900);margin-bottom:6px;">${esc(d.question)}</div>
              <div style="font-size:0.84rem;margin-bottom:3px;">
                <strong>Your answer:</strong> ${d.picked >= 0 ? esc(d.options[d.picked]) : '<em>Not answered</em>'}
              </div>
              ${!d.isCorrect ? `<div style="font-size:0.84rem;color:var(--green-700);margin-bottom:5px;"><strong>Correct answer:</strong> ${esc(d.options[d.answerIndex])}</div>` : ''}
              <div style="background:var(--navy-50);border-radius:8px;padding:8px 10px;font-size:0.83rem;margin-top:6px;">
                <strong>Explanation:</strong> ${esc(d.explanation)}
              </div>
            </article>
          `).join('')}
        </div>
      </section>
    `;
  }

  function renderReference() {
    return `
      <section class="hero-card">
        <div class="eyebrow">One-Page Cheat Sheet</div>
        <h2>Concise Pension Reference</h2>
        <p>Fast summary of the 6 pension types, eligibility basics, core documents, application steps, and key terms.</p>
        <div class="action-row no-print" style="margin-top:12px;">
          <button type="button" class="btn-green btn-sm" data-action="copy-reference">${icon('copy', 15)} Copy Summary</button>
          <button type="button" class="btn-outline btn-sm" style="background:rgba(255,255,255,0.95);border:none;" data-action="print-reference">${icon('printer', 15)} Print / Save PDF</button>
        </div>
      </section>

      <section class="card">
        <h3 class="section-title" style="margin-bottom:8px;">1. The 6 Pension Categories</h3>
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Category</th><th>Quick Summary</th></tr></thead>
            <tbody>
              ${Data.categories.map(c => `<tr><td><strong>${esc(c.name)}</strong></td><td>${esc(c.tagline)}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <section class="card">
        <h3 class="section-title">2. Eligibility Basics</h3>
        <ul class="info-list">
          <li>Entry ages commonly start at 18; normal retirement ranges between 58–67 years (varies by scheme).</li>
          <li>Formula-based pensions need qualifying service years; private plans track vesting periods.</li>
          <li>Family pension requires accurate nominee records; disability pension requires an approved medical board certificate.</li>
          <li><strong>Always verify exact rules with your country, employer, or official pension office.</strong></li>
        </ul>
      </section>

      <section class="card">
        <h3 class="section-title">3. Core Documents Snapshot</h3>
        <ul class="info-list">
          <li><strong>Identity Proof:</strong> National ID, Passport, Photo ID &amp; passport photos.</li>
          <li><strong>Age Proof:</strong> Birth Certificate, School Certificate, or Tax/PAN Card.</li>
          <li><strong>Bank Details:</strong> Cancelled cheque or passbook showing account number &amp; routing/IFSC code.</li>
          <li><strong>Records &amp; Forms:</strong> Service book, salary slips, application form &amp; updated nomination form.</li>
        </ul>
      </section>

      <section class="card">
        <h3 class="section-title">4. Quick Application Summary</h3>
        <ol class="info-list">
          <li>Check scheme eligibility &amp; service records early.</li>
          <li>Gather ID, age, bank, and nomination documents.</li>
          <li>Choose payout option (monthly annuity vs. permitted lump sum).</li>
          <li>Submit official form and save acknowledgment number.</li>
          <li>Track verification status &amp; confirm first bank credit.</li>
        </ol>
      </section>

      <section class="card">
        <h3 class="section-title" style="margin-bottom:8px;">5. Must-Know Terms</h3>
        <div class="topic-list">
          ${Data.glossary.slice(0, 7).map(g => `
            <div style="font-size:0.86rem;padding:7px 0;border-bottom:1px solid var(--border);">
              <strong style="color:var(--navy-900);">${esc(g.term)}:</strong> ${esc(g.def)}
            </div>
          `).join('')}
        </div>
        <button type="button" class="link-btn" style="margin-top:8px;" data-action="nav" data-view="glossary">Open Full Glossary (${Data.glossary.length} terms) ${icon('chevronRight', 15)}</button>
      </section>
    `;
  }

  function renderSaved() {
    const savedTopics = state.bookmarks.map(id => Data.getTopic(id)).filter(Boolean);
    return `
      <section class="hero-card">
        <div class="eyebrow">My Library</div>
        <h2>Saved Guides (${savedTopics.length})</h2>
        <p>Your bookmarked pension topics are stored offline on this device for instant reading anytime.</p>
      </section>

      ${savedTopics.length ? `
        <div class="topic-list">
          ${savedTopics.map(renderTopicRow).join('')}
        </div>
      ` : `
        <div class="empty-state">
          <span class="quick-tile-icon" style="width:52px;height:52px;">${icon('bookmark', 24)}</span>
          <h3>No saved guides yet</h3>
          <p>Tap the bookmark icon on any pension topic to save it here for quick revision before exams or demos.</p>
          <button type="button" class="btn-green" data-action="nav" data-view="categories">Browse Categories</button>
        </div>
      `}
    `;
  }

  function renderProgress() {
    const pct = overallProgressPct();
    const badges = [
      { title: 'First Step', desc: 'Complete 1 topic', earned: state.completedTopics.length >= 1 },
      { title: 'Explorer', desc: 'Complete 6 topics', earned: state.completedTopics.length >= 6 },
      { title: 'Quiz Starter', desc: 'Finish 1 quiz', earned: state.quizHistory.length >= 1 },
      { title: 'Quiz Star', desc: 'Score 80%+ on quiz', earned: bestQuizPct() >= 80 },
      { title: 'Organizer', desc: 'Save 3 bookmarks', earned: state.bookmarks.length >= 3 },
      { title: 'Pension Pro', desc: 'Complete all 18 topics', earned: state.completedTopics.length >= Data.topics.length }
    ];

    const completedList = state.completedTopics.map(id => Data.getTopic(id)).filter(Boolean);

    return `
      <section class="hero-card">
        <div class="eyebrow">Learning Analytics</div>
        <h2>Your Learning Progress</h2>
        <p>Keep up the momentum—every topic and quiz boosts your pension confidence.</p>
        <div style="margin-top:12px;">
          <div style="display:flex;justify-content:space-between;font-size:0.8rem;font-weight:700;margin-bottom:5px;">
            <span>Overall Topics Completed</span>
            <span style="color:#6EE7B7;">${state.completedTopics.length}/${Data.topics.length} (${pct}%)</span>
          </div>
          <div class="progress-track progress-track-light"><div class="progress-fill" style="width:${pct}%"></div></div>
        </div>
        <div class="stats-row">
          <div class="stat-tile"><div class="stat-val">${state.quizHistory.length ? bestQuizPct() + '%' : '—'}</div><div class="stat-label">Best Quiz</div></div>
          <div class="stat-tile"><div class="stat-val">${state.streak.count || 0}</div><div class="stat-label">Day Streak</div></div>
          <div class="stat-tile"><div class="stat-val">${state.bookmarks.length}</div><div class="stat-label">Saved</div></div>
        </div>
      </section>

      <section class="card">
        <h3 class="section-title" style="margin-bottom:10px;">Progress by Category</h3>
        <div style="display:flex;flex-direction:column;gap:10px;">
          ${Data.categories.map(cat => {
            const list = Data.getTopicsByCategory(cat.id);
            const done = list.filter(t => isCompleted(t.id)).length;
            const cp = Math.round((done / list.length) * 100);
            return `
              <div>
                <div style="display:flex;justify-content:space-between;font-size:0.84rem;font-weight:700;margin-bottom:4px;color:var(--navy-900);">
                  <span>${esc(cat.name)}</span>
                  <span style="color:var(--green-700);">${done}/${list.length}</span>
                </div>
                <div class="progress-track"><div class="progress-fill" style="width:${cp}%"></div></div>
              </div>
            `;
          }).join('')}
        </div>
      </section>

      <section class="card">
        <h3 class="section-title" style="margin-bottom:10px;">Achievement Badges</h3>
        <div class="badges-grid">
          ${badges.map(b => `
            <div class="badge-tile ${b.earned ? 'earned' : ''}">
              <span class="badge-icon">${icon(b.earned ? 'award' : 'star', 17)}</span>
              <div>
                <div style="font-weight:800;font-size:0.83rem;color:var(--navy-900);">${b.title}</div>
                <div style="font-size:0.73rem;color:var(--text-muted);">${b.desc}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </section>

      <section class="card">
        <h3 class="section-title" style="margin-bottom:8px;">Quiz Score History</h3>
        ${state.quizHistory.length ? state.quizHistory.slice(0, 6).map(h => `
          <div style="display:flex;justify-content:space-between;align-items:center;padding:9px 0;border-bottom:1px solid var(--border);">
            <div>
              <div style="font-weight:700;font-size:0.87rem;color:var(--navy-900);">${esc(h.mode)}</div>
              <div style="font-size:0.76rem;color:var(--text-muted);">${formatShortDate(h.date)}</div>
            </div>
            <span class="pill ${h.pct >= 70 ? 'pill-green' : 'pill-amber'}">${h.score}/${h.total} (${h.pct}%)</span>
          </div>
        `).join('') : '<p style="margin:0;font-size:0.86rem;color:var(--text-muted);">No quiz attempts yet. Take a quiz to record your first score!</p>'}
      </section>

      <section class="card">
        <h3 class="section-title" style="margin-bottom:8px;">Completed Topics (${completedList.length})</h3>
        ${completedList.length ? `
          <div class="topic-list">
            ${completedList.map(renderTopicRow).join('')}
          </div>
        ` : '<p style="margin:0;font-size:0.86rem;color:var(--text-muted);">Open any topic and tap "Mark as Completed" to track it here.</p>'}
      </section>
    `;
  }

  function renderSettings() {
    const p = state.profile;
    const rem = state.reminders;
    const sizes = [
      { id: 'small', label: 'Small' },
      { id: 'normal', label: 'Normal' },
      { id: 'large', label: 'Large' },
      { id: 'xlarge', label: 'XL' }
    ];

    return `
      <section class="card">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px;">
          <span class="quick-tile-icon" style="background:var(--navy-900);color:var(--green-400);width:42px;height:42px;">${icon('user', 20)}</span>
          <div>
            <h2 class="section-title">Profile Information</h2>
            <div style="font-size:0.78rem;color:var(--text-muted);">Saved locally on your device only</div>
          </div>
        </div>
        <form id="profile-form" style="display:flex;flex-direction:column;gap:10px;">
          <div>
            <label for="prof-name" style="font-size:0.82rem;font-weight:700;color:var(--navy-900);">Display Name</label>
            <input type="text" class="form-input" id="prof-name" value="${esc(p.name)}" maxlength="40" placeholder="Your name">
          </div>
          <div>
            <label for="prof-email" style="font-size:0.82rem;font-weight:700;color:var(--navy-900);">Email or Student ID (optional)</label>
            <input type="text" class="form-input" id="prof-email" value="${esc(p.email)}" maxlength="60" placeholder="name@college.edu">
          </div>
          <div>
            <label for="prof-goal" style="font-size:0.82rem;font-weight:700;color:var(--navy-900);">Learning Goal</label>
            <input type="text" class="form-input" id="prof-goal" value="${esc(p.goal)}" maxlength="90">
          </div>
          <div>
            <label for="prof-currency" style="font-size:0.82rem;font-weight:700;color:var(--navy-900);">Preferred Calculator Currency</label>
            <select class="form-select" id="prof-currency">
              <option value="₹" ${p.currency === '₹' ? 'selected' : ''}>₹ Indian Rupee (INR)</option>
              <option value="$" ${p.currency === '$' ? 'selected' : ''}>$ US Dollar (USD)</option>
              <option value="£" ${p.currency === '£' ? 'selected' : ''}>£ British Pound (GBP)</option>
              <option value="€" ${p.currency === '€' ? 'selected' : ''}>€ Euro (EUR)</option>
            </select>
          </div>
          <button type="submit" class="btn-primary">${icon('check', 17)} Save Profile</button>
        </form>
      </section>

      <section class="card">
        <div style="display:flex;align-items:center;gap:8px;">
          ${icon('type', 19)}
          <h3 class="section-title">Text Size (Accessibility)</h3>
        </div>
        <p style="margin:4px 0 0;font-size:0.82rem;color:var(--text-muted);">Choose a comfortable reading size across all screens.</p>
        <div class="size-segmented">
          ${sizes.map(s => `<button type="button" class="size-btn ${state.textSize === s.id ? 'active' : ''}" data-action="set-text-size" data-size="${s.id}">${s.label}</button>`).join('')}
        </div>
      </section>

      <section class="card">
        <div class="setting-row" style="padding-top:0;">
          <div>
            <div style="font-weight:800;color:var(--navy-900);display:flex;align-items:center;gap:6px;">${icon('bell', 18)} Learning Reminders</div>
            <div style="font-size:0.8rem;color:var(--text-muted);">Optional nudge to read guides and take quizzes</div>
          </div>
          <label class="switch" aria-label="Toggle learning reminders">
            <input type="checkbox" id="reminder-toggle" ${rem.enabled ? 'checked' : ''}>
            <span class="slider"></span>
          </label>
        </div>

        <div style="display:flex;flex-direction:column;gap:10px;margin-top:12px;">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <div>
              <label for="rem-freq" style="font-size:0.8rem;font-weight:700;color:var(--navy-900);">Frequency</label>
              <select class="form-select" id="rem-freq">
                <option value="daily" ${rem.frequency === 'daily' ? 'selected' : ''}>Daily</option>
                <option value="every2" ${rem.frequency === 'every2' ? 'selected' : ''}>Every 2 Days</option>
                <option value="weekly" ${rem.frequency === 'weekly' ? 'selected' : ''}>Weekly</option>
              </select>
            </div>
            <div>
              <label for="rem-time" style="font-size:0.8rem;font-weight:700;color:var(--navy-900);">Time</label>
              <input type="time" class="form-input" id="rem-time" value="${esc(rem.time)}">
            </div>
          </div>
          <div>
            <label for="rem-focus" style="font-size:0.8rem;font-weight:700;color:var(--navy-900);">Reminder Message</label>
            <select class="form-select" id="rem-focus">
              <option value="Read 1 pension guide topic" ${rem.focus === 'Read 1 pension guide topic' ? 'selected' : ''}>Read 1 pension guide topic</option>
              <option value="Take the quick 5-question quiz" ${rem.focus === 'Take the quick 5-question quiz' ? 'selected' : ''}>Take the quick 5-question quiz</option>
              <option value="Review 3 pension glossary terms" ${rem.focus === 'Review 3 pension glossary terms' ? 'selected' : ''}>Review 3 pension glossary terms</option>
            </select>
          </div>
          <button type="button" class="btn-soft btn-sm" data-action="test-reminder">${icon('bell', 16)} Send Test Reminder</button>
        </div>
      </section>

      <section class="card">
        <h3 class="section-title" style="margin-bottom:6px;">Quick Shortcuts &amp; Data</h3>
        <div class="action-row" style="margin-bottom:10px;">
          <button type="button" class="btn-outline btn-sm" data-action="nav" data-view="saved">${icon('bookmark', 15)} Saved Guides (${state.bookmarks.length})</button>
          <button type="button" class="btn-outline btn-sm" data-action="nav" data-view="progress">${icon('award', 15)} Learning Progress</button>
          <button type="button" class="btn-outline btn-sm" data-action="replay-welcome">${icon('refresh', 15)} Replay Welcome</button>
        </div>
        <div class="action-row">
          <button type="button" class="btn-outline btn-sm" data-action="export-data">${icon('download', 15)} Export Progress JSON</button>
          <button type="button" class="btn-danger btn-sm" data-action="reset-all">${icon('trash', 15)} Reset All Data</button>
        </div>
      </section>

      <section class="card">
        <div style="display:flex;align-items:center;gap:11px;margin-bottom:8px;">
          ${logo(42)}
          <div>
            <div style="font-weight:800;font-size:1rem;color:var(--navy-900);">Pensiona v1.0.0</div>
            <div style="font-size:0.78rem;color:var(--green-700);font-weight:700;">Educational Pension Guide • Offline Ready</div>
          </div>
        </div>
        <p style="margin:0;font-size:0.83rem;color:var(--text-muted);">Built for beginner financial literacy and college project demonstration. All pension figures and calculator outputs are illustrative educational examples only—not legal, tax, or guaranteed benefit advice. All personal settings stay locally in your browser/device storage.</p>
      </section>
    `;
  }

  /* ================= GLOBAL SEARCH ================= */
  function buildSearchIndex() {
    const items = [];
    Data.categories.forEach(c => {
      items.push({ type: 'category', id: c.id, title: c.name, body: c.tagline + ' ' + c.overview, label: 'Category' });
    });
    Data.topics.forEach(t => {
      const cat = Data.getCategory(t.categoryId);
      items.push({ type: 'topic', id: t.id, title: t.title, body: t.summary + ' ' + t.explanation + ' ' + t.example.story, label: cat ? cat.shortName : 'Topic' });
    });
    Data.glossary.forEach(g => {
      items.push({ type: 'glossary', id: g.term, title: g.term, body: g.def, label: 'Glossary' });
    });
    Data.faqs.forEach((f, i) => {
      items.push({ type: 'faq', id: String(i), title: f.q, body: f.a, label: 'FAQ' });
    });
    items.push({ type: 'guide', id: 'eligibility', title: 'Eligibility Information', body: 'age criteria service years vesting scheme varies requirements', label: 'Guide' });
    items.push({ type: 'guide', id: 'documents', title: 'Documents Guide', body: 'identity proof bank details age proof cancelled cheque nomination form medical certificate', label: 'Guide' });
    items.push({ type: 'guide', id: 'steps', title: 'Step-by-Step Application Guide', body: 'how to apply where to apply track status PPO acknowledgment', label: 'Guide' });
    items.push({ type: 'guide', id: 'calculator', title: 'Pension Estimation Calculator', body: 'monthly contribution years return illustrative retirement savings growth', label: 'Tool' });
    return items;
  }

  const SEARCH_INDEX = buildSearchIndex();

  function openSearch() {
    document.getElementById('search-modal').classList.remove('hidden');
    renderSearchModalContent();
    setTimeout(() => {
      const inp = document.getElementById('global-search-input');
      if (inp) inp.focus();
    }, 60);
  }

  function closeSearch() {
    document.getElementById('search-modal').classList.add('hidden');
  }

  function renderSearchModalContent() {
    const chips = [
      { id: 'all', label: 'All' },
      { id: 'topic', label: 'Topics' },
      { id: 'category', label: 'Categories' },
      { id: 'glossary', label: 'Glossary' },
      { id: 'faq', label: 'FAQs' },
      { id: 'guide', label: 'Guides' }
    ];
    document.getElementById('search-filter-chips').innerHTML = chips.map(c => `
      <button type="button" class="chip-btn ${searchFilter === c.id ? 'active' : ''}" data-action="search-filter" data-filter="${c.id}">${c.label}</button>
    `).join('');

    const q = searchQuery.trim().toLowerCase();
    const matches = SEARCH_INDEX.filter(it => {
      const okType = searchFilter === 'all' || it.type === searchFilter;
      const okQ = !q || it.title.toLowerCase().includes(q) || it.body.toLowerCase().includes(q);
      return okType && okQ;
    }).slice(0, 20);

    document.getElementById('search-results').innerHTML = matches.length ? matches.map(m => `
      <button type="button" class="search-result-item" data-action="open-search-result" data-type="${m.type}" data-id="${esc(m.id)}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <strong style="font-size:0.9rem;color:var(--navy-900);">${highlightMatch(m.title, searchQuery)}</strong>
          <span class="pill pill-green">${esc(m.label)}</span>
        </div>
        <span style="font-size:0.79rem;color:var(--text-muted);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${highlightMatch(m.body.slice(0, 140), searchQuery)}</span>
      </button>
    `).join('') : `<div class="empty-state"><h3>No results found</h3><p>Try searching for "annuity", "nominee", "NPS", "documents", or "eligibility".</p></div>`;
  }

  /* ================= RENDER SWITCH ================= */
  function render() {
    updateChrome();
    const main = document.getElementById('main-content');
    let html = '';
    switch (route.view) {
      case 'home': html = renderHome(); break;
      case 'guide': html = renderGuideHub(); break;
      case 'categories': html = renderCategories(); break;
      case 'categoryDetail': html = renderCategoryDetail(route.param); break;
      case 'topicDetail': html = renderTopicDetail(route.param); break;
      case 'eligibility': html = renderEligibility(); break;
      case 'documents': html = renderDocuments(); break;
      case 'steps': html = renderSteps(); break;
      case 'glossary': html = renderGlossary(); break;
      case 'faq': html = renderFaq(); break;
      case 'calculator': html = renderCalculator(); break;
      case 'quiz': html = renderQuiz(); break;
      case 'quizResult': html = renderQuizResult(); break;
      case 'reference': html = renderReference(); break;
      case 'saved': html = renderSaved(); break;
      case 'progress': html = renderProgress(); break;
      case 'settings': html = renderSettings(); break;
      default: html = renderHome();
    }
    main.innerHTML = html;
    bindViewEvents();
  }

  function bindViewEvents() {
    const glSearch = document.getElementById('glossary-search');
    if (glSearch) {
      glSearch.addEventListener('input', e => {
        glossarySearch = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const next = document.getElementById('glossary-search');
        if (next) { next.focus(); next.setSelectionRange(pos, pos); }
      });
    }

    const calcIds = ['calc-age', 'calc-ret-age', 'calc-monthly', 'calc-current', 'calc-return', 'calc-payout-yrs'];
    calcIds.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('input', () => {
        calcInputs.currentAge = Number(document.getElementById('calc-age').value);
        calcInputs.retirementAge = Math.max(calcInputs.currentAge + 1, Number(document.getElementById('calc-ret-age').value));
        calcInputs.monthlyContribution = Number(document.getElementById('calc-monthly').value);
        calcInputs.currentSavings = Number(document.getElementById('calc-current').value);
        calcInputs.annualReturnPct = Number(document.getElementById('calc-return').value);
        calcInputs.payoutYears = Number(document.getElementById('calc-payout-yrs').value);
        refreshCalcOutputs();
      });
    });

    const calcCur = document.getElementById('calc-currency');
    if (calcCur) {
      calcCur.addEventListener('change', e => {
        state.profile.currency = e.target.value;
        persist();
        refreshCalcOutputs();
      });
    }

    const profForm = document.getElementById('profile-form');
    if (profForm) {
      profForm.addEventListener('submit', e => {
        e.preventDefault();
        state.profile.name = document.getElementById('prof-name').value.trim() || 'Learner';
        state.profile.email = document.getElementById('prof-email').value.trim();
        state.profile.goal = document.getElementById('prof-goal').value.trim() || 'Understand how pensions work for retirement';
        state.profile.currency = document.getElementById('prof-currency').value;
        persist();
        showToast('Profile saved locally!');
      });
    }

    const remToggle = document.getElementById('reminder-toggle');
    if (remToggle) {
      remToggle.addEventListener('change', e => {
        state.reminders.enabled = e.target.checked;
        if (e.target.checked) state.reminders.lastShownDate = '';
        persist();
        showToast(e.target.checked ? 'Learning reminders enabled!' : 'Learning reminders turned off.');
      });
    }
    ['rem-freq', 'rem-time', 'rem-focus'].forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('change', () => {
        state.reminders.frequency = document.getElementById('rem-freq').value;
        state.reminders.time = document.getElementById('rem-time').value;
        state.reminders.focus = document.getElementById('rem-focus').value;
        persist();
        showToast('Reminder preferences updated.');
      });
    });
  }

  function handleAction(action, target) {
    switch (action) {
      case 'get-started':
        state.onboardingDone = true;
        Store.touchStreak(state);
        persist();
        document.getElementById('welcome-screen').classList.add('hidden');
        showToast('Welcome to Pensiona!');
        break;
      case 'replay-welcome':
        state.onboardingDone = false;
        renderWelcome();
        break;
      case 'nav':
        navigate(target.dataset.view);
        break;
      case 'go-back':
        goBack();
        break;
      case 'open-category':
        navigate('categoryDetail', target.dataset.id);
        break;
      case 'open-topic':
        navigate('topicDetail', target.dataset.id);
        break;
      case 'open-recent': {
        const type = target.dataset.type;
        const id = target.dataset.id;
        if (type === 'category') navigate('categoryDetail', id);
        else if (type === 'topic') navigate('topicDetail', id);
        else navigate(id);
        break;
      }
      case 'toggle-bookmark': {
        const id = target.dataset.id;
        const idx = state.bookmarks.indexOf(id);
        if (idx >= 0) {
          state.bookmarks.splice(idx, 1);
          showToast('Removed from Saved Guides.');
        } else {
          state.bookmarks.push(id);
          showToast('Saved to Saved Guides!');
        }
        persist();
        render();
        break;
      }
      case 'toggle-complete': {
        const id = target.dataset.id;
        const idx = state.completedTopics.indexOf(id);
        if (idx >= 0) {
          state.completedTopics.splice(idx, 1);
          showToast('Marked as unread.');
        } else {
          state.completedTopics.push(id);
          Store.touchStreak(state);
          showToast('Topic marked completed!');
        }
        persist();
        render();
        break;
      }
      case 'toggle-doc': {
        const id = target.dataset.id;
        const idx = state.documentChecks.indexOf(id);
        if (idx >= 0) state.documentChecks.splice(idx, 1);
        else state.documentChecks.push(id);
        persist();
        render();
        break;
      }
      case 'clear-docs':
        openConfirm('Reset Checklist?', 'Clear all checked document items?', () => {
          state.documentChecks = [];
          persist();
          render();
          showToast('Documents checklist reset.');
        }, 'Reset');
        break;
      case 'glossary-letter':
        glossaryFilter = target.dataset.letter;
        render();
        break;
      case 'faq-group':
        faqGroup = target.dataset.group;
        openFaqIdx = 0;
        render();
        break;
      case 'toggle-faq': {
        const idx = Number(target.dataset.idx);
        openFaqIdx = openFaqIdx === idx ? -1 : idx;
        render();
        break;
      }
      case 'start-quiz':
        startQuiz(target.dataset.mode);
        break;
      case 'pick-option':
        if (activeQuiz) {
          activeQuiz.answers[target.dataset.qid] = Number(target.dataset.idx);
          render();
        }
        break;
      case 'quiz-prev':
        if (activeQuiz && activeQuiz.index > 0) { activeQuiz.index--; render(); }
        break;
      case 'quiz-next':
        if (activeQuiz && activeQuiz.index < activeQuiz.questions.length - 1) { activeQuiz.index++; render(); }
        break;
      case 'quiz-submit':
        submitQuiz();
        break;
      case 'quiz-cancel':
        openConfirm('Exit Quiz?', 'Your current answers will not be saved.', () => {
          activeQuiz = null;
          render();
        }, 'Exit');
        break;
      case 'open-search':
        openSearch();
        break;
      case 'close-search':
        closeSearch();
        break;
      case 'search-filter':
        searchFilter = target.dataset.filter;
        renderSearchModalContent();
        break;
      case 'open-search-result': {
        const type = target.dataset.type;
        const id = target.dataset.id;
        closeSearch();
        if (type === 'category') navigate('categoryDetail', id);
        else if (type === 'topic') navigate('topicDetail', id);
        else if (type === 'glossary') { glossarySearch = id; glossaryFilter = 'ALL'; navigate('glossary'); }
        else if (type === 'faq') { faqGroup = 'All'; openFaqIdx = Number(id); navigate('faq'); }
        else navigate(id);
        break;
      }
      case 'copy-reference': {
        const summary = [
          'PENSIONA — CONCISE PENSION REFERENCE',
          '=====================================',
          '6 Categories: ' + Data.categories.map(c => c.name).join(', '),
          'Eligibility: Varies by scheme/country. Entry often 18+, retirement often 58-67.',
          'Core Docs: Identity proof, Age proof, Bank details, Service records, Nomination form.',
          'Steps: Check eligibility -> Verify records -> Gather docs -> Pick payout -> Apply & save receipt -> Track -> First payout.',
          'Note: Educational summary only.'
        ].join('\n');
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(summary).then(() => showToast('Reference copied!')).catch(() => showToast('Copy not supported here.'));
        } else {
          showToast('Copy not supported on this browser.');
        }
        break;
      }
      case 'print-reference':
        window.print();
        break;
      case 'set-text-size':
        state.textSize = target.dataset.size;
        persist();
        render();
        showToast('Text size updated to ' + target.dataset.size + '.');
        break;
      case 'dismiss-reminder':
        state.reminders.lastShownDate = new Date().toISOString().slice(0, 10);
        persist();
        break;
      case 'test-reminder': {
        const msg = 'Pensiona Reminder: ' + state.reminders.focus;
        if (window.Notification && Notification.permission === 'granted') {
          new Notification('Pensiona', { body: msg });
        } else if (window.Notification && Notification.permission !== 'denied') {
          Notification.requestPermission().then(perm => {
            if (perm === 'granted') new Notification('Pensiona', { body: msg });
            else showToast(msg);
          });
        } else {
          showToast(msg);
        }
        break;
      }
      case 'export-data': {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'pensiona-progress-backup.json';
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        showToast('Progress backup downloaded!');
        break;
      }
      case 'reset-all':
        openConfirm('Reset All Pensiona Data?', 'This will clear bookmarks, completed topics, quiz scores, checklist, and profile settings stored on this device.', () => {
          state = Store.reset();
          state.onboardingDone = true;
          Store.save(state);
          navHistory = [];
          activeQuiz = null;
          lastQuizResult = null;
          navigate('home', null, { skipHistory: true });
          showToast('All local data cleared.');
        }, 'Reset All');
        break;
      case 'toggle-phone-preview':
        phonePreview = !phonePreview;
        document.body.classList.toggle('phone-preview', phonePreview);
        updateChrome();
        break;
      case 'cancel-confirm':
        closeConfirm();
        break;
      case 'accept-confirm': {
        const fn = confirmCallback;
        closeConfirm();
        if (fn) fn();
        break;
      }
    }
  }

  // Global event delegation
  document.addEventListener('click', e => {
    const actionEl = e.target.closest('[data-action]');
    if (!actionEl) return;
    handleAction(actionEl.dataset.action, actionEl);
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeSearch();
      closeConfirm();
    }
  });

  const globalSearchInput = document.getElementById('global-search-input');
  if (globalSearchInput) {
    globalSearchInput.addEventListener('input', e => {
      searchQuery = e.target.value;
      renderSearchModalContent();
    });
  }

  // Close modals when clicking backdrop
  ['search-modal', 'confirm-modal'].forEach(id => {
    const m = document.getElementById(id);
    if (!m) return;
    m.addEventListener('click', e => {
      if (e.target === m) {
        if (id === 'search-modal') closeSearch();
        else closeConfirm();
      }
    });
  });

  // Boot app
  renderWelcome();
  render();
})();
