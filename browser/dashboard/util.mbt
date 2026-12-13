///|
using @js {type Value}

///|
using @dom {arg, prop, call, absent, text, obj, global}

///|
pub fn nil() -> Value {
  let null_value : @js.Nullable[Value] = @js.Nullable::null()
  arg(null_value)
}

///|
pub fn get(data : Value, key : String) -> Value {
  if absent(data) {
    global("undefined")
  } else {
    prop(data, key)
  }
}

///|
pub fn same(left : Value, right : Value) -> Bool {
  call(global("Object"), "is", [left, right]).cast()
}

///|
pub fn truth(value : Value) -> Bool {
  global("Boolean").apply([value])
}

///|
pub fn yes(data : Value, key : String) -> Bool {
  let value = get(data, key)
  value.is_bool() && truth(value)
}

///|
pub fn no(data : Value, key : String) -> Bool {
  let value = get(data, key)
  value.is_bool() && !truth(value)
}

///|
pub fn fallback(value : Value, other : Value) -> Value {
  if truth(value) {
    value
  } else {
    other
  }
}

///|
pub fn invoke(name : String, args : FixedArray[Value]) -> Value {
  call(@js.globalThis, name, args)
}

///|
pub fn field(data : Value, key : String) -> String {
  text(get(data, key))
}

///|
pub fn has(data : Value, key : String) -> Bool {
  truth(get(data, key))
}

///|
pub fn array() -> Value {
  let a : FixedArray[Value] = []
  arg(a)
}

///|
pub fn size(data : Value) -> Int32 {
  if absent(data) {
    0
  } else {
    data.get_with_string("length")
  }
}

///|
pub fn at(data : Value, i : Int32) -> Value {
  data.get_with_index(i)
}

///|
pub fn find(data : Value, f : (Value) -> Bool) -> Value {
  call(data, "find", [arg(f)])
}

///|
pub fn some(data : Value, f : (Value) -> Bool) -> Bool {
  call(data, "some", [arg(f)]).cast()
}

///|
pub fn filter(data : Value, f : (Value) -> Bool) -> Value {
  call(data, "filter", [arg(f)])
}

///|
pub fn record(fields : Array[(String, Value)]) -> Value {
  let out = obj()
  for pair in fields {
    out.set_with_string(pair.0, pair.1)
  }
  out
}

///|
pub fn node(id : String) -> Value {
  invoke("$", [arg(id)])
}

///|
pub fn label(key : String) -> String {
  text(invoke("uiLabel", [arg(key)]))
}

///|
pub fn esc(key : String) -> String {
  text(invoke("escapeHtml", [arg(key)]))
}

///|
pub fn html(key : String) -> String {
  esc(label(key))
}

///|
pub fn content(value : Value) -> String {
  text(invoke("content", [value]))
}

///|
pub fn attr(ok : Bool, name : String) -> String {
  if ok {
    " " + name
  } else {
    ""
  }
}

///|
pub fn chain(promise : Value, f : (Value) -> Value) -> Value {
  call(promise, "then", [arg(f)])
}

///|
pub fn resolve(v : Value) -> Value {
  call(global("Promise"), "resolve", [v])
}

///|
pub fn reject(message : String) -> Value {
  let e : Value = global("Error").new([message])
  call(global("Promise"), "reject", [e])
}

///|
pub fn finally_do(promise : Value, cleanup : () -> Value) -> Value {
  call(promise, "finally", [arg(cleanup)])
}

///|
pub fn watch(promise : Value) -> Value {
  call(promise, "catch", [global("showError")])
}

///|
pub fn endpoint(key : String) -> Value {
  prop(global("endpoints"), key)
}

///|
pub fn url(key : String, payload : Value) -> Value {
  invoke("endpoint", [endpoint(key), payload])
}

///|
pub fn set(name : String, value : Value) -> Unit {
  @js.globalThis.set_with_string(name, value)
}
