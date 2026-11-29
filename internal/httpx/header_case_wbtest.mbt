///|
test "incoming mixed-case headers retain lowercase lookup and exact values" {
  let source : Map[@http.CaseInsensitiveString, String] = {
    "Authorization": "Bearer local-fixture-token",
    "Content-Type": "application/json",
    "X-Custom-Header": "Unicode 月",
  }
  let headers = normalized_request_headers(source)
  assert_eq(headers.length(), 3)
  assert_eq(headers.get("authorization"), Some("Bearer local-fixture-token"))
  assert_eq(headers.get("content-type"), Some("application/json"))
  assert_eq(headers.get("x-custom-header"), Some("Unicode 月"))
  assert_false(headers.contains("Authorization"))
}
