///|
async fn draft() -> Unit {
  let h = provider_harness()
  let edits = [
    ("name", "Draft B"),
    ("base-url", "https://b.invalid"),
    ("default-model", "model-b"),
    ("notes", "Dummy unsaved note"),
  ]
  for (id, value) in edits {
    h.change(id, value)
  }
  ignore(wait(h.test_provider()))
  for (id, value) in edits {
    assert_eq(h.input(id), value)
  }
  assert_eq(h.input("original-id"), "alpha")
  assert_true(h.result().contains("Live test passed"))
  assert_true(h.status().contains("Draft tested; save"))
  assert_false(h.markup().contains("Test passed"))
  assert_true(h.markup().contains("Not tested"))
  assert_eq(h.graph(), "Not tested")
  assert_eq(field(h.writes[0], "baseUrl"), "https://b.invalid")
  assert_true(prop(h.writes[0], "draft").cast())
  h.edit("alpha")
  assert_eq(h.result(), "Not tested")
}

///|
async fn metadata() -> Unit {
  let h = provider_harness()
  ignore(wait(h.test_provider()))
  assert_true(h.markup().contains("Test passed"))
  assert_eq(h.graph(), "Tested: passed")
  h.saved().set_with_string("healthStatus", "unknown")
  h.saved().set_with_string("sortIndex", 9)
  h.render()
  assert_true(h.markup().contains("Test passed"))
  prop(h.saved(), "modelMapping").set_with_string(
    "defaultModel", "changed-model",
  )
  h.render()
  assert_false(h.markup().contains("Test passed"))
  assert_eq(h.graph(), "Not tested")
  h.edit("alpha")
  assert_eq(h.result(), "Not tested")
}

///|
async fn cosmetic() -> Unit {
  let h = provider_harness()
  ignore(wait(h.test_provider()))
  let p = h.saved()
  p.set_with_string("name", "A new name")
  p.set_with_string("notes", "A new note")
  for enabled in [false, true] {
    p.set_with_string("enabled", enabled)
    assert_true(prop(h.proof(), "success").cast())
  }
  p.set_with_string("baseUrl", "https://changed.invalid")
  assert_true(h.proof().is_null())
}

///|
async fn preserve_proof() -> Unit {
  let h = provider_harness()
  ignore(wait(h.test_provider()))
  let previous = h.proofs()
  h.change("base-url", "https://b.invalid")
  h.ctx.set_with_string("testResult", failed())
  ignore(wait(h.test_provider()))
  assert_true(h.result().contains("Live test failed"))
  assert_true(h.markup().contains("Test passed"))
  assert_eq(h.proofs(), previous)
  assert_eq(h.graph(), "Tested: passed")
}

///|
async fn dirty() -> Unit {
  let h = provider_harness()
  ignore(wait(h.test_provider()))
  h.change("base-url", "https://changed.invalid")
  assert_eq(h.result(), "Not tested")
  assert_true(h.status().contains("Unsaved changes"))
  ignore(wait(h.test_provider()))
  h.change("api-key", "dummy-only-key")
  assert_eq(h.result(), "Not tested")
}

///|
async fn secret() -> Unit {
  let h = provider_harness()
  h.change("api-key", "dummy-only-key")
  ignore(wait(h.test_provider()))
  assert_eq(h.input("api-key"), "dummy-only-key")
  assert_true(h.result().contains("Live test passed"))
  assert_false(h.markup().contains("Test passed"))
  assert_false(h.proofs().contains("dummy-only-key"))
  assert_false(h.result().contains("dummy-only-key"))
  h.edit("alpha")
  assert_eq(h.input("api-key"), "")
  assert_eq(h.result(), "Not tested")
}

///|
async fn cleared() -> Unit {
  for key in ["clear-api-key", "clear-models"] {
    let h = provider_harness()
    h.provider(key).set_with_string("checked", true)
    ignore(h.run("providerFormChanged"))
    ignore(wait(h.test_provider()))
    assert_true(prop(h.provider(key), "checked").cast())
    assert_false(h.markup().contains("Test passed"))
    assert_true(h.status().contains("Draft tested; save"))
  }
}

///|
async fn late(failure : Bool) -> Unit {
  let h = provider_harness()
  let pending = deferred()
  h.pending(pending)
  let work = h.test_provider()
  h.edit("beta")
  if failure {
    fail_reply(pending, "dummy old request failed")
  } else {
    deliver(pending, passed())
  }
  ignore(wait(work))
  assert_eq(h.input("id"), "beta")
  assert_eq(h.input("name"), "Saved C")
  assert_eq(field(h.ctx, "selectedProviderKey"), "claude:beta")
  assert_eq(h.result(), "Not tested")
  assert_true(h.status().contains("Editing beta"))
  assert_eq(h.refreshes, 0)
}

///|
async fn invalidation() -> Unit {
  for change in ["edit", "clear", "reopen"] {
    let h = provider_harness()
    let pending = deferred()
    h.pending(pending)
    let work = h.test_provider()
    match change {
      "edit" => h.change("default-model", "new-dummy-model")
      "clear" => ignore(call(h.ctx, "clearProviderForm", [arg("claude")]))
      _ => h.edit("alpha")
    }
    deliver(pending, passed())
    ignore(wait(work))
    assert_eq(h.result(), "Not tested")
    assert_eq(h.proofs(), "[]")
  }
}

///|
async fn reversed() -> Unit {
  let h = provider_harness()
  let first = deferred()
  let second = deferred()
  h.pending(first)
  let older = h.test_provider()
  h.pending(second)
  let newer = h.test_provider()
  deliver(second, failed())
  ignore(wait(newer))
  deliver(first, passed())
  ignore(wait(older))
  assert_true(h.result().contains("Live test failed"))
  assert_true(h.result().contains("HTTP 401"))
  assert_false(h.markup().contains("Test passed"))
}

///|
async fn refresh_choice() -> Unit {
  let h = provider_harness()
  let p = deferred()
  h.ctx.set_with_string("loadFrameworks", fn() { prop(p, "promise") })
  let work = h.test_provider()
  ignore(wait(resolved(obj())))
  h.edit("beta")
  deliver(p, obj())
  ignore(wait(work))
  assert_eq(h.input("id"), "beta")
  assert_eq(h.result(), "Not tested")
  assert_true(h.status().contains("Editing beta"))
}

///|
async fn not_live() -> Unit {
  let h = provider_harness()
  h.ctx.set_with_string(
    "testResult",
    parse("{\"success\":true,\"networkRequestPerformed\":false}"),
  )
  ignore(wait(h.test_provider()))
  assert_true(h.result().contains("Live test failed"))
  assert_true(h.status().contains("Test rejected"))
  assert_false(h.markup().contains("Test passed"))
}

///|
fn handlers() -> Unit raise {
  let h = provider_harness()
  script(h.ctx, "moongate.js")
  ignore(h.run("bindProviderEvents"))
  let events = prop(h.provider("form"), "events")
  for name in ["input", "change"] {
    let before : Int32 = h.ctx.get_with_string("providerFormRevision")
    ignore(
      call(events, name, [parse("{\"target\":{\"id\":\"provider-base-url\"}}")]),
    )
    let after : Int32 = h.ctx.get_with_string("providerFormRevision")
    assert_eq(after, before + 1)
  }
}

///|
async fn browse() -> Unit {
  let h = provider_harness()
  ignore(wait(h.test_provider()))
  let status = h.status()
  ignore(
    call(h.ctx, "providerFormChanged", [
      parse("{\"target\":{\"id\":\"provider-template\"}}"),
    ]),
  )
  assert_true(h.result().contains("Live test passed"))
  assert_eq(h.status(), status)
}

///|
async fn save_key() -> Unit {
  let h = provider_harness()
  ignore(wait(h.test_provider()))
  assert_true(h.markup().contains("Test passed"))
  h.change("api-key", "dummy-replacement-key")
  h.perform("saveProvider")
  assert_eq(h.proofs(), "[]")
  assert_eq(h.result(), "Not tested")
  assert_eq(h.input("api-key"), "")
  assert_false(h.markup().contains("Test passed"))
}

///|
async fn remove_saved() -> Unit {
  let h = provider_harness()
  ignore(wait(h.test_provider()))
  h.ctx.set_with_string("getJson", fn() {
    resolved(parse("{\"inUse\":false,\"name\":\"Saved A\"}"))
  })
  h.ctx.set_with_string("deleteJson", fn() { resolved(obj()) })
  h.perform("deleteProviderFromForm")
  assert_true(h.proofs() != "[]")
  h.perform("deleteProviderFromForm")
  assert_eq(h.proofs(), "[]")
}

///|
fn health_guard() -> Unit raise {
  let source = @testhost.read(@testhost.root() + "/gateway_provider.mbt")
  assert_true(
    source.contains(
      "record_stream_check_provider_health(target, result, draft=true)",
    ),
  )
  assert_true(
    source.contains("record_stream_check_provider_health(provider, result)"),
  )
}
