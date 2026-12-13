///|
using @js {type Value}

///|
using @dom {arg, prop, call, text, absent, obj, global}

///|
using @testhost {
  scenario,
  script,
  deferred,
  error,
  reject,
  rejects,
  parse,
  json,
  at,
  field,
  element,
  wait,
  resolved,
}

///|
struct Harness {
  ctx : Value
  nodes : Value
  calls : Array[String]
  writes : Array[Value]
  mut refreshes : Int32
}

///|
fn Harness::get(self : Harness, id : String) -> Value {
  if absent(prop(self.nodes, id)) {
    self.nodes.set_with_string(id, element())
  }
  prop(self.nodes, id)
}

///|
fn Harness::provider(self : Harness, id : String) -> Value {
  self.get("provider-" + id)
}

///|
fn Harness::input(self : Harness, id : String) -> String {
  field(self.provider(id), "value")
}

///|
fn Harness::result(self : Harness, id~ : String = "test-result") -> String {
  field(self.provider(id), "textContent")
}

///|
fn Harness::status(self : Harness) -> String {
  self.result(id="form-status")
}

///|
fn Harness::models(self : Harness) -> String {
  field(self.provider("models-select"), "innerHTML")
}

///|
fn Harness::model_status(self : Harness) -> String {
  self.result(id="models-status")
}

///|
fn Harness::run(self : Harness, name : String) -> Value {
  call(self.ctx, name, [])
}

///|
async fn Harness::perform(self : Harness, name : String) -> Unit {
  ignore(wait(self.run(name)))
}

///|
fn Harness::edit(self : Harness, id : String) -> Unit {
  ignore(call(self.ctx, "editProvider", [arg("claude"), arg(id)]))
}

///|
fn Harness::change(self : Harness, id : String, value : String) -> Unit {
  self.provider(id).set_with_string("value", value)
  ignore(self.run("providerFormChanged"))
}

///|
fn Harness::markup(self : Harness) -> String {
  let out = StringBuilder()
  @dom.each(prop(self.provider("rows"), "children"), row => {
    out.write_string(field(row, "innerHTML"))
  })
  out.to_string()
}

///|
fn Harness::saved(self : Harness) -> Value {
  at(prop(self.ctx, "saved"), 0)
}

///|
fn Harness::proof(self : Harness) -> Value {
  call(self.ctx, "savedProviderTestResult", [
    self.saved(),
    arg("claude"),
    arg("alpha"),
  ])
}

///|
fn Harness::proofs(self : Harness) -> String {
  json(call(global("Array"), "from", [prop(self.ctx, "providerTestResults")]))
}

///|
fn Harness::graph(self : Harness) -> String {
  field(
    call(self.ctx, "connectionGraphTestState", [self.saved(), arg("claude")]),
    "label",
  )
}

///|
fn Harness::render(self : Harness) -> Unit {
  ignore(call(self.ctx, "renderProviderRows", [prop(self.ctx, "saved")]))
}

///|
fn Harness::refresh(self : Harness) -> Value {
  self.run("refreshProviderModels")
}

///|
fn Harness::test_provider(self : Harness) -> Value {
  self.run("testProviderFromForm")
}

///|
fn Harness::pending(self : Harness, pending : Value) -> Unit {
  self.ctx.set_with_string("testResult", prop(pending, "promise"))
}

///|
fn deliver(p : Value, data : Value) -> Unit {
  ignore(call(p, "resolve", [data]))
}

///|
fn fail_reply(p : Value, message : String) -> Unit {
  ignore(call(p, "reject", [error(message)]))
}

///|
fn passed() -> Value {
  parse(
    (
      #|{"success":true,"networkRequestPerformed":true,"httpStatus":200,"modelUsed":"dummy-model","responseTimeMs":12}
    ),
  )
}

///|
fn failed() -> Value {
  parse(
    (
      #|{"success":false,"networkRequestPerformed":true,"httpStatus":401}
    ),
  )
}

///|
fn harness() -> Harness {
  let doc = obj()
  let ctx = @testhost.context(doc, "http://dummy.invalid")
  let h = { ctx, nodes: obj(), calls: [], writes: [], refreshes: 0, }
  doc.set_with_string("getElementById", fn(id : String) { h.get(id) })
  doc.set_with_string("createElement", element)
  doc.set_with_string("querySelectorAll", fn() {
    prop(h.provider("rows"), "children")
  })
  doc.set_with_string("querySelector", fn(selector : String) {
    let value = match selector {
      "[data-moongate-framework-apps]" =>
        "[{\"id\":\"claude\",\"label\":\"Dummy app\",\"mode\":\"single\"}]"
      "[data-moongate-endpoints]" =>
        (
          #|{"providerStreamCheck":"/dummy/test","providerCreate":"/dummy/providers","providerUpdate":"/dummy/update","providerModels":"/providers/models","providerCurrent":"/dummy/current"}
        )
      _ => return global("undefined")
    }
    let item = obj()
    item.set_with_string("getAttribute", fn() { value })
    item
  })
  script(ctx, "moongate-core.js")
  ctx.set_with_string("mergeReadinessState", fn() { () })
  h
}

///|
fn provider_harness() -> Harness {
  let h = harness()
  let ctx = h.ctx
  script(ctx, "moongate-frameworks.js")
  script(ctx, "moongate-setup.js")
  let saved = parse(
    (
      #|[{"appType":"claude","id":"alpha","name":"Saved A","baseUrl":"https://a.invalid","apiFormat":"anthropic","modelMapping":{"defaultModel":"model-a"},"credentialState":"stored","hasApiKey":true,"origin":"user"},
      #|{"appType":"claude","id":"beta","name":"Saved C","baseUrl":"https://c.invalid","credentialState":"stored","hasApiKey":true,"origin":"user"}]
    ),
  )
  let rows = parse("[{\"id\":\"claude\",\"mode\":\"single\"}]")
  at(rows, 0).set_with_string("providers", saved)
  ctx.set_with_string("frameworkRows", rows)
  ctx.set_with_string("saved", saved)
  ctx.set_with_string("testResult", passed())
  ctx.set_with_string("postJson", fn(_ : Value, data : Value) {
    h.writes.push(data)
    resolved(prop(ctx, "testResult"))
  })
  ctx.set_with_string("loadFrameworks", fn() {
    h.refreshes += 1
    h.render()
    resolved(obj())
  })
  h.edit("alpha")
  h
}
