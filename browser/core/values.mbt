///|
using @js {type Value}

///|
using @dom {
  arg,
  prop,
  call,
  absent,
  text,
  each,
  obj,
  global,
  by_id,
  query,
  attr,
}

///|
fn undef() -> Value {
  global("undefined")
}

///|
fn nil() -> Value {
  let null_value : @js.Nullable[Value] = @js.Nullable::null()
  arg(null_value)
}

///|
fn js_array() -> Value {
  let empty : FixedArray[Value] = []
  arg(empty)
}

///|
fn is_array(v : Value) -> Bool {
  call(global("Array"), "isArray", [v]).cast()
}

///|
fn string(v : Value) -> String {
  global("String").apply([v])
}

///|
fn truth(v : Value) -> Bool {
  global("Boolean").apply([v])
}

///|
fn first_string(object : Value, keys : Value, fallback : Value) -> Value {
  let missing = if fallback.is_undefined() { arg("-") } else { fallback }
  if absent(object) || !object.is_object() || absent(keys) {
    return missing
  }
  let n : Int32 = keys.get_with_string("length")
  for i in 0..<n {
    let field = prop(object, keys.get_with_index(i))
    if !text(field).trim().is_empty() {
      return field
    }
    if field.is_bool() || field.is_number() {
      return arg(string(field))
    }
  }
  missing
}

///|
fn array_from(value : Value, keys : Value) -> Value {
  if is_array(value) {
    return value
  }
  if !absent(value) && value.is_object() && !absent(keys) {
    let n : Int32 = keys.get_with_string("length")
    for i in 0..<n {
      let v = prop(value, keys.get_with_index(i))
      if is_array(v) {
        return v
      }
    }
  }
  js_array()
}

///|
fn object_rows(value : Value) -> Value {
  let result = js_array()
  if !absent(value) && value.is_object() && !is_array(value) {
    each(call(global("Object"), "keys", [value]), fn(id) {
      let row = obj()
      row.set_with_string("id", id)
      let fields = prop(value, text(id))
      if !absent(fields) && fields.is_object() {
        each(call(global("Object"), "keys", [fields]), fn(k) {
          let key = text(k)
          if key != "__proto__" {
            row.set_with_string(key, prop(fields, key))
          }
        })
      }
      ignore(call(result, "push", [row]))
    })
  }
  result
}

///|
fn count(value : Value) -> Int32 {
  if is_array(value) {
    value.get_with_string("length")
  } else {
    call(global("Object"), "keys", [value]).get_with_string("length")
  }
}

///|
fn record_count(value : Value, keys : Value) -> Int32 {
  if absent(value) || !value.is_object() {
    return 0
  }
  if !is_array(value) && !absent(keys) {
    let n : Int32 = keys.get_with_string("length")
    for i in 0..<n {
      let data = prop(value, keys.get_with_index(i))
      if !absent(data) && data.is_object() {
        return count(data)
      }
    }
  }
  count(value)
}

///|
fn number(value : Value) -> Double {
  if value.is_number() || !text(value).trim().is_empty() {
    let n : Double = global("Number").apply([value])
    if n.is_finite() {
      return n
    }
  }
  0.0
}

///|
fn decimal(n : Double, dollars : Bool) -> String {
  let options = obj()
  if dollars {
    options.set_with_string("minimumFractionDigits", 2)
  }
  options.set_with_string("maximumFractionDigits", if dollars { 4 } else { 1 })
  text(call(arg(n), "toLocaleString", [undef(), options]))
}

///|
fn money(v : Value) -> String {
  "$" + decimal(number(v), true)
}

///|
fn compact(v : Value) -> String {
  decimal(number(v), false)
}

///|
fn percent(v : Value) -> String {
  decimal(number(v) * 100.0, false) + "%"
}

///|
fn state_class(value : Value) -> String {
  let name = string(value).trim().to_owned().to_lower()
  let matches = fn(token : String) {
    name == token ||
    name.has_prefix(token + ":") ||
    name.has_prefix(token + " ")
  }
  if ["unhealthy", "failed", "failure", "error", "invalid", "denied", "open"].any(
      matches,
    ) {
    "state bad"
  } else if [
      "healthy", "running", "ready", "configured", "authenticated", "enabled", "available",
      "ok", "true", "closed",
    ].any(matches) {
    "state good"
  } else {
    "state warn"
  }
}

///|
fn state_text(value : Value) -> String {
  if absent(value) || (value.is_string() && text(value) == "") {
    "Unknown"
  } else if value.is_bool() {
    if truth(value) {
      "Yes"
    } else {
      "No"
    }
  } else {
    string(value)
  }
}

///|
fn set_text(id : String, value : Value) -> Unit {
  let node = by_id(id)
  if !absent(node) {
    let s = if absent(value) { "" } else { string(value) }
    node.set_with_string("textContent", if s == "" { "-" } else { s })
  }
}

///|
fn escape_html(value : Value) -> String {
  string(value)
  .replace_all(old="&", new="&amp;")
  .replace_all(old="<", new="&lt;")
  .replace_all(old=">", new="&gt;")
  .replace_all(old="\"", new="&quot;")
  .replace_all(old="'", new="&#39;")
}

///|
fn ui_label(value : Value) -> Value {
  let win = global("window")
  if !absent(win) && value.is_string() {
    let locale = prop(win, "MoonSuiteI18n")
    if !absent(locale) && !absent(prop(locale, "label")) {
      let translated = call(locale, "label", [value])
      if truth(translated) {
        return translated
      }
    }
  }
  value
}

///|
fn content(value : Value) -> String {
  "<span data-i18n-scope=\"content\">\{escape_html(value)}</span>"
}

///|
fn action_icon(action : String, label : Value, attrs : Value) -> String {
  let title = escape_html(ui_label(label))
  let extra = text(attrs)
  "<button type=\"button\" class=\"icon-button button-secondary\" title=\"\{title}\" aria-label=\"\{title}\" \{extra}><img src=\"/assets/nav/\{action}.svg\" alt=\"\" aria-hidden=\"true\"></button>"
}

///|
fn endpoint(path : Value, params : Value) -> String {
  let origin = prop(prop(global("window"), "location"), "origin")
  let url : Value = global("URL").new([path, origin])
  let query = prop(url, "searchParams")
  if !absent(params) {
    each(call(global("Object"), "keys", [params]), fn(key) {
      let value = prop(params, text(key))
      if !absent(value) && (!value.is_string() || text(value) != "") {
        ignore(call(query, "set", [key, arg(string(value))]))
      }
    })
  }
  text(prop(url, "pathname")) + text(prop(url, "search"))
}
