///|
fn Harness::provider(self : Harness) -> Value {
  call(self.ctx, "configuredConnectionProvider", [self.row()])
}

///|
fn Harness::status(self : Harness) -> Value {
  call(self.ctx, "connectionState", [self.row(), self.provider()])
}

///|
fn Harness::facts(self : Harness) -> Value {
  call(self.ctx, "connectionFacts", [self.row()])
}

///|
fn wiring() -> Unit raise {
  let h = harness()
  h
  .row()
  .set_with_string("providers", parse("[{\"id\":\"old\",\"builtIn\":true}]"))
  let b = h.binding()
  b.set_with_string("bound", false)
  assert_true(h.provider().is_undefined())
  ignore(
    call(h.providers(), "push", [parse("{\"id\":\"new\",\"enabled\":true}")]),
  )
  assert_eq(get(h.status(), "label"), "Not connected")
  b.set_with_string("currentProviderId", "new")
  b.set_with_string("bound", true)
  assert_eq(get(h.status(), "label"), "Connected")
  assert_false(prop(h.status(), "tested").cast())
  b.set_with_string(
    "next",
    parse("{\"error\":\"moongate_provider_quota_exhausted\"}"),
  )
  let status = h.status()
  assert_true(prop(status, "wired").cast())
  assert_false(prop(status, "ready").cast())
  assert_eq(get(status, "label"), "Route blocked")
  b.set_with_string("takeoverEnabled", false)
  assert_eq(get(h.status(), "label"), "Needs repair")
}

///|
fn graph() -> Unit raise {
  let h = harness()
  let graph = node()
  graph.set_with_string("querySelectorAll", fn() { parse("[]") })
  h.elements.set_with_string("connection-graph-routes", graph)
  let b = h.binding()
  b.set_with_string("bound", false)
  at(h.providers(), 0).set_with_string("billingSource", "plan")
  let first = parse(
    "{\"id\":\"priority\",\"name\":\"Metered\",\"billing\":\"metered\"}",
  )
  ignore(call(h.providers(), "push", [first]))
  let next = parse("{\"queue\":true}")
  next.set_with_string("first", first)
  b.set_with_string("next", next)
  let data : FixedArray[Value] = [h.row()]
  let paint = fn() {
    ignore(call(h.ctx, "renderConnectionGraph", [arg(data)]))
    get(graph, "innerHTML")
  }
  for
    name in [
      "route-line solid", "Default provider", "First choice", "Last sent to",
    ] {
    assert_false(paint().contains(name))
  }
  b.set_with_string("bound", true)
  b.set_with_string("currentProviderId", "new")
  assert_true(paint().contains("Default provider"))
  assert_true(paint().contains("pay-per-use account goes before your plan"))
  assert_true(paint().contains("First choice"))
  assert_false(paint().contains("Last sent to"))
  let activity = parse(
    "{\"latest\":{\"providerId\":\"priority\",\"model\":\"actual\"}}",
  )
  h.row().set_with_string("activity", activity)
  assert_true(paint().contains("First choice · Last sent to"))
  assert_true(paint().contains("route-line solid observed"))
  next.set_with_string("queue", false)
  next.set_with_string("policy", true)
  assert_false(paint().contains("First choice"))
  prop(activity, "latest").set_with_string("providerId", "unknown")
  assert_false(paint().contains("Last sent to"))
  h.row().set_with_string("warning", true)
  assert_false(paint().contains("route-line solid"))
  assert_false(paint().contains("Default provider"))
}

///|
fn health_harness() -> (Harness, Value) {
  let h = harness()
  h.ctx.set_with_string("savedProviderTestResult", fn() {
    parse("{\"networkRequestPerformed\":true,\"success\":true}")
  })
  h.binding().set_with_string("currentProviderId", "new")
  let latest = parse(
    "{\"createdAt\":99990,\"providerId\":\"new\",\"selectedProvider\":\"new\",\"requestId\":\"r\",\"success\":true,\"statusCode\":200}",
  )
  let activity = obj()
  activity.set_with_string("latest", latest)
  h.row().set_with_string("activity", activity)
  (h, latest)
}

///|
fn Harness::health(self : Harness, key~ : String = "label") -> String {
  get(
    call(self.ctx, "appHealth", [self.row(), global("undefined"), arg(100000)]),
    key,
  )
}

///|
fn receipt() -> Unit raise {
  let (h, latest) = health_harness()
  assert_eq(h.health(), "Working")
  latest.set_with_string("createdAt", 13600)
  assert_eq(h.health(), "Setup verified")
  latest.set_with_string("createdAt", 99990)
  latest.set_with_string("selectedProvider", "old")
  assert_eq(h.health(), "Setup verified")
  latest.set_with_string("selectedProvider", "new")
  prop(h.row(), "app").set_with_string("providerAppType", "openclaw")
  assert_eq(h.health(), "Setup verified")
  latest.set_with_string("success", false)
  latest.set_with_string("outcome", "missing_terminal")
  assert_eq(h.health(), "Shared request failed")
  h.row().set_with_string("activity", global("undefined"))
  assert_eq(h.health(), "Setup verified")
  h.row().set_with_string("activity", parse("{\"failed\":true}"))
  assert_eq(h.health(), "Cannot verify")
}

///|
fn paused() -> Unit raise {
  let (h, latest) = health_harness()
  let p = at(h.providers(), 0)
  p.set_with_string("enabled", false)
  h
  .binding()
  .set_with_string(
    "next",
    parse(
      "{\"queue\":true,\"first\":{\"id\":\"other\",\"billing\":\"metered\"}}",
    ),
  )
  assert_eq(h.health(), "Default paused; backup active")
  h
  .binding()
  .set_with_string(
    "next",
    parse("{\"queue\":true,\"error\":\"moongate_provider_paused\"}"),
  )
  assert_eq(h.health(key="section"), "paused")
  latest.set_with_string("success", false)
  latest.set_with_string("statusCode", 503)
  latest.set_with_string("providerId", "unknown")
  latest.set_with_string("selectionError", "moongate_provider_paused")
  assert_true(prop(h.facts(), "sent").is_null())
  p.set_with_string("enabled", true)
  let next = parse("{\"first\":{\"id\":\"new\"}}")
  h.binding().set_with_string("next", next)
  assert_eq(h.health(), "Setup verified")
  next.set_with_string("error", "moongate_provider_quota_exhausted")
  assert_eq(h.health(), "Route blocked")
  prop(h.ctx, "readinessState").set_with_string("proxyRunning", false)
  assert_eq(h.health(), "Setup verified")
}

///|
fn triage() -> Unit raise {
  let (h, _) = health_harness()
  prop(h.row(), "app").set_with_string("label", "MoonDesk")
  h.binding().set_with_string("bindingTarget", "moon-workspace")
  let claw = clone(h.row())
  claw.set_with_string(
    "app",
    parse("{\"id\":\"moonclaw\",\"label\":\"MoonClaw\"}"),
  )
  ignore(call(h.rows, "splice", [arg(1), arg(0), claw]))
  prop(h.row(i=2), "binding").set_with_string("bindingState", "stale")
  let args : FixedArray[Value] = []
  let expanded : Value = global("Set").new(args)
  let names = fn(group : Value) { get(group, "names") }
  let body = text(
    call(h.ctx, "connectionSections", [h.rows, arg(names), expanded]),
  )
  let pattern : Value = global("RegExp").new([
    "Needs attention.*b.*Connected apps.*MoonDesk \\+ MoonClaw",
  ])
  assert_true(call(pattern, "test", [arg(body)]).cast())
}

///|
fn recovery() -> Unit raise {
  let h = harness()
  let actions = fn() { text(call(h.ctx, "bindingActions", [h.row()])) }
  let b = h.binding()
  b.set_with_string("managedBindingFound", true)
  b.set_with_string("currentProviderId", "new")
  at(h.providers(), 0).set_with_string("enabled", false)
  assert_true(prop(h.status(), "wired").cast())
  assert_false(prop(h.status(), "ready").cast())
  assert_eq(get(h.status(), "label"), "Provider paused")
  assert_true(
    text(call(h.ctx, "connectionRecovery", [h.facts(), arg("a")])).contains(
      "Resume provider",
    ),
  )
  assert_false(actions().contains("Resume provider"))
  b.set_with_string("bound", false)
  b.set_with_string("bindingState", "stale")
  assert_eq(get(h.status(), "label"), "Needs repair")
  assert_true(actions().contains("Repair Connection"))
  b.set_with_string("currentProviderId", "")
  b.set_with_string("selectionRequired", true)
  assert_eq(get(h.status(), "label"), "Choose a default provider")
  assert_false(actions().contains("Repair Connection"))
  assert_false(actions().contains("Resume provider"))
  h.row().set_with_string("providers", parse("[]"))
  assert_true(actions().contains("Add Provider First"))
  assert_true(actions().contains("Disconnect"))
}

///|
fn drafts() -> Unit raise {
  let h = harness()
  let other = h.row(i=1)
  let choice = fn(i : Int32) {
    text(call(h.ctx, "dispatchChoice", [at(h.rows, i)]))
  }
  h.binding().set_with_string("bindingTarget", "suite")
  let drafts = prop(h.ctx, "bindingDrafts")
  let draft = fn() { ignore(call(drafts, "set", [arg("suite"), arg("new")])) }
  draft()
  assert_eq(choice(0), "new")
  assert_eq(choice(1), "old")
  prop(other, "binding").set_with_string("bindingTarget", "suite")
  assert_eq(choice(1), "new")
  at(prop(other, "providers"), 0).set_with_string("enabled", false)
  assert_eq(choice(1), "old")
  assert_eq(choice(0), "old")
  draft()
  h.binding().set_with_string("currentProviderId", "new")
  assert_eq(choice(0), "new")
  assert_eq(json(prop(drafts, "size")), "0")
  draft()
  h.providers().set_with_string("length", 0)
  h.binding().set_with_string("bound", false)
  assert_eq(choice(0), "")
  assert_eq(json(prop(drafts, "size")), "0")
}
