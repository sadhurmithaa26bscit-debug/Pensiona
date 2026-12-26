/* Pensiona — Offline LocalStorage Persistence Layer */
window.PensionaStorage = (function () {
  const STORAGE_KEY = 'pensiona_app_state_v1';

  const DEFAULT_STATE = {
    onboardingDone: false,
    profile: {
      name: 'Learner',
      email: '',
      goal: 'Understand how pensions work for retirement',
      currency: '₹'
    },
    textSize: 'normal', // small | normal | large | xlarge
    bookmarks: [], // array of topic IDs (e.g. 'gov-1')
    completedTopics: [], // array of topic IDs
    documentChecks: [], // array of doc item IDs
    recentlyViewed: [], // [{ id, type, title, subtitle, viewedAt }]
    quizHistory: [], // [{ id, date, mode, score, total, pct, correctCount, wrongCount, answers }]
    reminders: {
      enabled: false,
      frequency: 'daily', // daily | every2 | weekly
      time: '09:00',
      focus: 'Read 1 pension guide topic',
      lastShownDate: ''
    },
    streak: {
      count: 0,
      lastActiveDate: ''
    }
  };

  function safeClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function mergeWithDefaults(parsed) {
    const base = safeClone(DEFAULT_STATE);
    if (!parsed || typeof parsed !== 'object') return base;
    return {
      onboardingDone: Boolean(parsed.onboardingDone),
      profile: Object.assign(base.profile, parsed.profile || {}),
      textSize: ['small', 'normal', 'large', 'xlarge'].includes(parsed.textSize) ? parsed.textSize : 'normal',
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks.filter(Boolean) : [],
      completedTopics: Array.isArray(parsed.completedTopics) ? parsed.completedTopics.filter(Boolean) : [],
      documentChecks: Array.isArray(parsed.documentChecks) ? parsed.documentChecks.filter(Boolean) : [],
      recentlyViewed: Array.isArray(parsed.recentlyViewed) ? parsed.recentlyViewed.slice(0, 12) : [],
      quizHistory: Array.isArray(parsed.quizHistory) ? parsed.quizHistory.slice(0, 30) : [],
      reminders: Object.assign(base.reminders, parsed.reminders || {}),
      streak: Object.assign(base.streak, parsed.streak || {})
    };
  }

  function load() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return safeClone(DEFAULT_STATE);
      return mergeWithDefaults(JSON.parse(raw));
    } catch (err) {
      return safeClone(DEFAULT_STATE);
    }
  }

  function save(state) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (err) {
      return false;
    }
  }

  function reset() {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch (err) {
      // ignore
    }
    return safeClone(DEFAULT_STATE);
  }

  function touchStreak(state) {
    const today = new Date().toISOString().slice(0, 10);
    if (state.streak.lastActiveDate === today) return state;
    const yesterdayDate = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    if (state.streak.lastActiveDate === yesterdayDate) {
      state.streak.count = (state.streak.count || 0) + 1;
    } else {
      state.streak.count = 1;
    }
    state.streak.lastActiveDate = today;
    return state;
  }

  function addRecent(state, item) {
    if (!item || !item.id || !item.title) return state;
    const filtered = state.recentlyViewed.filter(r => !(r.id === item.id && r.type === item.type));
    filtered.unshift({
      id: item.id,
      type: item.type,
      title: item.title,
      subtitle: item.subtitle || '',
      viewedAt: new Date().toISOString()
    });
    state.recentlyViewed = filtered.slice(0, 10);
    touchStreak(state);
    return state;
  }

  return { STORAGE_KEY, DEFAULT_STATE, load, save, reset, addRecent, touchStreak };
})();
