///|
/// Exercise the mounted dispatch panel with synthetic saved state. Selecting a
/// replacement only previews it. Staging must leave the write count at zero.
fn test_setup() -> Unit {
  let root = @js.globalThis
  let mut writes = 0
  root.set_with_string("postJson", fn() {
    writes += 1
    fixture_response(@dom.obj())
  })
  root.set_with_string("sortedProviderRows", fn(items : Value) { items })
  root.set_with_string("savedProviderTestResult", fn() { global("undefined") })
  root.set_with_string("recentActivity", fn() { "" })
  root.set_with_string("billingLabel", fn(source : String) { source })
  root.set_with_string(
    "readinessState",
    parsed("{\"healthOk\":true,\"proxyRunning\":true}"),
  )
  root.set_with_string("endpoint", fn(path : String, params : Value) {
    if !absent(prop(params, "previewProviderId")) {
      "preview"
    } else {
      path
    }
  })
  let read = fn(path : String) {
    let body = match path {
      "bindings" =>
        (
          #|{"bound":true,"installed":true,"bindingState":"bound","currentProviderId":"old","bindingMode":"single"}
        )
      "accounts" =>
        (
          #|{"old":{"name":"Primary","model":"test"},"new":{"name":"<Other>","model":"second","apiKey":"SYNTHETIC_SECRET"}}
        )
      "preview" =>
        (
          #|{"queue":true,"queueOrder":["old"],"priority":{"first":{"name":"<Other>","billing":"plan"}}}
        )
      _ => "{}"
    }
    fixture_response(parsed(body))
  }
  root.set_with_string("sharedGetJson", read)
  root.set_with_string("safeGetJson", read)
  ignore(call(root, "bindSetupEvents", []))
  let load = call(root, "loadSetupStatus", [parsed("{\"graph\":true}")])
  let check = fn(_ : Value) {
    let select = by_id("dispatch-account")
    let panel = by_id("binding-editor")
    let button = query(panel, "[data-binding-action=stage]")
    guard text(prop(select, "value")) == "old" &&
      content(by_id("dispatch-bar")).contains("Primary") &&
      content(by_id("connection-graph-routes")).contains("Default provider") &&
      absent(query(select, "other")) else {
      return
    }
    select.set_with_string("value", "new")
    let event : Value = global("Event").new([
      arg("change"),
      parsed("{\"bubbles\":true}"),
    ])
    ignore(call(select, "dispatchEvent", [event]))
    deferred_check(fn() {
      guard content(panel).contains("Choose what changes") &&
        prop(button, "disabled").cast() &&
        content(by_id("dispatch-model")).contains("second") else {
        return
      }
      click(query(panel, "input[value=default]"))
      click(button)
      let plan = by_id("binding-change-plan")
      let stored = text(
        call(global("JSON"), "stringify", [global("bindingPlan")]),
      )
      if writes == 0 &&
        !stored.contains("SYNTHETIC_SECRET") &&
        !prop(plan, "hidden").cast() &&
        content(plan).contains("old → new") &&
        content(plan).contains("Apply staged changes") {
        verified("setup")
      }
    })
  }
  ignore(call(load, "then", [arg(check)]))
}
