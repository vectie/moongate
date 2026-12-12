let setupLoadGeneration = 0;
let bindingRows = [];
let preferredBindingProvider = null;
const bindingErrors = new Map();
const bindingBusy = new Set();

async function runBindingAction(appType, action) {
  if (bindingBusy.has(appType)) return;
  bindingBusy.add(appType);
  bindingErrors.delete(appType);
  document.querySelectorAll(`[data-binding-row="${appType}"] :is(button,select,input)`).forEach(el => { el.disabled = true; });
  try { await action(appType); }
  catch (error) { bindingErrors.set(appType, error.message || String(error)); }
  finally { bindingBusy.delete(appType); renderBindingRows(bindingRows); }
}

function firstValue(object, keys) {
  if (!object || typeof object !== "object") return null;
  for (const key of keys) {
    if (object[key] != null) return object[key];
  }
  return null;
}

function setupProbeText(probe, keys, fallback) {
  if (!probe.ok) return probe.error;
  const value = firstValue(probe.data, keys);
  if (value == null) return fallback || "Available";
  return stateText(value);
}

function setupProbeGood(probe, keys) {
  if (!probe.ok) return false;
  const value = firstValue(probe.data, keys);
  if (value == null) return keys.length === 0;
  if (typeof value === "boolean") return value;
  if (typeof value === "number") return value > 0;
  if (typeof value === "string") return stateClass(value).includes("good");
  return true;
}

function setSetupState(id, value, good) {
  const node = $(id);
  if (!node) return;
  node.textContent = value;
  node.className = `state ${good ? "good" : "warn"}`;
}

function renderSetupList(id, rows) {
  const target = $(id);
  if (!target) return;
  target.innerHTML = rows
    .map(([label, value, good]) => `
      <div class="setup-row">
        <span>${escapeHtml(label)}</span>
        <strong class="${stateClass(good ? "ok" : value)}">${escapeHtml(value)}</strong>
      </div>
    `)
    .join("");
}

function bindingProviderOptions(row) {
  const custom = sortedProviderRows(row.providers.filter(provider => provider.builtIn !== true));
  if (custom.length === 0) return "";
  const selectedId = row.binding.bound && custom.some(p => (p.id || p.providerId) === row.binding.currentProviderId) ? row.binding.currentProviderId : "";
  const hint = selectedId ? "" : `<option value="" disabled selected>${escapeHtml(uiLabel("Choose provider"))}</option>`;
  return hint + custom
    .map((provider) => {
      const id = firstString(provider, ["id", "providerId"], "");
      const name = firstString(provider, ["name", "providerName"], id);
      const isPaused = provider.enabled === false;
      const selected = id === selectedId ? " selected" : "";
      const disabled = isPaused ? " disabled" : "";
      const suffix = isPaused ? ` (${uiLabel("Paused")})` : "";
      return `<option value="${escapeHtml(id)}" data-i18n-scope="content"${selected}${disabled}>${escapeHtml(name + suffix)}</option>`;
    })
    .join("");
}

// Both saved connections and unsaved choices use the gateway's read-only preview.
function routePreview(next, scope, compact = false, saved = false) {
  if (!next) return "";
  const label = s => escapeHtml(uiLabel(s));
  const source = p => content(p.name) + (p.model && !compact ? " · " + content(p.model) : "") +
    " (" + escapeHtml(billingLabel(p.billing)) + ")";
  const lines = [];
  if (next.policy) {
    lines.push(label("Routing policy active") + (next.candidates?.length ? ": " + next.candidates.map(source).join(", ") : ""));
  }
  if (next.queue) {
    const link = compact ? "" : ` <button type="button" class="button-secondary" data-queue-scope="${escapeHtml(scope)}">${label("Edit order")}</button>`;
    const queue = [next.first, ...(next.backups || [])].filter(Boolean);
    if (queue.length) {
      lines.push(label(next.policy ? "Baseline queue" : "Queue order") + ": " + queue.map(source).join(" → ") + link);
    } else {
      const targets = next.restricted?.map(p => content(p.name) + " (" + escapeHtml(billingLabel(p.billing)) + ")").join(", ");
      lines.push(label(localRouteErrors.get(next.error) || "No eligible provider") + (targets ? ": " + targets : "") + link);
    }
    if (!compact && saved && !next.policy && next.direct && next.error === "moongate_fallback_restricted") {
      const shared = scope === "openclaw" ? `<span class="shared-impact">${label("Affects MoonDesk and MoonClaw")}</span>` : "";
      lines.push(`<button type="button" class="button-secondary" data-direct-scope="${escapeHtml(scope)}" data-provider-id="${escapeHtml(next.direct.id)}">${label("Turn off backup and use")} ${content(next.direct.name)} (${escapeHtml(billingLabel(next.direct.billing))})</button> ${shared}`);
    }
  } else if (next.error && !next.policy) {
    lines.push(label(localRouteErrors.get(next.error) || "No eligible provider"));
  } else if (!next.policy && next.first) {
    lines.push(compact ? escapeHtml(billingLabel(next.first.billing)) : label("First choice") + ": " + source(next.first));
  }
  if (next.over && next.limitMode !== "stop") lines.push(label(next.limitMode === "warn" ? "Limit reached: warning only" : "Limit reached: policy routes only"));
  return lines.join("<br>");
}

function updateChoice(select) {
  const app = select.dataset.bindingProvider;
  const box = select.nextElementSibling;
  const apply = document.querySelector(`[data-binding-action="bind"][data-app="${app}"]`);
  const stage = document.querySelector(`[data-binding-action="stage"][data-app="${app}"]`);
  const pending = !select.preview || select.selectedOptions[0]?.disabled || bindingBusy.has(app);
  const mode = box.querySelector("input:checked")?.value;
  if (apply) {
    apply.hidden = select.sameDefault && !select.preview?.priority;
    apply.disabled = pending || (select.preview.priority && !mode);
    apply.textContent = uiLabel(mode === "promote" ? "Use first" : apply.dataset.label);
  }
  if (stage) stage.disabled = pending || select.sameDefault || (select.preview.priority && mode !== "default");
}

async function previewBinding(select, row) {
  const appType = row.app.id;
  const providerId = select.value;
  const cell = select.nextElementSibling;
  const unchanged = row.binding.bound === true && providerId === row.binding.currentProviderId;
  select.sameDefault = unchanged;
  select.preview = null;
  cell.textContent = "";
  updateChoice(select);
  if (!providerId || select.selectedOptions[0]?.disabled || (unchanged && (!row.binding.next?.queue || select.closest("details:not([open])")))) return;
  cell.textContent = uiLabel("Loading…");
  const result = await safeGetJson(endpoint(endpoints.appBinding, {appType, previewProviderId:providerId}));
  if (!select.isConnected || select.value !== providerId) return;
  const next = select.preview = result.ok ? result.data : null;
  const label = s => escapeHtml(uiLabel(s));
  const scope = row.app.providerAppType || appType;
  if (next?.priority) {
    const option = (mode, title, forecast) => `<label><input type="radio" name="intent-${escapeHtml(appType)}" value="${mode}" ${unchanged ? "checked" : ""}>
      <span><strong>${label(title)}</strong><br>${routePreview(forecast, scope, true)}</span></label>`;
    cell.innerHTML = `<fieldset><legend>${label("Choose what changes")}</legend>
      ${unchanged ? "" : option("default", "Change default only", next)}
      ${option("promote", unchanged ? "Move to first place" : "Change default and use first", next.priority)}
      ${next.queueOrder.includes(providerId) ? "" : label("This adds the account to the backup queue.")}</fieldset>`;
  } else cell.innerHTML = unchanged && next ? "" : routePreview(next, scope, true) || label("Refresh to check routing");
  updateChoice(select);
}

function bindingProviderCell(row) {
  const binding = row.binding;
  if (!binding.installed && row.app.detectionSupported !== false) return "";
  if (binding.bindingMode === "manual") return "";
  if (!binding.installed) return "";
  const options = bindingProviderOptions(row);
  if (!options) {
    return "";
  }
  return `<select data-binding-provider="${escapeHtml(row.app.id)}" aria-label="Provider for ${escapeHtml(row.app.label)}">${options}</select><div class="binding-preview" aria-live="polite"></div>`;
}

function bindingActions(row) {
  const binding = row.binding;
  const app = escapeHtml(row.app.id);
  if (!binding.installed && row.app.detectionSupported !== false) return "";
  if (binding.bindingMode === "manual") {
    return `<button type="button" class="button-secondary" data-binding-action="manual" data-app="${app}">Manual Steps</button>`;
  }
  if (!binding.installed) return "";
  const needsProvider = !row.providers.some(p => p.builtIn !== true);
  const add = `<button type="button" data-binding-action="add-provider" data-app="${app}">Add Provider First</button>`;
  if (!binding.managedBindingFound && needsProvider) return add;
  if (binding.bound === true || binding.bindingState === "stale") {
    const apply = binding.bound || binding.selectionRequired ? "Apply Provider" : "Repair Connection";
    return `<div class="inline-actions">
      ${needsProvider ? add : `<button type="button" data-binding-action="bind" data-label="${apply}" data-app="${app}" disabled>${escapeHtml(uiLabel(apply))}</button>`}
      ${binding.selectionRequired || needsProvider ? "" : `<button type="button" class="button-secondary" data-binding-action="test-provider" data-app="${app}">Review Provider</button>`}
      <details class="local-menu"><summary>${escapeHtml(uiLabel("More"))}</summary>
        <button type="button" class="button-secondary" data-binding-action="stage" data-app="${app}">Stage change</button>
        <button type="button" class="button-secondary" data-binding-action="verify" data-app="${app}">Verify</button>
        <button type="button" class="danger-ghost" data-binding-action="unbind" data-app="${app}">${escapeHtml(uiLabel(bindingTarget(row) === "moon-workspace" ? "Disconnect workspace" : "Disconnect"))}</button>
      </details>
    </div>`;
  }
  if (!row.providers.some(provider => provider.builtIn !== true && provider.enabled !== false)) {
    return `<button type="button" class="button-secondary" data-binding-action="test-provider" data-app="${app}">Review Provider</button>`;
  }
  return `<div class="inline-actions">
      <button type="button" data-binding-action="bind" data-label="Connect App" data-app="${app}">${escapeHtml(uiLabel("Connect App"))}</button>
    <details class="local-menu"><summary>${escapeHtml(uiLabel("More"))}</summary>
      <button type="button" class="button-secondary" data-binding-action="stage" data-app="${app}">Stage change</button>
      <button type="button" class="button-secondary" data-binding-action="verify" data-app="${app}">Verify</button>
    </details>
  </div>`;
}

function connectionGraphRoute(app) {
  return { label: app.routeLabel || "Local AI route", path: app.routePath || "MoonGate local API" };
}

function connectionGraphTestState(provider, providerAppType) {
  const providerId = firstString(provider, ["id", "providerId"], "");
  const latest = savedProviderTestResult(provider, providerAppType, providerId);
  if (latest) {
    const passed = latest.networkRequestPerformed === true && latest.success === true;
    return {
      passed,
      tone: passed ? "good" : "bad",
      label: passed ? "Tested: passed" : "Tested: failed",
    };
  }
  return { passed: false, tone: "warn", label: "Not tested" };
}

function renderConnectionGraph(rows) {
  const target = $("connection-graph-routes");
  const expanded = new Set(Array.from(target.querySelectorAll("details[open]"), el => el.dataset.graphSection));
  const label = value => escapeHtml(uiLabel(value));
  target.innerHTML = connectionSections(rows, ({row, names, states, group, absent}) => {
    const facts = connectionFacts(row);
    const {state, selected, first, sent, next, scope} = facts;
    const app = escapeHtml(row.app.id);
    const status = group.length > 1 ? group.map((r,i) => content(r.app.label) + ": " + label(states[i].label)).join("<br>") : label(states[0].label);
    if (absent) return `<div class="absent-app">${content(names)}<span>${status}</span></div>`;
    const candidates = row.providers.filter(p => !p.builtIn || selected?.id === p.id);
    const account = p => {
      const test = connectionGraphTestState(p, scope);
      const proof = [p.enabled === false ? "Provider paused" : "Available for routing", test.label];
      return `<button type="button" class="account-link" data-account="${escapeHtml(p.id)}" data-scope="${escapeHtml(scope)}">
        ${providerCaption(p)}<small>${proof.map(label).join(" · ")}</small></button>`;
    };
    const line = (solid, observed) => `<span aria-hidden="true" class="route-line${solid ? " solid" : ""}${observed ? " observed" : ""}"></span>`;
    const route = connectionGraphRoute(row.app);
    const open = expanded.has(app) ? "open" : "";
    const firstId = first?.id;
    const lastId = sent?.providerId;
    const shown = new Set([selected?.id, firstId, lastId].filter(Boolean));
    const others = candidates.filter(p => !shown.has(p.id));
    const flags = id => [id === selected?.id && "Default provider", id === firstId && firstId !== selected?.id && "First choice", id === lastId && "Last sent to"].filter(Boolean);
    const paths = [...shown].map(id => {
      const p = candidates.find(item => item.id === id);
      const receiving = id === lastId;
      return `<div class="route-end${receiving ? " observed" : ""}">
        ${line(id === selected?.id || receiving, receiving)}
        <div><small>${flags(id).map(label).join(" · ")}</small>
        ${p ? account(p) : content(receiving ? sent.providerName || lastId : first.name)}
        ${receiving ? `<small>${content(sent.sentModel || sent.model)} · ${content(routeTime(sent))}</small>` : ""}
        </div></div>`;
    }).join("");
    return `<section class="route-map">
      <div class="route-lane">
        <button type="button" class="app-link" data-connection="${app}">${group.length > 1 ? status : content(names) + "<small>" + status + "</small>"}</button>
        ${line(!!selected, !!sent)}
        <div class="route-middle"><strong>MoonGate</strong><small>${label(next?.policy ? "Routing policy active" : route.label)}</small>
          ${states.some(item => item.section === "attention") && selected ? `<button class="text-action" data-connection="${app}">${label("Review connection")}</button>` : ""}
        </div>
        <div>${paths || `<div class="route-end">${line(false,false)}<button class="text-action" data-connection="${app}">${label(row.binding.bindingMode === "manual" ? "Manual setup" : "Review connection")}</button></div>`}</div>
      </div>
      ${priorityNotice(facts)}
      ${next?.error && !next.policy ? `<p class="route-issue">${label(localRouteErrors.get(next.error) || "No eligible provider")}</p>` : ""}
      <details class="graph-detail" data-graph-section="${app}" ${open}>
        <summary>${label("Connection details")}</summary><code>${content(route.path)}</code>
        ${next ? `<p>${routePreview(next, scope, false, true)}</p>` : ""}
        ${others.length ? `<p>${label("Other saved providers")}</p>${others.map(account).join("")}` : ""}
      </details>
    </section>`;
  }, expandedGroups(target));
}

function bindingTarget(row) {
  return row.binding.bindingTarget || row.app.id;
}

function bindingGroups(rows) {
  const groups = new Map();
  for (const row of rows) {
    const key = bindingTarget(row);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(row);
  }
  return [...groups.values()];
}

function bindingSummary(row, state) {
  const {binding} = row;

  const drift = binding.bindingState === "stale" && binding.configuredUrl !== binding.expectedUrl
    ? `<small>${escapeHtml(uiLabel("Actual address"))}: ${content(binding.configuredUrl || uiLabel("Unknown"))}</small>
       <small>${escapeHtml(uiLabel("Expected address"))}: ${content(binding.expectedUrl || uiLabel("Unknown"))}</small>` : "";
  const models = binding.modelDrift;
  const mismatch = models && binding.bindingState === "stale"
    ? `<small>${escapeHtml(uiLabel("App model"))}: ${content(models.configured)}</small>
       <small>${escapeHtml(uiLabel("Gateway model"))}: ${content(models.expected)}</small>` : "";
  const label = ["setup", "manual", "other"].includes(state.section) ? "" :
    `<span class="app-status ${state.tone}">${escapeHtml(uiLabel(state.label))}</span>`;
  return `<div class="app-health"><h3>${content(row.app.label)}</h3>${label}${drift}${mismatch}</div>`;
}

function sharedBindingDetails(group) {
  const detail = group.map(({app, binding, warning}) => {
    const checks = [binding.installed ? "Installed" : "Not installed"];
    if (binding.serviceConfigured != null) checks.push(binding.serviceConfigured ? "Service configured" : "Service not configured");
    if (binding.workspaceInitialized != null) checks.push(binding.workspaceInitialized ? "Workspace initialized" : "Workspace not initialized");
    if (binding.takeoverEnabled != null) checks.push(binding.takeoverEnabled ? "Routing enabled" : "Routing disabled");
    return `<small>${content(app.label)}: ${escapeHtml((warning ? ["Connection unavailable"] : checks).map(uiLabel).join(" · "))}</small>`;
  }).join("");
  return `<details class="binding-impact"><summary>${escapeHtml(uiLabel("Switching or disconnecting affects both apps."))}</summary>
    ${detail}<small>${escapeHtml(uiLabel("Changes the shared provider entry. Codex settings stay unchanged."))}</small></details>`;
}

function connectionRecovery({selected, state, next, scope}, app) {
  if (!selected) return "";
  if (!state.enabled) return `<button class="button-secondary recover" data-binding-action="resume" data-app="${app}">${escapeHtml(uiLabel("Resume provider"))}</button>`;
  return next?.error === "moongate_provider_quota_exhausted"
    ? `<button class="button-secondary recover" data-account="${escapeHtml(selected.id)}" data-scope="${escapeHtml(scope)}">${escapeHtml(uiLabel("View limits"))}</button>` : "";
}

function activityDisclosure(row, scope, states) {
  const shared = scope === "openclaw";
  const latest = row.activity?.latest;
  const label = s => escapeHtml(uiLabel(s));
  const detail = recentActivity(row.activity);
  if (!detail) return `<small>${label("Send a message in the app to verify delivery.")}</small>`;
  const summary = label(shared ? "Shared activity" : "Activity") +
    (latest ? ": " + [unsentRoute(latest)?.name || latest.providerName, requestResult(latest), routeTime(latest)].filter(Boolean).map(content).join(" · ") : "");
  return `<details class="activity-proof" ${states.some(s => s.tone === "bad") ? "open" : ""}>
    <summary>${summary}</summary>${detail}</details>`;
}

function renderBindingRows(rows) {
  const selections = new Map(Array.from(document.querySelectorAll('[data-binding-provider]'))
    .filter(el => !el.selectedOptions[0]?.defaultSelected).map(el => [el.dataset.bindingProvider, el.value]));
  bindingRows = rows.slice().sort((left, right) => {
    const byPriority = Number(left.app.priority ?? 100) - Number(right.app.priority ?? 100);
    if (byPriority !== 0) return byPriority;
    if (left.binding.installed !== right.binding.installed) return left.binding.installed ? -1 : 1;
    if (left.binding.bound !== right.binding.bound) return left.binding.bound ? -1 : 1;
    return left.app.label.localeCompare(right.app.label);
  });
  const target = $("binding-rows");
  if (!target) return;
  const open = new Set(Array.from(target.querySelectorAll("[data-binding-row] .switch-account[open]"), el => el.closest("[data-binding-row]").dataset.bindingRow));
  target.innerHTML = connectionSections(bindingRows, ({row, group, names, states, absent}) => {
    const facts = connectionFacts(row);
    const {selected, state, first, next, scope} = facts;
    const app = escapeHtml(row.app.id);
    if (absent) return `<div class="absent-app">${content(names)}<span>${escapeHtml(uiLabel("Not detected"))}</span></div>`;
    const status = group.map((item,i) => bindingSummary(item,states[i])).join("");
    const choice = bindingProviderCell(row);
    const editing = preferredBindingProvider?.scope === scope ||
      (selections.has(row.app.id) && selections.get(row.app.id) !== selected?.id) || open.has(row.app.id);
    const label = s => escapeHtml(uiLabel(s));
    const editOrder = next?.queue && !next.error && !next.policy && !next.over
      ? `<button type="button" class="text-action" data-queue-scope="${escapeHtml(scope)}">${label("Edit order")}</button>` : "";
    const controls = row.binding.workspaceInitialized === false && row.binding.installed
      ? `<code>moonclaw onboard init</code>` : choice + bindingActions(row) + editOrder;
    const error = bindingErrors.get(row.app.id);
    const manage = row.warning ? `<button class="button-secondary" data-refresh>${label("Refresh")}</button>` : selected
      ? `<details class="switch-account" ${editing ? "open" : ""}><summary>${label("Change provider")}</summary><div>${controls}${group.length > 1 ? sharedBindingDetails(group) : ""}</div></details>`
      : controls;
    const forecast = next?.policy || next?.over || (next?.error && state.enabled)
      ? routePreview(next, scope, false, true) : "";
    return `<section data-binding-row="${app}" class="connection-item">
      <div class="connection-name">${status}</div>
      <div class="connection-controls">${manage}</div>
      ${selected ? `<div class="connection-facts">
        <div><span>${label("Default provider")}</span><button class="text-action" data-account="${escapeHtml(selected.id)}" data-scope="${escapeHtml(scope)}">${providerCaption(selected)}</button></div>
        ${facts.different ? `<div><span>${label("First choice")}</span><strong>${providerCaption(first)}</strong></div>` : ""}
        ${priorityNotice(facts)}
        ${forecast ? `<div class="forecast">${forecast}</div>` : ""}
      </div>` : ""}
      ${connectionRecovery(facts, app)}
      ${error ? `<p class="route-issue">${escapeHtml(uiLabel(error))}</p>` : ""}
      ${selected ? activityDisclosure(row, scope, states) : ""}
      ${group.length > 1 && !selected ? sharedBindingDetails(group) : ""}
    </section>`;
  }, expandedGroups(target));
  for (const select of document.querySelectorAll('[data-binding-provider]')) {
    const row = bindingRows.find(row => row.app.id === select.dataset.bindingProvider);
    const previous = preferredBindingProvider?.scope === (row?.app.providerAppType || row?.app.id)
      ? preferredBindingProvider.id : selections.get(select.dataset.bindingProvider);
    if (previous && Array.from(select.options).some(option => option.value === previous && !option.disabled)) select.value = previous;
    if (row) previewBinding(select, row).catch(showError);
    if (preferredBindingProvider?.focus && preferredBindingProvider.scope === (row?.app.providerAppType || row?.app.id)) {
      select.focus();
    }
  }
  preferredBindingProvider = null;
  for (const app of bindingBusy) document.querySelectorAll(`[data-binding-row="${app}"] button`).forEach(button => { button.disabled = true; });
  text("binding-status", "");
  $("binding-status").hidden = true;
  renderBindingPlan();
}

// Only expand diagnostic counts on demand. Never use the number of supported apps.
async function loadConnectionSummary() {
  const rows = await Promise.all(frameworkApps.map(loadBindingRow));
  const unavailable = rows.some(row => row.warning);
  const scopes = new Map(rows.map(row => [row.app.providerAppType || row.app.id, row.providers]));
  const saved = [...scopes.values()].flat().filter(p => !p.builtIn);
  const verified = rows.filter(row => connectionFacts(row).selected);
  text("framework-total", unavailable ? uiLabel("Unavailable") : compact(verified.length));
  text("framework-detail", uiLabel("Verified app bindings"));
  mergeReadinessState({providerCount: unavailable ? null : saved.length, frameworkErrorCount: 0});
  return {warningCount:unavailable ? 1 : 0};
}

async function loadBindingRow(app) {
  const providerAppType = app.providerAppType || app.id;
  const [bindingProbe, providerProbe] = await Promise.all([
    safeGetJson(endpoint(endpoints.appBinding, { appType: app.id })),
    sharedGetJson(endpoint(endpoints.providerCreate, { appType: providerAppType })),
  ]);
  const binding = bindingProbe.ok
    ? bindingProbe.data
    : {
        appType: app.id,
        installed: false,
        bound: false,
        bindingMode: "manual",
        bindingState: "unavailable",
        detectionError: bindingProbe.error,
      };
  return {
    app,
    binding,
    providers: providerProbe.ok ? objectRows(providerProbe.data) : [],
    warning: !bindingProbe.ok || !providerProbe.ok,
  };
}

async function loadSetupStatus({graph = false} = {}) {
  const rows = await Promise.all(frameworkApps.map(async app => {
    const row = await loadBindingRow(app);
    const {scope, selected} = connectionFacts(row);
    if (selected) {
      const probe = await sharedGetJson(endpoint(endpoints.usageLogs, {view: "activity", appType: scope, providerId: selected.id}));
      row.activity = probe.ok ? probe.data : {failed:true};
    }
    return row;
  }));
  if (graph) {
    bindingRows = rows;
    renderConnectionGraph(rows);
  } else renderBindingRows(rows);
  return { warningCount: rows.some(row => row.warning || row.activity?.failed) ? 1 : 0 };
}

async function loadSetupDetails() {
  const generation = ++setupLoadGeneration;
  const authProviders = [
    ["Codex OAuth", "codex_oauth"],
    ["GitHub Copilot", "github_copilot"],
  ];
  const [runtimeProbe, proxyRunningProbe, mcpProbe, pluginProbe, pluginAppliedProbe, settingsProbe, authRows, rows] = await Promise.all([
    safeGetJson(endpoints.portableMode),
    safeGetJson(endpoints.proxyRunning),
    safeGetJson(endpoints.mcpServers),
    safeGetJson(endpoints.pluginClaudeStatus),
    safeGetJson(endpoints.pluginClaudeApplied),
    safeGetJson(endpoints.settings),
    Promise.all(authProviders.map(async ([label, provider]) => ({
      label,
      probe: await safeGetJson(endpoint(endpoints.authStatus, { authProvider: provider })),
    }))),
    Promise.resolve(bindingRows),
  ]);
  if (generation !== setupLoadGeneration) return { warningCount: 0, stale: true };

  const authenticated = authRows.filter((row) => setupProbeGood(row.probe, ["authenticated", "hasAccount", "loggedIn"])).length;
  setSetupState("setup-auth-state", authenticated > 0 ? `${authenticated} active` : "No accounts", authenticated > 0);
  renderSetupList("setup-auth-rows", authRows.map((row) => [
    row.label,
    setupProbeText(row.probe, ["authenticated", "hasAccount", "loggedIn", "status"], "No account"),
    setupProbeGood(row.probe, ["authenticated", "hasAccount", "loggedIn", "status"]),
  ]));

  const proxyRunning = proxyRunningProbe.ok && proxyRunningProbe.data === true;
  setSetupState("setup-runtime-state", proxyRunning ? "Running" : "Stopped", proxyRunning);
  renderSetupList("setup-runtime-rows", [
    ["Local request gateway", proxyRunningProbe.ok ? (proxyRunning ? "Running" : "Stopped") : proxyRunningProbe.error, proxyRunning],
    ["Portable storage (advanced)", setupProbeText(runtimeProbe, [], runtimeProbe.ok ? stateText(runtimeProbe.data) : "Unavailable"), runtimeProbe.ok],
    ["MoonGate settings", settingsProbe.ok ? "Loaded" : settingsProbe.error, settingsProbe.ok],
  ]);

  const mcpCount = mcpProbe.ok ? recordCount(mcpProbe.data, ["servers", "items"]) : 0;
  const pluginReady = setupProbeGood(pluginProbe, ["exists"]) || (pluginAppliedProbe.ok && pluginAppliedProbe.data === true);
  setSetupState("setup-mcp-state", mcpCount > 0 || pluginReady ? "Detected" : "None", mcpCount > 0 || pluginReady);
  renderSetupList("setup-mcp-rows", [
    ["MCP connections", mcpProbe.ok ? `${mcpCount} configured` : mcpProbe.error, mcpCount > 0],
    ["Claude extension file", setupProbeText(pluginProbe, ["exists"], "Unavailable"), setupProbeGood(pluginProbe, ["exists"])],
    ["Claude extension active", pluginAppliedProbe.ok ? stateText(pluginAppliedProbe.data) : pluginAppliedProbe.error, pluginAppliedProbe.data === true],
  ]);

  return {
    warningCount:
      rows.some((row) => row.warning) ||
      [runtimeProbe, proxyRunningProbe, mcpProbe, pluginProbe, pluginAppliedProbe, settingsProbe].some((probe) => !probe.ok) ||
      authRows.some((row) => !row.probe.ok)
        ? 1
        : 0,
  };
}

function selectedBindingProvider(appType) {
  return document.querySelector(`[data-binding-provider="${appType}"]`)?.value || "";
}

async function changeBinding(appType, disconnect) {
  if (bindingPlanBusy) throw new Error("Wait for the binding plan to finish");
  const row = bindingRows.find(r => r.app.id === appType);
  if (!row) throw new Error("Refresh the app list first");
  const target = bindingTarget(row);
  if (bindingPlan.some(p => p.target === target && p.status === "uncertain")) throw new Error("Reconcile the uncertain change before changing this app");
  const providerId = selectedBindingProvider(appType);
  if (!disconnect && !providerId) throw new Error("Choose a provider before connecting the app");
  const choice = document.querySelector(`[data-binding-provider="${appType}"]`);
  const mode = choice?.nextElementSibling?.querySelector("input:checked")?.value;
  const promote = !disconnect && mode === "promote";
  if (!disconnect && choice?.preview?.priority && !mode) throw new Error(uiLabel("Choose what changes"));
  try {
    if (disconnect) {
      await deleteJson(endpoints.appBinding, { appType });
      const select = document.querySelector(`[data-binding-provider="${appType}"]`);
      if (select) select.value = "";
    }
    else await postJson(endpoints.appBinding, promote
      ? {appType, providerId, promote, priorityOnly:choice.sameDefault, preview:choice.preview} : {appType, providerId});
  } finally {
    invalidateSharedReads();
    await refresh();
  }
  const current = bindingRows.find(r => r.app.id === appType);
  if (!current || current.warning || (disconnect
    ? current.binding.bound || current.binding.managedBindingFound
    : current.binding.bindingState !== "bound" || current.binding.currentProviderId !== providerId ||
      (promote && current.binding.queueHead !== providerId))) {
    throw new Error(uiLabel("Could not verify the change. Check the app configuration."));
  }
  showToast(uiLabel(disconnect ? "Disconnected" : "Configuration verified"));
}

async function bindApp(appType) { await changeBinding(appType, false); }
async function unbindApp(appType) { await changeBinding(appType, true); }

async function resumeProvider(appType) {
  const row = bindingRows.find(r => r.app.id === appType);
  const id = row?.binding.currentProviderId;
  if (!id) throw new Error(uiLabel("Choose a default provider"));
  try {
    await postJson(endpoints.providerUpdate, {appType: row.app.providerAppType || appType, resumeProviderId: id});
  } catch (error) {
    if (error.message === "provider_selection_changed") throw new Error(uiLabel("The default changed. Check the app connection."));
    throw error;
  } finally {
    invalidateSharedReads();
    await refresh();
  }
}

async function verifyBinding(appType) {
  await loadSetupStatus();
  const row = bindingRows.find(r => r.app.id === appType);
  if (!row || row.warning) throw new Error(uiLabel("Connection unavailable"));
  showToast(uiLabel(row.binding.bindingState === "bound" ? "Configuration verified" : "Not connected"));
}

// A local staged plan changes only existing app bindings after explicit Apply.
// It is not an atomic backend transaction; each exact app is re-read before write.
let bindingPlan = [];
let bindingPlanBusy = false;
function bindingPlanIdentity(row, providerId) {
  const matches = row.providers.filter(p => firstString(p, ["id", "providerId"], "") === providerId);
  if (row.warning || row.binding.installed !== true || row.binding.bindingMode === "manual" ||
      matches.length !== 1 || matches[0].enabled === false || matches[0].builtIn === true) {
    throw new Error("App or selected provider unavailable; refresh and review again");
  }
  const p = matches[0];
  // Never copy credential fields into the plan or its visible preview.
  return JSON.stringify({app: row.app.id, target: bindingTarget(row), installed: row.binding.installed,
    address: row.binding.configuredUrl, expected: row.binding.expectedUrl,
    service: row.binding.serviceConfigured, workspace: row.binding.workspaceInitialized, takeover: row.binding.takeoverEnabled,
    bound: row.binding.bound === true, mode: row.binding.bindingMode,
    state: row.binding.bindingState, current: row.binding.currentProviderId || "",
    provider: providerId, endpoint: p.baseUrl || "", format: p.apiFormat || "",
    models: p.modelMapping || {}, enabled: p.enabled !== false, revision:p.routeRevision,
    billing:p.settingsConfig?.billingSource, daily:p.settingsConfig?.limitDailyUsd, monthly:p.settingsConfig?.limitMonthlyUsd,
    enforcement:p.settingsConfig?.limitMode, next:row.binding.next});
}
function stageBindingChange(appType) {
  if (bindingPlanBusy) throw new Error("Wait for the binding plan to finish");
  const row = bindingRows.find(r => r.app.id === appType);
  if (!row) throw new Error("Refresh the app list first");
  const providerId = selectedBindingProvider(appType);
  if (!providerId) throw new Error("Choose a provider first");
  const target = bindingTarget(row);
  const existing = bindingPlan.find(p => p.target === target);
  if (existing?.status === "uncertain") throw new Error("Reconcile the uncertain change before replacing it");
  const identity = bindingPlanIdentity(row, providerId);
  if (row.binding.bound === true && row.binding.currentProviderId === providerId) {
    throw new Error("This app already uses that provider");
  }
  if (existing?.status === "staged" && existing.app.id !== appType) {
    if (existing.providerId !== providerId) throw new Error(uiLabel("This workspace already has a different staged provider."));
    if (appType !== "moondesk") return;
  }
  bindingPlan = bindingPlan.filter(p => p.target !== target);
  const affected = bindingRows.filter(r => bindingTarget(r) === target).map(r => r.app.label).join(" + ");
  bindingPlan.push({app: {...row.app}, target, affected, providerId, before: row.binding.bound ? row.binding.currentProviderId : uiLabel("Not connected"),
    identity, status: "staged", note: "Awaiting explicit Apply"});
  renderBindingPlan();
}
function discardBindingPlan() {
  if (bindingPlanBusy) return;
  // Uncertain changes need a read before they may be staged again.
  bindingPlan = bindingPlan.filter(p => p.status === "uncertain");
  renderBindingPlan();
}
async function applyBindingPlan() {
  if (bindingPlanBusy || bindingPlan.some(p => p.status === "uncertain")) return;
  bindingPlanBusy = true;
  renderBindingPlan();
  try {
    for (const change of bindingPlan) {
      if (change.status !== "staged") continue;
      const fresh = await loadBindingRow(change.app);
      if (bindingPlanIdentity(fresh, change.providerId) !== change.identity) {
        change.status = "stale"; change.note = "Configuration changed; refresh and stage again";
        break;
      }
      change.status = "uncertain";
      change.note = "Write attempted; read configuration before any retry";
      renderBindingPlan();
      try {
        await postJson(endpoints.appBinding, {appType: change.app.id, providerId: change.providerId});
        const verified = await loadBindingRow(change.app);
        if (verified.warning || verified.binding.bound !== true || verified.binding.currentProviderId !== change.providerId) {
          throw new Error("Binding did not verify");
        }
        change.status = "applied"; change.note = "Configuration verified; provider availability not tested";
      } catch (_) { break; }
    }
  } catch (_) {
    const pending = bindingPlan.find(p => p.status === "staged");
    if (pending) { pending.status = "stale"; pending.note = "Could not recheck configuration; refresh and stage again"; }
  } finally {
    bindingPlanBusy = false;
    renderBindingPlan();
    await refresh();
  }
}
async function reconcileBindingPlan() {
  if (bindingPlanBusy) return;
  bindingPlanBusy = true;
  renderBindingPlan();
  try {
    for (const change of bindingPlan.filter(p => p.status === "uncertain")) {
      const fresh = await loadBindingRow(change.app);
      if (fresh.warning) continue;
      if (fresh.binding.bound === true && fresh.binding.currentProviderId === change.providerId) {
        change.status = "applied"; change.note = "Read-back verified configuration; no second write";
      } else {
        change.status = "stale"; change.note = "Read-back differs; refresh and explicitly stage a new change";
      }
    }
  } finally { bindingPlanBusy = false; renderBindingPlan(); await refresh(); }
}
function renderBindingPlan() {
  let panel = $("binding-change-plan");
  if (!panel) return;
  panel.hidden = bindingPlan.length === 0;
  panel.innerHTML = `<h3>Staged app connections</h3><p>Apply writes each app configuration in order, stopping at the first problem. No automatic rollback.</p>`;
  for (const c of bindingPlan) {
    const row = document.createElement("p");
    row.textContent = `${c.affected}: ${c.before} → ${c.providerId} · ${uiLabel(c.status)} · ${uiLabel(c.note)}`;
    panel.appendChild(row);
  }
  for (const [label, action, enabled] of [
    ["Apply staged changes", applyBindingPlan, bindingPlan.some(p => p.status === "staged") && !bindingPlan.some(p => p.status === "uncertain")],
    ["Reconcile uncertain changes", reconcileBindingPlan, bindingPlan.some(p => p.status === "uncertain")],
    ["Discard reviewed plan", discardBindingPlan, bindingPlan.length > 0],
  ]) {
    const button = document.createElement("button");
    button.type = "button"; button.textContent = label; button.disabled = bindingPlanBusy || !enabled;
    button.onclick = () => Promise.resolve(action()).catch(showError);
    panel.appendChild(button);
  }
}
