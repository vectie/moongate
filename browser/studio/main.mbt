///|
struct Studio {
  document : Value
  editor : Editor
  mut selected : Int32?
  mut observed : Observation?
}

///|
fn Studio::node(self : Studio, id : String) -> Value {
  call(self.document, "getElementById", [arg(id)])
}

///|
fn Studio::value(self : Studio, id : String) -> String {
  text(prop(self.node(id), "value"))
}

///|
fn Studio::set(self : Studio, id : String, value : String) -> Unit {
  self.node(id).set_with_string("value", value)
}

///|
fn Studio::note(self : Studio, message : String) -> Unit {
  self.node("message").set_with_string("textContent", message)
}

///|
fn Studio::option(
  self : Studio,
  id : String,
  key : String,
  label : String,
) -> Unit {
  let option = call(self.document, "createElement", [arg("option")])
  option.set_with_string("value", key)
  option.set_with_string("textContent", label)
  ignore(call(self.node(id), "appendChild", [option]))
}

///|
fn Studio::index(self : Studio, id : String, n : Int32) -> Int32? {
  let value = self.value(id)
  if value == "" {
    return None
  }
  index_of(global("Number").apply([arg(value)]), n)
}

///|
fn Studio::pending(self : Studio) -> Bool {
  guard self.selected is Some(i) else {
    return fields.any(key => self.value(key) != "")
  }
  let row : Value = self.editor.routes().get_with_index(i)
  for key in labels {
    if self.value(key) != text(prop(row, key)) {
      return true
    }
  }
  for key in rates {
    let raw = self.value(key)
    let rate : Double = global("Number").apply([arg(raw)])
    let expected : Double = row.get_with_string(key)
    if raw.trim().is_empty() || rate != expected {
      return true
    }
  }
  false
}

///|
fn Studio::select(self : Studio, index : Int32?) -> Unit {
  self.selected = index
  match index {
    None => {
      self.set("mapping", "")
      for key in fields {
        self.set(key, "")
      }
    }
    Some(i) => {
      self.set("mapping", i.to_string())
      let row : Value = self.editor.routes().get_with_index(i)
      for key in fields {
        self.set(key, string(prop(row, key)))
      }
    }
  }
  self.node("remove").set_with_string("disabled", index is None)
}

///|
fn Studio::render(self : Studio) -> Unit {
  let editor = self.editor
  self.set("name", text(prop(editor.plan, "name")))
  ignore(call(self.node("mapping"), "replaceChildren", []))
  self.option("mapping", "", "New mapping")
  let rows = editor.routes()
  for i in 0..<length(rows) {
    let row : Value = rows.get_with_index(i)
    let name = fn(kind : String) {
      text(prop(row, kind + "ProviderId")) +
      " / " +
      text(prop(row, kind + "Model"))
    }
    self.option(
      "mapping",
      i.to_string(),
      name("source") + " → " + name("target"),
    )
  }
  self
  .node("preview")
  .set_with_string("textContent", stringify(rows, pretty=true))
  self.node("undo").set_with_string("disabled", editor.history.is_empty())
  self.select(self.selected)
}

///|
fn Studio::save(self : Studio) -> Unit raise StudioError {
  let row = obj()
  for key in labels {
    row.set_with_string(key, self.value(key))
  }
  let decimal : Value = global("RegExp").new([
    "^(?:\\d+(?:\\.\\d*)?|\\.\\d+)(?:[eE][+-]?\\d+)?$",
  ])
  for key in rates {
    let value = arg(self.value(key).trim().to_owned())
    guard call(decimal, "test", [value]).cast() else {
      raise Invalid("Enter a numeric rate for " + key + ".")
    }
    let number : Double = global("Number").apply([value])
    row.set_with_string(key, number)
  }
  self.editor.save(self.selected, row, self.value("name"))
  if self.selected is None {
    self.selected = Some(length(self.editor.routes()) - 1)
  }
}

///|
fn Studio::clear_usage(self : Studio, message : String) -> Unit {
  self.observed = None
  ignore(call(self.node("usage-pair"), "replaceChildren", []))
  self.node("use-usage-pair").set_with_string("disabled", true)
  self.node("usage-summary").set_with_string("textContent", message)
}

///|
fn Studio::load_usage(self : Studio) -> Unit {
  let next = inspect_usage(self.value("usage-text")) catch {
    Invalid(message) => {
      self.clear_usage(message + " Saved mappings are unchanged.")
      return
    }
  }
  self.clear_usage(next.summary())
  self.observed = Some(next)
  self.option("usage-pair", "", "Choose an observed source pair")
  for i, pair in next.pairs {
    let name = stringify(arg(pair.provider)) +
      " / " +
      stringify(arg(pair.model))
    self.option(
      "usage-pair",
      i.to_string(),
      name + " (\{pair.count} observed rows)",
    )
  }
  self.set("usage-pair", "")
  self.node("use-usage-pair").set_with_string("disabled", next.pairs.is_empty())
}

///|
fn Studio::use_pair(self : Studio) -> Unit {
  guard self.observed is Some(data) else {
    self.note("Load original recorded usage first.")
    return
  }
  guard self.index("usage-pair", data.pairs.length()) is Some(i) else {
    self.note("Choose an observed source pair.")
    return
  }
  if self.pending() {
    self.note(
      "Save mapping edits or choose New mapping to discard them before selecting an observed pair.",
    )
    return
  }
  let pair = data.pairs[i]
  let rows = self.editor.routes()
  for j in 0..<length(rows) {
    let row : Value = rows.get_with_index(j)
    if text(prop(row, "sourceProviderId")) == pair.provider &&
      text(prop(row, "sourceModel")) == pair.model {
      self.select(Some(j))
      self.note(
        "This source pair already has a mapping. Its saved fields are selected for review.",
      )
      return
    }
  }
  self.select(None)
  self.set("sourceProviderId", pair.provider)
  self.set("sourceModel", pair.model)
  self.note(
    "Observed source pair selected. Enter target labels and your rate assumptions, then save.",
  )
}

///|
fn Studio::download(self : Studio) -> Unit {
  if self.pending() {
    self.note(
      "Save mapping edits or choose New mapping to discard them before downloading.",
    )
    return
  }
  let data = self.editor.download(self.value("name")) catch {
    Invalid(message) => {
      self.note(message)
      return
    }
  }
  let parts : FixedArray[String] = [data]
  let opts = obj()
  opts.set_with_string("type", "application/json")
  let blob : Value = global("Blob").new([arg(parts), opts])
  let url = call(global("URL"), "createObjectURL", [blob])
  let link = call(self.document, "createElement", [arg("a")])
  link.set_with_string("href", url)
  link.set_with_string("download", "moonGate-route-plan.json")
  ignore(call(prop(self.document, "body"), "appendChild", [link]))
  ignore(call(link, "click", []))
  ignore(call(link, "remove", []))
  let revoke = fn() { ignore(call(global("URL"), "revokeObjectURL", [url])) }
  ignore(call(@js.globalThis, "setTimeout", [arg(revoke), arg(0)]))
  self.note("Saved mappings downloaded. No route activated.")
}

///|
fn Studio::action(
  self : Studio,
  id : String,
  message : String,
  apply : () -> Unit raise StudioError,
) -> Unit {
  listen(self.node(id), "click", fn() {
    apply() catch {
      Invalid(reason) => {
        self.note(reason)
        return
      }
    }
    self.render()
    self.note(message)
  })
}

///|
fn mount(document : Value) -> Value {
  let editor = Editor::new()
  let ui : Studio = { document, editor, selected: None, observed: None, }
  listen(ui.node("mapping"), "change", fn() {
    ui.select(ui.index("mapping", length(editor.routes())))
  })
  listen(ui.node("new"), "click", fn() { ui.select(None) })
  ui.action("save", "Mapping saved locally.", () => ui.save())
  ui.action("remove", "Mapping removed locally.", () => {
    editor.remove(ui.selected)
    ui.selected = None
  })
  ui.action("undo", "Previous plan restored.", () => {
    editor.undo()
    ui.selected = None
  })
  ui.action("import", "Plan loaded. Review the mappings and rates.", () => {
    editor.commit(parse(ui.value("import-text")))
    ui.selected = None
  })
  listen(ui.node("usage-text"), "input", fn() {
    ui.clear_usage(
      "Usage text changed. Load it again to select an observed pair. Saved mappings are unchanged.",
    )
  })
  listen(ui.node("load-usage"), "click", fn() { ui.load_usage() })
  listen(ui.node("use-usage-pair"), "click", fn() { ui.use_pair() })
  listen(ui.node("download"), "click", fn() { ui.download() })
  ui.render()
  ui.clear_usage(
    "Paste a canonical saved usage JSON export to choose exact observed source pairs.",
  )
  editor.api()
}

///|
fn main {
  let api = obj()
  api.set_with_string("validate", fn(plan : Value) {
    validate(plan) catch {
      Invalid(message) => abort(message)
    }
  })
  api.set_with_string("editor", fn() { Editor::new().api() })
  api.set_with_string("mount", mount)
  api.set_with_string("inspectUsage", fn(raw : Value) {
    guard raw.is_string() else { abort("Usage JSON exceeds 4 MiB.") }
    let data = inspect_usage(text(raw)) catch {
      Invalid(message) => abort(message)
    }
    data.to_js()
  })
  @js.globalThis.set_with_string(
    "MoonGateRouteStudio",
    call(global("Object"), "freeze", [api]),
  )
  if !absent(global("document")) {
    ignore(mount(global("document")))
  }
}
