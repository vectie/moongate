///|
fn base() -> String {
  let shell = query("[data-moongate-api-base]")
  let value = if absent(shell) {
    ""
  } else {
    @dom.attr(shell, "data-moongate-api-base")
  }
  if value == "" {
    field(get(win(), "location"), "origin")
  } else {
    value
  }
}

///|
fn connection_url(path : String) -> String {
  let address : Value = global("URL").new([path, base()])
  text(call(address, "toString", []))
}

///|
fn snippet(kind : String) -> String {
  match kind {
    "openai-env" =>
      "OPENAI_BASE_URL=" + connection_url("v1") + "\nOPENAI_API_KEY=moongate"
    "anthropic-env" =>
      "ANTHROPIC_BASE_URL=" + base() + "\nANTHROPIC_API_KEY=moongate"
    "openclaw-env" =>
      "OPENCLAW_BASE_URL=" +
      connection_url("openclaw/v1") +
      "\nOPENCLAW_API_KEY=moongate"
    "metrics-url" => connection_url("/metrics")
    _ => base()
  }
}

///|
fn connection_values() -> Unit {
  let address : Value = global("URL").new([base()])
  let protocol = field(address, "protocol")
  let port = text(
    fallback(
      get(address, "port"),
      arg(if protocol == "https:" { "443" } else { "80" }),
    ),
  )
  update("gateway-endpoint", field(address, "host"))
  update("gateway-port", port)
  update(
    "gateway-port-detail",
    protocol.replace(old=":", new="") + " on " + field(address, "hostname"),
  )
  all("[data-url-path]", el => {
    el.set_with_string("textContent", connection_url(data(el, "urlPath")))
  })
  all("[data-snippet]", el => {
    el.set_with_string("textContent", snippet(data(el, "snippet")))
  })
}

///|
fn copy_text(value : String) -> Value {
  let clipboard = get(global("navigator"), "clipboard")
  if has(clipboard, "writeText") {
    return call(clipboard, "writeText", [arg(value)])
  }
  let input = create("textarea")
  input.set_with_string("value", value)
  ignore(call(input, "setAttribute", [arg("readonly"), arg("true")]))
  get(input, "style").set_with_string("position", "fixed")
  get(input, "style").set_with_string("opacity", "0")
  ignore(call(get(doc(), "body"), "appendChild", [input]))
  ignore(call(input, "select", []))
  ignore(call(doc(), "execCommand", [arg("copy")]))
  ignore(call(input, "remove", []))
  resolve(nil())
}

///|
fn toast(value : String) -> Unit {
  let el = node("toast")
  update("toast-text", value)
  if absent(el) {
    return
  }
  let classes = get(el, "classList")
  ignore(call(classes, "add", [arg("show")]))
  ignore(invoke("clearTimeout", [global("toastTimer")]))
  let hide = fn() { ignore(call(classes, "remove", [arg("show")])) }
  set("toastTimer", invoke("setTimeout", [arg(hide), arg(1800)]))
}

///|
fn copy_click(event : Value) -> Unit {
  let button = closest(event, "button[data-copy-path]")
  let snippet_button = closest(event, "button[data-copy-snippet]")
  let (value, description, message) = if truth(button) {
    let path = data(button, "copyPath")
    (connection_url(path), "Copied " + path, "Endpoint copied")
  } else if truth(snippet_button) {
    (
      snippet(data(snippet_button, "copySnippet")),
      "Snippet copied",
      "Snippet copied",
    )
  } else {
    return
  }
  run(
    when_ready(copy_text(value), fn() {
      update("connection-copy-status", description)
      toast(message)
    }),
  )
}
