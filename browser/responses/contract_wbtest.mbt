///|
fn contract(schema : String) -> Value raise {
  let source = "{\"openapi\":\"3.1.0\",\"paths\":{\"/models\":{\"get\":{\"responses\":{\"200\":{\"content\":{\"application/json\":{\"schema\":" +
    schema +
    "}}}}}}}}"
  load(arg(source))
}

///|
fn selection() -> Value raise {
  parse(
    "{\"method\":\"get\",\"path\":\"/models\",\"status\":\"200\",\"media\":\"application/json\"}",
  )
}

///|
fn paired(a : String, b : String) -> Value raise {
  comparison(contract(a), contract(b), selection())
}

///|
test "local references only traverse own records, reject malformed escapes, and stop cycles and depth" {
  let root = parse(
    "{\"array\":[{}],\"A/B~\":{\"type\":\"string\"},\"cycle\":{\"$ref\":\"#/cycle\"},\"~~01\":{}}",
  )
  let query = obj()
  for
    pointer in [
      "https://example.invalid/schema", "#/missing", "#/array/0", "#/bad~2", "#/~~01",
      "#/toString", "#/cycle",
    ] {
    query.set_with_string("$ref", pointer)
    let result = Some(resolve_local(root, query, [], false)) catch { _ => None }
    assert_true(result is None)
  }
  query.set_with_string("$ref", "#/A~1B~0")
  query.set_with_string("type", "number")
  let (value, refs) = resolve_local(root, query, [], false)
  assert_eq(refs, ["#/A~1B~0"])
  assert_eq(text(prop(value, "type")), "string")
  assert_true(
    (Some(resolve_local(root, query, [], true)) catch { _ => None }) is None,
  )
  for i in 0..<18 {
    let item = obj()
    item.set_with_string("$ref", "#/r\{i+1}")
    root.set_with_string("r\{i}", item)
  }
  assert_true(
    (Some(resolve_local(root, prop(root, "r0"), [], false)) catch { _ => None })
    is None,
  )
}

///|
test "media metadata keeps literal examples, pointer breadcrumbs and recursive warnings" {
  let source =
    #|{"openapi":"3.1.0","paths":{"/models":{"get":{"responses":{"200":{"$ref":"#/components/responses/Good"},"204":{},"default":{}}},"post":{"responses":{"201":{}}}}},
    #|"components":{"responses":{"Good":{"description":"A model","content":{"application/json":{"schema":{"$ref":"#/components/schemas/A~1B~0"},"example":false,"examples":{"zero":{"value":0},"named":{"$ref":"#/components/examples/Name"},"remote":{"externalValue":"https://example.invalid"}}},"text/plain":{}}}},
    #|"examples":{"Name":{"value":"東京"}},"schemas":{"A/B~":{"type":"object","required":["id"],"properties":{"id":{"type":"string","enum":["001","002"],"example":"001"},"items":{"type":"array","items":{"type":"number"}},"next":{"$ref":"#/components/schemas/A~1B~0"}}}}}}
  let model = load(arg(source))
  assert_eq(length(prop(model, "operations")), 2)
  assert_eq(choices(model, 0), ["200", "204", "default"])
  assert_eq(strings(prop(detail(model, 0, "200", false), "media")), [
    "application/json", "text/plain",
  ])
  let data = inspect_response_data(model, 0, "200", "application/json", false)
  let rows = prop(data, "rows")
  let id : Value = rows.get_with_index(1)
  assert_true(truth(prop(id, "required")))
  assert_eq(strings(prop(id, "enum")), ["001", "002"])
  assert_eq(text(prop(id, "example")), "001")
  assert_true(stringify(rows).contains("Recursive"))
  assert_true(stringify(rows).contains("[items]"))
  assert_true(stringify(prop(data, "warnings")).contains("not fetched"))
  assert_eq(
    stringify(prop(data, "examples")),
    "[{\"name\":\"Media example\",\"value\":false},{\"name\":\"zero\",\"value\":0},{\"name\":\"named\",\"value\":\"東京\"}]",
  )
  assert_eq(
    length(prop(inspect_response_data(model, 0, "204", "", false), "rows")),
    0,
  )
  assert_true(
    (Some(inspect_response_data(model, 1, "200", "application/json", false)) catch {
      _ => None
    })
    is None,
  )
  assert_true(
    (Some(inspect_response_data(model, 0, "200", "image/png", false)) catch {
      _ => None
    })
    is None,
  )
}

///|
test "invalid documents, input limits and operation bounds refuse inspection" {
  for
    source in [
      "bad",
      "null",
      "{}",
      "{\"openapi\":\"2.0\",\"paths\":{}}",
      "x".repeat(4194305),
    ] {
    assert_true((Some(load(arg(source))) catch { _ => None }) is None)
  }
  let paths = Array::makei(2001, i => "\"/\{i}\":{\"get\":{\"responses\":{}}}")
  let source = "{\"openapi\":\"3.0.1\",\"paths\":{" + paths.join(",") + "}}"
  assert_true((Some(load(arg(source))) catch { _ => None }) is None)
}

///|
test "raw composition and boolean schemas preserve the limits of inspection" {
  let model = contract(
    "{\"allOf\":[{\"type\":\"object\"}],\"properties\":{\"yes\":true,\"no\":false}}",
  )
  let detail = inspect_response_data(model, 0, "200", "application/json", false)
  let rendered = stringify(detail)
  for token in ["not expanded", "allOf", "Any value", "No values"] {
    assert_true(rendered.contains(token))
  }
  assert_eq(
    text(prop(comparison(model, model, selection()), "outcome")),
    "indeterminate",
  )
}

///|
test "exact differences preserve nested fields, types, nullable, required and enum" {
  let before =
    #|{"type":"object","required":["id"],"properties":{"id":{"type":"string","enum":["a","b"]},"old":{"type":"integer"},"items":{"type":"array","items":{"properties":{"x":{"type":"number"}}}}}}
  let after =
    #|{"type":"object","properties":{"id":{"type":"number","nullable":true,"enum":["new",false]},"added":{"type":"boolean"},"items":{"type":"array","items":{"properties":{"y":{"type":"number"}}}}}}
  let result = paired(before, after)
  assert_eq(text(prop(result, "outcome")), "differences")
  let changes = prop(result, "changes")
  assert_eq(length(changes), 7)
  for
    i, kind in [
      "required-changed", "type-changed", "enum-changed", "removed-field", "removed-field",
      "added-field", "added-field",
    ] {
    assert_eq(text(prop(changes.get_with_index(i), "kind")), kind)
  }
  assert_eq(
    stringify(prop(changes.get_with_index(2), "after")),
    "[\"new\",false]",
  )
  assert_true(stringify(changes).contains("[items]"))
  assert_true(text(prop(result, "scope")).contains("No compatibility verdict"))
}

///|
test "set order, object key order and annotations do not change scoped declarations" {
  let result = paired(
    "{\"type\":[\"string\",\"null\"],\"enum\":[\"a\",null,{\"x\":\"one\",\"y\":false}]}",
    "{\"type\":[\"null\",\"string\"],\"enum\":[{\"y\":false,\"x\":\"one\"},null,\"a\"],\"example\":\"a\"}",
  )
  assert_eq(
    text(prop(result, "outcome")),
    "no-differences-in-inspected-declarations",
  )
  assert_eq(length(prop(result, "changes")), 0)
  assert_eq(text(prop(paired("true", "false"), "outcome")), "differences")
  assert_eq(
    text(prop(paired("{\"enum\":[\"1\"]}", "{\"enum\":[\"2\"]}"), "outcome")),
    "differences",
  )
}

///|
test "selectors union exact tuple, response and media declarations without fallback" {
  let a = contract("{}")
  let b = load(
    arg(
      "{\"openapi\":\"3.1.0\",\"paths\":{\"/models\":{\"get\":{\"responses\":{\"404\":{},\"200\":{\"content\":{\"text/plain\":{\"schema\":{}}}}}}},\"/other\":{\"post\":{\"responses\":{}}}}}",
    ),
  )
  let opts = comparison_options(a, b, selection())
  assert_eq(strings(prop(opts, "statuses")), ["200", "404"])
  assert_eq(strings(prop(opts, "media")), ["application/json", "text/plain"])
  assert_eq(length(prop(opts, "operations")), 2)
  for
    (key, value, reason) in [
      ("path", "/Models", "missing-operation"),
      ("status", "2XX", "missing-status"),
      ("media", "Application/JSON", "missing-media"),
    ] {
    let sel = selection()
    sel.set_with_string(key, value)
    let result = comparison(a, b, sel)
    assert_eq(text(prop(result, "outcome")), "missing-selection")
    assert_eq(text(prop(prop(result, "left"), "state")), reason)
    assert_eq(length(prop(result, "changes")), 0)
  }
}

///|
test "invalid declarations and incomplete references block conclusions even for identical inputs" {
  for
    raw in [
      "null", "{\"type\":\"bogus\"}", "{\"properties\":null}", "{\"enum\":[]}", "{\"nullable\":\"yes\"}",
      "{\"required\":[\"missing\"]}", "{\"$ref\":\"#/missing\"}", "{\"$ref\":\"https://invalid\"}",
      "{\"oneOf\":[]}", "{\"minimum\":0}",
    ] {
    let result = paired(raw, raw)
    assert_eq(text(prop(result, "outcome")), "indeterminate")
    assert_eq(length(prop(result, "changes")), 0)
  }
  let model = contract("{}")
  let resp = responses(model, 0)
  prop(resp, "200").set_with_string("content", nil())
  assert_eq(
    text(prop(comparison(model, model, selection()), "outcome")),
    "indeterminate",
  )
}

///|
test "schema size, depth and enum comparison budgets refuse partial conclusions" {
  let props = Array::makei(600, i => "\"x\{i}\":{}")
  let many = contract("{\"properties\":{" + props.join(",") + "}}")
  let data = inspect_response_data(many, 0, "200", "application/json", false)
  assert_eq(length(prop(data, "rows")), 500)
  assert_eq(
    text(prop(comparison(many, many, selection()), "outcome")),
    "indeterminate",
  )
  let mut deep = "{}"
  for _ in 0..<26 {
    deep = "{\"items\":" + deep + "}"
  }
  assert_eq(text(prop(paired(deep, deep), "outcome")), "indeterminate")
  let huge = "{\"enum\":[" + Array::make(10001, "\"a\"").join(",") + "]}"
  assert_true(text(prop(paired(huge, huge), "summary")).contains("10,000"))
}

///|
test "numeric enum members are indeterminate at any depth on either side" {
  let control = contract("{\"enum\":[null]}")
  for
    literal in [
      "9007199254740992", "9007199254740993", "1e400", "1.00000000000000001", "1e-400",
      "0", "-1", "0.5",
    ] {
    for entry in [literal, "[" + literal + "]", "{\"value\":[" + literal + "]}"] {
      let numeric = contract("{\"enum\":[" + entry + "]}")
      for (a, b) in [(numeric, numeric), (numeric, control), (control, numeric)] {
        let result = comparison(a, b, selection())
        assert_eq(text(prop(result, "outcome")), "indeterminate")
        assert_true(
          text(prop(result, "summary")).contains(
            "Numeric enum comparison is unsupported",
          ),
        )
        assert_eq(length(prop(result, "changes")), 0)
      }
    }
  }
}
