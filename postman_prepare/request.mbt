///|
/// Parse the same delimiter pairs as the native converter. Names may not
/// contain braces. Literal braces around a JSON object are otherwise retained.
fn references(text : String, names : Map[String, Bool]) -> Unit raise {
  let mut tail = text[:]
  while tail.split_once("{{") is Some((_, part)) {
    guard part.split_once("}}") is Some((key, rest)) &&
      !key.is_empty() &&
      !key.contains("{") &&
      !key.contains("}") else {
      fail(
        "Malformed or nested placeholder; use {{name}} with a nonempty brace-free name",
      )
    }
    names[key.to_owned()] = true
    tail = rest
  }
}

///|
fn Context::url(
  self : Context,
  source : Json,
  parent : Scope,
  label : String,
  names : Map[String, Bool],
) -> (Json, Scope) raise {
  let input : Obj = if source is String(_) {
    { "raw": source }
  } else {
    obj(source, label + " URL")
  }
  let raw = line(get(input, "raw"), label + " raw URL")
  guard !raw.iter().any(c => c.is_whitespace() || c == '\uFEFF') &&
    (
      raw.has_prefix("http://") ||
      raw.has_prefix("https://") ||
      raw.has_prefix("{{")
    ) else {
    fail(
      "\{label}: expected HTTP(S) or variable-based raw URL without whitespace",
    )
  }
  let without_fragment = raw.split("#").next().unwrap()
  let (base, query) = match without_fragment.split_once("?") {
    Some((prefix, args)) => (prefix.to_owned(), Some(args))
    None => (without_fragment.to_owned(), None)
  }
  let parts = base.split("/").to_array()
  if parts.length() > 2 && parts[2].contains("@") {
    fail("\{label}: URL contains embedded credentials")
  }
  for part in parts {
    if part.has_prefix(":") && part.length() > 1 {
      names[part[1:].to_owned()] = true
    }
  }
  references(base, names)
  let url : Obj = { "raw": Json(base) }
  let (effective, variables) = scope(input, parent, "URL variable")
  if !variables.is_empty() {
    url["variable"] = Json(variables)
  }
  let withheld = label + ": sensitive/encoded query value withheld"
  if input.contains("query") {
    let items : Array[Json] = []
    for record in array(input, "query", label) {
      let entry = obj(record, label + " query entry")
      if get(entry, "disabled") is True {
        continue
      }
      let key = string(entry, "key")
      let value = string(entry, "value")
      references(key, names)
      if sensitive(key) || key.contains("%") {
        self.notices[withheld] = true
        items.push({ "key": Json(key), "value": "REPLACE_ME" })
      } else {
        references(value, names)
        items.push({ "key": Json(key), "value": Json(value) })
      }
    }
    url["query"] = Json(items)
  } else if query is Some(query) {
    let args = []
    for pair in query.split("&") {
      let key = pair.split("=").next().unwrap().to_owned()
      if sensitive(key) || key.contains("%") {
        self.notices[withheld] = true
        args.push(key + "=REPLACE_ME")
      } else {
        references(pair.to_owned(), names)
        args.push(pair.to_owned())
      }
    }
    url["raw"] = Json(base + "?" + args.join("&"))
  }
  (Json(url), effective)
}

///|
fn Context::request(
  self : Context,
  raw : Json,
  parent : Scope,
  label : String,
) -> Json raise {
  let source : Obj = if raw is String(_) {
    { "method": "GET", "url": raw }
  } else {
    obj(raw, label + " request")
  }
  let verb = string(source, "method").to_upper()
  guard ["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD", "OPTIONS", "TRACE"].contains(
    verb,
  ) else {
    fail("\{label}: unsupported or missing method")
  }
  let names = Map([])
  let (url, effective) = self.url(get(source, "url"), parent, label, names)
  let headers : Array[Json] = []
  for record in array(source, "header", label) {
    let header = obj(record, label + " header entry")
    if get(header, "disabled") is True {
      continue
    }
    let key = line(get(header, "key"), label + " header name")
    let value = line(get(header, "value"), label + " header value", blank=true)
    if key.contains(":") || key.contains(" ") {
      fail("\{label}: invalid header name")
    }
    if ["host", "content-length", "connection", "transfer-encoding", "cookie"].contains(
        key.to_lower(),
      ) {
      self.notices[label + ": transport/cookie header omitted"] = true
      continue
    }
    if sensitive(key) {
      self.notices[label + ": sensitive header value withheld"] = true
      headers.push({ "key": Json(key), "value": "REPLACE_ME" })
    } else {
      references(value, names)
      headers.push({ "key": Json(key), "value": Json(value) })
    }
  }
  let target : Obj = {
    "method": Json(verb),
    "url": url,
    "header": Json(headers),
  }
  if get(source, "body") != Json::null() {
    let body = obj(get(source, "body"), label + " body")
    let mode = string(body, "mode")
    if get(body, "disabled") is True {
      target["body"] = { "mode": Json(mode), "disabled": true }
    } else if mode == "raw" {
      guard get(body, "raw") is String(text) else {
        fail("\{label}: raw body must be a string")
      }
      references(text, names)
      let kept : Obj = { "mode": "raw", "raw": Json(text) }
      if get(body, "options")
        is { "raw": { "language": String("json"), .. }, .. } {
        kept["options"] = { "raw": { "language": "json" } }
      }
      target["body"] = Json(kept)
    } else if mode != "" {
      target["body"] = {
        "mode": Json(line(get(body, "mode"), label + " body mode")),
      }
      self.notices[label + ": unsupported body omitted; reconstruct manually"] = true
    }
  }
  self.markers(source, target, label)
  let entry = self.requests.length() + 1
  let refs : Array[Json] = []
  for key in names.keys() {
    let (scope_name, source_state) = effective
      .get(key)
      .unwrap_or(("", "missing"))
    let nearer = scope_name != "" &&
      scope_name != "collection variable" &&
      scope_name != "selected environment binding"
    for binding in self.bindings {
      if binding.key == key {
        if nearer {
          binding.shadowed.push(entry)
        } else {
          binding.applicable.push(entry)
        }
      }
    }
    let state = if sensitive(key) {
      "sensitive"
    } else if key.has_prefix("$") {
      "dynamic"
    } else {
      source_state
    }
    let fields : Obj = {
      "key": Json(key),
      "scope": if scope_name == "" {
        Json::null()
      } else {
        Json(scope_name)
      },
      "state": Json(state),
      "environmentSelected": Json(scope_name == "selected environment binding"),
    }
    refs.push(Json(fields))
    if state != "literal" {
      let unresolved : Obj = { "entry": Json(entry) }
      for k, v in fields {
        unresolved[k] = v
      }
      self.unresolved.push(Json(unresolved))
    }
  }
  self.requests.push({
    "entry": Json(entry),
    "name": Json(label),
    "method": Json(verb),
    "references": Json(refs),
  })
  Json(target)
}
