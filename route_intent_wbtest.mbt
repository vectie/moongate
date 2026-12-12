///|
async test "preview, actual wire, local block and recovery agree on one route" {
  let server = @httpx.Server::new("127.0.0.1", 0)
  defer server.close()
  let lunar = @httpx.Server::new("127.0.0.1", 0)
  defer lunar.close()
  let solar = @httpx.Server::new("127.0.0.1", 0)
  defer solar.close()
  let gate = Gateway::new(host="127.0.0.1", port=server.port())
  gate.control.token = Some("test-control")
  let router = gate.proxy.provider_router
  let app = "openclaw"
  let wire : Array[String] = []
  let mut reject_lunar = false
  for
    (id, port, model, billing) in [
      ("a", lunar.port(), "first", "metered"),
      ("b", solar.port(), "second", "plan"),
    ] {
    let target = ProviderRouteTarget::new(
      app_type=app,
      provider_id=id,
      provider_name=if id == "a" { "Lunar" } else { "Solar" },
      base_url=Some("http://127.0.0.1:\{port}/v1"),
      api_format=Some("openai_chat"),
      api_key=Some("fixture"),
      model_mapping=Some(ModelMapping::new(default_model=Some(model))),
      settings_config=Some({ "billingSource": billing }),
    )
    router.upsert_provider({ ..target, revision: Some("rev-" + id), })
  }
  router.set_failover_queue(app, ["a", "b"])
  router.set_auto_failover(app, true)
  router.set_current_provider(app, "b")
  let stats = gate.usage.stats
  fn activity() {
    stats.route_activity(app, "b", router=Some(router))
  }
  async fn send() {
    let (reply, _) = @http.post(
      "http://127.0.0.1:\{server.port()}/openclaw/v1/chat/completions",
      (
        #|{"model":"second","messages":[{"role":"user","content":"ok"}]}
      ),
      headers={ "Content-Type": "application/json" },
    )
    reply.code
  }
  @async.with_timeout(12000, () => {
    @async.with_task_group(group => {
      for (id, upstream) in [("a", lunar), ("b", solar)] {
        group.spawn_bg(
          () => {
            upstream.serve((r, w) => {
              let json = @json.parse(r.body.read_all().text())
              wire.push(
                id + ":" + json_string_field(json, "model").unwrap_or(""),
              )
              w.header().set("Content-Type", "application/json")
              if reject_lunar && id == "a" {
                w.write_header(429)
                w.write("{}")
                w.flush()
                return
              }
              w.write_header(200)
              w.write(
                (
                  #|{"id":"test","object":"chat.completion","model":"second","choices":[{"index":0,"message":{"role":"assistant","content":"OK"},"finish_reason":"stop"}]}
                ),
              )
              w.flush()
            })
          },
          no_wait=true,
        )
      }
      group.spawn_bg(() => gate.serve_routes(server), no_wait=true)
      let preview = activity()
      let (models_response, models) = @http.get(
        "http://127.0.0.1:\{server.port()}/openclaw/v1/models",
      )
      assert_eq(models_response.code, 200)
      assert_true(
        @json.parse(models.text())
        is { "models": Array([{ "slug": "first", .. }, ..]), .. },
      )
      assert_eq(send(), 200)
      assert_eq(wire, ["a:first"])
      assert_true(
        preview
        is {
          "next": {
            "first": { "name": "Lunar", "billing": "metered", .. },
            "backups": Array([{ "name": "Solar", .. }]),
            ..
          },
          ..
        },
      )
      assert_true(
        activity()
        is { "latest": { "providerId": "a", "reason": "queue", .. }, .. },
      )
      router.set_auto_failover(app, false)
      assert_eq(send(), 200)
      assert_eq(wire, ["a:first", "b:second"])
      let saved = router.provider_by_id(app, "b").unwrap()
      router.upsert_provider({
        ..saved,
        settings_config: Some({
          "limitMode": "stop",
          "limitDailyUsd": "0",
          "billingSource": "plan",
        }),
      })
      assert_eq(send(), 503)
      assert_eq(wire.length(), 2)
      let related = usage_request_log_filters_from_request(
        "/usage/logs?relatedProvider=solar",
        None,
      )
      assert_true(
        stats.usage_logs_paginated_json(related) is { "total": 3, .. },
      )
      let actual = RequestLogFilters::new(provider_name=Some("Solar"))
      assert_true(stats.usage_logs_paginated_json(actual) is { "total": 1, .. })
      assert_true(
        activity()
        is {
          "latest": { "statusCode": 503, "selectedName": "Solar", .. },
          "lastSuccess": { "providerId": "b", .. },
          "incidents": Array([]),
          ..
        },
      )
      router.upsert_provider(saved)
      assert_eq(send(), 200)
      assert_eq(wire.length(), 3)
      assert_true(
        activity()
        is { "latest": { "success": true, .. }, "incidents": Array([]), .. },
      )
      router.set_auto_failover(app, true)
      reject_lunar = true
      assert_eq(send(), 200)
      assert_eq(wire, ["a:first", "b:second", "b:second", "a:first", "b:second"])
      assert_true(
        activity()
        is {
          "latest": { "reason": "failover", .. },
          "degraded": Array(
            [{ "from": "Lunar", "to": "Solar", "status": 429, .. }],
          ),
          ..
        },
      )
      let lunar_requests = RequestLogFilters::new(
        related_provider=Some("lunar"),
      )
      assert_true(
        stats.usage_logs_paginated_json(lunar_requests) is { "total": 2, .. },
      )
      assert_true(
        stats.usage_logs_paginated_json(related) is { "total": 5, .. },
      )
      assert_true(stats.usage_logs_paginated_json(actual) is { "total": 3, .. })
      assert_true(router.provider_inflight.is_empty())
      reject_lunar = false
      assert_eq(send(), 200)
      assert_true(activity() is { "degraded": Array([]), .. })
      // The two UI/config commands must leave the saved choice alone, even
      // when the queue legitimately sends to a different provider first.
      with_binding_workspace(root => {
        assert_true(
          moon_binding_write_moondesk_provider(
            root,
            "127.0.0.1",
            server.port(),
            "second",
          )
          is Ok(_),
        )
        gate.proxy.proxy_takeover_enabled[app] = true
        let manifest = moon_binding_moon_entry(root)
        let base = "http://127.0.0.1:\{server.port()}/proxy/"
        for
          (path, key) in [
            ("app-config", "autoFailoverEnabled"),
            ("auto-failover-enabled", "enabled"),
          ] {
          for enabled in [false, true, false] {
            let (reply, _) = @http.post(
              base + "\{path}?appType=openclaw&\{key}=\{enabled}",
              Json::empty_object(),
              headers={ "x-moongate-control-token": "test-control" },
            )
            assert_eq(reply.code, 200)
            let restored = ProxyService::new("127.0.0.1", server.port())
            restored.load_provider_store()
            if enabled {
              let (stale, _) = @http.post(
                base + "auto-failover-enabled",
                (
                  {
                    "appType": "openclaw",
                    "expectedProviderId": "a",
                    "enabled": false,
                  } : Json),
                headers={ "x-moongate-control-token": "test-control" },
              )
              assert_eq(stale.code, 400)
            }
            for state in [router, restored.provider_router] {
              assert_eq(state.current_provider_id(app), Some("b"))
              assert_eq(state.auto_failover_enabled_for_app(app), enabled)
              assert_eq(state.ordered_failover_queue(app), ["a", "b"])
              assert_eq(
                state.select_providers(app).providers[0].provider_id,
                if enabled {
                  "a"
                } else {
                  "b"
                },
              )
            }
            assert_eq(moon_binding_moon_entry(root), manifest)
            for client in ["moondesk", "moonclaw"] {
              assert_true(
                gate.proxy.app_binding_status_json(
                  client,
                  "127.0.0.1",
                  server.port(),
                )
                is { "bound": true, .. },
              )
            }
            assert_eq(send(), 200)
            assert_eq(
              wire.last(),
              Some(if enabled { "a:first" } else { "b:second" }),
            )
          }
        }
      })
      router.set_auto_failover(app, true)
      router.remove_from_failover_queue(app, "b")
      let before = wire.length()
      assert_eq(send(), 503)
      assert_eq(wire.length(), before)
      assert_true(
        activity()
        is {
          "next": {
            "error": "moongate_fallback_restricted",
            "direct": { "id": "b", .. },
            "restricted": Array([{ "id": "a", .. }]),
            ..
          },
          "latest": { "selectionError": "moongate_fallback_restricted", .. },
          ..
        },
      )
      assert_true(
        stats.request_logs.last()
        is Some(
          {
            provider_id: "unknown",
            route: Some({ "blockedFallback": "a", .. }),
            ..
          },
        ),
      )
      assert_true(router.provider_inflight.is_empty())
      router.upsert_provider({ ..saved, enabled: false, })
      assert_true(router.next_route(app, "b") is { "direct": Null, .. })
      router.upsert_provider(saved)
      router.set_failover_queue(app, ["a", "b"])
      assert_eq(send(), 200)
      assert_eq(wire.last(), Some("a:first"))
      router.set_auto_failover(app, false)
      assert_eq(send(), 200)
      assert_eq(wire.last(), Some("b:second"))
    })
  })
}

///|
test "capacity is not a billing refusal" {
  let router = routing_test_router()
  router.active_routing_policies["codex"] = @routing.policy(
    policy_id="codex.limit",
    app_type="codex",
    revision=1,
    mode=Priority,
    concurrency_limits={ "provider-a": 1, "provider-b": 1 },
    configured_at_ms=1L,
  )
  for id in ["provider-a", "provider-b"] {
    router.increment_provider_inflight("codex", id)
  }
  assert_true(
    router.next_route("codex", "provider-a")
    is { "error": "moongate_no_provider_capacity", "direct": Null, .. },
  )
  assert_eq(router.select_providers("codex").error, Some(NoProviderCapacity))
}

///|
test "model search matches all observed aliases once, including legacy logs" {
  let stats = TrafficStats::new()
  for i in 0..<3 {
    stats.record_request_log(
      RequestLog::new(
        request_id=i.to_string(),
        provider_id="p",
        app_type="openclaw",
        request_model=if i == 0 { None } else { Some("chat-request") },
        model="chat-accounted",
        usage=TokenUsage::empty(),
        status_code=200,
        created_at=i + 100,
        data_source="proxy",
        route=if i == 0 {
          None
        } else {
          Some({ "sentModel": "chat-sent", "reportedModel": "chat-reported" })
        },
      ),
    )
  }
  for term in ["request", "SENT", "RePorTed"] {
    let filters = RequestLogFilters::new(model=Some(term))
    assert_true(
      stats.usage_logs_paginated_json(filters, page=1, page_size=1)
      is {
        "total": 2,
        "data": Array([{ "requestId": "1", "model": "chat-accounted", .. }]),
        ..
      },
    )
  }
  assert_true(
    stats.usage_logs_paginated_json(RequestLogFilters::new(model=Some("chat-")))
    is { "total": 3, .. },
  )
}

///|
test "preview never schedules a request and the trace names the branch actually taken" {
  let gate = Gateway::new(port=0)
  let router = gate.proxy.provider_router
  router.active_routing_policies["codex"] = @routing.policy(
    policy_id="codex.canary",
    app_type="codex",
    revision=1,
    mode=Priority,
    canary_traffic_basis_points=500,
    configured_at_ms=1L,
  )
  for _ in 0..<5 {
    ignore(router.next_route("codex", "codex-oauth"))
  }
  assert_true(router.routing_canary_counters.is_empty())
  assert_true(router.provider_inflight.is_empty())
  assert_true(router.routing_last_active_decisions.is_empty())
  let request = gate.usage.begin_request(1)
  ignore(request.bind_routing_session(gate.proxy, "codex", "session"))
  assert_eq(router.routing_canary_counters.get("codex"), Some(1))
  assert_eq(request.context.trace.get("reason"), Some(Json("selected")))
  assert_true(router.routing_last_active_decisions.is_empty())
  request.release_provider_permit_neutral(gate.proxy)
}

///|
async test "explicit queue priority survives store reload without rewriting the binding" {
  @fsx.with_temporary_directory("gate-order-XXXXXX", async fn(dir) {
    let path = @pathx.join(dir, "providers.json")
    let proxy = ProxyService::new("127.0.0.1", 15721)
    let router = proxy.provider_router
    for id in ["lunar", "solar"] {
      router.upsert_provider(
        ProviderRouteTarget::new(
          app_type="openclaw",
          provider_id=id,
          provider_name=id,
          api_format=Some("openai_chat"),
          api_key=Some("fixture"),
          base_url=Some("http://127.0.0.1:1/v1"),
        ),
      )
    }
    router.set_current_provider("openclaw", "lunar")
    router.set_failover_queue("openclaw", ["lunar", "solar"])
    router.set_auto_failover("openclaw", true)
    assert_true(
      router.update_providers_sort_order("openclaw", [
        { id: "solar", sort_index: 0, },
        { id: "lunar", sort_index: 1, },
      ]),
    )
    proxy.save_provider_store(path~)
    let restored = ProxyService::new("127.0.0.1", 15721)
    restored.load_provider_store(path~)
    let loaded = restored.provider_router
    assert_eq(loaded.current_provider_id("openclaw"), Some("lunar"))
    assert_true(
      loaded.next_route("openclaw", "lunar")
      is { "first": { "id": "solar", .. }, .. },
    )
    assert_eq(
      loaded.select_providers("openclaw").providers[0].provider_id,
      "solar",
    )
    loaded.set_auto_failover("openclaw", false)
    assert_eq(
      loaded.select_providers("openclaw").providers[0].provider_id,
      "lunar",
    )
  })
}
