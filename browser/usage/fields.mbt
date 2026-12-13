///|
/// Build exports and collection entries from an explicit metadata allowlist.
/// Do not copy raw request bodies, upstream errors or new response fields.
fn evidence(row : Value) -> Array[(String, String)] {
  let t = trace(row)
  let error = get(t, "selectionError")
  let outcome = if truth(call(global("localRouteErrors"), "has", [error])) {
    error
  } else {
    get(t, "outcome")
  }
  let previous = []
  each(attempts(row), fn(a) {
    previous.push(
      join(
        [
          get(a, "providerId"),
          get(a, "access"),
          get(a, "billing"),
          get(a, "status"),
        ],
        " ",
      ),
    )
  })
  [
    ("Model outcome", request_value(outcome)),
    ("Stage", request_value(arg(stage(row)))),
    ("Selected provider", request_value(get(t, "selectedProvider"))),
    ("Previous attempts", request_value(arg(previous.join("; ")))),
    ("Access", request_value(get(t, "access"))),
    ("Billing source", request_value(get(t, "billing"))),
    ("Forwarded model", request_value(get(t, "sentModel"))),
    ("Reported model", request_value(get(t, "reportedModel"))),
    ("First event ms", measure(get(t, "firstEventMs"), nil())),
  ]
}

///|
fn basic_fields(row : Value) -> Array[(String, String)] {
  let field = fn(key : String) { request_value(get(row, key)) }
  let tokens = fn(key : String) {
    if truth(trace(row)) && !has(trace(row), "usageReported") {
      Unknown
    } else {
      field(key)
    }
  }
  [
    ("Request ID", field("requestId")),
    ("Created UTC", request_time(get(row, "createdAt"))),
    ("App", field("appType")),
    ("Provider ID", field("providerId")),
    ("Provider", field("providerName")),
    ("Model", field("model")),
    ("Request model", field("requestModel")),
    ("Pricing model", field("pricingModel")),
    ("HTTP status", field("statusCode")),
    ("Estimated cost USD", estimate(row)),
    ("Input tokens", tokens("inputTokens")),
    ("Output tokens", tokens("outputTokens")),
    ("Cache read tokens", tokens("cacheReadTokens")),
    ("Cache write tokens", tokens("cacheCreationTokens")),
    ("Latency ms", measure(get(row, "latencyMs"), nil())),
    ("First token ms", measure(get(row, "firstTokenMs"), nil())),
    ("Duration ms", measure(get(row, "durationMs"), nil())),
    ("Streaming", field("isStreaming")),
    ("Data source", field("dataSource")),
  ]
}

///|
fn safe(row : Value) -> Array[(String, String)] {
  basic_fields(row) + evidence(row)
}

///|
fn pairs(values : Array[(String, String)]) -> Value {
  arg(
    FixedArray::makei(values.length(), fn(i) {
      let pair : FixedArray[String] = [values[i].0, values[i].1]
      pair
    }),
  )
}

///|
fn render_fields(fields : Array[(String, String)]) -> String {
  let out = StringBuilder()
  for (name, value) in fields {
    let display = if value == Unknown { html(value) } else { esc(value) }
    out.write_string(
      (
        $|<div><span>\{html(name)}</span><strong>\{display}</strong></div>
      ),
    )
  }
  out.to_string()
}

///|
fn detail_markup(detail : Value, message : String) -> String {
  if !truth(detail) {
    return render_fields([("Status", message)])
  }
  let fields = basic_fields(detail)
  let route = trace(detail)
  if !truth(route) {
    return render_fields(fields)
  }
  let refused = unsent(detail)
  let primary = []
  let metadata = []
  if truth(refused) {
    primary.push(("Selected provider", field(refused, "name")))
    primary.push(("Status", result(detail)))
    if has(route, "blockedFallback") {
      primary.push(("Blocked fallback", field(route, "blockedFallback")))
    }
    primary.push(("Next step", label(advice(detail))))
    primary.push(
      ("Requested model", first_text(detail, ["requestModel", "model"], "")),
    )
    for entry in fields {
      if ["Request ID", "App", "HTTP status", "Created UTC"].contains(entry.0) {
        metadata.push(entry)
      }
    }
  } else {
    for entry in route_fields(detail) {
      primary.push(entry)
    }
    for entry in fields {
      match entry.0 {
        "Provider" | "HTTP status" | "Duration ms" | "Estimated cost USD" =>
          primary.push(entry)
        "Model"
        | "Request model"
        | "First token ms"
        | "Latency ms"
        | "Streaming" => ()
        _ => metadata.push(entry)
      }
    }
  }
  (
    $|\{render_fields(primary)}<details><summary>\{html("Request metadata")}</summary><div class="detail-grid">\{render_fields(metadata)}</div></details>
  )
}

///|
fn render_detail(detail : Value, message : Value) -> Unit {
  let title = if absent(message) {
    "No request selected"
  } else {
    text(message)
  }
  hide("detail-panel", !truth(detail) && title == "No request selected")
  update(
    "request-detail-id",
    text(fallback(global("requestSelectedId"), arg("No selection"))),
  )
  let target = request("detail")
  if !absent(target) {
    target.set_with_string("innerHTML", detail_markup(detail, title))
  }
}
