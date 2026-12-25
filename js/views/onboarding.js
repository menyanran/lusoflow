/* =========================================================
   Views: Step 1 (Native Language) & Step 2 (Learning Goal)
   ========================================================= */
(function (global) {
  const LusoFlow = (global.LusoFlow = global.LusoFlow || {});
  LusoFlow.Views = LusoFlow.Views || {};

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  LusoFlow.escapeHtml = escapeHtml;

  // Step 1: Native Language Selection
  LusoFlow.Views.renderLanguageSelect = function (root) {
    const cardsHtml = LusoFlow.LANGUAGES.map(
      (l) => `
      <button type="button" class="lang-card" data-choose-lang="${l.code}">
        <div class="lang-card-top">
          <span class="lang-flag">${l.flag}</span>
          <span class="lang-hello">${escapeHtml(l.hello)}</span>
        </div>
        <div class="lang-native">${escapeHtml(l.native)}</div>
        <div class="lang-sub">${escapeHtml(l.label)}</div>
      </button>
    `
    ).join("");

    root.innerHTML = `
      <section class="view-enter">
        <div class="azulejo-banner">
          <div class="azulejo-banner-content">
            <span class="welcome-kicker">Olá! · Bem-vindo ao LusoFlow</span>
            <h1>选择你的母语 · Choose your native language</h1>
            <p>
              Elige tu idioma · 母語を選択 · Choisissez votre langue · 모국어를 선택하세요<br/>
              选定后，全站界面、测试题、语法讲解与学习计划都将使用该语言呈现。
            </p>
          </div>
        </div>
        <div class="lang-grid">
          ${cardsHtml}
        </div>
      </section>
    `;

    root.querySelectorAll("[data-choose-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const code = btn.getAttribute("data-choose-lang");
        LusoFlow.setLanguage(code, { advanceFromLanding: true });
      });
    });
  };

  // Step 2: Learning Goal Selection
  LusoFlow.Views.renderGoalSelect = function (root) {
    const t = LusoFlow.t;
    const loc = LusoFlow.loc;
    const selectedGoal = LusoFlow.state.goal;

    const goalCards = LusoFlow.GOALS.map((g) => {
      const isSelected = selectedGoal === g.id;
      const tags = (loc(g.tags) || [])
        .map((tg) => `<span class="mini-tag">${escapeHtml(tg)}</span>`)
        .join("");

      return `
        <button type="button" class="goal-card ${isSelected ? "selected" : ""}" data-goal-id="${g.id}">
          <div class="goal-icon-row">
            <span class="goal-icon">${g.icon}</span>
            <span class="goal-check" aria-hidden="true">✓</span>
          </div>
          <h3 class="goal-title">${escapeHtml(loc(g.title))}</h3>
          <p class="goal-desc">${escapeHtml(loc(g.desc))}</p>
          <div class="goal-tags">${tags}</div>
        </button>
      `;
    }).join("");

    root.innerHTML = `
      <section class="view-enter">
        <div class="section-header-center">
          <div class="hero-badge">${escapeHtml(t("goalBadge"))}</div>
          <h1>${escapeHtml(t("goalTitle"))}</h1>
          <p>${escapeHtml(t("goalSubtitle"))}</p>
        </div>

        <div class="goal-grid">
          ${goalCards}
        </div>

        <div class="action-bar-center">
          <button type="button" class="btn btn-ghost" id="btn-back-lang">${escapeHtml(t("goalBack"))}</button>
          <button type="button" class="btn btn-primary" id="btn-goal-next" ${selectedGoal ? "" : "disabled"}>
            ${escapeHtml(t("goalContinue"))}
          </button>
        </div>
      </section>
    `;

    root.querySelectorAll("[data-goal-id]").forEach((card) => {
      card.addEventListener("click", () => {
        const id = card.getAttribute("data-goal-id");
        LusoFlow.state.goal = id;
        LusoFlow.saveState();
        LusoFlow.render();
      });
    });

    root.querySelector("#btn-back-lang").addEventListener("click", () => {
      LusoFlow.navigate("language");
    });

    root.querySelector("#btn-goal-next").addEventListener("click", () => {
      if (!LusoFlow.state.goal) return;
      // If user already completed a test, let them either go straight or start test intro
      LusoFlow.navigate("placement-intro");
    });
  };
})(window);
