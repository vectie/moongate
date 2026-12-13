///|
fn test_dashboard() -> Unit {
  let show = fn(id : String) {
    click(query(global("document"), "[data-page=\"" + id + "\"]"))
  }
  let active = fn(id : String) {
    text(global("activePage")) == id &&
    prop(by_id("error-box"), "hidden").cast() &&
    !prop(@js.globalThis, "unexpectedIO").cast()
  }
  let marker = fn(name : String) {
    prop(global("document"), "body").set_with_string("id", "checking-" + name)
  }
  marker("overview")
  deferred_check(fn() {
    guard active("overview") &&
      content(by_id("dispatch-bar")).contains("Demo account") &&
      content(by_id("ui-updated")).length() > 0 else {
      return
    }
    click(by_id("dispatch-switch"))
    guard !prop(by_id("dispatch-panel"), "hidden").cast() else { return }
    click(by_id("dispatch-switch"))
    marker("providers")
    show("providers")
    deferred_check(fn() {
      guard active("providers") &&
        content(by_id("provider-rows")).contains("Demo account") else {
        return
      }
      click(query(by_id("provider-rows"), "[data-provider-edit]"))
      guard text(prop(by_id("provider-api-key"), "placeholder")) == "********" &&
        text(prop(by_id("provider-name"), "value")) == "Demo account" else {
        return
      }
      let field = by_id("provider-name")
      field.set_with_string("value", "Changed")
      let event : Value = global("Event").new([
        arg("input"),
        parsed("{\"bubbles\":true}"),
      ])
      ignore(call(field, "dispatchEvent", [event]))
      guard prop(by_id("provider-connect-app"), "disabled").cast() else {
        return
      }
      click(by_id("provider-close"))
      marker("requests")
      show("requests")
      deferred_check(fn() {
        guard active("requests") else { return }
        marker("usage")
        show("usage")
        deferred_check(fn() {
          guard active("usage") else { return }
          marker("return")
          show("overview")
          deferred_check(fn() {
            if active("overview") &&
              prop(by_id("dispatch-panel"), "hidden").cast() {
              verified("dashboard")
            }
          })
        })
      })
    })
  })
}
