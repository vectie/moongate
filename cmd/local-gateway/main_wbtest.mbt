///|
test "publish only the requested model if the deployment supports tools" {
  let upstream : Json = {
    "data": [
      {
        "id": "other",
        "max_input_tokens": 1,
        "max_output_tokens": 1,
        "supports_tool_calls": false,
        "input_modalities": ["text"],
      },
      {
        "id": "local",
        "max_input_tokens": 524288,
        "max_output_tokens": 16384,
        "supports_tool_calls": true,
        "input_modalities": ["text", "image"],
      },
    ],
  }
  assert_true(
    catalog(upstream, "local")
    is {
      "models": [
        {
          "slug": "local",
          "context_window": 524288,
          "max_output_tokens": 16384,
          "supports_tool_calls": true,
          "input_modalities": ["text", "image"],
          ..
        },
      ],
      "roles": {
        "coding": "local",
        "thinking": "local",
        "emergence": "local",
        ..
      },
      ..
    },
  )
  assert_true((Some(catalog(upstream, "other")) catch { _ => None }) is None)
}

///|
test "preserve tool history, stream flags and an explicit response budget" {
  let request : Json = {
    "model": "local",
    "stream": true,
    "max_tokens": 32,
    "tools": [{ "type": "function", "function": { "name": "read_evidence" } }],
    "messages": [
      {
        "role": "assistant",
        "content": Json::null(),
        "tool_calls": [{ "id": "a" }, { "id": "b" }],
      },
      { "role": "tool", "tool_call_id": "a", "content": "first" },
      { "role": "tool", "tool_call_id": "b", "content": "second" },
    ],
  }
  let before = request.stringify()
  let (body, stream, calls, results) = prepare(request, "local", 100)
  assert_true(stream)
  assert_eq(calls, 2)
  assert_eq(results, 2)
  assert_eq(body, before)
  assert_true(
    (Some(prepare(request, "other", 100)) catch { _ => None }) is None,
  )
  let (defaulted, _, _, _) = prepare(
    { "model": "local", "messages": [{ "role": "user", "content": "q" }] },
    "local",
    100,
  )
  assert_true(@json.parse(defaulted) is { "max_completion_tokens": 100, .. })
}
