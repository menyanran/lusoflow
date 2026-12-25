/* =========================================================
   View: Step 4 (18-Min Personalized Study Plan & 4 Modules)
   ========================================================= */
(function (global) {
  const LusoFlow = (global.LusoFlow = global.LusoFlow || {});
  LusoFlow.Views = LusoFlow.Views || {};

  const MODULES = ["vocab", "grammar", "reading", "wrapup"];

  // Local interactive UI state inside the study plan
  let ui = {
    planKey: "",
    activeModule: "vocab",
    // Vocab
    vocabTab: "cards", // 'cards' | 'quiz'
    cardIdx: 0,
    cardFlipped: false,
    quizQuestions: null,
    quizAnswers: {},
    // Grammar
    grammarAnswers: {},
    // Reading
    showTranslation: false,
    selectedGlossKey: null,
    readingAnswers: {},
    isReadingAloud: false,
    // Wrapup Sentence Builders
    builderKey: "",
    builderPools: [],
    builderPlaced: [],
    builderChecked: [],
    sessionFinished: false,
  };

  LusoFlow.resetPlanUi = function () {
    ui = {
      planKey: "",
      activeModule: "vocab",
      vocabTab: "cards",
      cardIdx: 0,
      cardFlipped: false,
      quizQuestions: null,
      quizAnswers: {},
      grammarAnswers: {},
      showTranslation: false,
      selectedGlossKey: null,
      readingAnswers: {},
      isReadingAloud: false,
      builderKey: "",
      builderPools: [],
      builderPlaced: [],
      builderChecked: [],
      sessionFinished: false,
    };
  };

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function ensureVocabQuiz(vocab) {
    if (ui.quizQuestions && ui.quizQuestions.length === 3) return ui.quizQuestions;
    const picked = shuffle(vocab).slice(0, 3);
    ui.quizQuestions = picked.map((item) => {
      const distractors = shuffle(vocab.filter((v) => v.pt !== item.pt)).slice(0, 2);
      const choices = shuffle([item, ...distractors]);
      return {
        pt: item.pt,
        correctPt: item.pt,
        choices,
      };
    });
    return ui.quizQuestions;
  }

  function ensureBuilders(plan) {
    const key = `${plan.level}_${plan.goal.id}`;
    if (ui.builderKey === key && ui.builderPools.length === plan.builders.length) return;
    ui.builderKey = key;
    ui.builderPools = plan.builders.map((b) => {
      const indexed = b.tokens.map((word, idx) => ({ id: idx, word }));
      // Ensure shuffled order differs when possible
      let sh = shuffle(indexed);
      if (sh.every((item, i) => item.id === i) && sh.length > 1) {
        [sh[0], sh[1]] = [sh[1], sh[0]];
      }
      return sh;
    });
    ui.builderPlaced = plan.builders.map(() => []);
    ui.builderChecked = plan.builders.map(() => null); // null | true | false
  }

  function formatTimer(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function highlightGlossary(sentence, glossary) {
    const esc = LusoFlow.escapeHtml;
    const keys = Object.keys(glossary || {}).sort((a, b) => b.length - a.length);
    if (!keys.length) return esc(sentence);

    // Replace longest glossary matches once with safe placeholder tokens
    let working = sentence;
    const tokens = [];
    keys.forEach((k) => {
      const escapedRegex = k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const re = new RegExp(`(${escapedRegex})`, "gi");
      working = working.replace(re, (match) => {
        const idx = tokens.length;
        tokens.push({ key: k, match });
        return `@@GLOSS_${idx}@@`;
      });
    });

    let safe = esc(working);
    tokens.forEach((tok, idx) => {
      const activeCls = ui.selectedGlossKey === tok.key ? " active" : "";
      safe = safe.replace(
        `@@GLOSS_${idx}@@`,
        `<button type="button" class="gloss-token${activeCls}" data-gloss-key="${esc(tok.key)}">${esc(tok.match)}</button>`
      );
    });
    return safe;
  }

  // -------------------------------------------------------
  // Main Study Plan Render
  // -------------------------------------------------------
  LusoFlow.Views.renderStudyPlan = function (root) {
    const t = LusoFlow.t;
    const loc = LusoFlow.loc;
    const esc = LusoFlow.escapeHtml;

    const level = LusoFlow.state.level || "A0";
    const goalId = LusoFlow.state.goal || "travel";
    const planKey = `${level}_${goalId}`;
    if (ui.planKey !== planKey) {
      LusoFlow.resetPlanUi();
      ui.planKey = planKey;
    }
    const plan = LusoFlow.getPlanData(level, goalId);
    const completed = LusoFlow.state.completedModules || {};
    const doneCount = MODULES.filter((m) => completed[m]).length;
    const modNames = t("moduleNames");
    const modDurations = t("moduleDurations");
    const levelNames = t("levelNames");

    const sidebarButtons = MODULES.map((m, idx) => {
      const isDone = Boolean(completed[m]);
      const isActive = ui.activeModule === m;
      return `
        <button type="button" class="module-nav-btn ${isActive ? "active" : ""} ${isDone ? "done" : ""}" data-select-mod="${m}">
          <span class="mod-status-icon">${isDone ? "✓" : idx + 1}</span>
          <span>
            <span class="mod-nav-title">${esc(modNames[m])}</span>
            <span class="mod-nav-meta">⏱ ${esc(modDurations[m])}${isDone ? " · " + esc(t("completedBadge")) : ""}</span>
          </span>
        </button>
      `;
    }).join("");

    const timerSec = LusoFlow.getTimerSeconds();
    const timerRunning = LusoFlow.isTimerRunning();
    const calStats = LusoFlow.getCheckInStats ? LusoFlow.getCheckInStats() : { checkedToday: false, streak: 0 };

    root.innerHTML = `
      <section class="view-enter">
        <!-- Plan Summary Banner -->
        <div class="plan-banner">
          <div>
            <div class="plan-banner-meta">
              <span class="banner-pill gold">CEFR ${esc(level)} · ${esc(levelNames[level] || level)}</span>
              <span class="banner-pill">${plan.goal.icon} ${esc(loc(plan.goal.title))}</span>
              <span class="banner-pill">⏱ ${esc(t("totalMinutes"))}</span>
            </div>
            <h1>${esc(t("planTitle"))}</h1>
            <p>${esc(t("planSubtitle", { level, goal: loc(plan.goal.title) }))}</p>
          </div>

          <div class="timer-widget">
            <div class="timer-label">${esc(t("sessionTimer"))}</div>
            <div class="timer-clock" id="session-timer-clock">${formatTimer(timerSec)}</div>
            <div class="timer-controls">
              <button type="button" class="timer-btn" id="btn-timer-toggle">
                ${esc(timerRunning ? t("timerPause") : t("timerStart"))}
              </button>
              <button type="button" class="timer-btn" id="btn-timer-reset">${esc(t("timerReset"))}</button>
            </div>
          </div>
        </div>

        <div class="plan-layout">
          <!-- Sidebar -->
          <aside class="plan-sidebar">
            <h3 class="sidebar-heading">${esc(t("planSidebarTitle"))}</h3>
            <div class="module-nav-list">
              ${sidebarButtons}
            </div>
            <div class="sidebar-progress">
              <div style="display:flex;justify-content:space-between;font-size:0.8rem;font-weight:700;margin-bottom:6px;color:var(--ink-soft);">
                <span>${esc(t("planProgressText", { done: doneCount, total: MODULES.length }))}</span>
                <span>${Math.round((doneCount / MODULES.length) * 100)}%</span>
              </div>
              <div class="mini-track">
                <div class="mini-fill" style="width:${Math.round((doneCount / MODULES.length) * 100)}%;background:var(--emerald);"></div>
              </div>
              <div class="sidebar-checkin-box ${calStats.checkedToday ? "done" : ""}">
                <div style="font-weight:800;margin-bottom:6px;">
                  ${esc(calStats.checkedToday ? t("calSidebarDone") : t("calSidebarPending"))}
                </div>
                <button type="button" class="btn btn-secondary btn-sm" id="btn-sidebar-calendar" style="width:100%;">
                  📅 ${esc(t("calOpenCalendarBtn"))}
                </button>
              </div>
              <div class="sidebar-actions">
                <button type="button" class="btn btn-secondary btn-sm" id="btn-plan-switch-goal">${esc(t("planSwitchGoal"))}</button>
                <button type="button" class="btn btn-ghost btn-sm" id="btn-plan-retake">${esc(t("planRetakeTest"))}</button>
              </div>
            </div>
          </aside>

          <!-- Active Module Stage -->
          <div class="module-card" id="module-stage"></div>
        </div>
      </section>
    `;

    // Bind Timer Controls
    root.querySelector("#btn-timer-toggle").addEventListener("click", () => {
      if (LusoFlow.isTimerRunning()) LusoFlow.pauseSessionTimer();
      else LusoFlow.startSessionTimer();
      const btn = root.querySelector("#btn-timer-toggle");
      if (btn) btn.textContent = LusoFlow.isTimerRunning() ? t("timerPause") : t("timerStart");
    });

    root.querySelector("#btn-timer-reset").addEventListener("click", () => {
      LusoFlow.resetSessionTimer();
      const clock = root.querySelector("#session-timer-clock");
      if (clock) clock.textContent = formatTimer(0);
    });

    // Sidebar Navigation
    root.querySelectorAll("[data-select-mod]").forEach((btn) => {
      btn.addEventListener("click", () => {
        LusoFlow.Speech.stop();
        ui.isReadingAloud = false;
        ui.activeModule = btn.getAttribute("data-select-mod");
        LusoFlow.Views.renderStudyPlan(root);
      });
    });

    root.querySelector("#btn-sidebar-calendar").addEventListener("click", () => {
      LusoFlow.Speech.stop();
      LusoFlow.navigate("calendar");
    });

    root.querySelector("#btn-plan-switch-goal").addEventListener("click", () => {
      LusoFlow.Speech.stop();
      LusoFlow.navigate("goal");
    });

    root.querySelector("#btn-plan-retake").addEventListener("click", () => {
      LusoFlow.Speech.stop();
      LusoFlow.navigate("placement-intro");
    });

    // Render Active Module
    const stage = root.querySelector("#module-stage");
    if (ui.activeModule === "vocab") renderVocabModule(stage, plan, root);
    else if (ui.activeModule === "grammar") renderGrammarModule(stage, plan, root);
    else if (ui.activeModule === "reading") renderReadingModule(stage, plan, root);
    else renderWrapupModule(stage, plan, root);
  };

  function renderModuleHeader(modKey) {
    const t = LusoFlow.t;
    const esc = LusoFlow.escapeHtml;
    const modNames = t("moduleNames");
    const modDurations = t("moduleDurations");
    const modDescs = t("moduleDescs");
    const idx = MODULES.indexOf(modKey) + 1;
    const isDone = Boolean((LusoFlow.state.completedModules || {})[modKey]);

    return `
      <div class="module-header">
        <div>
          <span class="skill-chip">${idx} / 4${isDone ? " · " + esc(t("completedBadge")) : ""}</span>
          <h2>${esc(modNames[modKey])}</h2>
          <p>${esc(modDescs[modKey])}</p>
        </div>
        <span class="time-badge">⏱ ${esc(modDurations[modKey])}</span>
      </div>
    `;
  }

  function bindModuleFooter(stage, modKey, root) {
    const prevBtn = stage.querySelector("#mod-prev-btn");
    const completeBtn = stage.querySelector("#mod-complete-next-btn");
    const idx = MODULES.indexOf(modKey);

    if (prevBtn && idx > 0) {
      prevBtn.addEventListener("click", () => {
        LusoFlow.Speech.stop();
        ui.activeModule = MODULES[idx - 1];
        LusoFlow.Views.renderStudyPlan(root);
      });
    }

    if (completeBtn) {
      completeBtn.addEventListener("click", () => {
        LusoFlow.Speech.stop();
        LusoFlow.state.completedModules = LusoFlow.state.completedModules || {};
        LusoFlow.state.completedModules[modKey] = true;
        const allDone = MODULES.every((m) => LusoFlow.state.completedModules[m]);
        if (allDone && LusoFlow.recordTodayCheckIn) {
          LusoFlow.recordTodayCheckIn();
        } else {
          LusoFlow.saveState();
        }
        if (idx < MODULES.length - 1) {
          ui.activeModule = MODULES[idx + 1];
        }
        LusoFlow.Views.renderStudyPlan(root);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  // -------------------------------------------------------
  // Module 1: Core Vocabulary (5 min)
  // -------------------------------------------------------
  function renderVocabModule(stage, plan, root) {
    const t = LusoFlow.t;
    const loc = LusoFlow.loc;
    const esc = LusoFlow.escapeHtml;
    const vocab = plan.vocab;
    const learned = LusoFlow.state.learnedWords || {};
    const learnedCount = vocab.filter((v) => learned[v.pt]).length;

    if (ui.cardIdx >= vocab.length) ui.cardIdx = 0;
    const word = vocab[ui.cardIdx];
    const isMastered = Boolean(learned[word.pt]);

    let bodyHtml = "";

    if (ui.vocabTab === "cards") {
      bodyHtml = `
        <div class="flashcard-wrap">
          <div class="flashcard ${ui.cardFlipped ? "flipped" : ""}" id="vocab-flashcard" role="button" tabindex="0">
            <div class="flashcard-top">
              <span class="mini-tag">${esc(loc(word.pos))}</span>
              <div style="display:flex;gap:8px;align-items:center;">
                <span style="font-size:0.82rem;font-weight:700;color:var(--ink-muted);">${ui.cardIdx + 1} / ${vocab.length}</span>
                <button type="button" class="audio-btn" id="fc-audio-norm">${esc(t("listenBtn"))}</button>
                <button type="button" class="audio-btn slow" id="fc-audio-slow">${esc(t("listenSlowBtn"))}</button>
              </div>
            </div>

            <div class="flashcard-main">
              <div class="pt-word-big">${esc(word.pt)}</div>
              <div class="pt-phonetic">${esc(word.phonetic)}</div>

              ${
                ui.cardFlipped
                  ? `
                <div class="flashcard-back-reveal">
                  <div class="word-meaning-big">${esc(loc(word.meaning))}</div>
                  <div class="word-example-box">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
                      <div class="word-example-pt">${esc(word.exPt)}</div>
                      <button type="button" class="audio-btn" id="fc-audio-ex" style="padding:4px 10px;font-size:0.76rem;">🔊</button>
                    </div>
                    <div class="word-example-tr">${esc(loc(word.exTr))}</div>
                  </div>
                </div>
              `
                  : `<div style="margin-top:22px;font-size:0.86rem;color:var(--ink-muted);">${esc(t("tapToFlip"))}</div>`
              }
            </div>

            <div style="text-align:center;font-size:0.78rem;color:var(--ink-muted);">
              ${ui.cardFlipped ? esc(t("tapToHide")) : ""}
            </div>
          </div>
        </div>

        <div class="flashcard-controls">
          <button type="button" class="btn btn-secondary btn-sm" id="fc-prev" ${ui.cardIdx === 0 ? "disabled" : ""}>← ${esc(t("prevCard"))}</button>
          <button type="button" class="btn ${isMastered ? "btn-emerald" : "btn-secondary"} btn-sm" id="fc-toggle-mastered">
            ${esc(isMastered ? "✓ " + t("learnedState") : t("markLearned"))}
          </button>
          <button type="button" class="btn btn-primary btn-sm" id="fc-next" ${ui.cardIdx === vocab.length - 1 ? "disabled" : ""}>${esc(t("nextCard"))} →</button>
        </div>

        <div style="margin-top:22px;font-size:0.84rem;color:var(--ink-muted);font-weight:600;">
          ${esc(t("vocabDeckHint", { n: learnedCount, total: vocab.length }))}
        </div>
        <div class="vocab-grid-list">
          ${vocab
            .map((v, i) => {
              const m = Boolean(learned[v.pt]);
              return `
              <button type="button" class="vocab-mini-card ${i === ui.cardIdx ? "current" : ""} ${m ? "mastered" : ""}" data-jump-card="${i}">
                <div style="text-align:left;">
                  <div style="font-weight:800;color:var(--cobalt);font-size:0.94rem;">${esc(v.pt)}</div>
                  <div style="font-size:0.78rem;color:var(--ink-soft);">${esc(loc(v.meaning).split("（")[0].split("(")[0].trim())}</div>
                </div>
                <span style="font-size:0.85rem;">${m ? "✅" : "○"}</span>
              </button>
            `;
            })
            .join("")}
        </div>
      `;
    } else {
      // Quick 3-question recall quiz
      const qList = ensureVocabQuiz(vocab);
      const answeredCount = Object.keys(ui.quizAnswers).length;
      const rightCount = qList.filter((q, idx) => ui.quizAnswers[idx] === q.correctPt).length;

      bodyHtml = `
        <p style="margin-top:0;color:var(--ink-soft);font-size:0.94rem;">${esc(t("vocabQuizPrompt"))}</p>
        ${qList
          .map((q, idx) => {
            const chosen = ui.quizAnswers[idx];
            const isDone = chosen !== undefined;
            return `
            <div class="drill-item">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                <strong style="font-family:var(--font-serif);font-size:1.22rem;color:var(--cobalt);">${idx + 1}. ${esc(q.pt)}</strong>
                <button type="button" class="audio-btn" data-vq-audio="${esc(q.pt)}">${esc(t("listenBtn"))}</button>
              </div>
              <div class="drill-options" style="flex-direction:column;align-items:stretch;">
                ${q.choices
                  .map((c) => {
                    let cls = "drill-opt-btn";
                    if (isDone) {
                      if (c.pt === q.correctPt) cls += " correct";
                      else if (c.pt === chosen) cls += " wrong";
                    }
                    return `
                    <button type="button" class="${cls}" style="text-align:left;" data-vq-idx="${idx}" data-vq-val="${esc(c.pt)}" ${isDone ? "disabled" : ""}>
                      ${esc(loc(c.meaning))}
                    </button>
                  `;
                  })
                  .join("")}
              </div>
            </div>
          `;
          })
          .join("")}
        ${
          answeredCount === qList.length
            ? `
          <div class="feedback-box ok" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
            <strong>${esc(t("vocabQuizDone", { n: rightCount, total: qList.length }))}</strong>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-retry-vquiz">${esc(t("retryQuiz"))}</button>
          </div>
        `
            : ""
        }
      `;
    }

    stage.innerHTML = `
      ${renderModuleHeader("vocab")}
      <div class="vocab-tabs">
        <button type="button" class="subtab-btn ${ui.vocabTab === "cards" ? "active" : ""}" data-vtab="cards">${esc(t("vocabTabCards"))}</button>
        <button type="button" class="subtab-btn ${ui.vocabTab === "quiz" ? "active" : ""}" data-vtab="quiz">${esc(t("vocabTabQuiz"))}</button>
      </div>
      ${bodyHtml}
      <div class="module-footer-nav">
        <span></span>
        <button type="button" class="btn btn-primary" id="mod-complete-next-btn">${esc(t("markCompleteNext"))}</button>
      </div>
    `;

    stage.querySelectorAll("[data-vtab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.vocabTab = btn.getAttribute("data-vtab");
        renderVocabModule(stage, plan, root);
      });
    });

    if (ui.vocabTab === "cards") {
      const cardEl = stage.querySelector("#vocab-flashcard");
      cardEl.addEventListener("click", (e) => {
        if (e.target.closest("button")) return;
        ui.cardFlipped = !ui.cardFlipped;
        renderVocabModule(stage, plan, root);
      });

      stage.querySelector("#fc-audio-norm").addEventListener("click", (e) => {
        e.stopPropagation();
        LusoFlow.speakPortuguese(word.pt.split("/")[0].trim(), false);
      });
      stage.querySelector("#fc-audio-slow").addEventListener("click", (e) => {
        e.stopPropagation();
        LusoFlow.speakPortuguese(word.pt.split("/")[0].trim(), true);
      });
      const exBtn = stage.querySelector("#fc-audio-ex");
      if (exBtn) {
        exBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          LusoFlow.speakPortuguese(word.exPt, false);
        });
      }

      stage.querySelector("#fc-prev").addEventListener("click", () => {
        if (ui.cardIdx > 0) {
          ui.cardIdx -= 1;
          ui.cardFlipped = false;
          renderVocabModule(stage, plan, root);
        }
      });
      stage.querySelector("#fc-next").addEventListener("click", () => {
        if (ui.cardIdx < vocab.length - 1) {
          ui.cardIdx += 1;
          ui.cardFlipped = false;
          renderVocabModule(stage, plan, root);
        }
      });
      stage.querySelector("#fc-toggle-mastered").addEventListener("click", () => {
        LusoFlow.state.learnedWords = LusoFlow.state.learnedWords || {};
        LusoFlow.state.learnedWords[word.pt] = !LusoFlow.state.learnedWords[word.pt];
        LusoFlow.saveState();
        renderVocabModule(stage, plan, root);
      });
      stage.querySelectorAll("[data-jump-card]").forEach((btn) => {
        btn.addEventListener("click", () => {
          ui.cardIdx = Number(btn.getAttribute("data-jump-card"));
          ui.cardFlipped = false;
          renderVocabModule(stage, plan, root);
        });
      });
    } else {
      stage.querySelectorAll("[data-vq-audio]").forEach((btn) => {
        btn.addEventListener("click", () => {
          LusoFlow.speakPortuguese(btn.getAttribute("data-vq-audio").split("/")[0].trim(), false);
        });
      });
      stage.querySelectorAll("[data-vq-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-vq-idx"));
          const val = btn.getAttribute("data-vq-val");
          ui.quizAnswers[idx] = val;
          renderVocabModule(stage, plan, root);
        });
      });
      const retry = stage.querySelector("#btn-retry-vquiz");
      if (retry) {
        retry.addEventListener("click", () => {
          ui.quizQuestions = null;
          ui.quizAnswers = {};
          renderVocabModule(stage, plan, root);
        });
      }
    }

    bindModuleFooter(stage, "vocab", root);
  }

  // -------------------------------------------------------
  // Module 2: Grammar Micro-Lesson (5 min)
  // -------------------------------------------------------
  function renderGrammarModule(stage, plan, root) {
    const t = LusoFlow.t;
    const loc = LusoFlow.loc;
    const esc = LusoFlow.escapeHtml;
    const g = plan.grammar;
    const goalTip = g.goalTip[plan.goal.id] || g.goalTip.travel;

    const headers = loc(g.tableHeaders) || [];
    const rowsHtml = g.tableRows
      .map(
        (row) => `
      <tr>
        ${row
          .map((cell, cIdx) => {
            const txt = typeof cell === "string" ? cell : loc(cell);
            return `<td class="${cIdx === 0 ? "pt-highlight" : ""}">${esc(txt)}</td>`;
          })
          .join("")}
      </tr>
    `
      )
      .join("");

    const examplesHtml = g.examples
      .map(
        (ex, idx) => `
      <div class="example-row">
        <div>
          <div style="font-family:var(--font-serif);font-size:1.06rem;font-weight:700;color:var(--cobalt-dark);">${esc(ex.pt)}</div>
          <div style="font-size:0.88rem;color:var(--ink-soft);margin-top:2px;">${esc(loc(ex.tr))}</div>
        </div>
        <button type="button" class="audio-btn" data-gex-idx="${idx}">${esc(t("listenBtn"))}</button>
      </div>
    `
      )
      .join("");

    const drillsHtml = g.drills
      .map((d, dIdx) => {
        const key = `${plan.level}_${dIdx}`;
        const chosen = ui.grammarAnswers[key];
        const isDone = chosen !== undefined;
        const isOk = chosen === d.correct;

        return `
        <div class="drill-item">
          <div style="font-family:var(--font-serif);font-size:1.1rem;font-weight:700;">
            ${dIdx + 1}. ${esc(d.sentence)}
          </div>
          <div class="drill-options">
            ${d.options
              .map((opt, oIdx) => {
                let cls = "drill-opt-btn";
                if (isDone) {
                  if (oIdx === d.correct) cls += " correct";
                  else if (oIdx === chosen) cls += " wrong";
                }
                return `
                <button type="button" class="${cls}" data-gd-idx="${dIdx}" data-gd-opt="${oIdx}" ${isDone ? "disabled" : ""}>
                  ${esc(opt)}
                </button>
              `;
              })
              .join("")}
          </div>
          ${
            isDone
              ? `<div class="feedback-box ${isOk ? "ok" : "err"}" style="margin-top:12px;margin-bottom:0;">
                   <strong>${esc(isOk ? t("correctLabel") : t("wrongLabel"))}</strong> ${esc(loc(d.explain))}
                 </div>`
              : ""
          }
        </div>
      `;
      })
      .join("");

    stage.innerHTML = `
      ${renderModuleHeader("grammar")}
      <h3 style="margin:0 0 10px;font-size:1.18rem;color:var(--cobalt);">${esc(loc(g.title))}</h3>
      <div class="grammar-goal-tip">
        <span>✨</span>
        <div><strong>${esc(t("grammarGoalTipPrefix"))}</strong>${esc(loc(goalTip))}</div>
      </div>
      <p class="grammar-summary">${esc(loc(g.summary))}</p>

      <table class="grammar-table">
        <thead>
          <tr>${headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>

      <h4 style="margin:0 0 10px;font-size:0.95rem;color:var(--ink-soft);">${esc(t("grammarExamplesTitle"))}</h4>
      <div class="grammar-examples">${examplesHtml}</div>

      <div class="drill-block">
        <h4 style="margin:0 0 4px;font-size:1.05rem;">${esc(t("grammarDrillTitle"))}</h4>
        <p style="margin:0 0 14px;font-size:0.88rem;color:var(--ink-soft);">${esc(t("grammarDrillHint"))}</p>
        ${drillsHtml}
      </div>

      <div class="module-footer-nav">
        <button type="button" class="btn btn-ghost" id="mod-prev-btn">${esc(t("prevModule"))}</button>
        <button type="button" class="btn btn-primary" id="mod-complete-next-btn">${esc(t("markCompleteNext"))}</button>
      </div>
    `;

    stage.querySelectorAll("[data-gex-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-gex-idx"));
        LusoFlow.speakPortuguese(g.examples[idx].pt, false);
      });
    });

    stage.querySelectorAll("[data-gd-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dIdx = Number(btn.getAttribute("data-gd-idx"));
        const oIdx = Number(btn.getAttribute("data-gd-opt"));
        ui.grammarAnswers[`${plan.level}_${dIdx}`] = oIdx;
        renderGrammarModule(stage, plan, root);
      });
    });

    bindModuleFooter(stage, "grammar", root);
  }

  // -------------------------------------------------------
  // Module 3: Guided Interactive Reading (5 min)
  // -------------------------------------------------------
  function renderReadingModule(stage, plan, root) {
    const t = LusoFlow.t;
    const loc = LusoFlow.loc;
    const esc = LusoFlow.escapeHtml;
    const r = plan.reading;

    const sentencesHtml = r.sentences
      .map(
        (s) => `
      <div class="reading-sentence-block">
        <div class="reading-pt-line">${highlightGlossary(s.pt, r.glossary)}</div>
        ${ui.showTranslation ? `<div class="reading-tr-line">${esc(loc(s.tr))}</div>` : ""}
      </div>
    `
      )
      .join("");

    const glossItem = ui.selectedGlossKey ? r.glossary[ui.selectedGlossKey] : null;
    const glossInspectorHtml = glossItem
      ? `
      <div class="gloss-inspector">
        <div>
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:3px;">
            <span class="gloss-word-title">${esc(ui.selectedGlossKey)}</span>
            <span class="mini-tag" style="background:#fff;">${esc(glossItem.pos)}</span>
          </div>
          <div class="gloss-word-meaning">${esc(loc(glossItem.tr))}</div>
        </div>
        <button type="button" class="audio-btn" id="btn-speak-gloss">${esc(t("listenBtn"))}</button>
      </div>
    `
      : `
      <div class="gloss-inspector" style="background:var(--surface-warm);border-color:var(--border);color:var(--ink-muted);font-size:0.88rem;">
        ${esc(t("glossEmptyHint"))}
      </div>
    `;

    const compHtml = r.questions
      .map((q, qIdx) => {
        const key = `${r.titlePt}_${qIdx}`;
        const chosen = ui.readingAnswers[key];
        const isDone = chosen !== undefined;
        return `
        <div class="drill-item">
          <div style="font-weight:700;font-size:0.98rem;">${qIdx + 1}. ${esc(loc(q.q))}</div>
          <div class="drill-options" style="flex-direction:column;align-items:stretch;">
            ${q.options
              .map((opt, oIdx) => {
                const label = typeof opt === "string" ? opt : loc(opt);
                let cls = "drill-opt-btn";
                if (isDone) {
                  if (oIdx === q.correct) cls += " correct";
                  else if (oIdx === chosen) cls += " wrong";
                }
                return `
                <button type="button" class="${cls}" style="text-align:left;" data-rq-idx="${qIdx}" data-rq-opt="${oIdx}" ${isDone ? "disabled" : ""}>
                  ${esc(label)}
                </button>
              `;
              })
              .join("")}
          </div>
        </div>
      `;
      })
      .join("");

    stage.innerHTML = `
      ${renderModuleHeader("reading")}

      <div class="reading-toolbar">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="audio-btn ${ui.isReadingAloud ? "speaking" : ""}" id="btn-read-full">
            ${esc(ui.isReadingAloud ? t("stopAudioBtn") : t("readAloudBtn"))}
          </button>
          <button type="button" class="audio-btn slow" id="btn-read-slow">${esc(t("readSlowBtn"))}</button>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-toggle-tr">
          ${esc(ui.showTranslation ? t("hideTranslation") : t("showTranslation"))}
        </button>
      </div>

      <div class="reading-hint">${esc(t("readingClickHint"))}</div>

      <div class="reading-paper">
        <h3 class="reading-title-pt">${esc(r.titlePt)}</h3>
        ${ui.showTranslation ? `<div style="font-size:0.9rem;color:var(--ink-muted);margin:-10px 0 16px;">${esc(loc(r.titleTr))}</div>` : ""}
        ${sentencesHtml}
      </div>

      ${glossInspectorHtml}

      <div class="drill-block">
        <h4 style="margin:0 0 12px;font-size:1.05rem;">${esc(t("readingCompTitle"))}</h4>
        ${compHtml}
      </div>

      <div class="module-footer-nav">
        <button type="button" class="btn btn-ghost" id="mod-prev-btn">${esc(t("prevModule"))}</button>
        <button type="button" class="btn btn-primary" id="mod-complete-next-btn">${esc(t("markCompleteNext"))}</button>
      </div>
    `;

    const fullText = r.sentences.map((s) => s.pt).join(" ");

    stage.querySelector("#btn-read-full").addEventListener("click", () => {
      if (ui.isReadingAloud) {
        LusoFlow.Speech.stop();
        ui.isReadingAloud = false;
        renderReadingModule(stage, plan, root);
        return;
      }
      ui.isReadingAloud = true;
      renderReadingModule(stage, plan, root);
      LusoFlow.speakPortuguese(fullText, false, () => {
        ui.isReadingAloud = false;
        if (ui.activeModule === "reading") renderReadingModule(stage, plan, root);
      });
    });

    stage.querySelector("#btn-read-slow").addEventListener("click", () => {
      ui.isReadingAloud = true;
      renderReadingModule(stage, plan, root);
      LusoFlow.speakPortuguese(fullText, true, () => {
        ui.isReadingAloud = false;
        if (ui.activeModule === "reading") renderReadingModule(stage, plan, root);
      });
    });

    stage.querySelector("#btn-toggle-tr").addEventListener("click", () => {
      ui.showTranslation = !ui.showTranslation;
      renderReadingModule(stage, plan, root);
    });

    stage.querySelectorAll("[data-gloss-key]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.selectedGlossKey = btn.getAttribute("data-gloss-key");
        renderReadingModule(stage, plan, root);
        LusoFlow.speakPortuguese(ui.selectedGlossKey, false);
      });
    });

    const speakGloss = stage.querySelector("#btn-speak-gloss");
    if (speakGloss) {
      speakGloss.addEventListener("click", () => {
        LusoFlow.speakPortuguese(ui.selectedGlossKey, false);
      });
    }

    stage.querySelectorAll("[data-rq-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qIdx = Number(btn.getAttribute("data-rq-idx"));
        const oIdx = Number(btn.getAttribute("data-rq-opt"));
        ui.readingAnswers[`${r.titlePt}_${qIdx}`] = oIdx;
        renderReadingModule(stage, plan, root);
      });
    });

    bindModuleFooter(stage, "reading", root);
  }

  // -------------------------------------------------------
  // Module 4: Sentence Builder & Session Wrap-Up (3 min)
  // -------------------------------------------------------
  function renderWrapupModule(stage, plan, root) {
    const t = LusoFlow.t;
    const loc = LusoFlow.loc;
    const esc = LusoFlow.escapeHtml;
    ensureBuilders(plan);

    const buildersHtml = plan.builders
      .map((b, bIdx) => {
        const pool = ui.builderPools[bIdx];
        const placedIds = ui.builderPlaced[bIdx];
        const status = ui.builderChecked[bIdx]; // null | true | false

        const placedTiles = placedIds
          .map((id) => {
            const item = pool.find((p) => p.id === id);
            return `<button type="button" class="word-tile placed" data-remove-tile="${bIdx}:${id}">${esc(item.word)}</button>`;
          })
          .join("");

        const bankTiles = pool
          .map((item) => {
            const isUsed = placedIds.includes(item.id);
            return `<button type="button" class="word-tile" data-add-tile="${bIdx}:${item.id}" ${isUsed ? "disabled" : ""}>${esc(item.word)}</button>`;
          })
          .join("");

        let trayClass = "answer-tray";
        if (status === true) trayClass += " correct";
        else if (status === false) trayClass += " wrong";

        return `
        <div class="builder-box">
          <div style="font-size:0.84rem;color:var(--ink-muted);font-weight:700;margin-bottom:4px;">
            ${esc(t("builderTitle"))} ${bIdx + 1} / ${plan.builders.length}
          </div>
          <div style="font-size:1.05rem;font-weight:800;color:var(--ink);">
            “${esc(loc(b.prompt))}”
          </div>

          <div class="${trayClass}">
            ${placedTiles || `<span style="color:var(--ink-muted);font-size:0.86rem;">${esc(t("builderInstruction"))}</span>`}
          </div>

          <div class="word-bank">${bankTiles}</div>

          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary btn-sm" data-check-builder="${bIdx}" ${placedIds.length === 0 ? "disabled" : ""}>
              ${esc(t("checkSentence"))}
            </button>
            <button type="button" class="btn btn-ghost btn-sm" data-clear-builder="${bIdx}">
              ${esc(t("clearSentence"))}
            </button>
            ${
              status !== null
                ? `<button type="button" class="audio-btn" data-speak-builder="${bIdx}">${esc(t("listenBtn"))}</button>`
                : ""
            }
          </div>

          ${
            status === true
              ? `<div class="feedback-box ok" style="margin-top:12px;margin-bottom:0;"><strong>✓ ${esc(t("sentenceCorrect"))}</strong> ${esc(b.tokens.join(" "))}</div>`
              : status === false
              ? `<div class="feedback-box err" style="margin-top:12px;margin-bottom:0;"><strong>${esc(t("sentenceWrong"))}</strong> ${esc(b.tokens.join(" "))}</div>`
              : ""
          }
        </div>
      `;
      })
      .join("");

    const completedCount = MODULES.filter((m) => (LusoFlow.state.completedModules || {})[m]).length;
    const learnedCount = plan.vocab.filter((v) => (LusoFlow.state.learnedWords || {})[v.pt]).length;

    const celebrationHtml = ui.sessionFinished
      ? `
      <div class="completion-card">
        <div style="font-size:2.4rem;margin-bottom:8px;">🎉</div>
        <h2 style="font-family:var(--font-serif);margin:0 0 8px;color:var(--emerald);">${esc(t("congratsTitle"))}</h2>
        <p style="margin:0;color:var(--ink-soft);max-width:520px;margin-inline:auto;">${esc(t("congratsSubtitle"))}</p>
        <div class="completion-stats">
          <div class="stat-pill-card">
            <span class="stat-num">${formatTimer(LusoFlow.getTimerSeconds())}</span>
            <span class="stat-lbl">${esc(t("statTime"))}</span>
          </div>
          <div class="stat-pill-card">
            <span class="stat-num">${Math.max(learnedCount, plan.vocab.length)}</span>
            <span class="stat-lbl">${esc(t("statWords"))}</span>
          </div>
          <div class="stat-pill-card">
            <span class="stat-num">${completedCount} / 4</span>
            <span class="stat-lbl">${esc(t("statModules"))}</span>
          </div>
        </div>
        <div class="action-bar-center">
          <button type="button" class="btn btn-emerald" id="btn-open-cal-done">📅 ${esc(t("calOpenCalendarBtn"))}</button>
          <button type="button" class="btn btn-secondary" id="btn-review-lesson">${esc(t("practiceAgain"))}</button>
          <button type="button" class="btn btn-primary" id="btn-try-new-goal">${esc(t("newGoalBtn"))}</button>
        </div>
      </div>
    `
      : "";

    stage.innerHTML = `
      ${renderModuleHeader("wrapup")}
      ${buildersHtml}
      ${celebrationHtml}
      <div class="module-footer-nav">
        <button type="button" class="btn btn-ghost" id="mod-prev-btn">${esc(t("prevModule"))}</button>
        <button type="button" class="btn btn-emerald" id="btn-finish-session">${esc(t("finishSessionBtn"))}</button>
      </div>
    `;

    stage.querySelectorAll("[data-add-tile]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [bIdx, id] = btn.getAttribute("data-add-tile").split(":").map(Number);
        ui.builderPlaced[bIdx].push(id);
        ui.builderChecked[bIdx] = null;
        renderWrapupModule(stage, plan, root);
      });
    });

    stage.querySelectorAll("[data-remove-tile]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [bIdx, id] = btn.getAttribute("data-remove-tile").split(":").map(Number);
        ui.builderPlaced[bIdx] = ui.builderPlaced[bIdx].filter((x) => x !== id);
        ui.builderChecked[bIdx] = null;
        renderWrapupModule(stage, plan, root);
      });
    });

    stage.querySelectorAll("[data-clear-builder]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const bIdx = Number(btn.getAttribute("data-clear-builder"));
        ui.builderPlaced[bIdx] = [];
        ui.builderChecked[bIdx] = null;
        renderWrapupModule(stage, plan, root);
      });
    });

    stage.querySelectorAll("[data-check-builder]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const bIdx = Number(btn.getAttribute("data-check-builder"));
        const target = plan.builders[bIdx].tokens.join(" ");
        const built = ui.builderPlaced[bIdx]
          .map((id) => ui.builderPools[bIdx].find((p) => p.id === id).word)
          .join(" ");
        ui.builderChecked[bIdx] = built === target;
        renderWrapupModule(stage, plan, root);
        LusoFlow.speakPortuguese(target, false);
      });
    });

    stage.querySelectorAll("[data-speak-builder]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const bIdx = Number(btn.getAttribute("data-speak-builder"));
        LusoFlow.speakPortuguese(plan.builders[bIdx].tokens.join(" "), false);
      });
    });

    stage.querySelector("#btn-finish-session").addEventListener("click", () => {
      LusoFlow.pauseSessionTimer();
      LusoFlow.state.completedModules = LusoFlow.state.completedModules || {};
      MODULES.forEach((m) => {
        LusoFlow.state.completedModules[m] = true;
      });
      if (LusoFlow.recordTodayCheckIn) {
        LusoFlow.recordTodayCheckIn();
      } else {
        LusoFlow.saveState();
      }
      ui.sessionFinished = true;
      LusoFlow.render(); // Refresh study plan & header streak badge
    });

    const openCalDone = stage.querySelector("#btn-open-cal-done");
    if (openCalDone) {
      openCalDone.addEventListener("click", () => {
        LusoFlow.navigate("calendar");
      });
    }

    const reviewBtn = stage.querySelector("#btn-review-lesson");
    if (reviewBtn) {
      reviewBtn.addEventListener("click", () => {
        ui.activeModule = "vocab";
        ui.sessionFinished = false;
        LusoFlow.Views.renderStudyPlan(root);
      });
    }

    const newGoalBtn = stage.querySelector("#btn-try-new-goal");
    if (newGoalBtn) {
      newGoalBtn.addEventListener("click", () => {
        ui.sessionFinished = false;
        LusoFlow.navigate("goal");
      });
    }

    bindModuleFooter(stage, "wrapup", root);
  }
})(window);
