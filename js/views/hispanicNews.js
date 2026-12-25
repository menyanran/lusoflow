/* =========================================================
   View: Spanish-Speaking World Hot News Hub (Spain & Mexico)
   Curated deep-dive originals + Live RSS headline fetcher
   ========================================================= */
(function (global) {
  const LusoFlow = (global.LusoFlow = global.LusoFlow || {});
  LusoFlow.Views = LusoFlow.Views || {};

  let newsUi = {
    filter: "all", // 'all' | 'es' | 'mx' | 'live'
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
          return data.items.slice(0, 3).map((item) => ({
            country: src.country,
            speechLang: src.speechLang,
            outlet: src.outlet,
            title: stripHtml(item.title),
            excerpt: stripHtml(item.description || item.content).slice(0, 210),
            link: item.link || src.homeUrl,
            pubDate: formatPubDate(item.pubDate),
          }));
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

  LusoFlow.Views.renderHispanicNews = function (root) {
    const t = LusoFlow.t;
    const loc = LusoFlow.loc;
    const esc = LusoFlow.escapeHtml;

    // Trigger initial live fetch once when user enters this hub
    if (newsUi.liveStatus === "idle") {
      fetchLiveFeeds(root);
    }

    const allTopics = LusoFlow.HISPANIC_HOT_TOPICS || [];
    const showCurated = newsUi.filter !== "live";
    const filteredTopics =
      newsUi.filter === "es" || newsUi.filter === "mx"
        ? allTopics.filter((item) => item.country === newsUi.filter)
        : allTopics;

    const curatedHtml = showCurated
      ? `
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
                  <span class="mini-tag">${esc(loc(item.category))}</span>
                  <span class="mini-tag" style="background:var(--cobalt-soft);color:var(--cobalt);">${esc(t("newsCuratedBadge"))}</span>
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
    `
      : "";

    // Filter live RSS items by country if ES or MX selected
    const visibleLive =
      newsUi.filter === "es" || newsUi.filter === "mx"
        ? newsUi.liveItems.filter((it) => it.country === newsUi.filter)
        : newsUi.liveItems;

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
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                ${renderCountryChip(item.country)}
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

        <div class="news-filter-bar">
          <div class="news-filter-tabs">
            <button type="button" class="news-filter-btn ${newsUi.filter === "all" ? "active" : ""}" data-nfilter="all">${esc(t("newsFilterAll"))}</button>
            <button type="button" class="news-filter-btn ${newsUi.filter === "es" ? "active" : ""}" data-nfilter="es">${esc(t("newsFilterES"))}</button>
            <button type="button" class="news-filter-btn ${newsUi.filter === "mx" ? "active" : ""}" data-nfilter="mx">${esc(t("newsFilterMX"))}</button>
            <button type="button" class="news-filter-btn ${newsUi.filter === "live" ? "active" : ""}" data-nfilter="live">${esc(t("newsFilterLive"))}</button>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-news-refresh">${esc(t("newsRefreshBtn"))}</button>
        </div>

        ${curatedHtml}

        <section class="live-feed-section" style="${newsUi.filter === "live" ? "margin-top:0;padding-top:0;border-top:none;" : ""}">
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

    root.querySelectorAll("[data-nfilter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        LusoFlow.Speech.stop();
        newsUi.filter = btn.getAttribute("data-nfilter");
        LusoFlow.Views.renderHispanicNews(root);
      });
    });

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
