///|
using @js {type Value}

///|
using @dom {arg, prop, call, absent, text, own, obj, global, each, listen}

///|
priv suberror SpecError {
  Invalid(String)
}

///|
fn nil() -> Value {
  let null_value : @js.Nullable[Value] = @js.Nullable::null()
  arg(null_value)
}

///|
fn get(data : Value, key : String) -> Value {
  if absent(data) {
    global("undefined")
  } else {
    prop(data, key)
  }
}

///|
fn truth(v : Value) -> Bool {
  global("Boolean").apply([v])
}

///|
fn is_array(v : Value) -> Bool {
  call(global("Array"), "isArray", [v]).cast()
}

///|
fn record(v : Value) -> Bool {
  !absent(v) && v.is_object() && !is_array(v)
}

///|
fn length(v : Value) -> Int32 {
  v.get_with_string("length")
}

///|
fn[T] array(items : Array[T]) -> Value {
  arg(FixedArray::makei(items.length(), i => items[i]))
}

///|
fn strings(v : Value) -> Array[String] {
  let result = []
  if is_array(v) {
    each(v, fn(item) { result.push(text(item)) })
  }
  result
}

///|
fn keys(v : Value) -> Array[String] {
  if record(v) {
    strings(call(global("Object"), "keys", [v]))
  } else {
    []
  }
}

///|
fn stringify(data : Value, pretty~ : Bool = false) -> String {
  if pretty {
    text(call(global("JSON"), "stringify", [data, nil(), arg(2)]))
  } else {
    text(call(global("JSON"), "stringify", [data]))
  }
}

///|
fn parse(s : String) -> Value raise SpecError {
  Value::from_json_string(s) catch {
    _ => raise Invalid("Expected valid JSON.")
  }
}

///|
fn quoted(s : String) -> String {
  stringify(arg(s))
}

///|
fn operation(verb : String, path : String) -> Value {
  let result = obj()
  result.set_with_string("method", verb)
  result.set_with_string("path", path)
  result
}

///|
let verbs : Array[String] = [
  "get", "post", "put", "patch", "delete", "head", "options", "trace",
]

///|
/// Walk only own properties on local objects, with bounded reference chains.
fn resolve_local(
  root : Value,
  input : Value,
  ancestors : Array[String],
  strict : Bool,
) -> (Value, Array[String]) raise SpecError {
  let mut value = input
  let refs = ancestors.copy()
  while record(value) && own(value, "$ref") {
    if strict && keys(value).length() != 1 {
      raise Invalid("Reference siblings are unsupported for comparison.")
    }
    let pointer = text(prop(value, "$ref"))
    guard pointer.has_prefix("#/") else {
      raise Invalid("Only local #/ JSON Pointer references are supported.")
    }
    if refs.contains(pointer) {
      raise Invalid("Recursive reference: " + pointer)
    }
    if refs.length() >= 16 {
      raise Invalid("Reference depth exceeds 16.")
    }
    refs.push(pointer)
    value = root
    for part in pointer[2:].split("/") {
      let token = part.to_owned()
      for i in 0..<token.length() {
        if token[i] == '~' &&
          (
            i + 1 == token.length() ||
            (token[i + 1] != '0' && token[i + 1] != '1')
          ) {
          raise Invalid("Invalid pointer escape: " + pointer)
        }
      }
      let key = token
        .replace_all(old="~1", new="/")
        .replace_all(old="~0", new="~")
      guard record(value) && own(value, key) else {
        raise Invalid("Unresolved local reference: " + pointer)
      }
      value = prop(value, key)
    }
    guard record(value) else {
      raise Invalid("Reference is not an object: " + pointer)
    }
  }
  (value, refs)
}

///|
fn resolved(value : Value, refs : Array[String]) -> Value {
  let result = obj()
  result.set_with_string("value", value)
  result.set_with_string("refs", array(refs))
  result
}

///|
fn load(raw : Value) -> Value raise SpecError {
  let args : FixedArray[Value] = []
  let encoder : Value = global("TextEncoder").new(args)
  guard raw.is_string() &&
    length(raw) <= 4194304 &&
    length(call(encoder, "encode", [raw])) <= 4194304 else {
    raise Invalid("Use JSON up to 4 MiB.")
  }
  let root = parse(text(raw))
  let paths = get(root, "paths")
  let version = text(get(root, "openapi"))
  guard record(root) &&
    (version.has_prefix("3.0.") || version.has_prefix("3.1.")) &&
    record(paths) else {
    raise Invalid("Expected OpenAPI 3.0.x or 3.1.x JSON with paths.")
  }
  let operations = []
  let warnings = []
  for path in keys(paths) {
    if !path.has_prefix("/") {
      continue
    }
    let (item, _) = resolve_local(root, prop(paths, path), [], false) catch {
      Invalid(message) => {
        warnings.push(path + ": " + message)
        continue
      }
    }
    if !record(item) {
      warnings.push(path + ": path item is not an object")
      continue
    }
    for verb in verbs {
      if !own(item, verb) {
        continue
      }
      let value = prop(item, verb)
      if !record(value) {
        warnings.push(verb + " " + path + ": operation is not an object")
        continue
      }
      let entry = operation(verb, path)
      entry.set_with_string("operation", value)
      operations.push(entry)
      if operations.length() > 2000 {
        raise Invalid("At most 2,000 operations are supported.")
      }
    }
  }
  let result = obj()
  result.set_with_string("root", root)
  result.set_with_string("operations", array(operations))
  result.set_with_string("warnings", array(warnings))
  result
}

///|
fn valid_status(key : String) -> Bool {
  if key == "default" {
    return true
  }
  if key.length() != 3 || key[0] < '1' || key[0] > '5' {
    return false
  }
  key.has_suffix("XX") ||
  (key[1] >= '0' && key[1] <= '9' && key[2] >= '0' && key[2] <= '9')
}

///|
fn responses(model : Value, index : Int32) -> Value raise SpecError {
  let operations = get(model, "operations")
  guard is_array(operations) && index >= 0 && index < length(operations) else {
    raise Invalid("Choose an operation.")
  }
  let op : Value = operations.get_with_index(index)
  get(prop(op, "operation"), "responses")
}

///|
fn choices(model : Value, index : Int32) -> Array[String] raise SpecError {
  keys(responses(model, index)).filter(valid_status)
}

///|
fn detail(
  model : Value,
  index : Int32,
  status : String,
  strict : Bool,
) -> Value raise SpecError {
  guard choices(model, index).contains(status) else {
    raise Invalid("Choose a declared response status.")
  }
  let raw = prop(responses(model, index), status)
  let (response, refs) = resolve_local(prop(model, "root"), raw, [], strict)
  guard record(response) else { raise Invalid("Response is not an object.") }
  let data = resolved(response, refs)
  data.set_with_string("media", array(keys(prop(response, "content"))))
  data
}
