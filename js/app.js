/* =========================================================
   App Controller: State, Persistence, Router, Timer, Chrome
   ========================================================= */
(function (global) {
  const LusoFlow = (global.LusoFlow = global.LusoFlow || {});
  const STORAGE_KEY = "lusoflow_state_v1";

  const defaultState = () => ({
    lang: null, // null forces Native Language Selection on first visit!
    variant: "pt-BR",
    goal: null,
    level: null,
    placementResult: null,
    view: "language", // language | goal | placement-intro | placement-test | placement-result | study-plan | calendar | hispanic-news
    completedModules: {},
    learnedWords: {},
    checkIns: {}, // { "YYYY-MM-DD": { level, goal, seconds, completedAt } }
    lastStudyDate: null,
  });

  LusoFlow.state = defaultState();

  // Session timer state
  let timerSeconds = 0;
  let timerHandle = null;

  LusoFlow.getTimerSeconds = () => timerSeconds;
  LusoFlow.isTimerRunning = () => Boolean(timerHandle);

  LusoFlow.startSessionTimer = function () {
    if (timerHandle) return;
    timerHandle = global.setInterval(() => {
      timerSeconds += 1;
      const el = document.getElementById("session-timer-clock");
      if (el) {
        const m = Math.floor(timerSeconds / 60);
        const s = timerSeconds % 60;
        el.textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
      }
    }, 1000);
  };

  LusoFlow.pauseSessionTimer = function () {
    if (timerHandle) {
      global.clearInterval(timerHandle);
      timerHandle = null;
    }
  };

  LusoFlow.resetSessionTimer = function () {
    timerSeconds = 0;
  };

  LusoFlow.resetModuleProgress = function () {
    LusoFlow.state.completedModules = {};
    if (LusoFlow.resetPlanUi) LusoFlow.resetPlanUi();
  };

  LusoFlow.saveState = function () {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(LusoFlow.state));
    } catch (e) {
      // Ignore storage quota errors
    }
    if (LusoFlow.Auth) {
      LusoFlow.Auth.scheduleSync(LusoFlow.state);
    }
  };

  LusoFlow.applySyncedState = function (remote) {
    if (!remote || typeof remote !== "object") return;
    const merged = {
      ...defaultState(),
      ...LusoFlow.state,
      ...remote,
      completedModules: {
        ...(LusoFlow.state.completedModules || {}),
        ...(remote.completedModules || {}),
      },
      learnedWords: {
        ...(LusoFlow.state.learnedWords || {}),
        ...(remote.learnedWords || {}),
      },
      checkIns: {
        ...(LusoFlow.state.checkIns || {}),
        ...(remote.checkIns || {}),
      },
    };
    if (!merged.lang) merged.view = "language";
    LusoFlow.state = merged;
    if (LusoFlow.resetPlanUi) LusoFlow.resetPlanUi();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(LusoFlow.state));
    } catch (e) {}
    LusoFlow.render();
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      LusoFlow.state = { ...defaultState(), ...parsed };
      if (!LusoFlow.state.lang) {
        LusoFlow.state.view = "language";
      }
      // Fresh day: reset today's 4-module checkmarks while keeping all calendar check-ins & learned words
      if (LusoFlow.getTodayKey) {
        const todayKey = LusoFlow.getTodayKey();
        if (LusoFlow.state.lastStudyDate && LusoFlow.state.lastStudyDate !== todayKey) {
          LusoFlow.state.completedModules = {};
        }
        LusoFlow.state.lastStudyDate = todayKey;
      }
    } catch (e) {
      LusoFlow.state = defaultState();
    }
  }

  let toastTimer = null;
  LusoFlow.showToast = function (msg) {
    const el = document.getElementById("app-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2800);
  };

  LusoFlow.recordTodayCheckIn = function () {
    const todayKey = LusoFlow.getTodayKey ? LusoFlow.getTodayKey() : new Date().toISOString().slice(0, 10);
    LusoFlow.state.checkIns = LusoFlow.state.checkIns || {};
    const already = Boolean(LusoFlow.state.checkIns[todayKey]);
    LusoFlow.state.checkIns[todayKey] = {
      level: LusoFlow.state.level || "A0",
      goal: LusoFlow.state.goal || "travel",
      seconds: Math.max(LusoFlow.getTimerSeconds(), (LusoFlow.state.checkIns[todayKey] && LusoFlow.state.checkIns[todayKey].seconds) || 0),
      completedAt: new Date().toISOString(),
    };
    LusoFlow.state.lastStudyDate = todayKey;
    LusoFlow.saveState();
    if (!already) {
      LusoFlow.showToast(LusoFlow.t("calCheckedToast"));
    }
  };

  LusoFlow.speakPortuguese = function (text, slow = false, onEnd) {
    return LusoFlow.speakLanguage(text, LusoFlow.state.variant || "pt-BR", slow, onEnd);
  };

  LusoFlow.speakLanguage = function (text, langCode = "pt-BR", slow = false, onEnd) {
    const ok = LusoFlow.Speech.speak(text, {
      variant: langCode,
      slow,
      onEnd,
    });
    if (!ok) {
      LusoFlow.showToast(LusoFlow.t("audioUnsupported"));
    }
    return ok;
  };

  LusoFlow.setLanguage = function (code, { advanceFromLanding = false } = {}) {
    LusoFlow.state.lang = code;
    document.documentElement.lang = code;
    if (advanceFromLanding && LusoFlow.state.view === "language") {
      LusoFlow.state.view = "goal";
    }
    LusoFlow.saveState();
    LusoFlow.render();
  };

  LusoFlow.navigate = function (view) {
    LusoFlow.Speech.stop();
    LusoFlow.state.view = view;
    LusoFlow.saveState();
    LusoFlow.render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  function renderHeaderChrome() {
    const st = LusoFlow.state;
    const isLanding = !st.lang || st.view === "language";
    const t = LusoFlow.t;

    // Document title & html lang
    if (st.lang) {
      document.documentElement.lang = st.lang;
      document.title = t("pageTitle");
    } else {
      document.title = "LusoFlow — Portuguese Micro-Learning";
    }

    // Tagline & Footer
    const taglineEl = document.getElementById("header-tagline");
    const footerNoteEl = document.getElementById("footer-note");
    const resetBtn = document.getElementById("reset-progress-btn");
    const actionsEl = document.getElementById("header-actions");
    const stepperEl = document.getElementById("journey-stepper");
    const variantEl = document.getElementById("variant-switch");
    const langDropEl = document.getElementById("lang-dropdown-wrap");
    const hubPillsEl = document.getElementById("hub-nav-pills");
    const navCalBtn = document.getElementById("nav-calendar-btn");
    const navCalLbl = document.getElementById("nav-calendar-label");
    const navStreak = document.getElementById("nav-streak-badge");
    const navNewsBtn = document.getElementById("nav-news-btn");
    const navNewsLbl = document.getElementById("nav-news-label");
    const authBtn = document.getElementById("auth-open-btn");
    const authAvatar = document.getElementById("auth-avatar-dot");
    const authLabel = document.getElementById("auth-btn-label");

    // Always render auth pill status (even on landing screen for returning users)
    const session = LusoFlow.Auth ? LusoFlow.Auth.getSession() : null;
    if (authBtn && authAvatar && authLabel) {
      if (session) {
        authBtn.classList.add("signed-in");
        authAvatar.textContent = (session.user.name || session.user.email || "U")[0].toUpperCase();
        authLabel.textContent = session.user.name || session.user.email;
      } else {
        authBtn.classList.remove("signed-in");
        authAvatar.textContent = "👤";
        authLabel.textContent = st.lang ? t("authSignInBtn") : "登录 · Sign in";
      }
    }

    if (isLanding) {
      taglineEl.textContent = "Portuguese Micro-Learning";
      footerNoteEl.textContent = "LusoFlow · 15–20 Min Personalized Portuguese";
      resetBtn.classList.add("hidden");
      actionsEl.classList.remove("hidden");
      if (variantEl) variantEl.classList.add("hidden");
      if (langDropEl) langDropEl.classList.add("hidden");
      if (hubPillsEl) hubPillsEl.classList.add("hidden");
      stepperEl.classList.add("hidden");
      return;
    }

    taglineEl.textContent = t("tagline");
    footerNoteEl.textContent = t("footerNote");
    resetBtn.textContent = t("resetProgress");
    resetBtn.classList.remove("hidden");
    actionsEl.classList.remove("hidden");
    if (variantEl) variantEl.classList.remove("hidden");
    if (langDropEl) langDropEl.classList.remove("hidden");
    if (hubPillsEl) {
      hubPillsEl.classList.remove("hidden");
      if (navCalLbl) navCalLbl.textContent = t("navCalendar");
      if (navNewsLbl) navNewsLbl.textContent = t("navNews");
      if (navCalBtn) navCalBtn.classList.toggle("active", st.view === "calendar");
      if (navNewsBtn) navNewsBtn.classList.toggle("active", st.view === "hispanic-news");
      if (navStreak && LusoFlow.getCheckInStats) {
        const stats = LusoFlow.getCheckInStats();
        if (stats.streak > 0) {
          navStreak.textContent = `🔥${stats.streak}`;
          navStreak.classList.remove("hidden");
        } else {
          navStreak.classList.add("hidden");
        }
      }
    }
    stepperEl.classList.remove("hidden");

    // Current language pill
    const currentLang = LusoFlow.LANGUAGES.find((l) => l.code === st.lang) || LusoFlow.LANGUAGES[0];
    document.getElementById("current-lang-flag").textContent = currentLang.flag;
    document.getElementById("current-lang-name").textContent = currentLang.native;

    // Language menu items
    const menu = document.getElementById("lang-menu");
    menu.innerHTML = LusoFlow.LANGUAGES.map(
      (l) => `
      <button type="button" class="lang-menu-item ${l.code === st.lang ? "selected" : ""}" data-switch-lang="${l.code}">
        <span>${l.flag} ${LusoFlow.escapeHtml(l.native)}</span>
        <span>${l.code === st.lang ? "✓" : ""}</span>
      </button>
    `
    ).join("");

    menu.querySelectorAll("[data-switch-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        menu.classList.add("hidden");
        LusoFlow.setLanguage(btn.getAttribute("data-switch-lang"));
      });
    });

    // Variant buttons
    document.querySelectorAll("[data-variant]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-variant") === st.variant);
    });

    // Journey Stepper
    const stepLabels = t("steps");
    const viewToStep = {
      language: 0,
      goal: 1,
      "placement-intro": 2,
      "placement-test": 2,
      "placement-result": 2,
      "study-plan": 3,
    };
    const activeIdx = viewToStep[st.view] ?? -1;

    const stepTargets = [
      { view: "language", enabled: true, done: Boolean(st.lang) },
      { view: "goal", enabled: Boolean(st.lang), done: Boolean(st.goal) && activeIdx > 1 },
      { view: "placement-intro", enabled: Boolean(st.goal), done: Boolean(st.level) && activeIdx > 2 },
      { view: "study-plan", enabled: Boolean(st.level), done: false },
    ];

    stepperEl.innerHTML = stepTargets
      .map((item, idx) => {
        const cls = idx === activeIdx ? "active" : item.done ? "done" : "";
        return `
        <button type="button" class="step-pill ${cls}" data-step-view="${item.view}" ${item.enabled ? "" : "disabled"}>
          <span class="step-dot">${item.done && idx !== activeIdx ? "✓" : idx + 1}</span>
          <span>${LusoFlow.escapeHtml(stepLabels[idx])}</span>
        </button>
      `;
      })
      .join("");

    stepperEl.querySelectorAll("[data-step-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetView = btn.getAttribute("data-step-view");
        if (targetView === "study-plan") LusoFlow.startSessionTimer();
        LusoFlow.navigate(targetView);
      });
    });
  }

  LusoFlow.render = function () {
    renderHeaderChrome();
    const root = document.getElementById("app-root");
    const view = !LusoFlow.state.lang ? "language" : LusoFlow.state.view;

    switch (view) {
      case "language":
        LusoFlow.Views.renderLanguageSelect(root);
        break;
      case "goal":
        LusoFlow.Views.renderGoalSelect(root);
        break;
      case "placement-intro":
        LusoFlow.Views.renderPlacementIntro(root);
        break;
      case "placement-test":
        LusoFlow.Views.renderPlacementTest(root);
        break;
      case "placement-result":
        LusoFlow.Views.renderPlacementResult(root);
        break;
      case "study-plan":
        LusoFlow.Views.renderStudyPlan(root);
        break;
      case "calendar":
        LusoFlow.Views.renderCalendar(root);
        break;
      case "hispanic-news":
        LusoFlow.Views.renderHispanicNews(root);
        break;
      default:
        LusoFlow.Views.renderLanguageSelect(root);
    }
  };

  function bindGlobalControls() {
    // Brand home
    document.getElementById("brand-home-btn").addEventListener("click", () => {
      if (!LusoFlow.state.lang) LusoFlow.navigate("language");
      else if (LusoFlow.state.level) LusoFlow.navigate("study-plan");
      else LusoFlow.navigate("goal");
    });

    // Language menu toggle
    const pillBtn = document.getElementById("lang-pill-btn");
    const menu = document.getElementById("lang-menu");
    pillBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willShow = menu.classList.contains("hidden");
      menu.classList.toggle("hidden", !willShow);
      pillBtn.setAttribute("aria-expanded", String(willShow));
    });

    document.addEventListener("click", () => {
      menu.classList.add("hidden");
      pillBtn.setAttribute("aria-expanded", "false");
    });

    // Accent variant switch
    document.querySelectorAll("[data-variant]").forEach((btn) => {
      btn.addEventListener("click", () => {
        LusoFlow.state.variant = btn.getAttribute("data-variant");
        LusoFlow.saveState();
        renderHeaderChrome();
      });
    });

    // Hub navigation pills (Calendar & Hispanic News)
    const navCalBtn = document.getElementById("nav-calendar-btn");
    if (navCalBtn) {
      navCalBtn.addEventListener("click", () => {
        LusoFlow.navigate("calendar");
      });
    }
    const navNewsBtn = document.getElementById("nav-news-btn");
    if (navNewsBtn) {
      navNewsBtn.addEventListener("click", () => {
        LusoFlow.navigate("hispanic-news");
      });
    }

    // Account modal button
    const authOpenBtn = document.getElementById("auth-open-btn");
    if (authOpenBtn) {
      authOpenBtn.addEventListener("click", () => {
        if (LusoFlow.Auth) LusoFlow.Auth.openModal("login");
      });
    }

    // Reset progress
    document.getElementById("reset-progress-btn").addEventListener("click", () => {
      const msg = LusoFlow.t("confirmReset");
      LusoFlow.pauseSessionTimer();
      LusoFlow.resetSessionTimer();
      LusoFlow.Speech.stop();
      LusoFlow.state = defaultState();
      if (LusoFlow.resetPlanUi) LusoFlow.resetPlanUi();
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (e) {}
      LusoFlow.render();
      LusoFlow.showToast(msg);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    loadState();
    if (LusoFlow.Auth) LusoFlow.Auth.init();
    bindGlobalControls();
    LusoFlow.render();
    if (LusoFlow.Auth && LusoFlow.Auth.getSession()) {
      LusoFlow.Auth.pullOnLoad().then((remote) => {
        if (remote) LusoFlow.applySyncedState(remote);
      });
    }
  });
})(window);
