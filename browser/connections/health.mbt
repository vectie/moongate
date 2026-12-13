///|
fn status(label : String, section : String, tone~ : String = "") -> Value {
  let result = obj()
  result.set_with_string("label", label)
  result.set_with_string("section", section)
  result.set_with_string("tone", tone)
  result
}

///|
fn attention(label : String, tone~ : String = "bad") -> Value {
  status(label, "attention", tone~)
}

///|
fn any(array : Value, predicate : (Value) -> Bool) -> Bool {
  if absent(array) {
    return false
  }
  call(array, "some", [arg(predicate)]).cast()
}

///|
/// Require a real delivery on this selection within 24 hours. Shared
/// workspace activity does not identify a particular client app.
fn health(row : Value, provided : Value, time : Value) -> Value {
  let info = if provided.is_undefined() { facts(row) } else { provided }
  let binding = prop(row, "binding")
  let activity = prop(row, "activity")
  let selected = prop(info, "selected")
  let connection = prop(info, "state")
  let different = yes(info, "different")
  let next = prop(info, "next")
  let sent = prop(info, "sent")
  if truth(prop(row, "warning")) {
    return attention("Cannot verify")
  }
  if !truth(prop(binding, "installed")) &&
    !no(prop(row, "app"), "detectionSupported") {
    return status("Not detected", "other")
  }
  if text(prop(binding, "bindingMode")) == "manual" {
    return status("Manual setup", "manual")
  }
  if no(binding, "workspaceInitialized") {
    return attention("Initialize workspace", tone="warn")
  }
  if truth(prop(binding, "selectionRequired")) {
    return attention("Choose a default provider")
  }
  if text(prop(binding, "bindingState")) == "stale" ||
    (truth(prop(binding, "bound")) && !truth(selected)) {
    return attention("Needs repair")
  }
  if !truth(selected) {
    return status("Not connected", "setup")
  }
  let running = yes(connection, "running")
  if !yes(connection, "enabled") {
    if different {
      return attention("Default paused; backup active", tone="warn")
    }
    if running && truth(get(next, "policy")) {
      return attention("Default paused; check policy", tone="warn")
    }
    return status("Provider paused", "paused", tone="warn")
  }
  let wired = status("Setup verified", "wired")
  if !running {
    return wired
  }
  if truth(get(next, "error")) && !truth(get(next, "policy")) {
    return attention("Route blocked")
  }
  if truth(get(activity, "failed")) {
    return attention("Cannot verify")
  }
  let latest = get(activity, "latest")
  let now : Double = if time.is_undefined() {
    let ms : Double = call(global("Date"), "now", []).cast()
    ms / 1000.0
  } else {
    time.cast()
  }
  let current = fn(item : Value) {
    if absent(item) ||
      !same(prop(item, "selectedProvider"), prop(selected, "id")) {
      return false
    }
    let created : Double = global("Number").apply([prop(item, "createdAt")])
    created <= now && now - created < 86400.0
  }
  let shared = text(prop(info, "scope")) == "openclaw"
  if current(latest) &&
    !truth(prop(latest, "selectionError")) &&
    no(latest, "success") &&
    text(prop(latest, "outcome")) != "cancelled" {
    return attention(
      if shared {
        "Shared request failed"
      } else {
        "Request failed"
      },
    )
  }
  if any(get(activity, "incidents"), issue => current(prop(issue, "latest"))) {
    return attention(
      if shared {
        "Shared route needs review"
      } else {
        "Unresolved failure"
      },
      tone="warn",
    )
  }
  if different ||
    (
      current(sent) &&
      truth(prop(sent, "success")) &&
      any(get(activity, "degraded"), d => {
        same(prop(d, "requestId"), prop(sent, "requestId"))
      })
    ) {
    return attention(
      if different {
        "Different first choice"
      } else {
        "Backup used"
      },
      tone="warn",
    )
  }
  if truth(get(next, "over")) {
    return attention("Limit reached", tone="warn")
  }
  if !shared &&
    current(sent) &&
    same(prop(sent, "providerId"), prop(selected, "id")) &&
    yes(sent, "success") {
    status("Working", "wired", tone="good")
  } else {
    wired
  }
}
