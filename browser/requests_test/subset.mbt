///|
fn Harness::subset(self : Harness, key : String) -> Value {
  self.ui(key, group="Subset")
}

///|
fn Harness::search(self : Harness, query : String) -> Unit {
  edit(self.subset("search"), query)
}

///|
fn Harness::box(self : Harness, i : Int32) -> Value {
  child(child(self.list(i, slot=0), 0), 0)
}

///|
fn Harness::focused(self : Harness) -> Value {
  parse(self.output("SubsetJson"))
}

///|
fn Harness::selection(self : Harness) -> Array[String] {
  let data = self.run("requestSubsetJson")
  if data.is_null() {
    return []
  }
  items(prop(parse(text(data)), "observations")).map(r => field(r, "id"))
}

///|
fn Harness::visible(self : Harness) -> Int32 {
  size(prop(self.ui("list"), "children"))
}

///|
fn Harness::partial(self : Harness) -> String {
  content(self.subset("preview"))
}

///|
fn Harness::selection_count(self : Harness) -> Int32 {
  prop(self.state("SubsetIds"), "size").cast()
}

///|
fn only_note(saved : Value, id : String, note : String) -> Unit raise {
  let notes = prop(prop(saved, "annotations"), "notes")
  assert_eq(size(notes), 1)
  assert_eq(field(at(notes, 0), "requestId"), id)
  assert_eq(field(at(notes, 0), "text"), note)
  assert_eq(size(call(global("Object"), "keys", [at(notes, 0)])), 2)
}

///|
async fn focused() -> Unit {
  let h = kept(rows=[
    row("failed/東京", more={
      "statusCode": 503,
      "model": "east-route",
      "latencyMs": 0,
      "totalCostUsd": null,
      "prompt": "private-prompt",
      "apiKey": "private-key",
    }),
    row("reference", more={ "model": "east-route", "statusCode": 200 }),
    row("unrelated", more={ "model": "west-route", "statusCode": 502 }),
  ])
  h.pair("failed/東京", "reference")
  h.annotate("Global context mentions unrelated request", notes=[
    ("failed/東京", "Review this timeout"),
    ("reference", "A successful reference"),
    ("unrelated", "Not part of this handoff"),
  ])
  let full = h.review()
  let source = parse(full)
  h.search("east-route")
  assert_eq(h.visible(), 2)
  click(h.subset("select"))
  click(h.subset("save"))
  let saved = h.download(0)
  let parsed = parse(saved)
  assert_eq(h.downloads[0], "moongate-request-subset.json")
  for
    (a, b) in [
      (prop(parsed, "observations"), prop(source, "observations")),
      (
        prop(prop(parsed, "annotations"), "notes"),
        prop(prop(source, "annotations"), "notes"),
      ),
    ] {
    assert_eq(json(a), json(call(b, "slice", [arg(0), arg(2)])))
  }
  assert_eq(field(prop(parsed, "annotations"), "summary"), "")
  assert_eq(json(prop(parsed, "comparison")), json(prop(source, "comparison")))
  has(field(parsed, "scope"), [
    "Selected observations only; not complete history",
  ])
  excludes(saved, [
    "unrelated", "Not part of this handoff", "private-prompt", "private-key",
  ])
  assert_eq(h.review(), full)
  has(h.partial(), ["Partial investigation export: 2 of 3"])
  let again = reopen(h.blobs[0])
  assert_eq(again.review(), saved)
  assert_eq(again.selection_count(), 0)
  click(again.annotation("download"))
  let report = again.download(0)
  has(report, [
    "Local review file (unverified; not refreshed)", "Review this timeout", "0 (zero or unavailable)",
    "Unavailable",
  ])
  excludes(report, ["unrelated", "private-key"])
  assert_true(again.calls.is_empty())
  let out = env("MOONGATE_SUBSET_EVIDENCE")
  if out != "" {
    make_directory(out)
    write(out + "/full-review.json", full)
    write(out + "/focused-subset.json", saved)
    write(out + "/reopened-subset-report.txt", report)
  }
}

///|
async fn choices() -> Unit {
  let h = kept(rows=[
    row("A", more={ "model": "alpha" }),
    row("B", more={ "model": "beta" }),
    row("C", more={ "model": "gamma" }),
  ])
  h.annotate("not searchable global summary", notes=[
    ("B", "Need follow-up at Tokyo"),
  ])
  let full = h.review()
  let csv = h.output("CollectionCsv")
  let report = h.output("InvestigationReport")
  check(h.box(0), true)
  h.search("  FOLLOW-UP AT TOKYO  ")
  assert_eq(h.visible(), 1)
  assert_true(content(h.list(0, slot=0)).has_prefix("B ·"))
  has(h.partial(), ["1 selected observations hidden"])
  click(h.subset("select"))
  assert_eq(h.selection(), ["A", "B"])
  assert_true(disabled(h.subset("select")))
  click(h.subset("select"))
  assert_eq(h.selection(), ["A", "B"])
  h.search("not searchable global summary")
  assert_eq(h.visible(), 0)
  assert_true(disabled(h.subset("select")))
  assert_false(disabled(h.subset("save")))
  has(h.partial(), ["2 selected observations hidden"])
  assert_eq(h.review(), full)
  assert_eq(h.output("CollectionCsv"), csv)
  assert_eq(h.output("InvestigationReport"), report)
  click(h.subset("reset"))
  assert_eq(h.visible(), 3)
  assert_true(prop(h.box(0), "checked").cast())
  check(h.box(0), false)
  assert_eq(h.selection(), ["B"])
  click(h.subset("clear"))
  assert_true(h.run("requestSubsetJson").is_null())
  assert_eq(h.count(), 3)
  assert_true(disabled(h.subset("save")))
  click(h.subset("save"))
  assert_true(h.downloads.is_empty())
}

///|
async fn include_summary() -> Unit {
  let h = paired()
  h.annotate("Whole review context", notes=[
    ("A", "Original note"),
    ("B", "Excluded note"),
  ])
  check(h.box(0), true)
  let saved = h.focused()
  assert_eq(field(prop(saved, "annotations"), "summary"), "")
  assert_eq(field(prop(saved, "comparison"), "baselineId"), "A")
  assert_eq(field(prop(saved, "comparison"), "candidateId"), "")
  assert_eq(text(h.state("ComparisonCandidate")), "B")
  check(h.subset("includeSummary"), true)
  h.annotate("Revised whole review context", notes=[("A", "Revised note")])
  assert_eq(
    field(prop(h.focused(), "annotations"), "summary"),
    "Revised whole review context",
  )
  only_note(h.focused(), "A", "Revised note")
  has(h.partial(), ["summary included in full"])
  h.annotate("", notes=[("A", "")])
  assert_false(prop(h.subset("includeSummary"), "checked").cast())
  assert_true(disabled(h.subset("includeSummary")))
  assert_eq(field(h.focused(), "schema"), "moongate.request-review.v1")
  h.annotate("New summary starts excluded")
  assert_false(h.state("SubsetIncludeSummary").cast())
  assert_eq(field(h.focused(), "schema"), "moongate.request-review.v1")
  h.press("saveReview")
  assert_eq(size(prop(parse(h.download(0)), "observations")), 2)
}

///|
async fn replace_selection() -> Unit {
  let h = kept()
  h.annotate("Existing summary")
  check(h.box(0), true)
  h.search("A")
  check(h.subset("includeSummary"), true)
  let chosen = h.output("SubsetJson")
  let incoming = kept(rows=[row("A", more={ "model": "replaced metadata" })])
  h.stage(incoming.review())
  assert_eq(h.output("SubsetJson"), chosen)
  h.press("cancelReview")
  assert_eq(h.output("SubsetJson"), chosen)
  let late = deferred()
  let pending = h.late_file(late)
  h.press("cancelReview")
  finish(late, arg(incoming.review()), pending)
  assert_eq(h.output("SubsetJson"), chosen)
  h.open(blob(incoming.review()))
  assert_true(h.run("requestSubsetJson").is_null())
  assert_eq(value(h.subset("search")), "")
  assert_false(h.state("SubsetIncludeSummary").cast())
  has(
    field(
      call(global("Object"), "fromEntries", [prop(h.kept(0), "fields")]),
      "Model",
    ),
    ["replaced metadata"],
  )
}

///|
async fn merge_selection() -> Unit {
  let h = kept()
  check(h.box(0), true)
  let incoming = kept(rows=[row("C")])
  h.prepare(incoming)
  assert_true(h.merge())
  assert_eq(h.selection(), ["A"])
  assert_eq(h.count(), 3)
  assert_false(prop(h.box(2), "checked").cast())
  h.remove("A")
  h.capture("A")
  assert_true(h.selection().is_empty())
  h.search("fixture")
  click(h.subset("select"))
  assert_eq(h.selection().length(), 3)
  h.press("clear")
  assert_eq(value(h.subset("search")), "")
  assert_eq(h.selection_count(), 0)
  assert_true(disabled(h.subset("select")))
  assert_true(disabled(h.subset("save")))
}

///|
async fn local_only() -> Unit {
  let h = kept(rows=[row("A")])
  check(h.box(0), true)
  let before = h.output("SubsetJson")
  let count = h.calls.length()
  h.search("no matches")
  click(h.subset("save"))
  assert_eq(h.calls.length(), count)
  h.offline()
  h.apply()
  assert_eq(h.output("SubsetJson"), before)
  assert_false(disabled(h.subset("save")))
  has(h.partial(), ["1 selected observations hidden"])
  assert_eq(h.download(0), before)
}

///|
async fn unicode() -> Unit {
  let h = kept(rows=[
    row("a[.]東京", more={
      "providerName": "<script>月</script>",
      "latencyMs": null,
      "totalCostUsd": 0,
      "inputTokens": null,
    }),
    row("A[.]東京"),
    row("other"),
  ])
  h.annotate("", notes=[("a[.]東京", "Literal =SUM(A1) 😀 note")])
  h.search("[.]東京")
  assert_eq(h.visible(), 2)
  click(h.subset("select"))
  assert_eq(h.selection(), ["a[.]東京", "A[.]東京"])
  h.search("😀")
  assert_eq(h.visible(), 1)
  assert_eq(field(h.list(0), "innerHTML"), "")
  has(content(h.list(0)), ["<script>月</script>"])
  let saved = h.focused()
  let facts = call(global("Object"), "fromEntries", [
    prop(at(prop(saved, "observations"), 0), "fields"),
  ])
  assert_eq(field(facts, "Estimated cost USD"), "0 (zero or unavailable)")
  assert_eq(field(facts, "Latency ms"), "Unavailable")
  assert_eq(field(h.subset("preview"), "innerHTML"), "")
  only_note(saved, "a[.]東京", "Literal =SUM(A1) 😀 note")
  h.focus("a[.]東京")
  edit(h.annotation("note"), "Edited without emoji")
  assert_eq(h.visible(), 0)
  assert_eq(h.selection(), ["a[.]東京", "A[.]東京"])
}
