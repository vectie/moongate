///|
fn chain(promise : Value, step : (Value) -> Value) -> Value {
  call(promise, "then", [arg(step)])
}

///|
fn reject_message(message : String) -> Value {
  let err : Value = global("Error").new([message])
  call(global("Promise"), "reject", [err])
}

///|
fn invalidate_comparison() -> Unit {
  let callback = global("invalidateCohortComparison")
  if !absent(callback) {
    ignore(
      call(@js.globalThis, "invalidateCohortComparison", [
        arg("Control authentication changed; capture again"),
      ]),
    )
  }
}

///|
fn acquire_control_token() -> Value {
  let initial = global("controlTokenPromise")
  if truth(initial) {
    return initial
  }
  let headers = obj()
  headers.set_with_string("Accept", "application/json")
  let options = obj()
  options.set_with_string("headers", headers)
  let response = call(@js.globalThis, "fetch", [
    arg("/control/bootstrap"),
    options,
  ])
  let data = chain(response, fn(res) {
    if truth(prop(res, "ok")) {
      call(res, "json", [])
    } else {
      reject_message(
        "control bootstrap returned " + string(prop(res, "status")),
      )
    }
  })
  let token = chain(data, fn(payload) {
    if !absent(payload) && !text(prop(payload, "token")).trim().is_empty() {
      prop(payload, "token")
    } else {
      reject_message("control bootstrap did not return a control token")
    }
  })
  let session = call(token, "catch", [
    arg(fn(err : Value) {
      @js.globalThis.set_with_string("controlTokenPromise", nil())
      invalidate_comparison()
      call(global("Promise"), "reject", [err])
    }),
  ])
  @js.globalThis.set_with_string("controlTokenPromise", session)
  session
}

///|
fn gateway_auth_error(status : Value, payload : Value) -> Bool {
  if !status.is_number() || number(status) != 401.0 || absent(payload) {
    return false
  }
  let err = prop(payload, "error")
  !absent(err) && text(prop(err, "code")) == "moongate_control_auth_required"
}

///|
/// A replacement gateway can invalidate an open tab's token. Only replay
/// reads, once, and leave upstream provider failures untouched.
fn retry_read(verb : String, retry : Value) -> Bool {
  verb == "GET" && (retry.is_undefined() || truth(retry))
}

///|
fn control_json(
  path : String,
  verb : String,
  body : Value,
  retry : Value,
  round : Value,
) -> Value {
  let session = acquire_control_token()
  let request = chain(session, fn(token) {
    let headers = obj()
    headers.set_with_string("Accept", "application/json")
    headers.set_with_string("X-MoonGate-Control-Token", token)
    if truth(round) {
      headers.set_with_string("X-MoonGate-Round", round)
    }
    if verb != "GET" {
      headers.set_with_string("Content-Type", "application/json")
    }
    let options = obj()
    options.set_with_string("method", verb)
    options.set_with_string("headers", headers)
    options.set_with_string(
      "body",
      if absent(body) {
        undef()
      } else {
        call(global("JSON"), "stringify", [body])
      },
    )
    call(@js.globalThis, "fetch", [arg(path), options])
  })
  chain(request, fn(response) {
    let ok = truth(prop(response, "ok"))
    if ok && verb == "GET" {
      return call(response, "json", [])
    }
    chain(call(response, "text", []), fn(raw) {
      if ok {
        return if truth(raw) {
          call(global("JSON"), "parse", [raw])
        } else {
          nil()
        }
      }
      let payload = Value::from_json_string(text(raw)) catch { _ => nil() }
      let status = prop(response, "status")
      if gateway_auth_error(status, payload) {
        if call(global("Object"), "is", [session, global("controlTokenPromise")]).cast() {
          @js.globalThis.set_with_string("controlTokenPromise", nil())
          invalidate_shared_reads()
          ignore(call(global("providerTestResults"), "clear", []))
          invalidate_comparison()
        }
        if retry_read(verb, retry) {
          return control_json(path, verb, body, arg(false), round)
        }
      }
      let detail = if truth(payload) {
        let keys : FixedArray[String] = ["message", "error", "detail", "reason"]
        text(first_string(payload, arg(keys), arg("")))
      } else {
        text(call(call(raw, "trim", []), "slice", [arg(0), arg(240)]))
      }
      reject_message(
        if detail == "" {
          path + " returned " + string(status)
        } else {
          detail
        },
      )
    })
  })
}

///|
fn get_json(path : String) -> Value {
  control_json(path, "GET", undef(), arg(true), nil())
}

///|
fn post_json(path : String, body : Value) -> Value {
  control_json(path, "POST", body, arg(false), nil())
}

///|
fn delete_json(path : String, body : Value) -> Value {
  control_json(path, "DELETE", body, arg(false), nil())
}

///|
fn safe_get_json(path : String) -> Value {
  let result = obj()
  let response = chain(call(@js.globalThis, "getJson", [arg(path)]), fn(data) {
    result.set_with_string("ok", true)
    result.set_with_string("data", data)
    result
  })
  call(response, "catch", [
    arg(fn(err : Value) {
      result.set_with_string("ok", false)
      let msg = if !absent(err) && truth(prop(err, "message")) {
        prop(err, "message")
      } else {
        arg(string(err))
      }
      result.set_with_string("error", msg)
      result
    }),
  ])
}

///|
/// All panels on a refresh share one promise until a mutation or token change.
fn shared_get_json(path : String) -> Value {
  let cache = global("sharedReads")
  if !truth(call(cache, "has", [arg(path)])) {
    let result = call(@js.globalThis, "safeGetJson", [arg(path)])
    ignore(call(cache, "set", [arg(path), result]))
  }
  call(cache, "get", [arg(path)])
}

///|
fn invalidate_shared_reads() -> Unit {
  ignore(call(global("sharedReads"), "clear", []))
}
