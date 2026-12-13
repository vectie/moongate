///|
fn estimates() -> Unit raise {
  let h = harness()
  for count in ["totalRequests", "requestCount"] {
    let estimate = fn(n : Int32) {
      let data = parse("{\"totalCost\":\"0.000000\"}")
      data.set_with_string(count, 5)
      data.set_with_string("estimatedRequests", n)
      text(h.run("estimateSummary", args=[data]))
    }
    assert_eq(estimate(0), "Unavailable")
    has(estimate(2), ["(2/5)"])
    assert_eq(estimate(5), text(h.run("money", args=[arg("0.000000")])))
  }
}

///|
async fn cutoff() -> Unit {
  let record = row("mapped", more={
    "appType": "openclaw",
    "requestModel": "chat",
    "model": "v2",
    "route": { "sentModel": "forwarded", "reportedModel": "<V2>" },
  })
  let h = records([record])
  h.input("model", "V2")
  h.apply()
  has(field(child(h.get("request-log"), 0), "innerHTML"), [
    "forwarded",
    "Reported model: ",
    "&lt;V2&gt;",
    "Moon apps (shared)",
    date(prop(record, "createdAt")),
  ])
  assert_true(
    h
    .status()
    .has_suffix("As of " + date(prop(prop(h.snapshot(), "query"), "endDate"))),
  )
  has(h.output("PageCsv"), [date(prop(record, "createdAt"), utc=true)])
  assert_eq(
    text(
      h.run("modelMatchHint", args=[
        parse("{\"requestModel\":\"send\"}"),
        arg("send"),
        arg("SEND"),
      ]),
    ),
    "",
  )
}

///|
fn diagnosis() -> Unit raise {
  let h = harness()
  let source =
    #|{"requestId":"r","statusCode":200,"errorMessage":"upstream_error","providerName":"<local>","providerId":"B",
    #|"totalCostUsd":"0","requestModel":"asked","model":"reported","isStreaming":true,
    #|"route":{"workload":"tools","access":"oauth","format":"openai_responses","requestedEffort":"none","sentEffort":"high","explicitModel":true,
    #|"defaultModel":"default","sentModel":"forwarded","reportedModel":"reported","usageReported":true,"pricingKnown":true,
    #|"outcome":"upstream_error","firstEventMs":2,"raw":"DO-NOT-DISPLAY","roundKey":"DO-NOT-DISPLAY",
    #|"attempts":[{"providerId":"A","access":"api","billing":"plan","status":429,"raw":"DO-NOT-DISPLAY"},{"providerId":"B","access":"oauth","status":503}]}}
  let r = parse(source)
  let entry = parse(
    "{\"id\":\"r\",\"page\":0,\"query\":\"\",\"observedAt\":\"2026-10-01T12:00:00.000Z\"}",
  )
  entry.set_with_string("fields", h.run("requestSafeFields", args=[r]))
  let rows : FixedArray[Value] = [entry]
  let saved = text(
    h.run("serializeRequestReview", args=[
      arg(rows),
      parse("{\"summary\":\"\",\"notes\":[]}"),
    ]),
  )
  assert_eq(field(parse(saved), "schema"), "moongate.request-review.v3")
  let reopened = h.run("parseRequestReview", args=[arg(saved)])
  let facts = call(global("Object"), "fromEntries", [
    prop(at(prop(reopened, "observations"), 0), "fields"),
  ])
  assert_eq(field(facts, "Model outcome"), "upstream_error")
  assert_eq(field(facts, "Previous attempts"), "A api plan 429")
  assert_eq(field(facts, "Stage"), "stream")
  excludes(saved, ["DO-NOT-DISPLAY"])
  let markup = text(h.run("requestDetailMarkup", args=[r]))
  has(markup, [
    "Upstream failed", "none → high", "asked", "forwarded", "reported", "2 ms",
    "&lt;local&gt;",
  ])
  excludes(markup, ["DO-NOT-DISPLAY", "<local>", "upstream_error"])
  for access in ["acp", "oauth", "api"] {
    prop(r, "route").set_with_string("access", access)
    prop(r, "route").set_with_string("usageReported", access != "api")
    assert_eq(text(h.run("requestEstimate", args=[r])), "Unavailable")
  }
  assert_eq(
    text(h.run("requestResult", args=[parse("{\"statusCode\":200}")])),
    "Outcome unknown",
  )
  assert_eq(
    text(
      h.run("requestResult", args=[
        parse("{\"statusCode\":200,\"route\":{\"outcome\":\"tool_call\"}}"),
      ]),
    ),
    "Tool call returned",
  )
}

///|
async fn unopened() -> Unit {
  let h = harness(investigation=false)
  h.load()
  assert_true(h.state("CollectionUI").is_null())
  assert_true(prop(h.get("request-detail-panel"), "hidden").cast())
  h.get("request-investigation").set_with_string("open", true)
  ignore(h.run("renderRequestCollection"))
  assert_false(absent(h.state("CollectionUI")))
  for group in ["Comparison", "Subset"] {
    assert_true(prop(h.ui("section", group~), "hidden").cast())
  }
}

///|
async fn refused() -> Unit {
  let r = row("blocked", more={
    "providerId": "unknown",
    "providerName": "unknown",
    "statusCode": 503,
    "route": {
      "selectedProvider": "b",
      "selectedName": "<Solar>",
      "selectionError": "moongate_provider_quota_exhausted",
      "raw": "private",
    },
  })
  let h = records([r])
  h.apply()
  let detail = text(h.run("requestDetailMarkup", args=[r]))
  has(detail, ["&lt;Solar&gt;", "Not sent · Estimated limit reached"])
  excludes(detail, ["unknown", "Unavailable", "Forwarded model", "private"])
  has(h.output("PageCsv"), ["moongate_provider_quota_exhausted"])
  excludes(h.output("PageCsv"), ["private"])
  prop(r, "route").set_with_string("selectionError", "raw private error")
  excludes(json(h.run("requestEvidence", args=[r])), ["private"])
  h.input("match", "actual")
  h.input("provider", "Solar")
  assert_eq(field(h.run("readRequestQuery"), "providerName"), "Solar")
  h.apply(reset=true)
  assert_eq(field(h.get("request-match"), "value"), "related")
}

///|
fn page_index(path : String) -> Int32 {
  call(@js.globalThis, "Number", [arg(param(path, "page"))]).cast()
}

///|
async fn paging() -> Unit {
  let h = harness(probe=fn(path) {
    let p = page_index(path)
    page(
      FixedArray::makei(if p == 2 { 1 } else { 12 }, i => row("p\{p}-\{i}")),
      current=p,
      total=25,
    )
  })
  h.input("provider", "月 & \"quoted\"\nprovider")
  h.input("model", "=SUM(A1)")
  h.input("status", "500")
  h.apply()
  has(h.status(), ["Showing 1–12 of 25"])
  assert_true(h.disabled("prev"))
  h.input("provider", "not applied")
  h.turn_page()
  has(h.status(), ["Showing 13–24 of 25"])
  h.turn_page()
  has(h.status(), ["Showing 25–25 of 25"])
  assert_true(h.disabled("next"))
  h.turn_page()
  assert_eq(h.calls.length(), 3)
  for key in ["relatedProvider", "startDate", "endDate"] {
    for i in [1, 2] {
      assert_eq(param(h.calls[i], key), param(h.calls[0], key))
    }
  }
  h.apply()
  assert_eq(param(h.calls[3], "page"), "0")
  assert_eq(param(h.calls[3], "relatedProvider"), "not applied")
  h.apply(reset=true)
  assert_eq(param(h.calls[4], "page"), "0")
  for key in ["providerName", "model", "statusCode"] {
    assert_false(call(params(h.calls[4]), "has", [arg(key)]).cast())
  }
  h.input("status", "200junk")
  h.apply()
  assert_eq(h.calls.length(), 5)
  has(h.status(id="feedback"), ["100 to 599"])
}

///|
async fn finish(pending : Value, data : Value, op : Value) -> Unit {
  ignore(call(pending, "resolve", [data]))
  ignore(wait(op))
}

///|
async fn reversed() -> Unit {
  let pending = Array::makei(3, _ => deferred())
  let mut n = 0
  let h = harness(probe=fn(_) {
    n += 1
    prop(pending[n - 1], "promise")
  })
  let ops = ["A", "B", "A"].map(fn(model) {
    h.input("model", model)
    h.run("applyRequestFilters")
  })
  assert_true(h.run("requestPageCsv").is_null())
  for (i, id) in [(2, "new-A"), (1, "B"), (0, "old-A")] {
    finish(pending[i], page([row(id)]), ops[i])
  }
  assert_eq(h.ids(), ["new-A"])
  has(h.output("PageCsv"), ["new-A"])
  excludes(h.output("PageCsv"), ["old-A"])
}

///|
async fn details() -> Unit {
  let pending = Array::makei(4, _ => deferred())
  let mut n = 0
  let h = harness(probe=fn(path) {
    if path.contains("request-detail") {
      n += 1
      prop(pending[n - 1], "promise")
    } else {
      page([row("A"), row("B")])
    }
  })
  h.load()
  let ops = ["A", "B", "A"].map(id => h.pending(id))
  for
    (i, r) in [
      (2, row("A", more={ "model": "latest" })),
      (0, row("A", more={ "model": "obsolete" })),
      (1, row("B")),
    ] {
    finish(pending[i], ok(r), ops[i])
  }
  has(h.output("DetailReport"), ["Model: latest"])
  excludes(h.output("DetailReport"), ["obsolete"])
  let late = h.pending("B")
  h.apply(reset=true)
  finish(pending[3], ok(row("B")), late)
  assert_true(h.run("requestDetailReport").is_null())
  assert_eq(h.status(id="detail-id"), "No selection")
}

///|
async fn retry() -> Unit {
  let mut failed = false
  let mut mode = "wrong"
  let h = harness(probe=fn(path) {
    if path.contains("request-detail") {
      if mode == "fail" {
        failure()
      } else {
        ok(row(mode))
      }
    } else if failed {
      failure()
    } else {
      page([row("A")])
    }
  })
  h.load()
  h.select("A")
  assert_true(h.run("requestDetailReport").is_null())
  has(field(h.get("request-detail"), "innerHTML"), [
    "Selected request unavailable",
  ])
  mode = "fail"
  h.select("A")
  excludes(field(h.get("request-detail"), "innerHTML"), ["raw-secret-error"])
  mode = "A"
  h.select("A")
  has(h.output("DetailReport"), ["Request ID: A"])
  ignore(wait(h.run("ensureRequestExplorer")))
  has(h.output("DetailReport"), ["Request ID: A"])
  failed = true
  h.load()
  for name in ["requestPageCsv", "requestDetailReport"] {
    assert_true(h.run(name).is_null())
  }
  assert_eq(size(prop(h.get("request-log"), "children")), 0)
  has(h.status(id="feedback"), ["Retry"])
  excludes(h.status(id="feedback"), ["raw-secret-error"])
  failed = false
  h.load()
  assert_eq(h.ids(), ["A"])
}

///|
async fn shifted() -> Unit {
  let h = harness()
  h.load()
  has(h.status(), ["Showing 0–0 of 0"])
  assert_true(h.disabled("export-page"))
  h.ctx.set_with_string("requestPage", 4)
  h.ctx.set_with_string("safeGetJson", fn() {
    resolved(page([], current=4, total=2))
  })
  h.load()
  has(h.status(), ["Showing 0–0 of 2"])
  assert_false(h.disabled("prev"))
  assert_true(h.disabled("next"))
}

///|
fn special(id : String, model : String, latency : Json) -> Value {
  row(id, more={
    "providerName": "=SUM(1,2)\n\"月\"",
    "model": Json::string(model),
    "requestModel": "  @evil",
    "totalCostUsd": null,
    "latencyMs": latency,
    "apiKey": "secret-key",
    "prompt": "private-prompt",
    "errorMessage": "raw-error",
    "response": "private-response",
  })
}

///|
fn no_secrets(s : String) -> Unit raise {
  excludes(s, ["secret-key", "private-prompt", "raw-error", "private-response"])
}

///|
async fn exports() -> Unit {
  let r = special("special/路径", "<script>bad</script>", null)
  let h = records([r])
  h.load()
  let data = h.output("PageCsv")
  let parsed = csv(data)
  assert_eq(parsed.length(), 2)
  assert_eq(parsed[0].length(), parsed[1].length())
  assert_eq(cell(parsed, "Provider"), "'" + field(r, "providerName"))
  assert_eq(cell(parsed, "Request model"), "'" + field(r, "requestModel"))
  for label in ["Estimated cost USD", "Latency ms"] {
    assert_eq(cell(parsed, label), "Unavailable")
  }
  for
    prefix in [
      "=", "+", "-", "@", "\t", "\r", "\n", "  =", "\uFEFF+", "\u0000=", " \u0001+",
    ] {
    assert_true(
      text(h.run("requestCsvCell", args=[arg(prefix + "payload")])).has_prefix(
        "\"'",
      ),
    )
  }
  h.select("special/路径")
  let report = h.output("DetailReport")
  has(report, [
    "selected retained request",
    "Estimated usage cost, not a billing statement",
    field(r, "providerName"),
  ])
  let detail = field(h.get("request-detail"), "innerHTML")
  for value in [data, report, detail] {
    no_secrets(value)
  }
  excludes(detail, ["<script>"])
  has(detail, ["&lt;script&gt;"])
  for kind in ["page", "detail"] {
    ignore(h.run("downloadRequestExport", args=[arg(kind)]))
  }
  assert_eq(h.downloads, [
    "moongate-retained-page-1.csv", "moongate-selected-request.txt",
  ])
  assert_eq(h.download(0), "\uFEFF" + data)
  assert_eq(h.download(1), report)
  assert_eq(h.revocations.length(), 2)
  has(text(h.run("requestMeasure", args=[arg(0)])), ["zero or unavailable"])
}

///|
fn aggregate() -> Unit raise {
  let h = harness()
  h.input("provider", "narrow")
  h.input("model", "narrow")
  h.input("status", "500")
  h.get("usage-app").set_with_string("value", "codex")
  let query = parse(json(h.run("usageQueryParams")))
  assert_eq(field(query, "appType"), "codex")
  for key in ["providerName", "model", "statusCode"] {
    assert_false(@dom.own(query, key))
  }
}

///|
fn bars() -> Unit raise {
  let h = harness()
  ignore(
    h.run("renderTrends", args=[
      parse("[{\"totalTokens\":0},{\"totalTokens\":12}]"),
    ]),
  )
  let bars = h.get("usage-trends")
  has(field(child(bars, 0), "innerHTML"), ["height:0px"])
  has(field(child(bars, 1), "innerHTML"), ["height:118px"])
}

///|
async fn by_app() -> Unit {
  let data =
    #|[{"appType":"codex","summary":{"totalRequests":1,"totalCostUsd":"0.1"}},{"appType":"openclaw","summary":{"totalRequests":2}}]
  let h = harness(probe=fn(path) {
    ok(if path.contains("/summary/by-app") { parse(data) } else { obj() })
  })
  h.get("usage-app").set_with_string("value", "codex")
  h.ctx.set_with_string("probeData", fn(probe : Value, fallback : Value) {
    if prop(probe, "ok").cast() {
      prop(probe, "data")
    } else {
      fallback
    }
  })
  ignore(wait(h.run("loadUsageExplorer")))
  assert_eq(h.calls.length(), 5)
  let urls = h.calls.filter(path => path.contains("/summary/by-app"))
  assert_eq(param(urls[0], "appType"), "codex")
  let app = h.get("app-usage")
  assert_eq(size(prop(app, "children")), 1)
  let html = field(child(app, 0), "innerHTML")
  has(html, ["codex", "1 request<"])
  excludes(html, ["openclaw"])
}

///|
async fn tick() -> Unit {
  ignore(wait(call(@js.require("node:timers/promises"), "setImmediate", [])))
}

///|
async fn dashboard() -> Unit {
  let h = records([row("A")])
  script(h.ctx, "moongate.js")
  ignore(h.run("bindRequestEvents"))
  let mut prevented = false
  let submit = obj()
  submit.set_with_string("preventDefault", fn() { prevented = true })
  ignore(call(prop(h.get("request-filters"), "events"), "submit", [submit]))
  tick()
  assert_true(prevented)
  assert_eq(h.ids(), ["A"])
  let target = obj()
  target.set_with_string("closest", fn() {
    parse("{\"dataset\":{\"requestId\":\"A\"}}")
  })
  let e = obj()
  e.set_with_string("target", target)
  ignore(call(prop(h.get("request-log"), "events"), "click", [e]))
  tick()
  has(h.output("DetailReport"), ["Request ID: A"])
  click(h.get("request-export-page"))
  click(h.get("request-export-detail"))
  assert_eq(h.downloads.length(), 2)
  for id in ["prev", "next"] {
    assert_false(absent(prop(prop(h.get("request-" + id), "events"), "click")))
  }
  click(h.get("request-reset"))
  tick()
  assert_true(h.state("SelectedDetail").is_null())
}
