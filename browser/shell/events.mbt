///|
fn bind_requests() -> Unit {
  click("usage-apply", fn() { run_call("loadUsageExplorer") })
  listen("request-investigation", "toggle", fn(_) {
    ignore(invoke("renderRequestCollection", []))
  })
  listen("request-filters", "submit", fn(e) {
    prevent(e)
    run_call("applyRequestFilters")
  })
  click("request-latest", fn() {
    let query = global("requestQuery")
    if !truth(query) {
      run_call("applyRequestFilters")
      return
    }
    let ms : Double = call(global("Date"), "now", []).cast()
    let now = (ms / 1000.0).floor()
    let updated = call(global("Object"), "assign", [obj(), query])
    if !absent(get(query, "startDate")) {
      updated.set_with_string(
        "startDate",
        now - (num(get(query, "endDate")) - num(get(query, "startDate"))),
      )
    }
    updated.set_with_string("endDate", now)
    set("requestQuery", updated)
    set("requestPage", arg(0))
    run_call("loadRequestExplorer")
  })
  click("request-reset", fn() {
    run(invoke("applyRequestFilters", [arg(true)]))
  })
  click("request-prev", fn() { run(invoke("changeRequestPage", [arg(-1)])) })
  click("request-next", fn() { run(invoke("changeRequestPage", [arg(1)])) })
  click("request-retry", fn() { run_call("loadRequestExplorer") })
  click("request-detail-retry", fn() {
    run(invoke("selectRequestDetail", [global("requestSelectedId")]))
  })
  for kind in ["page", "detail"] {
    click("request-export-" + kind, fn() {
      ignore(invoke("downloadRequestExport", [arg(kind)]))
    })
  }
  listen("request-log", "click", fn(e) {
    let button = closest(e, "button[data-request-id]")
    if truth(button) {
      run(invoke("selectRequestDetail", [arg(data(button, "requestId"))]))
    }
  })
  click("request-close", fn() {
    let id = text(global("requestSelectedId"))
    ignore(invoke("clearRequestSelection", []))
    ignore(invoke("updateRequestControls", []))
    let candidates = call(doc(), "querySelectorAll", [arg("[data-request-id]")])
    let buttons = call(global("Array"), "from", [candidates])
    focus(find(buttons, el => data(el, "requestId") == id))
  })
  click("request-more", fn() {
    ignore(invoke("setExtraFilters", [get(node("request-extra"), "hidden")]))
  })
}

///|
fn edit(row : Value) -> Unit {
  ignore(
    invoke("editProvider", [
      arg(data(row, "providerApp")),
      arg(data(row, "providerId")),
    ]),
  )
}

///|
fn bind_providers() -> Unit {
  listen("provider-query", "input", fn(_) {
    ignore(invoke("filterAccounts", []))
  })
  listen("provider-rows", "click", fn(event) {
    let button = closest(event, "button[data-provider-edit]")
    let row = closest(event, "tr[data-provider-row]")
    if truth(row) && truth(closest(event, "[data-provider-requests]")) {
      ignore(
        invoke("openProviderRequests", [
          arg(data(row, "providerApp")),
          arg(data(row, "providerId")),
        ]),
      )
    } else if data(button, "providerEdit") != "" {
      ignore(
        invoke("editProvider", [
          arg(data(button, "providerApp")),
          arg(data(button, "providerEdit")),
        ]),
      )
    } else if truth(row) {
      edit(row)
    }
  })
  listen("provider-rows", "keydown", fn(event) {
    if !["Enter", " "].contains(field(event, "key")) ||
      truth(closest(event, "button, select, input, a")) {
      return
    }
    let row = closest(event, "tr[data-provider-row]")
    if truth(row) {
      prevent(event)
      edit(row)
    }
  })
  click("provider-clear", fn() {
    ignore(invoke("startProvider", [arg(input("provider-app"))]))
  })
  click("provider-close", fn() {
    let within = truth(
      call(node("dispatch-tools"), "contains", [node("provider-editor")]),
    )
    ignore(invoke("closeProvider", []))
    if within {
      close_tool()
    }
  })
  listen("provider-app", "change", fn(_) {
    ignore(invoke("switchProviderAppScope", [arg(input("provider-app"))]))
    ignore(invoke("renderProviderTemplates", []))
  })
  listen("provider-api-format", "change", fn(_) {
    ignore(invoke("syncProviderProtocolFields", []))
  })
  listen("provider-template", "change", fn(_) {
    if input("provider-template") == "custom" {
      let options = record([
        ("preserveTemplate", arg("custom")),
        ("expandAdvanced", arg(true)),
      ])
      ignore(invoke("clearProviderForm", [arg(input("provider-app")), options]))
    } else {
      ignore(invoke("applyProviderTemplate", []))
      ignore(invoke("syncProviderProtocolFields", []))
    }
  })
  click("provider-template-load", fn() {
    ignore(call(node("provider-template-file"), "click", []))
  })
  click("provider-template-reload", fn() { run_call("loadProviderTemplates") })
  listen("provider-template-file", "change", fn(event) {
    let el = get(event, "target")
    let file = get(get(el, "files"), "0")
    if !absent(file) {
      ignore(
        finally_do(
          @dashboard.watch(invoke("loadProviderTemplateFile", [file])),
          fn() {
            el.set_with_string("value", "")
            nil()
          },
        ),
      )
    }
  })
  for kind in ["input", "change"] {
    listen("provider-form", kind, fn(event) {
      ignore(invoke("providerFormChanged", [event]))
    })
  }
  let action = fn(name : String) { invoke("runProviderAction", [global(name)]) }
  listen("provider-form", "submit", fn(event) {
    prevent(event)
    run(chain(action("saveProvider"), fn(_) { refresh() }))
  })
  click("provider-delete", fn() {
    run(chain(action("deleteProviderFromForm"), fn(_) { refresh() }))
  })
  listen("provider-form-status", "click", fn(event) {
    let button = closest(event, "[data-review-binding]")
    if absent(button) {
      return
    }
    prefer(data(button, "reviewBinding"))
    ignore(invoke("setProviderStatus", [arg("")]))
    navigate("bindings")
  })
  click("provider-test", fn() { ignore(action("testProviderFromForm")) })
  click("provider-models-refresh", fn() { run_call("refreshProviderModels") })
  click("provider-connect-app", fn() {
    set(
      "preferredBindingProvider",
      record([
        ("scope", arg(input("provider-original-app"))),
        ("id", arg(input("provider-original-id"))),
      ]),
    )
    navigate("bindings")
  })
}
