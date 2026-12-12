let setupLoadGeneration = 0;
let bindingRows = [];
let preferredBindingProvider = null;
const bindingErrors = new Map();
const bindingBusy = new Set();

async function runBindingAction(appType, action) {
  if (bindingBusy.has(appType)) return;
  bindingBusy.add(appType);
  bindingErrors.delete(appType);
  renderBindingRows(bindingRows);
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
  const custom = row.providers.filter((provider) => provider.builtIn !== true);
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

async function previewBinding(select, row) {
  const appType = row.app.id;
  const providerId = select.value;
  const cell = select.nextElementSibling;
  const apply = document.querySelector(`[data-binding-action="bind"][data-app="${appType}"]`);
  const stage = document.querySelector(`[data-binding-action="stage"][data-app="${appType}"]`);
  const unchanged = row.binding.bound === true && providerId === row.binding.currentProviderId;
  const lock = disabled => {
    for (const button of [apply, stage]) if (button) button.disabled = disabled;
  };
  lock(true);
  if (!cell || !providerId) return;
  let next = row.binding.next;
  if (providerId !== row.binding.currentProviderId) {
    cell.textContent = uiLabel("Loading…");
    const result = await safeGetJson(endpoint(endpoints.appBinding, {appType, previewProviderId:providerId}));
    if (!select.isConnected || select.value !== providerId) return;
    next = result.ok ? result.data : null;
  }
  cell.innerHTML = unchanged && next?.error === "moongate_provider_paused" && !next.queue && !next.policy
    ? "" : routePreview(next, row.app.providerAppType || appType, false, unchanged) || escapeHtml(uiLabel("Refresh to check routing"));
  lock(unchanged || !next || select.selectedOptions[0]?.disabled || bindingBusy.has(appType));
}

function bindingProviderCell(row) {
  const binding = row.binding;
  if (!binding.installed && row.app.detectionSupported !== false) return "";
  if (binding.bindingMode === "manual") return "<small>Selected inside the app</small>";
  if (!binding.installed) return "";
  const options = bindingProviderOptions(row);
  if (!options) {
    return "";
  }
  return `<select data-binding-provider="${escapeHtml(row.app.id)}" aria-label="Provider for ${escapeHtml(row.app.label)}">${options}</select><small class="binding-preview" aria-live="polite"></small>`;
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
    const paused = binding.bound && row.providers.some(p => p.id === binding.currentProviderId && p.enabled === false);
    const apply = binding.bound || binding.selectionRequired ? "Apply Provider" : "Repair Connection";
    return `<div class="inline-actions">
      ${needsProvider ? add : `<button type="button" data-binding-action="bind" data-app="${app}" disabled>${escapeHtml(uiLabel(apply))}</button>`}
      ${paused ? `<button type="button" class="button-secondary" data-binding-action="resume" data-app="${app}">${escapeHtml(uiLabel("Resume provider"))}</button>` :
        binding.selectionRequired || needsProvider ? "" : `<button type="button" class="button-secondary" data-binding-action="test-provider" data-app="${app}">Review Provider</button>`}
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
      <button type="button" data-binding-action="bind" data-app="${app}">${escapeHtml(uiLabel("Connect App"))}</button>
    <details class="local-menu"><summary>${escapeHtml(uiLabel("More"))}</summary>
      <button type="button" class="button-secondary" data-binding-action="stage" data-app="${app}">Stage change</button>
      <button type="button" class="button-secondary" data-binding-action="verify" data-app="${app}">Verify</button>
    </details>
  </div>`;
}

function connectionGraphRoute(app) {
  return { label: app.routeLabel || "Local AI route", path: app.routePath || "MoonGate local API" };
}

function connectionGraphCheck(label, tone) {
  return `<span class="graph-check ${tone}">${escapeHtml(uiLabel(label))}</span>`;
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

function connectionGraphLane(row, provider) {
  const { app, binding } = row;
  const route = connectionGraphRoute(app);
  const providerAppType = app.providerAppType || app.id;
  if (!provider) {
    const reason = row.warning ? "Provider data unavailable" : "No provider saved";
    const appState = connectionState(row, null).label;
    return `<div class="connection-lane unwired" data-graph-app="${escapeHtml(app.id)}" data-graph-provider="">
      <div class="connection-node provider-node missing">
        <span class="connection-node-label">Provider</span>
        <strong>${escapeHtml(reason)}</strong>
        <div class="connection-node-checks">${connectionGraphCheck("Not saved", row.warning ? "bad" : "warn")}</div>
      </div>
      <div class="connection-arrow" aria-hidden="true"><span></span><b>→</b></div>
      <div class="connection-node route-node">
        <span class="connection-node-label">MoonGate route</span>
        <strong>${escapeHtml(route.label)}</strong>
        <code>${escapeHtml(route.path)}</code>
        <div class="connection-node-checks">${connectionGraphCheck("Waiting", "warn")}</div>
      </div>
      <div class="connection-arrow" aria-hidden="true"><span></span><b>→</b></div>
      <div class="connection-node app-node">
        <span class="connection-node-label">AI app</span>
        <strong>${escapeHtml(app.label)}</strong>
        <div class="connection-node-checks">
          ${connectionGraphCheck(app.detectionSupported === false ? "Manual setup" : binding.installed ? "Installed" : "Not installed", binding.installed ? "good" : "warn")}
          ${connectionGraphCheck("Not bound", "warn")}
          ${connectionGraphCheck("Not verified", "warn")}
        </div>
      </div>
      <span class="connection-lane-result warn">${escapeHtml(appState)}</span>
    </div>`;
  }

  const providerId = firstString(provider, ["id", "providerId"], "");
  const providerName = firstString(provider, ["name", "providerName"], providerId);
  const model = firstString(provider.modelMapping, ["defaultModel"], "No default model");
  const enabled = provider.enabled !== false;
  const test = connectionGraphTestState(provider, providerAppType);
  const selected = binding.bindingMode !== "manual" && firstString(binding, ["currentProviderId"], "") === providerId;
  const bound = selected && binding.bound === true;
  const bindingVerified = bound && binding.bindingState === "bound";
  const state = connectionState(row, provider);
  const routeReady = state.ready;
  const verified = state.ready && state.tested;
  const result = state.label;
  const resultTone = state.tone;
  return `<div class="connection-lane ${verified ? "verified" : resultTone === "bad" ? "blocked" : "unwired"}" data-graph-app="${escapeHtml(app.id)}" data-graph-provider="${escapeHtml(providerId)}">
    <div class="connection-node provider-node">
      <span class="connection-node-label">Provider</span>
      <strong>${content(providerName)}</strong>
      <small>${content(model)}</small>
      <div class="connection-node-checks">
        ${connectionGraphCheck(provider.builtIn === true ? "Built-in route" : "Saved", "good")}
        ${connectionGraphCheck(enabled ? "Available for routing" : "Provider paused", enabled ? "good" : "bad")}
        ${connectionGraphCheck(test.label, test.tone)}
      </div>
    </div>
    <div class="connection-arrow" aria-hidden="true"><span></span><b>→</b></div>
    <div class="connection-node route-node">
      <span class="connection-node-label">MoonGate route</span>
      <strong>${escapeHtml(route.label)}</strong>
      <code>${escapeHtml(route.path)}</code>
      ${bound ? `<small>${routePreview(binding.next, providerAppType, true)}</small>` : ""}
      <div class="connection-node-checks">
        ${binding.bindingMode === "manual" ? connectionGraphCheck("Manual setup", "warn") :
          connectionGraphCheck(selected ? "Selected" : "Not selected", selected ? "good" : "warn")}
        ${selected ? connectionGraphCheck(routeReady ? "Route ready" : "Route blocked", routeReady ? "good" : !enabled ? "bad" : "warn") : ""}
      </div>
    </div>
    <div class="connection-arrow" aria-hidden="true"><span></span><b>→</b></div>
    <div class="connection-node app-node">
      <span class="connection-node-label">AI app</span>
      <strong>${escapeHtml(app.label)}</strong>
      <div class="connection-node-checks">
        ${connectionGraphCheck(app.detectionSupported === false ? "Manual setup" : binding.installed ? "Installed" : "Not installed", binding.installed ? "good" : "warn")}
        ${connectionGraphCheck(bound ? "Bound" : "Not bound", bound ? "good" : "warn")}
        ${connectionGraphCheck(bindingVerified ? "Verified" : "Not verified", bindingVerified ? "good" : "warn")}
      </div>
    </div>
    <span class="connection-lane-result ${resultTone}">${escapeHtml(uiLabel(result))}</span>
  </div>`;
}

function renderConnectionGraph(rows) {
  const target = $("connection-graph-routes");
  if (!target) return;
  const expanded = new Set(Array.from(target.querySelectorAll('details[open]')).map(node => node.dataset.graphSection));
  let configuredRoutes = 0;
  let verifiedRoutes = 0;
  let unwiredApps = 0;
  const sections = bindingGroups(rows).flatMap(group => {
    const first = group[0];
    const same = group.every(r => r.binding.installed === first.binding.installed &&
      r.binding.bindingState === first.binding.bindingState && r.binding.currentProviderId === first.binding.currentProviderId && r.warning === first.warning);
    if (!same || group.length === 1) return group;
    return [{...first, app: {...first.app, label: group.map(r => r.app.label).join(" + ")}}];
  }).map((row) => {
    const currentProviderId = firstString(row.binding, ["currentProviderId"], "");
    const providerAppType = row.app.providerAppType || row.app.id;
    const providers = row.providers
      .filter((provider) => provider.builtIn !== true || (row.binding.bound === true && firstString(provider, ["id", "providerId"], "") === currentProviderId))
      .sort((left, right) => {
        const leftId = firstString(left, ["id", "providerId"], "");
        const rightId = firstString(right, ["id", "providerId"], "");
        if ((leftId === currentProviderId) !== (rightId === currentProviderId)) return leftId === currentProviderId ? -1 : 1;
        if ((left.enabled !== false) !== (right.enabled !== false)) return left.enabled !== false ? -1 : 1;
        return firstString(left, ["name", "providerName"], leftId).localeCompare(firstString(right, ["name", "providerName"], rightId));
      });
    configuredRoutes += providers.length;
    const verifiedForApp = providers.filter(provider => {
      const state = connectionState(row, provider);
      return state.ready && state.tested;
    }).length;
    verifiedRoutes += verifiedForApp;
    const bindingVerified = row.binding.bound === true && row.binding.bindingState === "bound";
    if (!bindingVerified) unwiredApps += 1;
    const primary = providers.find(provider => firstString(provider, ["id", "providerId"], "") === currentProviderId) || providers[0];
    const alternatives = providers.filter(provider => provider !== primary);
    const alternativeKey = `alternatives-${row.app.id}`;
    const lanes = connectionGraphLane(row, primary || null) + (alternatives.length
      ? `<details class="advanced-disclosure" data-graph-section="${escapeHtml(alternativeKey)}" ${expanded.has(alternativeKey) ? "open" : ""}>
          <summary>${escapeHtml(uiLabel("Other saved providers"))}</summary>
          ${alternatives.map(provider => connectionGraphLane(row, provider)).join("")}
        </details>` : "");
    const appState = row.app.detectionSupported === false ? connectionGraphCheck("Manual setup", "warn") : verifiedForApp > 0
      ? connectionGraphCheck("Route verified", "good")
      : bindingVerified
        ? connectionGraphCheck("Binding verified", "warn")
      : row.binding.installed
        ? connectionGraphCheck("Not wired", "warn")
        : connectionGraphCheck("Not installed", "warn");
    const collapsed = !row.binding.installed && row.app.detectionSupported !== false;
    const tag = collapsed ? "details" : "section";
    const head = collapsed ? "summary" : "header";
    return `<${tag} class="connection-app" data-graph-section="${escapeHtml(row.app.id)}" ${collapsed && expanded.has(row.app.id) ? "open" : ""}>
      <${head} class="connection-app-head">
        <div><h3>${content(row.app.label)}</h3></div>${collapsed || row.app.detectionSupported === false ? appState : ""}
      </${head}>
      <div class="connection-app-lanes">${lanes}</div>
    </${tag}>`;
  });
  target.innerHTML = sections.join("");
  text("connection-graph-verified", verifiedRoutes);
  text("connection-graph-configured", configuredRoutes);
  text("connection-graph-unwired", unwiredApps);
  text("connection-graph-status", "");
  $("connection-graph-status").hidden = true;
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

function bindingSummary(row) {
  const state = connectionState(row, configuredConnectionProvider(row));
  const {binding} = row;
  const name = binding.bound && binding.currentProviderName ? `<small>${content(binding.currentProviderName)}</small>` : "";
  const drift = binding.bindingState === "stale" && binding.configuredUrl !== binding.expectedUrl
    ? `<small>${escapeHtml(uiLabel("Actual address"))}: ${content(binding.configuredUrl || uiLabel("Unknown"))}</small>
       <small>${escapeHtml(uiLabel("Expected address"))}: ${content(binding.expectedUrl || uiLabel("Unknown"))}</small>` : "";
  const models = binding.modelDrift;
  const mismatch = models && binding.bindingState === "stale"
    ? `<small>${escapeHtml(uiLabel("App model"))}: ${content(models.configured)}</small>
       <small>${escapeHtml(uiLabel("Gateway model"))}: ${content(models.expected)}</small>` : "";
  return `<span class="state ${state.tone}">${escapeHtml(uiLabel(state.label))}</span>${name}${drift}${mismatch}`;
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
  target.innerHTML = bindingGroups(bindingRows)
    .map(group => {
      const row = group.find(r => r.binding.installed && !r.warning) || group[0];
      const shared = group.length > 1;
      const names = group.map(r => escapeHtml(r.app.label)).join(" + ");
      const impact = shared ? sharedBindingDetails(group) : "";
      const same = group.every(r => r.binding.bindingState === row.binding.bindingState && r.warning === row.warning);
      const status = same ? bindingSummary(row) : group.map(r => `<div>${content(r.app.label)}: ${bindingSummary(r)}</div>`).join("");
      return `<tr data-binding-row="${escapeHtml(row.app.id)}">
        <td><strong>${names}</strong>${impact}</td>
        <td>${status}</td>
        <td>${bindingProviderCell(row)}</td>
        <td>${bindingActions(row)}${bindingErrors.has(row.app.id) ? `<small class="state bad">${escapeHtml(bindingErrors.get(row.app.id))}</small>` : ""}</td>
      </tr>`;
    })
    .join("");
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
  const installed = bindingRows.filter((row) => row.binding.installed).length;
  const connected = bindingGroups(bindingRows).filter(group => group.some(r => r.binding.bindingState === "bound")).length;
  text("binding-status", "");
  $("binding-status").hidden = true;
  text("framework-total", compact(connected));
  text("framework-detail", `${installed} installed app${installed === 1 ? "" : "s"}`);
  renderBindingPlan();
  mergeReadinessState({ bindingCount: connected, installedAppCount: installed });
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

async function loadSetupStatus({primaryOnly = false} = {}) {
  const apps = primaryOnly ? frameworkApps.filter(app => app.id === "moondesk") : frameworkApps;
  const rows = await Promise.all(apps.map(loadBindingRow));
  if (primaryOnly) bindingRows = rows;
  else renderBindingRows(rows);
  return { warningCount: rows.some(row => row.warning) ? 1 : 0 };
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
  try {
    if (disconnect) {
      await deleteJson(endpoints.appBinding, { appType });
      const select = document.querySelector(`[data-binding-provider="${appType}"]`);
      if (select) select.value = "";
    }
    else await postJson(endpoints.appBinding, { appType, providerId });
  } finally {
    invalidateSharedReads();
    await refresh();
  }
  const current = bindingRows.find(r => r.app.id === appType);
  if (!current || current.warning || (disconnect
    ? current.binding.bound || current.binding.managedBindingFound
    : current.binding.bindingState !== "bound" || current.binding.currentProviderId !== providerId)) {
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
  if (!panel) {
    const table = $("binding-rows")?.closest?.("table");
    if (!table) return;
    panel = document.createElement("section");
    panel.id = "binding-change-plan";
    panel.className = "panel";
    table.insertAdjacentElement("afterend", panel);
  }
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
