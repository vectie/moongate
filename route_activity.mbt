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
fn TrafficStats::route_activity(
  self : TrafficStats,
  scope : String,
  provider : String,
) -> Json {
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
    if !matching &&
      json_string_field(route, "selectedProvider") != Some(provider) {
      continue
    }
    if latest == Json::null() {
      latest = log.activity_json()
    }
    let success = request_log_is_success(log)
    if success && last_success == Json::null() {
      last_success = log.activity_json()
    }
    // Distinct models and distinct tool rounds cannot heal one another.
    let scenario : Json = [
      log.provider_id,
      log.request_model.unwrap_or(log.model),
      json_string_field(route, "sentModel").unwrap_or(log.model),
      workload,
      log.is_streaming,
    ]
    let key = scenario.stringify()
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
    "latest": latest,
    "lastSuccess": last_success,
    "incidents": Json::array(issues),
    "capabilities": Json::array(capabilities.values().to_array()),
  }
}
