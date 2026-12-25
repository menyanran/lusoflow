/* =========================================================
   View: Study Calendar & Daily Check-In Tracker
   ========================================================= */
(function (global) {
  const LusoFlow = (global.LusoFlow = global.LusoFlow || {});
  LusoFlow.Views = LusoFlow.Views || {};

  function toDateKey(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  LusoFlow.getTodayKey = function () {
    return toDateKey(new Date());
  };

  LusoFlow.getCheckInStats = function () {
    const checkIns = (LusoFlow.state && LusoFlow.state.checkIns) || {};
    const keys = Object.keys(checkIns).sort();
    const total = keys.length;

    const now = new Date();
    const todayKey = toDateKey(now);
    const monthPrefix = todayKey.slice(0, 7);
    const thisMonth = keys.filter((k) => k.startsWith(monthPrefix)).length;

    // Streak: count consecutive days ending today (or yesterday if today not yet done)
    let streak = 0;
    const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    if (!checkIns[toDateKey(cursor)]) {
      cursor.setDate(cursor.getDate() - 1);
    }
    while (checkIns[toDateKey(cursor)]) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }

    return {
      streak,
      total,
      thisMonth,
      checkedToday: Boolean(checkIns[todayKey]),
      todayKey,
    };
  };

  // Calendar view navigation state
  const nowInit = new Date();
  let calState = {
    year: nowInit.getFullYear(),
    month: nowInit.getMonth(), // 0-11
    selectedKey: toDateKey(nowInit),
  };

  function formatMonthLabel(year, month, lang) {
    try {
      const localeMap = {
        zh: "zh-CN",
        en: "en-US",
        es: "es-ES",
        ja: "ja-JP",
        fr: "fr-FR",
        ko: "ko-KR",
      };
      return new Intl.DateTimeFormat(localeMap[lang] || "en-US", {
        year: "numeric",
        month: "long",
      }).format(new Date(year, month, 1));
    } catch (e) {
      return `${year}-${String(month + 1).padStart(2, "0")}`;
    }
  }

  function formatDuration(sec) {
    const s = Number(sec || 0);
    if (s < 60) return `${Math.max(1, Math.round(s / 60))} min`;
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${m}m ${String(rem).padStart(2, "0")}s`;
  }

  LusoFlow.Views.renderCalendar = function (root) {
    const t = LusoFlow.t;
    const loc = LusoFlow.loc;
    const esc = LusoFlow.escapeHtml;
    const checkIns = LusoFlow.state.checkIns || {};
    const stats = LusoFlow.getCheckInStats();
    const todayKey = stats.todayKey;

    const year = calState.year;
    const month = calState.month;
    const firstDay = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    // Monday-first offset: JS getDay() is 0=Sun..6=Sat -> Mon=0..Sun=6
    const startOffset = (firstDay.getDay() + 6) % 7;

    const weekdays = t("calWeekdays") || ["M", "T", "W", "T", "F", "S", "S"];
    const monthLabel = formatMonthLabel(year, month, LusoFlow.state.lang);

    let cellsHtml = "";
    for (let i = 0; i < startOffset; i++) {
      cellsHtml += `<div class="cal-day-cell empty" aria-hidden="true"></div>`;
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const key = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      const isChecked = Boolean(checkIns[key]);
      const isToday = key === todayKey;
      const isSelected = key === calState.selectedKey;
      const cls = [
        "cal-day-cell",
        isChecked ? "checked" : "",
        isToday ? "today" : "",
        isSelected ? "selected" : "",
      ]
        .filter(Boolean)
        .join(" ");

      const indicator = isChecked
        ? `<span class="cal-stamp" aria-label="Checked in">✓</span>`
        : isToday
        ? `<span class="cal-dot-pending" aria-hidden="true"></span>`
        : `<span style="height:10px;"></span>`;

      cellsHtml += `
        <button type="button" class="${cls}" data-cal-day="${key}">
          <span class="cal-day-num">${day}</span>
          ${indicator}
        </button>
      `;
    }

    // Selected day detail panel
    const selRecord = checkIns[calState.selectedKey];
    const levelNames = t("levelNames");
    let detailHtml = "";

    if (selRecord) {
      const goalObj = LusoFlow.GOALS.find((g) => g.id === selRecord.goal) || LusoFlow.GOALS[0];
      const lvLabel = `${selRecord.level || "A0"} · ${levelNames[selRecord.level] || ""}`;
      detailHtml = `
        <div>
          <div style="font-size:0.8rem;font-weight:700;color:var(--emerald);margin-bottom:3px;">
            📅 ${esc(calState.selectedKey)}
          </div>
          <div style="font-size:1.08rem;font-weight:800;color:var(--ink);margin-bottom:4px;">
            ${esc(t("calDayCheckedTitle"))}
          </div>
          <div style="font-size:0.9rem;color:var(--ink-soft);">
            ${esc(
              t("calDayCheckedMeta", {
                level: lvLabel,
                goal: loc(goalObj.title),
                time: formatDuration(selRecord.seconds),
              })
            )}
          </div>
        </div>
        <span class="banner-pill" style="background:var(--emerald-soft);color:#145740;border-color:#a9dec8;font-size:0.9rem;">
          🏅 ${esc(t("calLegendDone"))}
        </span>
      `;
    } else if (calState.selectedKey === todayKey) {
      const mods = LusoFlow.state.completedModules || {};
      const done = ["vocab", "grammar", "reading", "wrapup"].filter((m) => mods[m]).length;
      detailHtml = `
        <div>
          <div style="font-size:0.8rem;font-weight:700;color:var(--cobalt);margin-bottom:3px;">
            📅 ${esc(calState.selectedKey)}
          </div>
          <div style="font-size:1rem;font-weight:700;color:var(--ink);">
            ${esc(t("calDayTodayPending", { done }))}
          </div>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="btn-cal-go-plan">
          ${esc(t("calDayGoFinish"))}
        </button>
      `;
    } else {
      detailHtml = `
        <div>
          <div style="font-size:0.8rem;font-weight:700;color:var(--ink-muted);margin-bottom:3px;">
            📅 ${esc(calState.selectedKey)}
          </div>
          <div style="font-size:0.94rem;color:var(--ink-soft);">
            ${esc(t("calDayEmpty"))}
          </div>
        </div>
      `;
    }

    root.innerHTML = `
      <section class="view-enter">
        <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:14px;flex-wrap:wrap;margin-bottom:22px;">
          <div>
            <div class="hero-badge" style="margin-bottom:10px;">${esc(t("calBadge"))}</div>
            <h1 style="font-family:var(--font-serif);font-size:clamp(1.6rem,3vw,2.15rem);margin:0 0 6px;">${esc(t("calTitle"))}</h1>
            <p style="margin:0;color:var(--ink-soft);max-width:600px;">${esc(t("calSubtitle"))}</p>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-cal-back">
            ${esc(t("calBackPlanBtn"))}
          </button>
        </div>

        <div class="cal-stats-grid">
          <div class="cal-stat-card">
            <span class="cal-stat-icon fire">🔥</span>
            <div>
              <div class="cal-stat-value">${stats.streak} <span style="font-size:0.9rem;font-weight:600;color:var(--ink-muted);">${esc(t("calDaysUnit"))}</span></div>
              <div class="cal-stat-label">${esc(t("calStatStreak"))}</div>
            </div>
          </div>
          <div class="cal-stat-card">
            <span class="cal-stat-icon check">✅</span>
            <div>
              <div class="cal-stat-value">${stats.total} <span style="font-size:0.9rem;font-weight:600;color:var(--ink-muted);">${esc(t("calDaysUnit"))}</span></div>
              <div class="cal-stat-label">${esc(t("calStatTotal"))}</div>
            </div>
          </div>
          <div class="cal-stat-card">
            <span class="cal-stat-icon month">📆</span>
            <div>
              <div class="cal-stat-value">${stats.thisMonth} <span style="font-size:0.9rem;font-weight:600;color:var(--ink-muted);">/ ${daysInMonth}</span></div>
              <div class="cal-stat-label">${esc(t("calStatMonth"))}</div>
            </div>
          </div>
        </div>

        <div class="cal-board">
          <div class="cal-toolbar">
            <h2 class="cal-month-title">${esc(monthLabel)}</h2>
            <div style="display:flex;gap:8px;align-items:center;">
              <button type="button" class="btn btn-secondary btn-sm" id="cal-prev-month" aria-label="Previous month">‹</button>
              <button type="button" class="btn btn-ghost btn-sm" id="cal-jump-today">${esc(t("calTodayBtn"))}</button>
              <button type="button" class="btn btn-secondary btn-sm" id="cal-next-month" aria-label="Next month">›</button>
            </div>
          </div>

          <div class="cal-weekdays">
            ${weekdays.map((w) => `<div>${esc(w)}</div>`).join("")}
          </div>
          <div class="cal-days-grid">
            ${cellsHtml}
          </div>

          <div class="cal-legend">
            <span style="display:inline-flex;align-items:center;gap:6px;">
              <span class="cal-stamp" style="width:18px;height:18px;font-size:0.65rem;">✓</span>
              ${esc(t("calLegendDone"))}
            </span>
            <span style="display:inline-flex;align-items:center;gap:6px;">
              <span style="width:16px;height:16px;border-radius:5px;border:2px solid var(--cobalt);display:inline-block;"></span>
              ${esc(t("calLegendToday"))}
            </span>
          </div>
        </div>

        <div class="cal-detail-card">
          ${detailHtml}
        </div>
      </section>
    `;

    root.querySelector("#btn-cal-back").addEventListener("click", () => {
      if (LusoFlow.state.level) LusoFlow.navigate("study-plan");
      else if (LusoFlow.state.goal) LusoFlow.navigate("placement-intro");
      else LusoFlow.navigate("goal");
    });

    const goPlan = root.querySelector("#btn-cal-go-plan");
    if (goPlan) {
      goPlan.addEventListener("click", () => {
        if (LusoFlow.state.level) {
          LusoFlow.startSessionTimer();
          LusoFlow.navigate("study-plan");
        } else {
          LusoFlow.navigate("goal");
        }
      });
    }

    root.querySelector("#cal-prev-month").addEventListener("click", () => {
      calState.month -= 1;
      if (calState.month < 0) {
        calState.month = 11;
        calState.year -= 1;
      }
      LusoFlow.Views.renderCalendar(root);
    });

    root.querySelector("#cal-next-month").addEventListener("click", () => {
      calState.month += 1;
      if (calState.month > 11) {
        calState.month = 0;
        calState.year += 1;
      }
      LusoFlow.Views.renderCalendar(root);
    });

    root.querySelector("#cal-jump-today").addEventListener("click", () => {
      const n = new Date();
      calState.year = n.getFullYear();
      calState.month = n.getMonth();
      calState.selectedKey = toDateKey(n);
      LusoFlow.Views.renderCalendar(root);
    });

    root.querySelectorAll("[data-cal-day]").forEach((btn) => {
      btn.addEventListener("click", () => {
        calState.selectedKey = btn.getAttribute("data-cal-day");
        LusoFlow.Views.renderCalendar(root);
      });
    });
  };
})(window);
