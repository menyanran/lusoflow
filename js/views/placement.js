/* =========================================================
   Views: Step 3 (Placement Intro, 8-Question Test, Result)
   ========================================================= */
(function (global) {
  const LusoFlow = (global.LusoFlow = global.LusoFlow || {});
  LusoFlow.Views = LusoFlow.Views || {};

  // Ephemeral test session state
  let testSession = {
    index: 0,
    answers: [], // { qid, skill, weight, selected, skipped, isCorrect }
    answeredCurrent: false,
  };

  function resetTestSession() {
    testSession = {
      index: 0,
      answers: [],
      answeredCurrent: false,
    };
  }

  function evaluatePlacement(answers) {
    let weightedEarned = 0;
    let weightedTotal = 0;
    let correctCount = 0;

    const skills = {
      vocab: { earned: 0, total: 0 },
      grammar: { earned: 0, total: 0 },
      reading: { earned: 0, total: 0 },
    };

    LusoFlow.PLACEMENT_QUESTIONS.forEach((q, idx) => {
      weightedTotal += q.weight;
      if (skills[q.skill]) skills[q.skill].total += q.weight;
      const ans = answers[idx];
      if (ans && ans.isCorrect) {
        weightedEarned += q.weight;
        correctCount += 1;
        if (skills[q.skill]) skills[q.skill].earned += q.weight;
      }
    });

    const ratio = weightedTotal ? weightedEarned / weightedTotal : 0;
    let level = "A0";
    if (ratio >= 0.78) level = "B1";
    else if (ratio >= 0.5) level = "A2";
    else if (ratio >= 0.22) level = "A1";
    else level = "A0";

    const skillPct = {
      vocab: skills.vocab.total ? Math.round((skills.vocab.earned / skills.vocab.total) * 100) : 0,
      grammar: skills.grammar.total ? Math.round((skills.grammar.earned / skills.grammar.total) * 100) : 0,
      reading: skills.reading.total ? Math.round((skills.reading.earned / skills.reading.total) * 100) : 0,
    };

    return {
      level,
      correctCount,
      totalCount: LusoFlow.PLACEMENT_QUESTIONS.length,
      skippedAll: false,
      skillPct,
    };
  }

  // Step 3a: Placement Intro
  LusoFlow.Views.renderPlacementIntro = function (root) {
    const t = LusoFlow.t;
    const esc = LusoFlow.escapeHtml;

    root.innerHTML = `
      <section class="view-enter test-container">
        <div class="card test-intro-card">
          <div class="hero-badge">${esc(t("testBadge"))}</div>
          <h1 style="font-family:var(--font-serif);font-size:2rem;margin:0 0 12px;">${esc(t("testIntroTitle"))}</h1>
          <p style="color:var(--ink-soft);max-width:560px;margin:0 auto;">${esc(t("testIntroSubtitle"))}</p>

          <div class="test-features">
            <div class="test-feature-box">
              <strong>⏱ ${esc(t("testFeat1Title"))}</strong>
              <span>${esc(t("testFeat1Desc"))}</span>
            </div>
            <div class="test-feature-box">
              <strong>🧭 ${esc(t("testFeat2Title"))}</strong>
              <span>${esc(t("testFeat2Desc"))}</span>
            </div>
            <div class="test-feature-box">
              <strong>🌱 ${esc(t("testFeat3Title"))}</strong>
              <span>${esc(t("testFeat3Desc"))}</span>
            </div>
          </div>

          <div class="action-bar-center">
            <button type="button" class="btn btn-primary" id="btn-start-test">${esc(t("startTestBtn"))}</button>
            <button type="button" class="btn btn-secondary" id="btn-skip-zero">${esc(t("skipAsZeroBtn"))}</button>
          </div>
        </div>
      </section>
    `;

    root.querySelector("#btn-start-test").addEventListener("click", () => {
      resetTestSession();
      LusoFlow.navigate("placement-test");
    });

    root.querySelector("#btn-skip-zero").addEventListener("click", () => {
      LusoFlow.state.level = "A0";
      LusoFlow.state.placementResult = {
        level: "A0",
        correctCount: 0,
        totalCount: LusoFlow.PLACEMENT_QUESTIONS.length,
        skippedAll: true,
        skillPct: { vocab: 0, grammar: 0, reading: 0 },
      };
      LusoFlow.resetModuleProgress();
      LusoFlow.saveState();
      LusoFlow.navigate("placement-result");
    });
  };

  // Step 3b: Interactive Placement Questions
  LusoFlow.Views.renderPlacementTest = function (root) {
    const t = LusoFlow.t;
    const loc = LusoFlow.loc;
    const esc = LusoFlow.escapeHtml;

    const questions = LusoFlow.PLACEMENT_QUESTIONS;
    if (testSession.index >= questions.length) {
      testSession.index = 0;
    }
    const q = questions[testSession.index];
    const currentAns = testSession.answers[testSession.index];
    const isAnswered = Boolean(currentAns);
    const pct = Math.round(((testSession.index + (isAnswered ? 1 : 0)) / questions.length) * 100);
    const letters = ["A", "B", "C", "D"];
    const skillNames = t("skillNames");

    const optionsHtml = q.options
      .map((opt, idx) => {
        const label = typeof opt === "string" ? opt : loc(opt);
        let cls = "option-btn";
        if (isAnswered) {
          if (idx === q.correctIndex) cls += " correct";
          else if (!currentAns.skipped && idx === currentAns.selected) cls += " wrong";
        }
        return `
          <button type="button" class="${cls}" data-opt-idx="${idx}" ${isAnswered ? "disabled" : ""}>
            <span class="option-letter">${letters[idx]}</span>
            <span>${esc(label)}</span>
          </button>
        `;
      })
      .join("");

    let feedbackHtml = "";
    if (isAnswered) {
      const ok = currentAns.isCorrect;
      const prefix = currentAns.skipped
        ? t("skippedLabel")
        : ok
        ? t("correctLabel")
        : t("wrongLabel");
      feedbackHtml = `
        <div class="feedback-box ${ok ? "ok" : "err"}">
          <strong>${esc(prefix)}</strong> ${esc(loc(q.explanation))}
        </div>
      `;
    }

    const isLast = testSession.index === questions.length - 1;

    root.innerHTML = `
      <section class="view-enter test-container">
        <div class="progress-header">
          <span>${esc(t("questionOf", { n: testSession.index + 1, total: questions.length }))}</span>
          <span>${pct}%</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>

        <div class="card">
          <div class="question-meta">
            <span class="skill-chip">${esc(skillNames[q.skill] || q.skill)}</span>
            <span class="level-chip">CEFR ${esc(q.level)}</span>
          </div>

          <h2 class="question-prompt">${esc(loc(q.prompt))}</h2>

          <div class="pt-stimulus-box">
            <div class="pt-stimulus-text">${esc(q.stimulus)}</div>
            <div style="display:flex;gap:8px;flex-shrink:0;">
              <button type="button" class="audio-btn" id="btn-play-stim">${esc(t("listenBtn"))}</button>
              <button type="button" class="audio-btn slow" id="btn-play-stim-slow">${esc(t("listenSlowBtn"))}</button>
            </div>
          </div>

          <div class="options-list">
            ${optionsHtml}
          </div>

          ${feedbackHtml}

          <div class="test-footer-row">
            ${
              !isAnswered
                ? `<button type="button" class="btn btn-ghost btn-sm" id="btn-dont-know">${esc(t("dontKnowBtn"))}</button>`
                : `<span></span>`
            }
            ${
              isAnswered
                ? `<button type="button" class="btn btn-primary" id="btn-next-q">${esc(
                    isLast ? t("finishTestBtn") : t("nextQuestionBtn")
                  )}</button>`
                : ""
            }
          </div>
        </div>
      </section>
    `;

    // Speak stimulus (replacing blanks with pause)
    const speakText = q.stimulus.replace(/___/g, " ... ");
    root.querySelector("#btn-play-stim").addEventListener("click", () => {
      LusoFlow.speakPortuguese(speakText, false);
    });
    root.querySelector("#btn-play-stim-slow").addEventListener("click", () => {
      LusoFlow.speakPortuguese(speakText, true);
    });

    // Option selection
    root.querySelectorAll("[data-opt-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (isAnswered) return;
        const selected = Number(btn.getAttribute("data-opt-idx"));
        testSession.answers[testSession.index] = {
          qid: q.id,
          skill: q.skill,
          weight: q.weight,
          selected,
          skipped: false,
          isCorrect: selected === q.correctIndex,
        };
        LusoFlow.Views.renderPlacementTest(root);
      });
    });

    const dontKnowBtn = root.querySelector("#btn-dont-know");
    if (dontKnowBtn) {
      dontKnowBtn.addEventListener("click", () => {
        testSession.answers[testSession.index] = {
          qid: q.id,
          skill: q.skill,
          weight: q.weight,
          selected: -1,
          skipped: true,
          isCorrect: false,
        };
        LusoFlow.Views.renderPlacementTest(root);
      });
    }

    const nextBtn = root.querySelector("#btn-next-q");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        LusoFlow.Speech.stop();
        if (isLast) {
          const result = evaluatePlacement(testSession.answers);
          LusoFlow.state.level = result.level;
          LusoFlow.state.placementResult = result;
          LusoFlow.resetModuleProgress();
          LusoFlow.saveState();
          LusoFlow.navigate("placement-result");
        } else {
          testSession.index += 1;
          LusoFlow.Views.renderPlacementTest(root);
        }
      });
    }
  };

  // Step 3c: Diagnostic Result Screen
  LusoFlow.Views.renderPlacementResult = function (root) {
    const t = LusoFlow.t;
    const loc = LusoFlow.loc;
    const esc = LusoFlow.escapeHtml;

    const res = LusoFlow.state.placementResult || {
      level: LusoFlow.state.level || "A0",
      correctCount: 0,
      totalCount: LusoFlow.PLACEMENT_QUESTIONS.length,
      skippedAll: true,
      skillPct: { vocab: 0, grammar: 0, reading: 0 },
    };

    const level = res.level;
    const levelNames = t("levelNames");
    const levelSummaries = t("levelSummaries");
    const skillNames = t("skillNames");
    const goalObj = LusoFlow.GOALS.find((g) => g.id === LusoFlow.state.goal) || LusoFlow.GOALS[0];

    const scoreSubtitle = res.skippedAll
      ? t("resultZeroLine", { goal: loc(goalObj.title) })
      : t("resultScoreLine", {
          correct: res.correctCount,
          total: res.totalCount,
          goal: loc(goalObj.title),
        });

    const moduleNames = t("moduleNames");
    const moduleDurations = t("moduleDurations");

    root.innerHTML = `
      <section class="view-enter test-container">
        <div class="card">
          <div class="result-hero">
            <div class="level-medallion">
              <span class="cefr">${esc(level)}</span>
              <span class="cefr-sub">CEFR</span>
            </div>
            <div style="flex:1;min-width:240px;">
              <div class="hero-badge" style="margin-bottom:8px;">${esc(t("resultBadge"))}</div>
              <h1 style="font-family:var(--font-serif);font-size:1.68rem;margin:0 0 6px;">
                ${esc(t("resultTitle", { level, levelName: levelNames[level] || level }))}
              </h1>
              <p style="margin:0;color:var(--ink-soft);font-size:0.94rem;">${esc(scoreSubtitle)}</p>
            </div>
          </div>

          <p style="margin:0 0 22px;font-size:1rem;line-height:1.7;color:var(--ink);">
            ${esc(levelSummaries[level] || "")}
          </p>

          ${
            !res.skippedAll
              ? `
            <div class="skill-bars">
              ${["vocab", "grammar", "reading"]
                .map(
                  (sk) => `
                <div class="skill-bar-card">
                  <div class="skill-bar-top">
                    <span>${esc(skillNames[sk])}</span>
                    <span style="color:var(--cobalt)">${res.skillPct[sk]}%</span>
                  </div>
                  <div class="mini-track">
                    <div class="mini-fill" style="width:${Math.max(res.skillPct[sk], 6)}%"></div>
                  </div>
                </div>
              `
                )
                .join("")}
            </div>
          `
              : ""
          }

          <div style="background:var(--surface-warm);border:1px solid var(--border);border-radius:14px;padding:16px 18px;margin-bottom:26px;">
            <div style="font-weight:800;font-size:0.9rem;margin-bottom:10px;color:var(--cobalt);">
              📋 ${esc(t("planTitle"))} · ${esc(t("totalMinutes"))}
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;">
              ${["vocab", "grammar", "reading", "wrapup"]
                .map(
                  (m, i) => `
                <div style="background:#fff;border:1px solid var(--border);border-radius:10px;padding:10px 12px;">
                  <div style="font-size:0.74rem;font-weight:700;color:var(--terracotta);">${i + 1}. ${esc(moduleDurations[m])}</div>
                  <div style="font-size:0.88rem;font-weight:700;margin-top:2px;">${esc(moduleNames[m])}</div>
                </div>
              `
                )
                .join("")}
            </div>
          </div>

          <div class="action-bar-center">
            <button type="button" class="btn btn-primary" id="btn-go-plan">${esc(t("generatePlanBtn"))}</button>
            <button type="button" class="btn btn-secondary" id="btn-retake">${esc(t("retakeTestBtn"))}</button>
            <button type="button" class="btn btn-ghost" id="btn-change-goal">${esc(t("changeGoalBtn"))}</button>
          </div>
        </div>
      </section>
    `;

    root.querySelector("#btn-go-plan").addEventListener("click", () => {
      LusoFlow.startSessionTimer();
      LusoFlow.navigate("study-plan");
    });

    root.querySelector("#btn-retake").addEventListener("click", () => {
      resetTestSession();
      LusoFlow.navigate("placement-test");
    });

    root.querySelector("#btn-change-goal").addEventListener("click", () => {
      LusoFlow.navigate("goal");
    });
  };
})(window);
