let readinessState = {};
let activePage = "overview";
let dashboardStarted = false;

function mergeReadinessState(next) {
  if (next?.healthOk === false && typeof invalidateCohortComparison === "function") invalidateCohortComparison("Gateway unavailable; capture again after recovery");
  readinessState = { ...readinessState, ...(next || {}) };
  renderReadiness(readinessState);
}

function readinessCardState(card, state) {
  if (card.id === "gateway") {
    const ok = state.healthOk === true;
    return {
      ok,
      value: ok ? card.ready : card.waiting,
      detail: state.gatewayDetail || "Local API health",
    };
  }
  if (card.id === "proxy") {
    const ok = state.proxyRunning === true;
    return {
      ok,
      value: ok ? card.ready : card.waiting,
      detail: state.proxyDetail || "AI routing status",
    };
  }
  if (card.id === "providers") {
    if (state.providerCount == null) return {ok:false, value:uiLabel("Unavailable"), detail:uiLabel("Refresh")};
    const count = number(state.providerCount);
    return {
      ok: count > 0,
      value: `${compact(count)} configured`,
      detail: state.frameworkErrorCount > 0
        ? window.MoonSuiteI18n?.message("stat.framework_warnings", { count: state.frameworkErrorCount }) ?? `${state.frameworkErrorCount} framework warnings`
        : count > 0
          ? "Ready for app binding"
          : "Choose a template to add one",
    };
  }
  if (card.id === "usage") {
    const requests = number(state.totalRequests);
    return {
      ok: requests > 0,
      value: requests > 0 ? `${compact(requests)} ${uiLabel(requests === 1 ? "request" : "requests")}` : card.waiting,
      detail: state.totalCost != null ? money(state.totalCost) : "Spend tracker",
    };
  }

  return { ok: false, value: card.waiting, detail: card.label };
}

function routeTime(row) {
  return localRequestTime(row.createdAt);
}

function recentActivity(activity) {
  const latest = activity?.latest;
  const issues = activity?.incidents || [];
  const label = value => escapeHtml(uiLabel(value));
  if (activity?.failed) return '<p class="route-issue">' + label("Could not read recent requests.") + '</p>';
  if (!latest) return activity?.historical ? '<p>' + label("Settings changed. Earlier requests are in Activity.") + '</p>' : "";
  const lines = [];
  const describe = (row, scenario = false) => {
    const local = unsentRoute(row);
    if (local) return [local.name, requestResult(row), routeTime(row)].map(content).join(" · ");
    const sent = row.sentModel || row.model;
    const model = row.requestModel && row.requestModel !== sent ? row.requestModel + " → " + sent : sent;
    return [row.providerName, model, ...(scenario ? [requestScenario(row)] : []), requestResult(row), routeTime(row)].map(content).join(" · ");
  };
  const latestLink = `<button type="button" class="text-action" data-inspect="${escapeHtml(latest.requestId)}">${label("Details")}</button>`;
  lines.push(`<p>${label("Latest request")}: ${describe(latest)} ${latestLink}</p>`);
  if (!latest.success && activity.lastSuccess) lines.push(`<p>${label("Last successful round")}: ${describe(activity.lastSuccess)}</p>`);
  for (const issue of issues) {
    const row = issue.latest;
    const same = row.requestId === latest.requestId;
    const stages = {stream:"Stream", upstream:"Upstream", response:"Response", routing:"Routing"};
    const context = same ? "" : describe(row) + " · ";
    const inspect = same ? "" : `<button class="button-secondary" type="button" data-inspect="${escapeHtml(row.requestId)}">${label("Inspect request")}</button>`;
    lines.push(`<p class="route-issue">${context}<strong>${label(stages[issue.stage])} · HTTP ${Number(row.statusCode)} × ${Number(issue.count)}</strong> — ${label(requestAdvice({...row, stage:issue.stage}))} ${inspect}</p>`);
  }
  for (const change of activity.degraded || []) {
    const link = change.requestId === latest.requestId && !issues.length ? "" :
      `<button class="button-secondary" data-inspect="${escapeHtml(change.requestId)}">${label("Details")}</button>`;
    lines.push(`<p class="route-issue"><strong>${content(change.from)} · HTTP ${Number(change.status)}</strong> → ${content(change.to)} · ${content(change.model)} · ${label("Primary recovery not observed")} ${link}</p>`);
  }
  const cases = activity.capabilities || [];
  if (cases.length > 1) {
    lines.push(`<details><summary>${label("Observed scenarios")} (${cases.length})</summary>${cases.map(row => `<p>${describe(row, true)}</p>`).join("")}</details>`);
  }
  return '<div class="route-activity">' + lines.join("") + '</div>';
}

function inspectionMarkup(detail, message, id, retry = false) {
  const button = (action, name) => `<button type="button" class="button-secondary" data-${action}="${escapeHtml(id)}">${escapeHtml(uiLabel(name))}</button>`;
  const title = detail ? `<strong class="inspection-title">${escapeHtml(uiLabel("Request details"))} · ${escapeHtml(routeTime(detail))} · HTTP ${Number(detail.statusCode)}</strong>` : "";
  return title + requestDetailMarkup(detail, uiLabel(message)) +
    (retry ? button("reread", "Read again") : "") + button("inspect", "Close");
}

async function inspectRouteRequest(id, reread = false) {
  const panel = $("route-inspection");
  if (!panel || !id) return;
  if (panel.dataset.round) history.replaceState(null, "", "#overview");
  delete panel.dataset.round;
  if (!reread && panel.dataset.request === id) {
    panel.hidden = true;
    delete panel.dataset.request;
    return;
  }
  panel.hidden = false;
  window.scrollTo({top:0, behavior:"auto"});
  panel.dataset.request = id;
  panel.textContent = uiLabel("Loading…");
  const probe = await safeGetJson(`${endpoints.requestDetail}/${encodeURIComponent(id)}`);
  if (panel.dataset.request !== id) return;
  const detail = probe.ok && probe.data?.requestId === id ? probe.data : null;
  panel.innerHTML = inspectionMarkup(detail, probe.ok ? "Request no longer available" : "Could not read request", id, !probe.ok);
}

function renderServiceAlert(state) {
  const target = $("service-alert");
  if (!target || typeof state.healthOk !== "boolean") return;
  target.hidden = state.healthOk && state.proxyRunning;
  if (target.hidden) return;
  const label = state.healthOk ? "Start routing" : "Retry gateway check";
  target.innerHTML = '<span>' + escapeHtml(uiLabel(state.healthOk ? "Routing stopped" : "MoonGate unavailable")) +
    '</span><button type="button">' + escapeHtml(uiLabel(label)) + '</button>';
}

function renderReadiness(state) {
  const target = $("readiness-cards");
  if (!target) return;
  target.innerHTML = readinessCards
    .filter(card => card.id !== "requests")
    .map((card) => {
      const item = readinessCardState(card, state);
      return `
        <a class="readiness-card ${item.ok ? "good" : "warn"}" href="${escapeHtml(card.target)}">
          <span>${escapeHtml(card.label)}</span>
          <strong>${escapeHtml(item.value)}</strong>
          <small>${escapeHtml(item.detail)}</small>
        </a>
      `;
    })
    .join("");
  renderServiceAlert(state);
}

function probeData(probe, fallback) {
  return probe && probe.ok ? probe.data : fallback;
}

let refreshInFlight = null;
let refreshQueued = false;

function refresh() {
  if (refreshInFlight) {
    refreshQueued = true;
    return refreshInFlight;
  }
  refreshInFlight = (async () => {
    do {
      refreshQueued = false;
      await refreshDashboard();
    } while (refreshQueued);
  })().finally(() => { refreshInFlight = null; });
  return refreshInFlight;
}

async function refreshDashboard() {
  invalidateSharedReads();
  const page = activePage;
  const overviewDetails = page === "advanced" && document.querySelector('.overview-details')?.open;
  $("error-box").hidden = true;
  const [healthProbe, statusProbe, proxyProbe, summaryProbe, modelStatsProbe] =
    await Promise.all([
      safeGetJson(endpoints.health),
      safeGetJson(endpoints.status),
      safeGetJson(endpoints.proxy),
      overviewDetails ? safeGetJson(endpoints.usageSummary) : {ok: true, data: {}},
      overviewDetails ? safeGetJson(endpoints.modelStats) : {ok: true, data: {}},
    ]);
  const health = probeData(healthProbe, {});
  const status = probeData(statusProbe, {});
  const proxy = probeData(proxyProbe, {});
  const summary = probeData(summaryProbe, {});
  const modelStats = probeData(modelStatsProbe, {});

  const gatewayState = healthProbe.ok ? firstString(health, ["status", "state", "ok"]) : "Unavailable";
  text("gateway-state", gatewayState);
  if ($("gateway-state")) $("gateway-state").className = stateClass(gatewayState);
  const gatewayGood = healthProbe.ok && stateClass(gatewayState).includes("good");
  if ($("gateway-dot")) $("gateway-dot").className = `dot ${gatewayGood ? "good" : "bad"}`;
  if ($("sidebar-gateway-dot")) $("sidebar-gateway-dot").className = `dot ${gatewayGood ? "good pulse" : "bad"}`;
  text("sidebar-gateway-state", gatewayGood ? "MoonGate connected" : "MoonGate unavailable");
  text("gateway-detail", statusProbe.ok ? firstString(status, ["address", "baseUrl", "url"], "Local API ready") : statusProbe.error);

  const proxyValue = proxy?.status ?? proxy?.state ?? proxy?.running ?? proxy?.enabled;
  const proxyState = !proxyProbe.ok
    ? "Unavailable"
    : typeof proxyValue === "boolean"
      ? proxyValue ? "Running" : "Stopped"
      : stateText(proxyValue);
  text("proxy-state", proxyState);
  if ($("proxy-state")) $("proxy-state").className = stateClass(proxyState);

  if (summaryProbe.ok || statusProbe.ok) {
    updateTotals(summary, status);
  } else {
    text("request-total", "Unavailable");
    text("cost-total", "Unavailable");
  }
  if (modelStatsProbe.ok) {
    renderStack("model-usage", arrayFrom(modelStats, ["models", "items", "data"]), ["model", "modelId", "name"]);
  } else {
    renderStackError("model-usage", modelStatsProbe.error);
  }
  const proxyGood = proxyProbe.ok && stateClass(proxyState).includes("good");
  $("proxy-start").hidden = proxyGood;
  $("proxy-stop").hidden = !proxyGood;
  mergeReadinessState({
    healthOk: gatewayGood,
    gatewayDetail: statusProbe.ok ? firstString(status, ["address", "baseUrl", "url"], "Local API ready") : statusProbe.error,
    proxyRunning: proxyGood,
    proxyDetail: proxyProbe.ok ? firstString(proxy, ["model", "activeModel", "provider"], "AI routing status") : proxyProbe.error,
    totalRequests: summary.totalRequests ?? summary.requests ?? summary.requestCount ?? status.total_requests ?? status.totalRequests ?? 0,
    totalCost: summary.estimatedRequests === 0 && summary.totalRequests ? null : summary.totalCostUsd ?? summary.costUsd ?? summary.totalCost ?? status.totalCostUsd ?? status.costUsd,
  });
  const panelResults = await Promise.allSettled(pageLoaders(page).map(load => load()));
  const failure = panelResults.find(result => result.status === "rejected");
  if (failure && page === activePage) showError(failure.reason);
  const coreWarningCount = [healthProbe, statusProbe, proxyProbe, summaryProbe, modelStatsProbe]
    .some((probe) => !probe.ok) ? 1 : 0;
  const warningCount = panelResults.reduce((total, result) => {
    if (result.status === "rejected") return total + 1;
    return total + number(result.value?.warningCount);
  }, coreWarningCount);
  const suffix = warningCount > 0 ? ` with ${warningCount} section warning${warningCount === 1 ? "" : "s"}` : "";
  const time = new Date().toLocaleTimeString();
  text(
    "ui-updated",
    window.MoonSuiteI18n?.message("stat.updated", { suffix, time }) ?? `Updated${suffix} ${time}`,
  );
  text("topbar-updated", `Updated${suffix} ${time}`);
}

function pageLoaders(page) {
  if (page === "overview" || page === "connections") return [() => loadSetupStatus({graph:page === "connections"})];
  if (page === "providers") return [loadFrameworks, () => builtinProviderTemplates.length ? Promise.resolve() : loadProviderTemplates()];
  if (page === "usage") return [loadUsageExplorer];
  if (page === "requests") return [ensureRequestExplorer];
  if (page === "suite") return [loadSuite];
  if (page === "operations") return [loadOperations];
  if (page === "advanced") return [...(document.querySelector(".overview-details")?.open ? [loadConnectionSummary] : []), ...($("resilience")?.closest("details")?.open ? [loadResilience] : [])];
  return [];
}

function showError(error, heading = "Data refresh failed") {
  const box = $("error-box");
  const message = $("error-message");
  const title = box?.querySelector("strong");
  if (title) title.textContent = uiLabel(heading);
  box?.querySelector("[data-error-recovery]")?.remove();
  if (box && !box.querySelector("[data-error-dismiss]")) {
    const dismiss = document.createElement("button");
    dismiss.type = "button";
    dismiss.className = "error-box-dismiss";
    dismiss.dataset.errorDismiss = "true";
    dismiss.setAttribute("aria-label", uiLabel("Close"));
    dismiss.textContent = "×";
    dismiss.addEventListener("click", () => {
      box.hidden = true;
    });
    box.appendChild(dismiss);
  }
  if (message) message.textContent = uiLabel(error?.message || String(error));
  if (box) box.hidden = false;
  if (heading === "Data refresh failed") {
    text("ui-updated", "Refresh failed");
    text("topbar-updated", "Refresh failed");
  }
}

function shellApiBase() {
  const shell = document.querySelector("[data-moongate-api-base]");
  const value = shell ? shell.getAttribute("data-moongate-api-base") : "";
  return value || window.location.origin;
}

function connectionUrl(path) {
  return new URL(path, shellApiBase()).toString();
}

function clientSnippet(kind) {
  if (kind === "openai-env") {
    return `OPENAI_BASE_URL=${connectionUrl("v" + "1")}\nOPENAI_API_KEY=moongate`;
  }
  if (kind === "anthropic-env") {
    return `ANTHROPIC_BASE_URL=${shellApiBase()}\nANTHROPIC_API_KEY=moongate`;
  }
  if (kind === "openclaw-env") {
    return `OPENCLAW_BASE_URL=${connectionUrl("openclaw/v" + "1")}\nOPENCLAW_API_KEY=moongate`;
  }
  if (kind === "metrics-url") {
    return connectionUrl("/metrics");
  }
  return shellApiBase();
}

function renderConnectionValues() {
  const base = new URL(shellApiBase());
  const port = base.port || (base.protocol === "https:" ? "443" : "80");
  text("gateway-endpoint", base.host);
  text("gateway-port", port);
  text("gateway-port-detail", `${base.protocol.replace(":", "")} on ${base.hostname}`);
  document.querySelectorAll("[data-url-path]").forEach((node) => {
    node.textContent = connectionUrl(node.dataset.urlPath);
  });
  document.querySelectorAll("[data-snippet]").forEach((node) => {
    node.textContent = clientSnippet(node.dataset.snippet);
  });
}

async function copyText(value) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    await navigator.clipboard.writeText(value);
    return;
  }
  const input = document.createElement("textarea");
  input.value = value;
  input.setAttribute("readonly", "true");
  input.style.position = "fixed";
  input.style.opacity = "0";
  document.body.appendChild(input);
  input.select();
  document.execCommand("copy");
  input.remove();
}

let toastTimer;

function showToast(value) {
  const toast = $("toast");
  text("toast-text", value);
  if (!toast) return;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}

document.querySelector(".shell")?.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-copy-path]");
  const snippetButton = event.target.closest("button[data-copy-snippet]");
  if (button) {
    const url = connectionUrl(button.dataset.copyPath);
    copyText(url)
      .then(() => {
        text("connection-copy-status", `Copied ${button.dataset.copyPath}`);
        showToast("Endpoint copied");
      })
      .catch(showError);
  } else if (snippetButton) {
    const value = clientSnippet(snippetButton.dataset.copySnippet);
    copyText(value)
      .then(() => {
        text("connection-copy-status", "Snippet copied");
        showToast("Snippet copied");
      })
      .catch(showError);
  }
});

$("refresh")?.addEventListener("click", () => {
  refresh().catch(showError);
});

$("request-investigation")?.addEventListener("toggle", () => renderRequestCollection());

$("proxy-start")?.addEventListener("click", () => {
  postJson(endpoints.proxyStart).then(refresh).catch(showError);
});

$("proxy-stop")?.addEventListener("click", () => {
  postJson(endpoints.proxyStop).then(refresh).catch(error => {
    showError(error, "Could not stop routing");
    const recovery = document.createElement("button");
    recovery.type = "button";
    recovery.dataset.errorRecovery = "apps";
    recovery.dataset.goto = "bindings";
    recovery.textContent = uiLabel("Review app connections");
    $("error-box")?.appendChild(recovery);
  });
});

$("page-overview")?.addEventListener("click", event => {
  const retry = event.target.closest("[data-reread]");
  if (retry) {
    if ($("route-inspection").dataset.round) openLocation();
    else inspectRouteRequest(retry.dataset.reread, true).catch(showError);
    return;
  }
  const button = event.target.closest("[data-inspect]");
  if (button) inspectRouteRequest(button.dataset.inspect).catch(showError);
});

$("service-alert")?.addEventListener("click", event => {
  if (!event.target.closest("button")) return;
  if (readinessState.healthOk) $("proxy-start").click();
  else refresh().catch(showError);
});

document.querySelector(".setup-advanced")?.addEventListener("toggle", (event) => {
  if (event.currentTarget.open) loadSetupDetails().catch(showError);
});
$("setup-import-mcp")?.addEventListener("click", () => {
  postJson(endpoints.mcpImportApps).then(loadSetupDetails).catch(showError);
});

$("binding-rows")?.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-binding-action]");
  if (!button) return;
  const appType = button.dataset.app;
  const action = button.dataset.bindingAction;
  if (action === "stage") { try { stageBindingChange(appType); } catch (error) { showError(error); } }
  else if (action === "bind") runBindingAction(appType, bindApp);
  else if (action === "unbind") runBindingAction(appType, unbindApp);
  else if (action === "resume") runBindingAction(appType, resumeProvider);
  else if (action === "verify") runBindingAction(appType, verifyBinding);
  else if (action === "manual") navigateToPage("connect");
  else if (action === "test-provider") {
    const row = bindingRows.find(row => row.app.id === appType);
    const provider = row && configuredConnectionProvider(row);
    const providerId = provider?.id || provider?.providerId;
    const scope = row?.app.providerAppType || appType;
    openAccount(scope, providerId);
  }
  else if (action === "add-provider") {
    startProvider(resolveProviderAppScope(appType));
    renderProviderTemplates();
    navigateToPage("providers");
  }
});

$("binding-rows")?.addEventListener("toggle", event => {
  if (!event.target.matches(".switch-account[open]")) return;
  const select = event.target.querySelector("[data-binding-provider]");
  const row = bindingRows.find(row => row.app.id === select?.dataset.bindingProvider);
  if (row && select.sameDefault && !select.nextElementSibling.textContent) previewBinding(select, row).catch(showError);
}, true);

$("binding-rows")?.addEventListener("change", event => {
  if (event.target.matches(".binding-preview input")) return updateChoice(event.target.closest(".binding-preview").previousElementSibling);
  const select = event.target.closest('[data-binding-provider]');
  if (!select) return;
  const row = bindingRows.find(row => row.app.id === select.dataset.bindingProvider);
  if (row) previewBinding(select, row).catch(showError);
});

$("usage-apply")?.addEventListener("click", () => {
  loadUsageExplorer().catch(showError);
});

$("request-filters")?.addEventListener("submit", (event) => {
  event.preventDefault();
  applyRequestFilters().catch(showError);
});
$("request-latest")?.addEventListener("click", () => {
  if (!requestQuery) return applyRequestFilters().catch(showError);
  const endDate = Math.floor(Date.now() / 1000);
  const range = requestQuery.startDate == null ? {} : { startDate:endDate - (requestQuery.endDate - requestQuery.startDate) };
  requestQuery = {...requestQuery, ...range, endDate};
  requestPage = 0;
  loadRequestExplorer().catch(showError);
});
$("request-reset")?.addEventListener("click", () => applyRequestFilters(true).catch(showError));
$("request-prev")?.addEventListener("click", () => changeRequestPage(-1).catch(showError));
$("request-next")?.addEventListener("click", () => changeRequestPage(1).catch(showError));
$("request-retry")?.addEventListener("click", () => loadRequestExplorer().catch(showError));
$("request-detail-retry")?.addEventListener("click", () => selectRequestDetail(requestSelectedId).catch(showError));
$("request-export-page")?.addEventListener("click", () => downloadRequestExport("page"));
$("request-export-detail")?.addEventListener("click", () => downloadRequestExport("detail"));

$("resilience-app")?.addEventListener("change", () => {
  loadResilience().catch(showError);
});

$("suite-refresh")?.addEventListener("click", () => {
  loadSuite().catch(showError);
});

$("suite-write-status")?.addEventListener("click", () => {
  postJson(endpoints.suiteWriteStatus).then(loadSuite).catch(showError);
});

$("suite-write-moonclaw")?.addEventListener("click", () => {
  postJson(endpoints.suiteWriteMoonclawProviders).then(loadSuite).catch(showError);
});

$("resilience-provider")?.addEventListener("change", () => {
  loadResilienceProvider().catch(showError);
});

$("resilience-refresh")?.addEventListener("click", () => {
  loadResilience().catch(showError);
});

$("circuit-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  saveResilienceConfig("circuit").catch(showError);
});

$("stream-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  saveResilienceConfig("stream").catch(showError);
});

$("circuit-form")?.addEventListener("input", () => {
  circuitFormDirty = true;
  setSetupState("resilience-circuit-status", "Unsaved changes", false);
});
$("stream-form")?.addEventListener("input", () => {
  streamFormDirty = true;
  setSetupState("resilience-stream-status", "Unsaved changes", false);
});

$("resilience-toggle-auto")?.addEventListener("click", () => {
  const appType = selectedResilienceApp();
  postJson(endpoint(endpoints.autoFailover, { appType, enabled: !resilienceAutoFailoverEnabled })).then(loadResilience).catch(showError);
});

$("resilience-reset-circuit")?.addEventListener("click", () => {
  const appType = selectedResilienceApp();
  const providerId = selectedResilienceProvider();
  if (providerId) postJson(endpoints.resetCircuit, { appType, providerId }).then(loadResilience).catch(showError);
});

$("resilience-add-selected")?.addEventListener("click", () => {
  const appType = selectedResilienceApp();
  const providerId = selectedResilienceProvider();
  if (providerId) postJson(endpoints.failoverQueue, { appType, providerId }).then(loadResilience).catch(showError);
});

$("resilience")?.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-resilience-action]");
  if (!button) return;
  const appType = selectedResilienceApp();
  const providerId = button.dataset.providerId;
  if (button.dataset.resilienceAction === "add-failover") {
    postJson(endpoints.failoverQueue, { appType, providerId }).then(loadResilience).catch(showError);
  } else if (button.dataset.resilienceAction === "remove-failover") {
    deleteJson(endpoints.failoverQueue, { appType, providerId }).then(loadResilience).catch(showError);
  } else if (button.dataset.resilienceAction === "first") {
    postJson(endpoints.failoverQueue, {appType, providerId, moveFirst:true}).then(loadResilience).catch(showError);
  }
});

$("resilience-stream-check")?.addEventListener("click", () => {
  postJson(endpoints.streamCheckAll, { appType: selectedResilienceApp(), proxyTargetsOnly: true })
    .then((rows) => renderStreamCheckResults(Array.isArray(rows) ? rows : []))
    .catch(showError);
});

$("request-log")?.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-request-id]");
  if (!button) return;
  selectRequestDetail(button.dataset.requestId).catch(showError);
});

$("provider-rows")?.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-provider-edit]");
  const row = event.target.closest("tr[data-provider-row]");
  if (row && event.target.closest("[data-provider-requests]")) {
    openProviderRequests(row.dataset.providerApp, row.dataset.providerId);
    return;
  }
  if (button?.dataset.providerEdit) {
    editProvider(button.dataset.providerApp, button.dataset.providerEdit);
    return;
  }
  if (row) editProvider(row.dataset.providerApp, row.dataset.providerId);
});

$("provider-rows")?.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  if (event.target.closest("button, select, input, a")) return;
  const row = event.target.closest("tr[data-provider-row]");
  if (!row) return;
  event.preventDefault();
  editProvider(row.dataset.providerApp, row.dataset.providerId);
});

// One splitter for both workspaces. Each orientation keeps its own size.
function attachDivider(handle) {
  const pane = handle.parentElement;
  const media = window.matchMedia("(max-width: 1100px)");
  let drag = null;
  const axis = () => media.matches ? "y" : "x";
  const key = () => "moongate.split." + handle.dataset.resize + "." + axis();
  const position = event => media.matches ? event.clientY : event.clientX;
  function set(size, save) {
    const value = media.matches
      ? Math.min(Math.max(150, size), Math.max(200, window.innerHeight - 250))
      : Math.max(320, Math.min(size, pane.clientWidth ? pane.clientWidth - 410 : size));
    const property = "--split-" + axis();
    if (size) pane.style.setProperty(property, value + "px");
    else pane.style.removeProperty(property);
    if (save) {
      try { localStorage.setItem(key(), String(size ? value : 0)); } catch {}
    }
  }
  function restore() {
    let value = 0;
    try { value = Number(localStorage.getItem(key())); } catch {}
    set(value, false);
  }
  const current = () => media.matches ? pane.firstElementChild.offsetHeight : pane.firstElementChild.offsetWidth;
  handle.addEventListener("pointerdown", event => {
    if (event.button !== 0) return;
    handle.setPointerCapture(event.pointerId);
    drag = {offset: position(event) - current(), id:event.pointerId};
  });
  handle.addEventListener("pointermove", event => {
    if (drag?.id === event.pointerId) set(position(event) - drag.offset, false);
  });
  handle.addEventListener("lostpointercapture", () => {
    if (drag) set(current(), true);
    drag = null;
  });
  handle.addEventListener("dblclick", () => set(0, true));
  handle.addEventListener("keydown", event => {
    const keys = media.matches ? ["ArrowUp", "ArrowDown"] : ["ArrowLeft", "ArrowRight"];
    if (keys.includes(event.key)) set(current() + (keys[0] === event.key ? -24 : 24), true);
    else if (event.key === "Home" || event.key === "Enter") set(0, true);
    else return;
    event.preventDefault();
  });
  media.addEventListener("change", restore);
  restore();
}

document.querySelectorAll(".pane-divider").forEach(attachDivider);
$("connection-graph-routes")?.addEventListener("toggle", event => {
  if (!event.target.matches(".graph-detail[open]")) return;
  document.querySelectorAll(".graph-detail[open]").forEach(el => { if (el !== event.target) el.open = false; });
}, true);

function goToPage(page, preserveHash = false) {
  if (page === "bindings") page = "overview";
  const target = document.querySelector(`[data-page-view="${page}"]`);
  if (!target) return;
  if (page !== activePage && (page === "overview" || page === "connections")) {
    const list = $(page === "overview" ? "binding-rows" : "connection-graph-routes");
    if (list) list.textContent = uiLabel("Loading…");
  }
  activePage = page;
  const inspection = $("route-inspection");
  if (!preserveHash && inspection) {
    delete inspection.dataset.round;
    delete inspection.dataset.request;
    inspection.hidden = true;
  }
  if (page !== "operations" && typeof invalidateCohortComparison === "function") invalidateCohortComparison("Comparison cleared after navigation; capture a new snapshot");
  document.querySelectorAll("[data-page-view]").forEach((node) => {
    node.classList.toggle("active", node === target);
  });
  document.querySelectorAll("[data-page]").forEach((node) => {
    const parent = ["connections", "connect"].includes(page) ? "overview" : ["operations", "suite", "guide"].includes(page) ? "advanced" : page === "transcripts" ? "requests" : page;
    const active = node.dataset.page === parent;
    node.classList.toggle("active", active);
    if (active) node.setAttribute("aria-current", "page");
    else node.removeAttribute("aria-current");
  });
  text("page-title", target.dataset.pageTitle || page);
  const returnNav = $("context-return");
  if (returnNav) {
    const parent = ["operations", "suite", "guide"].includes(page) ? "advanced" : page === "transcripts" ? "requests" : "";
    returnNav.hidden = !parent;
    returnNav.dataset.goto = parent;
    returnNav.textContent = uiLabel(parent === "advanced" ? "Back to Settings" : "Back to Activity");
  }
  if (!preserveHash && window.location.hash !== `#${page}`) history.replaceState(null, "", `#${page}`);
  window.scrollTo({ top: 0, behavior: "auto" });
  if (dashboardStarted) refresh().catch(showError);
}

function openAccount(scope, id) {
  navigateToPage("providers");
  refreshInFlight.then(() => {
    if (activePage === "providers") editProvider(scope, id);
  }).catch(showError);
}

function navigateToPage(page) {
  if (page === "bindings") page = "overview";
  if (!document.querySelector(`[data-page-view="${page}"]`)) return;
  if (window.location.hash !== `#${page}`) history.pushState(null, "", `#${page}`);
  goToPage(page);
}

document.querySelector(".nav")?.addEventListener("click", (event) => {
  const link = event.target.closest("[data-page]");
  if (!link) return;
  event.preventDefault();
  navigateToPage(link.dataset.page);
});

document.addEventListener("click", (event) => {
  const account = event.target.closest("[data-account]");
  if (account) {
    openAccount(account.dataset.scope, account.dataset.account);
    return;
  }
  const review = event.target.closest("[data-review-scope]");
  if (review) {
    const scope = review.dataset.reviewScope;
    const app = frameworkApps.find(a => (a.providerAppType || a.id) === scope);
    if (app && app.bindingMode !== "manual") preferredBindingProvider = {scope, focus:true};
    navigateToPage(app?.bindingMode === "manual" ? "connect" : "overview");
    const back = $("context-return");
    back.hidden = false;
    back.dataset.goto = "requests";
    back.textContent = uiLabel("Back to Activity");
    return;
  }
  const linkApp = event.target.closest("[data-connection]");
  if (linkApp) {
    const app = frameworkApps.find(a => a.id === linkApp.dataset.connection);
    if (app?.bindingMode === "manual") return navigateToPage("connect");
    if (app) preferredBindingProvider = {scope:app.providerAppType || app.id, focus:true};
    navigateToPage("overview");
    return;
  }
  if (event.target.closest("[data-refresh]")) return refresh().catch(showError);
  const direct = event.target.closest("[data-direct-scope]");
  if (direct) {
    direct.disabled = true;
    postJson(endpoints.autoFailover, {
      appType: direct.dataset.directScope, enabled: false, expectedProviderId: direct.dataset.providerId,
    }).then(refresh).catch(showError).finally(() => { direct.disabled = false; });
    return;
  }
  const queue = event.target.closest("[data-queue-scope]");
  if (queue) {
    const panel = $("failover-queue");
    if (circuitFormDirty && selectedResilienceApp() !== queue.dataset.queueScope) {
      showError(new Error(uiLabel("Unsaved changes")));
      return;
    }
    $("resilience-app").value = queue.dataset.queueScope;
    $("resilience").closest("details").open = true;
    panel.closest("details").open = true;
    navigateToPage("advanced");
    panel.closest(".setup-card").scrollIntoView({block:"center"});
    return;
  }
  const localMenu = event.target.closest(".local-menu");
  document.querySelectorAll(".local-menu[open]").forEach(menu => { if (menu !== localMenu) menu.open = false; });
  const link = event.target.closest("[data-goto]");
  if (!link) return;
  event.preventDefault();
  navigateToPage(link.dataset.goto);
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  const menu = event.target.closest(".local-menu[open]");
  if (!menu) return;
  event.preventDefault();
  menu.open = false;
  menu.querySelector("summary")?.focus();
});

function openLocation() {
  const hash = window.location.hash.slice(1);
  const match = /^round\/([0-9a-f-]{36})$/.exec(hash);
  goToPage(match ? "overview" : hash || "overview", Boolean(match));
  const panel = $("route-inspection");
  if (!panel) return;
  delete panel.dataset.round;
  if (!match) return;
  const key = match[1];
  panel.dataset.round = key;
  panel.dataset.request = key;
  panel.hidden = false;
  panel.textContent = uiLabel("Loading…");
  const read = async () => {
    if (panel.dataset.round !== key || activePage !== "overview") return;
    const result = await controlJson(endpoint(endpoints.usageLogs, {view:"round"}), "GET", null, true, key).catch(() => null);
    if (panel.dataset.round !== key || activePage !== "overview") return;
    const labels = {received:"Request received", waiting:"Waiting for model output", forwarding:"Forwarding output"};
    const phase = labels[result?.phase];
    const unobserved = result?.phase === "unobserved";
    const message = !result ? "Could not read request" : unobserved ? "Request not observed" : phase || "Request no longer available";
    panel.innerHTML = inspectionMarkup(result?.detail, message, key, !result || unobserved);
    if (phase) setTimeout(read, 2000);
  };
  read();
}
window.addEventListener("hashchange", openLocation);

initProviderAppSelect();
initUsageAppSelect();
initRequestAppSelect();
initResilienceAppSelect();
loadCachedProviderTemplates();
clearProviderForm("openclaw");
renderReadiness({});
renderRequestDetail(null);
renderStreamCheckResults([]);
renderConnectionValues();
openLocation();

$("provider-clear")?.addEventListener("click", () => {
  startProvider($("provider-app").value);
});
$("provider-close")?.addEventListener("click", closeProvider);
$("request-close")?.addEventListener("click", () => {
  const id = requestSelectedId;
  clearRequestSelection();
  updateRequestControls();
  Array.from(document.querySelectorAll("[data-request-id]")).find(el => el.dataset.requestId === id)?.focus();
});
$("request-more")?.addEventListener("click", () => setExtraFilters($("request-extra").hidden));

$("provider-app")?.addEventListener("change", () => {
  switchProviderAppScope($("provider-app").value);
  renderProviderTemplates();
});

$("provider-api-format")?.addEventListener("change", () => {
  if (typeof syncProviderProtocolFields === "function") syncProviderProtocolFields();
});

$("provider-template")?.addEventListener("change", () => {
  if ($("provider-template").value === "custom") {
    clearProviderForm($("provider-app").value, { preserveTemplate: "custom", expandAdvanced: true });
    return;
  }
  applyProviderTemplate();
  if (typeof syncProviderProtocolFields === "function") syncProviderProtocolFields();
});

if (!document.querySelector('link[rel="icon"]')) {
  const icon = document.createElement("link");
  icon.rel = "icon";
  icon.type = "image/svg+xml";
  icon.href = "/assets/moongate.svg";
  document.head?.appendChild(icon);
}

$("provider-template-load")?.addEventListener("click", () => {
  $("provider-template-file")?.click();
});

$("provider-template-reload")?.addEventListener("click", () => {
  loadProviderTemplates().catch(showError);
});

$("provider-template-file")?.addEventListener("change", (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  loadProviderTemplateFile(file).catch(showError).finally(() => {
    event.target.value = "";
  });
});

$("provider-form")?.addEventListener("input", providerFormChanged);
$("provider-form")?.addEventListener("change", providerFormChanged);

$("provider-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  runProviderAction(saveProvider);
});

$("provider-delete")?.addEventListener("click", () => {
  runProviderAction(deleteProviderFromForm);
});

$("provider-form-status")?.addEventListener("click", event => {
  const button = event.target.closest("[data-review-binding]");
  if (!button) return;
  preferredBindingProvider = {scope:button.dataset.reviewBinding, focus:true};
  setProviderStatus("");
  navigateToPage("bindings");
});

$("provider-test")?.addEventListener("click", () => {
  runProviderAction(testProviderFromForm);
});

$("provider-models-refresh")?.addEventListener("click", () => {
  refreshProviderModels().catch(showError);
});

$("provider-connect-app")?.addEventListener("click", () => {
  preferredBindingProvider = {scope: $("provider-original-app").value, id: $("provider-original-id").value};
  navigateToPage("bindings");
});

dashboardStarted = true;
refresh().catch(showError);

const supportedRefreshIntervals = new Set([0, 5000, 10000, 30000, 60000]);

function normalizedRefreshInterval(value) {
  return supportedRefreshIntervals.has(value) ? value : 30000;
}

async function scheduleDashboardRefresh() {
  const settings = await safeGetJson(endpoints.settings);
  const interval = normalizedRefreshInterval(
    settings.ok ? settings.data?.usageDashboardRefreshIntervalMs : undefined,
  );
  if (interval === 0) return;
  setTimeout(async () => {
    const editingBinding = activePage === "overview" && (bindingBusy.size || bindingPlanBusy ||
      document.querySelector('#binding-rows .connection-item details[open], #binding-rows select:focus'));
    if (!document.hidden && !editingBinding && !["operations", "advanced", "transcripts", "requests"].includes(activePage)) {
      await refresh().catch(showError);
    }
    scheduleDashboardRefresh().catch(showError);
  }, interval);
}

scheduleDashboardRefresh().catch(showError);

document.querySelector('.overview-details')?.addEventListener('toggle', event => { if (event.target.open) refresh().catch(showError); });
$("resilience")?.closest('details')?.addEventListener('toggle', event => { if (event.target.open) loadResilience().catch(showError); });
