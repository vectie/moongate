///|
let labels : Array[String] = [
  "sourceProviderId", "sourceModel", "targetProviderId", "targetModel",
]

///|
let rates : Array[String] = ["inputUsdPerMillion", "outputUsdPerMillion"]

///|
let fields : Array[String] = labels + rates

///|
fn only(data : Value, allowed : Array[String]) -> Bool {
  let names = call(global("Object"), "keys", [data])
  for i in 0..<length(names) {
    if !allowed.contains(names.get_with_index(i)) {
      return false
    }
  }
  true
}

///|
fn validate(plan : Value) -> Value raise StudioError {
  guard is_record(plan) else { raise Invalid("Expected a route-plan object.") }
  guard only(plan, ["schema", "currency", "name", "routes"]) else {
    raise Invalid("Unsupported route-plan field.")
  }
  guard text(prop(plan, "schema")) == "moongate.usage-route-plan.v1" &&
    text(prop(plan, "currency")) == "USD" else {
    raise Invalid("Expected a USD moongate.usage-route-plan.v1 plan.")
  }
  guard !text(prop(plan, "name")).trim().is_empty() else {
    raise Invalid("Enter a scenario name.")
  }
  let rows = prop(plan, "routes")
  guard is_array(rows) && length(rows) <= 1000 else {
    raise Invalid("At most 1000 mappings are supported.")
  }
  let sources : Map[(String, String), Bool] = Map([])
  let targets : Map[(String, String), (Double, Double)] = Map([])
  for i in 0..<length(rows) {
    let row : Value = rows.get_with_index(i)
    guard is_record(row) && only(row, fields) else {
      raise Invalid("Unsupported mapping field.")
    }
    for key in labels {
      guard !text(prop(row, key)).trim().is_empty() else {
        raise Invalid("Enter " + key + ".")
      }
    }
    let provider = text(prop(row, "sourceProviderId"))
    guard provider != "Unknown" else {
      raise Invalid("Unknown is reserved for missing provider labels.")
    }
    for key in rates {
      let value = prop(row, key)
      let n : Double = value.cast()
      guard value.is_number() &&
        n.is_finite() &&
        n >= 0.0 &&
        n <= 9007199254740991.0 else {
        raise Invalid("Enter a finite nonnegative rate for " + key + ".")
      }
    }
    let source = (provider, text(prop(row, "sourceModel")))
    guard !sources.contains(source) else {
      raise Invalid("A source provider/model can have only one mapping.")
    }
    sources[source] = true
    let target = (
      text(prop(row, "targetProviderId")),
      text(prop(row, "targetModel")),
    )
    let price : (Double, Double) = (
      row.get_with_string("inputUsdPerMillion"),
      row.get_with_string("outputUsdPerMillion"),
    )
    guard !targets.contains(target) || targets[target] == price else {
      raise Invalid("Use matching rates for the same target provider/model.")
    }
    targets[target] = price
  }
  let json = stringify(plan)
  guard bounded(json) else { raise Invalid("Plan exceeds 4 MiB.") }
  parse(json)
}

///|
struct Editor {
  mut plan : Value
  history : Array[Value]
}

///|
fn Editor::new() -> Editor {
  let plan = obj()
  let rows : FixedArray[Value] = []
  plan.set_with_string("schema", "moongate.usage-route-plan.v1")
  plan.set_with_string("currency", "USD")
  plan.set_with_string("name", "My route scenario")
  plan.set_with_string("routes", rows)
  { plan, history: [], }
}

///|
fn Editor::snapshot(self : Editor) -> Value {
  call(global("JSON"), "parse", [arg(stringify(self.plan))])
}

///|
fn Editor::commit(self : Editor, next : Value) -> Unit raise StudioError {
  let checked = validate(next)
  self.history.push(self.plan)
  if self.history.length() > 20 {
    self.history.remove(0) |> ignore
  }
  self.plan = checked
}

///|
fn Editor::routes(self : Editor) -> Value {
  prop(self.plan, "routes")
}

///|
fn index_of(value : Value, n : Int32) -> Int32? {
  if !value.is_number() || !call(global("Number"), "isInteger", [value]).cast() {
    return None
  }
  let i : Double = value.cast()
  if i >= 0.0 && i < n.to_double() {
    Some(i.to_int())
  } else {
    None
  }
}

///|
fn Editor::save(
  self : Editor,
  index : Int32?,
  row : Value,
  name : String,
) -> Unit raise StudioError {
  let next = self.snapshot()
  next.set_with_string("name", name)
  let rows = prop(next, "routes")
  match index {
    None => ignore(call(rows, "push", [row]))
    Some(i) => {
      guard i >= 0 && i < length(rows) else {
        raise Invalid("Choose an existing mapping.")
      }
      rows.set_with_index(i, row)
    }
  }
  self.commit(next)
}

///|
fn Editor::remove(self : Editor, index : Int32?) -> Unit raise StudioError {
  guard index is Some(i) && i >= 0 && i < length(self.routes()) else {
    raise Invalid("Select a mapping to remove.")
  }
  let next = self.snapshot()
  ignore(call(prop(next, "routes"), "splice", [arg(i), arg(1)]))
  self.commit(next)
}

///|
fn Editor::undo(self : Editor) -> Unit raise StudioError {
  guard self.history.pop() is Some(plan) else {
    raise Invalid("Nothing to undo.")
  }
  self.plan = plan
}

///|
fn Editor::download(self : Editor, name : String) -> String raise StudioError {
  let next = self.snapshot()
  next.set_with_string("name", name)
  stringify(validate(next), pretty=true) + "\n"
}

///|
/// Preserve the public synchronous browser API. UI listeners report typed
/// validation errors beside the controls.
fn Editor::api(self : Editor) -> Value {
  let api = obj()
  api.set_with_string("snapshot", fn() { self.snapshot() })
  api.set_with_string("load", fn(raw : String) {
    self.commit(parse(raw)) catch {
      Invalid(message) => abort(message)
    }
  })
  api.set_with_string("save", fn(index : Value, row : Value, name : String) {
    let at = if index.is_null() {
      None
    } else {
      guard index_of(index, length(self.routes())) is Some(i) else {
        abort("Choose an existing mapping.")
      }
      Some(i)
    }
    self.save(at, row, name) catch {
      Invalid(message) => abort(message)
    }
  })
  api.set_with_string("remove", fn(index : Value) {
    self.remove(index_of(index, length(self.routes()))) catch {
      Invalid(message) => abort(message)
    }
  })
  api.set_with_string("undo", fn() {
    self.undo() catch {
      Invalid(message) => abort(message)
    }
  })
  api.set_with_string("canUndo", fn() { !self.history.is_empty() })
  api.set_with_string("download", fn(name : String) {
    self.download(name) catch {
      Invalid(message) => abort(message)
    }
  })
  api
}
