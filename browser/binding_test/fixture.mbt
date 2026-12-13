///|
using @js {type Value}

///|
using @dom {arg, prop, call, absent, text, obj, global}

///|
using @testhost {parse, json, scenario, wait, resolved, node, script}

///|
struct Harness {
  ctx : Value
  rows : Value
  panel : Value
  elements : Value
  writes : Array[Value]
}

///|
fn get(data : Value, key : String) -> String {
  text(prop(data, key))
}

///|
fn at(data : Value, i : Int32) -> Value {
  data.get_with_index(i)
}

///|
fn clone(value : Value) -> Value {
  parse(json(value))
}

///|
fn size(data : Value) -> Int32 {
  data.get_with_string("length")
}

///|
fn fixture(id : String) -> Value {
  parse(
    (
      $|{"app":{"id":"\{id}","label":"\{id}"},"binding":{"installed":true,"bound":true,"bindingMode":"single","bindingState":"bound","currentProviderId":"old"},"providers":[{"id":"new","enabled":true,"baseUrl":"https://fixture.invalid","apiKey":"SECRET","modelMapping":{"defaultModel":"test"}}]}
    ),
  )
}

///|
fn Harness::row(self : Harness, i~ : Int32 = 0) -> Value {
  at(self.rows, i)
}

///|
fn Harness::binding(self : Harness) -> Value {
  prop(self.row(), "binding")
}

///|
fn Harness::providers(self : Harness) -> Value {
  prop(self.row(), "providers")
}

///|
fn Harness::plan(self : Harness) -> Value {
  prop(self.ctx, "bindingPlan")
}

///|
fn Harness::state(self : Harness, i~ : Int32 = 0) -> String {
  get(at(self.plan(), i), "status")
}

///|
fn Harness::run(self : Harness, name : String) -> Value {
  call(self.ctx, name, [])
}

///|
fn Harness::stage(self : Harness, id~ : String = "a") -> Unit {
  ignore(call(self.ctx, "stageBindingChange", [arg(id)]))
}

///|
async fn Harness::apply(self : Harness) -> Unit {
  ignore(wait(self.run("applyBindingPlan")))
}

///|
async fn Harness::reconcile(self : Harness) -> Unit {
  ignore(wait(self.run("reconcileBindingPlan")))
}

///|
fn Harness::discard(self : Harness) -> Unit {
  ignore(self.run("discardBindingPlan"))
}

///|
fn Harness::apply_button(self : Harness) -> Value {
  let items = prop(self.panel, "children")
  let selected = fn(el : Value) {
    get(el, "textContent") == "Apply staged changes"
  }
  call(items, "findLast", [arg(selected)])
}

///|
fn Harness::reject_stage(
  self : Harness,
  id~ : String = "a",
  reason~ : String = "",
) -> Unit {
  let action = fn() { self.stage(id~) }
  let pattern : Value = global("RegExp").new([reason])
  ignore(
    call(@js.require("node:assert/strict"), "throws", [arg(action), pattern]),
  )
}

///|
async fn rejects(promise : Value, reason : String) -> Unit {
  let pattern : Value = global("RegExp").new([reason])
  ignore(
    wait(call(@js.require("node:assert/strict"), "rejects", [promise, pattern])),
  )
}

///|
fn Harness::lose_acknowledgement(self : Harness) -> Unit {
  self.ctx.set_with_string("postJson", fn(_ : Value, payload : Value) {
    self.writes.push(payload)
    self.binding().set_with_string("currentProviderId", "new")
    let error : Value = global("Error").new(["lost acknowledgement"])
    call(global("Promise"), "reject", [error])
  })
}

///|
fn harness() -> Harness {
  let ctx = call(@js.require("node:vm"), "createContext", [obj()])
  let elements = obj()
  let panel = node()
  elements.set_with_string("binding-change-plan", panel)
  elements.set_with_string("binding-rows", node())
  let doc = obj()
  doc.set_with_string("createElement", node)
  doc.set_with_string("querySelector", fn() { global("undefined") })
  ctx.set_with_string("document", doc)
  ctx.set_with_string("$", fn(id : String) { prop(elements, id) })
  for key in ["content", "uiLabel", "escapeHtml", "billingLabel"] {
    ctx.set_with_string(key, global("String"))
  }
  ctx.set_with_string("routeTime", fn() { "noon" })
  ctx.set_with_string("endpoints", parse("{\"appBinding\":\"/bindings\"}"))
  ctx.set_with_string("refresh", fn() { resolved(obj()) })
  ctx.set_with_string("invalidateSharedReads", fn() { () })
  ctx.set_with_string("showError", fn(err : Value) -> Unit { abort(json(err)) })
  ctx.set_with_string(
    "readinessState",
    parse("{\"healthOk\":true,\"proxyRunning\":true}"),
  )
  ctx.set_with_string("savedProviderTestResult", fn() { global("undefined") })
  script(ctx, "moongate-setup.js")
  script(ctx, "moongate-connections.js")
  let rows : FixedArray[Value] = [fixture("a"), fixture("b")]
  let h = { ctx, rows: arg(rows), panel, elements, writes: [], }
  ctx.set_with_string("bindingRows", rows)
  ctx.set_with_string("selectedBindingProvider", fn() { "new" })
  let named = fn(id : String) { if id == "a" { rows[0] } else { rows[1] } }
  ctx.set_with_string("loadBindingRow", fn(app : Value) {
    resolved(clone(named(get(app, "id"))))
  })
  ctx.set_with_string("postJson", fn(_ : Value, payload : Value) {
    h.writes.push(payload)
    let b = prop(named(get(payload, "appType")), "binding")
    b.set_with_string("currentProviderId", prop(payload, "providerId"))
    resolved(obj())
  })
  h
}
