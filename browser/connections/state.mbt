///|
using @js {type Value}

///|
using @dom {arg, prop, call, absent, text, each, obj, global}

///|
fn nil() -> Value {
  let null_value : @js.Nullable[Value] = @js.Nullable::null()
  arg(null_value)
}

///|
fn get(data : Value, key : String) -> Value {
  if absent(data) {
    global("undefined")
  } else {
    prop(data, key)
  }
}

///|
fn same(left : Value, right : Value) -> Bool {
  call(global("Object"), "is", [left, right]).cast()
}

///|
fn truth(value : Value) -> Bool {
  global("Boolean").apply([value])
}

///|
fn yes(data : Value, key : String) -> Bool {
  let value = get(data, key)
  value.is_bool() && truth(value)
}

///|
fn no(data : Value, key : String) -> Bool {
  let value = get(data, key)
  value.is_bool() && !truth(value)
}

///|
fn fallback(value : Value, other : Value) -> Value {
  if truth(value) {
    value
  } else {
    other
  }
}

///|
fn scope_of(row : Value) -> Value {
  let app = prop(row, "app")
  fallback(prop(app, "providerAppType"), prop(app, "id"))
}

///|
fn provider_id(provider : Value) -> Value {
  fallback(get(provider, "id"), get(provider, "providerId"))
}

///|
fn configured(row : Value) -> Value {
  let binding = prop(row, "binding")
  let providers = prop(row, "providers")
  let n : Int32 = providers.get_with_string("length")
  let mut first = global("undefined")
  let mut enabled = global("undefined")
  for i in 0..<n {
    let p : Value = providers.get_with_index(i)
    let custom = !yes(p, "builtIn")
    if (custom || truth(prop(binding, "bound"))) &&
      same(provider_id(p), prop(binding, "currentProviderId")) {
      return p
    }
    if custom {
      if absent(first) {
        first = p
      }
      if absent(enabled) && !no(p, "enabled") {
        enabled = p
      }
    }
  }
  fallback(enabled, first)
}

///|
fn state(row : Value, provider : Value, runtime : Value) -> Value {
  let binding = get(row, "binding")
  let app = prop(row, "app")
  let id = fallback(provider_id(provider), arg(""))
  let saved = truth(provider)
  let probe = if saved {
    call(@js.globalThis, "savedProviderTestResult", [
      provider,
      scope_of(row),
      id,
    ])
  } else {
    nil()
  }
  let enabled = saved && !no(provider, "enabled")
  let selected = saved && same(get(binding, "currentProviderId"), id)
  let binding_state = text(get(binding, "bindingState"))
  let wired = selected &&
    yes(binding, "bound") &&
    binding_state == "bound" &&
    !no(binding, "takeoverEnabled")
  let tested = yes(probe, "networkRequestPerformed") && yes(probe, "success")
  let health = if runtime.is_undefined() {
    global("readinessState")
  } else {
    runtime
  }
  let running = yes(health, "healthOk") && yes(health, "proxyRunning")
  let next = get(binding, "next")
  let blocked = truth(get(next, "error")) && !truth(get(next, "policy"))
  let warning = truth(prop(row, "warning"))
  let manual = text(get(binding, "bindingMode")) == "manual"
  let ready = !warning &&
    yes(binding, "installed") &&
    !manual &&
    wired &&
    enabled &&
    running &&
    !blocked
  let (label, tone) = if warning {
    ("Connection unavailable", "bad")
  } else if !truth(get(binding, "installed")) && !no(app, "detectionSupported") {
    ("Not installed", "warn")
  } else if manual {
    ("Manual setup", "warn")
  } else if !saved {
    ("Add a provider", "warn")
  } else if truth(get(binding, "selectionRequired")) {
    ("Choose a default provider", "warn")
  } else if selected && binding_state == "stale" {
    ("Needs repair", "bad")
  } else if !enabled {
    ("Provider paused", "warn")
  } else if binding_state == "stale" || (truth(get(binding, "bound")) && !wired) {
    ("Needs repair", "bad")
  } else if !wired {
    ("Not connected", "warn")
  } else if !running {
    ("Routing stopped", "warn")
  } else if blocked {
    ("Route blocked", "warn")
  } else {
    ("Connected", "good")
  }
  let result = obj()
  for
    (name, value) in [
      ("saved", saved),
      ("enabled", enabled),
      ("selected", selected),
      ("wired", wired),
      ("tested", tested),
      ("running", running),
      ("ready", ready),
    ] {
    result.set_with_string(name, value)
  }
  result.set_with_string("label", label)
  result.set_with_string("tone", tone)
  result.set_with_string("test", probe)
  result
}

///|
/// A suggested provider is never a verified connection.
fn facts(row : Value) -> Value {
  let binding = prop(row, "binding")
  let provider = configured(row)
  let connection = state(row, provider, global("undefined"))
  let wired = !truth(prop(row, "warning")) &&
    truth(prop(binding, "installed")) &&
    yes(connection, "wired")
  let selected = if wired { provider } else { nil() }
  let next = if wired { prop(binding, "next") } else { nil() }
  let first = if truth(next) &&
    !truth(prop(next, "policy")) &&
    !truth(prop(next, "error")) &&
    yes(connection, "running") {
    prop(next, "first")
  } else {
    nil()
  }
  let different = truth(first) && !same(prop(first, "id"), prop(selected, "id"))
  let latest = if wired { get(prop(row, "activity"), "latest") } else { nil() }
  let id = get(latest, "providerId")
  let sent = if truth(id) && text(id) != "unknown" { latest } else { nil() }
  let result = obj()
  result.set_with_string("scope", scope_of(row))
  result.set_with_string("state", connection)
  result.set_with_string("selected", selected)
  result.set_with_string("next", next)
  result.set_with_string("first", first)
  result.set_with_string("different", different)
  result.set_with_string("sent", sent)
  result
}
