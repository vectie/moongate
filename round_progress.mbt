///|
// Caller-generated UUID per transport call, never a session or upstream ID.
fn valid_round_key(key : String) -> Bool {
  guard key.length() == 36 else { return false }
  for i in 0..<36 {
    if i == 8 || i == 13 || i == 18 || i == 23 {
      if key[i] != '-' {
        return false
      }
    } else if !(key[i] is ('a'..<='f' | '0'..<='9')) {
      return false
    }
  }
  true
}

///|
fn UsageRequest::track_round(
  self : UsageRequest,
  app : String,
  key : String?,
  evidence? : String,
) -> Unit {
  guard app == "openclaw" && key is Some(id) && valid_round_key(id) else {
    return
  }
  let stats = self.service.stats
  guard !stats.live_rounds.contains(id) && stats.retained_round(id) is None else {
    return
  }
  self.context.trace["roundKey"] = Json(id)
  if evidence is Some(body) {
    self.context.trace["requestSha256"] = Json(
      @crypto.bytes_to_hex_string(@crypto.sha256(@encoding/utf8.encode(body))),
    )
  }
  stats.live_rounds[id] = self.context
}

///|
fn UsageRequest::detach_round(self : UsageRequest) -> Unit {
  if self.context.trace.get("roundKey") is Some(String(id)) {
    self.service.stats.live_rounds.remove(id)
  }
}

///|
fn TrafficStats::retained_round(
  self : TrafficStats,
  key : String,
) -> RequestLog? {
  guard valid_round_key(key) else { return None }
  for i in (self.request_logs.length() - 1)>=..0 {
    let log = self.request_logs[i]
    if log.app_type == "openclaw" &&
      log.route is Some({ "roundKey": String(id), .. }) &&
      id == key {
      return Some(log)
    }
  }
  None
}

///|
fn TrafficStats::round_state(self : TrafficStats, key : String) -> String {
  if self.live_rounds.get(key) is Some(ctx) && !ctx.completed {
    if ctx.progress.first_output_ms is Some(_) {
      return "forwarding"
    }
    if ctx.outbound_model is Some(_) {
      return "waiting"
    }
    return "received"
  }
  guard self.retained_round(key) is Some(log) else { return "unobserved" }
  if log.error_message == Some("cancelled") {
    "cancelled"
  } else if request_log_is_success(log) {
    "completed"
  } else {
    "failed"
  }
}
