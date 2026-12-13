///|
test "percentiles need an exact sample count and null metrics for empty samples" {
  let raw = Value::from_json_string(
    "{\"sample_count\":0,\"p50_ms\":null,\"p95_ms\":null,\"p99_ms\":null,\"raw\":\"secret\"}",
  )
  let result = percentiles(raw)
  assert_true(prop(result, "raw").is_undefined())
  assert_eq(
    percentile_line(result),
    "n=0; p50 unavailable, p95 unavailable, p99 unavailable ms (nearest rank)",
  )
  raw.set_with_string("p50_ms", 0)
  assert_true((Some(percentiles(raw)) catch { _ => None }) is None)
  raw.set_with_string("sample_count", 1)
  assert_true((Some(percentiles(raw)) catch { _ => None }) is None)
  assert_true((Some(cardinal(arg(-1))) catch { _ => None }) is None)
  assert_true((Some(cardinal(arg(1.5))) catch { _ => None }) is None)
  assert_true(
    (Some(cardinal(arg(9007199254740992.0))) catch { _ => None }) is None,
  )
}

///|
test "status proportions preserve empty samples and fractional percentages" {
  assert_eq(rate(0.0, 0.0), "unavailable (0 requests)")
  assert_eq(rate(2.0, 3.0), "2/3 (66.7%)")
  assert_eq(rate(1.0, 2.0), "1/2 (50.0%)")
}
