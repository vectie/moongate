///|
test "moongate models endpoint advertises configured fallback model" {
  let body = moon_models_endpoint_response_json(
    None,
    fallback_model="gpt-5.6-sol",
  )
  guard body is Object(obj) else { fail("expected object") }
  guard obj["models"] is Array(models) else { fail("expected models array") }
  assert_eq(models.length(), 1)
  guard models[0] is Object(model) else { fail("expected model object") }
  assert_eq(model["slug"], Json::string("gpt-5.6-sol"))
  assert_true(obj.get("data") is None)
}

///|
test "moongate models endpoint does not invent a default model" {
  let body = moon_models_endpoint_response_json(None)
  guard body is Object(obj) else { fail("expected object") }
  assert_eq(obj["models"], Json::array([]))
}

///|
test "moongate models endpoint replaces an empty active catalog" {
  let body = moon_models_endpoint_response_json(
    Some({ "models": Json::array([]) }),
    fallback_model="gpt-5.6-sol",
  )
  guard body is Object(obj) else { fail("expected object") }
  guard obj["models"] is Array(models) else { fail("expected models array") }
  assert_eq(models.length(), 1)
  guard models[0] is Object(model) else { fail("expected model object") }
  assert_eq(model["slug"], Json::string("gpt-5.6-sol"))
}

///|
test "moongate models endpoint serves active catalog directly" {
  let catalog = Json({
    "models": Json::array([Json({ "slug": Json::string("gpt-5.7") })]),
    "provider": Json::string("moongate"),
  })
  assert_eq(moon_models_endpoint_response_json(Some(catalog)), catalog)
}

///|
test "OpenClaw task models are per request and share a deduplicated catalog" {
  let configured = openclaw_task_catalog(
    "gpt-6.2-sol",
    Some(
      (
        {
          "coding": "gpt-6.2-sol",
          "thinking": "gpt-6.3-astra",
          "emergence": "gpt-6.3-astra",
          "extra": "ignored",
        } : Json).stringify(),
    ),
  )
  assert_true(
    configured
    is {
      "models": [{ "slug": "gpt-6.2-sol", .. }, { "slug": "gpt-6.3-astra", .. }],
      "roles": {
        "thinking": "gpt-6.3-astra",
        "emergence": "gpt-6.3-astra",
        "coding": "gpt-6.2-sol",
        ..
      },
      ..
    },
  )
  for raw in ["invalid", "{}", "{\"coding\":\"gpt- bad\"}"] {
    assert_eq(
      openclaw_task_catalog("default", Some(raw)),
      openclaw_task_catalog("default", None),
    )
  }
  for model in ["gpt-6.3-astra", "gpt-6.2-sol", "gpt-6.3-astra"] {
    let body : Json = { "model": model }
    assert_true(
      openclaw_codex_request("openclaw", body) is { "model": String(m), .. } &&
      m == model,
    )
  }
}
