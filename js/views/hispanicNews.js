/* =========================================================
   View: Spanish-Speaking World Hot News Hub (Spain & Mexico)
   Supports filtering by:
   - Region (All / Spain / Mexico / Live Only)
   - Time Range (All / Day / Week / Month)
   - Topic Direction (All / Society / Economy / Culture / Tech)
   ========================================================= */
(function (global) {
  const LusoFlow = (global.LusoFlow = global.LusoFlow || {});
  LusoFlow.Views = LusoFlow.Views || {};

  let newsUi = {
    region: "all", // 'all' | 'es' | 'mx' | 'live'
    timeRange: "all", // 'all' | 'day' | 'week' | 'month'
    topic: "all", // 'all' | 'society' | 'economy' | 'culture' | 'tech'
    openTrans: {},
    liveStatus: "idle", // 'idle' | 'loading' | 'loaded' | 'error'
    liveItems: [],
  };

  function stripHtml(html) {
    return String(html || "")
      .replace(/<[^>]*>/g, " ")
      .replace(/&nbsp;/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/\s+/g, " ")
      .trim();
  }

  function parseTimestamp(raw) {
    if (!raw) return null;
    const d = new Date(raw);
    return Number.isNaN(d.getTime()) ? null : d.getTime();
  }

  function formatPubDate(raw) {
    if (!raw) return "";
    const d = new Date(raw);
    if (Number.isNaN(d.getTime())) return String(raw).slice(0, 16);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    const hh = String(d.getHours()).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    return `${y}-${m}-${day} ${hh}:${mm}`;
  }

  // Classify live Spanish RSS items into topic directions
  function classifySpanishTopic(text) {
    const lower = String(text || "").toLowerCase();
    if (
      /(inteligencia artificial|\bia\b|tecnolog|fintech|digital|ciencia|espacio|satélite|cyber|ciberseg|app|startup|internet|robot|software)/.test(
        lower
      )
    ) {
      return "tech";
    }
    if (
      /(econom|inflaci|ipc|salario|sueldo|banco|mercado|arancel|comercio|deuda|dólar|peso|euro|bolsa|precio|impuesto|empleo|finanza|inversión)/.test(
        lower
      )
    ) {
      return "economy";
    }
    if (
      /(cultura|cine|música|libro|literatura|fútbol|deporte|turismo|playa|gastronom|festival|museo|arte|concierto|navidad|selva|viaje|serie)/.test(
        lower
      )
    ) {
      return "culture";
    }
    return "society";
  }

  function matchesTimeCurated(itemTimeframe, selectedRange) {
    if (selectedRange === "all") return true;
    const rank = { day: 1, week: 2, month: 3 };
    const itemRank = rank[itemTimeframe] || 3;
    const limitRank = rank[selectedRange] || 3;
    return itemRank <= limitRank;
  }

  function matchesTimeLive(pubTs, selectedRange) {
    if (selectedRange === "all" || !pubTs) return true;
    const diffMs = Date.now() - pubTs;
    const dayMs = 24 * 60 * 60 * 1000;
    if (selectedRange === "day") return diffMs <= dayMs * 1.5;
    if (selectedRange === "week") return diffMs <= dayMs * 7;
    if (selectedRange === "month") return diffMs <= dayMs * 31;
    return true;
  }

  function getTopicLabel(topicKey) {
    const t = LusoFlow.t;
    const map = {
      society: t("newsTopicSociety"),
      economy: t("newsTopicEconomy"),
      culture: t("newsTopicCulture"),
      tech: t("newsTopicTech"),
    };
    return map[topicKey] || topicKey;
  }

  function getTimeBadgeLabel(tf) {
    const t = LusoFlow.t;
    if (tf === "day") return t("newsTimeBadgeDay");
    if (tf === "week") return t("newsTimeBadgeWeek");
    return t("newsTimeBadgeMonth");
  }

  async function fetchLiveFeeds(root) {
    if (typeof fetch === "undefined") {
      newsUi.liveStatus = "error";
      return;
    }
    newsUi.liveStatus = "loading";
    if (root && LusoFlow.state.view === "hispanic-news") {
      LusoFlow.Views.renderHispanicNews(root);
    }

    const sources = LusoFlow.HISPANIC_RSS_SOURCES || [];
    const results = await Promise.all(
      sources.map(async (src) => {
        try {
          const endpoint = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(src.rssUrl)}`;
          const res = await fetch(endpoint);
          if (!res.ok) return [];
          const data = await res.json();
          if (data.status !== "ok" || !Array.isArray(data.items)) return [];
          return data.items.slice(0, 6).map((item) => {
            const title = stripHtml(item.title);
            const excerpt = stripHtml(item.description || item.content).slice(0, 210);
            return {
              country: src.country,
              speechLang: src.speechLang,
              outlet: src.outlet,
              title,
              excerpt,
              topic: classifySpanishTopic(`${title} ${excerpt}`),
              link: item.link || src.homeUrl,
              pubDate: formatPubDate(item.pubDate),
              pubTs: parseTimestamp(item.pubDate),
            };
          });
        } catch (e) {
          return [];
        }
      })
    );

    const merged = results.flat().filter((x) => x.title);
    newsUi.liveItems = merged;
    newsUi.liveStatus = merged.length ? "loaded" : "error";
    if (root && LusoFlow.state.view === "hispanic-news") {
      LusoFlow.Views.renderHispanicNews(root);
    }
  }

  function renderCountryChip(country) {
    if (country === "es") return `<span class="country-chip es">🇪🇸 España</span>`;
    if (country === "mx") return `<span class="country-chip mx">🇲🇽 México</span>`;
    return `<span class="country-chip latam">🌎 Mundo Hispano</span>`;
  }

  // Expose helper for automated testing
  LusoFlow.filterHispanicTopics = function ({ region = "all", timeRange = "all", topic = "all" } = {}) {
    const allTopics = LusoFlow.HISPANIC_HOT_TOPICS || [];
    return allTopics.filter((item) => {
      if ((region === "es" || region === "mx") && item.country !== region) return false;
      if (!matchesTimeCurated(item.timeframe, timeRange)) return false;
      if (topic !== "all" && item.topic !== topic) return false;
      return true;
    });
  };

  LusoFlow.Views.renderHispanicNews = function (root) {
    const t = LusoFlow.t;
    const loc = LusoFlow.loc;
    const esc = LusoFlow.escapeHtml;

    if (newsUi.liveStatus === "idle") {
      fetchLiveFeeds(root);
    }

    const showCurated = newsUi.region !== "live";
    const filteredTopics = showCurated
      ? LusoFlow.filterHispanicTopics({
          region: newsUi.region,
          timeRange: newsUi.timeRange,
          topic: newsUi.topic,
        })
      : [];

    const visibleLive = newsUi.liveItems.filter((it) => {
      if ((newsUi.region === "es" || newsUi.region === "mx") && it.country !== newsUi.region) return false;
      if (!matchesTimeLive(it.pubTs, newsUi.timeRange)) return false;
      if (newsUi.topic !== "all" && it.topic !== newsUi.topic) return false;
      return true;
    });

    const hasActiveFilters =
      newsUi.region !== "all" || newsUi.timeRange !== "all" || newsUi.topic !== "all";

    let curatedHtml = "";
    if (showCurated) {
      if (filteredTopics.length === 0) {
        curatedHtml = `
          <div class="card" style="text-align:center;padding:28px;color:var(--ink-soft);">
            <p style="margin:0 0 12px;">${esc(t("newsNoMatch"))}</p>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-empty-reset">${esc(t("newsResetFilter"))}</button>
          </div>
        `;
      } else {
        curatedHtml = `
          <div class="news-list">
            ${filteredTopics
              .map((item) => {
                const isTransOpen = Boolean(newsUi.openTrans[item.id]);
                const kws = (item.keywords || [])
                  .map(
                    (kw) => `
                  <div class="news-kw-chip">
                    <strong>${esc(kw.es)}</strong> · ${esc(loc(kw.note))}
                  </div>
                `
                  )
                  .join("");

                return `
                <article class="news-card">
                  <div class="news-meta-row">
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                      ${renderCountryChip(item.country)}
                      <span class="mini-tag" style="background:var(--cobalt-soft);color:var(--cobalt);">⏱ ${esc(getTimeBadgeLabel(item.timeframe))}</span>
                      <span class="mini-tag" style="background:var(--emerald-soft);color:#145740;">${esc(getTopicLabel(item.topic))}</span>
                      <span class="mini-tag">${esc(loc(item.category))}</span>
                    </div>
                    <span style="font-size:0.8rem;font-weight:700;color:var(--ink-muted);">${esc(item.outlet)}</span>
                  </div>

                  <h2 class="news-headline-es">${esc(item.headlineEs)}</h2>
                  <p class="news-headline-tr">${esc(loc(item.headlineTr))}</p>

                  <div class="news-discussion-box">
                    <div style="font-weight:800;margin-bottom:4px;">${esc(t("newsDiscussionLabel"))}</div>
                    <div>${esc(loc(item.discussion))}</div>
                  </div>

                  <div class="news-original-box">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                      <span style="font-size:0.78rem;font-weight:800;color:var(--terracotta);text-transform:uppercase;letter-spacing:0.03em;">
                        ${esc(t("newsOriginalLabel"))} (${esc(item.speechLang)})
                      </span>
                      <div style="display:flex;gap:6px;">
                        <button type="button" class="audio-btn" data-speak-es="${esc(item.id)}" data-slow="0">${esc(t("newsListenES"))}</button>
                        <button type="button" class="audio-btn slow" data-speak-es="${esc(item.id)}" data-slow="1">${esc(t("listenSlowBtn"))}</button>
                      </div>
                    </div>
                    <p class="news-original-text">${esc(item.originalEs)}</p>
                    ${
                      isTransOpen
                        ? `<div class="news-translation-box">${esc(loc(item.translation))}</div>`
                        : ""
                    }
                  </div>

                  <div style="font-size:0.8rem;font-weight:800;color:var(--ink-muted);margin-bottom:8px;">
                    ${esc(t("newsKeyWordsLabel"))}
                  </div>
                  <div class="news-keywords-grid">${kws}</div>

                  <div class="news-card-footer">
                    <button type="button" class="btn btn-secondary btn-sm" data-toggle-ntrans="${esc(item.id)}">
                      ${esc(isTransOpen ? t("newsHideTrans") : t("newsShowTrans"))}
                    </button>
                    <a class="btn btn-ghost btn-sm" href="${esc(item.sourceUrl)}" target="_blank" rel="noopener noreferrer">
                      ${esc(t("newsSourceLink"))}
                    </a>
                  </div>
                </article>
              `;
              })
              .join("")}
          </div>
        `;
      }
    }

    let liveContentHtml = "";
    if (newsUi.liveStatus === "loading") {
      liveContentHtml = `<div class="card" style="text-align:center;color:var(--ink-soft);padding:24px;">⏳ ${esc(t("newsLiveLoading"))}</div>`;
    } else if (visibleLive.length > 0) {
      liveContentHtml = `
        <div class="live-grid">
          ${visibleLive
            .map(
              (item, idx) => `
            <article class="live-item-card">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  ${renderCountryChip(item.country)}
                  <span class="mini-tag">${esc(getTopicLabel(item.topic))}</span>
                </div>
                <span class="mini-tag" style="background:var(--emerald-soft);color:#145740;">${esc(t("newsLiveBadge"))}</span>
              </div>
              <div style="font-size:0.76rem;color:var(--ink-muted);font-weight:600;">
                ${esc(item.outlet)}${item.pubDate ? " · " + esc(item.pubDate) : ""}
              </div>
              <h4>${esc(item.title)}</h4>
              ${item.excerpt ? `<p class="live-item-excerpt">${esc(item.excerpt)}…</p>` : ""}
              <div style="margin-top:auto;display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:8px;border-top:1px solid var(--border);">
                <button type="button" class="audio-btn" style="padding:4px 10px;font-size:0.76rem;" data-speak-live="${idx}">🔊 ES</button>
                <a class="btn btn-ghost btn-sm" style="padding:5px 10px;font-size:0.78rem;" href="${esc(item.link)}" target="_blank" rel="noopener noreferrer">
                  ${esc(t("newsSourceLink"))}
                </a>
              </div>
            </article>
          `
            )
            .join("")}
        </div>
      `;
    } else {
      liveContentHtml = `<div class="card" style="color:var(--ink-soft);padding:20px;font-size:0.9rem;">${esc(t("newsLiveEmpty"))}</div>`;
    }

    root.innerHTML = `
      <section class="view-enter">
        <div class="news-hero">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
            <span class="banner-pill">${esc(t("newsBadge"))}</span>
            <button type="button" class="btn btn-sm" style="background:rgba(255,255,255,0.18);color:#fff;border-color:rgba(255,255,255,0.3);" id="btn-news-back">
              ${esc(t("calBackPlanBtn"))}
            </button>
          </div>
          <h1>${esc(t("newsTitle"))}</h1>
          <p>${esc(t("newsSubtitle"))}</p>
        </div>

        <!-- Multi-Dimensional Filter Panel: Region × Time (Day/Week/Month) × Topic -->
        <div class="news-filter-bar">
          <div class="news-filter-row">
            <span class="news-filter-label">${esc(t("newsRegionLabel"))}</span>
            <div class="news-filter-tabs">
              <button type="button" class="news-filter-btn ${newsUi.region === "all" ? "active" : ""}" data-nregion="all">${esc(t("newsFilterAll"))}</button>
              <button type="button" class="news-filter-btn ${newsUi.region === "es" ? "active" : ""}" data-nregion="es">${esc(t("newsFilterES"))}</button>
              <button type="button" class="news-filter-btn ${newsUi.region === "mx" ? "active" : ""}" data-nregion="mx">${esc(t("newsFilterMX"))}</button>
              <button type="button" class="news-filter-btn ${newsUi.region === "live" ? "active" : ""}" data-nregion="live">${esc(t("newsFilterLive"))}</button>
            </div>
          </div>

          <div class="news-filter-row">
            <span class="news-filter-label">${esc(t("newsTimeLabel"))}</span>
            <div class="news-filter-tabs">
              <button type="button" class="news-filter-btn time-btn ${newsUi.timeRange === "all" ? "active" : ""}" data-ntime="all">${esc(t("newsTimeAll"))}</button>
              <button type="button" class="news-filter-btn time-btn ${newsUi.timeRange === "day" ? "active" : ""}" data-ntime="day">${esc(t("newsTimeDay"))}</button>
              <button type="button" class="news-filter-btn time-btn ${newsUi.timeRange === "week" ? "active" : ""}" data-ntime="week">${esc(t("newsTimeWeek"))}</button>
              <button type="button" class="news-filter-btn time-btn ${newsUi.timeRange === "month" ? "active" : ""}" data-ntime="month">${esc(t("newsTimeMonth"))}</button>
            </div>
          </div>

          <div class="news-filter-row">
            <span class="news-filter-label">${esc(t("newsTopicLabel"))}</span>
            <div class="news-filter-tabs">
              <button type="button" class="news-filter-btn topic-btn ${newsUi.topic === "all" ? "active" : ""}" data-ntopic="all">${esc(t("newsTopicAll"))}</button>
              <button type="button" class="news-filter-btn topic-btn ${newsUi.topic === "society" ? "active" : ""}" data-ntopic="society">${esc(t("newsTopicSociety"))}</button>
              <button type="button" class="news-filter-btn topic-btn ${newsUi.topic === "economy" ? "active" : ""}" data-ntopic="economy">${esc(t("newsTopicEconomy"))}</button>
              <button type="button" class="news-filter-btn topic-btn ${newsUi.topic === "culture" ? "active" : ""}" data-ntopic="culture">${esc(t("newsTopicCulture"))}</button>
              <button type="button" class="news-filter-btn topic-btn ${newsUi.topic === "tech" ? "active" : ""}" data-ntopic="tech">${esc(t("newsTopicTech"))}</button>
            </div>
          </div>

          <div class="news-filter-footer">
            <span>${esc(t("newsResultCount", { curated: filteredTopics.length, live: visibleLive.length }))}</span>
            <div style="display:flex;gap:8px;align-items:center;">
              ${hasActiveFilters ? `<button type="button" class="btn btn-ghost btn-sm" id="btn-news-reset">${esc(t("newsResetFilter"))}</button>` : ""}
              <button type="button" class="btn btn-secondary btn-sm" id="btn-news-refresh">${esc(t("newsRefreshBtn"))}</button>
            </div>
          </div>
        </div>

        ${curatedHtml}

        <section class="live-feed-section" style="${newsUi.region === "live" ? "margin-top:0;padding-top:0;border-top:none;" : ""}">
          <h3 style="margin:0 0 4px;font-family:var(--font-serif);font-size:1.3rem;">${esc(t("newsLiveTitle"))}</h3>
          <p style="margin:0 0 12px;font-size:0.88rem;color:var(--ink-soft);">${esc(t("newsLiveDesc"))}</p>
          ${liveContentHtml}
        </section>
      </section>
    `;

    root.querySelector("#btn-news-back").addEventListener("click", () => {
      LusoFlow.Speech.stop();
      if (LusoFlow.state.level) LusoFlow.navigate("study-plan");
      else if (LusoFlow.state.goal) LusoFlow.navigate("placement-intro");
      else LusoFlow.navigate("goal");
    });

    root.querySelectorAll("[data-nregion]").forEach((btn) => {
      btn.addEventListener("click", () => {
        LusoFlow.Speech.stop();
        newsUi.region = btn.getAttribute("data-nregion");
        LusoFlow.Views.renderHispanicNews(root);
      });
    });

    root.querySelectorAll("[data-ntime]").forEach((btn) => {
      btn.addEventListener("click", () => {
        LusoFlow.Speech.stop();
        newsUi.timeRange = btn.getAttribute("data-ntime");
        LusoFlow.Views.renderHispanicNews(root);
      });
    });

    root.querySelectorAll("[data-ntopic]").forEach((btn) => {
      btn.addEventListener("click", () => {
        LusoFlow.Speech.stop();
        newsUi.topic = btn.getAttribute("data-ntopic");
        LusoFlow.Views.renderHispanicNews(root);
      });
    });

    const resetHandler = () => {
      newsUi.region = "all";
      newsUi.timeRange = "all";
      newsUi.topic = "all";
      LusoFlow.Views.renderHispanicNews(root);
    };
    const resetBtn = root.querySelector("#btn-news-reset");
    if (resetBtn) resetBtn.addEventListener("click", resetHandler);
    const emptyResetBtn = root.querySelector("#btn-empty-reset");
    if (emptyResetBtn) emptyResetBtn.addEventListener("click", resetHandler);

    root.querySelector("#btn-news-refresh").addEventListener("click", () => {
      fetchLiveFeeds(root);
    });

    root.querySelectorAll("[data-toggle-ntrans]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-toggle-ntrans");
        newsUi.openTrans[id] = !newsUi.openTrans[id];
        LusoFlow.Views.renderHispanicNews(root);
      });
    });

    const allTopics = LusoFlow.HISPANIC_HOT_TOPICS || [];
    root.querySelectorAll("[data-speak-es]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-speak-es");
        const slow = btn.getAttribute("data-slow") === "1";
        const item = allTopics.find((x) => x.id === id);
        if (!item) return;
        const text = `${item.headlineEs}. ${item.originalEs.replace(/[«»]/g, "")}`;
        LusoFlow.speakLanguage(text, item.speechLang || "es-ES", slow);
      });
    });

    root.querySelectorAll("[data-speak-live]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-speak-live"));
        const item = visibleLive[idx];
        if (!item) return;
        LusoFlow.speakLanguage(`${item.title}. ${item.excerpt || ""}`, item.speechLang || "es-ES", false);
      });
    });
  };
})(window);
