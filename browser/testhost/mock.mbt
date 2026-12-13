///|
pub fn deferred() -> Value {
  let pending = obj()
  let setup = fn(yes : Value, no : Value) {
    pending.set_with_string("resolve", yes)
    pending.set_with_string("reject", no)
  }
  let promise : Value = global("Promise").new([arg(setup)])
  pending.set_with_string("promise", promise)
  pending
}

///|
pub fn error(message : String) -> Value {
  global("Error").new([message])
}

///|
pub fn reject(message : String) -> Value {
  call(global("Promise"), "reject", [error(message)])
}

///|
pub async fn rejects(promise : Value, reason : String) -> Unit {
  let pattern : Value = global("RegExp").new([reason])
  ignore(
    wait(call(@js.require("node:assert/strict"), "rejects", [promise, pattern])),
  )
}

///|
pub fn at(items : Value, index : Int32) -> Value {
  items.get_with_index(index)
}

///|
pub fn field(data : Value, key : String) -> String {
  text(prop(data, key))
}

///|
pub fn size(items : Value) -> Int32 {
  items.get_with_string("length")
}

///|
pub fn element() -> Value {
  let el = node()
  let descriptor = obj()
  let mut markup = ""
  descriptor.set_with_string("get", fn() { markup })
  descriptor.set_with_string("set", fn(value : String) {
    markup = value
    ignore(call(el, "replaceChildren", []))
  })
  ignore(
    call(global("Object"), "defineProperty", [el, arg("innerHTML"), descriptor]),
  )
  el.set_with_string("dataset", obj())
  el.set_with_string("checked", false)
  el.set_with_string("options", parse("[]"))
  el.set_with_string("closest", fn() { global("undefined") })
  el.set_with_string("setAttribute", fn(key : String, value : String) {
    el.set_with_string(key, value)
  })
  let values : Set[String] = Set([])
  let classes = obj()
  classes.set_with_string("add", fn(key : String) { values.insert(key) })
  classes.set_with_string("remove", fn(a : Value, b : Value, c : Value) {
    for key in [a, b, c] {
      if !absent(key) {
        values.remove(text(key))
      }
    }
  })
  classes.set_with_string("toggle", fn(key : String, on : Bool) {
    if on {
      values.insert(key)
    } else {
      values.remove(key)
    }
  })
  classes.set_with_string("contains", fn(key : String) { values.contains(key) })
  el.set_with_string("classList", classes)
  el
}

///|
pub fn context(document : Value, base : String) -> Value {
  let target = call(@js.require("node:vm"), "createContext", [obj()])
  let location = obj()
  location.set_with_string("origin", base)
  let window = obj()
  window.set_with_string("location", location)
  target.set_with_string("window", window)
  target.set_with_string("document", document)
  target.set_with_string("URL", global("URL"))
  target.set_with_string("Blob", global("Blob"))
  target
}
