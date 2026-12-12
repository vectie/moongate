///|
fn limited_provider(id : String, mode : String) -> ProviderRouteTarget {
  ProviderRouteTarget::new(
    app_type="codex",
    provider_id=id,
    provider_name=id,
    provider_type=Some("openai"),
    api_key=Some("fixture"),
    base_url=Some("https://example.invalid"),
    settings_config=Some({
      "limitDailyUsd": "1",
      "limitMonthlyUsd": "1",
      "limitMode": mode,
    }),
    origin="user",
  )
}

///|
fn TrafficStats::record_budget_sample(
  self : TrafficStats,
  provider : String,
  amount : String,
  at : Int32,
) -> Unit {
  self.record_request_log(
    RequestLog::new(
      request_id=generate_request_log_id(),
      provider_id=provider,
      app_type="codex",
      model="fixture",
      usage=TokenUsage::empty(),
      status_code=200,
      total_cost_usd=amount,
      created_at=at,
    ),
  )
}

///|
async test "ordinary and policy routes respect a stop after 501 rows and reload" {
  let gate = Gateway::new(port=0)
  let router = gate.proxy.provider_router
  let stats = gate.usage.stats
  let now = trend_now_seconds()
  for id in ["a", "b"] {
    gate.proxy.add_provider_target("codex", limited_provider(id, "stop"), true)
    router.record_provider_health_success(id, "codex", "test")
  }
  router.set_current_provider("codex", "a")
  router.set_failover_queue("codex", ["a", "b"])
  router.set_auto_failover("codex", true)
  let policy = router
    .configure_routing_policy(
      app_type="codex",
      policy_id="codex.balance",
      mode=LeastInflight,
      weights={},
      concurrency_limits={},
      minimum_shadow_decisions=2,
      minimum_shadow_window_ms=0L,
      canary_traffic_basis_points=2500,
      configured_at_ms=1L,
    )
    .unwrap()
  stats.record_budget_sample("a", "1", now)
  for i in 1..<=500 {
    stats.record_budget_sample("b", "0", now)
    if i >= 498 {
      assert_eq(router.select_providers("codex").providers[0].provider_id, "b")
      assert_eq(
        router.select_with_routing_policy(policy, @async.now().to_int()).providers[0].provider_id,
        "b",
      )
    }
  }
  assert_true(stats.usage_summary_json() is { "totalCost": "1.000000", .. })
  router.set_auto_failover("codex", false)
  assert_true(
    router.select_providers("codex").error is Some(ProviderQuotaExhausted),
  )
  @fsx.with_temporary_directory("gate-limits-XXXXXX", dir => {
    let path = dir + "/providers.json"
    gate.proxy.save_provider_store(path~)
    stats.enable_persistent_store(storage_dir=dir)
    stats.save_persistent_store()
    let fresh = Gateway::new(port=0)
    fresh.proxy.load_provider_store(path~)
    fresh.usage.stats.load_persistent_store(storage_dir=dir)
    assert_true(
      fresh.proxy.provider_router.select_providers("codex").error
      is Some(ProviderQuotaExhausted),
    )
  })
  router.upsert_provider(limited_provider("a", "warn"))
  assert_eq(router.select_providers("codex").providers[0].provider_id, "a")
  router.upsert_provider(
    ProviderRouteTarget::new(
      app_type="codex",
      provider_id="a",
      provider_name="a",
    ),
  )
  assert_eq(router.select_providers("codex").providers[0].provider_id, "a")
  assert_eq(router.provider_limit_monitor_counts(), (1, 0))
}

///|
test "budget cache spans local days, rolls at month boundary and ignores a removed limit" {
  let stats = TrafficStats::new()
  let now = trend_local_day_start_ts(1736900000)
  stats.record_budget_sample("a", "1.20", now)
  assert_eq(stats.spend("codex", "a", now).daily, 1200000000L)
  stats.record_budget_sample("a", "0.30", now)
  assert_eq(stats.spend("codex", "a", now).daily, 1500000000L)
  ignore(stats.rollup_request_logs_before(now + 1))
  let next = stats.spend("codex", "a", now + TREND_DAY_SECONDS)
  assert_eq(next.daily, 0L)
  assert_eq(next.monthly, 1500000000L)
  assert_eq(stats.spend("codex", "a", now + 32 * TREND_DAY_SECONDS).monthly, 0L)
}
