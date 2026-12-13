///|
fn paged(first : Value, second : Value) -> Harness {
  harness(probe=fn(path) {
    if path.contains("request-detail") {
      return ok(
        if path.has_suffix(
            "/" +
            text(
              call(@js.globalThis, "encodeURIComponent", [
                prop(first, "requestId"),
              ]),
            ),
          ) {
          first
        } else {
          second
        },
      )
    }
    let current = page_index(path)
    page([if current == 0 { first } else { second }], current~, total=13)
  })
}

///|
async fn Harness::capture(self : Harness, id : String) -> Unit {
  self.select(id)
  self.press("keep")
}

///|
fn Harness::message(self : Harness) -> String {
  text(self.state("CollectionMessage"))
}

///|
async fn provenance() -> Unit {
  let h = paged(row("A"), row("B"))
  h.load()
  assert_true(disabled(h.ui("keep")))
  assert_true(disabled(h.ui("download")))
  let area = h.get("request-investigation")
  assert_eq(size(prop(area, "children")), 1)
  h.capture("A")
  let captured = json(h.kept(0))
  h.turn_page()
  assert_eq(h.count(), 1)
  h.capture("B")
  h.input("model", "another filter")
  h.apply()
  assert_eq(h.count(), 2)
  assert_eq(json(h.kept(0)), captured)
  assert_eq(size(prop(area, "children")), 1)
  let table = csv(h.output("CollectionCsv"))
  assert_eq(table.length(), 3)
  for (i, id) in [(1, "A"), (2, "B")] {
    assert_eq(table[i][2], i.to_string())
    assert_eq(table[i][4], id)
  }
  excludes(table[1][3], ["another filter"])
  assert_true(
    call(global("Number"), "isFinite", [
      call(global("Date"), "parse", [arg(table[1][1])]),
    ]).cast(),
  )
  has(field(h.list(0), "textContent"), ["Request ID: A"])
  let count = h.calls.length()
  click(h.list(0, slot=2))
  assert_eq(h.count(), 1)
  assert_eq(field(h.kept(0), "id"), "B")
  h.press("clear")
  assert_true(h.run("requestCollectionCsv").is_null())
  assert_true(disabled(h.ui("download")))
  assert_eq(h.calls.length(), count)
}

///|
async fn duplicate() -> Unit {
  let r = row("A", more={ "model": "original" })
  let h = records([r])
  h.load()
  h.select("A")
  assert_true(h.keep())
  let original = h.output("CollectionCsv")
  assert_false(h.keep())
  has(h.message(), ["already kept"])
  r.set_with_string("model", "corrected")
  h.select("A")
  assert_false(h.keep())
  has(h.message(), ["different metadata"])
  assert_eq(h.output("CollectionCsv"), original)
  h.remove("A")
  assert_true(h.keep())
  has(h.output("CollectionCsv"), ["corrected"])
  excludes(h.output("CollectionCsv"), ["original"])
}

///|
async fn invalid() -> Unit {
  let pending = deferred()
  let mut mode = "wait"
  let h = harness(probe=fn(url) {
    if !url.contains("request-detail") {
      return page([row("A")])
    }
    match mode {
      "wait" => prop(pending, "promise")
      "fail" => failure()
      _ => ok(row("wrong"))
    }
  })
  h.load()
  let old = h.pending("A")
  assert_false(h.keep())
  h.apply()
  finish(pending, ok(row("A")), old)
  assert_false(h.keep())
  for m in ["fail", "wrong"] {
    mode = m
    h.select("A")
    assert_false(h.keep())
  }
  assert_eq(h.count(), 0)
}

///|
async fn bytes() -> Unit {
  let r = special("=A", "<script>evil</script>", 0)
  let h = kept(rows=[r])
  no_secrets(json(h.state("Collection")))
  let data = h.output("CollectionCsv")
  let table = csv(data)
  assert_eq(table[1][4], "'=A")
  assert_eq(cell(table, "Provider"), "'" + field(r, "providerName"))
  assert_eq(cell(table, "Estimated cost USD"), "Unavailable")
  assert_eq(cell(table, "Latency ms"), "0 (zero or unavailable)")
  has(field(h.list(0), "textContent"), ["<script>evil</script>"])
  assert_eq(field(h.list(0), "innerHTML"), "")
  h.press("download")
  assert_eq(h.downloads[0], "moongate-selected-request-observations.csv")
  assert_eq(h.download(0), "\uFEFF" + data)
  assert_eq(h.revocations, ["blob:fixture"])
  assert_eq(harness().count(), 0)
}

///|
fn Harness::offline(self : Harness) -> Unit {
  self.ctx.set_with_string("safeGetJson", fn() { resolved(failure()) })
}

///|
async fn interrupted() -> Unit {
  let h = kept(rows=[row("A")])
  let data = h.output("CollectionCsv")
  h.offline()
  h.load()
  assert_true(h.run("requestPageCsv").is_null())
  assert_eq(h.output("CollectionCsv"), data)
  assert_true(disabled(h.ui("keep")))
  assert_false(disabled(h.ui("download")))
}

///|
async fn bounds() -> Unit {
  let mut r = row("A")
  let h = harness(probe=fn(url) {
    if url.contains("request-detail") {
      ok(r)
    } else {
      page([r])
    }
  })
  for i in 0..<101 {
    let id = "A\{i}"
    r = row(id, more={ "model": "normal" })
    h.load()
    h.select(id)
    assert_eq(h.keep(), i < 100)
  }
  assert_eq(h.count(), 100)
  has(h.message(), ["limit reached"])
  ignore(h.run("clearRequestCollection"))
  r.set_with_string("model", repeat("large", 500000))
  h.select("A100")
  assert_false(h.keep())
  assert_eq(h.count(), 0)
}
