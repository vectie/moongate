///|
using @js {type Value}

///|
using @dom {arg, prop, call, global, text, obj}

///|
fn parse(source : String) -> Value {
  Value::from_json_string(source) catch {
    _ => obj()
  }
}

///|
fn resolved(data : Value) -> Value {
  call(global("Promise"), "resolve", [data])
}

///|
fn probe(path : String) -> Value {
  let routes = global("endpoints")
  let url : Value = global("URL").new([path, "https://fixture.invalid"])
  let matches = fn(key : String) {
    text(prop(url, "pathname")) == text(prop(routes, key))
  }
  let source = if matches("health") {
    (
      #|{"status":"healthy"}
    )
  } else if matches("proxy") {
    (
      #|{"running":true}
    )
  } else if matches("settings") {
    (
      #|{"usageDashboardRefreshIntervalMs":0}
    )
  } else if matches("providerCreate") {
    (
      #|{"fixture":{"name":"Demo account","enabled":true,"origin":"user","credentialState":"stored","modelMapping":{"defaultModel":"local"}}}
    )
  } else if matches("appBinding") {
    (
      #|{"installed":true,"bound":true,"bindingState":"bound","bindingMode":"single","currentProviderId":"fixture"}
    )
  } else if matches("usageLogs") {
    (
      #|{"data":[],"total":0,"page":0,"pageSize":12}
    )
  } else {
    "{}"
  }
  let result = obj()
  result.set_with_string("ok", true)
  let data = parse(source)
  if matches("providerCreate") {
    prop(data, "fixture").set_with_string(
      "appType",
      call(prop(url, "searchParams"), "get", [arg("appType")]),
    )
  }
  result.set_with_string("data", data)
  resolved(result)
}

///|
/// A file origin cannot resolve relative API URLs. Keep each synthetic read
/// keyed by the endpoint from the real shell and block any unexpected I/O.
fn main {
  let root = @js.globalThis
  root.set_with_string("unexpectedIO", false)
  let denied = fn() {
    root.set_with_string("unexpectedIO", true)
    let err : Value = global("Error").new(["Unexpected fixture request"])
    call(global("Promise"), "reject", [err])
  }
  for key in ["fetch", "postJson", "deleteJson", "controlJson"] {
    root.set_with_string(key, denied)
  }
  root.set_with_string("endpoint", fn(path : String, params : Value) {
    if @dom.absent(params) || @dom.absent(prop(params, "appType")) {
      path
    } else {
      path + "?appType=" + text(prop(params, "appType"))
    }
  })
  root.set_with_string("safeGetJson", probe)
  root.set_with_string("sharedGetJson", probe)
  root.set_with_string("getJson", fn() { resolved(obj()) })
}
