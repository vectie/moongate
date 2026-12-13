///|
fn invalidate(reason : String) -> Unit {
  if !absent(global("invalidateCohortComparison")) {
    ignore(invoke("invalidateCohortComparison", [arg(reason)]))
  }
}

///|
fn page_name(name : String) -> String {
  if name == "bindings" {
    "overview"
  } else {
    name
  }
}

///|
fn view(name : String) -> Value {
  // Never interpolate an arbitrary URL hash into a CSS selector.
  let views = call(doc(), "querySelectorAll", [arg("[data-page-view]")])
  find(call(global("Array"), "from", [views]), el => {
    data(el, "pageView") == name
  })
}

///|
fn history(op : String, value : String) -> Unit {
  ignore(call(global("history"), op, [nil(), arg(""), arg("#" + value)]))
}

///|
fn hash() -> String {
  field(get(win(), "location"), "hash")
}

///|
fn back(parent : String) -> Unit {
  let button = node("context-return")
  if absent(button) {
    return
  }
  button.set_with_string("hidden", parent == "")
  dataset(button).set_with_string("goto", parent)
  let title = match parent {
    "advanced" => "Back to Settings"
    "guide" => "Back to help"
    _ => "Back to Activity"
  }
  button.set_with_string("textContent", label(title))
}

///|
fn go(name : String, preserve : Bool) -> Unit {
  let id = page_name(name)
  let target = view(id)
  if absent(target) {
    return
  }
  let changed = id != page()
  let preferred = truth(global("preferredBindingProvider"))
  let positions = global("pagePositions")
  if changed {
    let current = if has(node("dispatch-panel"), "hidden") {
      get(win(), "scrollY")
    } else {
      global("dispatchScroll")
    }
    ignore(call(positions, "set", [arg(page()), current]))
  }
  if changed || preferred || id == "overview" {
    toggle_dispatch(false)
  }
  set("activePage", arg(id))
  let panel = node("route-inspection")
  if !preserve && !absent(panel) {
    unset(panel, "round")
    unset(panel, "request")
    panel.set_with_string("hidden", true)
  }
  if id != "operations" {
    invalidate("Comparison cleared after navigation; capture a new snapshot")
  }
  all("[data-page-view]", el => @dom.toggle(el, "active", same(el, target)))
  let parent = match id {
    "operations" | "suite" | "guide" => "advanced"
    "transcripts" => "requests"
    _ => ""
  }
  let item = if id == "connections" || id == "connect" {
    "overview"
  } else if parent == "" {
    id
  } else {
    parent
  }
  all("[data-page]", fn(el) {
    let active = data(el, "page") == item
    @dom.toggle(el, "active", active)
    if active {
      ignore(call(el, "setAttribute", [arg("aria-current"), arg("page")]))
    } else {
      ignore(call(el, "removeAttribute", [arg("aria-current")]))
    }
  })
  update("page-title", text(fallback(arg(data(target, "pageTitle")), arg(id))))
  back(parent)
  if !preserve && hash() != "#" + id {
    history("replaceState", id)
  }
  let position = if preferred {
    arg(0)
  } else {
    fallback(call(positions, "get", [arg(id)]), arg(0))
  }
  scroll_to(position)
  if truth(global("dashboardStarted")) {
    run(refresh())
  }
}

///|
fn navigate(name : String) -> Unit {
  let id = page_name(name)
  if absent(view(id)) {
    return
  }
  if hash() != "#" + id {
    history("pushState", id)
  }
  go(id, false)
}

///|
fn links(event : Value) -> Unit {
  let account = closest(event, "[data-account]")
  if truth(account) {
    navigate("providers")
    run(
      when_ready(global("refreshInFlight"), fn() {
        if page() == "providers" {
          ignore(
            invoke("editProvider", [
              arg(data(account, "scope")),
              arg(data(account, "account")),
            ]),
          )
        }
      }),
    )
    return
  }
  let review = closest(event, "[data-review-scope]")
  if truth(review) {
    let provider = data(review, "reviewScope")
    let app = find(global("frameworkApps"), a => scope(a) == provider)
    let manual = field(app, "bindingMode") == "manual"
    if truth(app) && !manual {
      prefer(provider)
    }
    navigate(if manual { "connect" } else { "overview" })
    back("requests")
    return
  }
  let link = closest(event, "[data-connection]")
  if truth(link) {
    let app = find(global("frameworkApps"), a => {
      field(a, "id") == data(link, "connection")
    })
    if field(app, "bindingMode") == "manual" {
      navigate("connect")
      return
    }
    if truth(app) {
      prefer(scope(app))
    }
    navigate("overview")
    return
  }
  if truth(closest(event, "[data-refresh]")) {
    run(refresh())
    return
  }
  let direct = closest(event, "[data-direct-scope]")
  if truth(direct) {
    direct.set_with_string("disabled", true)
    let body = record([
      ("appType", arg(data(direct, "directScope"))),
      ("enabled", arg(false)),
      ("expectedProviderId", arg(data(direct, "providerId"))),
    ])
    let request = chain(invoke("postJson", [endpoint("autoFailover"), body]), fn(
      _,
    ) {
      refresh()
    })
    ignore(
      finally_do(@dashboard.watch(request), fn() {
        direct.set_with_string("disabled", false)
        nil()
      }),
    )
    return
  }
  let queue = closest(event, "[data-queue-scope]")
  if truth(queue) {
    let id = data(queue, "queueScope")
    if truth(global("circuitFormDirty")) && text(resilience_app()) != id {
      notify_error("Unsaved changes")
      return
    }
    node("resilience-app").set_with_string("value", id)
    open_tool(node("resilience"), queue)
    run_call("loadResilience")
    return
  }
  let current = closest(event, ".local-menu")
  all(".local-menu[open]", fn(menu) {
    if !same(menu, current) {
      menu.set_with_string("open", false)
    }
  })
  let action = closest(event, "[data-goto]")
  if absent(action) {
    return
  }
  prevent(event)
  let guide = truth(call(action, "closest", [arg(".guide-card")]))
  navigate(data(action, "goto"))
  if guide {
    back("guide")
  }
}

///|
fn bind_navigation() -> Unit {
  on(query(".nav"), "click", fn(event) {
    let link = closest(event, "[data-page]")
    if truth(link) {
      prevent(event)
      navigate(data(link, "page"))
    }
  })
  on(doc(), "click", links)
  on(doc(), "keydown", fn(event) {
    if field(event, "key") != "Escape" {
      return
    }
    let menu = closest(event, ".local-menu[open]")
    if absent(menu) {
      if !has(node("dispatch-tools"), "hidden") {
        close_tool()
      } else if !has(node("dispatch-panel"), "hidden") {
        toggle_dispatch(false)
        bindings()
      }
      return
    }
    prevent(event)
    menu.set_with_string("open", false)
    focus(@dom.query(menu, "summary"))
  })
  on(win(), "hashchange", fn(_) { open_location() })
}

///|
fn round_key(location : String) -> String? {
  guard location.strip_prefix("round/") is Some(key) && key.length() == 36 else {
    return None
  }
  guard key
    .iter()
    .all(c => c == '-' || (c >= '0' && c <= '9') || (c >= 'a' && c <= 'f')) else {
    return None
  }
  Some(key.to_owned())
}

///|
fn open_location() -> Unit {
  let route = hash().replace(old="#", new="")
  let round = round_key(route)
  go(
    if round is Some(_) || route == "" {
      "overview"
    } else {
      route
    },
    round is Some(_),
  )
  let panel = node("route-inspection")
  if absent(panel) {
    return
  }
  unset(panel, "round")
  guard round is Some(key) else { return }
  dataset(panel).set_with_string("round", key)
  dataset(panel).set_with_string("request", key)
  panel.set_with_string("hidden", false)
  panel.set_with_string("textContent", label("Loading…"))
  read_round(panel, key)
}

///|
test "only round links with a 36-character lowercase key invoke round reads" {
  let valid = "round/924018bf-2507-4eab-a659-b67634b82c85"
  assert_true(round_key(valid) is Some(_))
  for
    invalid in [
      "overview",
      "round/abc",
      valid + "?",
      valid.replace(old="b", new="B"),
    ] {
    assert_true(round_key(invalid) is None)
  }
}
