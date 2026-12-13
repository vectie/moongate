///|
fn merge(next : Value) -> Unit {
  if no(next, "healthOk") {
    invalidate("Gateway unavailable; capture again after recovery")
  }
  let state = call(global("Object"), "assign", [
    obj(),
    global("readinessState"),
    next,
  ])
  set("readinessState", state)
  render_readiness(state)
}

///|
fn message(key : String, params : Value, default_value : String) -> String {
  let api = get(win(), "MoonSuiteI18n")
  if !has(api, "message") {
    return default_value
  }
  let translated = call(api, "message", [arg(key), params])
  if absent(translated) {
    default_value
  } else {
    text(translated)
  }
}

///|
fn compact(n : Double) -> String {
  text(invoke("compact", [arg(n)]))
}

///|
fn readiness(card : Value, state : Value) -> (Bool, String, String) {
  let ready = field(card, "ready")
  let waiting = field(card, "waiting")
  match field(card, "id") {
    "gateway" => {
      let ok = yes(state, "healthOk")
      (
        ok,
        if ok {
          ready
        } else {
          waiting
        },
        text(fallback(get(state, "gatewayDetail"), arg("Local API health"))),
      )
    }
    "proxy" => {
      let ok = yes(state, "proxyRunning")
      (
        ok,
        if ok {
          ready
        } else {
          waiting
        },
        text(fallback(get(state, "proxyDetail"), arg("AI routing status"))),
      )
    }
    "providers" => {
      let providers = get(state, "providerCount")
      if absent(providers) {
        return (false, label("Unavailable"), label("Refresh"))
      }
      let n = num(providers)
      let errors = get(state, "frameworkErrorCount")
      let detail = if num(errors) > 0 {
        message(
          "stat.framework_warnings",
          record([("count", errors)]),
          string(errors) + " framework warnings",
        )
      } else if n > 0 {
        "Ready for app binding"
      } else {
        "Choose a template to add one"
      }
      (n > 0, compact(n) + " configured", detail)
    }
    "usage" => {
      let requests = num(get(state, "totalRequests"))
      let title = if requests > 0 {
        compact(requests) +
        " " +
        label(if requests == 1 { "request" } else { "requests" })
      } else {
        waiting
      }
      let cost = get(state, "totalCost")
      (
        requests > 0,
        title,
        if absent(cost) {
          "Spend tracker"
        } else {
          text(invoke("money", [cost]))
        },
      )
    }
    _ => (false, waiting, field(card, "label"))
  }
}

///|
fn render_readiness(state : Value) -> Unit {
  let panel = node("readiness-cards")
  if absent(panel) {
    return
  }
  let body = StringBuilder()
  each(global("readinessCards"), fn(card) {
    if field(card, "id") == "requests" {
      return
    }
    let (ok, title, detail) = readiness(card, state)
    let tone = if ok { "good" } else { "warn" }
    body.write_string(
      (
        $|<a class="readiness-card \{tone}" href="\{esc(field(card,"target"))}">
        $|<span>\{esc(field(card,"label"))}</span><strong>\{esc(title)}</strong><small>\{esc(detail)}</small></a>
      ),
    )
  })
  panel.set_with_string("innerHTML", body.to_string())
  let alert = node("service-alert")
  if absent(alert) || !get(state, "healthOk").is_bool() {
    return
  }
  let healthy = has(state, "healthOk")
  let hidden = healthy && has(state, "proxyRunning")
  alert.set_with_string("hidden", hidden)
  if !hidden {
    let title = html(
      if healthy {
        "Routing stopped"
      } else {
        "MoonGate unavailable"
      },
    )
    let action = html(
      if healthy {
        "Start routing"
      } else {
        "Retry gateway check"
      },
    )
    alert.set_with_string(
      "innerHTML",
      (
        $|<span>\{title}</span><button type="button">\{action}</button>
      ),
    )
  }
}

///|
fn probe_data(probe : Value, other : Value) -> Value {
  if has(probe, "ok") {
    get(probe, "data")
  } else {
    other
  }
}

///|
fn present(value : Value, keys : Array[String], otherwise : Value) -> Value {
  for key in keys {
    let v = get(value, key)
    if !absent(v) {
      return v
    }
  }
  otherwise
}

///|
fn first(
  value : Value,
  keys : FixedArray[String],
  otherwise : String,
) -> String {
  text(invoke("firstString", [value, arg(keys), arg(otherwise)]))
}

///|
fn class_name(id : String, value : String) -> Unit {
  let el = node(id)
  if !absent(el) {
    el.set_with_string("className", value)
  }
}

///|
fn state_class(value : String) -> String {
  text(invoke("stateClass", [arg(value)]))
}

///|
fn core_result(probes : Value) -> Unit {
  let h = at(probes, 0)
  let s = at(probes, 1)
  let p = at(probes, 2)
  let totals = at(probes, 3)
  let models = at(probes, 4)
  let health = probe_data(h, obj())
  let status = probe_data(s, obj())
  let proxy = probe_data(p, obj())
  let summary = probe_data(totals, obj())
  let gateway = if has(h, "ok") {
    first(health, ["status", "state", "ok"], "-")
  } else {
    "Unavailable"
  }
  update("gateway-state", gateway)
  class_name("gateway-state", state_class(gateway))
  let healthy = has(h, "ok") && state_class(gateway).contains("good")
  class_name("gateway-dot", if healthy { "dot good" } else { "dot bad" })
  class_name(
    "sidebar-gateway-dot",
    if healthy {
      "dot good pulse"
    } else {
      "dot bad"
    },
  )
  update(
    "sidebar-gateway-state",
    if healthy {
      "MoonGate connected"
    } else {
      "MoonGate unavailable"
    },
  )
  let gateway_detail = if has(s, "ok") {
    first(status, ["address", "baseUrl", "url"], "Local API ready")
  } else {
    field(s, "error")
  }
  update("gateway-detail", gateway_detail)
  let value = present(
    proxy,
    ["status", "state", "running", "enabled"],
    global("undefined"),
  )
  let state = if !has(p, "ok") {
    "Unavailable"
  } else if value.is_bool() {
    if truth(value) {
      "Running"
    } else {
      "Stopped"
    }
  } else {
    text(invoke("stateText", [value]))
  }
  update("proxy-state", state)
  class_name("proxy-state", state_class(state))
  if has(totals, "ok") || has(s, "ok") {
    ignore(invoke("updateTotals", [summary, status]))
  } else {
    update("request-total", "Unavailable")
    update("cost-total", "Unavailable")
  }
  if has(models, "ok") {
    let keys : FixedArray[String] = ["models", "items", "data"]
    let labels : FixedArray[String] = ["model", "modelId", "name"]
    let rows = invoke("arrayFrom", [probe_data(models, obj()), arg(keys)])
    ignore(invoke("renderStack", [arg("model-usage"), rows, arg(labels)]))
  } else {
    ignore(
      invoke("renderStackError", [arg("model-usage"), get(models, "error")]),
    )
  }
  let running = has(p, "ok") && state_class(state).contains("good")
  hide("proxy-start", running)
  hide("proxy-stop", !running)
  let detail = if has(p, "ok") {
    first(proxy, ["model", "activeModel", "provider"], "AI routing status")
  } else {
    field(p, "error")
  }
  let requests = present(
    summary,
    ["totalRequests", "requests", "requestCount"],
    present(status, ["total_requests", "totalRequests"], arg(0)),
  )
  let cost = if same(get(summary, "estimatedRequests"), arg(0)) &&
    has(summary, "totalRequests") {
    nil()
  } else {
    present(
      summary,
      ["totalCostUsd", "costUsd", "totalCost"],
      present(status, ["totalCostUsd", "costUsd"], global("undefined")),
    )
  }
  merge(
    record([
      ("healthOk", arg(healthy)),
      ("gatewayDetail", arg(gateway_detail)),
      ("proxyRunning", arg(running)),
      ("proxyDetail", arg(detail)),
      ("totalRequests", requests),
      ("totalCost", cost),
    ]),
  )
}
