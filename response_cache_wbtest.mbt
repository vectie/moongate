///|
test "semantic response cache reuses stable versioned queries and invalidates on data_version change or volatile policy" {
  let cache = SemanticResponseCache::new()
  assert_false(
    cache.put(
      "deepseek-v4.1-flash-1214",
      "today close price",
      "volatile",
      "2026-12-25",
      "100.0",
      now_ms=1000L,
    ),
  )
  assert_true(
    cache.put(
      "deepseek-v4.1-flash-1214",
      "  Explain   MoonBook  recall  rules ",
      "stable",
      "docs-v1",
      "cached-answer",
      now_ms=1000L,
      ttl_ms=60_000L,
    ),
  )
  // Normalized hit
  assert_eq(
    cache.get(
      "deepseek-v4.1-flash-1214",
      "explain moonbook recall rules",
      "stable",
      "docs-v1",
      now_ms=5000L,
    ),
    Some("cached-answer"),
  )
  assert_eq(cache.hits, 1)
  // Data version changed -> automatic invalidation
  assert_eq(
    cache.get(
      "deepseek-v4.1-flash-1214",
      "explain moonbook recall rules",
      "stable",
      "docs-v2",
      now_ms=6000L,
    ),
    None,
  )
  assert_eq(cache.invalidations, 1)
}
