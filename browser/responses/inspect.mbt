///|
priv struct Walker {
  root : Value
  rows : Array[Value]
  examples : Array[Value]
  warnings : Array[String]
  strict : Bool
}

///|
fn Walker::example(self : Walker, name : String, value : Value) -> Unit {
  let entry = obj()
  entry.set_with_string("name", name)
  entry.set_with_string("value", value)
  self.examples.push(entry)
}

///|
fn Walker::read_examples(self : Walker, content : Value) -> Unit {
  if own(content, "example") {
    self.example("Media example", prop(content, "example"))
  }
  let examples = prop(content, "examples")
  for name in keys(examples) {
    let (example, _) = resolve_local(self.root, prop(examples, name), [], false) catch {
      Invalid(message) => {
        self.warnings.push(name + ": " + message)
        continue
      }
    }
    if !record(example) {
      self.warnings.push(name + ": Example is not an object")
    } else if own(example, "value") {
      self.example(name, prop(example, "value"))
    } else {
      self.warnings.push(
        name + ": example value unavailable; externalValue is not fetched.",
      )
    }
  }
}

///|
fn Walker::check(
  self : Walker,
  row : Value,
  schema : Value,
  path : String,
) -> Unit {
  let warn = fn(message) { self.warnings.push(path + ": " + message) }
  let known = [
    "type", "properties", "required", "items", "enum", "nullable", "description",
    "title", "example", "examples", "default",
  ]
  let other = keys(schema).filter(key => !known.contains(key))
  if !other.is_empty() {
    warn("unsupported comparison declarations: " + other.join(", ") + ".")
  }
  let types = [
    "null", "boolean", "object", "array", "number", "integer", "string",
  ]
  let kind = prop(schema, "type")
  let valid_type = types.contains(text(kind)) ||
    (
      is_array(kind) &&
      length(kind) > 0 &&
      strings(kind).all(t => types.contains(t))
    )
  if own(schema, "type") && !valid_type {
    warn("invalid type declaration.")
  }
  if own(schema, "nullable") && !prop(schema, "nullable").is_bool() {
    warn("invalid nullable declaration.")
  }
  let choices = prop(schema, "enum")
  if own(schema, "enum") && (!is_array(choices) || length(choices) == 0) {
    warn("invalid enum declaration.")
  }
  let properties = prop(schema, "properties")
  if own(schema, "properties") && !record(properties) {
    warn("invalid properties declaration.")
  }
  let required = prop(schema, "required")
  if own(schema, "required") {
    let valid = fn(key : Value) {
      key.is_string() && record(properties) && own(properties, text(key))
    }
    if !is_array(required) || !truth(call(required, "every", [arg(valid)])) {
      warn(
        "required entries without property schemas or invalid required declaration.",
      )
    }
  }
  row.set_with_string(
    "declaredType",
    if own(schema, "type") {
      kind
    } else {
      nil()
    },
  )
}

///|
fn Walker::walk(
  self : Walker,
  raw : Value,
  path : String,
  required : Bool,
  refs : Array[String],
  depth : Int32,
) -> Unit {
  if self.rows.length() >= 500 {
    let warning = "Schema display stopped at 500 nodes."
    if !self.warnings.contains(warning) {
      self.warnings.push(warning)
    }
    return
  }
  if depth > 24 {
    self.warnings.push(path + ": schema nesting stopped at 24.")
    return
  }
  let row = obj()
  row.set_with_string("breadcrumb", path)
  row.set_with_string("required", required)
  self.rows.push(row)
  let (schema, next) = resolve_local(self.root, raw, refs, self.strict) catch {
    Invalid(message) => {
      row.set_with_string("warning", message)
      return
    }
  }
  if schema.is_bool() {
    row.set_with_string(
      "type",
      if truth(schema) {
        "Any value (boolean schema)"
      } else {
        "No values (boolean schema)"
      },
    )
    return
  }
  if !record(schema) {
    row.set_with_string("warning", "Schema is not an object or boolean.")
    return
  }
  let props = prop(schema, "properties")
  let kind = prop(schema, "type")
  let inferred = if record(props) {
    "object (inferred)"
  } else if own(schema, "items") {
    "array (inferred)"
  } else {
    "(unspecified)"
  }
  row.set_with_string("type", if absent(kind) { arg(inferred) } else { kind })
  row.set_with_string(
    "refs",
    FixedArray::makei(next.length() - refs.length(), i => {
      next[i + refs.length()]
    }),
  )
  if self.strict {
    self.check(row, schema, path)
  }
  for
    key in [
      "description", "enum", "example", "examples", "default", "nullable", "format",
    ] {
    if own(schema, key) {
      row.set_with_string(key, prop(schema, key))
    }
  }
  let special = [
    "allOf", "oneOf", "anyOf", "not", "if", "then", "else", "additionalProperties",
    "$dynamicRef",
  ]
  let fields = special.filter(key => own(schema, key))
  if !fields.is_empty() {
    let unsupported = obj()
    for key in fields {
      unsupported.set_with_string(key, prop(schema, key))
    }
    row.set_with_string("unsupported", unsupported)
    self.warnings.push(
      path +
      ": " +
      fields.join(", ") +
      " shown as raw declarations; not expanded or validated.",
    )
  }
  let required = prop(schema, "required")
  for key in keys(props) {
    let mandatory = is_array(required) &&
      truth(call(required, "includes", [arg(key)]))
    self.walk(
      prop(props, key),
      path + " / " + quoted(key),
      mandatory,
      next,
      depth + 1,
    )
    if self.rows.length() >= 500 &&
      self.warnings.contains("Schema display stopped at 500 nodes.") {
      break
    }
  }
  if own(schema, "items") {
    self.walk(
      prop(schema, "items"),
      path + " / [items]",
      false,
      next,
      depth + 1,
    )
  }
}

///|
fn inspect_response_data(
  model : Value,
  index : Int32,
  status : String,
  media : String,
  strict : Bool,
) -> Value raise SpecError {
  let response = detail(model, index, status, strict)
  let data = prop(response, "value")
  let desc = prop(data, "description")
  let walker : Walker = {
    root: prop(model, "root"),
    rows: [],
    examples: [],
    warnings: [],
    strict,
  }
  let formats = strings(prop(response, "media"))
  if formats.is_empty() {
    walker.warnings.push("No response content is declared.")
  } else {
    guard formats.contains(media) else {
      raise Invalid("Choose a declared media type.")
    }
    let content = prop(prop(data, "content"), media)
    guard record(content) else {
      raise Invalid("Media entry is not an object.")
    }
    if !strict {
      walker.read_examples(content)
    }
    if own(content, "schema") {
      walker.walk(prop(content, "schema"), "response", false, [], 0)
    } else {
      walker.warnings.push("No schema is declared for this media type.")
    }
  }
  let result = obj()
  result.set_with_string(
    "description",
    if desc.is_string() {
      text(desc)
    } else {
      "(No response description)"
    },
  )
  result.set_with_string("rows", array(walker.rows))
  result.set_with_string("warnings", array(walker.warnings))
  result.set_with_string("examples", array(walker.examples))
  result
}
