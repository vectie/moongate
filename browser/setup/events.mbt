///|
fn on_click(event : Value) -> Unit {
  let button = call(get(event, "target"), "closest", [
    arg("button[data-binding-action]"),
  ])
  if absent(button) {
    return
  }
  let dataset = get(button, "dataset")
  let id = field(dataset, "app")
  let action = field(dataset, "bindingAction")
  match action {
    "stage" => {
      let _ : Value = @js.Error_::wrap(fn() {
        stage(id)
        nil()
      }) catch {
        @js.Error_::Error_(e) => invoke("showError", [e])
      }
    }
    "bind" | "unbind" | "resume" | "verify" => {
      let callback = match action {
        "bind" => "bindApp"
        "unbind" => "unbindApp"
        "resume" => "resumeProvider"
        _ => "verifyBinding"
      }
      ignore(run_action(id, global(callback)))
    }
    "manual" => ignore(invoke("navigateToPage", [arg("connect")]))
    _ => {
      let row = get_row(id)
      if absent(row) {
        return
      }
      if action == "cancel" {
        ignore(call(global("bindingDrafts"), "delete", [arg(target(row))]))
        render_rows(rows())
        let select = node("dispatch-account")
        if !absent(select) {
          ignore(call(select, "focus", []))
        }
      } else if action == "test-provider" || action == "add-provider" {
        let provider = invoke("configuredConnectionProvider", [row])
        let key = if action == "add-provider" {
          arg("")
        } else {
          fallback(arg(selected(id)), provider_id(provider))
        }
        ignore(watch(invoke("openDispatchAccount", [button, row, key])))
      }
    }
  }
}

///|
fn on_change(event : Value) -> Unit {
  let input = get(event, "target")
  if truth(call(input, "matches", [arg(".binding-preview input")])) {
    let box = call(input, "closest", [arg(".binding-preview")])
    update_choice(prop(box, "previousElementSibling"))
    return
  }
  let select = call(input, "closest", [arg("[data-binding-provider]")])
  if absent(select) {
    return
  }
  let row = get_row(field(get(select, "dataset"), "bindingProvider"))
  if !absent(row) {
    ignore(
      call(global("bindingDrafts"), "set", [
        arg(target(row)),
        get(select, "value"),
      ]),
    )
    ignore(watch(preview(select, row)))
  }
}

///|
fn bind_events() -> Unit {
  let root = node("binding-rows")
  if absent(root) {
    return
  }
  @dom.on(root, "click", on_click)
  @dom.on(root, "change", on_change)
}
