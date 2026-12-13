///|
fn Harness::merge(self : Harness) -> Bool {
  call(prop(self.ui("mergeReview"), "events"), "click", []).cast()
}

///|
fn Harness::confirm(self : Harness) -> Unit {
  check(self.ui("mergeConfirm"), true)
}

///|
fn Harness::preview(self : Harness) -> String {
  content(self.ui("mergePreview"))
}

///|
fn Harness::blocked(self : Harness) -> Bool {
  disabled(self.ui("mergeReview"))
}

///|
fn Harness::unchecked(self : Harness) -> Bool {
  !prop(self.ui("mergeConfirm"), "checked").cast()
}

///|
fn Harness::kept_ids(self : Harness) -> Array[String] {
  items(self.state("Collection")).map(r => field(r, "id"))
}

///|
async fn Harness::prepare(self : Harness, source : Harness) -> Unit {
  self.stage(source.review())
  self.confirm()
}

///|
async fn merged() -> Unit {
  let left = kept(rows=[
    row("shared"),
    row("failed", more={ "statusCode": 503, "latencyMs": 0 }),
  ])
  let right = kept(rows=[
    row("shared"),
    row("reference/東京", more={
      "inputTokens": 140,
      "totalCostUsd": null,
      "providerName": "<script>literal 月</script>",
      "prompt": "private-prompt",
      "apiKey": "private-key",
    }),
  ])
  left.annotate("Current investigation", notes=[
    ("shared", "Same observation note"),
    ("failed", "Investigate failure"),
  ])
  right.annotate("Another review\nNo causal conclusion.", notes=[
    ("shared", "Same observation note"),
    ("reference/東京", "Compare the reference"),
  ])
  left.pair("shared", "failed")
  right.pair("reference/東京", "shared")
  right.press("saveReview")
  let source = right.download(0)
  let current = left.review()
  let first = json(left.kept(0))
  let page = json(left.snapshot())
  let detail = json(left.state("SelectedDetail"))
  let count = left.calls.length()
  ignore(wait(left.choose(right.blobs[0])))
  assert_eq(left.review(), current)
  assert_true(left.blocked())
  has(left.preview(), [
    "1 new observations; 1 matching IDs", "1 new notes", "appended below the current summary",
  ])
  assert_false(left.merge())
  left.confirm()
  assert_false(left.blocked())
  assert_true(left.merge())
  assert_eq(left.kept_ids(), ["shared", "failed", "reference/東京"])
  assert_eq(json(left.kept(0)), first)
  assert_true(prop(left.kept(2), "fromReviewFile").cast())
  assert_eq(left.note_count(), 3)
  left.selected("shared", "failed")
  assert_eq(json(left.snapshot()), page)
  assert_eq(json(left.state("SelectedDetail")), detail)
  assert_true(left.state("ReviewPending").is_null())
  assert_true(left.unchecked())
  assert_false(left.merge())
  left.press("saveReview")
  let merged = left.download(0)
  has(merged, ["Imported review summary (operator-authored, unverified)"])
  excludes(merged, ["private-prompt", "private-key"])
  assert_eq(left.calls.length(), count)
  assert_eq(right.download(0), source)
  let again = reopen(left.blobs[0])
  assert_eq(again.review(), merged)
  click(again.annotation("download"))
  let report = again.download(0)
  has(report, [
    "Compare the reference", "Estimated cost USD:\n  | Unavailable", "Local review file (unverified; not refreshed)",
    "<script>literal 月</script>",
  ])
  assert_true(again.calls.is_empty())
  let path = env("MOONGATE_MERGE_EVIDENCE")
  if path != "" {
    make_directory(path)
    write(path + "/merged-review.json", merged)
    write(path + "/reopened-report.txt", report)
  }
}

///|
async fn case_ids() -> Unit {
  let h = kept(rows=[row("A")])
  let right = kept(rows=[row("a"), row("B")])
  h.prepare(right)
  assert_true(h.merge())
  assert_eq(h.kept_ids(), ["A", "a", "B"])
  let original = h.review()
  let collection = json(h.state("Collection"))
  h.stage(right.review())
  has(h.preview(), ["0 new observations; 2 matching IDs"])
  h.confirm()
  ignore(h.merge())
  assert_eq(h.review(), original)
  assert_eq(json(h.state("Collection")), collection)
  assert_eq(field(parse(original), "schema"), "moongate.request-review.v1")
}

///|
async fn collision() -> Unit {
  let id = "collision/東京"
  let h = kept(rows=[row(id), row("keep")])
  let right = kept(rows=[row(id, more={ "statusCode": 500 }), row("new")])
  h.annotate("", notes=[(id, "Current explanation")])
  right.annotate("", notes=[(id, "File explanation"), ("new", "New note")])
  h.pair(id, "keep")
  let before = h.review()
  h.prepare(right)
  has(h.preview(), [
    "Different recorded metadata for request \"collision/東京\"", "Different operator notes for request \"collision/東京\"",
  ])
  assert_true(h.blocked())
  assert_false(h.merge())
  assert_eq(h.review(), before)
  h.press("saveReview")
  click(h.list(0, slot=2))
  assert_false(h.blocked())
  assert_true(h.merge())
  assert_eq(h.count(), 3)
  assert_eq(h.note(id), "File explanation")
  assert_eq(h.download(0), before)
  assert_eq(text(h.state("ComparisonBaseline")), "")
}

///|
async fn staged_edit() -> Unit {
  let h = kept(rows=[row("A")])
  let right = kept(rows=[row("A")])
  right.annotate("File context", notes=[("A", "File note")])
  h.prepare(right)
  assert_false(h.blocked())
  h.annotate("", notes=[("A", "New local note after preview")])
  assert_true(h.blocked())
  assert_false(h.merge())
  assert_eq(h.note("A"), "New local note after preview")
  h.annotate("", notes=[("A", "File note")])
  assert_false(h.blocked())
  assert_true(h.merge())
  assert_eq(h.summary(), "File context")
  let saved = h.review()
  h.prepare(right)
  ignore(h.merge())
  assert_eq(h.review(), saved)
}

///|
async fn interrupted_file() -> Unit {
  let h = kept(rows=[row("keep")])
  let right = kept(rows=[row("incoming")])
  let before = h.review()
  h.prepare(right)
  let slow = deferred()
  let reading = h.late_file(slow)
  assert_true(h.blocked())
  assert_true(h.unchecked())
  h.press("cancelReview")
  finish(slow, arg(right.review()), reading)
  assert_true(h.state("ReviewPending").is_null())
  assert_false(h.merge())
  assert_eq(h.review(), before)
  h.prepare(right)
  h.stage("invalid JSON")
  assert_true(h.blocked())
  assert_true(h.unchecked())
  assert_eq(h.review(), before)
}

///|
async fn capacity() -> Unit {
  let source = kept(rows=[row("incoming")])
  let seed = parse(source.review())
  let entry = json(at(prop(seed, "observations"), 0))
  let many = FixedArray::makei(100, fn(i) {
    let r = parse(entry)
    let id = "kept-\{i}"
    r.set_with_string("id", id)
    for cell in items(prop(r, "fields")) {
      if text(at(cell, 0)) == "Request ID" {
        cell.set_with_index(1, id)
      }
    }
    r
  })
  seed.set_with_string("observations", many)
  let h = reopen(blob(json(seed)))
  let before = h.review()
  h.prepare(source)
  has(h.preview(), ["Combined collection exceeds 100 observations or 2 MiB"])
  assert_false(h.merge())
  assert_eq(h.review(), before)
  h.press("saveReview")
  click(h.list(0, slot=2))
  assert_false(h.blocked())
  assert_true(h.merge())
  assert_eq(h.count(), 100)
  assert_eq(field(h.kept(99), "id"), "incoming")
  assert_eq(h.download(0), before)
}

///|
async fn summary_capacity() -> Unit {
  let h = kept(rows=[row("A")])
  let right = kept(rows=[row("B")])
  h.annotate(repeat("L", 5000))
  right.annotate(repeat("R", 4000))
  let before = h.review()
  h.prepare(right)
  has(h.preview(), ["Combined annotations exceed the 8000-character summary"])
  assert_false(h.merge())
  assert_eq(h.review(), before)
  h.annotate("Shortened current summary")
  assert_false(h.blocked())
  assert_true(h.merge())
  assert_true(
    h
    .summary()
    .has_prefix("Shortened current summary\n\nImported review summary"),
  )
  let saved = h.review()
  h.prepare(right)
  ignore(h.merge())
  assert_eq(h.review(), saved)
}

///|
async fn merge_literal() -> Unit {
  let h = kept(rows=[row("A")])
  let right = kept(rows=[row("=SUM(1,2)")])
  let literal = "<img src=x onerror=alert(1)>\n東京 😀"
  right.annotate(literal, notes=[("=SUM(1,2)", literal)])
  h.stage(right.review())
  assert_eq(field(h.ui("mergePreview"), "innerHTML"), "")
  has(h.preview(), ["<img src=x"])
  h.confirm()
  assert_true(h.merge())
  assert_eq(value(h.annotation("summary")), literal)
  h.press("download")
  let data = h.download(0)
  has(data, ["'=SUM(1,2)"])
  excludes(data, ["onerror"])
  has(h.output("InvestigationReport"), [
    "Operator annotations below are unverified", "<img src=x",
  ])
}
