///|
async fn fetch(base : String, path : String) -> Value {
  wait(fixture_request(base, path, global("undefined")))
}

///|
async fn crossing() -> Unit {
  let base = env("MOONGATE_COHORT_TEST_URL")
  let fixture = parse(read(env("MOONGATE_COHORT_TEST_FIXTURE")))
  let end : Int32 = fixture.get_with_string("end")
  let html = text(wait(call(fetch(base, "/ui/rabbita"), "text", [])))
  assert_true(html.contains("id=\"cohort-report\""))
  let served = obj()
  let pattern : Value = global("RegExp").new([
    "<script[^>]+src=\"([^\"]+)\"", "g",
  ])
  while true {
    let found = call(pattern, "exec", [arg(html)])
    if absent(found) {
      break
    }
    let path : String = found.get_with_index(1)
    guard path.has_prefix("/assets/") else { fail("Unexpected asset path") }
    let url : Value = global("URL").new([path, base])
    let name = text(prop(url, "pathname"))[8:].to_owned()
    let response = fetch(base, path)
    assert_eq(json(prop(response, "status")), "200")
    let bytes = text(wait(call(response, "text", [])))
    assert_true(bytes == asset(name), msg=name)
    served.set_with_string(name, bytes)
  }
  let path = "/operations/cohort-snapshot?appType=codex&streaming=all&period=24h&end=\{end}"
  let unauthorized = fetch(base, path)
  assert_eq(json(prop(unauthorized, "status")), "401")
  let h = harness(base~, now=end, served~)
  h.set("app", "codex")
  ignore(wait(h.capture()))
  let data = h.snapshot()
  guard !absent(data) else {
    fail(text(prop(h.element("status"), "textContent")))
  }
  assert_eq(json(prop(data, "proxy_interval_rows")), "30")
  assert_eq(json(prop(data, "missing_request_model_unclassified")), "1")
  assert_eq(json(prop(data, "imported_excluded")), "1")
  h.set("a-model", "request-moon")
  ignore(call(h.context, "renderCohortComparison", []))
  h.set("b-provider", "provider-a")
  h.change("b-provider")
  let report = text(h.report())
  for
    part in [
      "A: provider ID \"provider-A\"; explicit request model \"request-moon\"\nRequests: 27; successful 2xx without recorded error: 23",
      "Status proportions: 2xx 24/27 (88.9%); 4xx 1/27 (3.7%); 5xx 1/27 (3.7%); other 1/27 (3.7%)",
      "Successful elapsed latency: n=22; p50 100, p95 190, p99 200 ms", "First accepted stream event: n=20; p50 10, p95 19, p99 20 ms",
      "First-event coverage: 20/23 (87.0%)", "B: provider ID \"provider-a\"; explicit request model \"request-moon\"\nRequests: 1",
    ] {
    assert_true(report.contains(part), msg=part)
  }
  for marker in ["secret-", "private-request", "failed-request-model"] {
    assert_false((report + json(data)).contains(marker))
  }
  assert_eq(text(prop(h.element("report"), "textContent")), report)
  h.download()
  assert_eq(text(wait(call(h.blobs[0], "text", []))), report + "\n")
  let headers = obj()
  headers.set_with_string(
    "X-MoonGate-Control-Token",
    wait(call(h.context, "acquireControlToken", [])),
  )
  let options = obj()
  options.set_with_string("headers", headers)
  let response = wait(fixture_request(base, path, options))
  assert_eq(
    text(call(prop(response, "headers"), "get", [arg("cache-control")])),
    "no-store",
  )
  let snapshot = wait(call(response, "json", []))
  ignore(
    call(@js.require("node:assert/strict"), "deepEqual", [
      prop(snapshot, "cohorts"),
      prop(prop(fixture, "expected"), "cohorts"),
    ]),
  )
  let out = env("MOONGATE_COHORT_EVIDENCE")
  if out != "" {
    write(out + "/displayed-comparison.txt", report + "\n")
    write(out + "/native-snapshot.json", json(snapshot, pretty=true) + "\n")
    write(out + "/generated-dashboard.html", html)
    let summary = parse(
      "{\"bytesMatched\":true,\"executed\":[\"moongate-core.js\",\"moongate-cohorts.js\"],\"unauthorizedStatus\":401,\"exactReportExportParity\":true}",
    )
    summary.set_with_string("assets", call(global("Object"), "keys", [served]))
    write(out + "/served-assets.json", json(summary, pretty=true) + "\n")
  }
}
