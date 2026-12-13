///|
fn string(value : Value) -> String {
  global("String").apply([value])
}

///|
fn shown(
  data : Value,
  key : String,
  missing~ : String = "unavailable",
) -> String {
  let value = prop(data, key)
  if absent(value) {
    missing
  } else {
    string(value)
  }
}

///|
fn quoted(data : Value, key : String) -> String {
  text(call(global("JSON"), "stringify", [prop(data, key)]))
}

///|
fn rate(part : Double, total : Double) -> String {
  if total == 0.0 {
    return "unavailable (0 requests)"
  }
  let percent = text(call(arg(100.0 * part / total), "toFixed", [arg(1)]))
  string(arg(part)) + "/" + string(arg(total)) + " (" + percent + "%)"
}

///|
fn percentile_line(value : Value) -> String {
  let sample = shown(value, "sample_count")
  let p50 = shown(value, "p50_ms")
  let p95 = shown(value, "p95_ms")
  let p99 = shown(value, "p99_ms")
  "n=\{sample}; p50 \{p50}, p95 \{p95}, p99 \{p99} ms (nearest rank)"
}

///|
fn sample_warning(value : Value) -> String {
  if count(value, "sample_count") < 20.0 {
    "n<20"
  } else {
    "n>=20"
  }
}

///|
fn side_report(name : String, row : Value) -> String {
  if absent(row) {
    return name + ": unavailable; no classified retained requests"
  }
  let value = fn(key) { shown(row, key) }
  let share = fn(key) { rate(count(row, key), count(row, "total")) }
  let latency = prop(row, "latency")
  let first = prop(row, "first_event")
  let coverage = rate(
    count(first, "sample_count"),
    count(row, "streaming_successful"),
  )
  let models = []
  each(prop(row, "successful_response_model_mix"), fn(m) {
    models.push(quoted(m, "model") + "=" + shown(m, "count"))
  })
  let mix = if models.is_empty() { "unavailable" } else { models.join(", ") }
  let lines =
    $|\{name}: provider ID \{quoted(row,"provider_id")}; explicit request model \{quoted(row,"request_model")}
    $|Requests: \{value("total")}; successful 2xx without recorded error: \{value("successful")}
    $|Status proportions: 2xx \{share("status_2xx")}; 4xx \{share("status_4xx")}; 5xx \{share("status_5xx")}; other \{share("status_other")}
    $|Successful elapsed latency: \{percentile_line(latency)}
    $|Elapsed exclusions: \{value("unsuccessful_excluded")} unsuccessful; \{value("invalid_latency_excluded")} missing/nonpositive elapsed among successes
    $|First accepted stream event: \{percentile_line(first)}
    $|First-event coverage: \{coverage} successful streaming requests
    $|First-event exclusions: \{value("missing_first_event_excluded")} missing; \{value("invalid_first_event_excluded")} negative/after elapsed; \{value("first_event_invalid_elapsed_excluded")} missing/nonpositive elapsed
    $|Oldest: \{value("oldest_utc")}; newest: \{value("newest_utc")}
    $|Successful stored response-model mix (separate from request model): \{mix}; missing \{value("missing_successful_response_model")}
    $|Small-sample warning: elapsed \{sample_warning(latency)}; first-event \{sample_warning(first)}. Percentiles are descriptive only.
  lines
}

///|
fn report() -> Value {
  if !current() {
    return nil()
  }
  let data = state.snapshot
  let value = fn(key) { shown(data, key) }
  let a = selected("a")
  let b = selected("b")
  let description = if !absent(a) && same(a, b) {
    "A and B are the same cohort."
  } else {
    "A and B are exact cohorts from the same captured snapshot."
  }
  let start = shown(data, "start_utc", missing="all retained")
  let lines =
    $|MoonGate retained-request cohort comparison
    $|App: \{quoted(data,"app_type")}; streaming: \{value("streaming")}; interval: \{value("period")}
    $|UTC bounds [inclusive, exclusive): \{start} to \{value("end_utc_exclusive")}
    $|Captured: \{value("captured_at_utc")} (\{value("captured_at_ms")} epoch ms)
    $|Retained store: \{value("retained_rows")} rows; matching proxy interval: \{value("proxy_interval_rows")}
    $|Scoped exclusions: imported \{value("imported_excluded")}; outside interval \{value("outside_interval_excluded")}; invalid timestamp \{value("invalid_timestamp_excluded")}
    $|Unclassified matching proxy rows: missing explicit request_model \{value("missing_request_model_unclassified")}; missing provider ID \{value("missing_provider_id_unclassified")}
    $|Matching oldest: \{value("oldest_utc")}; newest: \{value("newest_utc")}
    $|Bounds: at most \{value("row_limit")} retained rows and \{value("response_byte_limit")} response bytes; oversize refused, never truncated.
    $|Retention is incomplete history: older requests may have been evicted. Imports and rollups never supply timing samples.
    $|
    $|\{side_report("A",a)}
    $|
    $|\{side_report("B",b)}
    $|
    $|\{description}
    $|Successful means 2xx with no recorded error; status proportions count every classified row. Empty samples are unavailable, not zero.
    $|The successful stored model field may use a fallback when the upstream response omits its model; its mix is not proof of the actual response model. Error rows do not supply this mix.
    $|First accepted stream event is not guaranteed first-token timing. Stored duration duplicates elapsed time; proxy overhead and provider causality cannot be inferred.
    $|Different workloads, retained coverage and sample sizes limit comparison. No ranking, SLA, savings, cost, or routing recommendation is made.
  arg(lines)
}

///|
fn summary(side : String) -> String {
  let row = selected(side)
  let name = side.to_upper()
  if absent(row) {
    return name + ": " + label("No data")
  }
  let latency = prop(row, "latency")
  let p50 = shown(latency, "p50_ms", missing="—")
  let p95 = shown(latency, "p95_ms", missing="—")
  let lines =
    $|\{name}: \{shown(row,"provider_id")} / \{shown(row,"request_model")}
    $|\{label("Requests")}: \{shown(row,"total")} · \{label("Successful")}: \{shown(row,"successful")}
    $|p50 \{p50} ms · p95 \{p95} ms · n=\{shown(latency,"sample_count")}
  lines
}

///|
fn render() -> Unit {
  let data = report()
  if absent(data) {
    update("report", NoComparison)
    update("summary", label(NoComparison))
  } else {
    update("report", text(data))
    update("summary", summary("a") + "\n\n" + summary("b"))
  }
  disable("export", absent(data))
}

///|
fn download() -> Unit {
  let data = report()
  if absent(data) {
    return
  }
  let options = obj()
  options.set_with_string("type", "text/plain;charset=utf-8")
  let parts : FixedArray[String] = [text(data) + "\n"]
  let blob : Value = global("Blob").new([arg(parts), options])
  let url = call(global("URL"), "createObjectURL", [blob])
  let link = call(global("document"), "createElement", [arg("a")])
  link.set_with_string("href", url)
  link.set_with_string("download", "moongate-retained-cohort-comparison.txt")
  ignore(call(prop(global("document"), "body"), "appendChild", [link]))
  ignore(call(link, "click", []))
  ignore(call(link, "remove", []))
  let revoke = fn() { ignore(call(global("URL"), "revokeObjectURL", [url])) }
  ignore(call(@js.globalThis, "setTimeout", [arg(revoke), arg(1000)]))
}
