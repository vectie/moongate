///|
fn element(id : String) -> Value {
  call(@js.globalThis, "$", [arg("transcript-" + id)])
}

///|
fn input(id : String) -> String {
  let node = element(id)
  if absent(node) {
    ""
  } else {
    text(prop(node, "value"))
  }
}

///|
fn set(id : String, key : String, value : Value) -> Unit {
  let node = element(id)
  if !absent(node) {
    node.set_with_string(key, value)
  }
}

///|
fn update(id : String, message : String) -> Unit {
  ignore(call(@js.globalThis, "text", [arg("transcript-" + id), arg(message)]))
}

///|
fn create(tag : String) -> Value {
  call(global("document"), "createElement", [arg(tag)])
}

///|
fn append(target : Value, child : Value) -> Unit {
  ignore(call(target, "appendChild", [child]))
}

///|
fn option(target : Value, id : String, label : String) -> Unit {
  let item = create("option")
  item.set_with_string("value", id)
  item.set_with_string("textContent", label)
  append(target, item)
}

///|
fn install_navigation() -> Unit {
  let count = element("count")
  if absent(count) || !absent(element("navigation")) {
    return
  }
  update("json", "Download matching JSON")
  update("markdown", "Download matching Markdown")
  let bar = create("div")
  bar.set_with_string("id", "transcript-navigation")
  bar.set_with_string("className", "inline-actions transcript-navigation")
  let label = create("label")
  label.set_with_string("textContent", "Reading view ")
  let view = create("select")
  view.set_with_string("id", "transcript-context")
  option(view, "0", "Matching messages")
  option(view, "2", "Match with 2 nearby messages")
  option(view, "5", "Match with 5 nearby messages")
  view.set_with_string("value", "0")
  listen(view, "change", render)
  append(label, view)
  append(bar, label)
  for
    (id, title, step) in [
      ("transcript-previous", "Previous match", -1),
      ("transcript-next", "Next match", 1),
    ] {
    let button = create("button")
    button.set_with_string("id", id)
    button.set_with_string("type", "button")
    button.set_with_string("className", "button-secondary")
    button.set_with_string("textContent", title)
    button.set_with_string("disabled", true)
    listen(button, "click", fn() { navigate(step) })
    append(bar, button)
  }
  let status = create("span")
  status.set_with_string("id", "transcript-navigation-status")
  ignore(call(status, "setAttribute", [arg("aria-live"), arg("polite")]))
  status.set_with_string("textContent", NoMatches)
  append(bar, status)
  ignore(call(prop(count, "parentNode"), "insertBefore", [bar, count]))
}

///|
/// Work with offsets in the original text. Case folding may change its length.
fn highlight(target : Value, content : Value, search : Value) -> Unit {
  if absent(search) {
    target.set_with_string("textContent", content)
    return
  }
  let mut start = 0
  let plain = fn(end : Int32) {
    let chunk = call(content, "slice", [arg(start), arg(end)])
    append(target, call(global("document"), "createTextNode", [chunk]))
  }
  while true {
    let found = call(search, "exec", [content])
    if absent(found) {
      break
    }
    let offset : Int32 = found.get_with_string("index")
    plain(offset)
    let mark = create("mark")
    let matched : Value = found.get_with_index(0)
    mark.set_with_string("textContent", matched)
    append(target, mark)
    start = offset + length(matched)
  }
  plain(length(content))
}

///|
fn render_message(
  container : Value,
  message : Value,
  index : Int32,
  active : Bool,
  nearby : Bool,
  search : Value,
) -> Unit {
  let article = create("article")
  let cls = if active {
    " transcript-active-match"
  } else if nearby {
    " transcript-context-message"
  } else {
    ""
  }
  article.set_with_string("className", "transcript-message" + cls)
  prop(article, "dataset").set_with_string("sourceIndex", index.to_string())
  if active {
    ignore(call(article, "setAttribute", [arg("aria-current"), arg("true")]))
  }
  let header = create("strong")
  let date = timestamp(message)
  let suffix = if nearby {
    "Nearby context (outside filter)"
  } else if active {
    "Current match"
  } else {
    "Match"
  }
  let label = "#\{index+1} · " +
    text(prop(message, "role")) +
    (if date == "" { "" } else { " · " + date }) +
    " · " +
    suffix
  header.set_with_string("textContent", label)
  let pre = create("pre")
  highlight(pre, prop(message, "content"), search)
  append(article, header)
  append(article, pre)
  append(container, article)
}

///|
fn query_text() -> String {
  input("query").trim().to_owned()
}

///|
fn hit_list() -> Array[Int32] {
  if absent(reader.snapshot) {
    return []
  }
  matches(prop(reader.snapshot, "messages"), query_text(), input("role"))
}

///|
fn render_hits(hits : Array[Int32]) -> Unit {
  let container = element("messages")
  if absent(container) || absent(reader.snapshot) {
    return
  }
  set("reader-controls", "hidden", arg(false))
  ignore(call(container, "replaceChildren", []))
  let messages = prop(reader.snapshot, "messages")
  let count = hits.length()
  reader.cursor = reader.cursor.min(count - 1).max(0)
  let radius = match input("context") {
    "2" => 2
    "5" => 5
    _ => 0
  }
  let active = if count == 0 { -1 } else { hits[reader.cursor] }
  let indices = context_indices(length(messages), hits, active, radius)
  let query = query_text()
  let search = if query == "" { nil() } else { pattern(query, true) }
  for index in indices {
    render_message(
      container,
      messages.get_with_index(index),
      index,
      index == active,
      radius != 0 && !hits.contains(index),
      search,
    )
  }
  let context = if radius == 0 { "" } else { " with nearby context" }
  update(
    "count",
    "\{count} of \{length(messages)} messages match. \{indices.length()} shown\{context}. Downloads include only matching messages, in source order; nearby context outside the filter is excluded.",
  )
  update(
    "navigation-status",
    if count == 0 {
      "No matches. Change the text or speaker filter."
    } else {
      "Match \{reader.cursor+1} of \{count} · source message \{active+1}"
    },
  )
  set("previous", "disabled", arg(reader.cursor == 0))
  set("next", "disabled", arg(reader.cursor >= count - 1))
  for id in ["json", "markdown"] {
    set(id, "disabled", arg(count == 0))
  }
}

///|
fn render() -> Unit {
  render_hits(hit_list())
}

///|
fn navigate(step : Int32) -> Unit {
  let hits = hit_list()
  if hits.is_empty() {
    return
  }
  reader.cursor = (reader.cursor + step).min(hits.length() - 1).max(0)
  render_hits(hits)
  let id = hits[reader.cursor].to_string()
  each(prop(element("messages"), "children"), fn(node) {
    if text(prop(prop(node, "dataset"), "sourceIndex")) == id &&
      !absent(prop(node, "scrollIntoView")) {
      let params = obj()
      params.set_with_string("block", "nearest")
      ignore(call(node, "scrollIntoView", [params]))
    }
  })
}

///|
fn reset_search() -> Unit {
  reader.cursor = 0
  render()
}
