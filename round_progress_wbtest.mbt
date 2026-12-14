///|
async test "round evidence is opt-in, request scoped and body-free" {
  let usage = Gateway::new(port=0).usage
  let id = "11111111-1234-4000-8111-123456789012"
  let req = usage.begin_request(3)
  req.track_round("openclaw", Some(id), evidence="abc")
  assert_eq(
    req.context.trace.get("requestSha256"),
    Some(
      Json("ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad"),
    ),
  )
  for app in ["openclaw", "other"] {
    let duplicate = usage.begin_request(3)
    duplicate.track_round(app, Some(id), evidence="abc")
    assert_false(duplicate.context.trace.contains("requestSha256"))
  }
  req.detach_round()
  let plain = usage.begin_request(3)
  plain.track_round("openclaw", Some(id))
  assert_false(plain.context.trace.contains("requestSha256"))
  plain.detach_round()
}

///|
async test "two calls with the same model have disjoint progress, cancellation and outcome" {
  let gateway = Gateway::new(port=0)
  let usage = gateway.usage
  let stats = usage.stats
  let a = "11111111-1234-4000-8111-123456789012"
  let b = "22222222-1234-4000-8111-123456789012"
  fn begin(id : String) -> UsageRequest {
    let req = usage.begin_request(1)
    req.record_request_context("openclaw", "m")
    req.track_round("openclaw", Some(id))
    req.note_input({ "model": "m" })
    req
  }
  let slow = begin(a)
  assert_eq(stats.round_state(a), "received")
  ignore(slow.note_outbound({ "model": "m" }, "chat"))
  let fast = begin(b)
  fast.context.progress.first_output_ms = Some(9)
  assert_eq(stats.round_state(a), "waiting")
  assert_eq(stats.round_state(b), "forwarding")
  fast.context.progress.outcome = Completed
  fast.settle_model(
    gateway.proxy,
    Some(
      TokenUsage::new(input_tokens=1, output_tokens=2, message_id=Some("dedup")),
    ),
    1,
  )
  fast.detach_round()
  assert_eq(stats.round_state(b), "completed")
  assert_eq(stats.round_state(a), "waiting")
  slow.context.progress.outcome = Cancelled
  slow.settle_model(gateway.proxy, None, 0)
  slow.detach_round()
  assert_eq(stats.round_state(a), "cancelled")
  assert_eq(stats.round_state("no-match"), "unobserved")
  assert_true(stats.live_rounds.is_empty())
  assert_eq(stats.request_logs.length(), 2)
}
