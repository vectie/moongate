///|
/// Only include public routing and configuration facts. Never copy credentials
/// from the selected account into the staged change or its rendered preview.
fn identity(row : Value, id : String) -> String? {
  let b = binding(row)
  let matches = filter(prop(row, "providers"), p => text(provider_id(p)) == id)
  guard !has(row, "warning") &&
    yes(b, "installed") &&
    field(b, "bindingMode") != "manual" &&
    size(matches) == 1 else {
    return None
  }
  let p = at(matches, 0)
  guard !no(p, "enabled") && !yes(p, "builtIn") else { return None }
  let config = get(p, "settingsConfig")
  let public_fields = record([
    ("app", arg(app_id(row))),
    ("target", arg(target(row))),
    ("installed", get(b, "installed")),
    ("address", get(b, "configuredUrl")),
    ("expected", get(b, "expectedUrl")),
    ("service", get(b, "serviceConfigured")),
    ("workspace", get(b, "workspaceInitialized")),
    ("takeover", get(b, "takeoverEnabled")),
    ("bound", arg(yes(b, "bound"))),
    ("mode", get(b, "bindingMode")),
    ("state", get(b, "bindingState")),
    ("current", arg(field(b, "currentProviderId"))),
    ("provider", arg(id)),
    ("endpoint", arg(field(p, "baseUrl"))),
    ("format", arg(field(p, "apiFormat"))),
    ("models", fallback(get(p, "modelMapping"), obj())),
    ("enabled", arg(!no(p, "enabled"))),
    ("revision", get(p, "routeRevision")),
    ("billing", get(config, "billingSource")),
    ("daily", get(config, "limitDailyUsd")),
    ("monthly", get(config, "limitMonthlyUsd")),
    ("enforcement", get(config, "limitMode")),
    ("next", get(b, "next")),
  ])
  Some(text(call(global("JSON"), "stringify", [public_fields])))
}

///|
fn plan() -> Value {
  global("bindingPlan")
}

///|
fn busy() -> Bool {
  truth(global("bindingPlanBusy"))
}

///|
fn pending(status : String) -> Bool {
  some(plan(), p => field(p, "status") == status)
}

///|
fn stage(id : String) -> Unit {
  guard !busy() else { abort("Wait for the binding plan to finish") }
  let row = get_row(id)
  guard !absent(row) else { abort("Refresh the app list first") }
  let provider = text(invoke("selectedBindingProvider", [arg(id)]))
  guard provider != "" else { abort("Choose a provider first") }
  let key = target(row)
  let prev = find(plan(), p => field(p, "target") == key)
  guard field(prev, "status") != "uncertain" else {
    abort("Reconcile the uncertain change before replacing it")
  }
  guard identity(row, provider) is Some(snapshot) else {
    abort("App or selected provider unavailable; refresh and review again")
  }
  let b = binding(row)
  if yes(b, "bound") && field(b, "currentProviderId") == provider {
    abort("This app already uses that provider")
  }
  if field(prev, "status") == "staged" && app_id(prev) != id {
    guard field(prev, "providerId") == provider else {
      abort(label("This workspace already has a different staged provider."))
    }
    if id != "moondesk" {
      return
    }
  }
  let affected = []
  each(rows(), fn(r) {
    if target(r) == key {
      affected.push(field(app(r), "label"))
    }
  })
  let next = filter(plan(), p => field(p, "target") != key)
  let draft = record([
    ("app", call(global("Object"), "assign", [obj(), app(row)])),
    ("target", arg(key)),
    ("affected", arg(affected.join(" + "))),
    ("providerId", arg(provider)),
    (
      "before",
      arg(
        if has(b, "bound") {
          field(b, "currentProviderId")
        } else {
          label("Not connected")
        },
      ),
    ),
    ("identity", arg(snapshot)),
    ("status", arg("staged")),
    ("note", arg("Awaiting explicit Apply")),
  ])
  ignore(call(next, "push", [draft]))
  set("bindingPlan", next)
  render_plan()
}

///|
fn discard() -> Unit {
  if busy() {
    return
  }
  set("bindingPlan", filter(plan(), p => field(p, "status") == "uncertain"))
  render_plan()
}

///|
fn mark(item : Value, status : String, note : String) -> Unit {
  item.set_with_string("status", status)
  item.set_with_string("note", note)
}

///|
fn confirmed(row : Value, id : String) -> Bool {
  !has(row, "warning") &&
  yes(binding(row), "bound") &&
  field(binding(row), "currentProviderId") == id
}

///|
fn read_change(item : Value) -> Value {
  invoke("loadBindingRow", [app(item)])
}

///|
/// Read the exact app before its write. Stop at any mismatch, failed write or
/// failed verification. A lost acknowledgement requires read-only reconciliation.
fn step(index : Int32, review : Bool) -> Value {
  let state = if review { "uncertain" } else { "staged" }
  let mut i = index
  while i < size(plan()) && field(at(plan(), i), "status") != state {
    i += 1
  }
  if i == size(plan()) {
    return resolve(nil())
  }
  let item = at(plan(), i)
  let id = field(item, "providerId")
  chain(read_change(item), fn(fresh) {
    if review {
      if !has(fresh, "warning") {
        if confirmed(fresh, id) {
          mark(
            item, "applied", "Read-back verified configuration; no second write",
          )
        } else {
          mark(
            item, "stale", "Read-back differs; refresh and explicitly stage a new change",
          )
        }
      }
      return step(i + 1, true)
    }
    guard identity(fresh, id) is Some(snapshot) else {
      mark(
        item, "stale", "Could not recheck configuration; refresh and stage again",
      )
      return nil()
    }
    if snapshot != field(item, "identity") {
      mark(item, "stale", "Configuration changed; refresh and stage again")
      return nil()
    }
    mark(
      item, "uncertain", "Write attempted; read configuration before any retry",
    )
    render_plan()
    let payload = record([
      ("appType", arg(app_id(item))),
      ("providerId", arg(id)),
    ])
    let write = invoke("postJson", [endpoint("appBinding"), payload])
    let read_back = chain(write, fn(_) { read_change(item) })
    chain(read_back, fn(latest) {
      if !confirmed(latest, id) {
        return nil()
      }
      mark(
        item, "applied", "Configuration verified; provider availability not tested",
      )
      step(i + 1, false)
    })
  })
}

///|
fn execute(review : Bool) -> Value {
  if busy() || (!review && pending("uncertain")) {
    return resolve(nil())
  }
  set("bindingPlanBusy", arg(true))
  render_plan()
  let attempt = chain(resolve(nil()), fn(_) { step(0, review) })
  let result = if review {
    attempt
  } else {
    call(attempt, "catch", [
      arg(fn(_ : Value) {
        if !pending("uncertain") {
          let item = find(plan(), p => field(p, "status") == "staged")
          if !absent(item) {
            mark(
              item, "stale", "Could not recheck configuration; refresh and stage again",
            )
          }
        }
        nil()
      }),
    ])
  }
  finally_do(result, fn() {
    set("bindingPlanBusy", arg(false))
    render_plan()
    invoke("refresh", [])
  })
}

///|
fn apply_plan() -> Value {
  execute(false)
}

///|
fn reconcile() -> Value {
  execute(true)
}

///|
fn render_plan() -> Unit {
  let panel = node("binding-change-plan")
  if absent(panel) {
    return
  }
  panel.set_with_string("hidden", size(plan()) == 0)
  panel.set_with_string(
    "innerHTML", "<h3>Staged app connections</h3><p>Apply writes each app configuration in order, stopping at the first problem. No automatic rollback.</p>",
  )
  let append = fn(tag : String, title : String) {
    let el = call(global("document"), "createElement", [arg(tag)])
    el.set_with_string("textContent", title)
    ignore(call(panel, "appendChild", [el]))
    el
  }
  each(plan(), fn(p) {
    let title = field(p, "affected") +
      ": " +
      field(p, "before") +
      " → " +
      field(p, "providerId") +
      " · " +
      label(field(p, "status")) +
      " · " +
      label(field(p, "note"))
    ignore(append("p", title))
  })
  let uncertain = pending("uncertain")
  for
    (title, action, enabled) in [
      ("Apply staged changes", apply_plan, pending("staged") && !uncertain),
      ("Reconcile uncertain changes", reconcile, uncertain),
      (
        "Discard reviewed plan",
        fn() {
          discard()
          resolve(nil())
        },
        size(plan()) > 0,
      ),
    ] {
    let button = append("button", title)
    button.set_with_string("type", "button")
    button.set_with_string("disabled", busy() || !enabled)
    button.set_with_string("onclick", fn() { watch(action()) })
  }
}
