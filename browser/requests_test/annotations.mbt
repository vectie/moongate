///|
fn Harness::annotation(self : Harness, key : String) -> Value {
  self.ui(key, group="Annotation")
}

///|
fn Harness::summary(self : Harness) -> String {
  text(self.state("AnnotationSummary"))
}

///|
fn Harness::note(self : Harness, id : String) -> String {
  text(call(self.state("AnnotationNotes"), "get", [arg(id)]))
}

///|
fn Harness::note_count(self : Harness) -> Int32 {
  prop(self.state("AnnotationNotes"), "size").cast()
}

///|
fn Harness::focus(self : Harness, id : String) -> Unit {
  change(self.annotation("selected"), id)
}

///|
fn edit(node : Value, s : String) -> Unit {
  node.set_with_string("value", s)
  event(node, "input")
}

///|
fn Harness::annotate(
  self : Harness,
  summary : String,
  notes~ : Array[(String, String)] = [],
) -> Unit {
  edit(self.annotation("summary"), summary)
  for (id, note) in notes {
    self.focus(id)
    edit(self.annotation("note"), note)
  }
}

///|
fn make_directory(path : String) -> Unit {
  ignore(
    call(@js.require("node:fs"), "mkdirSync", [
      arg(path),
      parse("{\"recursive\":true}"),
    ]),
  )
}

///|
async fn investigation() -> Unit {
  let h = kept(rows=[
    row("failed/東京", more={
      "statusCode": 503,
      "latencyMs": 0,
      "totalCostUsd": null,
      "prompt": "secret-prompt",
      "response": "secret-response",
      "errorMessage": "private-error",
      "apiKey": "private-key",
    }),
    row("reference", more={
      "statusCode": 200,
      "inputTokens": 140,
      "latencyMs": 85,
    }),
  ])
  h.pair("failed/東京", "reference")
  let original = h.fields()
  h.annotate("Investigating intermittent errors; cause not established.", notes=[
    (
      "failed/東京", "Observed after the rollout.\nNeed operator review; no causal conclusion.",
    ),
    ("reference", "A successful reference with different token count."),
  ])
  h.press("saveReview")
  let bytes = h.download(0)
  let saved = parse(bytes)
  assert_eq(field(saved, "schema"), "moongate.request-review.v2")
  assert_eq(size(prop(prop(saved, "annotations"), "notes")), 2)
  let secrets = [
    "secret-prompt", "secret-response", "private-error", "private-key",
  ]
  excludes(bytes, secrets)
  let again = empty()
  ignore(wait(again.choose(h.blobs[0])))
  assert_eq(again.summary(), "")
  again.press("openReview")
  assert_eq(again.review(), bytes)
  assert_eq(again.fields(), original)
  assert_eq(
    value(again.annotation("summary")),
    field(prop(saved, "annotations"), "summary"),
  )
  again.focus("failed/東京")
  has(value(again.annotation("note")), ["Need operator review"])
  click(again.annotation("download"))
  assert_eq(again.downloads[0], "moongate-request-investigation.txt")
  let report = again.download(0)
  has(report, [
    "Operator annotations below are unverified interpretations, not gateway facts, approval, or incident closure",
    "Local review file (unverified; not refreshed)", "Operator-authored note for this request (unverified):\n  | Observed after the rollout.\n  | Need operator review",
    "Comparison of kept observations (candidate minus baseline; no causal conclusion)",
    "+40 tokens", "Latency ms:\n  | Baseline: 0 (zero or unavailable)\n  | Candidate: 85\n  | Not comparable\n  | Unavailable",
  ])
  excludes(report, secrets)
  let out = env("MOONGATE_ANNOTATION_EVIDENCE")
  if out != "" {
    make_directory(out)
    write(out + "/saved-review.json", bytes)
    write(out + "/reopened-investigation.txt", report)
    let matrix = again.rows()
    let rows = FixedArray::makei(matrix.length(), fn(i) {
      FixedArray::makei(matrix[i].length(), j => matrix[i][j])
    })
    write(out + "/comparison.json", json(arg(rows), pretty=true) + "\n")
  }
  assert_true(again.calls.is_empty())
  assert_true(again.state("SelectedDetail").is_null())
}

///|
async fn note_binding() -> Unit {
  let h = kept(rows=[row("A"), row("B")])
  h.annotate("Window under investigation", notes=[
    ("A", "First request"),
    ("B", "Second request"),
  ])
  let saved = h.review()
  h.offline()
  h.input("status", "503")
  h.apply()
  assert_eq(h.review(), saved)
  h.focus("A")
  assert_eq(value(h.annotation("note")), "First request")
  edit(h.annotation("note"), "Revised first request")
  h.focus("B")
  assert_eq(value(h.annotation("note")), "Second request")
  assert_false(disabled(h.annotation("download")))
  assert_true(disabled(h.ui("keep")))
  has(h.output("InvestigationReport"), ["Revised first request"])
}

///|
async fn v1_review() -> Unit {
  let h = kept()
  h.annotate("Keep this analysis until replacement is explicit", notes=[
    ("A", "Current note"),
  ])
  let before = h.review()
  let v1 = kept(rows=[row("v1")]).review()
  assert_eq(field(parse(v1), "schema"), "moongate.request-review.v1")
  h.stage(v1)
  has(h.notice(), ["operator notes; cancel keeps them"])
  h.press("cancelReview")
  assert_eq(h.review(), before)
  h.open(blob(v1))
  assert_eq(h.review(), v1)
  assert_eq(value(h.annotation("summary")), "")
  assert_eq(h.note_count(), 0)
  assert_true(disabled(h.annotation("note")))
}

///|
async fn note_remove() -> Unit {
  let h = kept()
  h.annotate("Investigation context", notes=[
    ("A", "Old observation only"),
    ("B", "Retain this one"),
  ])
  h.remove("A")
  assert_false(call(h.state("AnnotationNotes"), "has", [arg("A")]).cast())
  excludes(h.output("InvestigationReport"), ["Old observation only"])
  h.capture("A")
  h.focus("A")
  assert_eq(value(h.annotation("note")), "")
  assert_eq(h.summary(), "Investigation context")
  assert_eq(h.note("B"), "Retain this one")
  h.press("clear")
  assert_eq(h.summary(), "")
  assert_eq(h.note_count(), 0)
  assert_true(disabled(h.annotation("download")))
  assert_true(h.run("requestInvestigationReport").is_null())
}

///|
async fn edit_again() -> Unit {
  let h = kept()
  let literal = "<script>operator text, not markup</script>\n=SUM(A1)\n東京 😀"
  h.annotate(literal, notes=[("A", literal)])
  h.press("saveReview")
  let original = h.download(0)
  let resumed = reopen(h.blobs[0])
  assert_eq(value(resumed.annotation("summary")), literal)
  assert_eq(field(resumed.annotation("summary"), "innerHTML"), "")
  resumed.annotate("Updated interpretation", notes=[
    ("A", ""),
    ("B", "Follow up with route owner"),
  ])
  assert_false(call(resumed.state("AnnotationNotes"), "has", [arg("A")]).cast())
  resumed.press("saveReview")
  assert_eq(h.download(0), original)
  let again = reopen(resumed.blobs[0])
  assert_eq(again.summary(), "Updated interpretation")
  assert_eq(again.note("B"), "Follow up with route owner")
  excludes(again.output("CollectionCsv"), ["Follow up with route owner"])
}

///|
async fn too_long() -> Unit {
  let h = kept()
  h.annotate("Saved summary", notes=[("A", "Saved note")])
  let original = h.review()
  edit(h.annotation("note"), repeat("a", 4001))
  has(content(h.annotation("status")), ["edit was not kept"])
  assert_eq(value(h.annotation("note")), "Saved note")
  assert_eq(h.review(), original)
  let wrong = parse(original)
  at(prop(prop(wrong, "annotations"), "notes"), 0).set_with_string(
    "requestId", "not-kept",
  )
  h.stage(json(wrong))
  has(h.notice(), ["Invalid operator annotations"])
  assert_true(disabled(h.ui("openReview")))
  assert_eq(h.review(), original)
  h.annotate("Saved summary", notes=[("A", "Within limit")])
  assert_eq(h.note("A"), "Within limit")
}

///|
async fn clear_empty() -> Unit {
  let blank = empty()
  assert_true(disabled(blank.ui("clear")))
  blank.annotate("Draft before selecting any requests")
  assert_false(disabled(blank.ui("clear")))
  assert_true(disabled(blank.ui("saveReview")))
  blank.press("clear")
  assert_eq(value(blank.annotation("summary")), "")
  assert_eq(blank.summary(), "")
  assert_true(disabled(blank.ui("clear")))
  let h = kept(rows=[row("only-request")])
  let summary = "Context survives removing the final observation"
  h.annotate(summary, notes=[("only-request", "Request-specific note")])
  h.remove("only-request")
  assert_eq(h.count(), 0)
  assert_eq(h.note_count(), 0)
  assert_false(disabled(h.ui("clear")))
  assert_eq(value(h.annotation("summary")), summary)
  h.press("clear")
  assert_eq(value(h.annotation("summary")), "")
  assert_true(disabled(h.ui("clear")))
  h.annotate("Another draft")
  assert_false(disabled(h.ui("clear")))
  h.annotate("")
  assert_true(disabled(h.ui("clear")))
}
