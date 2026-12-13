///|
let warning : String = "Offline preparation only: no requests, scripts, provider configuration or health checks. This is not complete redaction. Ordinary literals, names, paths and bodies may contain private data. The bundle retains byte-exact original exports, including any secrets they contain; keep it private."

///|
fn Context::walk(
  self : Context,
  node : Obj,
  parent : Scope,
  label : String,
  depth : Int32,
) -> Array[Json] raise {
  guard depth <= 32 else { fail("Postman folders exceed 32 levels") }
  guard get(node, "item") is Array(items) else {
    fail("\{label}: collection/folder requires an item array")
  }
  let output = []
  for raw in items {
    self.count += 1
    guard self.count <= 2000 else {
      fail("Postman import is limited to 2,000 items including folders")
    }
    let item = obj(raw, label + " item")
    let name = line(get(item, "name"), "Item name")
    let full = if label == "" { name } else { label + "/" + name }
    let target : Obj = { "name": Json(name) }
    let folder = item.contains("item")
    if folder && (name.contains("/") || item.contains("request")) {
      fail(
        "Folder names cannot contain /, and items cannot contain both request and item",
      )
    }
    let (effective, vars) = scope(
      item,
      parent,
      if folder {
        "folder " + full
      } else {
        "request item variable"
      },
    )
    if !vars.is_empty() {
      target["variable"] = Json(vars)
    }
    self.markers(item, target, full)
    if folder {
      target["item"] = Json::array(self.walk(item, effective, full, depth + 1))
    } else {
      target["request"] = self.request(get(item, "request"), effective, full)
    }
    output.push(Json::object(target))
  }
  output
}

///|
fn prepare(
  collection : Obj,
  environment : Obj,
  name : String,
  selected : Array[String],
  show_values : Bool,
) -> (Json, Obj) raise {
  guard get(collection, "info") is Object(info) &&
    [
      "https://schema.getpostman.com/json/collection/v2.1.0/collection.json", "https://schema.postman.com/json/collection/v2.1.0/collection.json",
    ].contains(string(info, "schema")) else {
    fail("Only Postman Collection v2.1 exports are supported")
  }
  let bindings = bindings(environment, name, selected)
  let context : Context = {
    bindings,
    requests: [],
    unresolved: [],
    notices: {},
    count: 0,
  }
  let (effective, vars) = scope(collection, Map([]), "collection variable")
  let root = vars.filter(v => {
    !(v is Object(item) && selected.contains(string(item, "key")))
  })
  for b in bindings {
    if b.enabled && selected.contains(b.key) {
      effective[b.key] = ("selected environment binding", "literal")
      root.push({ "key": Json(b.key), "value": b.value })
    }
  }
  let title = line(get(info, "name"), "Collection name")
  let target : Obj = {
    "info": { "name": Json(title), "schema": get(info, "schema") },
    "variable": Json(root),
    "item": [],
  }
  context.markers(collection, target, "collection")
  target["item"] = Json::array(context.walk(collection, effective, "", 0))
  let sensitive_names : Map[String, Bool] = Map([])
  let rendered = []
  for i, b in bindings {
    let chosen = b.enabled && selected.contains(b.key)
    if chosen && b.applicable.is_empty() {
      fail(
        "Selected binding has no applicable request references: \{Json(b.key).stringify()}",
      )
    }
    if b.sensitive {
      sensitive_names[b.key] = true
    }
    let binding : Obj = {
      "index": Json(i + 1),
      "key": Json(b.key),
      "enabled": Json(b.enabled),
      "sensitive": Json(b.sensitive),
      "state": Json(b.state),
      "applicableRequests": Json(b.applicable),
      "shadowedRequests": Json(b.shadowed),
      "selectable": Json(b.state == "literal" && !b.applicable.is_empty()),
      "selected": Json(chosen),
    }
    if show_values && b.state == "literal" {
      binding["value"] = b.value
    }
    rendered.push(Json::object(binding))
  }
  for entry in context.unresolved {
    if entry is { "key": String(key), "state": String("sensitive"), .. } {
      sensitive_names[key] = true
    }
  }
  let report : Obj = {
    "schema": "moongate.postman-environment-inspection.v1",
    "environmentName": Json(name),
    "collectionName": Json(title),
    "precedence": [
      "URL variable", "request item variable", "nearest folder variable", "selected environment binding",
      "collection variable",
    ],
    "warning": Json(warning),
    "selectedBindings": Json(selected),
    "requestCount": Json(context.requests.length()),
    "bindings": Json::array(rendered),
    "requests": Json::array(context.requests),
    "unresolved": Json::array(context.unresolved),
    "sensitiveNames": Json(sensitive_names.keys().to_array()),
    "notices": Json(context.notices.keys().to_array()),
  }
  (Json::object(target), report)
}
