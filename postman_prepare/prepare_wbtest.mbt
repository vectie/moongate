///|
fn sample() -> Obj {
  {
    "info": {
      "name": "Synthetic collection",
      "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json",
    },
    "variable": [
      { "key": "base", "value": "https://collection.invalid" },
      { "key": "model", "value": "root" },
    ],
    "item": [
      {
        "name": "Read",
        "request": { "method": "GET", "url": "{{base}}/models/{{model}}" },
      },
    ],
  }
}

///|
fn environment() -> Obj {
  {
    "name": "Local 東京",
    "_postman_variable_scope": "environment",
    "values": [
      { "key": "base", "value": "https://env.invalid", "enabled": true },
      { "key": "model", "value": "環境 ✨", "enabled": true },
    ],
  }
}

///|
fn item(c : Obj) -> Obj {
  as_fields(as_items(c["item"])[0])
}

///|
fn req(c : Obj) -> Obj {
  as_fields(item(c)["request"])
}

///|
fn run(
  c : Obj,
  env~ : Obj = environment(),
  selected~ : Array[String] = [],
  show~ : Bool = false,
) -> (Obj, Obj) raise {
  let (p, r) = prepare(c, env, "Local 東京", selected, show)
  (obj(p, "collection"), r)
}

///|
fn rejected(
  c : Obj,
  env~ : Obj = environment(),
  selected~ : Array[String] = [],
  reason~ : String = "",
) -> Unit raise {
  ignore(run(c, env~, selected~)) catch {
    e => {
      if reason != "" {
        assert_true("\{e}".contains(reason))
      }
      return
    }
  }
  fail("Expected rejection")
}

///|
test "nested scopes distinguish request, URL, disabled item and inherited folder bindings" {
  let c = sample()
  as_items(c["item"]).push({
    "name": "Folder",
    "variable": [{ "key": "base", "value": "https://folder.invalid" }],
    "item": [
      { "name": "Inherited", "request": { "method": "GET", "url": "{{base}}" } },
      {
        "name": "Deeper",
        "variable": [{ "key": "model", "value": "nested" }],
        "item": [
          {
            "name": "Item",
            "variable": [
              { "key": "base", "value": "https://item.invalid" },
              { "key": "model", "value": "ignored", "disabled": true },
            ],
            "request": {
              "method": "GET",
              "url": {
                "raw": "{{base}}/:model",
                "variable": [{ "key": "base", "value": "https://url.invalid" }],
              },
            },
          },
        ],
      },
    ],
  })
  let (p, r) = run(c, selected=["base", "model"])
  assert_true(
    r["requests"]
    is [
      {
        "references": [{ "scope": "selected environment binding", .. }, ..],
        ..
      },
      { "references": [{ "scope": "folder Folder", .. }], .. },
      {
        "references": [
          { "scope": "folder Folder/Deeper", .. },
          { "scope": "URL variable", .. },
        ],
        ..
      },
    ],
  )
  assert_true(
    p["item"]
    is [_, { "item": [_, { "item": [{ "variable": [_], .. }], .. }], .. }],
  )
  assert_true(
    r["bindings"]
    is [{ "applicableRequests": [1], "shadowedRequests": [2, 3], .. }, ..],
  )
}

///|
test "unsafe closer value stays unresolved and blocks selection" {
  let c = sample()
  item(c)["variable"] = [{ "key": "base", "value": "{{other}}" }]
  let (p, r) = run(c)
  assert_true(r["bindings"] is [{ "selectable": false, .. }, ..])
  assert_true(r["unresolved"] is [{ "state": "nested-placeholder", .. }])
  assert_true(item(p)["variable"] is [{ "value": "", .. }])
  rejected(c, selected=["base"], reason="no applicable")
}

///|
test "duplicate enabled names are blocked and disabled duplicates do not count" {
  let e = environment()
  e["values"] = [
    { "key": "base", "value": "https://one.invalid" },
    { "key": "base", "value": "https://two.invalid" },
    { "key": "model", "value": "ignored", "enabled": false },
    { "key": "skip", "value": "x", "disabled": true },
  ]
  let (_, r) = run(sample(), env=e)
  assert_true(
    r["bindings"]
    is [
      { "state": "duplicate-enabled-name", .. },
      { "state": "duplicate-enabled-name", .. },
      { "state": "disabled", .. },
      { "state": "disabled", .. },
    ],
  )
  assert_true(
    r["requests"] is [{ "references": [{ "state": "literal", .. }, ..], .. }],
  )
  for name in ["base", "model", "skip"] {
    rejected(sample(), env=e, selected=[name], reason="unavailable or unsafe")
  }
  as_fields(as_items(e["values"])[1])["enabled"] = false
  let (p, _) = run(sample(), env=e, selected=["base"])
  assert_true(
    p["variable"] is [_, { "key": "base", "value": "https://one.invalid", .. }],
  )
}

///|
test "selection removes every collection collision, disabled entries remain omitted" {
  let c = sample()
  let vars = as_items(c["variable"])
  vars.push({ "key": "model", "value": "last" })
  vars.push({ "key": "model", "value": "disabled", "disabled": true })
  let (original, _) = run(c)
  assert_true(original["variable"] is [_, _, { "value": "last", .. }])
  let (p, _) = run(c, selected=["model"])
  assert_true(
    p["variable"] is [_, { "key": "model", "value": "環境 ✨", .. }],
  )
}

///|
test "prototype-like labels, Unicode, false and zero stay literal" {
  let c = sample()
  let e = environment()
  req(c)["url"] = "{{base}}/{{__proto__}}/{{constructor}}/{{值}}"
  e["values"] = [
    { "key": "__proto__", "value": false },
    { "key": "constructor", "value": 0 },
    { "key": "值", "value": "你好 🌙" },
  ]
  let (p, r) = run(
    c,
    env=e,
    selected=["__proto__", "constructor", "值"],
    show=true,
  )
  assert_true(
    p["variable"]
    is [
      _,
      _,
      { "value": false, .. },
      { "value": 0, .. },
      { "value": "你好 🌙", .. },
    ],
  )
  assert_true(r["bindings"] is [_, _, { "value": "你好 🌙", .. }])
  assert_true(
    req(p)["url"]
    is { "raw": "{{base}}/{{__proto__}}/{{constructor}}/{{值}}", .. },
  )
}

///|
test "dynamic, empty, nested, multiline, object, sensitive and URL credentials stay manual" {
  let c = sample()
  req(c)["body"] = {
    "mode": "raw",
    "raw": "{{missing}} {{$guid}} {{nested}} {{object}} {{empty}} {{multi}} {{apiToken}} {{ordinary}}",
  }
  let e = environment()
  e["values"] = [
    { "key": "$guid", "value": "synthetic" },
    { "key": "nested", "value": "{{base}}/v1" },
    { "key": "object", "value": Json::empty_object() },
    { "key": "empty", "value": "" },
    { "key": "multi", "value": "a\nb" },
    { "key": "apiToken", "value": "TOKEN_MARKER" },
    { "key": "ordinary", "value": "SECRET_MARKER", "type": "secret" },
    { "key": "base", "value": "https://user:PRIVATE@example.invalid" },
  ]
  let (_, r) = run(c, env=e, show=true)
  assert_true(
    r["bindings"]
    is [
      { "state": "dynamic", .. },
      { "state": "nested-placeholder", .. },
      { "state": "non-literal", .. },
      { "state": "empty", .. },
      { "state": "multiline-or-control", .. },
      { "state": "sensitive", .. },
      { "state": "sensitive", .. },
      { "state": "embedded-credentials", .. },
    ],
  )
  for
    name in [
      "$guid", "nested", "object", "empty", "multi", "apiToken", "ordinary", "base",
    ] {
    rejected(c, env=e, selected=[name], reason="unavailable or unsafe")
  }
  assert_true(
    r["unresolved"]
    is [
      { "key": "missing", "state": "missing", .. },
      { "key": "$guid", "state": "dynamic", .. },
      ..,
    ],
  )
  assert_true(r["sensitiveNames"] is ["apiToken", "ordinary"])
  assert_false(Json(r).stringify().contains("_MARKER"))
  e["values"] = [
    { "key": "apiKey", "value": "A" },
    { "key": "apiKey", "value": "B" },
    { "key": "ordinary", "value": "C", "type": "secret", "enabled": false },
  ]
  let (_, r) = run(sample(), env=e)
  assert_true(r["sensitiveNames"] is ["apiKey", "ordinary"])
}

///|
test "auth, script, saved responses, metadata and sensitive values are removed, ordinary bodies retained" {
  let c = sample()
  c["auth"] = {
    "type": "bearer",
    "bearer": [{ "key": "token", "value": "AUTH_MARKER" }],
  }
  c["event"] = [{ "script": { "exec": ["SCRIPT_MARKER"] } }]
  c["variable"] = [
    { "key": "private", "value": "PRIVATE_MARKER", "type": "secret" },
    { "key": "apiKey", "value": "KEY_MARKER" },
  ]
  c["description"] = "META_MARKER"
  item(c)["response"] = [{ "body": "RESPONSE_MARKER" }]
  let request = req(c)
  request["url"] = "{{base}}?api_key=QUERY_MARKER&normal={{model}}#FRAGMENT_MARKER"
  request["header"] = [
    { "key": "Authorization", "value": "HEADER_MARKER" },
    { "key": "Cookie", "value": "COOKIE_MARKER" },
    { "key": "X-Api-Key", "value": "HEADER_KEY_MARKER" },
    { "key": "X-Disabled", "value": "DISABLED_MARKER", "disabled": true },
  ]
  request["body"] = {
    "mode": "raw",
    "raw": "Ordinary body can contain PRIVATE_TEXT",
  }
  let (p, r) = run(c, selected=["base"])
  let text = Json(p).stringify()
  assert_false(text.contains("_MARKER"))
  assert_true(text.contains("PRIVATE_TEXT"))
  assert_true(p["auth"] is { "type": "bearer", .. })
  assert_true(p["event"] is [{ "script": { "exec": [], .. }, .. }])
  assert_true(r["notices"].stringify().contains("script code removed"))
  assert_true(
    r["warning"].stringify().contains("bodies may contain private data"),
  )
}

///|
test "structured query takes precedence, preserving duplicate keys and values before encoding" {
  let c = sample()
  req(c)["url"] = {
    "raw": "{{base}}?stale=SECRET_MARKER",
    "query": [
      { "key": "tag", "value": "a b" },
      { "key": "tag", "value": "c&d" },
      { "key": "skip", "value": "DISABLED_MARKER", "disabled": true },
      { "key": "token", "value": "TOKEN_MARKER" },
      { "key": "page", "value": "{{page}}" },
    ],
  }
  let (p, r) = run(c)
  assert_true(
    req(p)["url"]
    is {
      "raw": "{{base}}",
      "query": [
        { "value": "a b", .. },
        { "value": "c&d", .. },
        { "value": "REPLACE_ME", .. },
        { "value": "{{page}}", .. },
      ],
      ..
    },
  )
  assert_true(r["unresolved"] is [{ "key": "page", .. }])
  assert_false(Json(p).stringify().contains("_MARKER"))
}

///|
test "only active supported fields contribute references and shorthand uses GET" {
  let c = sample()
  req(c)["body"] = {
    "mode": "formdata",
    "formdata": [{ "key": "x", "value": "{{form}}" }],
  }
  let items = as_items(c["item"])
  items.push({
    "name": "Disabled body",
    "request": {
      "method": "GET",
      "url": "https://example.invalid",
      "body": { "mode": "raw", "raw": "{{disabled}}", "disabled": true },
    },
  })
  items.push({ "name": "Shorthand", "request": "https://example.invalid" })
  let (p, r) = run(c)
  assert_true(r["requestCount"] is 3)
  assert_true(p["item"] is [_, _, { "request": { "method": "GET", .. }, .. }])
  assert_false(r["requests"].stringify().contains("form"))
  assert_false(Json(p).stringify().contains("{{disabled}}"))
  assert_true(r["notices"].stringify().contains("unsupported body"))
}
