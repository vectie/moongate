///|
/// Dynamic quality/latency/cost model router with hard per-task cost budget
/// enforcement (`moongate.task-budget-router.v1`).

///|
#derive(Eq, Debug)
pub(all) struct ModelRouteCandidate {
  model_id : String
  healthy : Bool
  quality_score : Double
  p95_latency_ms : Int32
  cost_per_1k_input_usd : Double
  cost_per_1k_output_usd : Double
}

///|
#derive(Eq, Debug)
pub(all) struct TaskBudgetPolicy {
  min_quality_score : Double
  max_p95_latency_ms : Int32
  max_task_cost_usd : Double
  spent_usd : Double
  estimated_input_tokens : Int32
  estimated_output_tokens : Int32
}

///|
#derive(Eq, Debug)
pub(all) struct ModelRouteDecision {
  selected_model : String
  estimated_turn_cost_usd : Double
  remaining_budget_usd : Double
  fallback_models : Array[String]
  reason : String
}

///|
pub fn estimate_turn_cost_usd(
  candidate : ModelRouteCandidate,
  input_tokens : Int32,
  output_tokens : Int32,
) -> Double {
  input_tokens.to_double() / 1000.0 * candidate.cost_per_1k_input_usd +
  output_tokens.to_double() / 1000.0 * candidate.cost_per_1k_output_usd
}

///|
pub fn select_model_within_task_budget(
  candidates : Array[ModelRouteCandidate],
  policy : TaskBudgetPolicy,
) -> Result[ModelRouteDecision, String] {
  let remaining = policy.max_task_cost_usd - policy.spent_usd
  if remaining <= 0.0 {
    return Err("task cost budget exhausted")
  }
  let eligible : Array[(ModelRouteCandidate, Double)] = []
  for c in candidates {
    if !c.healthy {
      continue
    }
    if c.quality_score < policy.min_quality_score {
      continue
    }
    if policy.max_p95_latency_ms > 0 &&
      c.p95_latency_ms > policy.max_p95_latency_ms {
      continue
    }
    let cost = estimate_turn_cost_usd(
      c,
      policy.estimated_input_tokens,
      policy.estimated_output_tokens,
    )
    if cost <= remaining {
      eligible.push((c, cost))
    }
  }
  if eligible.is_empty() {
    return Err(
      "no healthy model satisfies quality, latency, and budget constraints",
    )
  }
  // Rank by highest quality first, then lowest cost, then lowest latency.
  eligible.sort_by((a, b) => {
    if a.0.quality_score > b.0.quality_score {
      -1
    } else if a.0.quality_score < b.0.quality_score {
      1
    } else if a.1 < b.1 {
      -1
    } else if a.1 > b.1 {
      1
    } else if a.0.p95_latency_ms < b.0.p95_latency_ms {
      -1
    } else if a.0.p95_latency_ms > b.0.p95_latency_ms {
      1
    } else {
      0
    }
  })
  let primary = eligible[0]
  let fallbacks : Array[String] = []
  for i in 1..<eligible.length() {
    fallbacks.push(eligible[i].0.model_id)
  }
  Ok({
    selected_model: primary.0.model_id,
    estimated_turn_cost_usd: primary.1,
    remaining_budget_usd: remaining - primary.1,
    fallback_models: fallbacks,
    reason: "selected highest-quality healthy model within task budget and latency SLO",
  })
}
