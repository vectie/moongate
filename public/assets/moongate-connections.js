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

function connectionGroups(rows) {
  return bindingGroups(rows).map(group => {
    const row = group.find(item => item.binding.installed && !item.warning) || group[0];
    const mixed = group.some(item => item.warning !== row.warning ||
      item.binding.bindingState !== row.binding.bindingState || item.binding.installed !== row.binding.installed);
    return {row, group, mixed, names:group.map(item => item.app.label).join(" + "),
      absent:group.every(item => !item.warning && !item.binding.installed && item.app.detectionSupported !== false)};
  });
}

function connectionSections(rows, render, expanded) {
  const groups = connectionGroups(rows);
  const unavailable = groups.filter(item => item.absent);
  return groups.filter(item => !item.absent).map(render).join("") + (!unavailable.length ? "" :
    `<details class="other-apps" ${expanded ? "open" : ""}><summary>${escapeHtml(uiLabel("Other supported apps"))}</summary>
      ${unavailable.map(render).join("")}</details>`);
}

function providerCaption(provider) {
  const model = provider.modelMapping?.defaultModel || provider.model;
  const billing = provider.billing || provider.billingSource || provider.settingsConfig?.billingSource;
  return content(provider.name || provider.id) + (model ? " · " + content(model) : "") +
    (billing && billing !== "unknown" ? " · " + escapeHtml(billingLabel(billing)) : "");
}

function priorityNotice(facts) {
  if (!facts.different) return "";
  const {first, selected} = facts;
  const plan = (selected.billingSource || selected.settingsConfig?.billingSource) === "plan";
  return `<p class="priority-notice">${escapeHtml(uiLabel(plan && first.billing === "metered"
    ? "A pay-per-use account goes before your plan." : "Queue priority overrides the default."))}</p>`;
}
