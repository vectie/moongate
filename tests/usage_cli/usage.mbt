///|
async fn Run::usage_latency(self : Run) -> Unit {
  let file = self.fixture("latency.csv")
  let base = ["--file", file]
  let args = ["usage", "latency"] + base
  let doc = self.document("main", args)
  assert_eq(doc, self.document("companion", base, other=true))
  expect(doc, {
    "summary": {
      "rows": 4,
      "sampleCount": 3,
      "missingLatencyCount": 1,
      "p50Ms": 25.5,
      "p95Ms": 350,
      "p99Ms": 350,
      "maxMs": 350,
    },
  })
  expect(rows(doc, name="slowest")[0], { "requestId": "latency-three" })
  let filtered = self.document(
    "filtered",
    args +
    [
      "--provider", "fixture-east", "--start-day", "2026-10-08", "--end-day", "2026-10-08",
    ],
  )
  expect(filtered, { "selectedRows": 2 })
  expect(field(filtered, "summary"), { "p50Ms": 0 })
  assert_true(
    self
    .invoke("report", base + ["--report"], other=true)
    .contains("nearest rank"),
  )
  expect(
    field(self.document("empty", args + ["--model", "absent"]), "summary"),
    { "p95Ms": null },
  )
  for
    (name, extra) in [
      ("duplicate", base),
      ("unknown", ["--bogus"]),
      ("bad-date", ["--start-day", "2026-02-30"]),
      ("reversed", ["--start-day", "2026-10-10", "--end-day", "2026-10-09"]),
    ] {
    self.reject(name, args + extra)
  }
  self.reject("missing-file", ["--file", self.path("absent.csv")], other=true)
  let raw : Json = {
    "sourceCoverageUnknown": true,
    "data": [
      {
        "model": "m",
        "totalTokens": 1,
        "latencyMs": 5,
        "prompt": "SECRET_PAYLOAD",
        "apiKey": "SECRET_KEY",
      },
    ],
  }
  let secret = self.save("local-redaction.json", raw.stringify())
  expect(
    field(
      self.document("redacted", ["usage", "latency", "--file", secret]),
      "source",
    ),
    { "partial": true },
  )
  let invalid = self.save(
    "invalid-latency.json", "[{\"model\":\"m\",\"totalTokens\":1,\"latencyMs\":-1}]",
  )
  self.reject(
    "invalid-hidden",
    ["--file", invalid, "--model", "absent"],
    other=true,
  )
  self.reject(
    "input-byte-limit",
    ["--file", self.large("oversize-input.json")],
    other=true,
  )
  let id = "x".repeat(200000)
  let projected : Array[Json] = Array::makei(12, i => {
    "requestId": Json(id),
    "model": "m",
    "totalTokens": 0,
    "latencyMs": Json(i),
  })
  let expanded = self.save("oversize-output.json", Json(projected).stringify())
  self.reject("output-byte-limit", ["--file", expanded], other=true)
}

///|
async fn Run::usage_price(self : Run) -> Unit {
  let file = self.fixture("pricing.csv")
  let rates = self.fixture("rates.json")
  let base = ["--file", file, "--rates", rates]
  let text = self.invoke("priced", base)
  let price = @json.parse(text)
  ignore(self.save("scenario.json", text))
  expect(field(price, "summary"), {
    "knownEstimatedUsd": 4,
    "missingCostCount": 2,
  })
  expect(field(price, "usagePricing"), {
    "pairedDeltaUsd": -1,
    "originalKnownEstimatedUsd": 15,
  })
  expect(rows(price)[1], { "totalCostUsd": 0 })
  expect(rows(price)[2], { "inputTokens": null, "totalCostUsd": null })
  let filtered = self.document(
    "explorer-filtered",
    [text, "--provider", "fixture-east"],
    other=true,
  )
  expect(field(filtered, "summary"), {
    "requests": 3,
    "knownEstimatedUsd": 4,
    "missingCostCount": 1,
  })
  absent(filtered, "usagePricing")
  let report = self.invoke("report", base + ["--report"])
  for phrase in ["Hypothetical", "not provider prices", "USD"] {
    assert_true(report.contains(phrase))
  }
  for
    (name, extra) in [
      ("duplicate", ["--file", file]),
      ("unknown", ["--bad"]),
      ("report-twice", ["--report", "--report"]),
    ] {
    self.reject(name, base + extra)
  }
  self.reject("missing-rates", ["--file", file])
  self.reject("missing-file", [
    "--file",
    self.path("absent.csv"),
    "--rates",
    rates,
  ])
  let card = @json.parse(read(rates))
  let prices = rows(card, name="rates")
  prices.push(prices[0])
  let dup = self.save("duplicate-rates.json", card.stringify())
  self.reject("duplicate-rate", ["--file", file, "--rates", dup])
  let raw : Json = {
    "sourceTotal": 8,
    "sourceCoverageUnknown": true,
    "data": [
      {
        "model": "fixture-small",
        "providerId": "fixture-east",
        "inputTokens": 0,
        "outputTokens": 0,
        "prompt": "SECRET_PROMPT",
        "apiKey": "SECRET_KEY",
      },
    ],
  }
  let partial = self.save("partial.jsonl", raw.stringify())
  let redacted = self.invoke("partial-redacted", [
    "--file", partial, "--rates", rates,
  ])
  expect(self.document("partial-reopened", [redacted], other=true), {
    "partial": true,
    "sourceCoverageUnknown": true,
    "sourceTotal": 8,
  })
  let requests : Array[Json] = [
    {
      "model": "fixture-small",
      "providerId": "fixture-east",
      "inputTokens": 1000000,
      "outputTokens": 0,
    },
    {
      "model": "fixture-small",
      "providerId": "fixture-east",
      "inputTokens": 0,
      "outputTokens": 0,
    },
  ]
  let jsonl = self.save(
    "requests.jsonl",
    requests.map(x => x.stringify() + "\n").join(""),
  )
  let normalized = self.document("jsonl", ["--file", jsonl, "--rates", rates])
  expect(field(normalized, "summary"), { "knownEstimatedUsd": 2 })
  self.reject("input-limit", [
    "--file",
    self.large("oversize.json"),
    "--rates",
    rates,
  ])
  let row : Json = {
    "requestId": Json("x".repeat(200000)),
    "model": "fixture-small",
    "providerId": "fixture-east",
    "inputTokens": 0,
    "outputTokens": 0,
  }
  let expanded = self.save(
    "expanded.json",
    Json(Array::make(12, row)).stringify(),
  )
  self.reject("output-limit", ["--file", expanded, "--rates", rates])
}
