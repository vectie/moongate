///|
type Obj = Map[String, Json]

///|
type Scope = Map[String, (String, String)]

///|
priv struct Binding {
  key : String
  enabled : Bool
  sensitive : Bool
  mut state : String
  value : Json
  applicable : Array[Int32]
  shadowed : Array[Int32]
}

///|
priv struct Context {
  bindings : Array[Binding]
  requests : Array[Json]
  unresolved : Array[Json]
  notices : Map[String, Bool]
  mut count : Int32
}

///|
fn obj(value : Json, label : String) -> Obj raise {
  guard value is Object(fields) else { fail("\{label} must be an object") }
  fields
}

///|
fn get(fields : Obj, name : String) -> Json {
  fields.get(name).unwrap_or(Json::null())
}

///|
fn array(fields : Obj, key : String, label : String) -> Array[Json] raise {
  match fields.get(key) {
    None => []
    Some(Array(values)) => values
    _ => fail("\{label}.\{key} must be an array")
  }
}

///|
fn string(fields : Obj, key : String) -> String {
  match fields.get(key) {
    Some(String(s)) => s
    _ => ""
  }
}

///|
fn safe(s : String) -> Bool {
  !s.iter().any(c => c.is_ascii_control())
}

///|
fn line(value : Json, label : String, blank~ : Bool = false) -> String raise {
  guard value is String(s) && (blank || !s.is_empty()) && safe(s) else {
    fail("\{label} must be a single-line string")
  }
  s
}

///|
fn sensitive(key : String) -> Bool {
  let name = key.to_lower()
  [
    "authorization", "token", "key", "cookie", "secret", "password", "credential",
    "passwd",
  ].any(token => name.contains(token))
}

///|
fn literal_state(entry : Obj, key : String) -> String {
  if sensitive(key) ||
    string(entry, "type") == "secret" ||
    get(entry, "secret") is True ||
    get(entry, "sensitive") is True {
    return "sensitive"
  }
  if key.has_prefix("$") {
    return "dynamic"
  }
  match get(entry, "value") {
    True | False => "literal"
    Number(n, ..) if n.is_finite() => "literal"
    String(s) => {
      if s.is_empty() {
        return "empty"
      }
      if !safe(s) {
        return "multiline-or-control"
      }
      if s.contains("{{") || s.contains("}}") {
        return "nested-placeholder"
      }
      let raw = s.to_lower()
      if (raw.has_prefix("http://") || raw.has_prefix("https://")) &&
        raw.split("/").to_array() is [_, _, host, ..] &&
        host.contains("@") {
        return "embedded-credentials"
      }
      "literal"
    }
    _ => "non-literal"
  }
}

///|
fn flag(
  entry : Obj,
  key : String,
  label : String,
  default_value : Bool,
) -> Bool raise {
  match entry.get(key) {
    None => default_value
    Some(True) => true
    Some(False) => false
    _ => fail("\{label} \{key} must be boolean")
  }
}

///|
fn bindings(
  env : Obj,
  name : String,
  selections : Array[String],
) -> Array[Binding] raise {
  guard line(get(env, "name"), "Environment name") == name else {
    fail("Environment name does not match --environment-name")
  }
  if env.contains("_postman_variable_scope") &&
    string(env, "_postman_variable_scope") != "environment" {
    fail("Expected a Postman environment export")
  }
  guard get(env, "values") is Array(items) && items.length() <= 2000 else {
    fail("Environment requires a values array with at most 2,000 entries")
  }
  let counts : Map[String, Int32] = Map([])
  let result : Array[Binding] = []
  for i, item in items {
    let label = "Environment entry \{i+1}"
    let entry = obj(item, label)
    let key = line(get(entry, "key"), label + " key")
    let enabled = flag(entry, "enabled", label, true)
    let disabled = flag(entry, "disabled", label, false)
    let active = enabled && !disabled
    let state = literal_state(entry, key)
    if active {
      counts[key] = counts.get(key).unwrap_or(0) + 1
    }
    result.push({
      key,
      enabled: active,
      sensitive: state == "sensitive",
      state: if active {
        state
      } else {
        "disabled"
      },
      value: get(entry, "value"),
      applicable: [],
      shadowed: [],
    })
  }
  for binding in result {
    if binding.enabled && counts[binding.key] > 1 {
      binding.state = "duplicate-enabled-name"
    }
  }
  let chosen : Map[String, Bool] = Map([])
  for key in selections {
    guard !chosen.contains(key) else {
      fail("A binding was selected more than once")
    }
    chosen[key] = true
    guard result.any(b => b.key == key && b.state == "literal") else {
      fail("Selection is unavailable or unsafe: \{Json(key).stringify()}")
    }
  }
  result
}

///|
fn scope(
  node : Obj,
  parent : Scope,
  label : String,
) -> (Scope, Array[Json]) raise {
  let current = parent.copy()
  let variables : Array[Json] = []
  for item in array(node, "variable", label) {
    let entry = obj(item, label + " variable")
    let key = line(get(entry, "key"), label + " variable key")
    if flag(entry, "disabled", label + " variable", false) {
      continue
    }
    let state = literal_state(entry, key)
    let value : Json = if state == "literal" { get(entry, "value") } else { "" }
    variables.push({ "key": Json(key), "value": value })
    current[key] = (label, state)
  }
  (current, variables)
}

///|
/// Keep explicit empty auth objects, which suppress inherited auth.
fn Context::markers(
  self : Context,
  node : Obj,
  target : Obj,
  label : String,
) -> Unit raise {
  if get(node, "auth") != Json::null() {
    let auth = obj(get(node, "auth"), label + " auth")
    let kind = string(auth, "type")
    if kind.is_empty() {
      target["auth"] = Json::empty_object()
    } else {
      target["auth"] = {
        "type": Json(line(get(auth, "type"), label + " auth type")),
      }
      if kind != "noauth" {
        self.notices[label +
        ": authentication helper values removed; supply credentials manually"] = true
      }
    }
  }
  if !array(node, "event", label).is_empty() {
    target["event"] = [{ "listen": "prerequest", "script": { "exec": [] } }]
    self.notices[label +
    ": script code removed; setup may need manual reconstruction"] = true
  }
}
