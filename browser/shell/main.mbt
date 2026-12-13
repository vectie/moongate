///|
fn doc() -> Value {
  global("document")
}

///|
fn win() -> Value {
  global("window")
}

///|
fn page() -> String {
  text(global("activePage"))
}

///|
fn dataset(element : Value) -> Value {
  get(element, "dataset")
}

///|
fn data(el : Value, key : String) -> String {
  field(dataset(el), key)
}

///|
fn unset(el : Value, key : String) -> Unit {
  ignore(call(global("Reflect"), "deleteProperty", [dataset(el), arg(key)]))
}

///|
fn query(selector : String) -> Value {
  @dom.query(doc(), selector)
}

///|
fn all(selector : String, f : (Value) -> Unit) -> Unit {
  each(call(doc(), "querySelectorAll", [arg(selector)]), f)
}

///|
fn closest(event : Value, selector : String) -> Value {
  call(get(event, "target"), "closest", [arg(selector)])
}

///|
fn create(tag : String) -> Value {
  call(doc(), "createElement", [arg(tag)])
}

///|
fn prevent(event : Value) -> Unit {
  ignore(call(event, "preventDefault", []))
}

///|
fn on(el : Value, event : String, f : (Value) -> Unit) -> Unit {
  if !absent(el) {
    @dom.on(el, event, f)
  }
}

///|
fn listen(id : String, event : String, f : (Value) -> Unit) -> Unit {
  on(node(id), event, f)
}

///|
fn click(id : String, f : () -> Unit) -> Unit {
  listen(id, "click", fn(_) { f() })
}

///|
fn run(promise : Value) -> Unit {
  ignore(@dashboard.watch(promise))
}

///|
fn run_call(name : String) -> Unit {
  run(invoke(name, []))
}

///|
fn update(id : String, value : String) -> Unit {
  ignore(invoke("text", [arg(id), arg(value)]))
}

///|
fn input(id : String) -> String {
  field(node(id), "value")
}

///|
fn hide(id : String, hidden : Bool) -> Unit {
  let el = node(id)
  if !absent(el) {
    el.set_with_string("hidden", hidden)
  }
}

///|
fn string(value : Value) -> String {
  global("String").apply([value])
}

///|
fn num(value : Value) -> Double {
  invoke("number", [value]).cast()
}

///|
fn when_ready(promise : Value, action : () -> Unit) -> Value {
  chain(promise, fn(_) {
    action()
    nil()
  })
}

///|
fn scroll_to(position : Value) -> Unit {
  let options = record([("top", position), ("behavior", arg("auto"))])
  ignore(call(win(), "scrollTo", [options]))
}

///|
fn focus(el : Value, keep~ : Bool = false) -> Unit {
  if absent(el) {
    return
  }
  if keep {
    ignore(call(el, "focus", [record([("preventScroll", arg(true))])]))
  } else {
    ignore(call(el, "focus", []))
  }
}

///|
fn templates() -> Value {
  if size(global("builtinProviderTemplates")) > 0 {
    resolve(nil())
  } else {
    invoke("loadProviderTemplates", [])
  }
}

///|
fn init_shell() -> Unit {
  set("activePage", arg("overview"))
  set("dashboardStarted", arg(false))
  set("refreshInFlight", nil())
  set("refreshQueued", arg(false))
  set("refreshBindings", arg(false))
  set("dispatchReturn", nil())
  set("dispatchScroll", arg(0))
  let args : FixedArray[Value] = []
  let positions : Value = global("Map").new(args)
  set("pagePositions", positions)
  bind_shell_events()
  bind_dispatch()
  ignore(invoke("bindSetupEvents", []))
  bind_requests()
  bind_resilience()
  bind_providers()
  bind_navigation()
  for
    name in [
      "initProviderAppSelect", "initUsageAppSelect", "initRequestAppSelect", "initResilienceAppSelect",
      "loadCachedProviderTemplates",
    ] {
    ignore(invoke(name, []))
  }
  ignore(invoke("clearProviderForm", [arg("openclaw")]))
  render_readiness(obj())
  ignore(invoke("renderRequestDetail", [nil()]))
  ignore(invoke("renderStreamCheckResults", [array()]))
  connection_values()
  open_location()
  if absent(query("link[rel=\"icon\"]")) && has(doc(), "head") {
    let icon = create("link")
    icon.set_with_string("rel", "icon")
    icon.set_with_string("type", "image/svg+xml")
    icon.set_with_string("href", "/assets/moongate.svg")
    ignore(call(get(doc(), "head"), "appendChild", [icon]))
  }
  set("dashboardStarted", arg(true))
  run(refresh())
  run(schedule())
}

///|
fn main {
  let g = @js.globalThis
  g.set_with_string("mergeReadinessState", merge)
  g.set_with_string("renderReadiness", render_readiness)
  g.set_with_string("routeTime", route_time)
  g.set_with_string("recentActivity", activity)
  g.set_with_string("probeData", probe_data)
  g.set_with_string("refresh", refresh)
  g.set_with_string("showError", show_error)
  g.set_with_string("showToast", toast)
  g.set_with_string("shellApiBase", base)
  g.set_with_string("connectionUrl", connection_url)
  g.set_with_string("clientSnippet", snippet)
  g.set_with_string("renderConnectionValues", connection_values)
  g.set_with_string("copyText", copy_text)
  g.set_with_string("openDispatchAccount", open_dispatch)
  g.set_with_string("goToPage", go)
  g.set_with_string("navigateToPage", navigate)
  g.set_with_string("bindProviderEvents", bind_providers)
  g.set_with_string("bindRequestEvents", bind_requests)
  if !absent(query(".shell")) {
    init_shell()
  }
}
