///|
fn selected_model(model : Value, selection : Value) -> Value raise SpecError {
  let verb = text(get(selection, "method"))
  let path = text(get(selection, "path"))
  let root = get(model, "root")
  let paths = get(root, "paths")
  if !verbs.contains(verb) || !own(paths, path) {
    return nil()
  }
  let (item, _) = resolve_local(root, prop(paths, path), [], true)
  guard record(item) else { raise Invalid("Path item is not an object.") }
  if !own(item, verb) {
    return nil()
  }
  let data = prop(item, verb)
  guard record(data) && !own(data, "$ref") else {
    raise Invalid("Operation is invalid or uses an unsupported reference.")
  }
  let entry = operation(verb, path)
  entry.set_with_string("operation", data)
  let result = obj()
  result.set_with_string("root", root)
  result.set_with_string("operations", array([entry]))
  result
}

///|
fn comparison_options(left : Value, right : Value, selection : Value) -> Value {
  let operations = []
  let seen : Map[(String, String), Bool] = Map([])
  let statuses = []
  let media = []
  for model in [left, right] {
    if absent(model) {
      continue
    }
    each(prop(model, "operations"), fn(op) {
      let verb = text(prop(op, "method"))
      let path = text(prop(op, "path"))
      if !seen.contains((verb, path)) {
        operations.push(operation(verb, path))
        seen[(verb, path)] = true
      }
    })
    let side = selected_model(model, selection) catch { _ => continue }
    if absent(side) {
      continue
    }
    let selected = choices(side, 0) catch { _ => continue }
    for status in selected {
      if !statuses.contains(status) {
        statuses.push(status)
      }
    }
    let response = detail(side, 0, text(get(selection, "status")), true) catch {
      _ => continue
    }
    for mime in strings(prop(response, "media")) {
      if !media.contains(mime) {
        media.push(mime)
      }
    }
  }
  let result = obj()
  result.set_with_string("operations", array(operations))
  result.set_with_string("statuses", array(statuses))
  result.set_with_string("media", array(media))
  result
}

///|
fn state(name : String) -> Value {
  let result = obj()
  result.set_with_string("state", name)
  result
}

///|
fn issues(messages : Array[String]) -> Value {
  let result = state("indeterminate")
  result.set_with_string("issues", array(messages))
  result
}

///|
fn inspect_side(model : Value, selection : Value) -> Value raise SpecError {
  let side = selected_model(model, selection)
  if absent(side) {
    return state("missing-operation")
  }
  let declarations = responses(side, 0)
  if !declarations.is_undefined() && !record(declarations) {
    raise Invalid("Responses declaration is not an object.")
  }
  let status = text(get(selection, "status"))
  if !choices(side, 0).contains(status) {
    return state("missing-status")
  }
  let response = detail(side, 0, status, true)
  let value = prop(response, "value")
  if own(value, "content") && !record(prop(value, "content")) {
    raise Invalid("Response content is not an object.")
  }
  let media = text(get(selection, "media"))
  if !strings(prop(response, "media")).contains(media) {
    let result = state("missing-media")
    result.set_with_string("declaredMedia", prop(response, "media"))
    return result
  }
  let data = inspect_response_data(side, 0, status, media, true)
  let problems = strings(prop(data, "warnings"))
  let rows = prop(data, "rows")
  each(rows, fn(row) {
    if own(row, "warning") {
      problems.push(
        text(prop(row, "breadcrumb")) + ": " + text(prop(row, "warning")),
      )
    }
  })
  if !problems.is_empty() {
    return issues(problems)
  }
  let result = state("inspected")
  result.set_with_string("rows", rows)
  result
}

///|
/// Numeric enum members can lose precision during JSON parsing, including
/// values nested in arrays and records. Never infer equality from them.
fn canonical(
  value : Value,
  budget : Ref[Int32],
  depth : Int32,
) -> String raise SpecError {
  budget.val += 1
  guard budget.val <= 10000 && depth <= 24 else {
    raise Invalid(
      "Enum comparison stopped at 10,000 values or 24 nesting levels.",
    )
  }
  if value.is_number() {
    raise Invalid(
      "Numeric enum comparison is unsupported because JSON parsing can lose numeric precision, including nested values.",
    )
  }
  let parts = []
  if is_array(value) {
    for i in 0..<length(value) {
      parts.push(canonical(value.get_with_index(i), budget, depth + 1))
    }
    return "[" + parts.join(",") + "]"
  }
  if record(value) {
    let fields = keys(value)
    fields.sort()
    for key in fields {
      parts.push(
        quoted(key) + ":" + canonical(prop(value, key), budget, depth + 1),
      )
    }
    return "{" + parts.join(",") + "}"
  }
  stringify(value)
}

///|
fn sorted_unique(items : Array[String]) -> Array[String] {
  let seen : Map[String, Bool] = Map([])
  let result = []
  for item in items {
    if !seen.contains(item) {
      seen[item] = true
      result.push(item)
    }
  }
  result.sort()
  result
}

///|
fn declarations(row : Value) -> Value raise SpecError {
  let kind = if own(row, "declaredType") {
    prop(row, "declaredType")
  } else {
    prop(row, "type")
  }
  let description = obj()
  description.set_with_string(
    "declared",
    if is_array(kind) {
      array(sorted_unique(strings(kind)))
    } else {
      kind
    },
  )
  description.set_with_string("nullable", truth(prop(row, "nullable")))
  let result = obj()
  result.set_with_string("required", prop(row, "required"))
  result.set_with_string("type", description)
  if own(row, "enum") {
    let choices = prop(row, "enum")
    let entries = []
    let budget = Ref(0)
    for i in 0..<length(choices) {
      entries.push(canonical(choices.get_with_index(i), budget, 0))
    }
    let values = []
    for item in sorted_unique(entries) {
      values.push(parse(item))
    }
    result.set_with_string("enum", array(values))
  } else {
    result.set_with_string("enum", nil())
  }
  result
}

///|
fn differences(left : Value, right : Value) -> Array[Value] raise SpecError {
  let paths = []
  let before : Map[String, Value] = Map([])
  let after : Map[String, Value] = Map([])
  for (side, entries) in [(left, before), (right, after)] {
    let rows = prop(side, "rows")
    for i in 0..<length(rows) {
      let row : Value = rows.get_with_index(i)
      let path = text(prop(row, "breadcrumb"))
      if !before.contains(path) {
        paths.push(path)
      }
      entries[path] = declarations(row)
    }
  }
  let changes = []
  for path in paths {
    let add = fn(kind : String, a : Value, b : Value) {
      let entry = obj()
      entry.set_with_string("path", path)
      entry.set_with_string("kind", kind)
      if !a.is_undefined() {
        entry.set_with_string("before", a)
      }
      if !b.is_undefined() {
        entry.set_with_string("after", b)
      }
      changes.push(entry)
    }
    if !before.contains(path) {
      add("added-field", global("undefined"), after[path])
    } else if !after.contains(path) {
      add("removed-field", before[path], global("undefined"))
    } else {
      for key in ["required", "type", "enum"] {
        let a = prop(before[path], key)
        let b = prop(after[path], key)
        if stringify(a) != stringify(b) {
          add(key + "-changed", a, b)
        }
      }
    }
  }
  changes
}

///|
fn comparison(left : Value, right : Value, selection : Value) -> Value {
  let a = inspect_side(left, selection) catch { Invalid(s) => issues([s]) }
  let b = inspect_side(right, selection) catch { Invalid(s) => issues([s]) }
  let result = obj()
  result.set_with_string(
    "selection",
    call(global("Object"), "assign", [obj(), selection]),
  )
  result.set_with_string(
    "scope", "Declared fields, required, type/nullable and enum only. No compatibility verdict.",
  )
  result.set_with_string("left", a)
  result.set_with_string("right", b)
  let finish = fn(outcome : String, summary : String, changes : Array[Value]) {
    result.set_with_string("changes", array(changes))
    result.set_with_string("outcome", outcome)
    result.set_with_string("summary", summary)
    result
  }
  let states = [text(prop(a, "state")), text(prop(b, "state"))]
  if states.contains("indeterminate") {
    return finish(
      "indeterminate",
      "Comparison indeterminate. No added/removed or unchanged conclusion is available.",
      [],
    )
  }
  if !states.all(s => s == "inspected") {
    return finish(
      "missing-selection",
      "The exact operation, status or media type is missing on one or both sides. No field comparison was made.",
      [],
    )
  }
  let changes = differences(a, b) catch {
    Invalid(s) =>
      return finish("indeterminate", s + " Comparison indeterminate.", [])
  }
  if changes.is_empty() {
    finish(
      "no-differences-in-inspected-declarations",
      "No differences in inspected field, required, type/nullable and enum declarations. Other contract behavior is not compared.",
      [],
    )
  } else {
    finish("differences", "Declared response field differences found.", changes)
  }
}
