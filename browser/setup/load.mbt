///|
fn all(values : Value) -> Value {
  call(global("Promise"), "all", [values])
}

///|
fn warnings(warn : Bool) -> Value {
  record([("warningCount", arg(if warn { 1 } else { 0 }))])
}

///|
fn load_row(item : Value, read : Value) -> Value {
  let id = get(item, "id")
  let scope = fallback(get(item, "providerAppType"), id)
  let request = fn(key : String, app : Value) {
    url(key, record([("appType", app)]))
  }
  let first_reader = if !absent(read) { read } else { global("safeGetJson") }
  let first : Value = first_reader.apply([request("appBinding", id)])
  let second = invoke("sharedGetJson", [request("providerCreate", scope)])
  let requests : FixedArray[Value] = [first, second]
  chain(all(arg(requests)), fn(probes) {
    let b = at(probes, 0)
    let p = at(probes, 1)
    let binding = if has(b, "ok") {
      get(b, "data")
    } else {
      record([
        ("appType", id),
        ("installed", arg(false)),
        ("bound", arg(false)),
        ("bindingMode", arg("manual")),
        ("bindingState", arg("unavailable")),
        ("detectionError", get(b, "error")),
      ])
    }
    let providers = if has(p, "ok") {
      invoke("objectRows", [get(p, "data")])
    } else {
      array()
    }
    record([
      ("app", item),
      ("binding", binding),
      ("providers", providers),
      ("warning", arg(!has(b, "ok") || !has(p, "ok"))),
    ])
  })
}

///|
fn load_apps(activity : Bool) -> Value {
  let apps = global("frameworkApps")
  let requests = FixedArray::makei(size(apps), fn(i) {
    let item = at(apps, i)
    if !activity {
      return invoke("loadBindingRow", [item])
    }
    chain(invoke("loadBindingRow", [item, global("sharedGetJson")]), fn(row) {
      let facts = fact(row)
      let selected = get(facts, "selected")
      if !truth(selected) {
        return row
      }
      let payload = record([
        ("view", arg("activity")),
        ("appType", get(facts, "scope")),
        ("providerId", get(selected, "id")),
      ])
      chain(invoke("sharedGetJson", [url("usageLogs", payload)]), fn(probe) {
        let activity = if has(probe, "ok") {
          get(probe, "data")
        } else {
          record([("failed", arg(true))])
        }
        row.set_with_string("activity", activity)
        row
      })
    })
  })
  all(arg(requests))
}

///|
fn load_status(options : Value) -> Value {
  chain(load_apps(true), fn(data) {
    render_rows(data)
    if has(options, "graph") {
      graph(data)
    }
    warnings(
      some(data, row => {
        has(row, "warning") || has(get(row, "activity"), "failed")
      }),
    )
  })
}

///|
fn load_summary() -> Value {
  chain(load_apps(false), fn(data) {
    let unavailable = some(data, row => has(row, "warning"))
    let scopes : Map[String, Value] = Map([])
    each(data, fn(row) { scopes[text(scope_of(row))] = get(row, "providers") })
    let mut count = 0
    for providers in scopes.values() {
      count += size(filter(providers, p => !has(p, "builtIn")))
    }
    let verified = size(filter(data, row => has(fact(row), "selected")))
    let title = if unavailable {
      arg(label("Unavailable"))
    } else {
      invoke("compact", [arg(verified)])
    }
    ignore(invoke("text", [arg("framework-total"), title]))
    ignore(
      invoke("text", [
        arg("framework-detail"),
        arg(label("Verified app bindings")),
      ]),
    )
    let stats = record([
      ("providerCount", if unavailable { nil() } else { arg(count) }),
      ("frameworkErrorCount", arg(0)),
    ])
    ignore(invoke("mergeReadinessState", [stats]))
    warnings(unavailable)
  })
}

///|
fn state(id : String, value : String, good : Bool) -> Unit {
  let el = node(id)
  if !absent(el) {
    el.set_with_string("textContent", value)
    el.set_with_string(
      "className",
      if good {
        "state good"
      } else {
        "state warn"
      },
    )
  }
}

///|
fn list(id : String, entries : Array[(String, String, Bool)]) -> Unit {
  let el = node(id)
  if absent(el) {
    return
  }
  let body = StringBuilder()
  for (name, value, ok) in entries {
    let tone = text(invoke("stateClass", [arg(if ok { "ok" } else { value })]))
    body.write_string(
      (
        $|<div class="setup-row"><span>\{esc(name)}</span><strong class="\{esc(tone)}">\{esc(value)}</strong></div>
      ),
    )
  }
  el.set_with_string("innerHTML", body.to_string())
}

///|
fn first_value(probe : Value, keys : Array[String]) -> Value {
  let data = get(probe, "data")
  if !absent(data) && data.is_object() {
    for key in keys {
      let value = get(data, key)
      if !absent(value) {
        return value
      }
    }
  }
  nil()
}

///|
fn probe_text(probe : Value, keys : Array[String], fallback : String) -> String {
  if !has(probe, "ok") {
    return field(probe, "error")
  }
  let value = first_value(probe, keys)
  if absent(value) {
    if fallback == "" {
      "Available"
    } else {
      fallback
    }
  } else {
    text(invoke("stateText", [value]))
  }
}

///|
fn good(probe : Value, keys : Array[String]) -> Bool {
  if !has(probe, "ok") {
    return false
  }
  let value = first_value(probe, keys)
  if absent(value) {
    return keys.is_empty()
  }
  if value.is_bool() {
    return truth(value)
  }
  if value.is_number() {
    let n : Double = value.cast()
    return n > 0
  }
  if value.is_string() {
    return text(invoke("stateClass", [value])).contains("good")
  }
  true
}

///|
fn render_details(probes : Value) -> Unit {
  let runtime = at(probes, 0)
  let proxy = at(probes, 1)
  let mcp = at(probes, 2)
  let plugin = at(probes, 3)
  let applied = at(probes, 4)
  let settings = at(probes, 5)
  let mut authenticated = 0
  let accounts = []
  for i, name in ["Codex OAuth", "GitHub Copilot"] {
    let probe = at(probes, i + 6)
    let flags = ["authenticated", "hasAccount", "loggedIn"]
    if good(probe, flags) {
      authenticated += 1
    }
    flags.push("status")
    accounts.push(
      (name, probe_text(probe, flags, "No account"), good(probe, flags)),
    )
  }
  state(
    "setup-auth-state",
    if authenticated > 0 {
      "\{authenticated} active"
    } else {
      "No accounts"
    },
    authenticated > 0,
  )
  list("setup-auth-rows", accounts)
  let running = has(proxy, "ok") && yes(proxy, "data")
  let status = if running { "Running" } else { "Stopped" }
  state("setup-runtime-state", status, running)
  let portable = if has(runtime, "ok") {
    text(invoke("stateText", [get(runtime, "data")]))
  } else {
    "Unavailable"
  }
  list("setup-runtime-rows", [
    (
      "Local request gateway",
      if has(proxy, "ok") {
        status
      } else {
        field(proxy, "error")
      },
      running,
    ),
    (
      "Portable storage (advanced)",
      probe_text(runtime, [], portable),
      has(runtime, "ok"),
    ),
    (
      "MoonGate settings",
      if has(settings, "ok") {
        "Loaded"
      } else {
        field(settings, "error")
      },
      has(settings, "ok"),
    ),
  ])
  let keys : FixedArray[String] = ["servers", "items"]
  let count : Int32 = if has(mcp, "ok") {
    invoke("recordCount", [get(mcp, "data"), arg(keys)]).cast()
  } else {
    0
  }
  let exists = good(plugin, ["exists"])
  let detected = count > 0 ||
    exists ||
    (has(applied, "ok") && yes(applied, "data"))
  state("setup-mcp-state", if detected { "Detected" } else { "None" }, detected)
  list("setup-mcp-rows", [
    (
      "MCP connections",
      if has(mcp, "ok") {
        "\{count} configured"
      } else {
        field(mcp, "error")
      },
      count > 0,
    ),
    (
      "Claude extension file",
      probe_text(plugin, ["exists"], "Unavailable"),
      exists,
    ),
    (
      "Claude extension active",
      if has(applied, "ok") {
        text(invoke("stateText", [get(applied, "data")]))
      } else {
        field(applied, "error")
      },
      yes(applied, "data"),
    ),
  ])
}

///|
fn generation() -> Int32 {
  global("setupLoadGeneration").cast()
}

///|
fn details() -> Value {
  let round = generation() + 1
  set("setupLoadGeneration", arg(round))
  let data = rows()
  let requests = array()
  for
    key in [
      "portableMode", "proxyRunning", "mcpServers", "pluginClaudeStatus", "pluginClaudeApplied",
      "settings",
    ] {
    ignore(call(requests, "push", [invoke("safeGetJson", [endpoint(key)])]))
  }
  for provider in ["codex_oauth", "github_copilot"] {
    let path = url("authStatus", record([("authProvider", arg(provider))]))
    ignore(call(requests, "push", [invoke("safeGetJson", [path])]))
  }
  chain(all(requests), fn(probes) {
    if generation() != round {
      return record([("warningCount", arg(0)), ("stale", arg(true))])
    }
    render_details(probes)
    warnings(
      some(data, row => has(row, "warning")) || some(probes, p => !has(p, "ok")),
    )
  })
}
