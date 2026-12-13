///|
fn merge_row(
  id~ : String = "request-a",
  model~ : String = "small",
  fields~ : Map[String, Json] = Map([]),
) -> String {
  let record : Map[String, Json] = {
    "requestId": Json(id),
    "model": Json(model),
    "app": "codex",
    "provider": "fixture",
    "totalTokens": 10,
  }
  for key, value in fields {
    record[key] = value
  }
  Json([record]).stringify()
}

///|
async fn Run::usage_merge(self : Run) -> Unit {
  let one = self.fixture("merge-page-one.json")
  let two = self.fixture("merge-page-two.csv")
  let conflict = self.save(
    "conflict.json",
    merge_row(fields={
      "costUsd": 2,
      "date": "2026-10-01",
      "prompt": "PRIVATE_SENTINEL",
    }),
    track=true,
  )
  let anonymous = self.save(
    "anonymous.json",
    "[{\"model\":\"small\",\"totalTokens\":1}]",
    track=true,
  )
  let legacy = self.save("legacy.json", merge_row(id="row-1"), track=true)
  let empty = self.save("empty.json", "[]", track=true)
  let broken = self.save("broken.json", "{\"PRIVATE_SENTINEL\"", track=true)
  let oversize = self.save("oversize.json", " ".repeat(limit), track=true)
  let unknown = self.save(
    "unknown.json",
    merge_row(fields={ "costUsd": null, "date": "2026-10-01" }),
    track=true,
  )
  let expanded = self.save(
    "expanded.json",
    merge_row(id="expanded", model="m".repeat(1600000)),
    track=true,
  )
  let summary : Json = {
    "requests": 3,
    "tokens": 60,
    "knownEstimatedUsd": 0.5,
    "missingCostCount": 1,
    "undatedCount": 0,
  }
  for i, other in [false, true] {
    let prefix = if other { [] } else { ["usage", "merge"] }
    let start = prefix + ["--scope", "fixture-gateway", "--file", one, "--file"]
    let base = start + [two]
    let result = self.document("merged-\{i}", base, other~)
    expect(result, {
      "schema": "moongate.usage-file.v1",
      "summary": summary,
      "sourceTotal": 3,
      "partial": true,
      "sourceCoverageUnknown": true,
    })
    let meta = field(result, "usageMerge")
    expect(meta, { "inputRows": 4, "uniqueRows": 3, "duplicateRows": 1 })
    let data = rows(result)
    assert_eq(data.length(), 3)
    for j, id in ["request-a", "request-b", "request-c"] {
      expect(data[j], { "requestId": Json(id) })
    }
    expect(rows(meta, name="sources")[0], { "sourceTotal": 4 })
    assert_eq(rows(meta, name="occurrences").length(), 4)
    let report = self.invoke("report-\{i}", base + ["--report"], other~)
    assert_true(
      report.contains(
        "4 input rows; 3 unique requests; 1 identical duplicate rows",
      ),
    )
    for
      (label, file, fragment) in [
        ("conflict", conflict, "Conflicting requestId"),
        ("unknown-vs-zero", unknown, "Conflicting requestId"),
        ("anonymous", anonymous, "explicit nonempty requestId"),
        ("legacy", legacy, "may be synthetic"),
        ("broken", broken, "Invalid JSON"),
        ("combined-limit", oversize, "combined 4 MiB"),
      ] {
      self.reject("\{label}-\{i}", start + [file], fragment~, other~)
    }
    self.reject(
      "output-limit-\{i}",
      prefix + ["--scope", "x", "--file", expanded, "--file", empty],
      fragment="reopen limit",
      other~,
    )
    self.reject(
      "missing-scope-\{i}",
      prefix + ["--file", one, "--file", two],
      other~,
    )
    self.reject("duplicate-scope-\{i}", base + ["--scope", "other"], other~)
    self.reject("unknown-option-\{i}", base + ["--replace"], other~)
    self.reject(
      "one-file-\{i}",
      prefix + ["--scope", "x", "--file", one],
      other~,
    )
    self.reject("missing-file-value-\{i}", base + ["--file"], other~)
    self.reject(
      "missing-file-\{i}",
      prefix +
      ["--scope", "x", "--file", one, "--file", self.path("absent.json")],
      other~,
    )
  }
  self.verify_parity("merged")
  let merged = self.path("merged-0.stdout")
  let args = ["usage", "preview", "--file", merged]
  expect(self.document("reopened", args), {
    "partial": true,
    "sourceCoverageUnknown": true,
    "usageMergeScope": "fixture-gateway",
    "summary": summary,
  })
  expect(self.document("filtered", args + ["--model", "absent"]), {
    "data": [],
    "partial": true,
    "sourceCoverageUnknown": true,
  })
  self.compare(merged)
  let again = self.document("again", [
    "usage", "merge", "--scope", "fixture-gateway", "--file", merged, "--file", two,
  ])
  expect(again, {
    "summary": summary,
    "partial": true,
    "data": field(@json.parse(read(merged)), "data"),
  })
  self.reject(
    "wrong-scope",
    [
      "usage",
      "merge",
      "--scope",
      "other",
      "--file",
      self.path("reopened.stdout"),
      "--file",
      empty,
    ],
    fragment="scope differs",
  )
}
