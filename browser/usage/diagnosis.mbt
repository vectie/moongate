///|
const Unknown = "Unavailable"

///|
fn request_time(value : Value) -> String {
  if absent(value) || same(value, arg("")) || !finite(arg(number(value))) {
    return Unknown
  }
  let d = date(arg(number(value) * 1000.0))
  if finite(call(d, "getTime", [])) {
    text(call(d, "toISOString", []))
  } else {
    Unknown
  }
}

///|
fn local_time(seconds : Value) -> String {
  let d = date(arg(number(seconds) * 1000.0))
  if absent(seconds) || !finite(call(d, "getTime", [])) {
    label(Unknown)
  } else {
    text(call(d, "toLocaleString", [locale()]))
  }
}

///|
fn request_value(value : Value) -> String {
  if value.is_string() || value.is_number() || value.is_bool() {
    let s = string(value)
    if !s.trim().is_empty() {
      return s
    }
  }
  Unknown
}

///|
fn measure(value : Value, unit : Value) -> String {
  let n = number(value)
  if absent(value) || same(value, arg("")) || !finite(arg(n)) || n < 0 {
    return Unknown
  }
  string(value) +
  text(unit) +
  (if n == 0 { " (zero or unavailable)" } else { "" })
}

///|
fn trace(row : Value) -> Value {
  get(row, "route")
}

///|
fn unsent(row : Value) -> Value {
  let route = fallback(trace(row), row)
  if !has(route, "selectionError") ||
    (has(row, "providerId") && field(row, "providerId") != "unknown") ||
    size(get(route, "attempts")) > 0 {
    return nil()
  }
  let message = call(global("localRouteErrors"), "get", [
    get(route, "selectionError"),
  ])
  record([
    (
      "name",
      arg(
        first_text(
          route,
          ["selectedName", "selectedProvider"],
          label("No provider selected"),
        ),
      ),
    ),
    ("reason", arg(label(text(fallback(message, arg("No eligible provider")))))),
  ])
}

///|
fn result(row : Value) -> String {
  let blocked = unsent(row)
  if truth(blocked) {
    return label("Not sent") + " · " + field(blocked, "reason")
  }
  let outcome = first_text(trace(row), ["outcome"], field(row, "outcome"))
  label(
    match outcome {
      "completed" => "Completed"
      "tool_call" => "Tool call returned"
      "incomplete" => "Incomplete output"
      "upstream_error" => "Upstream failed"
      "cancelled" => "Cancelled by client"
      "missing_terminal" => "Stream ended early"
      _ =>
        if number(get(row, "statusCode")) >= 400 || has(row, "errorMessage") {
          "Failed"
        } else {
          "Outcome unknown"
        }
    },
  )
}

///|
fn scenario(row : Value) -> String {
  let task = match field(row, "workload") {
    "chat" => "Chat"
    "tools" => "With tools"
    "tool_result" => "Tool result sent"
    _ => "Unknown"
  }
  label(task) +
  " · " +
  label(if has(row, "streaming") { "Streaming" } else { "Non-streaming" })
}

///|
fn advice(row : Value) -> String {
  let refusal = first_text(
    trace(row),
    ["selectionError"],
    field(row, "selectionError"),
  )
  match refusal {
    "moongate_provider_paused" =>
      return "Resume the provider or choose another in Connections."
    "moongate_provider_selection_required" =>
      return "Choose a default provider in Connections."
    "moongate_fallback_restricted" =>
      return "Review the backup queue in Connections or turn off backup to use the selected provider."
    _ => ()
  }
  if text(fallback(arg(refusal), get(row, "reason"))).has_suffix(
      "provider_quota_exhausted",
    ) {
    return "Check the saved estimate limits and available backups."
  }
  let status = get(row, "statusCode")
  if same(status, arg(429)) {
    return "Check quota and rate limits before retrying."
  }
  if same(status, arg(401)) || same(status, arg(403)) {
    return "Check the provider credentials and model access."
  }
  if refusal != "" || field(row, "stage") == "routing" {
    return "Check the selected provider and fallback queue."
  }
  match first_text(row, ["outcome"], field(trace(row), "outcome")) {
    "incomplete" => "Check the output limit and model restrictions."
    "missing_terminal" =>
      "Check the upstream stream and any partial output before retrying."
    _ => "Check the upstream status before retrying."
  }
}

///|
fn estimate(row : Value) -> String {
  let route = trace(row)
  let amount = get(row, "totalCostUsd")
  if truth(route) &&
    (
      !yes(route, "usageReported") ||
      field(route, "access") != "api" ||
      field(route, "billing") == "plan" ||
      (!has(route, "pricingKnown") && !(number(amount) > 0))
    ) {
    return Unknown
  }
  measure(amount, nil())
}

///|
fn billing(source : Value) -> String {
  label(
    match text(source) {
      "plan" => "Subscription or plan"
      "metered" => "Pay per use"
      _ => "Unknown"
    },
  )
}

///|
fn attempts(row : Value) -> Value {
  let values = get(trace(row), "attempts")
  if list(values) {
    filter(values, a => !same(get(a, "providerId"), get(row, "providerId")))
  } else {
    array()
  }
}

///|
fn stage(row : Value) -> String {
  let route = trace(row)
  if has(route, "selectionError") {
    "routing"
  } else if has(route, "outcome") {
    if has(row, "isStreaming") {
      "stream"
    } else {
      "response"
    }
  } else if truth(route) && number(get(row, "statusCode")) >= 400 {
    "upstream"
  } else {
    ""
  }
}

///|
fn join(values : Array[Value], separator : String) -> String {
  values.filter(truth).map(string).join(separator)
}

///|
fn route_fields(row : Value) -> Array[(String, String)] {
  let t = trace(row)
  if !truth(t) {
    return []
  }
  let fields = [("Model outcome", result(row))]
  let add = fn(key : String, value : Value) {
    fields.push((key, request_value(value)))
  }
  if (
      has(row, "errorMessage") ||
      number(get(row, "statusCode")) >= 400 ||
      has(t, "selectionError")
    ) &&
    field(t, "outcome") != "cancelled" {
    let name = match stage(row) {
      "routing" => "Routing"
      "stream" => "Stream"
      "response" => "Response"
      "upstream" => "Upstream"
      _ => ""
    }
    if name != "" {
      fields.push(("Stage", label(name)))
    }
    fields.push(("Next step", label(advice(row))))
  }
  fields.push(
    (
      "Scenario",
      scenario(
        record([
          ("workload", get(t, "workload")),
          ("streaming", get(row, "isStreaming")),
        ]),
      ),
    ),
  )
  fields.push(("Billing source", billing(get(t, "billing"))))
  fields.push(
    (
      "Access",
      match field(t, "access") {
        "api" => "API"
        "oauth" => "OAuth"
        "acp" => "ACP"
        _ => Unknown
      },
    ),
  )
  if has(t, "reason") {
    let reasons = []
    for key in ["initialReason", "reason"] {
      if has(t, key) {
        reasons.push(
          label(
            match field(t, key) {
              "selected" => "Selected provider"
              "policy" => "Routing policy active"
              "queue" => "Fallback queue active"
              "failover" => "Switched provider"
              _ => "Unknown"
            },
          ),
        )
      }
    }
    fields.push(("Routing", reasons.join(" → ")))
  }
  if has(t, "selectionError") {
    add("Selection error", get(t, "selectionError"))
  }
  if has(t, "blockedFallback") {
    add("Blocked billing change", get(t, "blockedFallback"))
  }
  if has(t, "selectedProvider") &&
    !same(get(t, "selectedProvider"), get(row, "providerId")) {
    add(
      "Selected provider",
      fallback(get(t, "selectedName"), get(t, "selectedProvider")),
    )
  }
  each(attempts(row), fn(a) {
    let charge = if has(a, "billing") {
      arg(billing(get(a, "billing")))
    } else {
      nil()
    }
    add(
      "Previous attempt",
      arg(
        join(
          [
            fallback(get(a, "providerName"), get(a, "providerId")),
            get(a, "access"),
            charge,
            get(a, "model"),
            get(a, "status"),
          ],
          " · ",
        ),
      ),
    )
  })
  add("Default model", get(t, "defaultModel"))
  add(
    "Requested model",
    if has(t, "explicitModel") {
      get(row, "requestModel")
    } else {
      arg(label("Default"))
    },
  )
  add("Forwarded model", get(t, "sentModel"))
  add("Reported model", get(t, "reportedModel"))
  if has(t, "format") {
    add("Protocol", get(t, "format"))
  }
  if has(t, "requestedEffort") || has(t, "sentEffort") {
    let effort = fn(key : String) {
      first_text(t, [key], label("Not specified"))
    }
    let a = effort("requestedEffort")
    let b = effort("sentEffort")
    if a == b {
      fields.push(("Reasoning effort", a))
    } else {
      fields.push(("Routing override", a + " → " + b))
    }
  }
  if has(row, "isStreaming") {
    let ms = fn(t : Value) {
      if absent(t) {
        Unknown
      } else {
        string(t) + " ms"
      }
    }
    fields.push(("First event", ms(get(t, "firstEventMs"))))
    fields.push(("First output", ms(get(row, "firstTokenMs"))))
  }
  fields
}
