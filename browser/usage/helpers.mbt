///|
fn string(v : Value) -> String {
  global("String").apply([v])
}

///|
fn stringify(v : Value, pretty~ : Bool = false) -> String {
  text(
    call(
      global("JSON"),
      "stringify",
      if pretty {
        [v, global("undefined"), arg(2)]
      } else {
        [v]
      },
    ),
  )
}

///|
fn copy(v : Value) -> Value {
  call(global("Object"), "assign", [obj(), v])
}

///|
fn list(v : Value) -> Bool {
  truth(call(global("Array"), "isArray", [v]))
}

///|
fn number(v : Value) -> Double {
  global("Number").apply([v])
}

///|
fn num(v : Value) -> Double {
  invoke("number", [v]).cast()
}

///|
fn finite(v : Value) -> Bool {
  truth(call(global("Number"), "isFinite", [v]))
}

///|
fn whole(v : Value) -> Bool {
  truth(call(global("Number"), "isSafeInteger", [v]))
}

///|
fn integer(v : Value) -> Int32 {
  v.cast()
}

///|
fn first(data : Value, keys : Array[String], other : Value) -> Value {
  for key in keys {
    let value = get(data, key)
    if !absent(value) {
      return value
    }
  }
  other
}

///|
fn first_text(data : Value, keys : Array[String], other : String) -> String {
  for key in keys {
    let value = field(data, key)
    if value != "" {
      return value
    }
  }
  other
}

///|
fn compact(v : Value) -> String {
  text(invoke("compact", [v]))
}

///|
fn lower(s : String) -> String {
  text(call(arg(s), "toLowerCase", []))
}

///|
fn request(id : String) -> Value {
  node("request-" + id)
}

///|
fn input(id : String) -> String {
  field(request(id), "value")
}

///|
fn put(id : String, value : String) -> Unit {
  let el = request(id)
  if !absent(el) {
    el.set_with_string("value", value)
  }
}

///|
fn hide(id : String, hidden : Bool) -> Unit {
  let el = request(id)
  if !absent(el) {
    el.set_with_string("hidden", hidden)
  }
}

///|
fn update(id : String, value : String) -> Unit {
  ignore(invoke("text", [arg(id), arg(value)]))
}

///|
fn create(tag : String) -> Value {
  call(global("document"), "createElement", [arg(tag)])
}

///|
fn append(parent : Value, el : Value) -> Unit {
  ignore(call(parent, "appendChild", [el]))
}

///|
fn push(items : Value, item : Value) -> Unit {
  ignore(call(items, "push", [item]))
}

///|
fn map(items : Value, f : (Value) -> Value) -> Value {
  call(items, "map", [arg(f)])
}

///|
fn now() -> Double {
  (number(call(global("Date"), "now", [])) / 1000.0).floor()
}

///|
fn date(ms : Value) -> Value {
  global("Date").new([ms])
}

///|
fn locale() -> Value {
  let api = get(global("window"), "MoonSuiteI18n")
  if has(api, "locale") {
    call(api, "locale", [])
  } else {
    global("undefined")
  }
}

///|
fn increment(key : String) -> Int32 {
  let value = integer(global(key)) + 1
  set(key, arg(value))
  value
}

///|
fn snapshot() -> Value {
  global("requestPageSnapshot")
}

///|
fn query() -> Value {
  global("requestQuery")
}

///|
fn page() -> Int32 {
  integer(global("requestPage"))
}

///|
fn loading() -> Bool {
  truth(global("requestListLoading"))
}

///|
fn busy() -> Bool {
  loading() || truth(global("requestDetailLoading"))
}

///|
fn selected() -> Value {
  global("requestSelectedDetail")
}

///|
fn collection() -> Value {
  global("requestCollection")
}

///|
fn js_set() -> Value {
  let args : FixedArray[Value] = []
  global("Set").new(args)
}

///|
fn js_map() -> Value {
  let args : FixedArray[Value] = []
  global("Map").new(args)
}

///|
fn blob(value : String, mime : String) -> Value {
  let content : FixedArray[String] = [value]
  global("Blob").new([arg(content), record([("type", arg(mime))])])
}

///|
fn bytes(value : String) -> Int32 {
  integer(get(blob(value, "text/plain"), "size"))
}

///|
fn download(value : Value, mime : String, name : String) -> Unit {
  if absent(value) {
    return
  }
  let data = if mime == "text/csv" {
    "\uFEFF" + text(value)
  } else {
    text(value)
  }
  let url = call(global("URL"), "createObjectURL", [
    blob(data, mime + ";charset=utf-8"),
  ])
  let link = create("a")
  link.set_with_string("href", url)
  link.set_with_string("download", name)
  append(get(global("document"), "body"), link)
  ignore(call(link, "click", []))
  ignore(call(link, "remove", []))
  let revoke = fn() { ignore(call(global("URL"), "revokeObjectURL", [url])) }
  ignore(invoke("setTimeout", [arg(revoke), arg(1000)]))
}
