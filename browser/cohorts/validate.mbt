///|
using @js {type Value}

///|
using @dom {arg, prop, call, absent, text, each, obj, global, by_id, listen, on}

///|
fn nil() -> Value {
  let n : @js.Nullable[Value] = @js.Nullable::null()
  arg(n)
}

///|
fn same(left : Value, right : Value) -> Bool {
  call(global("Object"), "is", [left, right]).cast()
}

///|
fn freeze(value : Value) -> Value {
  call(global("Object"), "freeze", [value])
}

///|
fn cardinal(v : Value) -> Double raise {
  guard call(global("Number"), "isSafeInteger", [v]).cast() else {
    fail("Invalid snapshot count")
  }
  let n : Double = v.cast()
  guard n >= 0.0 else { fail("Negative count") }
  n
}

///|
fn count(data : Value, key : String) -> Double {
  data.get_with_string(key)
}

///|
fn array_size(values : Value) -> Int32 raise {
  guard call(global("Array"), "isArray", [values]).cast() else {
    fail("Expected an array")
  }
  values.get_with_string("length")
}

///|
fn copy_counts(
  target : Value,
  source : Value,
  keys : Array[String],
) -> Unit raise {
  for key in keys {
    target.set_with_string(key, cardinal(prop(source, key)))
  }
}

///|
fn copy_timestamp(target : Value, source : Value, key : String) -> Unit raise {
  let value = prop(source, key)
  if !value.is_null() {
    let valid : Value = global("RegExp").new([
      "^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(?:\\.\\d+)?Z$",
    ])
    guard value.is_string() && call(valid, "test", [value]).cast() else {
      fail("Invalid UTC timestamp")
    }
  }
  target.set_with_string(key, value)
}

///|
fn percentiles(raw : Value) -> Value raise {
  guard !absent(raw) else { fail("Missing percentiles") }
  let samples = cardinal(prop(raw, "sample_count"))
  let result = obj()
  result.set_with_string("sample_count", samples)
  for key in ["p50_ms", "p95_ms", "p99_ms"] {
    let value = prop(raw, key)
    if samples == 0.0 {
      guard value.is_null() else { fail("Invalid empty sample") }
      result.set_with_string(key, nil())
    } else {
      result.set_with_string(key, cardinal(value))
    }
  }
  freeze(result)
}

///|
fn response_mix(raw : Value) -> Value raise {
  let n = array_size(raw)
  let rows = FixedArray::make(n, nil())
  for i in 0..<n {
    let pair : Value = raw.get_with_index(i)
    guard !absent(pair) && prop(pair, "model").is_string() else {
      fail("Invalid model")
    }
    let entry = obj()
    entry.set_with_string("model", prop(pair, "model"))
    entry.set_with_string("count", cardinal(prop(pair, "count")))
    rows[i] = freeze(entry)
  }
  freeze(arg(rows))
}

///|
fn cohort(raw : Value, identities : Map[(String, String), Bool]) -> Value raise {
  guard !absent(raw) else { fail("Invalid cohort") }
  let id = text(prop(raw, "provider_id"))
  let model = text(prop(raw, "request_model"))
  let key = (id, model)
  guard id != "" && model != "" && !identities.contains(key) else {
    fail("Invalid cohort identity")
  }
  identities[key] = true
  let result = obj()
  result.set_with_string("provider_id", id)
  result.set_with_string("request_model", model)
  copy_counts(result, raw, [
    "total", "status_2xx", "status_4xx", "status_5xx", "status_other", "successful",
    "unsuccessful_excluded", "invalid_latency_excluded", "streaming_successful",
    "missing_first_event_excluded", "invalid_first_event_excluded", "first_event_invalid_elapsed_excluded",
    "missing_successful_response_model",
  ])
  let latency = percentiles(prop(raw, "latency"))
  let first = percentiles(prop(raw, "first_event"))
  result.set_with_string("latency", latency)
  result.set_with_string("first_event", first)
  for name in ["oldest_utc", "newest_utc"] {
    copy_timestamp(result, raw, name)
  }
  result.set_with_string(
    "successful_response_model_mix",
    response_mix(prop(raw, "successful_response_model_mix")),
  )
  let n = fn(key) { count(result, key) }
  guard n("status_2xx") + n("status_4xx") + n("status_5xx") + n("status_other") ==
    n("total") &&
    n("successful") + n("unsuccessful_excluded") == n("total") &&
    count(latency, "sample_count") + n("invalid_latency_excluded") ==
    n("successful") &&
    count(first, "sample_count") +
    n("missing_first_event_excluded") +
    n("invalid_first_event_excluded") +
    n("first_event_invalid_elapsed_excluded") ==
    n("streaming_successful") else {
    fail("Inconsistent cohort counts")
  }
  freeze(result)
}

///|
/// Copy only explicit aggregate fields. Capture identity, query bounds and
/// every count must agree before selectors or downloads can see any row.
fn validate(raw : Value, query : Value) -> Value raise {
  guard !absent(raw) &&
    text(prop(raw, "schema")) == "moongate.retained-cohorts.v1" &&
    same(prop(raw, "app_type"), prop(query, "appType")) &&
    same(prop(raw, "streaming"), prop(query, "streaming")) &&
    same(prop(raw, "period"), prop(query, "period")) &&
    same(prop(raw, "end_seconds"), prop(query, "end")) else {
    fail("Snapshot query mismatch")
  }
  let end = cardinal(prop(query, "end"))
  let duration = match text(prop(query, "period")) {
    "24h" => 86400.0
    "7d" => 604800.0
    "30d" => 2592000.0
    "all" => end
    _ => fail("Invalid period")
  }
  let source = prop(raw, "cohorts")
  let n = array_size(source)
  guard n <= 500 && cardinal(prop(raw, "start_seconds")) == end - duration else {
    fail("Snapshot bounds mismatch")
  }
  let result = obj()
  for key in ["schema", "app_type", "streaming", "period"] {
    result.set_with_string(key, prop(raw, key))
  }
  copy_counts(result, raw, [
    "start_seconds", "end_seconds", "captured_at_ms", "retained_rows", "proxy_interval_rows",
    "imported_excluded", "outside_interval_excluded", "invalid_timestamp_excluded",
    "missing_request_model_unclassified", "missing_provider_id_unclassified", "row_limit",
    "response_byte_limit",
  ])
  for
    key in [
      "start_utc", "end_utc_exclusive", "captured_at_utc", "oldest_utc", "newest_utc",
    ] {
    copy_timestamp(result, raw, key)
  }
  let keys = Map([])
  let rows = FixedArray::make(n, nil())
  let mut total = count(result, "missing_request_model_unclassified") +
    count(result, "missing_provider_id_unclassified")
  for i in 0..<n {
    let entry = cohort(source.get_with_index(i), keys)
    total += count(entry, "total")
    rows[i] = entry
  }
  guard total == count(result, "proxy_interval_rows") else {
    fail("Incomplete cohorts")
  }
  result.set_with_string("cohorts", freeze(arg(rows)))
  freeze(result)
}
