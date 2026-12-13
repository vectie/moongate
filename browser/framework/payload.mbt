///|
let models : Array[(String, String)] = [
  ("defaultModel", "default-model"),
  ("sonnetModel", "sonnet-model"),
  ("haikuModel", "haiku-model"),
  ("opusModel", "opus-model"),
]

///|
/// Connection proofs compare just the transport and model fields. A replacement
/// secret is only sent to the requested operation and invalidates the old proof.
fn identity(p : Value, app : String, id : String) -> String {
  let info = get(p, "modelMapping")
  let fields : FixedArray[Value] = [
    fallback(arg(app), arg(app_type(p))),
    fallback(arg(id), arg(id_of(p))),
    arg(category(p)),
    arg(base_url(p)),
    arg(api_format(p)),
    arg(yes(p, "isFullUrl")),
    arg(fast_mode(p)),
    arg(field(info, "defaultModel")),
    arg(field(info, "sonnetModel")),
    arg(field(info, "haikuModel")),
    arg(field(info, "opusModel")),
    arg(yes(p, "clearModelMapping")),
  ]
  stringify(arg(fields))
}

///|
fn credential_state(p : Value) -> String {
  first(
    p,
    ["credentialState"],
    if yes(p, "hasApiKey") {
      "stored"
    } else {
      "missing"
    },
  )
}

///|
fn credential(p : Value) -> String {
  let state = credential_state(p)
  if has(p, "routeRevision") {
    state + ":" + string(get(p, "routeRevision"))
  } else {
    state
  }
}

///|
fn proofs() -> Value {
  global("providerTestResults")
}

///|
fn proof(p : Value, app : String, id : String) -> Value {
  let stored = call(proofs(), "get", [arg(key(app, id))])
  if truth(stored) &&
    field(stored, "config") == identity(p, app, id) &&
    field(stored, "credential") == credential(p) {
    get(stored, "result")
  } else {
    nil()
  }
}

///|
fn mapping() -> Value {
  let out = obj()
  let mut any = false
  for (key, id) in models {
    let value = trimmed(id)
    if value != "" {
      out.set_with_string(key, value)
      any = true
    }
  }
  if any {
    out
  } else {
    nil()
  }
}

///|
fn limits(p : Value) -> Unit {
  let config = fallback(get(p, "settingsConfig"), p)
  put("billing", first(config, ["billingSource"], "unknown"))
  for
    (id, key) in [
      ("limit-day", "limitDailyUsd"),
      ("limit-month", "limitMonthlyUsd"),
    ] {
    let n = get(config, key)
    put(id, if absent(n) { "" } else { string(n) })
  }
  let limited = has(config, "limitDailyUsd") || has(config, "limitMonthlyUsd")
  put(
    "limit-mode",
    first(config, ["limitMode"], if limited { "policy" } else { "warn" }),
  )
}

///|
fn new_id(name : String) -> String {
  let out = StringBuilder()
  let mut dash = false
  let mut has_letter = false
  for c in lower(name) {
    if (c >= 'a' && c <= 'z') || (c >= '0' && c <= '9') {
      if dash && has_letter {
        out.write_char('-')
      }
      out.write_char(c)
      has_letter = true
      dash = false
    } else {
      dash = true
    }
  }
  let id = if has_letter { out.to_string() } else { "provider" }
  if truth(saved(input("app"), id)) {
    id +
    "-" +
    text(call(call(global("Date"), "now", []), "toString", [arg(36)]))
  } else {
    id
  }
}

///|
fn valid_amount(amount : String) -> Bool {
  if amount == "" {
    return true
  }
  let digits = fn(s : StringView) {
    !s.is_empty() && s.iter().all(c => c >= '0' && c <= '9')
  }
  let whole = match amount.split_once(".") {
    Some((left, right)) => {
      if !digits(right) || right.length() > 6 {
        return false
      }
      left
    }
    None => amount[:]
  }
  digits(whole) &&
  whole.length() <= 9 &&
  (whole == "0" || !whole.has_prefix("0"))
}

///|
fn payload() -> Value {
  let name = trimmed("name")
  if trimmed("id") == "" && name != "" {
    put("id", new_id(name))
  }
  let body = record([
    ("appType", arg(input("app"))),
    ("id", arg(trimmed("id"))),
    ("name", arg(name)),
    ("enabled", get(by_id("enabled"), "checked")),
    ("isFullUrl", get(by_id("full-url"), "checked")),
    ("codexFastMode", get(by_id("fast-mode"), "checked")),
  ])
  for
    (key, id) in [
      ("providerType", "type"),
      ("baseUrl", "base-url"),
      ("apiFormat", "api-format"),
      ("apiKey", "api-key"),
      ("notes", "notes"),
    ] {
    let value = trimmed(id)
    if value != "" {
      body.set_with_string(key, value)
    }
  }
  let day = trimmed("limit-day")
  let month = trimmed("limit-month")
  if !valid_amount(day) || !valid_amount(month) {
    abort(
      label("Enter a non-negative USD amount with up to six decimal places."),
    )
  }
  body.set_with_string("limitDailyUsd", day)
  body.set_with_string("limitMonthlyUsd", month)
  body.set_with_string("limitMode", input("limit-mode"))
  body.set_with_string("billingSource", input("billing"))
  let values = mapping()
  if truth(values) {
    body.set_with_string("modelMapping", values)
  }
  if has(by_id("clear-api-key"), "checked") {
    body.set_with_string("clearApiKey", true)
  }
  if has(by_id("clear-models"), "checked") {
    body.set_with_string("clearModelMapping", true)
  }
  body
}

///|
fn credential_change(body : Value) -> Bool {
  has(body, "apiKey") || has(body, "clearApiKey")
}

///|
test "USD amounts have at most nine integral and six fractional digits" {
  for amount in ["", "0", "0.1", "12.000001", "999999999.999999"] {
    assert_true(valid_amount(amount))
  }
  for
    amount in [
      "00", "1e2", "-1", "1.", "1.0000001", "1000000000", ".02", "0.0.2", " 1",
    ] {
    assert_false(valid_amount(amount))
  }
}
