///|
fn absent(value : Json, key : String) -> Unit raise {
  guard value is Object(obj) && !obj.contains(key) else {
    fail("Expected no \{key}")
  }
}

///|
async fn Run::ollama_capture(self : Run) -> Unit {
  let args = self.file_args([
    "ollama-generate.ndjson", "ollama-chat.json", "ollama-interrupted.ndjson", "ollama-error.ndjson",
    "ollama-incomplete-usage.json",
  ])
  let text = self.invoke("import", args)
  let result = @json.parse(text)
  expect(result, {
    "sourceTotal": 5,
    "total": 2,
    "summary": {
      "requests": 2,
      "tokens": 40,
      "knownEstimatedUsd": 0,
      "missingCostCount": 2,
      "undatedCount": 1,
    },
    "partial": true,
    "sourceCoverageUnknown": true,
  })
  let meta = field(result, "ollamaCaptureImport")
  expect(meta, {
    "stateCounts": { "completed": 3, "errored": 1, "incomplete": 1, "empty": 0 },
    "responseObjectCount": 7,
    "durationUnit": "nanoseconds",
  })
  let data = rows(result)
  assert_eq(data.length(), 2)
  for i, row in data {
    expect(row, {
      "captureIndex": Json(i + 1),
      "requestId": "",
      "totalCostUsd": null,
    })
  }
  expect(data[0], { "date": "2026-10-09" })
  let events = rows(meta, name="outcomes")
  expect(field(events[0], "terminalMetrics"), { "total_duration": 2200000000 })
  expect(events[2], { "terminalMetrics": Json::empty_object() })
  expect(events[4], { "usageState": "incomplete" })
  expect(field(events[4], "terminalMetrics"), { "eval_duration": 250000000 })
  check_report(result, self.invoke("report", args + ["--report"]))
  let labels = self.document(
    "labels",
    args + ["--app", "project-α", "--provider", "local-label"],
  )
  for row in rows(labels) {
    expect(row, { "appType": "project-α", "providerId": "local-label" })
  }
  let reopened = self.document("reopen", [text], other=true)
  expect(reopened, {
    "summary": field(result, "summary"),
    "sourceCoverageUnknown": true,
    "sourceTotal": 5,
  })
  for row in rows(reopened) {
    absent(row, "captureIndex")
    expect(row, { "requestId": "" })
  }
  let filtered = self.document(
    "filter",
    [text, "--model", "fixture-local", "--start-day", "2026-10-09"],
    other=true,
  )
  expect(filtered, { "total": 1, "partial": true, "sourceTotal": 5 })
  expect(field(filtered, "summary"), { "tokens": 40 })
  expect(self.document("no-match", [text, "--model", "absent"], other=true), {
    "total": 0,
    "sourceCoverageUnknown": true,
  })
  let empty = self.save("empty.ndjson", " \r\n", track=true)
  let emptied = self.document("empty", ["--file", empty])
  expect(emptied, { "total": 0 })
  expect(field(field(emptied, "ollamaCaptureImport"), "stateCounts"), {
    "empty": 1,
  })
  let same = self.save("same-observation.json", read(args[3]), track=true)
  expect(
    self.document("duplicate-content", ["--file", args[3], "--file", same]),
    { "total": 2 },
  )
  let concat = self.save(
    "concatenated.ndjson",
    read(args[1]).repeat(2),
    track=true,
  )
  let malformed = self.save(
    "malformed.ndjson",
    "\n{\"PRIVATE_MALFORMED\"",
    track=true,
  )
  let ambiguous = self.save(
    "ambiguous.json",
    "{\"error\":\"PRIVATE_ERROR\",\"done\":true}",
    track=true,
  )
  let large = self.large("large.ndjson", track=true)
  for
    (name, flags, reason) in [
      ("concat", ["--file", concat], "data after terminal"),
      ("malformed", ["--file", malformed], "Line 2: invalid JSON"),
      ("ambiguous", ["--file", ambiguous], "ambiguous error"),
      (
        "duplicate-path",
        ["--file", args[1], "--file", args[1]],
        "Duplicate capture path",
      ),
      ("unknown-option", ["--file", "never-read", "--nope"], "Unknown option"),
      (
        "missing-file",
        ["--file", self.path("absent")],
        "Ollama capture import failed",
      ),
      ("missing-value", ["--file"], "Missing value"),
      ("large-input", ["--file", large], "4 MiB"),
    ] {
    self.reject(name, flags, fragment=reason)
  }
  for i, number in ["1e-400", "9007199254740990.5", "\"7\""] {
    let raw = "{\"model\":\"m\",\"response\":\"PRIVATE_X\",\"done\":true,\"prompt_eval_count\":\{number},\"eval_count\":0}"
    let path = self.save("numeric-\{i}.json", raw, track=true)
    self.reject("numeric-\{i}", ["--file", path], fragment="prompt_eval_count")
  }
  let big : Json = {
    "model": Json("x".repeat(1100000)),
    "response": "",
    "done": true,
    "prompt_eval_count": 1,
    "eval_count": 0,
  }
  let expanded = self.save("expands.json", big.stringify(), track=true)
  assert_true(@fs.file_size(expanded) < 4194304L)
  self.reject(
    "expanded-output",
    ["--file", expanded],
    fragment="output exceeds",
  )
}
