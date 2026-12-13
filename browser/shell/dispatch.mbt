///|
fn prefer(scope : String) -> Unit {
  set(
    "preferredBindingProvider",
    record([("scope", arg(scope)), ("focus", arg(true))]),
  )
}

///|
fn close_tool() -> Unit {
  let tools = node("dispatch-tools")
  if has(tools, "hidden") {
    return
  }
  let provider = node("provider-editor")
  if truth(call(tools, "contains", [provider])) {
    ignore(call(query(".provider-master-detail"), "append", [provider]))
  }
  let routing = node("resilience")
  if truth(call(tools, "contains", [routing])) {
    ignore(call(node("routing-settings"), "append", [routing]))
  }
  tools.set_with_string("hidden", true)
  ignore(call(tools, "replaceChildren", []))
  let trigger = global("dispatchReturn")
  focus(
    if has(trigger, "isConnected") {
      trigger
    } else {
      node("dispatch-account")
    },
    keep=true,
  )
  set("dispatchReturn", nil())
}

///|
fn scroll_into_view(el : Value) -> Unit {
  ignore(call(el, "scrollIntoView", [record([("block", arg("start"))])]))
}

///|
fn open_tool(element : Value, trigger : Value) -> Unit {
  close_tool()
  let tools = node("dispatch-tools")
  let back = create("button")
  back.set_with_string("className", "button-secondary")
  back.set_with_string("textContent", label("Back to switch"))
  back.set_with_string("onclick", fn() {
    close_tool()
    scroll_into_view(node("bindings"))
  })
  set("dispatchReturn", trigger)
  ignore(call(tools, "append", [back, element]))
  tools.set_with_string("hidden", false)
  scroll_into_view(tools)
}

///|
fn scope(app : Value) -> String {
  text(fallback(get(app, "providerAppType"), get(app, "id")))
}

///|
fn clean() -> Bool {
  same(global("savedEditorRevision"), global("providerFormRevision"))
}

///|
fn open_dispatch(trigger : Value, row : Value, provider : Value) -> Value {
  let app = scope(get(row, "app"))
  let panel = node("provider-editor")
  let id = text(provider)
  let unchanged = id != "" &&
    input("provider-original-app") == app &&
    input("provider-original-id") == id
  if !has(panel, "hidden") && !clean() && !unchanged {
    notify_error("Save or close the open account draft first.")
    return resolve(nil())
  }
  let jobs : FixedArray[Value] = [invoke("loadFrameworks", []), templates()]
  when_ready(call(global("Promise"), "all", [arg(jobs)]), fn() {
    if !has(trigger, "isConnected") ||
      !same(invoke("bindingTarget", [row]), global("dispatchTarget")) {
      return
    }
    open_tool(panel, trigger)
    if !unchanged || has(panel, "hidden") || clean() {
      if id != "" {
        ignore(invoke("editProvider", [arg(app), provider]))
      } else {
        ignore(invoke("startProvider", [arg(app)]))
        ignore(invoke("renderProviderTemplates", []))
      }
    }
    if id != "" {
      focus(node("provider-default-model"))
    }
  })
}

///|
fn toggle_dispatch(show : Bool) -> Unit {
  close_tool()
  let host = node("dispatch-panel")
  if show {
    set("dispatchScroll", get(win(), "scrollY"))
  }
  let restore = !show && !has(host, "hidden")
  host.set_with_string("hidden", !show)
  let destination = if show && page() != "overview" {
    host
  } else {
    node("dispatch-home")
  }
  ignore(
    call(destination, "append", [
      node("service-alert"),
      node("route-inspection"),
      node("bindings"),
    ]),
  )
  @dom.toggle(node("bindings"), "focused", show)
  if show {
    scroll_into_view(destination)
  }
  if restore {
    scroll_to(global("dispatchScroll"))
  }
}

///|
fn bindings() -> Unit {
  ignore(invoke("renderBindingRows", [global("bindingRows")]))
}

///|
fn choose_target(key : String, index : Bool) -> Unit {
  close_tool()
  hide("route-inspection", true)
  unset(node("route-inspection"), "request")
  set("dispatchTarget", arg(key))
  bindings()
  let target = if index {
    @dom.query(node("binding-index"), "[aria-pressed=\"true\"]")
  } else {
    node("dispatch-scope")
  }
  focus(target, keep=true)
}

///|
fn bind_dispatch() -> Unit {
  listen("dispatch-bar", "change", e => {
    choose_target(field(get(e, "target"), "value"), false)
  })
  listen("dispatch-bar", "click", fn(e) {
    if absent(closest(e, "#dispatch-switch")) {
      return
    }
    let opening = has(node("dispatch-panel"), "hidden")
    toggle_dispatch(opening)
    if !opening || page() == "overview" {
      bindings()
      if !opening {
        focus(node("dispatch-switch"), keep=true)
        return
      }
      focus(
        fallback(
          node("dispatch-account"),
          @dom.query(node("binding-editor"), "button"),
        ),
      )
    } else {
      run(when_ready(refresh(), fn() { focus(node("dispatch-account")) }))
    }
  })
  listen("binding-index", "click", fn(event) {
    let button = closest(event, "[data-target]")
    if truth(button) {
      choose_target(data(button, "target"), true)
    }
  })
  listen("binding-editor", "click", fn(event) {
    let button = closest(event, "#dispatch-model")
    if absent(button) {
      return
    }
    let select = node("dispatch-account")
    let row = find(global("bindingRows"), r => {
      field(get(r, "app"), "id") == data(select, "bindingProvider")
    })
    if !absent(row) {
      run(open_dispatch(button, row, get(select, "value")))
    }
  })
}
