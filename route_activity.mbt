///|
// Compute on demand over the bounded retained log, newest first. No durable
// incident database, secondary cache, provider calls or imported session data.
priv struct RouteIncident {
  latest : RequestLog
  reason : String
  stage : String
  mut first : Int32
  mut count : Int32
}

///|
fn RequestLog::activity_json(self : RequestLog) -> Json {
  {
    "selectedProvider": optional_string_json(
      self.route.bind(r => json_string_field(r, "selectedProvider")),
    ),
    "selectionError": optional_string_json(
      self.route.bind(r => json_string_field(r, "selectionError")),
    ),
    "selectedName": optional_string_json(
      self.route.bind(r => json_string_field(r, "selectedName")),
    ),
    "sentModel": optional_string_json(
      self.route.bind(r => json_string_field(r, "sentModel")),
    ),
    "requestId": self.request_id,
    "providerId": self.provider_id,
    "providerName": request_log_provider_name(self),
    "billing": self.route
    .bind(r => json_string_field(r, "billing"))
    .unwrap_or("unknown"),
    "reason": self.route
    .bind(r => json_string_field(r, "reason"))
    .unwrap_or("unknown"),
    "requestModel": optional_string_json(self.request_model),
    "model": self.model,
    "createdAt": self.created_at,
    "streaming": self.is_streaming,
    "statusCode": self.status_code,
    "success": request_log_is_success(self),
    "outcome": self.route
    .bind(route => json_string_field(route, "outcome"))
    .unwrap_or(request_log_terminal_outcome(self).id()),
    "workload": self.route
    .bind(route => json_string_field(route, "workload"))
    .unwrap_or("unknown"),
    "firstOutputMs": optional_int_json(self.first_token_ms),
    "durationMs": optional_int_json(self.duration_ms),
  }
}

///|
fn RequestLog::activity_stage(self : RequestLog) -> String {
  match self.route {
    Some({ "selectionError": String(_), .. }) => "routing"
    Some({ "outcome": String(_), .. }) =>
      if self.is_streaming {
        "stream"
      } else {
        "response"
      }
    _ => "upstream"
  }
}

///|
fn route_scenario(
  log : RequestLog,
  workload : String,
  id : String,
  model : String,
  revision : String?,
) -> String {
  let scenario : Json = [
    id,
    optional_string_json(revision),
    log.request_model.unwrap_or(model),
    model,
    workload,
    log.is_streaming,
  ]
  scenario.stringify()
}

///|
fn ProxyService::catalog_provider(
  self : ProxyService,
  app : String,
) -> ProviderRouteTarget? {
  if self.selection_required(app) {
    return None
  }
  let router = self.provider_router
  let id = router.current_provider_id(app)
  let configured = router.current_target(app).filter(p => p.enabled)
  if router.active_routing_policies.contains(app) ||
    !router.auto_failover_enabled_for_app(app) {
    return configured
  }
  let baseline = router.baseline(app, id, @async.now().to_int())
  for p in baseline.providers {
    if id is Some(prior) && !router.allows_fallback(app, prior, p) {
      continue
    }
    return Some(p)
  }
  configured
}

///|
fn ProviderRouteTarget::preview_json(self : ProviderRouteTarget) -> Json {
  {
    "id": self.provider_id,
    "name": self.provider_name,
    "billing": self.billing_source(),
    "model": self.binding_model(""),
  }
}

///|
// The queue may own the first attempt. A policy is conditional on session,
// load and canary assignment: never run the live scheduler for a preview.
fn ProviderRouter::next_route(
  self : ProviderRouter,
  scope : String,
  id : String,
  auto~ : Bool = self.auto_failover_enabled_for_app(scope),
) -> Json {
  guard self.provider_by_id(scope, id) is Some(selected) else {
    return Json::null()
  }
  let now = @async.now().to_int()
  let selection = self.baseline(scope, Some(id), now, auto~)
  let policy = self.active_routing_policies.get(scope)
  let mut prior = id
  let mut first = Json::null()
  let backups : Array[Json] = []
  let mut remaining = self.max_attempts_for_app(scope)
  for candidate in selection.providers {
    if remaining == 0 {
      break
    }
    if prior != candidate.provider_id &&
      !self.allows_fallback(scope, prior, candidate, auto~) {
      continue
    }
    if first == Json::null() {
      first = candidate.preview_json()
    } else {
      backups.push(candidate.preview_json())
    }
    remaining -= 1
    prior = candidate.provider_id
  }
  let conditional : Array[Json] = []
  if policy is Some(_) {
    for other in self.routing_pool_ids(scope) {
      if self.provider_by_id(scope, other) is Some(candidate) &&
        candidate.enabled &&
        self.allows_fallback(scope, id, candidate, auto~) &&
        !self.budget_blocks(candidate, policy=true) {
        conditional.push(candidate.preview_json())
      }
    }
  }
  {
    "policy": policy is Some(_),
    "candidates": Json::array(conditional),
    "queue": selection.branch == "queue",
    "first": first,
    "restricted": if first == Json::null() && selection.error is None {
      Json::array(selection.providers.map(p => p.preview_json()))
    } else {
      Json::null()
    },
    "direct": if auto &&
      policy is None &&
      self.baseline(scope, Some(id), now, auto=false).is_ok() {
      selected.preview_json()
    } else {
      Json::null()
    },
    "error": if first == Json::null() {
      Json(
        provider_selection_error_code(
          selection.error.unwrap_or(FallbackRestricted),
        ),
      )
    } else {
      Json::null()
    },
    "billing": selected.billing_source(),
    "backups": Json::array(backups),
    "limitMode": selected.limit_mode(),
    "over": self.over_budget(selected),
  }
}

///|
fn TrafficStats::route_activity(
  self : TrafficStats,
  scope : String,
  provider : String,
  router~ : ProviderRouter? = None,
) -> Json {
  let mut historical = false
  let pending : Map[String, Json] = Map([])
  let incidents : Map[String, RouteIncident] = Map([])
  let recovered : Map[String, Bool] = Map([])
  let capabilities : Map[String, Json] = Map([])
  let mut latest = Json::null()
  let mut last_success = Json::null()
  for i in (self.request_logs.length() - 1)>=..0 {
    let log = self.request_logs[i]
    guard log.app_type == scope && request_log_data_source(log) == "proxy" else {
      continue
    }
    guard log.route is Some(route) &&
      json_string_field(route, "workload") is Some(workload) else {
      continue
    }
    let matching = provider == "" || log.provider_id == provider
    let selected = json_string_field(route, "selectedProvider")
    let revision = json_string_field(route, "revision")
    let actual = router.bind(r => r.provider_by_id(scope, log.provider_id))
    let current = router.bind(r => r.provider_by_id(scope, provider))
    let attempts = match route {
      { "attempts": Array(items), .. } => items
      _ => []
    }
    let relevant = matching ||
      selected == Some(provider) ||
      attempts.any(a => json_string_field(a, "providerId") == Some(provider))
    if !relevant {
      continue
    }
    if router is Some(_) &&
      (
        (actual is Some(p) && p.revision != revision) ||
        (
          selected == Some(provider) &&
          current is Some(p) &&
          p.revision != json_string_field(route, "selectedRevision")
        )
      ) {
      historical = true
      continue
    }
    if latest == Json::null() {
      latest = log.activity_json()
    }
    // A local refusal is a request result, never a provider incident or a
    // capability observation. Current availability comes from the preview.
    if route is { "selectionError": String(_), .. } &&
      log.provider_id == "unknown" {
      continue
    }
    let success = request_log_is_success(log)
    if success && last_success == Json::null() {
      last_success = log.activity_json()
    }
    // A previous attempt isn't a second request. Keep it separate from terminal failures.
    for attempt in attempts {
      guard attempt is Object(obj) &&
        json_string_from_map(obj, "providerId") is Some(id) &&
        id != log.provider_id &&
        (provider == "" || id == provider || selected == Some(provider)) else {
        continue
      }
      let prior = json_string_from_map(obj, "revision")
      let origin = router.bind(r => r.provider_by_id(scope, id))
      if origin is Some(p) && p.revision != prior {
        historical = true
        continue
      }
      let model = json_string_from_map(obj, "model").unwrap_or(
        log.request_model.unwrap_or(log.model),
      )
      let k = route_scenario(log, workload, id, model, prior)
      if !recovered.contains(k) && !pending.contains(k) {
        pending[k] = {
          "requestId": log.request_id,
          "from": origin.map(p => p.provider_name).unwrap_or(id),
          "to": request_log_provider_name(log),
          "status": obj.get("status").unwrap_or(Json::null()),
          "success": success,
          "model": model,
          "workload": workload,
        }
      }
    }
    let key = route_scenario(
      log,
      workload,
      log.provider_id,
      json_string_field(route, "sentModel").unwrap_or(log.model),
      revision,
    )
    if log.error_message == Some("cancelled") {
      continue
    }
    if matching && !capabilities.contains(key) {
      capabilities[key] = log.activity_json()
    }
    if success {
      recovered[key] = true
      continue
    }
    if recovered.contains(key) {
      continue
    }
    let stage = log.activity_stage()
    let reason = json_string_field(route, "selectionError").unwrap_or(
      json_string_field(route, "outcome").unwrap_or(log.status_code.to_string()),
    )
    let incident_id = key + ":" + stage + ":" + reason
    match incidents.get(incident_id) {
      Some(issue) => {
        issue.count += 1
        issue.first = log.created_at
      }
      None =>
        incidents[incident_id] = {
          latest: log,
          reason,
          stage,
          first: log.created_at,
          count: 1,
        }
    }
  }
  let issues : Array[Json] = []
  for item in incidents.values() {
    issues.push({
      "latest": item.latest.activity_json(),
      "count": item.count,
      "first": item.first,
      "reason": item.reason,
      "stage": item.stage,
    })
  }
  {
    "next": router
    .map(r => r.next_route(scope, provider))
    .unwrap_or(Json::null()),
    "historical": historical,
    "degraded": Json::array(pending.values().to_array()),
    "latest": latest,
    "lastSuccess": last_success,
    "incidents": Json::array(issues),
    "capabilities": Json::array(capabilities.values().to_array()),
  }
}
