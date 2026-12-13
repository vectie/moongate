///|
/// A run always owns a new output directory. Record even the expected failures.
priv struct Run {
  suite : String
  source : String
  out : String
  primary : String
  companion : String
  inputs : Map[String, String]
  cases : Array[Json]
}

///|
async fn digest(path : String) -> String {
  @crypto.bytes_to_hex_string(@crypto.sha256(@fs.read_file(path).binary()))
}

///|
async fn read(path : String) -> String {
  @fs.read_file(path).text()
}

///|
fn Run::path(self : Run, file : String) -> String {
  self.out + "/" + file
}

///|
async fn Run::fixture(
  self : Run,
  name : String,
  dir~ : String = "usage",
) -> String {
  let path = self.source + "/examples/" + dir + "/" + name
  self.inputs[path] = digest(path)
  path
}

///|
async fn Run::save(
  self : Run,
  name : String,
  text : String,
  track~ : Bool = false,
) -> String {
  let path = self.path(name)
  @fs.write_file(path, text, create_mode=CreateNew)
  if track {
    self.inputs[path] = digest(path)
  }
  path
}

///|
fn Run::csv_suite(self : Run) -> Bool {
  self.suite == "chat_capture" || self.suite == "usage_export"
}

///|
async fn Run::invoke(
  self : Run,
  name : String,
  args : Array[String],
  other~ : Bool = false,
  refusal~ : Bool = false,
) -> String {
  let exe = if other { self.companion } else { self.primary }
  let timeout = match self.suite {
    "batch_request_join" | "chat_capture" => 30000
    "usage_merge" => 45000
    "anthropic_batch" => 60000
    _ => 90000
  }
  let (code, stdout, stderr) = @async.with_timeout(timeout, () => {
    @process.collect_output(exe, args, cwd=self.source)
  })
  @fs.write_file(self.path(name + ".stdout"), stdout, create_mode=CreateNew)
  @fs.write_file(self.path(name + ".stderr"), stderr, create_mode=CreateNew)
  let text = stdout.text()
  for stream in [text, stderr.text()] {
    guard !stream.contains("PRIVATE_") && !stream.contains("SECRET_") else {
      fail("\{name}: synthetic private marker leaked")
    }
  }
  if refusal {
    guard code != 0 else { fail("\{name}: expected refusal") }
    match self.suite {
      "anthropic_batch"
      | "batch_request_join"
      | "ollama_capture"
      | "usage_merge" => assert_eq(code, 1)
      "chat_capture" | "usage_export" => assert_eq(text, "")
      _ => ()
    }
  } else {
    guard code == 0 else {
      fail("\{name}: unexpected exit \{code}, see \{self.out}")
    }
  }
  let receipt : Json = if self.csv_suite() {
    { "name": Json(name), "exit": Json(code) }
  } else {
    { "case": Json(name), "exit": Json(code) }
  }
  self.cases.push(receipt)
  // Main reports failures on stderr. Some standalone importers use stdout.
  if refusal && text.is_empty() {
    stderr.text()
  } else {
    text
  }
}

///|
async fn Run::document(
  self : Run,
  name : String,
  args : Array[String],
  other~ : Bool = false,
) -> Json {
  @json.parse(self.invoke(name, args, other~))
}

///|
async fn Run::reject(
  self : Run,
  name : String,
  args : Array[String],
  fragment~ : String = "",
  other~ : Bool = false,
) -> Unit {
  let output = self.invoke(name, args, refusal=true, other~)
  if fragment != "" {
    guard output.contains(fragment) else {
      fail("\{name}: expected \{fragment}")
    }
  }
}

///|
fn field(value : Json, name : String) -> Json raise {
  guard value is Object(obj) && obj.get(name) is Some(v) else {
    fail("Missing field \{name}")
  }
  v
}

///|
fn rows(value : Json, name~ : String = "data") -> Array[Json] raise {
  guard field(value, name) is Array(items) else {
    fail("Expected array \{name}")
  }
  items
}

///|
/// Check only named fields, comparing each named value exactly, including nulls.
fn expect(value : Json, fields : Map[String, Json]) -> Unit raise {
  for name, expected in fields {
    assert_eq(field(value, name), expected, msg=name)
  }
}

///|
fn check_report(value : Json, text : String) -> Unit raise {
  guard field(value, "report") is String(report) else {
    fail("Expected report")
  }
  assert_eq(text, report + "\n")
}

///|
async fn Run::file_args(self : Run, names : Array[String]) -> Array[String] {
  let args = []
  for name in names {
    args.push("--file")
    args.push(self.fixture(name))
  }
  args
}

///|
let limit : Int32 = 4 * 1024 * 1024

///|
async fn Run::large(self : Run, name : String, track~ : Bool = false) -> String {
  self.save(name, " ".repeat(limit + 1), track~)
}

///|
async fn Run::verify_parity(self : Run, label : String) -> Unit {
  for name in [label, "report"] {
    assert_eq(
      read(self.path(name + "-0.stdout")),
      read(self.path(name + "-1.stdout")),
    )
  }
}

///|
async fn Run::compare(self : Run, before : String) -> Unit {
  let result = self.document("comparison", [
    "usage",
    "compare",
    "--before",
    before,
    "--after",
    self.path("reopened.stdout"),
  ])
  let summary = field(result, "summary")
  expect(field(summary, "delta"), { "tokens": 0 })
  expect(summary, { "estimatedUsdDelta": null })
}
