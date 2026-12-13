///|
test "only bounded whole decimal weights and concurrency caps are accepted" {
  for
    (value, weight) in [
      ("0", true),
      ("1001", true),
      ("1e2", true),
      (" 3", true),
      ("1.5", true),
      ("-1", false),
      ("2147483648", false),
      ("01", false),
      ("0001", true),
      ("", false),
    ] {
    assert_true(
      (Some(allocation_number(value, weight)) catch { _ => None }) is None,
    )
  }
  assert_eq(allocation_number("1000", true), 1000.0)
  assert_eq(allocation_number("0", false), 0.0)
  assert_eq(allocation_number("2147483647", false), 2147483647.0)
}

///|
test "only object inputs are valid policy maps or authority references" {
  for raw in ["", "null", "false", "\"object\"", "[]", "[{}]", "7", "{"] {
    assert_true(
      (Some(parse_object(raw, "Expected a record")) catch { _ => None }) is None,
    )
  }
  let valid = parse_object(
    "{\"__proto__\":1,\"constructor\":3}", "Expected a record",
  )
  assert_eq(keys(valid), ["__proto__", "constructor"])
  assert_eq(string(prop(valid, "__proto__")), "1")
}

///|
test "activation and rollback require both typed references issued by the host" {
  let form = obj()
  let fields = fn(id : String) { get(form, id) }
  @js.globalThis.set_with_string("$", fields)
  let set = fn(key : String, raw : String) {
    let node = obj()
    node.set_with_string("value", raw)
    form.set_with_string(key, node)
  }
  set("operations-app", "codex")
  assert_true(
    (Some(authorized_input(arg(2), true)) catch { _ => None }) is None,
  )
  set(
    "routing-actor-principal", "{\"contract_id\":\"moonsuite.principal-ref.v1\"}",
  )
  set(
    "routing-authority-decision", "{\"contract_id\":\"moonsuite.principal-ref.v1\"}",
  )
  assert_true(
    (Some(authorized_input(arg(2), true)) catch { _ => None }) is None,
  )
  set(
    "routing-authority-decision", "{\"contract_id\":\"moonsuite.authority-decision-ref.v1\"}",
  )
  let approval = authorized_input(arg(2), true)
  assert_eq(string(prop(approval, "expectedRevision")), "2")
  assert_eq(text(prop(approval, "appType")), "codex")
  assert_false(own(authorized_input(nil(), false), "expectedRevision"))
}
