///|
priv struct Explorer {
  document : Value
  mut before : Value
  mut after : Value
}

///|
const NeedBoth = "Load both specifications to compare."

///|
fn Explorer::node(self : Explorer, id : String) -> Value {
  call(self.document, "getElementById", [arg(id)])
}

///|
fn Explorer::value(self : Explorer, id : String) -> String {
  text(prop(self.node(id), "value"))
}

///|
fn Explorer::write(self : Explorer, id : String, content : String) -> Unit {
  self.node(id).set_with_string("textContent", content)
}

///|
fn Explorer::options(
  self : Explorer,
  id : String,
  values : Array[(String, String)],
) -> Unit {
  let target = self.node(id)
  ignore(call(target, "replaceChildren", []))
  for (key, label) in values {
    let item = call(self.document, "createElement", [arg("option")])
    item.set_with_string("value", key)
    item.set_with_string("textContent", label)
    ignore(call(target, "appendChild", [item]))
  }
  target.set_with_string(
    "value",
    if values.is_empty() {
      ""
    } else {
      values[0].0
    },
  )
  target.set_with_string("disabled", values.is_empty())
}

///|
fn Explorer::reset(
  self : Explorer,
  comparison : Bool,
  message : String,
) -> Unit {
  let prefix = if comparison { "comparison-" } else { "response-" }
  for key in ["operation", "status", "media"] {
    self.options(prefix + key, [])
  }
  self.write(prefix + "detail", "")
  self.write(prefix + "warning", message)
}

///|
fn Explorer::selection(self : Explorer) -> Value raise SpecError {
  let raw = self.value("comparison-operation")
  let data = if raw == "" {
    obj()
  } else {
    let pair = parse(raw)
    guard is_array(pair) && length(pair) == 2 else {
      raise Invalid("Choose an operation.")
    }
    operation(pair.get_with_index(0), pair.get_with_index(1))
  }
  data.set_with_string("status", self.value("comparison-status"))
  data.set_with_string("media", self.value("comparison-media"))
  data
}

///|
fn Explorer::operations(self : Explorer, items : Value, compare : Bool) -> Unit {
  let values = []
  each(items, fn(item) {
    let verb = text(prop(item, "method"))
    let path = text(prop(item, "path"))
    let label = verb.to_upper() + " " + path
    if compare {
      values.push((stringify(array([verb, path])), label))
    } else {
      let name = text(prop(prop(item, "operation"), "operationId"))
      values.push(
        (
          values.length().to_string(),
          if name == "" {
            label
          } else {
            label + " · " + name
          },
        ),
      )
    }
  })
  self.options(
    if compare {
      "comparison-operation"
    } else {
      "response-operation"
    },
    values,
  )
}

///|
#derive(Eq)
enum Refresh {
  All
  Operation
  Status
  Media
}

///|
fn Explorer::compare(self : Explorer, level : Refresh) -> Unit raise SpecError {
  self.write("comparison-detail", "")
  self.write("comparison-warning", "")
  if absent(self.before) || absent(self.after) {
    self.reset(true, NeedBoth)
    return
  }
  if level == All {
    let data = comparison_options(self.before, self.after, nil())
    self.operations(prop(data, "operations"), true)
  }
  for
    (key, id) in [
      ("statuses", "comparison-status"),
      ("media", "comparison-media"),
    ] {
    if level == Media || (level == Status && key == "statuses") {
      continue
    }
    let data = comparison_options(self.before, self.after, self.selection())
    self.options(id, strings(prop(data, key)).map(v => (v, v)))
  }
  if self.value("comparison-operation") == "" {
    let warnings = ["No selectable operations. Comparison unavailable."] +
      strings(prop(self.before, "warnings")) +
      strings(prop(self.after, "warnings"))
    self.write("comparison-warning", warnings.join("\n"))
    return
  }
  let data = comparison(self.before, self.after, self.selection())
  self.write("comparison-detail", stringify(data, pretty=true))
  self.write("comparison-warning", text(prop(data, "summary")))
}

///|
fn Explorer::inspect_data(
  self : Explorer,
  level : Refresh,
) -> Unit raise SpecError {
  self.write("response-detail", "")
  self.write("response-warning", "")
  if level == All || level == Operation {
    self.options("response-status", [])
  }
  if level != Media {
    self.options("response-media", [])
  }
  if absent(self.before) || self.value("response-operation") == "" {
    return
  }
  let index : Int32 = global("Number").apply([
    arg(self.value("response-operation")),
  ])
  if level == All || level == Operation {
    self.options(
      "response-status",
      choices(self.before, index).map(v => (v, v)),
    )
  }
  let status = self.value("response-status")
  if status == "" {
    self.write("response-warning", "No declared responses for this operation.")
    return
  }
  if level != Media {
    let data = detail(self.before, index, status, false)
    self.options(
      "response-media",
      strings(prop(data, "media")).map(v => (v, v)),
    )
  }
  let data = inspect_response_data(
    self.before,
    index,
    status,
    self.value("response-media"),
    false,
  )
  self.write("response-detail", stringify(data, pretty=true))
  let warnings = strings(prop(self.before, "warnings")) +
    strings(prop(data, "warnings"))
  self.write("response-warning", warnings.join("\n"))
}

///|
fn Explorer::refresh(self : Explorer, compare : Bool, level : Refresh) -> Unit {
  if compare {
    self.compare(level) catch {
      Invalid(s) => self.reset(true, "Comparison unavailable: " + s)
    }
  } else {
    self.inspect_data(level) catch {
      Invalid(s) => {
        self.write("response-detail", "")
        self.write("response-warning", s)
      }
    }
  }
}

///|
fn Explorer::read(self : Explorer, compare : Bool) -> Unit {
  self.reset(true, NeedBoth)
  if compare {
    self.after = nil()
    self.after = load(prop(self.node("comparison-input"), "value")) catch {
      Invalid(s) => {
        self.reset(true, "Comparison unavailable: " + s)
        return
      }
    }
    self.refresh(true, All)
  } else {
    self.before = nil()
    self.reset(false, "")
    self.before = load(prop(self.node("response-input"), "value")) catch {
      Invalid(s) => {
        self.write("response-warning", s)
        return
      }
    }
    let items = prop(self.before, "operations")
    self.operations(items, false)
    self.refresh(true, All)
    self.refresh(false, All)
    if length(items) == 0 {
      let warnings = ["No operations found."] +
        strings(prop(self.before, "warnings"))
      self.write("response-warning", warnings.join("\n"))
    }
  }
}

///|
fn install(document : Value) -> Unit {
  let ui : Explorer = { document, before: nil(), after: nil(), }
  for compare in [false, true] {
    let prefix = if compare { "comparison-" } else { "response-" }
    listen(ui.node(prefix + "load"), "click", fn() { ui.read(compare) })
    listen(ui.node(prefix + "input"), "input", fn() {
      if compare {
        ui.after = nil()
        ui.reset(true, "After input changed. Load it again to compare.")
      } else {
        ui.before = nil()
        ui.reset(true, "Before input changed. Load it again to compare.")
        ui.reset(false, "Input changed. Load the specification again.")
      }
    })
    for
      (key, level) in [
        ("operation", Operation),
        ("status", Status),
        ("media", Media),
      ] {
      listen(ui.node(prefix + key), "change", fn() {
        ui.refresh(compare, level)
      })
    }
  }
}
