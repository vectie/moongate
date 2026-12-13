///|
/// Independent reader for the export tests. Newlines inside a quoted field
/// belong to the value. Outside a field the exporter uses CRLF or LF.
fn csv(text : String) -> Array[Map[String, String]] raise {
  let chars = text.to_array()
  let records : Array[Array[String]] = []
  let mut record = []
  let cell = StringBuilder()
  let mut quoted = false
  let mut closed = false
  for i = 0; i < chars.length(); {
    let c = chars[i]
    if quoted {
      if c == '"' {
        if i + 1 < chars.length() && chars[i + 1] == '"' {
          cell.write_char('"')
          continue i + 2
        }
        quoted = false
        closed = true
      } else {
        cell.write_char(c)
      }
    } else if c == ',' || c == '\n' || c == '\r' {
      record.push(cell.to_string())
      cell.reset()
      closed = false
      if c != ',' {
        records.push(record)
        record = []
        if c == '\r' && i + 1 < chars.length() && chars[i + 1] == '\n' {
          continue i + 2
        }
      }
    } else if closed {
      fail("Unexpected character after a quoted CSV value")
    } else if c == '"' {
      guard cell.is_empty() else { fail("Unexpected CSV quote") }
      quoted = true
    } else {
      cell.write_char(c)
    }
    continue i + 1
  }
  guard !quoted else { fail("Unterminated CSV value") }
  if !record.is_empty() || !cell.is_empty() || closed {
    record.push(cell.to_string())
    records.push(record)
  }
  guard records is [header, .. rest] else { fail("Missing CSV header") }
  let result = []
  for values in rest {
    assert_eq(values.length(), header.length())
    let row : Map[String, String] = Map([])
    for i, key in header {
      guard !row.contains(key) else { fail("Duplicate CSV header") }
      row[key] = values[i]
    }
    result.push(row)
  }
  result
}

///|
fn sum_column(group : Array[Map[String, String]], name : String) -> Int32 raise {
  let mut sum = 0
  for row in group {
    sum += @string.parse_int(row[name])
  }
  sum
}

///|
async fn Run::usage_export(self : Run) -> Unit {
  let samples : Array[Json] = [
    {
      "requestId": "001",
      "appType": "codex",
      "providerId": "team",
      "model": "small",
      "date": "2026-10-09",
      "inputTokens": 10,
      "outputTokens": 2,
      "totalCostUsd": 0.25,
    },
    {
      "requestId": "=HYPERLINK(\"https://invalid.test\")",
      "appType": "+formula",
      "providerId": "@provider",
      "model": "\t-1,\"moon\"\n新",
      "totalTokens": 3,
    },
    {
      "requestId": "003",
      "appType": "codex",
      "providerId": "team",
      "model": "small",
      "date": "2026-10-08",
      "totalTokens": 0,
      "totalCostUsd": 0,
    },
  ]
  let source : Json = {
    "data": Json(samples),
    "total": 9,
    "sourceCoverageUnknown": true,
  }
  let file = self.save("usage.json", source.stringify(), track=true)
  let args = ["--file", file]
  let requests = csv(self.invoke("requests", args))
  assert_eq(requests.length(), 3)
  assert_eq(requests[0]["requestId"], "'001")
  assert_eq(requests[0]["inputTokens"], "10")
  assert_eq(requests[0]["totalCostUsd"], "0.25")
  assert_eq(requests[1]["inputTokens"], "")
  assert_eq(requests[1]["totalCostUsd"], "")
  assert_eq(requests[1]["model"], "'\t-1,\"moon\"\n新")
  assert_true(requests[1]["requestId"].has_prefix("'=HYPERLINK"))
  assert_eq(requests[2]["totalCostUsd"], "0")
  for row in requests {
    assert_eq(row["partialSource"], "true")
    assert_eq(row["sourceCoverageUnknown"], "true")
    assert_eq(row["sourceTotal"], "9")
  }
  let summary = csv(self.invoke("summary", args + ["--view", "summary"]))[0]
  for
    key, value in {
      "requests": "3",
      "tokens": "15",
      "knownEstimatedUsd": "0.25",
      "missingCostCount": "1",
      "undatedCount": "1",
    } {
    assert_eq(summary[key], value)
  }
  for view in ["model", "provider", "app", "day"] {
    let group = csv(self.invoke(view, args + ["--view", view]))
    assert_eq(sum_column(group, "requests"), 3)
    assert_eq(sum_column(group, "tokens"), 15)
    assert_eq(sum_column(group, "missingCostCount"), 1)
  }
  let filtered = csv(
    self.invoke(
      "filtered",
      args +
      ["--app", "codex", "--start-day", "2026-10-09", "--end-day", "2026-10-09"],
    ),
  )
  assert_eq(filtered.length(), 1)
  assert_eq(filtered[0]["requestId"], "'001")
  assert_eq(filtered[0]["filteredRows"], "1")
  let no_match = args + ["--model", "missing"]
  assert_true(csv(self.invoke("no-match", no_match)).is_empty())
  let empty = csv(
      self.invoke("no-match-summary", no_match + ["--view", "summary"]),
    )[0]
  assert_eq(empty["requests"], "0")
  assert_eq(empty["sourceTotal"], "9")
  assert_eq(empty["partialSource"], "true")
  let input = self.save(
    "input.csv", "model,totalTokens,date,costUsd\na,2,2026-10-09T01:00:00+02:00,\nb,0,2026-10-09,0\n",
  )
  let parsed = csv(
    self.invoke("csv-input", [
      "--file", input, "--start-day", "2026-10-08", "--end-day", "2026-10-08",
    ]),
  )
  assert_eq(parsed.length(), 1)
  assert_eq(parsed[0]["requestId"], "'row-1")
  assert_eq(parsed[0]["date"], "'2026-10-08")
  assert_eq(parsed[0]["totalCostUsd"], "")
  let jsonl = self.save(
    "input.jsonl",
    samples.map(x => x.stringify()).join("\n"),
  )
  assert_eq(csv(self.invoke("jsonl", ["--file", jsonl])).length(), 3)
  for
    (name, extra) in [
      ("duplicate", args),
      ("view", ["--view", "x"]),
      ("unknown", ["--unknown", "x"]),
      ("missing-value", ["--model"]),
      ("bad-date", ["--start-day", "2026-02-30"]),
    ] {
    self.reject(name, args + extra)
  }
  let bad = self.save("invalid.json", "[{\"model\":\"x\",\"totalTokens\":-1}]")
  self.reject("bad-record", ["--file", bad])
  self.reject("input-limit", ["--file", self.large("too-big.json")])
}

///|
async fn Run::chat_capture(self : Run) -> Unit {
  let args = self.file_args([
    "chat-completion.json", "chat-stream.sse", "chat-interrupted.sse", "chat-error.json",
  ])
  let text = self.invoke(
    "import-four",
    args + ["--app", "saved-client", "--provider", "saved-route"],
  )
  let result = @json.parse(text)
  expect(result, {
    "sourceTotal": 4,
    "sourceCoverageUnknown": true,
    "partial": true,
  })
  expect(field(result, "summary"), { "tokens": 37, "missingCostCount": 2 })
  expect(field(result, "chatCaptureImport"), {
    "stateCounts": { "completed": 2, "incomplete": 1, "errored": 1, "empty": 0 },
  })
  let data = rows(result)
  assert_eq(data.length(), 2)
  expect(data[0], { "requestId": "chat-json-fixture", "date": "2026-10-09" })
  expect(data[1], { "captureIndex": 2 })
  for row in data {
    expect(row, { "totalCostUsd": null })
  }
  assert_false(text.contains("cached_tokens"))
  let normalized = self.save("usage.json", text)
  assert_true(
    self
    .invoke("report", args + ["--report"])
    .contains("Recorded tokens with complete terminal usage: 37"),
  )
  let filtered = csv(
    self.invoke(
      "csv-filter",
      [
        "--file", normalized, "--start-day", "2026-10-09", "--end-day", "2026-10-09",
      ],
      other=true,
    ),
  )
  assert_eq(filtered.length(), 1)
  assert_eq(filtered[0]["requestId"], "'chat-json-fixture")
  assert_eq(filtered[0]["totalTokens"], "12")
  assert_eq(filtered[0]["totalCostUsd"], "")
  assert_eq(filtered[0]["sourceCoverageUnknown"], "true")
  assert_eq(filtered[0]["sourceTotal"], "4")
  let summary = csv(
      self.invoke(
        "csv-summary",
        ["--file", normalized, "--view", "summary"],
        other=true,
      ),
    )[0]
  assert_eq(summary["tokens"], "37")
  assert_eq(summary["missingCostCount"], "2")
  let original = read(args[1])
  guard @json.parse(original) is Object(obj) else {
    fail("Missing chat fixture")
  }
  obj["id"] = "missing"
  obj["usage"] = Json::null()
  let missing = self.save("missing.json", Json::object(obj).stringify())
  let check = self.document("missing", ["--file", missing])
  expect(check, { "data": [], "sourceTotal": 1 })
  expect(rows(field(check, "chatCaptureImport"), name="outcomes")[0], {
    "usageState": "missing",
  })
  let cut = self.save(
    "unframed.sse",
    read(args[3]).trim_end().to_owned() + "\n",
  )
  expect(self.document("unframed", ["--file", cut]), { "data": [] })
  let malformed = self.save(
    "malformed.sse", "data: {PRIVATE_SYNTHETIC_BROKEN\n\n",
  )
  self.reject("malformed", ["--file", malformed])
  let duplicate = self.save("same-request.json", original)
  self.reject("duplicate-id", ["--file", args[1], "--file", duplicate])
  self.reject("duplicate-path", ["--file", args[1], "--file", args[1]])
  self.reject("unknown-option", ["--file", args[1], "--unknown", "x"])
  self.reject("missing-value", ["--file"])
  self.reject("input-limit", ["--file", self.large("too-big.json")])
}
