///|
async fn ProxyService::request_candidates(
  self : ProxyService,
  usage : UsageRequest,
  app : String,
  w : @httpx.ResponseWriter,
) -> Array[ProviderRouteTarget]? {
  let selection = usage.selection
  if selection.error is Some(reason) {
    usage.write_provider_selection_error(self, app, reason, w)
    return None
  }
  guard usage.current_provider_id() is Some(_) else {
    usage.write_provider_selection_error(self, app, NoProviderCapacity, w)
    return None
  }
  Some(selection.providers)
}

///|
// Only copy the routing facts we can explain. Never persist arbitrary request
// fields, raw headers, tool arguments or credential material in this projection.
fn request_reasoning(request : Json) -> String? {
  let value = match request {
    { "reasoning_effort": String(effort), .. }
    | { "reasoning": { "effort": String(effort), .. }, .. } => effort
    _ => return None
  }
  if ["none", "minimal", "low", "medium", "high", "xhigh"].contains(value) {
    Some(value)
  } else {
    None
  }
}

///|
fn request_workload(body : Json) -> String {
  // Only the current turn matters. Replaying older tool messages as context
  // must not mark every subsequent user turn as a tool result.
  let messages = match body {
    { "messages": Array(rows), .. }
    | { "input": Array(rows), .. }
    | { "contents": Array(rows), .. } => rows
    _ => []
  }
  let result = match messages.last() {
    Some({ "role": "tool", .. })
    | Some(
      { "type": String("function_call_output" | "custom_tool_call_output"), .. },
    ) => true
    Some({ "content": Array(items), .. })
    | Some({ "parts": Array(items), .. }) =>
      items.any(item => {
        item is { "type": "tool_result", .. } ||
        item is { "functionResponse": Object(_), .. }
      })
    _ => false
  }
  if result {
    return "tool_result"
  }
  if body is { "tools": Array([_, ..]), .. } {
    "tools"
  } else {
    "chat"
  }
}

///|
fn UsageRequest::note_input(self : UsageRequest, json : Json) -> Unit {
  self.context.trace["workload"] = Json(request_workload(json))
  self.context.trace["requestedEffort"] = optional_string_json(
    request_reasoning(json),
  )
  self.context.trace["explicitModel"] = Json(json is { "model": String(_), .. })
}

///|
fn ProviderRouteTarget::access_method(self : ProviderRouteTarget) -> String {
  match self.provider_type {
    Some("codex_oauth") => "oauth"
    Some("acp" | "acp_text") => "acp"
    _ => "api"
  }
}

///|
fn ProviderRouteTarget::same_route(
  self : ProviderRouteTarget,
  old : ProviderRouteTarget,
) -> Bool {
  self.provider_type == old.provider_type &&
  self.api_format == old.api_format &&
  self.base_url == old.base_url &&
  self.is_full_url == old.is_full_url &&
  self.api_key == old.api_key &&
  self.model_mapping.map(m => m.to_json()) ==
  old.model_mapping.map(m => m.to_json()) &&
  self.codex_fast_mode == old.codex_fast_mode &&
  self.claude_desktop_mode == old.claude_desktop_mode &&
  self.claude_desktop_model_routes.map((_, v) => v.to_json()) ==
  old.claude_desktop_model_routes.map((_, v) => v.to_json()) &&
  self.billing_source() == old.billing_source() &&
  self.settings_config.bind(s => json_string_field(s, "githubAccountId")) ==
  old.settings_config.bind(s => json_string_field(s, "githubAccountId"))
}

///|
fn ProviderRouteTarget::billing_source(self : ProviderRouteTarget) -> String {
  match self.settings_config {
    Some({ "billingSource": "plan", .. }) => "plan"
    Some({ "billingSource": "metered", .. }) => "metered"
    _ => "unknown"
  }
}

///|
fn UsageRequest::note_selection(
  self : UsageRequest,
  router : ProviderRouter,
  scope : String,
) -> Unit {
  let trace = self.context.trace
  let id = router.current_provider_id(scope)
  let selected = id.bind(id => router.provider_by_id(scope, id))
  trace["selectedProvider"] = optional_string_json(id)
  trace["selectedName"] = optional_string_json(
    selected.map(p => p.provider_name),
  )
  trace["selectedRevision"] = optional_string_json(
    selected.bind(p => p.revision),
  )
  trace["reason"] = Json(self.selection.branch)
  if !trace.contains("workload") {
    trace["workload"] = "unknown"
  }
}

///|
fn UsageRequest::note_provider(
  self : UsageRequest,
  provider : ProviderRouteTarget,
) -> Unit {
  let trace = self.context.trace
  trace["revision"] = optional_string_json(provider.revision)
  trace["billing"] = Json(provider.billing_source())
  trace["access"] = Json(provider.access_method())
  trace["defaultModel"] = optional_string_json(
    match provider.model_mapping {
      Some(mapping) => mapping.default_model
      None => None
    },
  )
  if trace.contains("attempts") {
    trace["initialReason"] = Json(self.selection.branch)
    trace["reason"] = "failover"
  }
}

///|
fn UsageRequest::note_outbound(
  self : UsageRequest,
  body : Json,
  format : String,
) -> Json {
  let context = self.context
  if json_string_field(body, "model") is Some(model) {
    context.outbound_model = Some(model)
  }
  context.trace["format"] = Json(format)
  context.trace["sentModel"] = optional_string_json(context.outbound_model)
  context.trace["sentEffort"] = optional_string_json(request_reasoning(body))
  body
}

///|
fn UsageRequest::note_attempt(
  self : UsageRequest,
  provider_id : String,
  code : Int32,
) -> Unit {
  let trace = self.context.trace
  let attempts = match trace.get("attempts") {
    Some(Array(attempts)) => attempts
    _ => []
  }
  attempts.push({
    "providerId": provider_id,
    "providerName": optional_string_json(self.context.provider_name),
    "status": code,
    "revision": trace.get("revision").unwrap_or(Json::null()),
    "billing": trace.get("billing").unwrap_or(Json::null()),
    "access": trace.get("access").unwrap_or(Json::null()),
    "model": optional_string_json(self.context.outbound_model),
  })
  trace["attempts"] = Json::array(attempts)
}

///|
// The existing, explicitly enabled and ordered failover queue is the consent
// boundary. An auth failure or unusable candidate never implies permission
// to use a different billing path outside that queue.
fn ProviderRouter::allows_fallback(
  self : ProviderRouter,
  app : String,
  prior : String,
  next : ProviderRouteTarget,
  auto~ : Bool = self.auto_failover_enabled_for_app(app),
) -> Bool {
  guard self.provider_by_id(app, prior) is Some(previous) else { return false }
  if previous.access_method() == next.access_method() &&
    previous.billing_source() == next.billing_source() {
    return true
  }
  let queue = self.failover_queues.get(app).unwrap_or([])
  auto && queue.contains(prior) && queue.contains(next.provider_id)
}
