///|
/// Use the same per-suite executable arguments as the original process checks.
let binaries : Map[String, (String, String)] = {
  "usage_export": ("export_usage_csv", ""),
  "chat_capture": ("import_chat_capture", "export_usage_csv"),
  "ollama_capture": ("import_ollama_capture", "import_usage_csv"),
  "anthropic_batch": ("import_batch_usage", "import_usage_csv"),
  "batch_request_join": ("main", "import_batch_usage"),
  "har_diagnostics": ("inspect_har", ""),
  "usage_latency": ("main", "latency_usage"),
  "usage_merge": ("main", "merge_usage"),
  "usage_price": ("price_usage", "import_usage_csv"),
}

///|
async fn checked(program : String, args : Array[String]) -> String {
  let (code, out, _) = @process.collect_output(program, args)
  guard code == 0 else { fail("\{program} exited with \{code}") }
  out.text().trim().to_owned()
}

///|
async fn require_space(dir : String) -> Unit {
  let disk = checked("df", ["-Pk", dir])
  let line = disk.split("\n").to_array().last().unwrap()
  let cols = line.split(" ").filter(s => !s.is_empty()).to_array()
  guard cols.length() >= 4 && @string.parse_int64(cols[3]) > 4194304L else {
    fail("Preserve the 4 GiB free space reserve")
  }
}

///|
async fn Run::finish(self : Run) -> Unit {
  for path, sha in self.inputs {
    assert_eq(digest(path), sha, msg=path)
  }
  let n = self.cases.length()
  let fields : Map[String, Json] = { "passed": true }
  let mut file = "verification.json"
  match self.suite {
    "chat_capture" | "usage_export" => {
      fields["cases"] = Json(self.cases)
      fields["sourceCommit"] = Json(
        checked("git", ["-C", self.source, "rev-parse", "HEAD"]),
      )
      fields["sourceTree"] = Json(
        checked("git", ["-C", self.source, "rev-parse", "HEAD^{tree}"]),
      )
      fields["executableSha256"] = Json(digest(self.primary))
      if self.suite == "chat_capture" {
        fields["exporterSha256"] = Json(digest(self.companion))
        fields["inputSha256Unchanged"] = Json(self.inputs)
        fields["qualified"] = "Native capture import and CSV export with an independent MoonBit reader. Offline fixtures only."
      } else {
        fields["inputSha256Unchanged"] = Json(
          self.inputs[self.path("usage.json")],
        )
        fields["qualified"] = "Native export and independent MoonBit CSV reader. No spreadsheet UI or provider."
      }
    }
    "usage_price" | "usage_latency" | "har_diagnostics" => {
      file = "result.json"
      fields["process_cases"] = Json(n)
      if self.suite == "usage_price" {
        fields["input_sha256_before_after"] = Json(self.inputs)
        fields["journey"] = "Usage CSV to hypothetical USD priced JSON to explorer provider filter"
        fields["main_cli"] = "Standalone price and explorer commands only"
      } else {
        fields["fixture_sha256_before_after"] = Json(
          self.inputs.values().to_array()[0],
        )
        if self.suite == "har_diagnostics" {
          fields["journey"] = "Mixed HAR capture, errors, 429 and origin filters, entry 6 timing detail and report"
          fields["main_cli"] = "Standalone inspect_har command only"
        }
      }
    }
    _ => {
      fields["processCases"] = Json(self.cases)
      if self.suite == "usage_merge" || self.suite == "batch_request_join" {
        fields["sourceHashesUnchanged"] = Json(self.inputs)
        fields["mainSha256"] = Json(digest(self.primary))
        fields["companionSha256"] = Json(digest(self.companion))
      } else {
        fields["inputHashesUnchanged"] = Json(self.inputs)
        fields["importerSha256"] = Json(digest(self.primary))
        fields["explorerSha256"] = Json(digest(self.companion))
      }
    }
  }
  ignore(self.save(file, Json::object(fields).stringify(indent=2) + "\n"))
  println("\{self.suite}: \{n} process cases passed")
}

///|
async fn run_suite(
  suite : String,
  exe : String,
  second : String,
  base : String,
  dest : String,
) -> Unit {
  let source = @fs.realpath(base)
  let primary = @fs.realpath(exe)
  let companion = if second.is_empty() { "" } else { @fs.realpath(second) }
  let lock_name = @env.get_env_var("MOON_NATIVE_LOCK").unwrap_or("")
  let needs_lock = suite == "usage_export" || suite == "chat_capture"
  if needs_lock && lock_name.is_empty() {
    fail("Set MOON_NATIVE_LOCK to a shared lock file")
  }
  let lock = if (needs_lock || suite == "ollama_capture") &&
    !lock_name.is_empty() {
    Some(
      @fs.open(lock_name, mode=WriteOnly, create_mode=OpenOrCreate, append=true),
    )
  } else {
    None
  }
  defer (if lock is Some(file) { file.close() })
  if lock is Some(file) {
    file.lock(Exclusive)
  }
  if suite == "ollama_capture" {
    require_space(source)
  }
  @fs.mkdir(dest, recursive=true)
  let out = @fs.realpath(dest)
  if needs_lock {
    require_space(out)
  }
  let run : Run = {
    suite,
    source,
    primary,
    companion,
    out,
    inputs: {},
    cases: [],
  }
  match suite {
    "usage_export" => run.usage_export()
    "chat_capture" => run.chat_capture()
    "ollama_capture" => run.ollama_capture()
    "anthropic_batch" => run.anthropic_batch()
    "batch_request_join" => run.batch_request_join()
    "usage_merge" => run.usage_merge()
    "usage_latency" => run.usage_latency()
    "usage_price" => run.usage_price()
    "har_diagnostics" => run.har_diagnostics()
    _ => fail("Unknown suite \{suite}")
  }
  run.finish()
}

///|
async fn main {
  match @env.args()[1:] {
    ["all", bin, source, dest] => {
      @fs.mkdir(dest, recursive=true)
      for suite, (a, b) in binaries {
        let exe = name => bin + "/" + name + "/" + name + ".exe"
        run_suite(
          suite,
          exe(a),
          if b == "" {
            ""
          } else {
            exe(b)
          },
          source,
          dest + "/" + suite,
        )
      }
    }
    [suite, a, source, dest] if binaries.get(suite) is Some((_, "")) =>
      run_suite(suite, a, "", source, dest)
    [suite, a, b, source, dest] if binaries.get(suite) is Some((_, other)) &&
      other != "" => run_suite(suite, a, b, source, dest)
    _ =>
      fail(
        "Expected all CMD_BUILD_DIR SOURCE NEW_OUTPUT or SUITE EXE [COMPANION] SOURCE NEW_OUTPUT",
      )
  }
}
