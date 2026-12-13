///|
async fn Run::anthropic_batch(self : Run) -> Unit {
  let fixture = self.fixture("anthropic-batch-results.jsonl")
  let base = ["--file", fixture, "--format", "anthropic"]
  let text = self.invoke("import", base)
  let report = @json.parse(text)
  let meta = field(report, "anthropicBatchImport")
  expect(report, { "sourceTotal": 8, "total": 3, "partial": true })
  expect(field(report, "summary"), {
    "tokens": 315,
    "missingCostCount": 3,
    "undatedCount": 3,
  })
  expect(meta, {
    "resultCounts": {
      "succeeded": 5,
      "errored": 1,
      "canceled": 1,
      "expired": 1,
    },
    "missingUsageCount": 1,
    "incompleteUsageCount": 1,
    "batchCompleteness": "unverified",
    "completeRowComponents": {
      "uncachedInputTokens": 110,
      "cacheCreationInputTokens": 120,
      "cacheReadInputTokens": 70,
      "outputTokens": 15,
    },
  })
  let data = rows(report)
  assert_eq(data.length(), 3)
  for i, tokens in [105, 0, 210] {
    expect(data[i], {
      "totalTokens": Json(tokens),
      "totalCostUsd": null,
      "date": "",
    })
  }
  let outcomes = rows(meta, name="outcomes")
  expect(field(outcomes.last().unwrap(), "components"), {
    "cacheReadInputTokens": null,
  })
  expect(outcomes[2], { "stopReason": "max_tokens" })
  check_report(report, self.invoke("report", base + ["--report"]))
  let labelled = self.document(
    "labels",
    base + ["--app", "review-β", "--provider", "operator-label"],
  )
  for row in rows(labelled) {
    expect(row, { "appType": "review-β", "providerId": "operator-label" })
  }
  let reopened = self.document("reopen", [text], other=true)
  expect(reopened, {
    "data": field(report, "data"),
    "summary": field(report, "summary"),
    "sourceTotal": 8,
    "partial": true,
  })
  absent(reopened, "anthropicBatchImport")
  let filtered = self.document(
    "filter",
    [text, "--model", "fixture-small"],
    other=true,
  )
  expect(filtered, { "total": 2, "sourceTotal": 8, "partial": true })
  expect(field(filtered, "summary"), { "tokens": 105 })
  expect(self.document("no-match", [text, "--model", "absent"], other=true), {
    "total": 0,
    "sourceTotal": 8,
    "partial": true,
  })
  let empty = self.save("empty.jsonl", "\r\n\n", track=true)
  expect(self.document("empty", ["--file", empty, "--format", "anthropic"]), {
    "total": 0,
  })
  let extra = self.save(
    "extra.jsonl",
    "{\"custom_id\":\"extra-expired\",\"result\":{\"type\":\"expired\"}}\n",
    track=true,
  )
  let combined = self.document("combined", base + ["--errors", extra])
  expect(combined, { "sourceTotal": 9 })
  expect(field(field(combined, "anthropicBatchImport"), "resultCounts"), {
    "expired": 2,
  })
  let invalid = self.save(
    "invalid.jsonl",
    "\n{\"PRIVATE_MALFORMED\"",
    track=true,
  )
  let first = read(fixture).split("\n").next().unwrap().to_owned()
  let duplicate = self.save("duplicate.jsonl", first + "\n", track=true)
  for
    (name, args, fragment) in [
      ("duplicate", base + ["--errors", duplicate], "duplicate custom_id"),
      (
        "invalid",
        ["--file", invalid, "--format", "anthropic"],
        "Line 2: invalid JSON",
      ),
      (
        "manifest",
        base + ["--requests", "never-open-this-file"],
        "only with --format openai",
      ),
      (
        "unknown-format",
        ["--file", fixture, "--format", "Anthropic"],
        "--format must be",
      ),
      ("missing-format", ["--file", fixture, "--format"], "Missing value"),
      ("default-is-openai", ["--file", fixture], "Expected response or error"),
      (
        "missing-file",
        ["--file", self.path("absent.jsonl"), "--format", "anthropic"],
        "Batch usage import failed",
      ),
    ] {
    self.reject(name, args, fragment~)
  }
  let openai = self.source + "/examples/usage/batch-results.jsonl"
  let old = self.document("openai-default", ["--file", openai])
  assert_eq(
    old,
    self.document("openai-explicit", ["--file", openai, "--format", "openai"]),
  )
  ignore(field(old, "batchImport"))
  for number in ["1e-400", "9007199254740990.5", "\"70\""] {
    let raw = @json.parse(first)
      .stringify()
      .replace(
        old="\"cache_read_input_tokens\":70",
        new="\"cache_read_input_tokens\":" + number,
      )
    let label = "numeric-\{self.cases.length()}"
    let path = self.save(label + ".jsonl", raw, track=true)
    self.reject(
      label,
      ["--file", path, "--format", "anthropic"],
      fragment="whole nonnegative",
    )
  }
  let suffix = "x".repeat(200)
  let expanded = Array::makei(8000, i => {
    "{\"custom_id\":\"\{i}\{suffix}\",\"result\":{\"type\":\"expired\"}}"
  })
  let large = self.save("expanded.jsonl", expanded.join("\n"), track=true)
  assert_true(@fs.file_size(large) < 4194304L)
  self.reject(
    "expanded-limit",
    ["--file", large, "--format", "anthropic"],
    fragment="output exceeds",
  )
}

///|
fn request(
  id : String,
  model~ : String = "requested-alias",
  endpoint~ : String = "/v1/chat/completions",
) -> Json {
  {
    "custom_id": Json(id),
    "method": "POST",
    "url": Json(endpoint),
    "body": {
      "model": Json(model),
      "messages": [{ "content": "PRIVATE_REQUEST_MARKER\n你好" }],
      "metadata": { "secret": "PRIVATE_METADATA_MARKER" },
    },
    "headers": { "authorization": "PRIVATE_AUTH_MARKER" },
  }
}

///|
fn manifest_text(requests : Array[Json]) -> String {
  requests.map(x => x.stringify()).join("\r\n\r\n") + "\r\n"
}

///|
async fn Run::batch_request_join(self : Run) -> Unit {
  let requests = [
    request("summarize-1"),
    request("summarize-2", model="请求模型\nβ", endpoint="/v1/responses"),
    request("missing-任务\nα"),
    request("expired-1"),
    request("reason-1", endpoint="/v1/responses"),
    request("missing-usage"),
  ]
  let manifest = self.save(
    "requests.jsonl",
    manifest_text(requests),
    track=true,
  )
  let empty = self.save("empty.jsonl", "\r\n", track=true)
  let base = [
    "--file",
    self.fixture("batch-results.jsonl"),
    "--errors",
    self.fixture("batch-errors.jsonl"),
  ]
  for i, other in [false, true] {
    let prefix = if other { [] } else { ["usage", "import-batch"] }
    let args = prefix + base
    let joined = args + ["--requests", manifest]
    let doc = self.document("joined-\{i}", joined, other~)
    let meta = field(doc, "batchImport")
    let join = field(meta, "requestJoin")
    expect(join, {
      "requestCount": 6,
      "matchedResultCount": 5,
      "missingResultCount": 1,
      "unexpectedResultCount": 1,
    })
    expect(doc, { "sourceTotal": 7, "partial": true })
    expect(field(doc, "summary"), { "tokens": 355, "missingCostCount": 3 })
    expect(meta, { "sourceResultCount": 6, "batchCompleteness": "unverified" })
    let outcomes = rows(join, name="outcomes")
    assert_eq(outcomes.length(), 7)
    for j, req in requests {
      expect(outcomes[j], { "customId": field(req, "custom_id") })
    }
    expect(outcomes[1], {
      "requestedModel": "请求模型\nβ",
      "responseModel": "moon-small",
      "requestEndpoint": "/v1/responses",
      "responseObject": "chat.completion",
    })
    expect(outcomes[2], { "outcome": "missing_result", "resultLine": null })
    expect(outcomes[3], { "outcome": "batch_error", "responseModel": null })
    expect(outcomes[4], { "responseState": "incomplete" })
    expect(outcomes[6], {
      "customId": "http-failed-1",
      "match": "unexpected_result",
      "outcome": "http_error",
    })
    let report = self.invoke("report-\{i}", joined + ["--report"], other~)
    assert_true(
      report.contains(
        "6 requests; 5 matched results; 1 missing results; 1 unexpected results",
      ),
    )
    let plain = self.document("result-only-\{i}", args, other~)
    expect(plain, { "sourceTotal": 6 })
    absent(field(plain, "batchImport"), "requestJoin")
    for row in rows(field(plain, "batchImport"), name="outcomes") {
      absent(row, "responseModel")
    }
    let missing = self.document(
      "all-missing-\{i}",
      prefix + ["--file", empty, "--requests", manifest],
      other~,
    )
    expect(missing, { "data": [], "sourceTotal": 6, "partial": true })
    expect(field(field(missing, "batchImport"), "requestJoin"), {
      "missingResultCount": 6,
    })
    let duplicate = self.save(
      "duplicate-request-\{i}.jsonl",
      manifest_text([requests[0], requests[0]]),
    )
    let malformed = self.save(
      "malformed-request-\{i}.jsonl",
      "\n{\"PRIVATE_REQUEST_MARKER\"",
    )
    let unsupported = self.save(
      "unsupported-request-\{i}.jsonl",
      manifest_text([request("x", endpoint="/v1/embeddings")]),
    )
    let oversized = self.save("oversized-request-\{i}.jsonl", " ".repeat(limit))
    for
      (label, bad) in [
        ("duplicate", duplicate),
        ("malformed", malformed),
        ("unsupported", unsupported),
        ("combined-limit", oversized),
      ] {
      let refusal = self.invoke(
        "refused-\{label}-\{i}",
        args + ["--requests", bad],
        other~,
        refusal=true,
      )
      assert_true(
        refusal.contains("no results imported") ||
        refusal.contains("combined 4 MiB"),
      )
    }
    self.reject("missing-value-\{i}", args + ["--requests"], other~)
    self.reject(
      "duplicate-option-\{i}",
      joined + ["--requests", manifest],
      other~,
    )
    self.reject(
      "missing-file-\{i}",
      args + ["--requests", self.path("absent.jsonl")],
      other~,
    )
  }
  self.verify_parity("joined")
  let joined = self.path("joined-0.stdout")
  let reopened = self.document("reopened", [
    "usage", "preview", "--file", joined,
  ])
  expect(reopened, { "sourceTotal": 7, "partial": true })
  expect(field(reopened, "summary"), { "tokens": 355 })
  self.compare(joined)
}
