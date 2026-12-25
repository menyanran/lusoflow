/* =========================================================
   Account Auth & Progress Sync Engine
   Supports:
   1. Supabase Cloud Auth + Postgres sync (via official REST API)
   2. Instant Local Multi-Account Mode (salted SHA-256 via Web Crypto)
   3. JSON Progress Export / Import Backup
   ========================================================= */
(function (global) {
  const LusoFlow = (global.LusoFlow = global.LusoFlow || {});

  const CLOUD_CFG_KEY = "lusoflow_cloud_cfg_v1";
  const SESSION_KEY = "lusoflow_auth_session_v1";
  const LOCAL_USERS_KEY = "lusoflow_local_users_v1";
  const LOCAL_PROGRESS_PREFIX = "lusoflow_user_progress_v1_";

  let currentSession = null; // { mode: 'cloud'|'local', user: { id, email, name }, accessToken?, refreshToken? }
  let modalState = {
    open: false,
    tab: "login", // 'login' | 'register'
    error: "",
    busy: false,
  };

  function getCloudConfig() {
    const fileCfg = LusoFlow.SUPABASE_CONFIG || {};
    let stored = {};
    try {
      stored = JSON.parse(localStorage.getItem(CLOUD_CFG_KEY) || "{}");
    } catch (e) {}
    const url = (stored.url || fileCfg.url || "").trim().replace(/\/+$/, "");
    const anonKey = (stored.anonKey || fileCfg.anonKey || "").trim();
    return { url, anonKey, enabled: Boolean(url && anonKey) };
  }

  function saveCloudConfig(url, anonKey) {
    try {
      if (!url || !anonKey) {
        localStorage.removeItem(CLOUD_CFG_KEY);
      } else {
        localStorage.setItem(
          CLOUD_CFG_KEY,
          JSON.stringify({ url: url.trim().replace(/\/+$/, ""), anonKey: anonKey.trim() })
        );
      }
    } catch (e) {}
  }

  function saveSession(session) {
    currentSession = session;
    try {
      if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session));
      else localStorage.removeItem(SESSION_KEY);
    } catch (e) {}
  }

  function loadSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      const cfg = getCloudConfig();
      if (parsed.mode === "cloud" && !cfg.enabled) return null;
      currentSession = parsed;
      return parsed;
    } catch (e) {
      return null;
    }
  }

  // Fallback hash if crypto.subtle unavailable (e.g. insecure context on file:// in older browsers)
  async function hashPassword(password, salt) {
    const input = `${salt}:${password}`;
    if (global.crypto && global.crypto.subtle && typeof TextEncoder !== "undefined") {
      const bytes = new TextEncoder().encode(input);
      const digest = await global.crypto.subtle.digest("SHA-256", bytes);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    }
    // Deterministic lightweight fallback for offline file://
    let h = 2166136261;
    for (let i = 0; i < input.length; i++) {
      h ^= input.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return `fnv_${(h >>> 0).toString(16)}`;
  }

  function loadLocalUsers() {
    try {
      return JSON.parse(localStorage.getItem(LOCAL_USERS_KEY) || "{}");
    } catch (e) {
      return {};
    }
  }

  function saveLocalUsers(users) {
    try {
      localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(users));
    } catch (e) {}
  }

  function pickSyncPayload(state) {
    return {
      lang: state.lang,
      variant: state.variant,
      goal: state.goal,
      level: state.level,
      placementResult: state.placementResult,
      view: state.view,
      completedModules: state.completedModules || {},
      learnedWords: state.learnedWords || {},
      checkIns: state.checkIns || {},
      lastStudyDate: state.lastStudyDate || null,
      updatedAt: new Date().toISOString(),
    };
  }

  // -------------------------------------------------------
  // Supabase REST Helpers
  // -------------------------------------------------------
  async function sbFetch(path, { method = "GET", body, token } = {}) {
    const cfg = getCloudConfig();
    if (!cfg.enabled) throw new Error("Cloud not configured");
    const headers = {
      apikey: cfg.anonKey,
      Authorization: `Bearer ${token || cfg.anonKey}`,
      "Content-Type": "application/json",
    };
    const res = await fetch(`${cfg.url}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
    const text = await res.text();
    let json = null;
    try {
      json = text ? JSON.parse(text) : null;
    } catch (e) {}
    if (!res.ok) {
      const msg = (json && (json.error_description || json.msg || json.message)) || `HTTP ${res.status}`;
      throw new Error(msg);
    }
    return json;
  }

  async function pushProgress(state) {
    if (!currentSession) return;
    const payload = pickSyncPayload(state);
    if (currentSession.mode === "local") {
      try {
        localStorage.setItem(LOCAL_PROGRESS_PREFIX + currentSession.user.id, JSON.stringify(payload));
      } catch (e) {}
      return;
    }
    if (currentSession.mode === "cloud" && currentSession.accessToken) {
      const cfg = getCloudConfig();
      if (!cfg.enabled) return;
      await fetch(`${cfg.url}/rest/v1/user_progress`, {
        method: "POST",
        headers: {
          apikey: cfg.anonKey,
          Authorization: `Bearer ${currentSession.accessToken}`,
          "Content-Type": "application/json",
          Prefer: "resolution=merge-duplicates",
        },
        body: JSON.stringify({
          user_id: currentSession.user.id,
          progress: payload,
          updated_at: payload.updatedAt,
        }),
      });
    }
  }

  async function pullProgress() {
    if (!currentSession) return null;
    if (currentSession.mode === "local") {
      try {
        const raw = localStorage.getItem(LOCAL_PROGRESS_PREFIX + currentSession.user.id);
        return raw ? JSON.parse(raw) : null;
      } catch (e) {
        return null;
      }
    }
    if (currentSession.mode === "cloud" && currentSession.accessToken) {
      try {
        const rows = await sbFetch(
          `/rest/v1/user_progress?user_id=eq.${encodeURIComponent(currentSession.user.id)}&select=progress`,
          { token: currentSession.accessToken }
        );
        if (Array.isArray(rows) && rows[0] && rows[0].progress) {
          return rows[0].progress;
        }
      } catch (e) {
        return null;
      }
    }
    return null;
  }

  // -------------------------------------------------------
  // Auth Actions
  // -------------------------------------------------------
  async function register({ email, password, name }) {
    const cleanEmail = (email || "").trim().toLowerCase();
    const displayName = (name || "").trim() || cleanEmail.split("@")[0];
    if (!cleanEmail || !cleanEmail.includes("@") || !password || password.length < 6) {
      throw new Error(LusoFlow.t("authErrInvalid"));
    }

    const cfg = getCloudConfig();
    if (cfg.enabled) {
      const data = await sbFetch("/auth/v1/signup", {
        method: "POST",
        body: { email: cleanEmail, password, data: { display_name: displayName } },
      });
      if (!data.access_token) {
        // Email confirmation required by Supabase project settings
        throw new Error(LusoFlow.t("authErrEmailConfirm"));
      }
      saveSession({
        mode: "cloud",
        accessToken: data.access_token,
        refreshToken: data.refresh_token,
        user: {
          id: data.user.id,
          email: data.user.email,
          name: (data.user.user_metadata && data.user.user_metadata.display_name) || displayName,
        },
      });
      await pushProgress(LusoFlow.state);
      return currentSession;
    }

    // Local Multi-Account Mode
    const users = loadLocalUsers();
    if (users[cleanEmail]) {
      throw new Error(LusoFlow.t("authErrTaken"));
    }
    const salt = Math.random().toString(36).slice(2, 12);
    const hash = await hashPassword(password, salt);
    const uid = `local_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
    users[cleanEmail] = { id: uid, email: cleanEmail, name: displayName, salt, hash };
    saveLocalUsers(users);
    saveSession({
      mode: "local",
      user: { id: uid, email: cleanEmail, name: displayName },
    });
    await pushProgress(LusoFlow.state);
    return currentSession;
  }

  async function login({ email, password }) {
    const cleanEmail = (email || "").trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes("@") || !password || password.length < 6) {
      throw new Error(LusoFlow.t("authErrInvalid"));
    }

    const cfg = getCloudConfig();
    if (cfg.enabled) {
      const data = await sbFetch("/auth/v1/token?grant_type=password", {
        method: "POST",
        body: { email: cleanEmail, password },
      });
      saveSession({
        mode: "cloud",
        accessToken: data.access_token,
        refreshToken: data.refresh_token,
        user: {
          id: data.user.id,
          email: data.user.email,
          name:
            (data.user.user_metadata && data.user.user_metadata.display_name) ||
            cleanEmail.split("@")[0],
        },
      });
      const remote = await pullProgress();
      if (remote) LusoFlow.applySyncedState(remote);
      else await pushProgress(LusoFlow.state);
      return currentSession;
    }

    // Local Multi-Account Mode
    const users = loadLocalUsers();
    const record = users[cleanEmail];
    if (!record) {
      throw new Error(LusoFlow.t("authErrWrongCreds"));
    }
    const hash = await hashPassword(password, record.salt);
    if (hash !== record.hash) {
      throw new Error(LusoFlow.t("authErrWrongCreds"));
    }
    saveSession({
      mode: "local",
      user: { id: record.id, email: record.email, name: record.name },
    });
    const saved = await pullProgress();
    if (saved) LusoFlow.applySyncedState(saved);
    else await pushProgress(LusoFlow.state);
    return currentSession;
  }

  async function logout() {
    if (currentSession && currentSession.mode === "cloud" && currentSession.accessToken) {
      try {
        await sbFetch("/auth/v1/logout", {
          method: "POST",
          token: currentSession.accessToken,
        });
      } catch (e) {}
    }
    saveSession(null);
  }

  // -------------------------------------------------------
  // JSON Export / Import Backup
  // -------------------------------------------------------
  function exportBackup() {
    const payload = {
      app: "LusoFlow",
      version: 1,
      exportedAt: new Date().toISOString(),
      progress: pickSyncPayload(LusoFlow.state),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `lusoflow-progress-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    LusoFlow.showToast(LusoFlow.t("authExportToast"));
  }

  function importBackupFile(file) {
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const parsed = JSON.parse(String(reader.result || "{}"));
        const prog = parsed.progress || parsed;
        if (!prog || typeof prog !== "object" || (!prog.lang && !prog.goal && !prog.level)) {
          throw new Error("Invalid");
        }
        LusoFlow.applySyncedState(prog);
        if (currentSession) await pushProgress(LusoFlow.state);
        LusoFlow.showToast(LusoFlow.t("authImportToast"));
        LusoFlow.Auth.closeModal();
      } catch (e) {
        modalState.error = LusoFlow.t("authImportErr");
        renderModal();
      }
    };
    reader.readAsText(file);
  }

  // -------------------------------------------------------
  // Modal UI Rendering
  // -------------------------------------------------------
  function renderModal() {
    const backdrop = document.getElementById("auth-modal-backdrop");
    const container = document.getElementById("auth-modal-content");
    if (!backdrop || !container) return;

    if (!modalState.open) {
      backdrop.classList.add("hidden");
      return;
    }

    const t = LusoFlow.t;
    const esc = LusoFlow.escapeHtml;
    const cfg = getCloudConfig();
    backdrop.classList.remove("hidden");

    const modeBadge = cfg.enabled
      ? `<div class="mode-badge cloud">${esc(t("authModeCloud"))}</div>`
      : `<div class="mode-badge local">${esc(t("authModeLocal"))}</div>`;

    let mainBody = "";
    if (currentSession) {
      const user = currentSession.user;
      const initial = (user.name || user.email || "U")[0].toUpperCase();
      mainBody = `
        <div class="auth-profile-box">
          <div style="display:flex;align-items:center;gap:12px;">
            <div style="width:44px;height:44px;border-radius:50%;background:var(--cobalt);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:1.15rem;">
              ${esc(initial)}
            </div>
            <div style="min-width:0;">
              <div style="font-size:0.78rem;color:var(--ink-muted);font-weight:600;">${esc(t("authSignedInAs"))}</div>
              <div style="font-weight:800;font-size:1rem;color:var(--ink);">${esc(user.name)}</div>
              <div style="font-size:0.84rem;color:var(--ink-soft);overflow:hidden;text-overflow:ellipsis;">${esc(user.email)}</div>
            </div>
          </div>
        </div>

        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:14px;">
          <button type="button" class="btn btn-primary btn-sm" id="auth-sync-now-btn" style="flex:1;">
            ☁️ ${esc(t("authSyncNowBtn"))}
          </button>
          <button type="button" class="btn btn-secondary btn-sm" id="auth-logout-btn">
            ${esc(t("authLogoutBtn"))}
          </button>
        </div>
      `;
    } else {
      const isReg = modalState.tab === "register";
      mainBody = `
        <div class="auth-tabs">
          <button type="button" class="auth-tab-btn ${!isReg ? "active" : ""}" data-auth-tab="login">${esc(t("authTabLogin"))}</button>
          <button type="button" class="auth-tab-btn ${isReg ? "active" : ""}" data-auth-tab="register">${esc(t("authTabRegister"))}</button>
        </div>

        ${modalState.error ? `<div class="auth-error">${esc(modalState.error)}</div>` : ""}

        <form id="auth-form">
          ${
            isReg
              ? `
            <div class="form-field">
              <label for="auth-name">${esc(t("authNameLabel"))}</label>
              <input class="form-input" id="auth-name" type="text" placeholder="${esc(t("authNamePlaceholder"))}" autocomplete="name" />
            </div>
          `
              : ""
          }
          <div class="form-field">
            <label for="auth-email">${esc(t("authEmailLabel"))}</label>
            <input class="form-input" id="auth-email" type="email" required placeholder="${esc(t("authEmailPlaceholder"))}" autocomplete="email" />
          </div>
          <div class="form-field">
            <label for="auth-password">${esc(t("authPasswordLabel"))}</label>
            <input class="form-input" id="auth-password" type="password" required minlength="6" autocomplete="${isReg ? "new-password" : "current-password"}" />
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;" ${modalState.busy ? "disabled" : ""}>
            ${esc(isReg ? t("authSubmitRegister") : t("authSubmitLogin"))}
          </button>
        </form>
      `;
    }

    container.innerHTML = `
      <div class="modal-header">
        <div>
          <h2 id="auth-modal-title">${esc(t("authModalTitle"))}</h2>
          <p style="margin:0;font-size:0.86rem;color:var(--ink-soft);">${esc(t("authModalSubtitle"))}</p>
        </div>
        <button type="button" class="modal-close-btn" id="auth-close-btn" aria-label="Close">✕</button>
      </div>

      ${modeBadge}
      ${mainBody}

      <hr class="auth-divider" />

      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
        <button type="button" class="btn btn-secondary btn-sm" id="auth-export-btn" style="flex:1;">⬇ ${esc(t("authExportBtn"))}</button>
        <button type="button" class="btn btn-secondary btn-sm" id="auth-import-btn" style="flex:1;">⬆ ${esc(t("authImportBtn"))}</button>
        <input type="file" id="auth-import-input" accept="application/json,.json" class="hidden" />
      </div>

      <details class="cloud-config-details">
        <summary>⚙️ ${esc(t("authCloudToggle"))}</summary>
        <p style="margin:10px 0;">${esc(t("authCloudHint"))}</p>
        <div class="form-field">
          <label for="sb-url-input">Supabase Project URL</label>
          <input class="form-input" id="sb-url-input" type="url" value="${esc(cfg.url)}" placeholder="https://xxxx.supabase.co" />
        </div>
        <div class="form-field">
          <label for="sb-key-input">Supabase Anon Key</label>
          <input class="form-input" id="sb-key-input" type="text" value="${esc(cfg.anonKey)}" placeholder="eyJhbGci..." />
        </div>
        <div style="display:flex;gap:8px;">
          <button type="button" class="btn btn-primary btn-sm" id="sb-save-btn">${esc(t("authCloudSave"))}</button>
          ${cfg.enabled ? `<button type="button" class="btn btn-ghost btn-sm" id="sb-clear-btn">${esc(t("authCloudClear"))}</button>` : ""}
        </div>
      </details>
    `;

    // Bind events
    container.querySelector("#auth-close-btn").addEventListener("click", () => {
      LusoFlow.Auth.closeModal();
    });

    container.querySelectorAll("[data-auth-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        modalState.tab = btn.getAttribute("data-auth-tab");
        modalState.error = "";
        renderModal();
      });
    });

    const form = container.querySelector("#auth-form");
    if (form) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const email = container.querySelector("#auth-email").value;
        const password = container.querySelector("#auth-password").value;
        const nameEl = container.querySelector("#auth-name");
        const name = nameEl ? nameEl.value : "";

        modalState.busy = true;
        modalState.error = "";
        renderModal();

        try {
          if (modalState.tab === "register") {
            const sess = await register({ email, password, name });
            LusoFlow.showToast(t("authRegisteredToast"));
            modalState.open = false;
            modalState.busy = false;
            LusoFlow.render();
            renderModal();
            return sess;
          } else {
            const sess = await login({ email, password });
            LusoFlow.showToast(t("authWelcomeToast", { name: sess.user.name }));
            modalState.open = false;
            modalState.busy = false;
            LusoFlow.render();
            renderModal();
            return sess;
          }
        } catch (err) {
          modalState.busy = false;
          modalState.error = (err && err.message) || t("authErrWrongCreds");
          renderModal();
        }
      });
    }

    const syncBtn = container.querySelector("#auth-sync-now-btn");
    if (syncBtn) {
      syncBtn.addEventListener("click", async () => {
        try {
          await pushProgress(LusoFlow.state);
          LusoFlow.showToast(t("authSyncedToast"));
        } catch (e) {
          modalState.error = e.message;
          renderModal();
        }
      });
    }

    const logoutBtn = container.querySelector("#auth-logout-btn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", async () => {
        await logout();
        LusoFlow.showToast(t("authLoggedOutToast"));
        modalState.open = false;
        LusoFlow.render();
        renderModal();
      });
    }

    container.querySelector("#auth-export-btn").addEventListener("click", exportBackup);
    const importInput = container.querySelector("#auth-import-input");
    container.querySelector("#auth-import-btn").addEventListener("click", () => importInput.click());
    importInput.addEventListener("change", (e) => {
      if (e.target.files && e.target.files[0]) importBackupFile(e.target.files[0]);
    });

    container.querySelector("#sb-save-btn").addEventListener("click", () => {
      const url = container.querySelector("#sb-url-input").value;
      const key = container.querySelector("#sb-key-input").value;
      saveCloudConfig(url, key);
      saveSession(null);
      LusoFlow.showToast(t("authCloudSaved"));
      LusoFlow.render();
      renderModal();
    });

    const clearBtn = container.querySelector("#sb-clear-btn");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        saveCloudConfig("", "");
        saveSession(null);
        LusoFlow.render();
        renderModal();
      });
    }
  }

  let syncDebounce = null;

  LusoFlow.Auth = {
    init() {
      loadSession();
      const backdrop = document.getElementById("auth-modal-backdrop");
      if (backdrop) {
        backdrop.addEventListener("click", (e) => {
          if (e.target === backdrop) LusoFlow.Auth.closeModal();
        });
      }
    },
    getSession() {
      return currentSession;
    },
    isCloudEnabled() {
      return getCloudConfig().enabled;
    },
    openModal(tab = "login") {
      modalState.open = true;
      modalState.tab = tab;
      modalState.error = "";
      renderModal();
    },
    closeModal() {
      modalState.open = false;
      modalState.error = "";
      renderModal();
    },
    scheduleSync(state) {
      if (!currentSession) return;
      if (syncDebounce) clearTimeout(syncDebounce);
      syncDebounce = setTimeout(() => {
        pushProgress(state).catch(() => {});
      }, 400);
    },
    async pullOnLoad() {
      if (!currentSession) return null;
      return await pullProgress();
    },
    // Exposed for automated verification
    _register: register,
    _login: login,
    _logout: logout,
  };
})(window);
