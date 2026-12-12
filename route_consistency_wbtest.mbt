///|
test "fallback is one completed request, not a recovered primary or a policy failure" {
  let router = ProviderRouter::new()
  let stats = router.stats
  let a = limited_provider("a", "stop")
  router.upsert_provider(a)
  router.upsert_provider(limited_provider("b", "warn"))
  fn add(id : String, attempts : Array[Json]) {
    stats.record_request_log(
      RequestLog::new(
        request_id=generate_request_log_id(),
        provider_id=id,
        app_type="codex",
        model="m",
        request_model=Some("m"),
        usage=TokenUsage::empty(),
        status_code=200,
        route=Some({
          "workload": "chat",
          "selectedProvider": "a",
          "attempts": Json::array(attempts),
          "outcome": "completed",
        }),
      ),
    )
  }
  fn view() -> Json {
    stats.route_activity("codex", "a", router=Some(router))
  }
  add("b", [])
  assert_true(view() is { "degraded": Array([]), .. })
  add("b", [{ "providerId": "a", "status": 429, "model": "m" }])
  assert_true(
    view()
    is {
      "latest": { "providerId": "b", "success": true, .. },
      "degraded": Array([{ "status": 429, .. }]),
      ..
    },
  )
  assert_eq(stats.request_logs.length(), 2)
  add("a", [])
  assert_true(view() is { "degraded": Array([]), .. })
  assert_true(a.same_route({ ..a, provider_name: "new", }))
  assert_false(a.same_route({ ..a, api_key: Some("other"), }))
  router.upsert_provider({ ..a, revision: Some("next"), })
  assert_true(view() is { "latest": Null, "historical": true, .. })
}
