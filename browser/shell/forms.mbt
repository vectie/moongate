///|
fn refresh_queue(_ : Value) -> Value {
  ignore(invoke("invalidateSharedReads", []))
  let jobs : FixedArray[Value] = [
    invoke("loadResilience", []),
    invoke("loadSetupStatus", [
      record([("graph", arg(page() == "connections"))]),
    ]),
  ]
  call(global("Promise"), "all", [arg(jobs)])
}

///|
fn resilience_app() -> Value {
  invoke("selectedResilienceApp", [])
}

///|
fn bind_resilience() -> Unit {
  listen("resilience-app", "change", fn(_) { run_call("loadResilience") })
  listen("resilience-provider", "change", fn(_) {
    run_call("loadResilienceProvider")
  })
  click("resilience-refresh", fn() { run_call("loadResilience") })
  for kind in ["circuit", "stream"] {
    listen(kind + "-form", "submit", fn(event) {
      prevent(event)
      run(invoke("saveResilienceConfig", [arg(kind)]))
    })
    listen(kind + "-form", "input", fn(_) {
      set(kind + "FormDirty", arg(true))
      ignore(
        invoke("setSetupState", [
          arg("resilience-" + kind + "-status"),
          arg("Unsaved changes"),
          arg(false),
        ]),
      )
    })
  }
  click("resilience-toggle-auto", fn() {
    let payload = record([
      ("appType", resilience_app()),
      ("enabled", arg(!truth(global("resilienceAutoFailoverEnabled")))),
    ])
    run(
      chain(invoke("postJson", [url("autoFailover", payload)]), refresh_queue),
    )
  })
  for
    (id, key) in [
      ("reset-circuit", "resetCircuit"),
      ("add-selected", "failoverQueue"),
    ] {
    click("resilience-" + id, fn() {
      let provider = invoke("selectedResilienceProvider", [])
      if truth(provider) {
        let payload = record([
          ("appType", resilience_app()),
          ("providerId", provider),
        ])
        run(chain(invoke("postJson", [endpoint(key), payload]), refresh_queue))
      }
    })
  }
  listen("resilience", "click", fn(event) {
    let button = closest(event, "button[data-resilience-action]")
    if absent(button) {
      return
    }
    let body = record([
      ("appType", resilience_app()),
      ("providerId", arg(data(button, "providerId"))),
    ])
    let verb = match data(button, "resilienceAction") {
      "remove-failover" => "deleteJson"
      "add-failover" => "postJson"
      "first" => {
        body.set_with_string("moveFirst", true)
        "postJson"
      }
      _ => return
    }
    run(chain(invoke(verb, [endpoint("failoverQueue"), body]), refresh_queue))
  })
  click("resilience-stream-check", fn() {
    let payload = record([
      ("appType", resilience_app()),
      ("proxyTargetsOnly", arg(true)),
    ])
    let response = invoke("postJson", [endpoint("streamCheckAll"), payload])
    run(
      chain(response, fn(rows) {
        let list = if truth(call(global("Array"), "isArray", [rows])) {
          rows
        } else {
          array()
        }
        invoke("renderStreamCheckResults", [list])
      }),
    )
  })
}

///|
fn error_box(err : Value, heading : String) -> Unit {
  let box = node("error-box")
  if !absent(box) {
    let title = @dom.query(box, "strong")
    if !absent(title) {
      title.set_with_string("textContent", label(heading))
    }
    let previous = @dom.query(box, "[data-error-recovery]")
    if !absent(previous) {
      ignore(call(previous, "remove", []))
    }
    if absent(@dom.query(box, "[data-error-dismiss]")) {
      let close = create("button")
      close.set_with_string("type", "button")
      close.set_with_string("className", "error-box-dismiss")
      dataset(close).set_with_string("errorDismiss", "true")
      ignore(
        call(close, "setAttribute", [arg("aria-label"), arg(label("Close"))]),
      )
      close.set_with_string("textContent", "×")
      on(close, "click", fn(_) { hide("error-box", true) })
      ignore(call(box, "appendChild", [close]))
    }
    box.set_with_string("hidden", false)
  }
  let message = node("error-message")
  if !absent(message) {
    message.set_with_string(
      "textContent",
      label(text(fallback(get(err, "message"), arg(string(err))))),
    )
  }
  if heading == "Data refresh failed" {
    update("ui-updated", "Refresh failed")
    update("topbar-updated", "Refresh failed")
  }
}

///|
fn show_error(err : Value, heading : Value) -> Unit {
  error_box(err, text(fallback(heading, arg("Data refresh failed"))))
}

///|
fn notify_error(message : String) -> Unit {
  error_box(arg(message), "Data refresh failed")
}

///|
fn bind_shell_events() -> Unit {
  on(query(".shell"), "click", copy_click)
  click("refresh", fn() {
    set("refreshBindings", arg(true))
    run(refresh())
  })
  for
    (id, key) in [
      ("suite-write-status", "suiteWriteStatus"),
      ("suite-write-moonclaw", "suiteWriteMoonclawProviders"),
      ("setup-import-mcp", "mcpImportApps"),
    ] {
    click(id, fn() {
      let load = if key == "mcpImportApps" {
        "loadSetupDetails"
      } else {
        "loadSuite"
      }
      run(
        chain(invoke("postJson", [endpoint(key)]), fn(_) { invoke(load, []) }),
      )
    })
  }
  click("proxy-start", fn() {
    run(
      chain(invoke("postJson", [endpoint("proxyStart")]), fn(_) { refresh() }),
    )
  })
  click("proxy-stop", fn() {
    let request = chain(invoke("postJson", [endpoint("proxyStop")]), fn(_) {
      refresh()
    })
    let failed = fn(err : Value) {
      error_box(err, "Could not stop routing")
      let button = create("button")
      button.set_with_string("type", "button")
      dataset(button).set_with_string("errorRecovery", "apps")
      dataset(button).set_with_string("goto", "bindings")
      button.set_with_string("textContent", label("Review app connections"))
      let box = node("error-box")
      if !absent(box) {
        ignore(call(box, "appendChild", [button]))
      }
    }
    ignore(call(request, "catch", [arg(failed)]))
  })
  on(doc(), "click", fn(event) {
    let retry = closest(event, "[data-reread]")
    if truth(retry) {
      if data(node("route-inspection"), "round") != "" {
        open_location()
      } else {
        run(inspect_route(data(retry, "reread"), true))
      }
      return
    }
    let button = closest(event, "[data-inspect]")
    if truth(button) {
      run(inspect_route(data(button, "inspect"), false))
    }
  })
  listen("service-alert", "click", fn(event) {
    if !truth(closest(event, "button")) {
      return
    }
    if has(global("readinessState"), "healthOk") {
      ignore(call(node("proxy-start"), "click", []))
    } else {
      run(refresh())
    }
  })
  on(query(".setup-advanced"), "toggle", fn(event) {
    if has(get(event, "currentTarget"), "open") {
      run_call("loadSetupDetails")
    }
  })
  on(query(".overview-details"), "toggle", fn(event) {
    if has(get(event, "target"), "open") {
      run(refresh())
    }
  })
  listen("routing-settings", "toggle", fn(event) {
    if has(get(event, "target"), "open") {
      run_call("loadResilience")
    }
  })
  all(".pane-divider", fn(el) { ignore(invoke("attachDivider", [el])) })
  let routes = node("connection-graph-routes")
  if !absent(routes) {
    let toggle = fn(event : Value) {
      let target = get(event, "target")
      let selector = ".graph-detail[open]"
      if truth(call(target, "matches", [arg(selector)])) {
        all(selector, fn(el) {
          if !same(el, target) {
            el.set_with_string("open", false)
          }
        })
      }
    }
    ignore(
      call(routes, "addEventListener", [arg("toggle"), arg(toggle), arg(true)]),
    )
  }
}
