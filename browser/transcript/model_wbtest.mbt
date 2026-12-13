///|
fn fixture() -> Value raise {
  let source =
    #|{"schema":"moongate.transcript.v1","sourceName":"demo\r\ntext","format":"json","messages":[
    #|  {"role":"user","content":"Kelvin"},
    #|  {"role":"tool","content":"<img src=x onerror=alert(1)> latency [slow] 10ms"},
    #|  {"role":"assistant","content":"latency [slow]","ts":0},
    #|  {"role":"assistant","content":"latency [slow]"},
    #|  {"role":"other","content":"$\\.?*+[]|(){}^"}
    #|]}
  Value::from_json_string(source)
}

///|
test "literal filters preserve duplicate source positions and Unicode case folding" {
  let messages = prop(fixture(), "messages")
  assert_eq(matches(messages, "kelvin", ""), [0])
  assert_eq(matches(messages, "[slow]", "assistant"), [2, 3])
  assert_eq(matches(messages, ".*", ""), [])
  assert_eq(matches(messages, "$\\.?*+[]|(){}^", ""), [4])
  assert_eq(matches(messages, "<img", ""), [1])
}

///|
test "context is bounded at each end and only accepts supported radii" {
  assert_eq(context_indices(8, [1, 5], 1, 2), [0, 1, 2, 3])
  assert_eq(context_indices(8, [1, 5], 5, 2), [3, 4, 5, 6, 7])
  assert_eq(context_indices(8, [1, 5], 1, 5), [0, 1, 2, 3, 4, 5, 6])
  assert_eq(context_indices(8, [1, 5], 1, 999), [1, 5])
  assert_eq(context_indices(8, [], -1, 2), [])
}

///|
test "JSON and Markdown downloads contain matches in source order and exclude nearby context" {
  let data = fixture()
  assert_true(valid(data))
  let report = export_data(data, "json", "[slow]", "assistant")
  let result = Value::from_json_string(text(prop(report, "content")))
  let messages = prop(result, "messages")
  assert_eq(length(messages), 2)
  assert_eq(str(prop(result, "sourceMessageCount")), "5")
  assert_eq(text(prop(prop(result, "filter"), "role")), "assistant")
  assert_eq(timestamp(messages.get_with_index(0)), "1970-01-01T00:00:00.000Z")
  assert_eq(timestamp(messages.get_with_index(1)), "")
  let markdown = text(
    prop(export_data(data, "markdown", "[slow]", "assistant"), "content"),
  )
  assert_eq(
    markdown, "# Conversation transcript\n\nSource: demo  text\nFormat: json\nMessages: 2 of 5\n\n## assistant (1970-01-01T00:00:00.000Z)\n\nlatency [slow]\n\n## assistant\n\nlatency [slow]\n",
  )
  assert_true(absent(export_data(data, "json", "missing", "")))
}

///|
test "malformed responses never qualify as a transcript" {
  for
    raw in [
      "null", "{}", "{\"schema\":\"wrong\",\"messages\":[]}", "{\"schema\":\"moongate.transcript.v1\",\"messages\":[null]}",
      "{\"schema\":\"moongate.transcript.v1\",\"messages\":[{\"role\":\"user\",\"content\":42}]}",
    ] {
    assert_false(valid(Value::from_json_string(raw)))
  }
}
