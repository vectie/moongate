///|
using @js {type Value}

///|
using @dom {arg, prop, call, absent, text, global, obj, listen, on}

///|
const Changed = "Changed. Choose Open / apply filters to refresh."

///|
const TooLarge = "Usage file exceeds the 4 MiB limit."

///|
const Pasted = "Pasted usage"

///|
let filters : Array[String] = ["app", "provider", "model", "start", "end"]

///|
fn nil() -> Value {
  let v : @js.Nullable[Value] = @js.Nullable::null()
  arg(v)
}

///|
fn string(v : Value) -> String {
  global("String").apply([v])
}

///|
fn truth(v : Value) -> Bool {
  global("Boolean").apply([v])
}

///|
fn element(key : String) -> Value {
  call(@js.globalThis, "$", [arg("usage-file-" + key)])
}

///|
fn input(key : String) -> String {
  text(prop(element(key), "value"))
}

///|
fn set(key : String, value : Value) -> Unit {
  element(key).set_with_string("value", value)
}

///|
fn update(key : String, value : String) -> Unit {
  ignore(call(@js.globalThis, "text", [arg("usage-file-" + key), arg(value)]))
}

///|
priv struct Preview {
  mut generation : Int32
  mut snapshot : Value
  mut source : String
}

///|
let state : Preview = { generation: 0, snapshot: nil(), source: Pasted, }

///|
fn set_snapshot(value : Value) -> Unit {
  state.snapshot = value
  @js.globalThis.set_with_string("usageFileSnapshot", value)
  for id in ["json", "report"] {
    let button = element(id)
    if !absent(button) {
      button.set_with_string("disabled", absent(value))
    }
  }
}

///|
fn invalidate(message : String) -> Unit {
  state.generation += 1
  set_snapshot(nil())
  update("status", message)
  update("summary", "")
  let rows = element("rows")
  if !absent(rows) {
    ignore(call(rows, "replaceChildren", []))
  }
}

///|
fn display(result : Value) -> Unit {
  if absent(result) ||
    text(prop(result, "schema")) != "moongate.usage-file.v1" ||
    !truth(call(global("Array"), "isArray", [prop(result, "data")])) ||
    !prop(result, "report").is_string() {
    invalidate("Unreadable usage preview response.")
    return
  }
  let data = prop(result, "data")
  let n : Int32 = data.get_with_string("length")
  let count = string(prop(result, "importedRows"))
  let coverage = if truth(prop(result, "sourceCoverageUnknown")) {
    count + " available rows; original source coverage is unknown"
  } else {
    count +
    " available of " +
    string(prop(result, "sourceTotal")) +
    " source rows"
  }
  let warning = if truth(prop(result, "partial")) {
    " PARTIAL SOURCE: totals cover available rows only."
  } else {
    ""
  }
  update(
    "status",
    string(prop(result, "sourceName")) +
    ": \{n} filtered rows from \{coverage}.\{warning} Temporary preview; live usage is unchanged.",
  )
  update("summary", text(prop(result, "report")))
  let container = element("rows")
  let add = fn(tag : String, content : String) {
    let item = call(global("document"), "createElement", [arg(tag)])
    if tag == "div" {
      item.set_with_string("className", "row-card")
    }
    item.set_with_string("textContent", content)
    ignore(call(container, "appendChild", [item]))
  }
  for i in 0..<n.min(100) {
    let row : Value = data.get_with_index(i)
    let date = if truth(prop(row, "date")) {
      string(prop(row, "date"))
    } else {
      "Undated"
    }
    let cost = prop(row, "totalCostUsd")
    let amount = if absent(cost) {
      "Unknown cost"
    } else {
      "USD " + string(cost) + " estimated"
    }
    let line = [
      date,
      string(prop(row, "appType")),
      string(prop(row, "providerId")),
      string(prop(row, "model")),
      string(prop(row, "totalTokens")) + " tokens",
      amount,
    ]
    add("div", line.join(" · "))
  }
  if n > 100 {
    add(
      "p", "First 100 rows displayed. Totals and downloads include all filtered rows.",
    )
  }
  set_snapshot(result)
}

///|
fn receive(promise : Value, action : (Value) -> Unit) -> Value {
  let generation = state.generation
  let result = call(promise, "then", [
    arg(fn(data : Value) { if generation == state.generation { action(data) } }),
  ])
  call(result, "catch", [
    arg(fn(err : Value) {
      if generation != state.generation {
        return
      }
      let message = if absent(err) { "" } else { text(prop(err, "message")) }
      invalidate(if message == "" { string(err) } else { message })
    }),
  ])
}

///|
fn oversized() -> Value {
  invalidate(TooLarge)
  call(global("Promise"), "resolve", [])
}

///|
fn open_usage_file() -> Value {
  invalidate("Reading usage rows…")
  let content = input("content")
  let args : FixedArray[Value] = []
  let encoder : Value = global("TextEncoder").new(args)
  let bytes : Int32 = call(encoder, "encode", [arg(content)]).get_with_string(
    "length",
  )
  if bytes > 4194304 {
    return oversized()
  }
  let body = obj()
  body.set_with_string("content", content)
  body.set_with_string("sourceName", state.source)
  for id in filters {
    let field = if id == "start" || id == "end" { id + "Day" } else { id }
    body.set_with_string(field, input(id).trim().to_owned())
  }
  receive(
    call(@js.globalThis, "postJson", [
      prop(global("endpoints"), "usagePreview"),
      body,
    ]),
    display,
  )
}

///|
fn load_file(file : Value) -> Value {
  if absent(file) {
    return call(global("Promise"), "resolve", [])
  }
  invalidate("Reading file…")
  set("content", arg(""))
  let size : Double = file.get_with_string("size")
  if size > 4194304.0 {
    return oversized()
  }
  receive(call(file, "text", []), fn(raw) {
    set("content", raw)
    state.source = text(prop(file, "name"))
    update("status", state.source + " ready. Choose Open / apply filters.")
  })
}

///|
/// Keep sourceTotal and any unknown-coverage marker when reopening.
fn export_usage(kind : String) -> Value {
  if absent(state.snapshot) {
    return nil()
  }
  if kind == "json" {
    arg(
      text(call(global("JSON"), "stringify", [state.snapshot, nil(), arg(2)])) +
      "\n",
    )
  } else {
    prop(state.snapshot, "report")
  }
}

///|
fn download(kind : String) -> Unit {
  let content = export_usage(kind)
  if absent(content) {
    return
  }
  let parts : FixedArray[Value] = [content]
  let options = obj()
  options.set_with_string(
    "type",
    if kind == "json" {
      "application/json;charset=utf-8"
    } else {
      "text/plain;charset=utf-8"
    },
  )
  let blob : Value = global("Blob").new([arg(parts), options])
  let url = call(global("URL"), "createObjectURL", [blob])
  let link = call(global("document"), "createElement", [arg("a")])
  link.set_with_string("href", url)
  link.set_with_string(
    "download",
    "moongate-usage-filtered." + (if kind == "json" { "json" } else { "txt" }),
  )
  ignore(call(link, "click", []))
  let revoke = fn() { ignore(call(global("URL"), "revokeObjectURL", [url])) }
  ignore(call(@js.globalThis, "setTimeout", [arg(revoke), arg(1000)]))
}

///|
fn reset() -> Unit {
  for id in filters {
    set(id, arg(""))
  }
}

///|
fn sample() -> Unit {
  reset()
  invalidate(
    "Sample ready. Choose Open / apply filters. Try filtering app to codex.",
  )
  state.source = "Sample usage (partial export)"
  set("picker", arg(""))
  let sample : Json = {
    "data": [
      {
        "requestId": "demo-1",
        "appType": "codex",
        "providerId": "local-fixture",
        "model": "moon-small",
        "date": "2026-10-06",
        "inputTokens": 1200,
        "outputTokens": 300,
        "totalCostUsd": "0.0045",
      },
      {
        "request_id": "demo-2",
        "app_type": "codex",
        "provider_id": "local-fixture",
        "model": "moon-small",
        "date": "2026-10-07",
        "input_tokens": 200,
        "output_tokens": 50,
        "total_cost_usd": "0",
      },
      {
        "requestId": "demo-3",
        "appType": "claude",
        "providerId": "other-fixture",
        "model": "moon-large",
        "date": "2026-10-07",
        "inputTokens": 800,
        "outputTokens": 400,
      },
    ],
    "total": 12,
    "page": 0,
    "pageSize": 3,
  }
  set("content", arg(sample.stringify(indent=2)))
}

///|
fn bind(key : String, event : String, callback : () -> Unit) -> Unit {
  let target = element(key)
  if !absent(target) {
    listen(target, event, callback)
  }
}

///|
pub fn install() -> Unit {
  let form = element("form")
  if absent(form) {
    return
  }
  let root = @js.globalThis
  root.set_with_string("usageFileSnapshot", state.snapshot)
  root.set_with_string("openUsageFile", open_usage_file)
  root.set_with_string("loadUsageFile", load_file)
  root.set_with_string("usageFileExport", export_usage)
  root.set_with_string("downloadUsageFile", download)
  root.set_with_string("resetUsageFileFilters", reset)
  on(form, "submit", fn(event) {
    ignore(call(event, "preventDefault", []))
    ignore(open_usage_file())
  })
  let picker = element("picker")
  if !absent(picker) {
    on(picker, "change", fn(event) {
      let files = prop(prop(event, "target"), "files")
      if !absent(files) {
        ignore(load_file(files.get_with_index(0)))
      }
    })
  }
  bind("content", "input", fn() {
    state.source = Pasted
    set("picker", arg(""))
    invalidate(Changed)
  })
  for key in filters {
    bind(key, "input", fn() { invalidate(Changed) })
  }
  for key in ["json", "report"] {
    bind(key, "click", fn() { download(key) })
  }
  bind("reset", "click", fn() {
    reset()
    ignore(open_usage_file())
  })
  bind("clear", "click", fn() {
    ignore(call(form, "reset", []))
    reset()
    state.source = Pasted
    invalidate("No usage file open.")
  })
  bind("sample", "click", sample)
}
