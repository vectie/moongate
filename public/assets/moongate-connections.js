// One projection for the Apps table, graph and first-run journey.
function connectionState(row, provider, runtime = readinessState) {
  const binding = row.binding || {};
  const id = provider?.id || provider?.providerId || "";
  const scope = row.app.providerAppType || row.app.id;
  const test = provider ? savedProviderTestResult(provider, scope, id) : null;
  const saved = Boolean(provider);
  const enabled = saved && provider.enabled !== false;
  const selected = saved && binding.currentProviderId === id;
  const wired = selected && binding.bound === true && binding.bindingState === "bound" && binding.takeoverEnabled !== false;
  const tested = test?.networkRequestPerformed === true && test?.success === true;
  const running = runtime.healthOk === true && runtime.proxyRunning === true;
  const blocked = Boolean(binding.next?.error && !binding.next.policy);
  const ready = !row.warning && binding.installed === true && binding.bindingMode !== "manual" && wired && enabled && running && !blocked;
  let label = "Not connected";
  let tone = "warn";
  if (row.warning) { label = "Connection unavailable"; tone = "bad"; }
  else if (!binding.installed && row.app.detectionSupported !== false) label = "Not installed";
  else if (binding.bindingMode === "manual") label = "Manual setup";
  else if (!saved) label = "Add a provider";
  else if (binding.selectionRequired) label = "Choose a default provider";
  else if (selected && binding.bindingState === "stale") { label = "Needs repair"; tone = "bad"; }
  else if (!enabled) label = "Provider paused";
  else if (binding.bindingState === "stale" || (binding.bound && !wired)) { label = "Needs repair"; tone = "bad"; }
  else if (!wired) label = "Not connected";
  else if (!running) label = "Routing stopped";
  else if (blocked) { label = "Route blocked"; tone = "warn"; }
  else { label = "Connected"; tone = "good"; }
  return {saved, enabled, selected, wired, tested, running, ready, label, tone, test};
}

function configuredConnectionProvider(row) {
  return row.providers.find(p => (p.builtIn !== true || row.binding.bound) &&
    (p.id || p.providerId) === row.binding.currentProviderId)
    || row.providers.find(p => p.builtIn !== true && p.enabled !== false)
    || row.providers.find(p => p.builtIn !== true);
}

// A candidate may help the user get started, but is not a saved connection.
function connectionFacts(row) {
  const {app, binding} = row;
  const scope = app.providerAppType || app.id;
  const provider = configuredConnectionProvider(row);
  const state = connectionState(row, provider);
  const wired = !row.warning && binding.installed && state.wired;
  const selected = wired ? provider : null;
  const next = wired ? binding.next : null;
  const first = next && !next.policy && !next.error && state.running ? next.first : null;
  const different = !!first && first.id !== selected.id;
  const latest = wired ? row.activity?.latest : null;
  const sent = latest?.providerId && latest.providerId !== "unknown" ? latest : null;
  return {scope, state, selected, next, first, different, sent};
}

// Only a recent real request for this configuration can establish delivery.
// The Moon workspace sends a shared scope, not a client identity.
function appHealth(row, facts = connectionFacts(row), now = Date.now() / 1000) {
  const {state, selected, scope, next, sent, different} = facts;
  const {binding, activity} = row;
  const status = (label, section, tone = "") => ({label, section, tone});
  const attention = (label, tone = "bad") => status(label, "attention", tone);
  if (row.warning) return attention("Cannot verify");
  if (!binding.installed && row.app.detectionSupported !== false) return status("Not detected", "other");
  if (binding.bindingMode === "manual") return status("Manual setup", "manual");
  if (binding.workspaceInitialized === false) return attention("Initialize workspace", "warn");
  if (binding.selectionRequired) return attention("Choose a default provider");
  if (binding.bindingState === "stale" || (binding.bound && !selected)) return attention("Needs repair");
  if (!selected) return status("Not connected", "setup");
  if (!state.enabled) {
    if (different) return attention("Default paused; backup active", "warn");
    if (state.running && next?.policy) return attention("Default paused; check policy", "warn");
    return status("Provider paused", "paused", "warn");
  }
  const wired = status("Setup verified", "wired");
  if (!state.running) return wired;
  if (next?.error && !next.policy) return attention("Route blocked");
  if (activity?.failed) return attention("Cannot verify");
  const latest = activity?.latest;
  const current = item => item?.selectedProvider === selected.id &&
    item.createdAt <= now && now - item.createdAt < 86400;
  const shared = scope === "openclaw";
  if (current(latest) && !latest.selectionError && latest.success === false && latest.outcome !== "cancelled") {
    return attention(shared ? "Shared request failed" : "Request failed");
  }
  if (activity?.incidents?.some(issue => current(issue.latest))) {
    return attention(shared ? "Shared route needs review" : "Unresolved failure", "warn");
  }
  if (different || (current(sent) && sent.success && activity.degraded?.some(d => d.requestId === sent.requestId))) {
    return attention(different ? "Different first choice" : "Backup used", "warn");
  }
  if (next?.over) return attention("Limit reached", "warn");
  return !shared && current(sent) && sent.providerId === selected.id && sent.success === true
    ? status("Working", "wired", "good") : wired;
}

function connectionSections(rows, render, expanded) {
  const sections = new Map([
    ["attention", "Needs attention"], ["wired", "Connected apps"], ["paused", "Paused"],
    ["setup", "Not connected"], ["manual", "Manual setup"], ["other", "Other supported apps"]
  ]);
  const buckets = new Map();
  for (const group of bindingGroups(rows)) {
    const row = group.find(item => item.binding.installed && !item.warning) || group[0];
    const states = group.map(item => appHealth(item));
    const key = [...sections.keys()].find(k => states.some(state => state.section === k));
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push({row, group, states, names:group.map(item => item.app.label).join(" + "), absent:key === "other"});
  }
  return [...sections].map(([key, title]) => {
    if (!buckets.has(key)) return "";
    const body = buckets.get(key).map(render).join("");
    const heading = escapeHtml(uiLabel(title));
    if (key === "other" || key === "manual") return `<details class="other-apps" data-group="${key}" ${expanded.has(key) ? "open" : ""}><summary>${heading}</summary>${body}</details>`;
    return `<h2 class="health-heading">${heading}</h2>${body}`;
  }).join("");
}

function expandedGroups(target) {
  return new Set(Array.from(target.querySelectorAll(".other-apps[open]"), el => el.dataset.group));
}

function providerCaption(provider) {
  const model = provider.modelMapping?.defaultModel || provider.model;
  const billing = provider.billing || provider.billingSource || provider.settingsConfig?.billingSource;
  return content(provider.name || provider.id) + (model ? " · " + content(model) : "") +
    (billing && billing !== "unknown" ? " · " + escapeHtml(billingLabel(billing)) : "");
}

function priorityNotice(facts) {
  if (!facts.different) return "";
  const {first, selected, state} = facts;
  if (!state.enabled) return "";
  const plan = (selected.billingSource || selected.settingsConfig?.billingSource) === "plan";
  return `<p class="priority-notice">${escapeHtml(uiLabel(plan && first.billing === "metered"
    ? "A pay-per-use account goes before your plan." : "Queue priority overrides the default."))}</p>`;
}
