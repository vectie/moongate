///|
async test "retained activity follows the actual non-default request, not the window or page size" {
  let stats = TrafficStats::new()
  assert_true(stats.route_activity("openclaw", "a") is { "latest": Null, .. })
  fn record(
    provider : String,
    model : String,
    workload : String,
    ok : Bool,
    source : String,
  ) {
    let route : Json = {
      "workload": workload,
      "outcome": if ok {
        "completed"
      } else {
        "upstream_error"
      },
    }
    stats.record_request_log(
      RequestLog::new(
        route=Some(route),
        request_id=generate_request_log_id(),
        provider_id=provider,
        app_type="openclaw",
        model~,
        request_model=Some(model),
        usage=TokenUsage::empty(),
        status_code=200,
        error_message=if ok { None } else { Some("upstream_error") },
        data_source=source,
      ),
    )
  }
  record("a", "fast", "chat", true, "proxy")
  for _ in 0..<100 {
    record("a", "other", "tools", false, "proxy")
  }
  for _ in 0..<16 {
    record("b", "fast", "chat", true, "proxy")
  }
  record("a", "other", "tools", true, "import")
  let activity = stats.route_activity("openclaw", "a")
  assert_true(
    activity
    is {
      "latest": { "model": "other", "success": false, .. },
      "lastSuccess": { "model": "fast", .. },
      "incidents": Array([{ "count": 100, .. }]),
      ..
    },
  )
  @fsx.with_temporary_directory("gate-activity-XXXXXX", dir => {
    stats.enable_persistent_store(storage_dir=dir)
    stats.save_persistent_store()
    let restored = TrafficStats::new()
    restored.load_persistent_store(storage_dir=dir)
    assert_eq(restored.route_activity("openclaw", "a"), activity)
  })
  record("a", "fast", "tools", true, "proxy")
  record("a", "other", "chat", true, "proxy")
  assert_true(
    stats.route_activity("openclaw", "a")
    is { "incidents": Array([{ "count": 100, .. }]), .. },
  )
  record("a", "other", "tools", true, "proxy")
  assert_true(
    stats.route_activity("openclaw", "a") is { "incidents": Array([]), .. },
  )
  assert_eq(stats.request_logs.length(), 121)
}

///|
test "routing evidence distinguishes tool results and effort without copying caller data" {
  let gateway = Gateway::new(port=0)
  let request = gateway.usage.begin_request(1)
  let json : Json = {
    "model": "asked",
    "messages": [{ "role": "tool", "content": "private result" }],
    "reasoning_effort": "none",
    "tools": [{ "name": "private action" }],
  }
  request.note_input(json)
  ignore(
    request.note_outbound(
      { "model": "mapped", "reasoning": { "effort": "high" } },
      "openai_responses",
    ),
  )
  let trace = Json::object(request.context.trace)
  assert_true(
    trace
    is {
      "workload": "tool_result",
      "requestedEffort": "none",
      "sentEffort": "high",
      "sentModel": "mapped",
      ..
    },
  )
  assert_false(trace.stringify().contains("private"))
  assert_eq(
    request_workload({ "messages": [{ "role": "tool" }, { "role": "user" }] }),
    "chat",
  )
  assert_eq(
    request_workload({ "contents": [{ "parts": [{ "functionResponse": {} }] }] }),
    "tool_result",
  )
  assert_eq(request_reasoning({ "reasoning_effort": "unknown-private" }), None)
}

///|
test "billing boundary needs an explicit failover queue with both paths" {
  let gateway = Gateway::new(port=0)
  let router = gateway.proxy.provider_router
  let paid = ProviderRouteTarget::new(
    app_type="codex",
    provider_id="paid",
    provider_name="api",
  )
  router.upsert_provider(paid)
  let request = gateway.usage.begin_request(1)
  ignore(gateway.proxy.activate_provider(request, "codex"))
  router.set_auto_failover("codex", true)
  router.set_failover_queue("codex", ["codex-oauth"])
  let next = gateway.proxy.activate_next_provider_after_upstream_status(
    request,
    "codex",
    [paid],
    [],
    503,
  )
  assert_true(next is None)
  assert_eq(request.context.trace.get("blockedFallback"), Some(Json("paid")))
  router.set_failover_queue("codex", ["codex-oauth", "paid"])
  assert_true(router.allows_fallback("codex", "codex-oauth", paid))
  router.set_auto_failover("codex", false)
  assert_false(router.allows_fallback("codex", "codex-oauth", paid))
}

///|
async test "a rejected fallback and final HTTP handler settle a provider only once" {
  let gateway = Gateway::new(port=0)
  let request = gateway.usage.begin_request(1)
  ignore(gateway.proxy.activate_provider(request, "codex"))
  ignore(
    gateway.proxy.activate_next_provider_after_upstream_status(
      request,
      "codex",
      [],
      [],
      503,
    ),
  )
  request.record_upstream_error_status_with_provider(gateway.proxy, 0, 503)
  let router = gateway.proxy.provider_router
  guard router.get_circuit_breaker_stats("codex-oauth", "codex") is Some(first) else {
    fail("missing attempt")
  }
  assert_eq(first.failed_requests, 1)
  let next = gateway.usage.begin_request(1)
  ignore(gateway.proxy.activate_provider(next, "codex"))
  next.context.progress.outcome = Completed
  next.settle_model(gateway.proxy, None, 0)
  guard router.get_circuit_breaker_stats("codex-oauth", "codex") is Some(second) else {
    fail("missing next attempt")
  }
  assert_eq(second.total_requests, 2)
  assert_eq(second.failed_requests, 1)
}

///|
test "the latest request within a second agrees across request list and overview" {
  let stats = TrafficStats::new()
  for id in ["z", "a"] {
    stats.record_request_log(
      RequestLog::new(
        route=Some({ "workload": "chat", "outcome": "completed" }),
        request_id=id,
        provider_id="p",
        app_type="openclaw",
        model="x",
        usage=TokenUsage::empty(),
        status_code=200,
        created_at=100,
        data_source="proxy",
      ),
    )
  }
  assert_true(
    stats.route_activity("openclaw", "p")
    is { "latest": { "requestId": "a", .. }, .. },
  )
  assert_true(
    stats.usage_logs_paginated_json(RequestLogFilters::new())
    is { "data": Array([{ "requestId": "a", .. }, ..]), .. },
  )
}
