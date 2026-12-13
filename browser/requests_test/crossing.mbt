///|
async fn fetch(base : String, path : String) -> Value {
  wait(fixture_request(base, path, global("undefined")))
}

///|
fn number(v : Value) -> Double {
  call(@js.globalThis, "Number", [v]).cast()
}

///|
fn str(v : Value) -> String {
  text(call(@js.globalThis, "String", [v]))
}

///|
fn measure(v : Value) -> String {
  if absent(v) {
    "Unavailable"
  } else if number(v) == 0.0 {
    str(v) + " (zero or unavailable)"
  } else {
    str(v)
  }
}

///|
fn expected(rows : Array[Value], q : Value) -> Array[Value] {
  let filtered = rows.filter(fn(r) {
    let created = number(prop(r, "createdAt"))
    for key in ["providerName", "model"] {
      if !field(r, key).to_lower().contains(field(q, key).to_lower()) {
        return false
      }
    }
    (field(q, "appType") == "" || field(q, "appType") == field(r, "appType")) &&
    (
      absent(prop(q, "statusCode")) ||
      str(prop(q, "statusCode")) == "" ||
      number(prop(q, "statusCode")) == number(prop(r, "statusCode"))
    ) &&
    (absent(prop(q, "startDate")) || created >= number(prop(q, "startDate"))) &&
    created <= number(prop(q, "endDate"))
  })
  filtered
  .mut_view()
  .stable_sort_by(fn(a, b) {
    let order = number(prop(b, "createdAt")).compare(
      number(prop(a, "createdAt")),
    )
    if order == 0 {
      field(b, "requestId").compare(field(a, "requestId"))
    } else {
      order
    }
  })
  filtered
}

///|
fn cells(r : Value) -> Array[String] {
  let out = [
    field(r, "requestId"),
    date(prop(r, "createdAt"), utc=true),
    field(r, "appType"),
    field(r, "providerId"),
    field(r, "providerName"),
    field(r, "model"),
    "'" + field(r, "requestModel"),
    "Unavailable",
    str(prop(r, "statusCode")),
    measure(prop(r, "totalCostUsd")),
  ]
  for
    key in [
      "inputTokens", "outputTokens", "cacheReadTokens", "cacheCreationTokens",
    ] {
    out.push(str(prop(r, key)))
  }
  for key in ["latencyMs", "firstTokenMs", "durationMs"] {
    out.push(measure(prop(r, key)))
  }
  out.push(str(prop(r, "isStreaming")))
  out.push(field(r, "dataSource"))
  for _ in 0..<9 {
    out.push("Unavailable")
  }
  out
}

///|
fn Harness::total(self : Harness) -> Int32 {
  prop(self.snapshot(), "total").cast()
}

///|
async fn Harness::check_page(self : Harness, rows : Array[Value]) -> Unit {
  let snapshot = self.snapshot()
  let page : Int32 = prop(snapshot, "page").cast()
  let found = expected(rows, prop(snapshot, "query"))
  let wanted = found[page * 12:((page + 1) * 12).min(found.length())].to_owned()
  assert_eq(self.ids(), wanted.map(r => field(r, "requestId")))
  assert_eq(self.total(), found.length())
  if wanted.is_empty() {
    assert_true(self.run("requestPageCsv").is_null())
    return
  }
  let parsed = csv(self.output("PageCsv"))
  assert_eq(parsed.length(), wanted.length() + 1)
  assert_eq(size(prop(self.get("request-log"), "children")), wanted.length())
  for index, r in wanted {
    assert_eq(parsed[index + 1][4:].to_owned(), cells(r))
    let id = field(r, "requestId")
    self.select(id)
    let detail = self.state("SelectedDetail")
    for
      key in [
        "requestId", "providerName", "model", "statusCode", "totalCostUsd",
      ] {
      assert_eq(json(prop(detail, key)), json(prop(r, key)))
    }
    has(self.output("DetailReport"), ["Request ID: " + id])
    excludes(self.output("DetailReport"), [
      "fixture-raw-error", "fixture-private-prompt",
    ])
  }
}

///|
async fn crossing() -> Unit {
  let base = env("MOONGATE_REQUEST_TEST_URL")
  let rows = items(
    prop(parse(read(env("MOONGATE_REQUEST_TEST_FIXTURE"))), "rows"),
  )
  let html = text(wait(call(fetch(base, "/ui/rabbita"), "text", [])))
  let served = obj()
  let pattern : Value = global("RegExp").new([
    "<script[^>]+src=\"([^\"]+)\"", "g",
  ])
  while true {
    let match_result = call(pattern, "exec", [arg(html)])
    if absent(match_result) {
      break
    }
    let path : String = match_result.get_with_index(1)
    guard path.has_prefix("/assets/") else { fail("Unexpected script URL") }
    let url : Value = global("URL").new([path, base])
    let name = field(url, "pathname")[8:].to_owned()
    let response = fetch(base, path)
    assert_eq(json(prop(response, "status")), "200")
    let bytes = wait(call(response, "arrayBuffer", []))
    let buffer = call(global("Buffer"), "from", [bytes])
    let source = @testhost.asset(name)
    assert_true(
      call(buffer, "equals", [call(global("Buffer"), "from", [arg(source)])]).cast(),
      msg=name,
    )
    served.set_with_string(name, text(call(buffer, "toString", [arg("utf8")])))
  }
  has(field(served, "moongate-usage.js"), ["\"requestPageCsv\""])
  has(field(served, "moongate.js"), ["ensureRequestExplorer"])
  let css = text(wait(call(fetch(base, "/assets/moongate.css"), "text", [])))
  assert_true(css == read(@testhost.root() + "/public/assets/moongate.css"))
  let h = harness(base~, served~)
  for
    name in [
      "app", "range", "provider", "model", "status", "prev", "next", "export-page",
      "export-detail",
    ] {
    has(html, ["id=\"request-" + name + "\""])
  }
  has(html, ["moongate-usage.js", "aggregate totals"])
  assert_eq(json(prop(fetch(base, "/usage/logs"), "status")), "401")
  h.load()
  h.check_page(rows)
  assert_eq(h.total(), 37)
  let all = Set::from_array(h.ids())
  let frozen = json(prop(h.snapshot(), "query"))
  while !h.disabled("next") {
    h.turn_page()
    h.check_page(rows)
    assert_eq(json(prop(h.snapshot(), "query")), frozen)
    for id in h.ids() {
      assert_false(all.contains(id))
      all.insert(id)
    }
  }
  assert_eq(all.length(), 37)
  has(h.status(), ["Showing 37–37 of 37"])
  h.turn_page(step=-1)
  h.check_page(rows)
  for
    (key, value) in [
      ("app", "claude"),
      ("match", "actual"),
      ("provider", "ALPHA"),
      ("model", "MOON"),
      ("status", "200"),
      ("range", "86400"),
    ] {
    h.input(key, value)
  }
  h.apply()
  h.check_page(rows)
  assert_true(h.total() > 0 && h.total() < 37)
  h.input("provider", "missing-provider")
  h.apply()
  h.check_page(rows)
  assert_eq(h.total(), 0)
  h.apply(reset=true)
  h.check_page(rows)
  assert_eq(h.total(), 37)
  h.input("range", "all")
  h.apply()
  h.check_page(rows)
  assert_eq(h.total(), 38)
  let directory = env("MOONGATE_REQUEST_EVIDENCE")
  if directory != "" {
    write(directory + "/displayed-page.csv", h.output("PageCsv"))
    write(directory + "/selected-request.txt", h.output("DetailReport"))
    let summary =
      #|{"cssBytesMatched":true,"everyScriptByteMatched":true,"executedServedCoreAndExplorer":true,"seededRows":39,"sevenDayRows":37,"allRetainedRowsBeforeFrozenEnd":38}
    let report = parse(summary)
    report.set_with_string("assets", call(global("Object"), "keys", [served]))
    write(directory + "/served-assets.json", json(report, pretty=true) + "\n")
  }
  println(
    "Native API → UI → selected detail → displayed-page CSV/report parity verified for 39 seeded rows, 37 within the frozen seven-day interval.",
  )
}
