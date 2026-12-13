///|
using @js {type Value}

///|
using @dom {arg, prop, call, absent, text, obj, global}

///|
using @testhost {
  parse,
  json,
  env,
  read,
  write,
  asset,
  scenario,
  wait,
  resolved,
  node,
  fixture_request,
}

///|
const Epoch = 1791302400

///|
struct Harness {
  context : Value
  elements : Value
  clock : Ref[Int32]
  blobs : Array[Value]
  calls : Array[String]
}

///|
fn Harness::element(self : Harness, name : String) -> Value {
  let id = "cohort-" + name
  if absent(prop(self.elements, id)) {
    self.elements.set_with_string(id, node())
  }
  prop(self.elements, id)
}

///|
fn Harness::set(self : Harness, key : String, value : String) -> Unit {
  self.element(key).set_with_string("value", value)
}

///|
fn Harness::change(self : Harness, key : String) -> Unit {
  ignore(call(prop(self.element(key), "events"), "change", []))
}

///|
fn Harness::report(self : Harness) -> Value {
  call(self.context, "cohortComparisonReport", [])
}

///|
fn Harness::snapshot(self : Harness) -> Value {
  prop(self.context, "cohortSnapshot")
}

///|
fn Harness::download(self : Harness) -> Unit {
  ignore(call(self.context, "exportCohortComparison", []))
}

///|
fn Harness::capture(self : Harness, retry~ : Bool = false) -> Value {
  call(self.context, "captureCohortSnapshot", [arg(retry)])
}

///|
fn harness(
  base~ : String = "http://fixture.invalid",
  now~ : Int32 = Epoch,
  served? : Value,
  probe? : (String) -> Value,
) -> Harness {
  let context = call(@js.require("node:vm"), "createContext", [obj()])
  let elements = obj()
  let document = obj()
  let calls = []
  let blobs = []
  let clock = Ref(now)
  let date = obj()
  date.set_with_string("now", fn() { clock.val.to_double() * 1000.0 })
  context.set_with_string("Date", date)
  context.set_with_string("URL", global("URL"))
  context.set_with_string("Blob", global("Blob"))
  context.set_with_string("setTimeout", fn(action : Value) {
    ignore(call(action, "call", []))
  })
  let location = obj()
  location.set_with_string("origin", base)
  location.set_with_string("hash", "#operations")
  let window = obj()
  window.set_with_string("location", location)
  context.set_with_string("window", window)
  context.set_with_string("document", document)
  document.set_with_string("body", node())
  document.set_with_string("getElementById", fn(id : String) {
    if absent(prop(elements, id)) {
      elements.set_with_string(id, node())
    }
    prop(elements, id)
  })
  document.set_with_string("createElement", fn(tag : String) {
    let element = node()
    if tag == "a" {
      element.set_with_string("click", fn() {
        let url = prop(element, "href")
        blobs.push(call(@js.require("node:buffer"), "resolveObjectURL", [url]))
      })
    }
    element
  })
  document.set_with_string("querySelector", fn(selector : String) {
    if selector != "[data-moongate-endpoints]" {
      return global("undefined")
    }
    let shell = node()
    shell.set_with_string("getAttribute", fn() {
      "{\"retainedCohortSnapshot\":\"/operations/cohort-snapshot\"}"
    })
    shell
  })
  @testhost.script(context, "moongate-core.js", served?)
  match probe {
    Some(read) => {
      context.set_with_string(
        "controlTokenPromise",
        resolved(arg("fixture-token")),
      )
      context.set_with_string("safeGetJson", fn(path : String) {
        calls.push(path)
        read(path)
      })
    }
    None =>
      context.set_with_string("fetch", fn(path : String, init : Value) {
        calls.push(path)
        fixture_request(base, path, init)
      })
  }
  @testhost.script(context, "moongate-cohorts.js", served?)
  let result : Harness = { context, elements, clock, blobs, calls, }
  result.set("streaming", "all")
  result.set("period", "24h")
  result
}

///|
fn row(id : String) -> Value {
  let source =
    #|{"request_model":"moon","total":2,"status_2xx":1,"status_4xx":0,"status_5xx":1,"status_other":0,
    #|"successful":1,"unsuccessful_excluded":1,"invalid_latency_excluded":0,"streaming_successful":1,
    #|"latency":{"sample_count":1,"p50_ms":42,"p95_ms":42,"p99_ms":42},
    #|"first_event":{"sample_count":1,"p50_ms":5,"p95_ms":5,"p99_ms":5},
    #|"missing_first_event_excluded":0,"invalid_first_event_excluded":0,"first_event_invalid_elapsed_excluded":0,
    #|"oldest_utc":"2026-10-06T15:59:58Z","newest_utc":"2026-10-06T15:59:59Z",
    #|"successful_response_model_mix":[{"model":"response-star","count":1}],"missing_successful_response_model":0}
  let value = parse(source)
  value.set_with_string("provider_id", id)
  value
}

///|
fn snapshot(path : String, rows : FixedArray[Value]) -> Value {
  let url : Value = global("URL").new([path, "http://fixture.invalid"])
  let params = prop(url, "searchParams")
  let field = fn(key : String) { text(call(params, "get", [arg(key)])) }
  let end : Int32 = global("Number").apply([arg(field("end"))])
  let source =
    #|{"schema":"moongate.retained-cohorts.v1","start_utc":"2026-10-05T16:00:00Z","end_utc_exclusive":"2026-10-06T16:00:00Z","captured_at_utc":"2026-10-06T16:00:00Z",
    #|"imported_excluded":0,"outside_interval_excluded":0,"invalid_timestamp_excluded":0,
    #|"missing_request_model_unclassified":0,"missing_provider_id_unclassified":0,
    #|"oldest_utc":null,"newest_utc":null,"row_limit":500,"response_byte_limit":262144}
  let data = parse(source)
  data.set_with_string("app_type", field("appType"))
  data.set_with_string("streaming", field("streaming"))
  data.set_with_string("period", field("period"))
  data.set_with_string("start_seconds", end - 86400)
  data.set_with_string("end_seconds", end)
  data.set_with_string("captured_at_ms", end.to_double() * 1000.0)
  data.set_with_string("retained_rows", 2 * rows.length())
  data.set_with_string("proxy_interval_rows", 2 * rows.length())
  data.set_with_string("cohorts", rows)
  if rows.length() > 0 {
    for key in ["oldest_utc", "newest_utc"] {
      data.set_with_string(key, prop(rows[0], key))
    }
  }
  data
}

///|
fn ok(data : Value) -> Value {
  let result = obj()
  result.set_with_string("ok", true)
  result.set_with_string("data", data)
  result
}

///|
fn standard(path : String) -> Value {
  resolved(ok(snapshot(path, [row("A"), row("a")])))
}
