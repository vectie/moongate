///|
using @js {type Value}

///|
using @dom {arg, prop, call, text, absent, obj, global}

///|
using @testhost {
  scenario,
  script,
  deferred,
  parse,
  json,
  at,
  field,
  size,
  element,
  wait,
  resolved,
  env,
  fixture_request,
  read,
  write,
}

///|
const Base = "http://fixture.invalid"

///|
struct Harness {
  ctx : Value
  nodes : Value
  calls : Array[String]
  blobs : Array[Value]
  downloads : Array[String]
  revocations : Array[String]
}

///|
fn Harness::get(self : Harness, id : String) -> Value {
  if absent(prop(self.nodes, id)) {
    self.nodes.set_with_string(id, element())
  }
  prop(self.nodes, id)
}

///|
fn Harness::input(self : Harness, id : String, value : String) -> Unit {
  self.get("request-" + id).set_with_string("value", value)
}

///|
fn Harness::status(self : Harness, id~ : String = "page-summary") -> String {
  field(self.get("request-" + id), "textContent")
}

///|
fn Harness::state(self : Harness, key : String) -> Value {
  prop(self.ctx, "request" + key)
}

///|
fn Harness::run(
  self : Harness,
  name : String,
  args~ : FixedArray[Value] = [],
) -> Value {
  call(self.ctx, name, args)
}

///|
fn Harness::output(self : Harness, name : String) -> String {
  text(self.run("request" + name))
}

///|
fn Harness::disabled(self : Harness, id : String) -> Bool {
  prop(self.get("request-" + id), "disabled").cast()
}

///|
fn child(node : Value, index : Int32) -> Value {
  at(prop(node, "children"), index)
}

///|
fn disabled(node : Value) -> Bool {
  prop(node, "disabled").cast()
}

///|
fn event(node : Value, name : String) -> Unit {
  ignore(call(prop(node, "events"), name, []))
}

///|
fn click(node : Value) -> Unit {
  event(node, "click")
}

///|
fn change(node : Value, value : String) -> Unit {
  node.set_with_string("value", value)
  event(node, "change")
}

///|
fn Harness::ui(
  self : Harness,
  key : String,
  group~ : String = "Collection",
) -> Value {
  prop(self.state(group + "UI"), key)
}

///|
fn Harness::press(
  self : Harness,
  key : String,
  group~ : String = "Collection",
) -> Unit {
  click(self.ui(key, group~))
}

///|
fn Harness::list(self : Harness, i : Int32, slot~ : Int32 = 1) -> Value {
  child(child(self.ui("list"), i), slot)
}

///|
fn Harness::count(self : Harness) -> Int32 {
  size(self.state("Collection"))
}

///|
fn Harness::kept(self : Harness, i : Int32) -> Value {
  at(self.state("Collection"), i)
}

///|
fn Harness::keep(self : Harness) -> Bool {
  self.run("keepRequestObservation").cast()
}

///|
fn Harness::remove(self : Harness, id : String) -> Unit {
  ignore(self.run("removeRequestObservation", args=[arg(id)]))
}

///|
fn Harness::snapshot(self : Harness) -> Value {
  self.state("PageSnapshot")
}

///|
fn items(list : Value) -> Array[Value] {
  Array::makei(size(list), i => at(list, i))
}

///|
fn Harness::ids(self : Harness) -> Array[String] {
  items(prop(self.snapshot(), "rows")).map(r => field(r, "requestId"))
}

///|
async fn Harness::load(self : Harness) -> Unit {
  ignore(wait(self.run("loadRequestExplorer")))
}

///|
async fn Harness::apply(self : Harness, reset~ : Bool = false) -> Unit {
  ignore(wait(self.run("applyRequestFilters", args=[arg(reset)])))
}

///|
async fn Harness::turn_page(self : Harness, step~ : Int32 = 1) -> Unit {
  ignore(wait(self.run("changeRequestPage", args=[arg(step)])))
}

///|
fn Harness::pending(self : Harness, id : String) -> Value {
  self.run("selectRequestDetail", args=[arg(id)])
}

///|
async fn Harness::select(self : Harness, id : String) -> Unit {
  ignore(wait(self.pending(id)))
}

///|
async fn Harness::download(self : Harness, index : Int32) -> String {
  let bytes = wait(call(self.blobs[index], "arrayBuffer", []))
  text(call(call(global("Buffer"), "from", [bytes]), "toString", [arg("utf8")]))
}

///|
fn row(id : String, more~ : Json = {}) -> Value {
  let defaults =
    #|{"createdAt":1750000000,"appType":"claude","providerId":"fixture","providerName":"Fixture","model":"fixture-moon","statusCode":200,"totalCostUsd":"0.000123","latencyMs":42,"inputTokens":100,"outputTokens":12,"cacheReadTokens":2,"cacheCreationTokens":0,"dataSource":"proxy"}
  let data = parse(defaults)
  data.set_with_string("requestId", id)
  call(global("Object"), "assign", [data, parse(more.stringify())])
}

///|
fn ok(data : Value) -> Value {
  let out = obj()
  out.set_with_string("ok", true)
  out.set_with_string("data", data)
  out
}

///|
fn failure() -> Value {
  parse("{\"ok\":false,\"error\":\"raw-secret-error\"}")
}

///|
fn page(
  rows : FixedArray[Value],
  current~ : Int32 = 0,
  total? : Int32,
) -> Value {
  let data = obj()
  data.set_with_string("data", rows)
  data.set_with_string("total", total.unwrap_or(rows.length()))
  data.set_with_string("page", current)
  data.set_with_string("pageSize", 12)
  ok(data)
}

///|
fn harness(
  base~ : String = Base,
  served? : Value,
  investigation~ : Bool = true,
  probe? : (String) -> Value,
) -> Harness {
  let doc = obj()
  let ctx = @testhost.context(doc, base)
  let h : Harness = {
    ctx,
    nodes: obj(),
    calls: [],
    blobs: [],
    downloads: [],
    revocations: [],
  }
  doc.set_with_string("getElementById", fn(id : String) { h.get(id) })
  doc.set_with_string("body", element())
  doc.set_with_string("createElement", fn() {
    let node = element()
    node.set_with_string("click", fn() {
      h.downloads.push(field(node, "download"))
    })
    node
  })
  doc.set_with_string("querySelector", fn(selector : String) {
    if selector != "[data-moongate-endpoints]" {
      return global("undefined")
    }
    let node = element()
    let endpoints =
      #|{"usageLogs":"/usage/logs","requestDetail":"/usage/request-detail","usageSummary":"/usage/summary","usageByApp":"/usage/summary/by-app","usageTrends":"/usage/trends","providerStats":"/usage/provider-stats","modelStats":"/usage/model-stats"}
    node.set_with_string("getAttribute", fn() { endpoints })
    node
  })
  let urls = call(global("URL"), "bind", [global("undefined")])
  urls.set_with_string("createObjectURL", fn(blob : Value) {
    h.blobs.push(blob)
    "blob:fixture"
  })
  urls.set_with_string("revokeObjectURL", fn(url : String) {
    h.revocations.push(url)
  })
  ctx.set_with_string("URL", urls)
  ctx.set_with_string("setTimeout", fn(action : Value) {
    ignore(call(action, "call", []))
  })
  script(ctx, "moongate-core.js", served?)
  script(ctx, "moongate-usage.js", served?)
  let readiness = parse("[]")
  ctx.set_with_string("readiness", readiness)
  ctx.set_with_string("mergeReadinessState", fn(value : Value) {
    ignore(call(readiness, "push", [value]))
  })
  if served is Some(_) {
    ctx.set_with_string("fetch", fn(path : String, options : Value) {
      h.calls.push(path)
      fixture_request(base, path, options)
    })
  } else {
    ctx.set_with_string("safeGetJson", fn(path : String) {
      h.calls.push(path)
      resolved(
        match probe {
          Some(f) => f(path)
          None => page([])
        },
      )
    })
  }
  h.input("range", "604800")
  h.get("request-investigation").set_with_string("open", investigation)
  h
}

///|
fn records(rows : FixedArray[Value]) -> Harness {
  harness(probe=fn(path) {
    if !path.contains("request-detail") {
      return page(rows)
    }
    for r in rows {
      let id = text(
        call(@js.globalThis, "encodeURIComponent", [prop(r, "requestId")]),
      )
      if path.has_suffix("/" + id) {
        return ok(r)
      }
    }
    failure()
  })
}

///|
async fn kept(
  rows~ : FixedArray[Value] = [row("A"), row("B", more={ "inputTokens": 140 })],
) -> Harness {
  let h = records(rows)
  h.load()
  for r in rows {
    h.select(field(r, "requestId"))
    h.press("keep")
  }
  h
}

///|
fn has(value : String, parts : Array[String]) -> Unit raise {
  for part in parts {
    assert_true(value.contains(part), msg="Missing " + part)
  }
}

///|
fn excludes(value : String, parts : Array[String]) -> Unit raise {
  for part in parts {
    assert_false(value.contains(part), msg="Unexpected " + part)
  }
}

///|
fn params(url : String) -> Value {
  let parsed : Value = global("URL").new([url, Base])
  prop(parsed, "searchParams")
}

///|
fn param(url : String, key : String) -> String {
  text(call(params(url), "get", [arg(key)]))
}

///|
fn date(seconds : Value, utc~ : Bool = false) -> String {
  let s : Double = seconds.cast()
  let time : Value = global("Date").new([s * 1000.0])
  text(call(time, if utc { "toISOString" } else { "toLocaleString" }, []))
}

///|
fn repeat(s : String, n : Int32) -> String {
  text(call(arg(s), "repeat", [arg(n)]))
}

///|
fn csv(value : String) -> Array[Array[String]] raise {
  let rows = []
  let mut fields = []
  let mut buf = StringBuilder()
  let mut quoted = false
  let chars = value.to_array()
  let mut i = 0
  while i < chars.length() {
    let c = chars[i]
    let next = chars.get(i + 1)
    if c == '"' {
      if quoted && next == Some('"') {
        buf.write_char(c)
        i += 1
      } else {
        quoted = !quoted
      }
    } else if !quoted && (c == ',' || (c == '\r' && next == Some('\n'))) {
      fields.push(buf.to_string())
      buf = StringBuilder()
      if c == '\r' {
        rows.push(fields)
        fields = []
        i += 1
      }
    } else {
      buf.write_char(c)
    }
    i += 1
  }
  assert_false(quoted)
  rows
}

///|
fn cell(table : Array[Array[String]], label : String) -> String raise {
  guard table[0].search(label) is Some(index) else { fail(label) }
  table[1][index]
}
