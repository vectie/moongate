///|
fn as_fields(value : Json) -> Obj {
  guard value is Object(fields) else { abort("Expected object") }
  fields
}

///|
fn as_items(value : Json) -> Array[Json] {
  guard value is Array(items) else { abort("Expected array") }
  items
}

///|
test "invalid collection and environment structures fail closed" {
  let mutations : Array[(Obj) -> Unit] = [
    c => c["info"] = { "schema": "https://invalid/schema" },
    c => c["item"] = Json::empty_object(),
    c => item(c)["name"] = "bad\nname",
    c => req(c)["url"] = "file:///tmp/x",
    c => req(c)["url"] = "https://u:p@example.invalid/",
    c => req(c)["url"] = { "host": ["x"] },
    c => req(c)["header"] = "X: raw",
    c => req(c)["header"] = [{ "key": "X", "value": "a\r\nInjected: yes" }],
    c => req(c)["body"] = { "mode": "raw", "raw": Json::empty_object() },
    c => item(c)["item"] = [],
    c => c["item"] = [{ "name": "A/B", "item": [] }],
  ]
  for update in mutations {
    let c = sample()
    update(c)
    rejected(c)
  }
  let e = environment()
  e["values"] = [{ "key": "base", "value": 1, "enabled": "false" }]
  rejected(sample(), env=e, reason="enabled must be boolean")
  e["_postman_variable_scope"] = "globals"
  rejected(sample(), env=e, reason="environment export")
}

///|
test "bounded item, folder and environment counts" {
  let c = sample()
  let folder : Json = { "name": "F", "item": [] }
  c["item"] = Json::array(Array::make(2001, folder))
  rejected(c, reason="2,000")
  let mut nested = folder
  for _ in 0..<33 {
    nested = { "name": "F", "item": [nested] }
  }
  c["item"] = [nested]
  rejected(c, reason="32 levels")
  let e = environment()
  e["values"] = Json::array(Array::make(2001, { "key": "x", "value": 1 }))
  rejected(sample(), env=e, reason="2,000")
}

///|
test "R615-01 malformed placeholders fail in each supported text field" {
  let fields : Array[(Obj, String) -> Unit] = [
    (r, t) => r["url"] = Json("https://fixture.invalid/" + t),
    (r, t) => r["url"] = Json("https://fixture.invalid/?q=" + t),
    (r, t) => {
      r["url"] = {
        "raw": "https://fixture.invalid/",
        "query": [{ "key": "q", "value": Json(t) }],
      }
    },
    (r, t) => {
      r["url"] = {
        "raw": "https://fixture.invalid/",
        "query": [{ "key": Json(t), "value": "q" }],
      }
    },
    (r, t) => r["header"] = [{ "key": "X-Label", "value": Json(t) }],
    (r, t) => r["body"] = { "mode": "raw", "raw": Json(t) },
  ]
  for update in fields {
    for
      malformed in [
        "{{{model}}}", "{{m}odel}}", "{{outer{{model}}", "{{model}", "{{}}",
      ] {
      let c = sample()
      update(req(c), malformed)
      rejected(c, selected=["model"], reason="Malformed or nested placeholder")
    }
  }
}

///|
test "R615-01 JSON braces surrounding a placeholder retain the original name" {
  let c = sample()
  req(c)["body"] = { "mode": "raw", "raw": "{\"outer\":{\"model\":{{model}}}}" }
  let (p, r) = run(c, selected=["model"])
  assert_eq(req(p)["body"], req(c)["body"])
  assert_true(r["unresolved"] is [])
  assert_true(
    r["requests"]
    is [{ "references": [{ "key": "base", .. }, { "key": "model", .. }], .. }],
  )
}

///|
test "R615-02 empty and untyped auth reset inheritance without copying secrets" {
  let resets : Array[Json] = [
    Json::empty_object(),
    { "type": "" },
    { "type": false },
    { "type": 123 },
    { "type": [] },
    { "type": null },
    { "bearer": [{ "key": "token", "value": "PRIVATE_RESET_MARKER" }] },
    { "type": "noauth" },
  ]
  for auth in resets {
    let c = sample()
    c["auth"] = {
      "type": "bearer",
      "bearer": [{ "key": "token", "value": "PRIVATE_ROOT_MARKER" }],
    }
    req(c)["auth"] = auth
    as_items(c["item"]).push({
      "name": "Folder",
      "auth": auth,
      "item": [
        {
          "name": "Child",
          "request": { "method": "GET", "url": "{{base}}/{{model}}" },
        },
      ],
    })
    let expected = if auth is { "type": "noauth", .. } {
      auth
    } else {
      Json::empty_object()
    }
    let (p, _) = run(c, selected=["model"])
    assert_true(p["auth"] is { "type": "bearer", .. })
    assert_eq(req(p)["auth"], expected)
    let folder = as_fields(as_items(p["item"])[1])
    assert_eq(folder["auth"], expected)
    assert_false(req(folder).contains("auth"))
    assert_false(Json(p).stringify().contains("PRIVATE_"))
  }
  let c = sample()
  req(c)["auth"] = Json::null()
  let (p, _) = run(c)
  assert_false(req(p).contains("auth"))
}
