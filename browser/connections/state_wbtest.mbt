///|
fn test_row() -> Value raise {
  let source =
    #|{"app":{"id":"chat"},"providers":[{"id":"candidate"},{"id":"configured"}],
    #| "binding":{"installed":true,"bound":true,"bindingState":"bound","currentProviderId":"configured"},
    #| "activity":{"latest":{"providerId":"configured","selectedProvider":"configured","success":true,"createdAt":100}}}
  Value::from_json_string(source)
}

///|
test "connected and tested require different evidence" {
  let row = test_row()
  let provider = configured(row)
  assert_eq(text(prop(provider, "id")), "configured")
  let runtime = Value::from_json_string(
    "{\"healthOk\":true,\"proxyRunning\":true}",
  )
  let result = fn(_p : Value, _scope : Value, _id : Value) { nil() }
  @js.globalThis.set_with_string("savedProviderTestResult", result)
  let connected = state(row, provider, runtime)
  assert_true(yes(connected, "ready"))
  assert_false(yes(connected, "tested"))
  prop(row, "binding").set_with_string("bindingState", "stale")
  let stale = state(row, provider, runtime)
  assert_false(yes(stale, "ready"))
  assert_eq(text(prop(stale, "label")), "Needs repair")
}

///|
test "shared scope and a stale or future selection cannot verify real delivery" {
  let row = test_row()
  let runtime = Value::from_json_string(
    "{\"healthOk\":true,\"proxyRunning\":true}",
  )
  @js.globalThis.set_with_string("readinessState", runtime)
  let result = fn(_p : Value, _scope : Value, _id : Value) { nil() }
  @js.globalThis.set_with_string("savedProviderTestResult", result)
  let label = fn(now : Int32) {
    text(prop(health(row, facts(row), arg(now)), "label"))
  }
  assert_eq(label(100), "Working")
  assert_eq(label(99), "Setup verified")
  assert_eq(label(86500), "Setup verified")
  prop(row, "app").set_with_string("providerAppType", "openclaw")
  assert_eq(label(100), "Setup verified")
  prop(prop(row, "activity"), "latest").set_with_string("success", false)
  assert_eq(label(100), "Shared request failed")
}
