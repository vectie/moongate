///|
fn test_responses() -> Unit {
  let before =
    #|{"openapi":"3.1.0","paths":{"/models":{"get":{"responses":{"200":{"description":"A model","content":{"application/json":{"schema":{"type":"string"},"examples":{"external":{"externalValue":"https://example.invalid"}}},"text/plain":{"schema":{"type":"boolean"}}}},"204":{"description":"No content"}}},"post":{"responses":{"201":{"content":{"text/plain":{"schema":{"type":"number"}}}}}}}}}
  let after =
    #|{"openapi":"3.1.0","paths":{"/models":{"get":{"responses":{"200":{"content":{"application/json":{"schema":{"properties":{"<img src=x>":{"type":"boolean"}}}}}},"404":{}}}}}}
  let read = fn(id : String) { content(by_id(id)) }
  let set = fn(id : String, value : String, event : String) {
    let target = by_id(id)
    target.set_with_string("value", value)
    fire(target, event)
  }
  let load = fn(prefix : String, source : String) {
    set(prefix + "-input", source, "input")
    click(by_id(prefix + "-load"))
  }
  let comparison = fn() { read("comparison-detail") }
  let detail = fn() { read("response-detail") }
  load("comparison", after)
  guard comparison() == "" else { return }
  load("response", before)
  guard detail().contains("A model") &&
    read("response-warning").contains("not fetched") &&
    comparison().contains("added-field") &&
    comparison().contains("<img src=x>") &&
    absent(query(by_id("comparison-detail"), "img")) else {
    return
  }
  set("response-media", "text/plain", "change")
  guard detail().contains("boolean") else { return }
  set("response-status", "204", "change")
  guard detail().contains("No content") &&
    prop(by_id("response-media"), "disabled").cast() else {
    return
  }
  set("response-operation", "1", "change")
  guard detail().contains("number") else { return }
  set("comparison-status", "404", "change")
  guard comparison().contains("missing-status") else { return }
  set("comparison-status", "200", "change")
  set("comparison-media", "text/plain", "change")
  guard comparison().contains("missing-media") else { return }
  set("comparison-operation", "[\"post\",\"/models\"]", "change")
  guard comparison().contains("missing-operation") else { return }
  set("response-input", "bad", "input")
  guard comparison() == "" &&
    detail() == "" &&
    prop(by_id("comparison-operation"), "disabled").cast() else {
    return
  }
  click(by_id("response-load"))
  guard comparison() == "" && detail() == "" && read("response-warning") != "" else {
    return
  }
  load("response", before)
  guard comparison().contains("added-field") else { return }
  set("comparison-input", "bad", "input")
  guard comparison() == "" && detail().contains("A model") else { return }
  click(by_id("comparison-load"))
  guard comparison() == "" && read("comparison-warning").contains("unavailable") else {
    return
  }
  load("comparison", before)
  guard comparison().contains("no-differences-in-inspected-declarations") else {
    return
  }
  load(
    "comparison",
    before.replace(old="\"type\":\"string\"", new="\"enum\":[1e400]"),
  )
  guard read("comparison-warning").contains(
    "Numeric enum comparison is unsupported",
  ) else {
    return
  }
  load(
    "comparison",
    before.replace(old="\"type\":\"string\"", new="\"type\":\"number\""),
  )
  guard comparison().contains("type-changed") else { return }
  load(
    "comparison",
    before.replace(old="\"type\":\"string\"", new="\"$ref\":\"#/missing\""),
  )
  guard comparison().contains("indeterminate") &&
    comparison().contains("Unresolved") else {
    return
  }
  load("response", "{\"openapi\":\"3.0.3\",\"paths\":{}}")
  guard detail() == "" && read("response-warning").contains("No operations") else {
    return
  }
  verified("responses")
}
