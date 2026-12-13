///|
using @js {type Value}

///|
using @dom {arg, prop, call, absent, text, obj, global}

///|
pub fn env(key : String) -> String {
  text(prop(prop(global("process"), "env"), key))
}

///|
pub fn read(path : String) -> String {
  text(call(@js.require("node:fs"), "readFileSync", [arg(path), arg("utf8")]))
}

///|
pub fn write(path : String, data : String) -> Unit {
  ignore(call(@js.require("node:fs"), "writeFileSync", [arg(path), arg(data)]))
}

///|
pub fn asset(name : String) -> String {
  guard !name.contains("/") && !name.contains("..") && name.has_suffix(".js") else {
    abort("Invalid script name")
  }
  read(root() + "/public/assets/" + name)
}

///|
pub fn root() -> String {
  let root = env("MOONGATE_TEST_ROOT")
  let path = @js.require("node:path")
  let base = if root != "" {
    root
  } else {
    let script : Value = prop(global("process"), "argv").get_with_index(1)
    text(call(path, "resolve", [call(path, "dirname", [script]), arg("..")]))
  }
  base
}

///|
pub fn json(value : Value, pretty~ : Bool = false) -> String {
  if pretty {
    text(
      call(global("JSON"), "stringify", [value, global("undefined"), arg(2)]),
    )
  } else {
    text(call(global("JSON"), "stringify", [value]))
  }
}

///|
pub fn parse(source : String) -> Value {
  call(global("JSON"), "parse", [arg(source)])
}

///|
pub fn resolved(value : Value) -> Value {
  call(global("Promise"), "resolve", [value])
}

///|
pub async fn wait(value : Value) -> Value {
  let promise : @js.Promise[Value] = value.cast()
  promise.wait()
}

///|
pub fn scenario(
  name : String,
  run : async () -> Unit,
  skip~ : Bool = false,
) -> Unit {
  let options = obj()
  options.set_with_string("skip", skip)
  let test_case = fn() { @js.Promise::from_async(run) }
  ignore(
    call(@js.require("node:test"), "test", [arg(name), options, arg(test_case)]),
  )
}

///|
pub fn fixture_request(base : String, path : String, options : Value) -> Value {
  guard base.strip_prefix("http://127.0.0.1:") is Some(port) &&
    !port.is_empty() &&
    port.iter().all(ch => ch >= '0' && ch <= '9') &&
    path.has_prefix("/") &&
    !path.has_prefix("//") else {
    abort("Expected a local test fixture")
  }
  let init = if absent(options) { obj() } else { options }
  let headers = if absent(prop(init, "headers")) {
    obj()
  } else {
    prop(init, "headers")
  }
  headers.set_with_string("Origin", base)
  init.set_with_string("headers", headers)
  init.set_with_string("redirect", "error")
  call(@js.globalThis, "fetch", [arg(base + path), init])
}

///|
/// Execute only checked-in, compiler-generated assets in an isolated
/// fixture. Tests drive exported callbacks directly through the context.
pub fn script(context : Value, name : String, served? : Value) -> Unit {
  let compiled = asset(name)
  guard compiled.has_prefix("// Generated from MoonBit in browser/") else {
    abort("Expected generated MoonBit asset")
  }
  let code = match served {
    Some(files) => {
      guard text(prop(files, name)) == compiled else {
        abort("Served script differs from the build")
      }
      compiled
    }
    None => compiled
  }
  ignore(call(@js.require("node:vm"), "runInContext", [arg(code), context]))
}

///|
pub fn node() -> Value {
  let item = obj()
  let events = obj()
  item.set_with_string("events", events)
  item.set_with_string("value", "")
  item.set_with_string("textContent", "")
  item.set_with_string("disabled", false)
  item.set_with_string("innerHTML", "")
  let children : FixedArray[Value] = []
  item.set_with_string("children", children)
  item.set_with_string("replaceChildren", fn() {
    let empty : FixedArray[Value] = []
    item.set_with_string("children", empty)
  })
  item.set_with_string("appendChild", fn(child : Value) {
    ignore(call(prop(item, "children"), "push", [child]))
  })
  item.set_with_string("addEventListener", fn(name : String, listener : Value) {
    events.set_with_string(name, listener)
  })
  item.set_with_string("remove", fn() { () })
  item
}
