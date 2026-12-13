///|
fn selected_entries(doc : Json, indexes : Array[Int32]) -> Unit raise {
  let selected = rows(doc, name="entries")
  assert_eq(selected.length(), indexes.length())
  for i, number in indexes {
    expect(selected[i], { "entry": Json(number) })
  }
}

///|
async fn Run::har_diagnostics(self : Run) -> Unit {
  let file = self.fixture("diagnostic-session.har", dir="har")
  let args = ["--file", file]
  let all = self.document("all", args)
  expect(all, { "captureEntries": 7, "selectedEntries": 7 })
  expect(field(all, "summary"), {
    "httpErrorCount": 2,
    "noHttpResponseCount": 1,
    "unknownStatusCount": 1,
    "p50ElapsedMs": 85,
    "p95ElapsedMs": 250,
  })
  let entries = rows(all, name="entries")
  expect(entries[4], { "elapsedMs": 0 })
  expect(entries[3], { "elapsedMs": null })
  expect(entries[5], { "startOffsetMs": 1500 })
  selected_entries(self.document("errors", args + ["--status", "errors"]), [
    3, 6,
  ])
  let limited = self.document(
    "rate-limited",
    args +
    [
      "--method", "post", "--status", "429", "--origin", "https://API.fixture.invalid:443",
    ],
  )
  selected_entries(limited, [3])
  expect(rows(limited, name="entries")[0], { "startOffsetMs": 500 })
  let six = args + ["--entry", "6"]
  let selected = self.document("entry-six", six)
  expect(selected, { "entries": [entries[5]] })
  expect(entries[5], { "longestRecordedPhase": "wait" })
  expect(field(entries[5], "timingsMs"), { "connect": 60, "ssl": 55 })
  let report = self.invoke("entry-six-report", six + ["--report"])
  for
    phrase in [
      "server_error", "\"wait\":180", "No request was sent", "SSL is a subset of connect",
    ] {
    assert_true(report.contains(phrase))
  }
  selected_entries(self.document("unknown", args + ["--status", "unknown"]), [7])
  selected_entries(self.document("no-response", args + ["--status", "0"]), [4])
  let empty = self.document("empty-intersection", six + ["--status", "2xx"])
  expect(empty, { "selectedEntries": 0 })
  expect(field(empty, "summary"), { "p50ElapsedMs": null })
  for
    (name, extra) in [
      ("duplicate", ["--file", "other"]),
      ("unknown-option", ["--bad"]),
      ("duplicate-report", ["--report", "--report"]),
      ("bad-entry", ["--entry", "0"]),
      ("absent-entry", ["--entry", "8"]),
      ("origin-path", ["--origin", "https://api.fixture.invalid/private"]),
      ("bad-status", ["--status", "600"]),
    ] {
    self.reject(name, args + extra)
  }
  self.reject("missing-args", [])
  self.reject("missing-file", ["--file", self.path("absent.har")])
  let bad = @json.parse(read(file))
  guard rows(field(bad, "log"), name="entries")[3] is Object(obj) else {
    fail("Expected HAR fixture entry 4")
  }
  obj["time"] = "wrong"
  let malformed = self.save("bad.har", bad.stringify())
  self.reject(
    "invalid-unselected-entry",
    ["--file", malformed, "--entry", "1"],
    fragment="HAR entry 4",
  )
  let invalid = self.save("bad-json.har", "{\"PRIVATE_PARSE_MARKER\":")
  self.reject("bad-json", ["--file", invalid])
  self.reject("input-limit", ["--file", self.large("oversize.har")])
  let suffix = "a".repeat(496) + ".invalid/path"
  let expanded_rows : Array[Json] = Array::makei(2000, i => {
    let url = "https://" + i.to_string().pad_start(4, '0') + suffix
    {
      "request": { "method": "GET", "url": Json(url) },
      "response": { "status": 200 },
      "time": 0,
    }
  })
  let large : Json = {
    "log": { "version": "1.2", "entries": Json(expanded_rows) },
  }
  let expanded = self.save("expanded.har", large.stringify())
  assert_true(@fs.file_size(expanded) < 4194304L)
  self.reject("output-limit", ["--file", expanded], fragment="output exceeds")
  expect(
    self.document("output-limit-recovery", ["--file", expanded, "--entry", "1"]),
    { "captureEntries": 2000, "selectedEntries": 1 },
  )
  let many : Json = {
    "log": {
      "version": "1.2",
      "entries": Json(Array::make(2001, Json::empty_object())),
    },
  }
  let too_many = self.save("entry-limit.har", many.stringify())
  self.reject("entry-limit", ["--file", too_many], fragment="2,000 entries")
}
