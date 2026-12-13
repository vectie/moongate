///|
const NoComparison = "No current comparison available"

///|
const Changed = "Gateway or authentication changed; capture again"

///|
struct Capture {
  mut generation : Int32
  mut query : Value
  mut snapshot : Value
  mut token : Value
  mut origin : String
}

///|
let state : Capture = {
  generation: 0,
  query: nil(),
  snapshot: nil(),
  token: nil(),
  origin: "",
}

///|
fn invoke(key : String, args : FixedArray[Value]) -> Value {
  call(@js.globalThis, key, args)
}

///|
fn label(s : String) -> String {
  text(invoke("uiLabel", [arg(s)]))
}

///|
fn node(key : String) -> Value {
  by_id("cohort-" + key)
}

///|
fn input(key : String, default_value~ : String = "") -> String {
  let target = node(key)
  if absent(target) {
    return default_value
  }
  let value = text(prop(target, "value"))
  if value == "" {
    default_value
  } else {
    value
  }
}

///|
fn location(key : String) -> String {
  text(prop(prop(global("window"), "location"), key))
}

///|
fn disable(key : String, value : Bool) -> Unit {
  let target = node(key)
  if !absent(target) {
    target.set_with_string("disabled", value)
  }
}

///|
fn update(key : String, value : String) -> Unit {
  ignore(invoke("text", [arg("cohort-" + key), arg(value)]))
}

///|
fn show_retry(visible : Bool) -> Unit {
  let retry = node("retry")
  if !absent(retry) {
    retry.set_with_string("hidden", !visible)
    retry.set_with_string("disabled", !visible)
  }
}

///|
fn invalidate(message : String, preserve~ : Bool = false) -> Unit {
  state.generation += 1
  state.snapshot = nil()
  state.token = nil()
  state.origin = ""
  @js.globalThis.set_with_string("cohortSnapshot", state.snapshot)
  if !preserve {
    state.query = nil()
  }
  for side in ["a", "b"] {
    for key in ["provider", "model"] {
      let target = node(side + "-" + key)
      if !absent(target) {
        target.set_with_string("innerHTML", "")
        target.set_with_string("disabled", true)
      }
    }
  }
  update("report", NoComparison)
  update("summary", label(NoComparison))
  disable("export", true)
  show_retry(false)
  update("status", message)
}

///|
fn current() -> Bool {
  let data = state.snapshot
  if absent(data) {
    return false
  }
  if state.origin == location("origin") &&
    same(state.token, global("controlTokenPromise")) &&
    location("hash") == "#operations" &&
    text(prop(data, "app_type")) == input("app") &&
    text(prop(data, "streaming")) == input("streaming") &&
    text(prop(data, "period")) == input("period") {
    return true
  }
  invalidate("Comparison context changed; capture again")
  false
}

///|
fn options(id : String, values : Array[String], preferred : String) -> Unit {
  let target = node(id)
  if absent(target) {
    return
  }
  target.set_with_string("innerHTML", "")
  for value in values {
    let option = call(global("document"), "createElement", [arg("option")])
    option.set_with_string("value", value)
    option.set_with_string("textContent", value)
    ignore(call(target, "appendChild", [option]))
  }
  let selected = if values.contains(preferred) {
    preferred
  } else {
    values.get(0).unwrap_or("")
  }
  target.set_with_string("value", selected)
  target.set_with_string("disabled", values.is_empty())
}

///|
fn models(side : String, preferred : String) -> Unit {
  if !current() {
    return
  }
  let provider = input(side + "-provider")
  let values = []
  each(prop(state.snapshot, "cohorts"), fn(row) {
    if text(prop(row, "provider_id")) == provider {
      values.push(text(prop(row, "request_model")))
    }
  })
  options(side + "-model", values, preferred)
}

///|
fn populate() -> Unit {
  let rows = prop(state.snapshot, "cohorts")
  let providers = []
  let seen : Map[String, Bool] = Map([])
  each(rows, fn(row) {
    let id = text(prop(row, "provider_id"))
    if !seen.contains(id) {
      seen[id] = true
      providers.push(id)
    }
  })
  let n : Int32 = rows.get_with_string("length")
  for (side, i) in [("a", 0), ("b", (n - 1).min(1))] {
    let row = if n == 0 { nil() } else { rows.get_with_index(i) }
    options(
      side + "-provider",
      providers,
      if absent(row) {
        ""
      } else {
        text(prop(row, "provider_id"))
      },
    )
    models(
      side,
      if absent(row) {
        ""
      } else {
        text(prop(row, "request_model"))
      },
    )
  }
}

///|
fn selected(side : String) -> Value {
  let provider = input(side + "-provider")
  let model = input(side + "-model")
  let rows = prop(state.snapshot, "cohorts")
  let n : Int32 = rows.get_with_string("length")
  for i in 0..<n {
    let row : Value = rows.get_with_index(i)
    if text(prop(row, "provider_id")) == provider &&
      text(prop(row, "request_model")) == model {
      return row
    }
  }
  nil()
}

///|
fn make_query() -> Value {
  let query = obj()
  let now : Double = call(global("Date"), "now", []).cast()
  query.set_with_string("appType", input("app", default_value="openclaw"))
  query.set_with_string("streaming", input("streaming", default_value="all"))
  query.set_with_string("period", input("period", default_value="24h"))
  query.set_with_string(
    "end",
    call(global("Math"), "floor", [arg(now / 1000.0)]),
  )
  freeze(query)
}

///|
fn unavailable() -> Unit {
  invalidate(
    "Snapshot unavailable or over its safety limit. No partial report. Retry the same UTC bounds or capture again with narrower filters.",
    preserve=true,
  )
  show_retry(true)
}

///|
/// Pin retries to the original UTC interval. Check the request generation,
/// origin and control session again after each asynchronous operation.
fn capture(retry : Value) -> Value {
  if !retry.is_bool() || !retry.cast() {
    state.query = make_query()
  }
  let query = state.query
  if absent(query) {
    return call(global("Promise"), "resolve", [])
  }
  invalidate("Capturing retained proxy requests…", preserve=true)
  let generation = state.generation
  let origin = location("origin")
  let mut token = nil()
  let stale = fn() {
    if generation != state.generation {
      return true
    }
    if origin != location("origin") ||
      (!absent(token) && !same(token, global("controlTokenPromise"))) {
      invalidate(Changed)
      return true
    }
    false
  }
  let acquired = invoke("acquireControlToken", [])
  let request = call(acquired, "then", [
    arg(fn(_ : Value) {
      if stale() {
        return nil()
      }
      token = global("controlTokenPromise")
      let endpoint = prop(global("endpoints"), "retainedCohortSnapshot")
      invoke("safeGetJson", [invoke("endpoint", [endpoint, query])])
    }),
  ])
  let applied = call(request, "then", [
    arg(fn(probe : Value) {
      if stale() {
        return
      }
      if absent(probe) || !prop(probe, "ok").cast() {
        unavailable()
        return
      }
      let data = validate(prop(probe, "data"), query) catch {
        _ => {
          unavailable()
          return
        }
      }
      state.snapshot = data
      state.origin = origin
      state.token = token
      @js.globalThis.set_with_string("cohortSnapshot", data)
      if !current() {
        return
      }
      populate()
      render()
      update("capture", label("Refresh snapshot"))
      update(
        "status",
        shown(data, "proxy_interval_rows") +
        " retained proxy requests · " +
        shown(data, "captured_at_utc"),
      )
    }),
  ])
  call(applied, "catch", [arg(fn(_ : Value) { if !stale() { unavailable() } })])
}

///|
fn bind(id : String, event : String, action : () -> Unit) -> Unit {
  let target = node(id)
  if !absent(target) {
    listen(target, event, action)
  }
}

///|
fn initialize() -> Unit {
  let select = node("app")
  if !absent(select) {
    let opts = obj()
    opts.set_with_string("unknown", true)
    select.set_with_string("innerHTML", invoke("scopeOptions", [opts]))
    let first : Value = invoke("providerScopes", []).get_with_index(0)
    select.set_with_string(
      "value",
      if absent(first) {
        arg("openclaw")
      } else {
        prop(first, "id")
      },
    )
  }
  for id in ["app", "streaming", "period"] {
    bind(id, "change", fn() {
      invalidate("Filters changed; capture a new snapshot")
    })
  }
  let form = node("query")
  if !absent(form) {
    on(form, "submit", fn(event) {
      ignore(call(event, "preventDefault", []))
      ignore(capture(arg(false)))
    })
  }
  bind("retry", "click", fn() { ignore(capture(arg(true))) })
  bind("export", "click", download)
  for side in ["a", "b"] {
    bind(side + "-provider", "change", fn() {
      models(side, "")
      render()
    })
    bind(side + "-model", "change", render)
  }
  invalidate("Choose filters, then capture a snapshot")
}

///|
fn main {
  let root = @js.globalThis
  root.set_with_string("captureCohortSnapshot", capture)
  root.set_with_string("invalidateCohortComparison", fn(
    message : Value,
    preserve : Value,
  ) {
    let msg = if absent(message) {
      "Filters changed; capture a new snapshot"
    } else {
      text(message)
    }
    invalidate(msg, preserve=preserve.is_bool() && preserve.cast())
  })
  root.set_with_string("cohortCurrent", current)
  root.set_with_string("cohortComparisonReport", report)
  root.set_with_string("renderCohortComparison", render)
  root.set_with_string("exportCohortComparison", download)
  root.set_with_string("initCohortComparison", initialize)
  initialize()
}
