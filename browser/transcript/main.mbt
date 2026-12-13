///|
fn invalidate(message : String) -> Unit {
  set("reader-controls", "hidden", arg(true))
  reader.generation += 1
  set_snapshot(nil())
  reader.cursor = 0
  for id in ["previous", "next", "json", "markdown"] {
    set(id, "disabled", arg(true))
  }
  update("navigation-status", NoMatches)
  let container = element("messages")
  if !absent(container) {
    ignore(call(container, "replaceChildren", []))
  }
  update("count", "")
  update("status", message)
}

///|
fn source_changed() -> Unit {
  invalidate("Source changed; open the transcript again.")
}

///|
fn accept(data : Value) -> Unit {
  if !valid(data) {
    invalidate("The gateway returned an unreadable transcript.")
    return
  }
  set_snapshot(data)
  let role = element("role")
  ignore(call(role, "replaceChildren", []))
  option(role, "", "All speakers")
  let seen : Map[String, Bool] = Map([])
  each(prop(data, "messages"), fn(message) {
    let name = text(prop(message, "role"))
    if name != "" && !seen.contains(name) {
      option(role, name, name)
      seen[name] = true
    }
  })
  role.set_with_string("value", "")
  set("query", "value", arg(""))
  set("paste", "open", arg(false))
  let field = fn(key) { str(prop(data, key)) }
  update(
    "status",
    field("sourceName") +
    " · " +
    field("format") +
    " · " +
    field("messageCount") +
    " readable messages. " +
    field("skippedRecords") +
    " metadata or unsupported records omitted. Text and tool summaries only; original files are unchanged.",
  )
  render()
}

///|
/// Both file selection and editing invalidate pending reads and preview responses.
fn receive(promise : Value, action : (Value) -> Unit) -> Value {
  let generation = reader.generation
  let applied = call(promise, "then", [
    arg(fn(value : Value) {
      if generation == reader.generation {
        action(value)
      }
    }),
  ])
  call(applied, "catch", [
    arg(fn(error : Value) {
      if generation != reader.generation {
        return
      }
      let detail = if absent(error) { "" } else { text(prop(error, "message")) }
      invalidate(if detail == "" { str(error) } else { detail })
    }),
  ])
}

///|
fn reject_size() -> Value {
  invalidate(TooLarge)
  call(global("Promise"), "resolve", [])
}

///|
fn open_transcript() -> Value {
  invalidate("Opening transcript…")
  let content = input("content")
  let format = input("format")
  let args : FixedArray[Value] = []
  let encoder : Value = global("TextEncoder").new(args)
  if length(call(encoder, "encode", [arg(content)])) > MaxBytes {
    return reject_size()
  }
  let body = obj()
  body.set_with_string("content", content)
  body.set_with_string("format", if format == "" { "auto" } else { format })
  body.set_with_string("sourceName", reader.source)
  let path = prop(global("endpoints"), "transcriptPreview")
  receive(call(@js.globalThis, "postJson", [path, body]), accept)
}

///|
fn load_file(file : Value) -> Value {
  if absent(file) {
    return call(global("Promise"), "resolve", [])
  }
  invalidate("Reading selected file…")
  set("content", "value", arg(""))
  let size : Double = file.get_with_string("size")
  if size > MaxBytes.to_double() {
    return reject_size()
  }
  receive(call(file, "text", []), fn(content) {
    set("content", "value", content)
    reader.source = text(prop(file, "name"))
    update(
      "status",
      reader.source + " is ready. Choose Open transcript to parse it.",
    )
  })
}

///|
fn export_transcript(format : String) -> Value {
  export_data(reader.snapshot, format, query_text(), input("role"))
}

///|
fn download(format : String) -> Unit {
  let output = export_transcript(format)
  if absent(output) {
    return
  }
  let content : FixedArray[Value] = [prop(output, "content")]
  let options = obj()
  options.set_with_string("type", prop(output, "mime"))
  let blob : Value = global("Blob").new([arg(content), options])
  let url = call(global("URL"), "createObjectURL", [blob])
  let link = create("a")
  link.set_with_string("href", url)
  link.set_with_string(
    "download",
    "moongate-transcript." + text(prop(output, "extension")),
  )
  ignore(call(link, "click", []))
  let revoke = fn() { ignore(call(global("URL"), "revokeObjectURL", [url])) }
  ignore(call(@js.globalThis, "setTimeout", [arg(revoke), arg(1000)]))
}

///|
fn sample() -> Unit {
  reader.source = "Sample conversation"
  set("file", "value", arg(""))
  set("format", "value", arg("auto"))
  let data : Json = [
    { "role": "user", "content": "How can I preserve this conversation?" },
    {
      "role": "assistant",
      "content": "Download it as JSON to reopen later, or Markdown to keep with your project notes.",
    },
    { "role": "user", "content": "Find the message about Markdown." },
  ]
  set("content", "value", arg(data.stringify(indent=2)))
  ignore(open_transcript())
}

///|
fn clear() -> Unit {
  ignore(call(element("form"), "reset", []))
  set("query", "value", arg(""))
  set("role", "value", arg(""))
  reader.source = "Pasted transcript"
  invalidate("No transcript open.")
}

///|
fn bind(id : String, event : String, action : () -> Unit) -> Unit {
  let node = element(id)
  if !absent(node) {
    listen(node, event, action)
  }
}

///|
fn main {
  @usage_file.install()
  let root = @js.globalThis
  root.set_with_string("openTranscript", open_transcript)
  root.set_with_string("loadTranscriptFile", load_file)
  root.set_with_string("transcriptExport", export_transcript)
  root.set_with_string("downloadTranscript", download)
  root.set_with_string("navigateTranscriptMatch", navigate)
  root.set_with_string("renderTranscript", render)
  root.set_with_string("resetTranscriptSearch", reset_search)
  root.set_with_string("installTranscriptNavigation", install_navigation)
  root.set_with_string("transcriptMatchingIndices", fn() {
    let hits = hit_list()
    FixedArray::makei(hits.length(), i => hits[i])
  })
  root.set_with_string("transcriptVisibleMessages", fn() {
    if absent(reader.snapshot) {
      FixedArray::make(0, nil())
    } else {
      matching_rows(prop(reader.snapshot, "messages"), hit_list())
    }
  })
  set_snapshot(nil())
  let form = element("form")
  if !absent(form) {
    on(form, "submit", fn(event) {
      ignore(call(event, "preventDefault", []))
      ignore(open_transcript())
    })
  }
  let file = element("file")
  if !absent(file) {
    on(file, "change", fn(event) {
      let files = prop(prop(event, "target"), "files")
      if !absent(files) {
        ignore(load_file(files.get_with_index(0)))
      }
    })
  }
  bind("content", "input", fn() {
    reader.source = "Pasted transcript"
    set("file", "value", arg(""))
    source_changed()
  })
  bind("format", "change", source_changed)
  bind("query", "input", reset_search)
  bind("role", "change", reset_search)
  bind("json", "click", fn() { download("json") })
  bind("markdown", "click", fn() { download("markdown") })
  bind("clear", "click", clear)
  bind("sample", "click", sample)
  install_navigation()
}
