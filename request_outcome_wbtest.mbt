///|
async fn exercise_model_response(
  upstream_body : String,
  chat_source~ : Bool = true,
  path~ : String = "/openclaw/v1/chat/completions",
  streaming~ : Bool = true,
) -> (String, RequestLog) {
  let gateway = Gateway::new(port=0)
  let upstream = @httpx.Server::new("127.0.0.1", 0)
  defer upstream.close()
  let proxy = @httpx.Server::new("127.0.0.1", 0)
  defer proxy.close()
  let router = @httpx.Router::new()
  gateway.proxy.register_inference_routes(
    router,
    gateway.auth,
    gateway.usage,
    gateway.config,
    gateway.session,
    gateway.model,
    gateway.logger,
  )
  let scope = if path.has_prefix("/openclaw/") { "openclaw" } else { "codex" }
  gateway.proxy.provider_router.upsert_provider(
    ProviderRouteTarget::new(
      app_type=scope,
      provider_id="fixture",
      provider_name="fixture",
      api_format=Some(
        if chat_source {
          "openai_chat"
        } else {
          "openai_responses"
        },
      ),
      base_url=Some("http://127.0.0.1:\{upstream.port()}/v1"),
      api_key=Some("fixture-only"),
    ),
  )
  gateway.proxy.provider_router.set_current_provider(scope, "fixture")
  @async.with_task_group(group => {
    group.spawn_bg(
      () => {
        upstream.serve((r, w) => {
          ignore(r.body.read_all())
          w
          .header()
          .set(
            "Content-Type",
            if streaming {
              "text/event-stream"
            } else {
              "application/json"
            },
          )
          w.write(upstream_body)
          w.flush()
        })
      },
      no_wait=true,
      allow_failure=true,
    )
    group.spawn_bg(
      () => proxy.serve(router.handler()),
      no_wait=true,
      allow_failure=true,
    )
    let client = @http.Client::Client("http://127.0.0.1:\{proxy.port()}")
    defer client.close()
    let body : Json = if path == "/v1/responses" {
      { "model": "fixture-model", "input": "question", "stream": streaming }
    } else {
      {
        "model": "fixture-model",
        "messages": [{ "role": "user", "content": "question" }],
        "stream": streaming,
      }
    }
    let response = client.post(path, body)
    if streaming {
      assert_eq(response.code, 200)
    }
    let output = client.read_all().text()
    assert_eq(gateway.usage.stats.request_logs.length(), 1)
    let log = gateway.usage.stats.request_logs[0]
    assert_eq(log.provider_id, "fixture")
    assert_eq(
      gateway.usage.stats.successful_responses,
      if request_log_is_success(log) {
        1
      } else {
        0
      },
    )
    assert_eq(
      gateway.usage.stats.failed_responses,
      if request_log_is_success(log) {
        0
      } else {
        1
      },
    )
    assert_eq(
      request_log_terminal_outcome(log).id() == "success",
      request_log_is_success(log),
    )
    guard request_log_from_store_json(log.to_json()) is Some(stored) else {
      fail("missing stored request")
    }
    assert_eq(stored.route, log.route)
    assert_false(log.to_json().stringify().contains("fixture-only"))
    (output, log)
  })
}

///|
async test "model stream HTTP errors in accepted SSE and missing terminals never synthesize success" {
  let text =
    #|data: {"choices":[{"delta":{"content":"partial"}}],"model":"fixture-model"}
    #|
    #|
  let error =
    #|data: {"usage":{"prompt_tokens":7,"completion_tokens":3}}
    #|
    #|data: {"error":{"code":"RuntimeUnavailable"}}
    #|
    #|data: [DONE]
    #|
  for path in ["/openclaw/v1/chat/completions", "/v1/responses"] {
    for body in [": ping\n\n", text, text + error] {
      let (output, log) = exercise_model_response(body, path~)
      assert_false(request_log_is_success(log))
      assert_eq(log.status_code, 200)
      assert_true(output.contains("error"))
      assert_false(output.contains("response.completed"))
      assert_false(output.contains("[DONE]"))
      if body == text + error {
        assert_eq(log.input_tokens, 7)
        assert_eq(log.output_tokens, 3)
      }
      if body.has_prefix(":") {
        assert_eq(log.first_token_ms, None)
      }
    }
  }
}

///|
async test "model stream HTTP legitimate tool and response completions" {
  let tool =
    #|data: {"choices":[{"delta":{"role":"assistant"}}]}
    #|
    #|data: {"choices":[{"delta":{"tool_calls":[{"index":0,"id":"c","type":"function","function":{"name":"sum","arguments":"{}"}}]},"finish_reason":"tool_calls"}]}
    #|
    #|data: [DONE]
    #|
  for path in ["/openclaw/v1/chat/completions", "/v1/responses"] {
    let (output, log) = exercise_model_response(tool, path~)
    assert_true(output.contains("sum"))
    assert_true(output.contains("[DONE]"))
    assert_true(log.route is Some({ "outcome": "tool_call", .. }))
    assert_true(request_log_is_success(log))
    assert_true(log.first_token_ms is Some(_))
    let text =
      #|data: {"type":"response.output_text.delta","delta":"answer"}
      #|
      #|data: {"type":"response.completed","response":{"status":"completed","usage":{"input_tokens":3,"output_tokens":1}}}
      #|
    let (output, log) = exercise_model_response(text, path~, chat_source=false)
    assert_true(output.contains("answer"))
    assert_true(request_log_is_success(log))
    assert_eq(log.input_tokens, 3)
  }
}

///|
async test "model stream cancellation releases half open permit and does not credit a success" {
  let gateway = Gateway::new(port=0)
  let router = gateway.proxy.provider_router
  router.update_all_configs({
    failure_threshold: 1,
    success_threshold: 1,
    timeout_seconds: 0,
    error_rate_threshold: 0.6,
    min_requests: 10,
  })
  router.record_result("codex-oauth", "codex", false, false)
  let usage = gateway.usage.begin_request(1)
  ignore(gateway.proxy.activate_provider(usage, "codex"))
  assert_true(usage.context.used_half_open_permit)
  usage.context.progress.outcome = Cancelled
  usage.settle_model(gateway.proxy, None, 0)
  assert_eq(gateway.usage.stats.successful_responses, 0)
  assert_eq(
    request_log_terminal_outcome(gateway.usage.stats.request_logs[0]).id(),
    "cancelled",
  )
  assert_true(
    router.allow_provider_request("codex-oauth", "codex").used_half_open_permit,
  )
}

///|
async test "model HTTP JSON errors and truncation cannot become a successful conversion" {
  for
    body in [
      "{\"error\":{\"code\":\"offline\"}}", "{\"choices\":[{\"message\":{\"content\":\"short\"},\"finish_reason\":\"length\"}]}",
      "{}",
    ] {
    let (output, log) = exercise_model_response(body, streaming=false)
    assert_true(output.contains("error"))
    assert_false(request_log_is_success(log))
  }
  let (_, log) = exercise_model_response(
    "{\"choices\":[{\"message\":{\"content\":\"ok\"},\"finish_reason\":\"stop\"}]}",
    streaming=false,
  )
  assert_true(request_log_is_success(log))
}
