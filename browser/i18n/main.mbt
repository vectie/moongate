///|
fn install_selector(document : Value, body : Value, chinese : Bool) -> Unit {
  if !absent(call(document, "getElementById", [arg("moonsuite-language")])) {
    return
  }
  let label = call(document, "createElement", [arg("label")])
  label.set_with_string("id", "moonsuite-language")
  let title = if chinese { "界面语言" } else { "Interface language" }
  set_attr(label, "aria-label", title)
  let caption = call(document, "createElement", [arg("span")])
  caption.set_with_string("textContent", title)
  ignore(call(label, "append", [caption]))
  prop(label, "style").set_with_string(
    "cssText", "position:fixed;right:14px;bottom:14px;z-index:2147483647;padding:6px;border:1px solid rgba(148,163,184,.45);border-radius:10px;background:rgba(255,255,255,.94);box-shadow:0 8px 28px rgba(15,23,42,.16)",
  )
  let select = call(document, "createElement", [arg("select")])
  set_attr(select, "aria-label", title)
  prop(select, "style").set_with_string(
    "cssText", "border:0;background:transparent;color:#0f172a;font:600 13px system-ui;cursor:pointer",
  )
  let system = "System / 跟随系统"
  for
    choice in [
      ("system", system),
      ("en-US", "English"),
      ("zh-Hans", "简体中文"),
    ] {
    let option = call(document, "createElement", [arg("option")])
    option.set_with_string("value", choice.0)
    option.set_with_string("textContent", choice.1)
    ignore(call(select, "append", [option]))
  }
  select.set_with_string("value", preference())
  listen(select, "change", fn() { store(text(prop(select, "value"))) })
  ignore(call(label, "append", [select]))
  let settings = call(document, "getElementById", [arg("interface-settings")])
  let root = if absent(settings) { body } else { settings }
  ignore(call(root, "append", [label]))
}

///|
fn boot(messages : Messages) -> Unit {
  let document = global("document")
  let body = prop(document, "body")
  let html = prop(document, "documentElement")
  let lang = locale()
  global("window").set_with_string("name", WINDOW_PREFIX + preference())
  html.set_with_string("lang", lang)
  html.set_with_string("dir", "ltr")
  messages.translate_root(body)
  install_selector(document, body, lang == "zh-Hans")
  messages.observe(body)
}

///|
fn main {
  let data = Value::from_json_string("__MOONGATE_CATALOG_V1__") catch {
    _ => return
  }
  let translations = messages(data)
  let api = obj()
  api.set_with_string("label", fn(value : String) {
    if locale() == "zh-Hans" {
      translations.translate(value, templates=true)
    } else {
      value
    }
  })
  api.set_with_string("locale", locale)
  api.set_with_string("preference", preference)
  api.set_with_string("message", fn(key : String, params : Value) {
    translations.message(locale(), key, params)
  })
  api.set_with_string("translate", fn(root : Value) {
    translations.translate_root(root)
  })
  global("window").set_with_string(
    "MoonSuiteI18n",
    call(global("Object"), "freeze", [api]),
  )
  let document = global("document")
  if text(prop(document, "readyState")) == "loading" {
    listen(document, "DOMContentLoaded", fn() { boot(translations) })
  } else {
    boot(translations)
  }
}
