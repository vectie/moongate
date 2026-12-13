///|
fn app(row : Value) -> Value {
  get(row, "app")
}

///|
fn app_id(row : Value) -> String {
  field(app(row), "id")
}

///|
fn binding(row : Value) -> Value {
  get(row, "binding")
}

///|
fn rows() -> Value {
  global("bindingRows")
}

///|
fn get_row(id : String) -> Value {
  find(rows(), row => app_id(row) == id)
}

///|
fn target(row : Value) -> String {
  text(fallback(get(binding(row), "bindingTarget"), get(app(row), "id")))
}

///|

///|
fn fact(row : Value) -> Value {
  invoke("connectionFacts", [row])
}

///|
fn selector(id : String) -> Value {
  @dom.query(global("document"), "[data-binding-provider=\"\{id}\"]")
}

///|
fn selected(id : String) -> String {
  field(selector(id), "value")
}

///|
fn mode(choice : Value) -> String {
  let box = get(choice, "nextElementSibling")
  if absent(box) {
    ""
  } else {
    field(@dom.query(box, "input:checked"), "value")
  }
}

///|
fn main {
  let g = @js.globalThis
  set("bindingRows", array())
  set("bindingPlan", array())
  set("preferredBindingProvider", nil())
  for name in ["bindingErrors", "bindingDrafts"] {
    let args : FixedArray[Value] = []
    let map : Value = global("Map").new(args)
    set(name, map)
  }
  let args : FixedArray[Value] = []
  let busy : Value = global("Set").new(args)
  set("bindingBusy", busy)
  g.set_with_string("dispatchTarget", "")
  g.set_with_string("setupLoadGeneration", 0)
  g.set_with_string("bindingPlanBusy", false)
  g.set_with_string("bindingTarget", target)
  g.set_with_string("selectedBindingProvider", selected)
  g.set_with_string("stageBindingChange", stage)
  g.set_with_string("discardBindingPlan", discard)
  g.set_with_string("applyBindingPlan", apply_plan)
  g.set_with_string("reconcileBindingPlan", reconcile)
  g.set_with_string("renderBindingPlan", render_plan)
  g.set_with_string("bindApp", fn(id : String) { change(id, false) })
  g.set_with_string("unbindApp", fn(id : String) { change(id, true) })
  g.set_with_string("resumeProvider", resume_provider)
  g.set_with_string("verifyBinding", verify)
  g.set_with_string("runBindingAction", run_action)
  g.set_with_string("bindSetupEvents", bind_events)
  g.set_with_string("loadBindingRow", load_row)
  g.set_with_string("loadSetupStatus", load_status)
  g.set_with_string("loadConnectionSummary", load_summary)
  g.set_with_string("setSetupState", state)
  g.set_with_string("loadSetupDetails", details)
  g.set_with_string("renderBindingRows", render_rows)
  g.set_with_string("connectionGraphTestState", graph_test)
  g.set_with_string("renderConnectionGraph", graph)
  g.set_with_string("routePreview", forecast)
  g.set_with_string("updateChoice", update_choice)
  g.set_with_string("previewBinding", preview)
  g.set_with_string("bindingGroups", groups)
  g.set_with_string("bindingActions", actions)
  g.set_with_string("connectionRecovery", recovery)
  g.set_with_string("dispatchChoice", choice)
}
