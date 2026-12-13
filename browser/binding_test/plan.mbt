///|
async fn ordered() -> Unit {
  let h = harness()
  h.stage()
  h.stage(id="b")
  assert_eq(h.writes.length(), 0)
  assert_eq(size(h.plan()), 2)
  assert_false(json(h.plan()).contains("SECRET"))
  h.apply()
  assert_eq(h.writes.map(w => get(w, "appType")), ["a", "b"])
  assert_eq(h.state(), "applied")
  assert_eq(h.state(i=1), "applied")
  h.apply()
  assert_eq(h.writes.length(), 2)
}

///|
fn replace_draft() -> Unit raise {
  let h = harness()
  h.stage()
  h.stage()
  assert_eq(size(h.plan()), 1)
  h.discard()
  assert_eq(size(h.plan()), 0)
  assert_eq(h.writes.length(), 0)
}

///|
async fn drift() -> Unit {
  let h = harness()
  h.stage()
  prop(at(h.providers(), 0), "modelMapping").set_with_string(
    "defaultModel", "changed",
  )
  h.apply()
  assert_eq(h.writes.length(), 0)
  assert_eq(h.state(), "stale")
}

///|
fn invalid() -> Unit raise {
  for
    cause in [
      "manual", "missing", "disabled", "duplicate", "warning", "built-in",
    ] {
    let h = harness()
    let p = at(h.providers(), 0)
    match cause {
      "manual" => h.binding().set_with_string("bindingMode", "manual")
      "missing" => h.binding().set_with_string("installed", false)
      "disabled" => p.set_with_string("enabled", false)
      "duplicate" => ignore(call(h.providers(), "push", [clone(p)]))
      "built-in" => p.set_with_string("builtIn", true)
      _ => h.row().set_with_string("warning", true)
    }
    h.reject_stage(reason="unavailable")
    assert_eq(size(h.plan()), 0)
  }
}

///|
async fn lost() -> Unit {
  let h = harness()
  h.stage()
  h.stage(id="b")
  h.lose_acknowledgement()
  h.apply()
  assert_eq(h.state(), "uncertain")
  assert_eq(h.state(i=1), "staged")
  h.apply()
  assert_eq(h.writes.length(), 1)
  h.discard()
  assert_eq(size(h.plan()), 1)
  h.reject_stage(reason="Reconcile")
  h.reconcile()
  assert_eq(h.state(), "applied")
  assert_eq(h.writes.length(), 1)
}

///|
async fn no_write() -> Unit {
  let h = harness()
  h.stage()
  h.ctx.set_with_string("postJson", fn(_ : Value, payload : Value) {
    h.writes.push(payload)
    resolved(obj())
  })
  h.apply()
  assert_eq(h.state(), "uncertain")
  h.reconcile()
  assert_eq(h.state(), "stale")
  assert_eq(h.writes.length(), 1)
}

///|
async fn unreadable() -> Unit {
  let h = harness()
  h.stage()
  h.lose_acknowledgement()
  h.apply()
  h.row().set_with_string("warning", true)
  h.reconcile()
  assert_eq(h.state(), "uncertain")
  assert_true(prop(h.apply_button(), "disabled").cast())
}

///|
async fn duplicate() -> Unit {
  let h = harness()
  h.stage()
  let mut release = global("undefined")
  let deferred = fn(resolve : Value) { release = resolve }
  let promise : Value = global("Promise").new([arg(deferred)])
  h.ctx.set_with_string("loadBindingRow", fn() { promise })
  let pending = h.run("applyBindingPlan")
  h.apply()
  h.reject_stage(id="b", reason="Wait")
  for name in ["bindApp", "unbindApp"] {
    rejects(call(h.ctx, name, [arg("b")]), "Wait")
  }
  let failed = fixture("a")
  failed.set_with_string("warning", true)
  ignore(call(release, "call", [global("undefined"), failed]))
  ignore(wait(pending))
  assert_eq(h.writes.length(), 0)
}

///|
async fn controls() -> Unit {
  let h = harness()
  h.stage()
  assert_true(
    text(call(h.ctx, "bindingActions", [h.row()])).contains(
      "data-binding-action=\"stage\"",
    ),
  )
  ignore(wait(call(h.apply_button(), "onclick", [])))
  assert_eq(h.writes.length(), 1)
}

///|
async fn guarded() -> Unit {
  let h = harness()
  h.stage()
  h.lose_acknowledgement()
  h.apply()
  for name in ["bindApp", "unbindApp"] {
    rejects(call(h.ctx, name, [arg("a")]), "Reconcile")
  }
  assert_eq(h.state(), "uncertain")
}

///|
async fn promotion() -> Unit {
  let h = harness()
  let preview = parse(
    "{\"queueOrder\":[\"old\",\"new\"],\"priority\":{\"first\":{\"id\":\"new\"}}}",
  )
  let choice = obj()
  choice.set_with_string("sameDefault", false)
  choice.set_with_string("preview", preview)
  let box = obj()
  let radio = obj()
  box.set_with_string("querySelector", fn() { radio })
  choice.set_with_string("nextElementSibling", box)
  prop(h.ctx, "document").set_with_string("querySelector", fn() { choice })
  let verified = []
  h.ctx.set_with_string("showToast", fn(message : String) {
    verified.push(message)
  })
  let bind = fn() { call(h.ctx, "bindApp", [arg("a")]) }
  rejects(bind(), "Choose what changes")
  assert_eq(h.writes.length(), 0)
  radio.set_with_string("value", "default")
  ignore(wait(bind()))
  assert_eq(json(h.writes[0]), "{\"appType\":\"a\",\"providerId\":\"new\"}")
  radio.set_with_string("value", "promote")
  choice.set_with_string("sameDefault", true)
  rejects(bind(), "Could not verify")
  assert_eq(verified.length(), 1)
  assert_eq(
    json(h.writes[1]),
    "{\"appType\":\"a\",\"providerId\":\"new\",\"promote\":true,\"priorityOnly\":true,\"preview\":" +
    json(preview) +
    "}",
  )
  h.binding().set_with_string("queueHead", "new")
  ignore(wait(bind()))
  assert_eq(verified.length(), 2)
}

///|
async fn workspace() -> Unit {
  let h = harness()
  @dom.each(h.rows, fn(row) {
    prop(row, "binding").set_with_string("bindingTarget", "moon-workspace")
    let providers = prop(row, "providers")
    let extra = clone(at(providers, 0))
    extra.set_with_string("id", "other")
    ignore(call(providers, "push", [extra]))
  })
  h.stage()
  h.stage(id="b")
  assert_eq(size(h.plan()), 1)
  assert_eq(get(at(h.plan(), 0), "affected"), "a + b")
  h.ctx.set_with_string("selectedBindingProvider", fn() { "other" })
  h.reject_stage(id="b", reason="different staged")
  assert_eq(h.writes.length(), 0)
  h.apply()
  assert_eq(h.writes.length(), 1)
}

///|
fn click() -> Unit raise {
  let h = harness()
  ignore(h.run("bindSetupEvents"))
  let button = parse(
    "{\"dataset\":{\"app\":\"a\",\"bindingAction\":\"stage\"}}",
  )
  let input = obj()
  input.set_with_string("closest", fn() { button })
  let event = obj()
  event.set_with_string("target", input)
  ignore(
    call(prop(prop(h.elements, "binding-rows"), "events"), "click", [event]),
  )
  assert_eq(get(prop(at(h.plan(), 0), "app"), "id"), "a")
  assert_eq(h.writes.length(), 0)
  assert_false(prop(h.panel, "hidden").cast())
  assert_false(absent(h.apply_button()))
}
