///|
using @js {type Value}

///|
using @dom {arg, prop, call, absent, text, obj, global, each}

///|
using @testhost {
  parse,
  json,
  env,
  read,
  write,
  scenario,
  wait,
  resolved,
  node,
  fixture_request,
}

///|
struct Harness {
  context : Value
  elements : Value
  blobs : Array[Value]
  downloads : Array[String]
  calls : Array[String]
}

///|
fn Harness::element(self : Harness, key : String) -> Value {
  prop(self.elements, "usage-file-" + key)
}

///|
fn Harness::fire(
  self : Harness,
  key : String,
  event~ : String = "click",
) -> Unit {
  ignore(call(prop(self.element(key), "events"), event, []))
}

///|
fn Harness::set(self : Harness, key : String, value : String) -> Unit {
  self.element(key).set_with_string("value", value)
}

///|
fn Harness::source(self : Harness, value : String) -> Unit {
  self.set("content", value)
  self.fire("content", event="input")
}

///|
fn Harness::snapshot(self : Harness) -> Value {
  prop(self.context, "usageFileSnapshot")
}

///|
async fn Harness::open(self : Harness) -> Value {
  ignore(wait(call(self.context, "openUsageFile", [])))
  self.snapshot()
}

///|
fn Harness::status(self : Harness) -> String {
  text(prop(self.element("status"), "textContent"))
}

///|
fn harness(probe? : (Value) -> Value, served? : Value) -> Harness {
  let context = call(@js.require("node:vm"), "createContext", [obj()])
  let elements = obj()
  let document = obj()
  let blobs = []
  let downloads = []
  let calls = []
  for name in ["URL", "Blob", "TextEncoder"] {
    context.set_with_string(name, global(name))
  }
  context.set_with_string("setTimeout", fn(callback : Value) {
    ignore(call(callback, "call", []))
  })
  document.set_with_string("querySelector", fn() { global("undefined") })
  document.set_with_string("getElementById", fn(id : String) {
    if !id.has_prefix("usage-file-") {
      return global("undefined")
    }
    if absent(prop(elements, id)) {
      elements.set_with_string(id, node())
    }
    prop(elements, id)
  })
  document.set_with_string("createElement", fn(tag : String) {
    let item = node()
    if tag == "a" {
      item.set_with_string("click", fn() {
        downloads.push(text(prop(item, "download")))
        blobs.push(
          call(@js.require("node:buffer"), "resolveObjectURL", [
            prop(item, "href"),
          ]),
        )
      })
    }
    item
  })
  context.set_with_string("document", document)
  @testhost.script(context, "moongate-core.js", served?)
  prop(context, "endpoints").set_with_string("usagePreview", "/usage/preview")
  match probe {
    Some(read) =>
      context.set_with_string("postJson", fn(path : String, data : Value) {
        calls.push(path)
        read(data)
      })
    None => {
      context.set_with_string(
        "controlTokenPromise",
        resolved(arg("usage-file-fixture-token")),
      )
      context.set_with_string("fetch", fn(path : String, init : Value) {
        calls.push(path)
        fixture_request(env("MOONGATE_USAGE_FILE_TEST_URL"), path, init)
      })
    }
  }
  @testhost.script(context, "moongate-transcript.js", served?)
  let h : Harness = { context, elements, blobs, downloads, calls, }
  h
  .element("form")
  .set_with_string("reset", fn() {
    each(call(global("Object"), "values", [elements]), fn(item) {
      item.set_with_string("value", "")
    })
  })
  h
}

///|
async fn stale() -> Unit {
  let result = parse(
    "{\"schema\":\"moongate.usage-file.v1\",\"data\":[],\"report\":\"old report\"}",
  )
  let h = harness(probe=_ => resolved(result))
  h.source("[]")
  let pending = call(h.context, "openUsageFile", [])
  h.source("edited")
  ignore(wait(pending))
  assert_true(absent(h.snapshot()))
  assert_true(prop(h.element("json"), "disabled").cast())
}

///|
async fn unknown() -> Unit {
  let source =
    #|{"schema":"moongate.usage-file.v1","sourceName":"Merged usage exports","data":[],"total":0,"importedRows":3,"sourceTotal":3,"partial":true,"sourceCoverageUnknown":true,"usageMergeScope":"fixture-gateway","report":"PARTIAL SOURCE: original coverage is unknown"}
  let h = harness(probe=_ => resolved(parse(source)))
  h.source("[]")
  ignore(h.open())
  assert_true(h.status().contains("original source coverage is unknown"))
  assert_false(h.status().contains("of 3 source rows"))
  h.fire("json")
  let data = parse(text(wait(call(h.blobs[0], "text", []))))
  assert_true(prop(data, "sourceCoverageUnknown").cast())
  assert_eq(text(prop(data, "usageMergeScope")), "fixture-gateway")
  assert_true(
    text(prop(h.element("summary"), "textContent")).contains(
      "original coverage is unknown",
    ),
  )
}

///|
async fn fetch(path : String) -> String {
  let response = wait(
    fixture_request(
      env("MOONGATE_USAGE_FILE_TEST_URL"),
      path,
      global("undefined"),
    ),
  )
  assert_eq(json(prop(response, "status")), "200")
  text(wait(call(response, "text", [])))
}

///|
async fn crossing() -> Unit {
  let page = fetch("/")
  for
    key in [
      "picker", "content", "app", "provider", "model", "start", "end", "json", "report",
    ] {
    assert_true(page.contains("id=\"usage-file-" + key + "\""), msg=key)
  }
  assert_true(page.contains("Usage File Explorer"))
  assert_true(page.contains("/usage/preview"))
  let served = obj()
  for name in ["moongate-core.js", "moongate-transcript.js"] {
    assert_true(page.contains("/assets/" + name))
    served.set_with_string(name, fetch("/assets/" + name))
  }
  let h = harness(served~)
  h.fire("sample")
  let initial = h.open()
  guard !absent(initial) else { fail(h.status()) }
  assert_eq(json(prop(initial, "total")), "3")
  assert_eq(json(prop(initial, "sourceTotal")), "12")
  assert_true(prop(initial, "partial").cast())
  let summary = parse(
    "{\"requests\":3,\"tokens\":2950,\"knownEstimatedUsd\":0.0045,\"missingCostCount\":1,\"undatedCount\":0}",
  )
  ignore(
    call(@js.require("node:assert/strict"), "deepEqual", [
      parse(json(prop(initial, "summary"))),
      summary,
    ]),
  )
  let rows = prop(initial, "data")
  assert_eq(json(prop(rows.get_with_index(1), "totalCostUsd")), "0")
  assert_true(prop(rows.get_with_index(2), "totalCostUsd").is_null())
  assert_true(h.status().contains("PARTIAL SOURCE"))
  h.set("app", "codex")
  h.fire("app", event="input")
  assert_true(prop(h.element("json"), "disabled").cast())
  assert_true(absent(call(h.context, "usageFileExport", [arg("json")])))
  let filtered = h.open()
  assert_eq(json(prop(filtered, "total")), "2")
  assert_eq(json(prop(prop(filtered, "summary"), "tokens")), "1750")
  assert_eq(json(prop(prop(filtered, "summary"), "missingCostCount")), "0")
  assert_eq(json(prop(prop(filtered, "days"), "length")), "2")
  h.fire("json")
  h.fire("report")
  assert_eq(h.downloads, [
    "moongate-usage-filtered.json", "moongate-usage-filtered.txt",
  ])
  let exported = text(wait(call(h.blobs[0], "text", [])))
  let report = text(wait(call(h.blobs[1], "text", [])))
  for marker in ["2 requests", "By UTC day", "PARTIAL SOURCE"] {
    assert_true(report.contains(marker))
  }
  let file = obj()
  file.set_with_string("name", "reopened.json")
  file.set_with_string("size", exported.length())
  file.set_with_string("text", fn() { resolved(arg(exported)) })
  ignore(wait(call(h.context, "loadUsageFile", [file])))
  ignore(call(h.context, "resetUsageFileFilters", []))
  let reopened = h.open()
  for key in ["data", "summary"] {
    assert_eq(json(prop(reopened, key)), json(prop(filtered, key)))
  }
  assert_eq(json(prop(reopened, "sourceTotal")), "12")
  assert_eq(json(prop(reopened, "importedRows")), "2")
  h.source(read("examples/usage/requests.jsonl"))
  assert_false(prop(h.open(), "partial").cast())
  for key in ["start", "end"] {
    h.set(key, "2026-10-07")
  }
  h.set("provider", "team-fixture")
  h.set("model", "moon-small")
  let selected = h.open()
  assert_eq(json(prop(selected, "total")), "1")
  assert_eq(json(prop(prop(selected, "summary"), "knownEstimatedUsd")), "0")
  h.set("model", "absent")
  let empty = h.open()
  assert_eq(json(prop(empty, "total")), "0")
  assert_eq(json(prop(prop(empty, "summary"), "knownEstimatedUsd")), "0")
  h.source("bad json")
  assert_true(absent(h.open()))
  assert_true(prop(h.element("report"), "disabled").cast())
  assert_true(h.status().contains("Invalid JSON"), msg=h.status())
  h.fire("clear")
  assert_eq(text(prop(h.element("content"), "value")), "")
  assert_true(h.calls.all(s => s == "/usage/preview"))
  let directory = env("MOONGATE_TRANSCRIPT_EVIDENCE")
  if directory != "" {
    let options = obj()
    options.set_with_string("recursive", true)
    ignore(call(@js.require("node:fs"), "mkdirSync", [arg(directory), options]))
    write(directory + "/filtered-download.json", exported)
    write(directory + "/filtered-report.txt", report)
  }
}

///|
fn main {
  scenario(
    "served sample, filters, export, file reopening, paste and errors",
    crossing,
    skip=env("MOONGATE_USAGE_FILE_TEST_URL") == "",
  )
  scenario("source edits invalidate a pending preview", stale)
  scenario("unknown source coverage and scope survive a download", unknown)
}
