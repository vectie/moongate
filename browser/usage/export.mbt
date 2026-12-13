///|
/// Quote every cell. Neutralize spreadsheet formulas even after leading
/// whitespace or control characters, retaining a literal copy for display.
fn csv_cell(value : String) -> String {
  let mut prefix = ""
  let mut first = true
  for c in value {
    let control = c.to_int() < 32 || c.to_int() == 127
    if first && control {
      prefix = "'"
      break
    }
    first = false
    if control || c.is_whitespace() || c.to_int() == 65279 {
      continue
    }
    if c == '=' || c == '+' || c == '-' || c == '@' {
      prefix = "'"
    }
    break
  }
  "\"" + prefix + value.replace_all(old="\"", new="\"\"") + "\""
}

///|
fn csv_line(values : Array[String]) -> String {
  values.map(csv_cell).join(",") + "\r\n"
}

///|
fn page_csv() -> Value {
  let snap = snapshot()
  let rows = get(snap, "rows")
  if loading() || size(rows) == 0 {
    return nil()
  }
  let context = [
    "Displayed page only",
    (integer(get(snap, "page")) + 1).to_string(),
    string(get(snap, "total")),
    description(get(snap, "query")),
  ]
  let out = StringBuilder()
  let headers = [
      "Export scope", "Page", "Matching retained requests", "Applied query",
    ] +
    safe(at(rows, 0)).map(v => v.0)
  out.write_string(csv_line(headers))
  each(rows, fn(row) {
    out.write_string(csv_line(context + safe(row).map(v => v.1)))
  })
  arg(out.to_string())
}

///|
fn report() -> Value {
  if busy() || !truth(selected()) || !truth(snapshot()) {
    return nil()
  }
  let lines = [
    "MoonGate selected retained request",
    "Estimated usage cost, not a billing statement.",
    "Zero cost/latency can mean unavailable in the source. Prompts, credentials and raw errors are excluded.",
    description(get(snapshot(), "query")),
    "",
  ]
  for (name, value) in safe(selected()) {
    lines.push(name + ": " + value)
  }
  arg(lines.join("\n") + "\n")
}

///|
fn export_request(kind : String) -> Unit {
  if kind == "page" {
    let contents = page_csv()
    if truth(contents) {
      download(
        contents,
        "text/csv",
        "moongate-retained-page-" +
        (integer(get(snapshot(), "page")) + 1).to_string() +
        ".csv",
      )
    }
  } else {
    download(report(), "text/plain", "moongate-selected-request.txt")
  }
}

///|
fn collection_csv() -> Value {
  let entries = collection()
  if size(entries) == 0 {
    return nil()
  }
  let headers = ["Export scope", "Observed UTC", "Source page", "Applied query"]
  each(get(at(entries, 0), "fields"), pair => headers.push(text(at(pair, 0))))
  let out = StringBuilder()
  out.write_string(csv_line(headers))
  each(entries, fn(entry) {
    let scope = "Selected observations only; not complete history or a billing statement" +
      (if has(entry, "fromReviewFile") {
        "; unverified local review file"
      } else {
        ""
      })
    let line = [
      scope,
      field(entry, "observedAt"),
      (integer(get(entry, "page")) + 1).to_string(),
      field(entry, "query"),
    ]
    each(get(entry, "fields"), pair => line.push(text(at(pair, 1))))
    out.write_string(csv_line(line))
  })
  arg(out.to_string())
}

///|
fn download_collection() -> Unit {
  download(
    collection_csv(),
    "text/csv",
    "moongate-selected-request-observations.csv",
  )
}

///|
test "CSV output neutralizes formulas, control prefixes and internal quotes" {
  assert_eq(csv_cell("  =1+2"), "\"'  =1+2\"")
  assert_eq(csv_cell("\tab"), "\"'\tab\"")
  assert_eq(csv_cell("ab\"cd"), "\"ab\"\"cd\"")
}
