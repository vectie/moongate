///|
using @js {type Value}

///|
using @dom {arg, prop, call, absent, text, each, obj, global, listen, on}

///|
const Schema = "moongate.transcript.v1"

///|
const TooLarge = "Transcript exceeds the 4 MiB limit."

///|
const NoMatches = "Open a transcript to navigate matches."

///|
const MaxBytes = 4194304

///|
fn nil() -> Value {
  let null_value : @js.Nullable[Value] = @js.Nullable::null()
  arg(null_value)
}

///|
struct Reader {
  mut snapshot : Value
  mut cursor : Int32
  mut generation : Int32
  mut source : String
}

///|
let reader : Reader = {
  snapshot: nil(),
  cursor: 0,
  generation: 0,
  source: "Pasted transcript",
}

///|
fn set_snapshot(data : Value) -> Unit {
  reader.snapshot = data
  @js.globalThis.set_with_string("transcriptSnapshot", data)
}

///|
fn str(v : Value) -> String {
  global("String").apply([v])
}

///|
fn length(items : Value) -> Int32 {
  items.get_with_string("length")
}

///|
fn valid(data : Value) -> Bool {
  if absent(data) || text(prop(data, "schema")) != Schema {
    return false
  }
  let messages = prop(data, "messages")
  if !call(global("Array"), "isArray", [messages]).cast() {
    return false
  }
  for i in 0..<length(messages) {
    let message : Value = messages.get_with_index(i)
    if absent(message) ||
      !prop(message, "role").is_string() ||
      !prop(message, "content").is_string() {
      return false
    }
  }
  true
}

///|
/// Use the same Unicode case folding for membership and highlighting.
/// Escape every operator before handing a literal search to the browser.
fn pattern(query : String, repeat_matches : Bool) -> Value {
  let mut safe = query
  for
    token in [
      "\\", ".", "*", "+", "?", "^", "$", "{", "}", "(", ")", "|", "[", "]",
    ] {
    safe = safe.replace_all(old=token, new="\\" + token)
  }
  global("RegExp").new([safe, if repeat_matches { "giu" } else { "iu" }])
}

///|
fn matches(messages : Value, query : String, role : String) -> Array[Int32] {
  let result = []
  let filter = if query == "" { nil() } else { pattern(query, false) }
  for index in 0..<length(messages) {
    let message : Value = messages.get_with_index(index)
    if (role == "" || role == text(prop(message, "role"))) &&
      (query == "" || call(filter, "test", [prop(message, "content")]).cast()) {
      result.push(index)
    }
  }
  result
}

///|
fn context_indices(
  total : Int32,
  hits : Array[Int32],
  active : Int32,
  radius : Int32,
) -> Array[Int32] {
  if hits.is_empty() || (radius != 2 && radius != 5) {
    return hits
  }
  let start = (active - radius).max(0)
  let end = (active + radius + 1).min(total)
  Array::makei(end - start, i => start + i)
}

///|
fn timestamp(message : Value) -> String {
  let stamp = prop(message, "ts")
  if absent(stamp) {
    return ""
  }
  let date : Value = global("Date").new([stamp])
  let n : Double = call(date, "valueOf", []).cast()
  if n.is_finite() {
    text(call(date, "toISOString", []))
  } else {
    ""
  }
}

///|
fn single_line(s : String) -> String {
  s.replace_all(old="\r", new=" ").replace_all(old="\n", new=" ")
}

///|
fn matching_rows(messages : Value, hits : Array[Int32]) -> FixedArray[Value] {
  FixedArray::makei(hits.length(), i => messages.get_with_index(hits[i]))
}

///|
fn export_data(
  data : Value,
  format : String,
  query : String,
  role : String,
) -> Value {
  if absent(data) {
    return nil()
  }
  let messages = prop(data, "messages")
  let rows = matching_rows(messages, matches(messages, query, role))
  if rows.length() == 0 {
    return nil()
  }
  let source = text(prop(data, "sourceName"))
  let kind = text(prop(data, "format"))
  let output = obj()
  if format == "json" {
    let body = obj()
    body.set_with_string("schema", Schema)
    body.set_with_string("sourceName", source)
    body.set_with_string("format", kind)
    body.set_with_string("messageCount", rows.length())
    body.set_with_string("sourceMessageCount", length(messages))
    let filter = obj()
    filter.set_with_string("text", query)
    filter.set_with_string("role", role)
    body.set_with_string("filter", filter)
    body.set_with_string("messages", rows)
    output.set_with_string("mime", "application/json;charset=utf-8")
    output.set_with_string("extension", "json")
    output.set_with_string(
      "content",
      text(call(global("JSON"), "stringify", [body, nil(), arg(2)])) + "\n",
    )
  } else {
    let content = StringBuilder()
    content.write_string(
      "# Conversation transcript\n\nSource: \{single_line(source)}\nFormat: \{kind}\nMessages: \{rows.length()} of \{length(messages)}\n",
    )
    for message in rows {
      let date = timestamp(message)
      let when = if date == "" { "" } else { " (\{date})" }
      let speaker = single_line(text(prop(message, "role")))
      let body = text(prop(message, "content"))
      content.write_string("\n## \{speaker}\{when}\n\n\{body}\n")
    }
    output.set_with_string("mime", "text/markdown;charset=utf-8")
    output.set_with_string("extension", "md")
    output.set_with_string("content", content.to_string())
  }
  output
}
