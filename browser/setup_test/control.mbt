///|
fn response(body : Value, status~ : Int32 = 200) -> Value {
  let result = obj()
  result.set_with_string("ok", status >= 200 && status < 300)
  result.set_with_string("status", status)
  result.set_with_string("json", fn() { resolved(body) })
  result.set_with_string("text", fn() { resolved(arg(json(body))) })
  result
}

///|
fn Harness::read(self : Harness, path~ : String = "/dummy/protected") -> Value {
  call(self.ctx, "getJson", [arg(path)])
}

///|
fn Harness::send(self : Harness, verb : String, path : String) -> Value {
  call(self.ctx, verb, [arg(path), parse("{\"value\":1}")])
}

///|
async fn settled(first : Value, second : Value, status : String) -> Unit {
  let jobs : FixedArray[Value] = [first, second]
  let results = wait(call(global("Promise"), "allSettled", [arg(jobs)]))
  for i in 0..<2 {
    assert_eq(field(at(results, i), "status"), status)
  }
}

///|
fn token(value : String) -> Value {
  let body = obj()
  body.set_with_string("token", value)
  response(body)
}

///|
async fn outage() -> Unit {
  let h = harness()
  let first = deferred()
  let second = deferred()
  let mut count = 0
  let requests = []
  h.ctx.set_with_string("fetch", fn(path : String, options : Value) {
    requests.push((path, options))
    if path == "/control/bootstrap" {
      count += 1
      prop(if count == 1 { first } else { second }, "promise")
    } else {
      resolved(response(obj()))
    }
  })
  let a = h.read(path="/dummy/one")
  let b = h.read(path="/dummy/two")
  fail_reply(first, "dummy unavailable")
  settled(a, b, "rejected")
  assert_eq(count, 1)
  assert_eq(requests.length(), 1)
  let one = h.read(path="/dummy/one")
  let two = h.send("postJson", "/dummy/two")
  assert_eq(count, 2)
  deliver(second, token("dummy-control-token"))
  settled(one, two, "fulfilled")
  ignore(wait(h.send("deleteJson", "/dummy/three")))
  assert_eq(count, 2)
  for (path, options) in requests {
    let headers = prop(options, "headers")
    assert_eq(field(headers, "Accept"), "application/json")
    assert_true(absent(prop(options, "credentials")))
    if path != "/control/bootstrap" {
      assert_eq(
        field(headers, "X-MoonGate-Control-Token"),
        "dummy-control-token",
      )
    }
    if path == "/dummy/two" {
      assert_eq(field(headers, "Content-Type"), "application/json")
    }
  }
}

///|
async fn replacement() -> Unit {
  let h = harness()
  let mut tokens = 0
  let mut writes = 0
  let mut upstream = 0
  let denied = fn() {
    resolved(
      response(
        parse("{\"error\":{\"code\":\"moongate_control_auth_required\"}}"),
        status=401,
      ),
    )
  }
  h.ctx.set_with_string("fetch", fn(url : String, options : Value) {
    if url == "/control/bootstrap" {
      tokens += 1
      return resolved(token("fixture-\{tokens}"))
    }
    if field(options, "method") != "GET" {
      writes += 1
      return denied()
    }
    if url == "/upstream" {
      upstream += 1
      return resolved(response(parse("{\"error\":\"upstream\"}"), status=401))
    }
    if url == "/denied" ||
      field(prop(options, "headers"), "X-MoonGate-Control-Token") == "fixture-1" {
      return denied()
    }
    resolved(response(obj()))
  })
  settled(h.read(path="/one"), h.read(path="/two"), "fulfilled")
  assert_eq(tokens, 2)
  rejects(h.read(path="/upstream"), "upstream")
  assert_eq(upstream, 1)
  assert_eq(tokens, 2)
  rejects(h.send("postJson", "/save"), "401")
  rejects(h.send("deleteJson", "/delete"), "401")
  assert_eq(writes, 2)
  rejects(h.read(path="/denied"), "401")
  assert_eq(tokens, 5)
}

///|
async fn denial() -> Unit {
  let h = harness()
  h.ctx.set_with_string("fetch", fn(path : String) {
    h.calls.push(path)
    resolved(response(parse("{\"error\":\"denied\"}"), status=403))
  })
  for i in 1..<3 {
    rejects(h.read(), "control bootstrap returned 403")
    assert_eq(h.calls.length(), i)
  }
  assert_eq(h.calls, ["/control/bootstrap", "/control/bootstrap"])
}

///|
async fn invalid_json() -> Unit {
  let h = harness()
  let mut count = 0
  h.ctx.set_with_string("fetch", fn(path : String) {
    if path != "/control/bootstrap" {
      return resolved(
        response(parse("{\"error\":\"Origin is not allowed\"}"), status=403),
      )
    }
    count += 1
    if count == 1 {
      let body = response(obj())
      body.set_with_string("json", fn() { reject("invalid JSON") })
      resolved(body)
    } else {
      resolved(token("dummy-control-token"))
    }
  })
  rejects(h.read(), "invalid JSON")
  for _ in 0..<2 {
    rejects(h.read(), "Origin is not allowed")
  }
  assert_eq(count, 2)
}

///|
async fn invalid_token() -> Unit {
  for
    body in [
      "{}", "{\"token\":42}", "{\"token\":\"\"}", "{\"token\":\"  \"}", "null",
    ] {
    let h = harness()
    h.ctx.set_with_string("fetch", fn(path : String) {
      h.calls.push(path)
      if path != "/control/bootstrap" {
        return resolved(response(obj()))
      }
      resolved(
        if h.calls.length() == 1 {
          response(parse(body))
        } else {
          token("dummy-control-token")
        },
      )
    })
    rejects(h.read(), "did not return a control token")
    assert_eq(h.calls, ["/control/bootstrap"])
    ignore(wait(h.read()))
    assert_eq(h.calls, [
      "/control/bootstrap", "/control/bootstrap", "/dummy/protected",
    ])
  }
}
