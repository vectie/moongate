///|
test "backup routing and connection test forms have independent dirty flags" {
  assert_true(Form::Circuit.dirty_flag() != Form::Stream.dirty_flag())
  assert_true(Form::Circuit.endpoint() != Form::Stream.endpoint())
  assert_eq(Form::Circuit.fields().length(), 5)
  assert_eq(Form::Stream.fields().length(), 7)
  assert_true(
    failed(Value::from_json_string("{\"ok\":false,\"error\":\"unavailable\"}")),
  )
  assert_false(
    failed(
      Value::from_json_string(
        "{\"ok\":false,\"error\":\"No provider selected\"}",
      ),
    ),
  )
}

///|
test "limits include zero amounts and only mark exceeded periods" {
  @js.globalThis.set_with_string("uiLabel", fn(s : String) { s })
  let data = Value::from_json_string(
    "{\"dailyUsage\":0,\"dailyLimit\":1,\"monthlyUsage\":5,\"monthlyLimit\":3,\"monthlyExceeded\":true}",
  )
  assert_eq(limits_text(data), "Day $0 / $1 · Month $5 / $3 · Limit reached")
  assert_eq(limits_text(obj()), "No limit")
}
