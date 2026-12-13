///|
test "only a gateway 401 may trigger one automatic GET retry" {
  let payload = Value::from_json_string(
    "{\"error\":{\"code\":\"moongate_control_auth_required\"}}",
  )
  assert_true(gateway_auth_error(arg(401), payload))
  assert_false(gateway_auth_error(arg(403), payload))
  assert_false(
    gateway_auth_error(
      arg(401),
      Value::from_json_string("{\"error\":{\"code\":\"provider_key\"}}"),
    ),
  )
  assert_true(retry_read("GET", undef()))
  assert_true(retry_read("GET", arg(true)))
  assert_false(retry_read("GET", arg(false)))
  for verb in ["POST", "PUT", "PATCH", "DELETE"] {
    assert_false(retry_read(verb, arg(true)))
  }
}

///|
test "record coercion keeps zero and false, rejects non-finite numbers" {
  let raw = Value::from_json_string(
    "{\"a\":\"  \",\"b\":false,\"c\":0,\"d\":[1,2]}",
  )
  let keys : FixedArray[String] = ["a", "b", "c", "d"]
  assert_eq(text(first_string(raw, arg(keys), undef())), "false")
  assert_eq(record_count(raw, arg(keys)), 2)
  assert_eq(record_count(array_from(raw, arg(keys)), undef()), 2)
  assert_eq(number(arg("Infinity")), 0.0)
  assert_eq(number(arg(" 2.0 ")), 2.0)
  assert_eq(number(arg(true)), 0.0)
  assert_eq(state_class(arg("unhealthy: failed")), "state bad")
  assert_eq(state_class(arg("OKAY")), "state warn")
  assert_eq(state_text(arg(false)), "No")
  assert_eq(escape_html(arg("<&\"'>")), "&lt;&amp;&quot;&#39;&gt;")
}
