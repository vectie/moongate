///|
fn read_shell_json(name : String, fallback : Value) -> Value {
  let node = query(global("document"), "[data-" + name + "]")
  if absent(node) {
    return fallback
  }
  let raw = attr(node, "data-" + name)
  if raw == "" {
    return fallback
  }
  Value::from_json_string(raw) catch {
    _ => fallback
  }
}

///|
fn cards(name : String, framework : Bool) -> Value {
  let entries = read_shell_json(name, js_array())
  let result = js_array()
  if !is_array(entries) {
    return result
  }
  each(entries, fn(entry) {
    if absent(entry) ||
      !prop(entry, "id").is_string() ||
      !prop(entry, "label").is_string() {
      return
    }
    let card = obj()
    for key in ["id", "label"] {
      card.set_with_string(key, prop(entry, key))
    }
    if framework {
      card.set_with_string(
        "mode",
        if text(prop(entry, "mode")) == "additive" {
          "additive"
        } else {
          "single"
        },
      )
      let desktop = prop(entry, "desktop")
      card.set_with_string("desktop", desktop.is_bool() && truth(desktop))
      card.set_with_string(
        "providerAppType",
        text(prop(entry, "providerAppType")),
      )
      let priority = prop(entry, "priority")
      card.set_with_string(
        "priority",
        if priority.is_number() &&
          call(global("Number"), "isFinite", [priority]).cast() {
          number(priority)
        } else {
          100.0
        },
      )
      for key in ["routePath", "routeLabel", "bindingMode"] {
        card.set_with_string(key, prop(entry, key))
      }
      let detection = prop(entry, "detectionSupported")
      card.set_with_string(
        "detectionSupported",
        !detection.is_bool() || truth(detection),
      )
    } else {
      for
        (key, default_text) in [
          ("ready", "Ready"),
          ("waiting", "Needs attention"),
          ("target", "#overview"),
        ] {
        let v = prop(entry, key)
        card.set_with_string(
          key,
          if v.is_string() {
            text(v)
          } else {
            default_text
          },
        )
      }
    }
    ignore(call(result, "push", [card]))
  })
  result
}

///|
fn read_framework_apps() -> Value {
  cards("moongate-framework-apps", true)
}

///|
fn read_readiness_cards() -> Value {
  cards("moongate-readiness-cards", false)
}

///|
fn provider_scopes() -> Value {
  let sorted = []
  each(global("frameworkApps"), app => sorted.push(app))
  sorted
  .mut_view()
  .stable_sort_by((a, b) => {
    number(prop(a, "priority")).compare(number(prop(b, "priority")))
  })
  let seen : Map[String, Bool] = Map([])
  let result = js_array()
  for app in sorted {
    let provider = text(prop(app, "providerAppType"))
    let id = if provider == "" { text(prop(app, "id")) } else { provider }
    if !seen.contains(id) {
      let option = obj()
      option.set_with_string("id", id)
      option.set_with_string(
        "label",
        if id == "openclaw" {
          "Moon apps (shared)"
        } else {
          text(prop(app, "label"))
        },
      )
      ignore(call(result, "push", [option]))
      seen[id] = true
    }
  }
  result
}

///|
fn scope_options(options : Value) -> String {
  let buffer = StringBuilder()
  let append = fn(id : Value, label : Value) {
    buffer.write_string(
      "<option value=\"\{escape_html(id)}\">\{escape_html(ui_label(label))}</option>",
    )
  }
  if !absent(options) && truth(prop(options, "all")) {
    append(arg(""), arg("All apps"))
  }
  each(provider_scopes(), fn(row) {
    append(prop(row, "id"), prop(row, "label"))
  })
  if !absent(options) && truth(prop(options, "unknown")) {
    append(arg("unknown"), arg("Unknown app"))
  }
  buffer.to_string()
}

///|
/// Shared across the request, backup routing and setup views.
fn local_route_errors() -> Value {
  let args : FixedArray[Value] = []
  let errors : Value = global("Map").new(args)
  for
    (code, message) in [
      ("moongate_provider_quota_exhausted", "Estimated limit reached"),
      (
        "moongate_all_providers_circuit_open", "Providers temporarily unavailable",
      ),
      ("moongate_no_provider_capacity", "No available capacity"),
      ("moongate_fallback_restricted", "Billing or access change not allowed"),
      ("moongate_no_providers_configured", "No eligible provider"),
      ("moongate_provider_paused", "Provider paused"),
      ("moongate_provider_selection_required", "Choose a default provider"),
    ] {
    ignore(call(errors, "set", [arg(code), arg(message)]))
  }
  errors
}
