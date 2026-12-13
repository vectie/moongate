///|
fn route_harness() -> Harness {
  let h = harness()
  for
    file in ["moongate-usage.js", "moongate-setup.js", "moongate-resilience.js"] {
    script(h.ctx, file)
  }
  h
}

///|
fn Harness::preview(
  self : Harness,
  next : Value,
  compact~ : Bool = false,
  saved~ : Bool = false,
) -> String {
  text(
    call(self.ctx, "routePreview", [
      next,
      arg("openclaw"),
      arg(compact),
      arg(saved),
    ]),
  )
}

///|
fn direct() -> Unit raise {
  let h = route_harness()
  let next = parse(
    (
      #|{"queue":true,"error":"moongate_fallback_restricted","direct":{"name":"<Plan>","id":"solar","billing":"plan"}}
    ),
  )
  let action = fn() { h.preview(next, saved=true) }
  for
    part in [
      "Billing or access change not allowed", "data-direct-scope=\"openclaw\"", "&lt;Plan&gt;",
      "MoonDesk and MoonClaw",
    ] {
    assert_true(action().contains(part))
  }
  assert_false(h.preview(next).contains("data-direct-scope"))
  assert_false(
    h.preview(next, compact=true, saved=true).contains("data-direct-scope"),
  )
  next.set_with_string("policy", true)
  assert_false(action().contains("data-direct-scope"))
  next.set_with_string("policy", false)
  next.set_with_string("direct", parse("null"))
  assert_false(action().contains("data-direct-scope"))
}

///|
fn order() -> Unit raise {
  let h = route_harness()
  let next = parse(
    (
      #|{"queue":true,"first":{"name":"Lunar","billing":"metered"},"backups":[{"name":"<Solar>","billing":"plan"}]}
    ),
  )
  let html = h.preview(next)
  for
    key in [
      "Queue order", "Lunar", "Pay per use", "&lt;Solar&gt;", "Subscription or plan",
      "Edit order",
    ] {
    assert_true(html.contains(key))
  }
  assert_false(html.contains("Failed"))
  assert_false(html.contains("Switched provider"))
  assert_false(h.preview(next, compact=true).contains("Edit order"))
}

///|
async fn inventory() -> Unit {
  let h = harness()
  script(h.ctx, "moongate-frameworks.js")
  h.ctx.set_with_string("sharedGetJson", fn(path : String) {
    h.calls.push(path)
    resolved(
      parse(
        (
          #|{"ok":true,"data":{"saved":{"id":"saved","name":"Saved","appType":"claude"}}}
        ),
      ),
    )
  })
  h.perform("loadFrameworks")
  assert_eq(h.calls.length(), 1)
  assert_true(h.calls[0].contains("providers"))
  assert_false(h.calls[0].contains("current"))
  assert_eq(
    field(call(h.ctx, "providerById", [arg("claude"), arg("saved")]), "name"),
    "Saved",
  )
}

///|
async fn resume_account() -> Unit {
  let h = harness()
  script(h.ctx, "moongate-frameworks.js")
  let data = parse(
    (
      #|{"ok":true,"data":{"a":{"id":"a","name":"Solar","appType":"claude","enabled":false}}}
    ),
  )
  h.ctx.set_with_string("sharedGetJson", fn() { resolved(parse(json(data))) })
  h.perform("loadFrameworks")
  h.edit("a")
  let enabled = h.provider("enabled")
  assert_false(prop(enabled, "checked").cast())
  h.change("name", "My draft")
  prop(prop(data, "data"), "a").set_with_string("enabled", true)
  h.perform("loadFrameworks")
  assert_true(prop(enabled, "checked").cast())
  assert_eq(h.input("name"), "My draft")
  assert_true(prop(h.provider("connect-app"), "disabled").cast())
  enabled.set_with_string("checked", false)
  h.perform("loadFrameworks")
  assert_false(prop(enabled, "checked").cast())
}

///|
async fn deletion() -> Unit {
  let h = provider_harness()
  script(h.ctx, "moongate-usage.js")
  h.ctx.set_with_string("getJson", fn() {
    resolved(
      parse(
        (
          #|{"inUse":false,"name":"<Saved A>","queued":true,"remaining":[{"name":"<Solar>","billing":"plan","enabled":false},{"name":"Lunar","billing":"metered","enabled":true}]}
        ),
      ),
    )
  })
  h.ctx.set_with_string("deleteJson", fn() { reject("provider_in_use") })
  let preview = fn() { field(h.provider("form-status"), "innerHTML") }
  h.perform("deleteProviderFromForm")
  for
    key in [
      "&lt;Saved A&gt;", "Backup order", "&lt;Solar&gt;", "Subscription or plan · Paused",
      "Lunar", "Pay per use",
    ] {
    assert_true(preview().contains(key))
  }
  h.perform("deleteProviderFromForm")
  assert_true(preview().contains("Switch providers or disconnect"))
  assert_true(preview().contains("data-review-binding=\"claude\""))
  assert_eq(h.result(id="delete"), "Delete Provider")
  assert_eq(h.input("original-id"), "alpha")
}

///|
fn scopes() -> Unit raise {
  let h = harness()
  h.ctx.set_with_string(
    "frameworkApps",
    parse(
      (
        #|[{"id":"codex","label":"Codex","priority":100},{"id":"moondesk","label":"MoonDesk","providerAppType":"openclaw","priority":0},{"id":"moonclaw","label":"MoonClaw","providerAppType":"openclaw","priority":10},{"id":"openclaw","label":"OpenClaw","priority":100}]
      ),
    ),
  )
  let expected =
    #|[{"id":"openclaw","label":"Moon apps (shared)"},{"id":"codex","label":"Codex"}]
  assert_eq(json(h.run("providerScopes")), expected)
  assert_true(
    text(call(h.ctx, "scopeOptions", [parse("{\"all\":true}")])).contains(
      "All apps",
    ),
  )
  assert_false(text(h.run("scopeOptions")).contains("value=\"moondesk\""))
}

///|
fn resilience() -> Harness {
  let h = harness()
  script(h.ctx, "moongate-resilience.js")
  h.ctx.set_with_string("setSetupState", fn(id : String, title : String) {
    h.get(id).set_with_string("textContent", title)
  })
  h.ctx.set_with_string(
    "endpoints",
    parse(
      (
        #|{"providerCreate":"/providers","circuitConfig":"/circuit-config","streamCheckConfig":"/stream-config","autoFailover":"/auto","failoverQueue":"/queue","availableFailover":"/available","circuitStats":"/stats","providerLimits":"/limits"}
      ),
    ),
  )
  h.ctx.set_with_string("safeGetJson", fn(path : String) {
    h.calls.push(path)
    let data = if path.has_prefix("/providers") {
      (
        #|{"alpha":{"id":"alpha","name":"Alpha"},"beta":{"id":"beta","name":"Beta"}}
      )
    } else if path == "/circuit-config" {
      "{\"failureThreshold\":3}"
    } else if path == "/stream-config" {
      "{\"timeoutSecs\":10}"
    } else {
      "{\"state\":\"closed\"}"
    }
    resolved(parse("{\"ok\":true,\"data\":" + data + "}"))
  })
  h.get("resilience-app").set_with_string("value", "openclaw")
  h.get("resilience-provider").set_with_string("value", "alpha")
  h
}

///|
fn Harness::edit_global(self : Harness) -> Unit {
  self.get("circuit-failure-threshold").set_with_string("value", "7")
  self.get("stream-timeout-secs").set_with_string("value", "42")
  self.ctx.set_with_string("circuitFormDirty", true)
  self.ctx.set_with_string("streamFormDirty", true)
}

///|
async fn observe() -> Unit {
  let h = resilience()
  h.perform("loadResilience")
  assert_eq(field(h.get("circuit-failure-threshold"), "value"), "3")
  h.edit_global()
  h.calls.clear()
  h.get("resilience-provider").set_with_string("value", "beta")
  h.perform("loadResilienceProvider")
  assert_eq(h.calls.length(), 2)
  for path in h.calls {
    assert_true(path.has_prefix("/stats?") || path.has_prefix("/limits?"))
  }
  h.perform("loadResilience")
  assert_eq(field(h.get("circuit-failure-threshold"), "value"), "7")
  assert_eq(field(h.get("stream-timeout-secs"), "value"), "42")
  assert_eq(
    field(h.get("resilience-circuit-status"), "textContent"),
    "Unsaved changes",
  )
  let shell = @testhost.asset("moongate.js")
  assert_true(
    shell.contains("resilience-provider") &&
    shell.contains("loadResilienceProvider"),
  )
}

///|
async fn save_global() -> Unit {
  let h = resilience()
  let pending = deferred()
  h.ctx.set_with_string("postJson", fn() { prop(pending, "promise") })
  h.edit_global()
  let save = call(h.ctx, "saveResilienceConfig", [arg("circuit")])
  h.get("circuit-failure-threshold").set_with_string("value", "9")
  deliver(pending, obj())
  ignore(wait(save))
  assert_true(prop(h.ctx, "circuitFormDirty").cast())
  assert_true(prop(h.ctx, "streamFormDirty").cast())
  assert_eq(field(h.get("circuit-failure-threshold"), "value"), "9")
  assert_eq(field(h.get("stream-timeout-secs"), "value"), "42")
}
