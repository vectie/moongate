///|
test "task budget router picks best healthy model under cost and latency caps with failover list" {
  let candidates : Array[ModelRouteCandidate] = [
    {
      model_id: "expensive-frontier",
      healthy: true,
      quality_score: 0.98,
      p95_latency_ms: 4000,
      cost_per_1k_input_usd: 0.05,
      cost_per_1k_output_usd: 0.15,
    },
    {
      model_id: "deepseek-v4.1-flash-1214",
      healthy: true,
      quality_score: 0.91,
      p95_latency_ms: 1200,
      cost_per_1k_input_usd: 0.001,
      cost_per_1k_output_usd: 0.002,
    },
    {
      model_id: "glm-5.3.flash",
      healthy: false,
      quality_score: 0.90,
      p95_latency_ms: 900,
      cost_per_1k_input_usd: 0.001,
      cost_per_1k_output_usd: 0.002,
    },
    {
      model_id: "local-backup",
      healthy: true,
      quality_score: 0.84,
      p95_latency_ms: 800,
      cost_per_1k_input_usd: 0.0,
      cost_per_1k_output_usd: 0.0,
    },
  ]
  let decision = select_model_within_task_budget(candidates, {
    min_quality_score: 0.80,
    max_p95_latency_ms: 3000,
    max_task_cost_usd: 0.05,
    spent_usd: 0.01,
    estimated_input_tokens: 10000,
    estimated_output_tokens: 1000,
  }).unwrap()
  assert_eq(decision.selected_model, "deepseek-v4.1-flash-1214")
  assert_eq(decision.fallback_models, ["local-backup"])
  // Exhausted budget must reject
  assert_true(
    select_model_within_task_budget(candidates, {
      min_quality_score: 0.80,
      max_p95_latency_ms: 3000,
      max_task_cost_usd: 0.05,
      spent_usd: 0.05,
      estimated_input_tokens: 1000,
      estimated_output_tokens: 100,
    })
    is Err(_),
  )
}
