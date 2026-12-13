///|
using @js {type Value}

///|
using @dom {arg, prop, call, absent, text, each, obj, global, listen, own}

///|
fn nil() -> Value {
  let n : @js.Nullable[Value] = @js.Nullable::null()
  arg(n)
}

///|
fn invoke(name : String, args : FixedArray[Value]) -> Value {
  call(@js.globalThis, name, args)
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
fn truth(value : Value) -> Bool {
  global("Boolean").apply([value])
}

///|
fn string(value : Value) -> String {
  global("String").apply([value])
}

///|
fn field(data : Value, snake : String, camel : String) -> Value {
  if own(data, snake) {
    prop(data, snake)
  } else {
    get(data, camel)
  }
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
fn stringify(data : Value, pretty~ : Bool = false) -> String {
  if pretty {
    text(call(global("JSON"), "stringify", [data, nil(), arg(2)]))
  } else {
    text(call(global("JSON"), "stringify", [data]))
  }
}

///|
fn node(id : String) -> Value {
  invoke("$", [arg(id)])
}

///|
fn input(id : String, default_value~ : String = "") -> String {
  let value = text(get(node(id), "value"))
  if value == "" {
    default_value
  } else {
    value
  }
}

///|
fn set_value(id : String, value : Value) -> Unit {
  let target = node(id)
  if !absent(target) {
    target.set_with_string("value", value)
  }
}

///|
fn app() -> String {
  input("operations-app", default_value="openclaw")
}

///|
fn update(id : String, value : Value) -> Unit {
  ignore(invoke("text", [arg(id), value]))
}

///|
fn status(id : String, message : String, bad~ : Bool = false) -> Unit {
  let target = node(id)
  if absent(target) {
    return
  }
  target.set_with_string("textContent", message)
  @dom.toggle(target, "bad", bad)
  @dom.toggle(target, "good", !bad)
}

///|
fn policy_status(message : String, bad~ : Bool = false) -> Unit {
  status("routing-policy-status", message, bad~)
}

///|
fn init_apps() -> Unit {
  let select = node("operations-app")
  if absent(select) || truth(prop(prop(select, "options"), "length")) {
    return
  }
  select.set_with_string("innerHTML", invoke("scopeOptions", []))
  let first : Value = invoke("providerScopes", []).get_with_index(0)
  select.set_with_string("value", text(get(first, "id")))
}

///|
fn milliseconds(v : Value) -> String {
  if absent(v) {
    "No samples"
  } else {
    text(call(invoke("number", [v]), "toLocaleString", [])) + " ms"
  }
}

///|
fn monitor(data : Value) -> Unit {
  let latency = get(data, "latency")
  let first = field(data, "first_token", "firstToken")
  let p95 = field(latency, "p95_ms", "p95Ms")
  let ttft = field(first, "p95_ms", "p95Ms")
  let count = fn(snake, camel) {
    let value = field(data, snake, camel)
    if absent(value) {
      "0"
    } else {
      string(value)
    }
  }
  update(
    "operations-latency-p50",
    arg(milliseconds(field(latency, "p50_ms", "p50Ms"))),
  )
  update(
    "operations-latency-p95",
    arg(if absent(p95) { "" } else { "p95: " + milliseconds(p95) }),
  )
  update(
    "operations-latency-p99",
    arg(milliseconds(field(latency, "p99_ms", "p99Ms"))),
  )
  update(
    "operations-ttft-p95",
    arg(
      if absent(ttft) {
        ""
      } else {
        "First token p95: " + milliseconds(ttft)
      },
    ),
  )
  update(
    "operations-inflight",
    arg(count("inflight_requests", "inflightRequests")),
  )
  update(
    "operations-circuits",
    arg(count("circuit_open_count", "circuitOpenCount")),
  )
  update(
    "operations-failovers",
    arg("Failovers: " + count("failover_count", "failoverCount")),
  )
  let configured = count("quota_configured_count", "quotaConfiguredCount")
  let exceeded = count("quota_exceeded_count", "quotaExceededCount")
  let noun = if configured == "1" { "quota" } else { "quotas" }
  status(
    "operations-monitor-status",
    "Recent request window: \{configured} configured \{noun}, \{exceeded} exceeded.",
  )
}

///|
struct PolicyState {
  mut app_id : String
  mut data : Value
  mut generation : Int32
  mut saving : Bool
}

///|
let policy : PolicyState = {
  app_id: "",
  data: nil(),
  generation: 0,
  saving: false,
}

///|
fn render_policy(data : Value, app_id : String) -> Unit {
  if app_id != app() {
    return
  }
  policy.app_id = app_id
  policy.data = data
  @js.globalThis.set_with_string("operationsPolicyState", data)
  let draft = get(data, "draft")
  let active = get(data, "active")
  let last = get(data, "lastShadowDecision")
  let revision = get(draft, "revision")
  let id = field(draft, "policy_id", "policyId")
  let mode = get(draft, "mode")
  if truth(id) {
    set_value("routing-policy-id", id)
  }
  if truth(mode) {
    set_value("routing-policy-mode", mode)
  }
  if truth(draft) {
    write_maps(
      fallback(prop(draft, "weights"), obj()),
      fallback(field(draft, "concurrency_limits", "concurrencyLimits"), obj()),
    )
  }
  let count = fallback(get(data, "shadowDecisionCount"), arg(0))
  update(
    "routing-draft-revision",
    if absent(revision) {
      arg("None")
    } else {
      revision
    },
  )
  update("routing-shadow-count", count)
  update(
    "routing-shadow-choice",
    fallback(
      field(last, "selected_provider_id", "selectedProviderId"),
      arg("None"),
    ),
  )
  update(
    "routing-active-policy",
    fallback(field(active, "policy_id", "policyId"), arg("Priority default")),
  )
  policy_status(
    if truth(draft) {
      string(count) + " shadow decision(s); revision " + string(revision)
    } else {
      "No shadow policy"
    },
  )
}

///|
fn write_maps(weights : Value, limits : Value) -> Unit {
  set_value("routing-policy-weights", arg(stringify(weights, pretty=true)))
  set_value("routing-policy-limits", arg(stringify(limits, pretty=true)))
}

///|
fn chain(promise : Value, step : (Value) -> Value) -> Value {
  call(promise, "then", [arg(step)])
}

///|
fn resolved() -> Value {
  call(global("Promise"), "resolve", [nil()])
}

///|
fn endpoint(key : String) -> Value {
  prop(global("endpoints"), key)
}

///|
fn app_args(app_id : String) -> Value {
  let args = obj()
  args.set_with_string("appType", app_id)
  args
}

///|
fn replace_inventory(app_id : String, probe : Value) -> Unit {
  let rows = call(global("frameworkRows"), "filter", [
    arg(fn(row : Value) { text(prop(row, "id")) != app_id }),
  ])
  let entry = obj()
  entry.set_with_string("id", app_id)
  let ok = truth(prop(probe, "ok"))
  let empty : FixedArray[Value] = []
  entry.set_with_string(
    "providers",
    if ok {
      invoke("objectRows", [prop(probe, "data")])
    } else {
      arg(empty)
    },
  )
  entry.set_with_string("error", if ok { nil() } else { prop(probe, "error") })
  ignore(call(rows, "push", [entry]))
  @js.globalThis.set_with_string("frameworkRows", rows)
}

///|
fn load(force : Bool) -> Value {
  install()
  init_apps()
  let app_id = app()
  let params = app_args(app_id)
  let inventory = invoke("sharedGetJson", [
    invoke("endpoint", [endpoint("providerCreate"), params]),
  ])
  policy.generation += 1
  let generation = policy.generation
  chain(inventory, fn(response) {
    if generation == policy.generation {
      replace_inventory(app_id, response)
    }
    let preserve = !force && policy.app_id == app_id && truth(policy.data)
    let reads : FixedArray[Value] = [
      invoke("safeGetJson", [endpoint("operationsMonitor")]),
      invoke("safeGetJson", [
        invoke("endpoint", [endpoint("routingPolicy"), params]),
      ]),
    ]
    chain(call(global("Promise"), "all", [arg(reads)]), fn(results) {
      if generation != policy.generation || app_id != app() {
        return nil()
      }
      let stats : Value = results.get_with_index(0)
      let state : Value = results.get_with_index(1)
      if truth(prop(stats, "ok")) {
        monitor(prop(stats, "data"))
      } else {
        status(
          "operations-monitor-status",
          text(prop(stats, "error")),
          bad=true,
        )
      }
      if truth(prop(state, "ok")) {
        if !preserve {
          render_policy(prop(state, "data"), app_id)
        }
      } else {
        policy_status(text(prop(state, "error")), bad=true)
      }
      nil()
    })
  })
}
