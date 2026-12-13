///|
fn Harness::comparison(self : Harness, key : String) -> Value {
  self.ui(key, group="Comparison")
}

///|
fn Harness::pair(self : Harness, a : String, b : String) -> Unit {
  change(self.comparison("baseline"), a)
  change(self.comparison("candidate"), b)
}

///|
fn children(node : Value) -> Array[Value] {
  items(prop(node, "children"))
}

///|
fn content(node : Value) -> String {
  field(node, "textContent")
}

///|
fn value(node : Value) -> String {
  field(node, "value")
}

///|
fn Harness::rows(self : Harness) -> Array[Array[String]] {
  children(self.comparison("body")).map(r => children(r).map(content))
}

///|
fn Harness::find(self : Harness, label : String) -> Array[String] {
  for cells in self.rows() {
    if cells[0] == label {
      return cells
    }
  }
  []
}

///|
fn check(node : Value, on : Bool) -> Unit {
  node.set_with_string("checked", on)
  event(node, "change")
}

///|
fn Harness::selected(self : Harness, a : String, b : String) -> Unit raise {
  assert_eq(value(self.comparison("baseline")), a)
  assert_eq(value(self.comparison("candidate")), b)
}

///|
async fn compare_pages() -> Unit {
  let failed = row("failed-1", more={
    "statusCode": 503,
    "model": "moon-large",
    "requestModel": "moon",
    "inputTokens": 100,
    "outputTokens": 0,
    "totalCostUsd": null,
    "latencyMs": 900,
  })
  let recovered = row("success-2", more={
    "statusCode": 200,
    "model": "moon-small",
    "requestModel": "moon",
    "inputTokens": 140,
    "outputTokens": 20,
    "totalCostUsd": "0.002",
    "latencyMs": 300,
  })
  let h = paged(failed, recovered)
  h.load()
  assert_true(disabled(h.comparison("baseline")))
  h.capture("failed-1")
  h.turn_page()
  h.capture("success-2")
  assert_true(h.rows().is_empty())
  let original = json(h.state("Collection"))
  let count = h.calls.length()
  h.pair("failed-1", "success-2")
  assert_eq(h.find("HTTP status"), [
    "HTTP status", "503", "200", "Different displayed value", "Not a numeric measure",
  ])
  assert_eq(h.find("Model")[:4].to_owned(), [
    "Model", "moon-large", "moon-small", "Different displayed value",
  ])
  for
    (key, label) in [
      ("Latency ms", "-600 ms (approx.)"),
      ("Input tokens", "+40 tokens"),
      ("Output tokens", "+20 tokens"),
      ("Estimated cost USD", "Unavailable"),
    ] {
    assert_eq(h.find(key)[4], label)
  }
  assert_true(h.find("Request model").is_empty())
  has(content(h.comparison("context")), [
    "Baseline: failed-1\nObserved UTC: " +
    field(h.kept(0), "observedAt") +
    "\nSource page: 1",
    "Candidate: success-2\nObserved UTC: " +
    field(h.kept(1), "observedAt") +
    "\nSource page: 2",
    "App: all; Related requests: any",
  ])
  has(content(h.comparison("status")), ["kept observations, not a live refresh"])
  click(h.comparison("swap"))
  assert_eq(h.find("Latency ms")[4], "+600 ms (approx.)")
  assert_eq(h.find("Input tokens")[4], "-40 tokens")
  check(h.comparison("differences"), false)
  assert_eq(h.rows().length(), 28)
  assert_eq(h.find("Request model")[3], "Same displayed value")
  assert_eq(h.calls.length(), count)
  assert_eq(json(h.state("Collection")), original)
  h.input("status", "503")
  h.apply()
  has(content(h.comparison("context")), ["Baseline: success-2"])
  h.selected("success-2", "failed-1")
  assert_eq(
    children(h.ui("section"))
    .filter(n => field(n, "id") == "request-comparison")
    .length(),
    1,
  )
}

///|
async fn measures() -> Unit {
  let a = row("A", more={
    "totalCostUsd": "0.001",
    "latencyMs": 0,
    "firstTokenMs": null,
    "durationMs": 100,
    "inputTokens": null,
    "outputTokens": 0,
    "cacheReadTokens": -1,
    "cacheCreationTokens": "unsafe",
  })
  let b = row("B", more={
    "totalCostUsd": "0.003",
    "latencyMs": 1,
    "firstTokenMs": 0,
    "durationMs": 150,
    "inputTokens": 100,
    "outputTokens": 0,
    "cacheReadTokens": 2,
    "cacheCreationTokens": "unsafe",
  })
  let h = kept(rows=[a, b])
  h.pair("A", "B")
  for
    label in [
      "Input tokens", "Latency ms", "First token ms", "Cache read tokens", "Cache write tokens",
    ] {
    assert_eq(h.find(label)[3], "Not comparable")
    assert_eq(h.find(label)[4], "Unavailable")
  }
  assert_eq(h.find("Estimated cost USD")[4], "+0.002 USD estimated (approx.)")
  assert_eq(h.find("Duration ms")[4], "+50 ms (approx.)")
  assert_true(h.find("Output tokens").is_empty())
  check(h.comparison("differences"), false)
  assert_eq(h.find("Output tokens")[4], "0 tokens")
  h.remove("B")
  b.set_with_string("totalCostUsd", 0)
  b.set_with_string("durationMs", 0)
  h.ctx.set_with_string("requestSelectedDetail", b)
  assert_true(h.keep())
  h.pair("A", "B")
  for key in ["Estimated cost USD", "Duration ms"] {
    assert_eq(h.find(key)[4], "Unavailable")
  }
}

///|
async fn recapture() -> Unit {
  let h = kept(rows=[row("A"), row("B"), row("C")])
  h.pair("A", "A")
  assert_true(h.rows().is_empty())
  assert_true(disabled(h.comparison("swap")))
  has(content(h.comparison("status")), ["two different kept request IDs"])
  h.pair("A", "B")
  h.remove("A")
  h.selected("", "B")
  assert_true(h.rows().is_empty())
  assert_eq(content(h.comparison("context")), "")
  h.capture("A")
  assert_eq(value(h.comparison("baseline")), "")
  h.pair("A", "B")
  click(h.comparison("clear"))
  assert_eq(h.count(), 3)
  assert_true(h.rows().is_empty())
  h.pair("A", "B")
  ignore(h.run("clearRequestCollection"))
  assert_true(disabled(h.comparison("baseline")))
  assert_true(h.rows().is_empty())
  assert_eq(
    text(h.state("ComparisonBaseline")) + text(h.state("ComparisonCandidate")),
    "",
  )
}

///|
async fn compare_failed() -> Unit {
  let a = row("A", more={ "latencyMs": 100 })
  let b = row("B", more={ "latencyMs": 300 })
  let h = kept(rows=[a, b])
  h.pair("A", "B")
  let original = h.rows()
  b.set_with_string("latencyMs", 500)
  h.capture("B")
  assert_eq(h.rows(), original)
  has(h.message(), ["different metadata"])
  let pending = deferred()
  h.ctx.set_with_string("safeGetJson", fn() { prop(pending, "promise") })
  let reload = h.run("loadRequestExplorer")
  assert_eq(h.rows(), original)
  assert_true(disabled(h.ui("keep")))
  finish(pending, failure(), reload)
  assert_eq(h.rows(), original)
  has(content(h.comparison("status")), ["kept observations, not a live refresh"])
}

///|
async fn literals() -> Unit {
  let name = "<script>月 & \"quoted\"</script>\n=SUM(A1)"
  let a = row("=A", more={
    "providerName": Json::string(name),
    "requestModel": Json::string(name),
    "prompt": "private-prompt",
    "response": "private-response",
    "apiKey": "secret-key",
    "errorMessage": "raw-error",
  })
  let b = row("B", more={
    "providerName": "different",
    "inputTokens": "Infinity",
    "outputTokens": 9007199254740992.0,
  })
  let h = kept(rows=[a, b])
  h.pair("=A", "B")
  assert_eq(h.find("Provider")[1], name)
  for r in children(h.comparison("body")) {
    for c in children(r) {
      assert_eq(field(c, "innerHTML"), "")
    }
  }
  assert_true(content(child(h.comparison("baseline"), 1)).has_prefix("=A"))
  no_secrets(
    h.rows().map(cells => cells.join(" ")).join(" ") +
    content(h.comparison("context")),
  )
  for label in ["Input tokens", "Output tokens"] {
    assert_eq(h.find(label)[4], "Unavailable")
  }
  for s in ["9007199254740990.5", "1e3"] {
    assert_true(
      h.run("requestComparisonNumber", args=[arg(s), arg("count")]).is_null(),
    )
  }
  assert_true(h.downloads.is_empty())
}
