///|
fn empty() -> Harness {
  let h = harness(probe=_ => failure())
  ignore(h.run("renderRequestCollection"))
  h
}

///|
fn Harness::review(self : Harness) -> String {
  self.output("ReviewJson")
}

///|
fn Harness::notice(self : Harness) -> String {
  text(self.state("ReviewMessage"))
}

///|
fn Harness::choose(self : Harness, file : Value) -> Value {
  let event = parse("{\"target\":{\"value\":\"chosen.json\"}}")
  let files : FixedArray[Value] = [file]
  prop(event, "target").set_with_string("files", files)
  call(prop(self.ui("picker"), "events"), "change", [event])
}

///|
fn blob(data : String) -> Value {
  let parts : FixedArray[String] = [data]
  global("Blob").new([arg(parts)])
}

///|
fn file(n : Int32, read : () -> Value) -> Value {
  let f = obj()
  f.set_with_string("size", n)
  f.set_with_string("text", read)
  f
}

///|
async fn Harness::stage(self : Harness, data : String) -> Unit {
  ignore(wait(self.choose(blob(data))))
}

///|
async fn Harness::open(self : Harness, data : Value) -> Unit {
  ignore(wait(self.choose(data)))
  self.press("openReview")
}

///|
async fn reopen(data : Value) -> Harness {
  let h = empty()
  h.open(data)
  h
}

///|
fn Harness::fields(self : Harness) -> Array[String] {
  items(self.state("Collection")).map(r => json(prop(r, "fields")))
}

///|
async fn saved_download() -> Unit {
  let a = row("failed/路径", more={
    "statusCode": 503,
    "providerName": "<script>月</script>\n=SUM(A1)",
    "latencyMs": 0,
    "totalCostUsd": null,
    "apiKey": "secret-key",
    "prompt": "private-prompt",
    "response": "private-response",
    "errorMessage": "private-error",
  })
  let b = row("success", more={
    "inputTokens": 140,
    "latencyMs": 200,
    "totalCostUsd": "0.003",
  })
  let source = paged(a, b)
  source.input("provider", "月 \"review\"")
  source.load()
  source.capture("failed/路径")
  source.turn_page()
  source.capture("success")
  source.pair("failed/路径", "success")
  check(source.comparison("differences"), false)
  let original = source.rows()
  let entries = json(source.state("Collection"))
  source.press("saveReview")
  assert_eq(source.downloads[0], "moongate-request-review.json")
  let saved = source.download(0)
  no_secrets(saved)
  excludes(saved, ["private-error"])
  assert_eq(field(parse(saved), "schema"), "moongate.request-review.v1")
  let h = empty()
  h.stage(saved)
  assert_eq(h.count(), 0)
  has(content(h.ui("reviewStatus")), ["2 observations ready", "unverified"])
  assert_false(disabled(h.ui("openReview")))
  h.press("openReview")
  assert_eq(h.rows(), original)
  assert_false(prop(h.comparison("differences"), "checked").cast())
  let imported = parse(json(h.state("Collection")))
  for entry in items(imported) {
    ignore(
      call(global("Reflect"), "deleteProperty", [entry, arg("fromReviewFile")]),
    )
  }
  assert_eq(json(imported), entries)
  assert_eq(h.review(), saved)
  has(content(h.comparison("context")), [
    "Source page: 1", "Source page: 2", "Local review file (unverified; not refreshed)",
  ])
  assert_eq(field(h.list(0), "innerHTML"), "")
  has(content(h.list(0)), [field(a, "providerName")])
  assert_true(h.calls.is_empty())
  assert_true(h.state("SelectedDetail").is_null())
  assert_true(h.snapshot().is_null())
  assert_true(h.run("requestDetailReport").is_null())
  click(h.comparison("swap"))
  assert_eq(h.find("Input tokens")[4], "-40 tokens")
  h.load()
  assert_eq(h.count(), 2)
}

///|
async fn paired() -> Harness {
  let h = kept()
  h.pair("A", "B")
  h
}

///|
async fn cancel() -> Unit {
  let h = paired()
  let source = kept(rows=[row("saved-only")])
  let original = h.review()
  let selected = json(h.state("SelectedDetail"))
  let snapshot = json(h.snapshot())
  h.stage(source.review())
  assert_eq(h.review(), original)
  h.press("cancelReview")
  assert_true(disabled(h.ui("openReview")))
  h.press("openReview")
  assert_eq(h.review(), original)
  h.open(blob(source.review()))
  assert_eq(h.count(), 1)
  assert_eq(field(h.kept(0), "id"), "saved-only")
  h.selected("", "")
  assert_eq(json(h.state("SelectedDetail")), selected)
  assert_eq(json(h.snapshot()), snapshot)
  assert_true(disabled(h.ui("openReview")))
}

///|
async fn resumed() -> Unit {
  let source = paired()
  let h = kept(rows=[row("A", more={ "inputTokens": 500 })])
  h.open(blob(source.review()))
  let saved = h.review()
  assert_false(h.keep())
  has(h.message(), ["different metadata"])
  assert_eq(h.review(), saved)
  click(h.list(0, slot=2))
  assert_eq(text(h.state("ComparisonBaseline")), "")
  h.press("keep")
  assert_eq(h.count(), 2)
  assert_eq(
    field(
      call(global("Object"), "fromEntries", [prop(h.kept(1), "fields")]),
      "Input tokens",
    ),
    "500",
  )
  has(content(h.list(0)), ["Local review file"])
  has(content(h.list(1)), ["Retained detail read in this tab"])
  h.pair("A", "B")
  assert_eq(h.find("Input tokens")[4], "-360 tokens")
  let table = csv(h.output("CollectionCsv"))
  has(table[1][0], ["unverified local review file"])
  excludes(table[2][0], ["unverified local review file"])
  h.press("saveReview")
  let again = reopen(h.blobs[0])
  assert_eq(again.rows(), h.rows())
  for entry in items(again.state("Collection")) {
    assert_true(prop(entry, "fromReviewFile").cast())
  }
}

///|
async fn unreadable() -> Unit {
  let h = paired()
  let original = h.review()
  h.stage(original)
  assert_false(disabled(h.ui("openReview")))
  h.stage("{\"apiKey\":\"private-invalid-file\" broken json}")
  assert_true(disabled(h.ui("openReview")))
  has(h.notice(), ["Could not read JSON"])
  excludes(h.notice(), ["private-invalid-file"])
  let foreign = parse(original)
  ignore(
    call(prop(at(prop(foreign, "observations"), 0), "fields"), "push", [
      parse("[\"Raw response\",\"private-response\"]"),
    ]),
  )
  h.stage(json(foreign))
  has(h.notice(), ["Invalid observation metadata"])
  assert_eq(h.review(), original)
  ignore(wait(h.choose(file(10, () => @testhost.reject("private-local-path")))))
  has(h.notice(), ["Could not read the local file"])
  excludes(h.notice(), ["private-local-path"])
  let mut tried = false
  ignore(
    wait(
      h.choose(
        file(3 * 1024 * 1024 + 1, fn() {
          tried = true
          resolved(arg(original))
        }),
      ),
    ),
  )
  assert_false(tried)
  has(h.notice(), ["no larger than 3 MiB"])
  assert_eq(h.review(), original)
}

///|
fn Harness::late_file(self : Harness, pending : Value) -> Value {
  self.choose(file(100, () => prop(pending, "promise")))
}

///|
async fn superseded() -> Unit {
  let h = paired()
  let original = h.review()
  let one = kept(rows=[row("one")])
  let two = kept(rows=[row("two")])
  let late = deferred()
  let first = h.late_file(late)
  h.stage(two.review())
  finish(late, arg(one.review()), first)
  assert_eq(
    field(at(prop(h.state("ReviewPending"), "observations"), 0), "id"),
    "two",
  )
  assert_eq(h.review(), original)
  let abandoned = deferred()
  let third = h.late_file(abandoned)
  h.press("cancelReview")
  finish(abandoned, arg(one.review()), third)
  assert_true(h.state("ReviewPending").is_null())
  has(h.notice(), ["canceled"])
  assert_eq(h.review(), original)
  h.open(blob(two.review()))
  assert_eq(field(h.kept(0), "id"), "two")
}
