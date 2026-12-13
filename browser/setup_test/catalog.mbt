///|
fn catalog(
  provider~ : String = "alpha",
  models~ : Array[String] = ["model-a", "vendor/模型<&\"", "model-c"],
) -> Value {
  let data = parse(
    "{\"appType\":\"claude\",\"source\":\"provider_catalog\",\"inferencePerformed\":false}",
  )
  data.set_with_string("providerId", provider)
  data.set_with_string(
    "models",
    FixedArray::makei(models.length(), fn(i) {
      let item = obj()
      item.set_with_string("id", models[i])
      item
    }),
  )
  data
}

///|
fn setup() -> Harness {
  let h = provider_harness()
  h.ctx.set_with_string("catalogResult", catalog())
  h.ctx.set_with_string("getJson", fn(path : String) {
    h.calls.push(path)
    resolved(prop(h.ctx, "catalogResult"))
  })
  h
}

///|
async fn picker() -> Unit {
  let h = setup()
  ignore(wait(h.refresh()))
  assert_eq(h.calls, ["/providers/models?appType=claude&providerId=alpha"])
  assert_eq(h.input("api-key"), "")
  assert_eq(h.input("default-model"), "model-a")
  assert_true(h.models().contains("vendor/模型&lt;&amp;&quot;"))
  h.change("default-model", "vendor/模型<&\"")
  assert_eq(h.input("default-model"), "vendor/模型<&\"")
  assert_eq(field(prop(h.saved(), "modelMapping"), "defaultModel"), "model-a")
  assert_eq(h.writes.length(), 0)
  assert_eq(h.result(), "Not tested")
  assert_true(h.status().contains("Unsaved changes"))
}

///|
async fn save_model() -> Unit {
  let h = setup()
  ignore(wait(h.refresh()))
  h.change("default-model", "model-c")
  h.ctx.set_with_string("postJson", fn(path : String, payload : Value) {
    h.calls.push(path)
    h.writes.push(payload)
    ignore(call(global("Object"), "assign", [h.saved(), payload]))
    resolved(obj())
  })
  h.perform("saveProvider")
  assert_eq(h.writes.length(), 1)
  assert_eq(h.calls[1], "/dummy/update")
  assert_eq(field(prop(h.writes[0], "modelMapping"), "defaultModel"), "model-c")
  assert_true(prop(h.writes[0], "apiKey").is_undefined())
  assert_eq(field(h.saved(), "credentialState"), "stored")
  h.edit("alpha")
  assert_eq(h.input("default-model"), "model-c")
  assert_eq(h.input("api-key"), "")
  assert_eq(h.models(), "")
}

///|
async fn refuse_drafts() -> Unit {
  for
    (key, value) in [
      ("base-url", "https://changed.invalid"),
      ("api-key", "draft-secret"),
      ("id", "renamed"),
      ("api-format", "openai_chat"),
      ("clear", ""),
    ] {
    let h = setup()
    if key == "clear" {
      ignore(call(h.ctx, "clearProviderForm", [arg("claude")]))
    } else {
      h.change(key, value)
    }
    ignore(wait(h.refresh()))
    assert_true(h.calls.is_empty())
    assert_true(h.model_status().contains("Save"))
    if key != "clear" {
      assert_eq(h.input("default-model"), "model-a")
    }
  }
}

///|
async fn picker_recovery() -> Unit {
  for
    response in [
      catalog(models=[]),
      parse("{\"models\":[]}"),
      catalog(provider="beta"),
      catalog(models=["bad\u00a0id"]),
      catalog(models=["bad\u0085id"]),
      catalog(models=[""]),
    ] {
    let h = setup()
    h.ctx.set_with_string("catalogResult", response)
    ignore(wait(h.refresh()))
    assert_eq(h.models(), "")
    assert_eq(h.input("default-model"), "model-a")
    assert_false(prop(h.provider("models-refresh"), "disabled").cast())
    h.ctx.set_with_string("catalogResult", catalog())
    ignore(wait(h.refresh()))
    assert_true(h.models().contains("model-a"))
    assert_true(h.writes.is_empty())
  }
  let h = setup()
  h.ctx.set_with_string("getJson", fn() {
    reject("Model catalog returned HTTP 401")
  })
  ignore(wait(h.refresh()))
  assert_true(h.model_status().contains("HTTP 401"))
  assert_eq(h.input("default-model"), "model-a")
  assert_false(prop(h.provider("models-refresh"), "disabled").cast())
}

///|
async fn picker_navigation() -> Unit {
  for failure in [false, true] {
    let h = setup()
    let p = deferred()
    h.ctx.set_with_string("catalogResult", prop(p, "promise"))
    let old = h.refresh()
    h.edit("beta")
    if failure {
      fail_reply(p, "old provider failed")
    } else {
      deliver(p, catalog())
    }
    ignore(wait(old))
    assert_eq(h.input("original-id"), "beta")
    assert_eq(h.input("default-model"), "")
    assert_eq(h.models(), "")
    assert_false(h.model_status().contains("old provider"))
    assert_false(h.model_status().contains("model IDs found"))
    assert_false(prop(h.provider("models-refresh"), "disabled").cast())
  }
}

///|
async fn picker_reversed() -> Unit {
  let h = setup()
  let first = deferred()
  let second = deferred()
  h.ctx.set_with_string("catalogResult", prop(first, "promise"))
  let a = h.refresh()
  h.ctx.set_with_string("catalogResult", prop(second, "promise"))
  let b = h.refresh()
  deliver(second, catalog(models=["newest-model"]))
  ignore(wait(b))
  deliver(first, catalog(models=["old-model"]))
  ignore(wait(a))
  assert_true(h.models().contains("newest-model"))
  assert_false(h.models().contains("old-model"))
  h.change("default-model", "newest-model")
  assert_eq(h.input("default-model"), "newest-model")
  let pending = deferred()
  h.ctx.set_with_string("catalogResult", prop(pending, "promise"))
  let late = h.refresh()
  h.change("default-model", "my-manual-model")
  deliver(pending, catalog())
  ignore(wait(late))
  assert_eq(h.input("default-model"), "my-manual-model")
  assert_eq(h.models(), "")
}

///|
async fn manual_id() -> Unit {
  let h = setup()
  ignore(wait(h.refresh()))
  h.change("default-model", "not-in-this-catalog")
  assert_eq(h.input("default-model"), "not-in-this-catalog")
  assert_eq(h.result(), "Not tested")
  assert_true(h.writes.is_empty())
}

///|
async fn external_change() -> Unit {
  let h = setup()
  let p = deferred()
  h.ctx.set_with_string("catalogResult", prop(p, "promise"))
  let work = h.refresh()
  h.saved().set_with_string("baseUrl", "https://new-saved.invalid")
  deliver(p, catalog())
  ignore(wait(work))
  assert_eq(h.models(), "")
  assert_false(prop(h.provider("models-refresh"), "disabled").cast())
  assert_true(h.model_status().contains("changed during discovery"))
  assert_eq(h.input("default-model"), "model-a")
}
