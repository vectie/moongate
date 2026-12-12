function readShellJson(name, fallback) {
  const shell = document.querySelector(`[data-${name}]`);
  const raw = shell ? shell.getAttribute(`data-${name}`) : "";
  if (!raw) return fallback;
  try {
    return JSON.parse(raw);
  } catch (_error) {
    return fallback;
  }
}

const endpoints = readShellJson("moongate-endpoints", {});

function readReadinessCards() {
  const parsed = readShellJson("moongate-readiness-cards", []);
  if (!Array.isArray(parsed)) return [];
  return parsed
    .filter((card) => card && typeof card.id === "string" && typeof card.label === "string")
    .map((card) => ({
      id: card.id,
      label: card.label,
      ready: typeof card.ready === "string" ? card.ready : "Ready",
      waiting: typeof card.waiting === "string" ? card.waiting : "Needs attention",
      target: typeof card.target === "string" ? card.target : "#overview",
    }));
}

function readFrameworkApps() {
  const parsed = readShellJson("moongate-framework-apps", []);
  if (!Array.isArray(parsed)) return [];
  return parsed
    .filter((app) => app && typeof app.id === "string" && typeof app.label === "string")
    .map((app) => ({
      id: app.id,
      label: app.label,
      mode: app.mode === "additive" ? "additive" : "single",
      desktop: app.desktop === true,
      providerAppType: typeof app.providerAppType === "string" ? app.providerAppType : "",
      priority: Number.isFinite(app.priority) ? app.priority : 100,
      routePath: app.routePath,
      routeLabel: app.routeLabel,
      bindingMode: app.bindingMode,
      detectionSupported: app.detectionSupported !== false,
    }));
}

const readinessCards = readReadinessCards();
const frameworkApps = readFrameworkApps();

// Provider/request scopes can be shared by multiple apps. Do not imply that
// selecting the shared scope identifies which Moon app produced a request.
function providerScopes() {
  const scopes = new Map();
  for (const app of frameworkApps.slice().sort((a, b) => a.priority - b.priority)) {
    const id = app.providerAppType || app.id;
    if (!scopes.has(id)) scopes.set(id, {id, label: id === "openclaw" ? "Moon apps (shared)" : app.label});
  }
  return Array.from(scopes.values());
}

function scopeOptions({all = false, unknown = false} = {}) {
  return [
    ...(all ? [{id: "", label: "All apps"}] : []),
    ...providerScopes(),
    ...(unknown ? [{id: "unknown", label: "Unknown app"}] : []),
  ].map(row => `<option value="${escapeHtml(row.id)}">${escapeHtml(uiLabel(row.label))}</option>`).join("");
}

const $ = (id) => document.getElementById(id);

let controlTokenPromise = null;

function acquireControlToken() {
  if (!controlTokenPromise) {
    controlTokenPromise = fetch("/control/bootstrap", {
      headers: { Accept: "application/json" },
    })
      .then((response) => {
        if (!response.ok) throw new Error(`control bootstrap returned ${response.status}`);
        return response.json();
      })
      .then((payload) => {
        if (!payload || typeof payload.token !== "string" || payload.token.trim() === "") {
          throw new Error("control bootstrap did not return a control token");
        }
        return payload.token;
      })
      .catch((error) => {
        // Share each attempt, but let the next user request recover from failure.
        controlTokenPromise = null;
        if (typeof invalidateCohortComparison === "function") invalidateCohortComparison("Control authentication changed; capture again");
        throw error;
      });
  }
  return controlTokenPromise;
}

function text(id, value) {
  const node = $(id);
  if (node) node.textContent = value == null || value === "" ? "-" : String(value);
}

async function controlJson(path, method, body, retryRead = true, round = null) {
  const session = acquireControlToken();
  const headers = { Accept: "application/json", "X-MoonGate-Control-Token": await session };
  if (round) headers["X-MoonGate-Round"] = round;
  if (method !== "GET") headers["Content-Type"] = "application/json";
  const response = await fetch(path, {
    method, headers, body: body == null ? undefined : JSON.stringify(body),
  });
  if (response.ok && method === "GET") return response.json();
  const raw = await response.text();
  if (response.ok) return raw ? JSON.parse(raw) : null;
  let payload;
  try { payload = JSON.parse(raw); } catch (_) { /* plain error below */ }
  if (response.status === 401 && payload?.error?.code === "moongate_control_auth_required") {
    if (session === controlTokenPromise) {
      controlTokenPromise = null;
      invalidateSharedReads();
      if (typeof providerTestResults !== "undefined") providerTestResults.clear();
      if (typeof invalidateCohortComparison === "function") invalidateCohortComparison("Control authentication changed; capture again");
    }
    // A replacement gateway can invalidate a tab's control token. Never replay
    // a write, or retry a provider's own authentication error.
    if (method === "GET" && retryRead) return controlJson(path, method, body, false, round);
  }
  const detail = payload ? firstString(payload, ["message", "error", "detail", "reason"], "") : raw.trim().slice(0, 240);
  throw new Error(detail || `${path} returned ${response.status}`);
}

function getJson(path) { return controlJson(path, "GET"); }
function postJson(path, body) { return controlJson(path, "POST", body); }
function deleteJson(path, body) { return controlJson(path, "DELETE", body); }

async function safeGetJson(path) {
  try {
    return { ok: true, data: await getJson(path) };
  } catch (error) {
    return { ok: false, error: error && error.message ? error.message : String(error) };
  }
}

// Share reads within one refresh; mutations invalidate the affected snapshot.
const sharedReads = new Map();
function sharedGetJson(path) {
  if (!sharedReads.has(path)) sharedReads.set(path, safeGetJson(path));
  return sharedReads.get(path);
}
function invalidateSharedReads() { sharedReads.clear(); }

function uiLabel(value) {
  return window.MoonSuiteI18n?.label?.(value) || value;
}

function content(value) {
  return `<span data-i18n-scope="content">${escapeHtml(value)}</span>`;
}

function actionIcon(action, label, attrs = "") {
  return `<button type="button" class="icon-button button-secondary" title="${escapeHtml(uiLabel(label))}" aria-label="${escapeHtml(uiLabel(label))}" ${attrs}><img src="/assets/nav/${action}.svg" alt="" aria-hidden="true"></button>`;
}

function endpoint(path, params) {
  const url = new URL(path, window.location.origin);
  for (const [key, value] of Object.entries(params || {})) {
    if (value != null && value !== "") url.searchParams.set(key, String(value));
  }
  return `${url.pathname}${url.search}`;
}

function number(value) {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return 0;
}

function money(value) {
  return `$${number(value).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  })}`;
}

function compact(value) {
  return number(value).toLocaleString(undefined, { maximumFractionDigits: 1 });
}

function percent(value) {
  return `${(number(value) * 100).toLocaleString(undefined, { maximumFractionDigits: 1 })}%`;
}

function arrayFrom(value, keys) {
  if (Array.isArray(value)) return value;
  if (!value || typeof value !== "object") return [];
  for (const key of keys) {
    if (Array.isArray(value[key])) return value[key];
  }
  return [];
}

function objectRows(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return [];
  return Object.entries(value).map(([id, row]) => ({
    id,
    ...(row && typeof row === "object" ? row : {}),
  }));
}

function recordCount(value, keys) {
  if (Array.isArray(value)) return value.length;
  if (!value || typeof value !== "object") return 0;
  for (const key of keys || []) {
    if (Array.isArray(value[key])) return value[key].length;
    if (value[key] && typeof value[key] === "object") return Object.keys(value[key]).length;
  }
  return Object.keys(value).length;
}

function firstString(object, keys, fallback = "-") {
  if (!object || typeof object !== "object") return fallback;
  for (const key of keys) {
    const value = object[key];
    if (typeof value === "string" && value.trim() !== "") return value;
    if (typeof value === "number" || typeof value === "boolean") return String(value);
  }
  return fallback;
}

function stateClass(value) {
  const lower = String(value || "").trim().toLowerCase();
  const badTokens = ["unhealthy", "failed", "failure", "error", "invalid", "denied"];
  if (badTokens.some((token) => lower === token || lower.startsWith(`${token}:`) || lower.startsWith(`${token} `))) {
    return "state bad";
  }
  const warnTokens = ["unknown", "unavailable", "disabled", "false", "off", "not configured", "no account", "missing"];
  if (!lower || warnTokens.some((token) => lower === token || lower.startsWith(`${token}:`) || lower.startsWith(`${token} `))) {
    return "state warn";
  }
  const goodTokens = ["healthy", "running", "ready", "configured", "authenticated", "enabled", "available", "ok", "true", "closed"];
  if (goodTokens.some((token) => lower === token || lower.startsWith(`${token}:`) || lower.startsWith(`${token} `))) {
    return "state good";
  }
  if (lower === "open" || lower.startsWith("open:") || lower.startsWith("open ")) {
    return "state bad";
  }
  return "state warn";
}

function stateText(value) {
  if (value == null || value === "") return "Unknown";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  return String(value);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
