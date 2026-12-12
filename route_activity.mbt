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
fn ProviderRouter::next_route(
  self : ProviderRouter,
  scope : String,
  id : String,
) -> Json {
  // Describe configuration, never advance the scheduler or acquire permits.
  guard self.provider_by_id(scope, id) is Some(primary) else {
    return Json::null()
  }
  let backup : Array[Json] = []
  if self.auto_failover_enabled_for_app(scope) &&
    self.max_attempts_for_app(scope) > 1 {
    for other in self.ordered_failover_queue(scope) {
      guard other != id &&
        self.provider_by_id(scope, other) is Some(candidate) &&
        candidate.enabled &&
        self.allows_fallback(scope, id, candidate) else {
        continue
      }
      backup.push({
        "name": candidate.provider_name,
        "billing": candidate.billing_source(),
        "blocked": self.budget_blocks(candidate),
      })
    }
  }
  {
    "policy": self.active_routing_policies.contains(scope),
    "billing": primary.billing_source(),
    "backups": Json::array(backup),
    "limitMode": primary.limit_mode(),
    "over": self.over_budget(primary),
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
    let success = request_log_is_success(log)
    if success && last_success == Json::null() {
      last_success = log.activity_json()
    }
    // A previous attempt isn't a second request. Keep it separate from terminal failures.
    for attempt in attempts {
      guard attempt is Object(obj) &&
        json_string_from_map(obj, "providerId") is Some(id) &&
        id != log.provider_id &&
        (provider == "" || id == provider) else {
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
