///|
fn expanded() -> Bool {
  has(query(".overview-details"), "open")
}

///|
fn panels(id : String) -> Value {
  let jobs = array()
  let add = fn(promise : Value) { ignore(call(jobs, "push", [promise])) }
  match id {
    "overview" | "connections" =>
      add(
        invoke("loadSetupStatus", [
          record([("graph", arg(id == "connections"))]),
        ]),
      )
    "providers" => {
      add(invoke("loadFrameworks", []))
      add(templates())
    }
    "usage" => add(invoke("loadUsageExplorer", []))
    "requests" => add(invoke("ensureRequestExplorer", []))
    "suite" => add(invoke("loadSuite", []))
    "operations" => add(invoke("loadOperations", []))
    "advanced" => {
      if expanded() {
        add(invoke("loadConnectionSummary", []))
      }
      if has(node("routing-settings"), "open") {
        add(invoke("loadResilience", []))
      }
    }
    _ => ()
  }
  let force = truth(global("refreshBindings"))
  set("refreshBindings", arg(false))
  if id != "overview" && id != "connections" {
    if force ||
      size(global("bindingRows")) == 0 ||
      !has(node("dispatch-panel"), "hidden") ||
      id == "providers" {
      add(invoke("loadSetupStatus", []))
    } else {
      bindings()
    }
  }
  call(global("Promise"), "allSettled", [jobs])
}

///|
fn updated(id : String, probes : Value, results : Value) -> Unit {
  let failed = find(results, r => field(r, "status") == "rejected")
  if truth(failed) && id == page() {
    show_error(get(failed, "reason"), nil())
  }
  let mut warnings = if some(probes, p => !has(p, "ok")) { 1 } else { 0 }
  each(results, fn(result) {
    if field(result, "status") == "rejected" {
      warnings += 1
    } else {
      warnings += num(get(get(result, "value"), "warningCount")).to_int()
    }
  })
  let suffix = if warnings <= 0 {
    ""
  } else {
    let plural = if warnings == 1 { "" } else { "s" }
    " with \{warnings} section warning\{plural}"
  }
  let args : FixedArray[Value] = []
  let now : Value = global("Date").new(args)
  let time = text(call(now, "toLocaleTimeString", []))
  let title = "Updated" + suffix + " " + time
  update(
    "ui-updated",
    message(
      "stat.updated",
      record([("suffix", arg(suffix)), ("time", arg(time))]),
      title,
    ),
  )
  update("topbar-updated", title)
}

///|
fn refresh_dashboard() -> Value {
  set("refreshQueued", arg(false))
  ignore(invoke("invalidateSharedReads", []))
  let id = page()
  let overview = id == "advanced" && expanded()
  hide("error-box", true)
  let jobs = array()
  for key in ["health", "status", "proxy", "usageSummary", "modelStats"] {
    let request = if !overview && (key == "usageSummary" || key == "modelStats") {
      record([("ok", arg(true)), ("data", obj())])
    } else {
      invoke("safeGetJson", [endpoint(key)])
    }
    ignore(call(jobs, "push", [request]))
  }
  chain(call(global("Promise"), "all", [jobs]), fn(probes) {
    core_result(probes)
    chain(panels(id), fn(results) {
      updated(id, probes, results)
      if truth(global("refreshQueued")) {
        refresh_dashboard()
      } else {
        nil()
      }
    })
  })
}

///|
fn refresh() -> Value {
  let current = global("refreshInFlight")
  if truth(current) {
    set("refreshQueued", arg(true))
    return current
  }
  let task = finally_do(refresh_dashboard(), fn() {
    set("refreshInFlight", nil())
    nil()
  })
  set("refreshInFlight", task)
  task
}

///|
fn interval(value : Value) -> Int32 {
  for n in [0, 5000, 10000, 30000, 60000] {
    if same(value, arg(n)) {
      return n
    }
  }
  30000
}

///|
fn editing() -> Bool {
  !has(node("dispatch-tools"), "hidden") ||
  has(global("bindingBusy"), "size") ||
  truth(global("bindingPlanBusy")) ||
  !has(node("dispatch-panel"), "hidden") ||
  (
    page() == "overview" &&
    (
      has(global("bindingDrafts"), "size") ||
      truth(query("#bindings :focus, #bindings details[open]"))
    )
  )
}

///|
fn schedule() -> Value {
  chain(invoke("safeGetJson", [endpoint("settings")]), fn(settings) {
    let delay = interval(
      get(probe_data(settings, nil()), "usageDashboardRefreshIntervalMs"),
    )
    if delay == 0 {
      return nil()
    }
    let tick = fn() {
      let active = !has(doc(), "hidden") &&
        !editing() &&
        !["operations", "advanced", "transcripts", "requests"].contains(page())
      if active {
        run(chain(@dashboard.watch(refresh()), fn(_) { schedule() }))
      } else {
        run(schedule())
      }
    }
    ignore(invoke("setTimeout", [arg(tick), arg(delay)]))
    nil()
  })
}

///|
test "automatic refresh accepts only supported integer intervals including zero" {
  for value in [0, 5000, 10000, 30000, 60000] {
    assert_eq(interval(arg(value)), value)
  }
  for value in [arg("0"), arg(10), arg(false), nil()] {
    assert_eq(interval(value), 30000)
  }
}
