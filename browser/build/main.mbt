///|
fn data(path : String) -> Json raise {
  @json.parse(@fs.read_file_to_string(path))
}

///|
fn generate_i18n() -> String raise {
  let catalogs : Json = {
    "en-US": data("../locales/en-US.json"),
    "zh-Hans": data("../locales/zh-Hans.json"),
    "labels": data("i18n/labels.json"),
    "templates": data("i18n/templates.json"),
  }
  let runtime = @fs.read_file_to_string("_build/js/release/build/i18n/i18n.js")
  let slot = "\"__MOONGATE_CATALOG_V1__\""
  guard runtime.split(slot).count() == 2 else {
    fail("Expected exactly one MoonGate catalog slot")
  }
  let literal = Json::string(catalogs.stringify())
    .stringify()
    .replace_all(old="<", new="\\u003c")
  runtime.replace_all(old=slot, new=literal)
}

///|
fn main {
  let check = @env.args().contains("--check")
  try {
    for
      (name, asset) in [
        ("i18n", "moonsuite-i18n"),
        ("register", "openclaw-register"),
        ("suite", "moongate-suite"),
        ("core", "moongate-core"),
        ("setup", "moongate-setup"),
        ("setup_test", "moongate-setup"),
        ("requests_test", "moongate-requests"),
        ("framework", "moongate-frameworks"),
        ("shell", "moongate"),
        ("usage", "moongate-usage"),
        ("binding_test", "moongate-binding-plan"),
        ("usage_file_test", "moongate-usage-file"),
        ("cohort_test", "moongate-cohorts"),
        ("studio", "studio"),
        ("responses", "responses"),
        ("operations", "moongate-operations"),
        ("cohorts", "moongate-cohorts"),
        ("resilience", "moongate-resilience"),
        ("connections", "moongate-connections"),
        ("transcript", "moongate-transcript"),
      ] {
      let output = if name.has_suffix("_test") {
        "../tests/" + asset + ".test.cjs"
      } else if name == "responses" {
        "../route_studio/responses.mjs"
      } else if name == "studio" {
        "../route_studio/studio.js"
      } else {
        "../public/assets/" + asset + ".js"
      }
      let code = if name == "i18n" {
        generate_i18n()
      } else {
        @fs.read_file_to_string(
          "_build/js/release/build/" + name + "/" + name + ".js",
        )
      }
      let js = "// Generated from MoonBit in browser/" +
        name +
        ". See browser/README.md.\n" +
        code
      if check {
        guard @fs.read_file_to_string(output) == js else {
          fail("Stale MoonGate asset " + asset)
        }
      } else {
        @fs.write_string_to_file(output, js)
      }
    }
  } catch {
    error => {
      println(error)
      @env.exit(1)
    }
  }
}
