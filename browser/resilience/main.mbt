///|
fn chain(promise : Value, callback : (Value) -> Value) -> Value {
  call(promise, "then", [arg(callback)])
}

///|
fn generation() -> Int32 {
  @js.globalThis.get_with_string("resilienceLoadGeneration")
}

///|
fn next_generation() -> Int32 {
  let current = generation() + 1
  @js.globalThis.set_with_string("resilienceLoadGeneration", current)
  current
}

///|
fn result(warning : Bool, stale~ : Bool = false) -> Value {
  let summary = obj()
  summary.set_with_string("warningCount", if warning { 1 } else { 0 })
  if stale {
    summary.set_with_string("stale", true)
  }
  summary
}

///|
fn probe(key : String, params? : Value) -> Value {
  let endpoint = prop(global("endpoints"), key)
  let path = match params {
    Some(values) => invoke("endpoint", [endpoint, values])
    None => endpoint
  }
  invoke("safeGetJson", [path])
}

///|
fn all(reads : FixedArray[Value]) -> Value {
  call(global("Promise"), "all", [arg(reads)])
}

///|
fn ok(response : Value) -> Bool {
  truth(prop(response, "ok"))
}

///|
fn limits_text(data : Value) -> String {
  let amounts = []
  for (key, title) in [("daily", "Day"), ("monthly", "Month")] {
    let limit = get(data, key + "Limit")
    if !absent(limit) {
      let usage = string(prop(data, key + "Usage"))
      let warning = if truth(prop(data, key + "Exceeded")) {
        " · " + label("Limit reached")
      } else {
        ""
      }
      amounts.push(
        label(title) + " $" + usage + " / $" + string(limit) + warning,
      )
    }
  }
  if amounts.is_empty() {
    label("No limit")
  } else {
    amounts.join(" · ")
  }
}

///|
fn load_provider() -> Value {
  let seq = next_generation()
  let id = selected_provider()
  if id == "" {
    for key in ["resilience-circuit-state", "resilience-limit-state"] {
      update(key, arg("No provider selected"))
    }
    return call(global("Promise"), "resolve", [result(false)])
  }
  let params = obj()
  params.set_with_string("appType", selected_app())
  params.set_with_string("providerId", id)
  let reads = all([
    probe("circuitStats", params~),
    probe("providerLimits", params~),
  ])
  chain(reads, fn(values) {
    if seq != generation() {
      return result(false, stale=true)
    }
    let stats : Value = values.get_with_index(0)
    let limits : Value = values.get_with_index(1)
    update(
      "resilience-circuit-state",
      if ok(stats) {
        arg(field(prop(stats, "data"), ["state"], "Unknown"))
      } else {
        prop(stats, "error")
      },
    )
    update(
      "resilience-limit-state",
      if ok(limits) {
        arg(limits_text(prop(limits, "data")))
      } else {
        prop(limits, "error")
      },
    )
    result(!ok(stats) || !ok(limits))
  })
}

///|
fn empty_rows() -> Value {
  let rows : FixedArray[Value] = []
  arg(rows)
}

///|
fn rows(response : Value) -> Value {
  if ok(response) {
    invoke("arrayFrom", [prop(response, "data"), empty_rows()])
  } else {
    empty_rows()
  }
}

///|
fn apply_backup(response : Value) -> Unit {
  let backup = if ok(response) {
    prop(response, "data")
  } else {
    global("undefined")
  }
  let value = get(backup, "enabled")
  let enabled = value.is_bool() && truth(value)
  @js.globalThis.set_with_string("resilienceAutoFailoverEnabled", enabled)
  let button = by_id("resilience-toggle-auto")
  if !absent(button) {
    button.set_with_string("disabled", !value.is_bool())
    button.set_with_string(
      "textContent",
      label(
        if enabled {
          "Turn Automatic Backup Off"
        } else {
          "Turn Automatic Backup On"
        },
      ),
    )
  }
  update("backup-preview", arg(backup_preview(get(backup, "next"))))
  update("resilience-auto-state", invoke("stateText", [value]))
}

///|
fn apply_response(values : Value, providers : Value) -> Unit {
  let circuit : Value = values.get_with_index(0)
  let stream : Value = values.get_with_index(1)
  let queue = rows(values.get_with_index(3))
  let available = rows(values.get_with_index(4))
  apply_backup(values.get_with_index(2))
  update("resilience-queue-count", invoke("compact", [prop(queue, "length")]))
  Form::Circuit.apply(circuit)
  Form::Stream.apply(stream)
  let args : FixedArray[Value] = []
  let inventory : Value = global("Map").new(args)
  each(providers, fn(p) {
    let id = if truth(prop(p, "id")) {
      prop(p, "id")
    } else {
      prop(p, "providerId")
    }
    ignore(call(inventory, "set", [id, p]))
  })
  render_stack(
    "failover-queue", queue, "No backup providers yet", "remove-failover", inventory,
  )
  render_stack(
    "available-failover", available, "No other providers available", "add-failover",
    inventory,
  )
}

///|
fn failed(response : Value) -> Bool {
  !ok(response) && text(prop(response, "error")) != "No provider selected"
}

///|
fn load() -> Value {
  let seq = next_generation()
  let params = obj()
  params.set_with_string("appType", selected_app())
  let preview = obj()
  preview.set_with_string("appType", selected_app())
  preview.set_with_string("preview", true)
  chain(probe("providerCreate", params~), fn(res) {
    if seq != generation() {
      return result(false, stale=true)
    }
    let providers = if ok(res) {
      invoke("objectRows", [prop(res, "data")])
    } else {
      empty_rows()
    }
    ignore(render_providers(providers))
    let reads = all([
      probe("circuitConfig"),
      probe("streamCheckConfig"),
      probe("autoFailover", params=preview),
      probe("failoverQueue", params~),
      probe("availableFailover", params~),
    ])
    chain(reads, fn(values) {
      if seq != generation() {
        return result(false, stale=true)
      }
      apply_response(values, providers)
      chain(load_provider(), fn(summary) {
        result(
          truth(prop(summary, "warningCount")) ||
          failed(res) ||
          truth(call(values, "some", [arg(failed)])),
        )
      })
    })
  })
}

///|
fn main {
  let root = @js.globalThis
  root.set_with_string("resilienceLoadGeneration", 0)
  root.set_with_string("resilienceAutoFailoverEnabled", false)
  root.set_with_string("circuitFormDirty", false)
  root.set_with_string("streamFormDirty", false)
  root.set_with_string("selectedResilienceApp", selected_app)
  root.set_with_string("selectedResilienceProvider", selected_provider)
  root.set_with_string("setInputValue", set_input)
  root.set_with_string("fillCircuitForm", fn(data : Value) {
    Form::Circuit.fill(data)
  })
  root.set_with_string("fillStreamForm", fn(data : Value) {
    Form::Stream.fill(data)
  })
  root.set_with_string("compactProviderLabel", provider_label)
  root.set_with_string("renderResilienceProviders", render_providers)
  root.set_with_string("renderProviderActionStack", render_stack)
  root.set_with_string("renderStreamCheckResults", render_results)
  root.set_with_string("circuitConfigPayload", fn() { Form::Circuit.payload() })
  root.set_with_string("streamConfigPayload", fn() { Form::Stream.payload() })
  root.set_with_string("backupPreview", backup_preview)
  root.set_with_string("loadResilience", load)
  root.set_with_string("loadResilienceProvider", load_provider)
  root.set_with_string("saveResilienceConfig", save)
}
