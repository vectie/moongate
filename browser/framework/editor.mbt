///|
fn reset_delete() -> Unit {
  set("pendingProviderDeleteKey", arg(""))
  let button = by_id("delete")
  if !absent(button) {
    button.set_with_string("textContent", label("Delete Provider"))
    ignore(call(prop(button, "classList"), "remove", [arg("delete-confirm")]))
  }
}

///|
fn http(result : Value) -> String {
  let code = get(result, "httpStatus")
  if finite(code) {
    "HTTP " + string(code)
  } else {
    "no HTTP response"
  }
}

///|
fn test_result(result : Value) -> Unit {
  let el = by_id("test-result")
  if absent(el) {
    return
  }
  let classes = get(el, "classList")
  ignore(call(classes, "remove", [arg("good"), arg("bad"), arg("warn")]))
  if !truth(result) {
    ignore(call(classes, "add", [arg("warn")]))
    el.set_with_string("textContent", "Not tested")
    return
  }
  let ok = yes(result, "networkRequestPerformed") && yes(result, "success")
  let time = get(result, "responseTimeMs")
  let latency = if finite(time) {
    string(call(global("Math"), "round", [time])) + " ms"
  } else {
    "latency unavailable"
  }
  let model = first(result, ["modelUsed"], "unknown model")
  let stamp = if has(result, "uiTestedAt") {
    let api = get(global("window"), "MoonSuiteI18n")
    let language = if has(api, "locale") {
      call(api, "locale", [])
    } else {
      global("undefined")
    }
    let date : Value = global("Date").new([get(result, "uiTestedAt")])
    " · " + text(call(date, "toLocaleTimeString", [language]))
  } else {
    ""
  }
  ignore(call(classes, "add", [arg(if ok { "good" } else { "bad" })]))
  let title = label(if ok { "Live test passed" } else { "Live test failed" })
  el.set_with_string(
    "textContent",
    [title, http(result), model, latency].join(" · ") + stamp,
  )
}

///|
fn show_credential(p : Value) -> Unit {
  let input = by_id("api-key")
  let status = by_id("credential-status")
  if absent(input) || absent(status) {
    return
  }
  let (placeholder, message) = match field(p, "credentialState") {
    "stored" => ("********", "")
    "oauth" => ("OAuth provider — no API key needed", label("OAuth managed"))
    _ => ("Paste API key", "")
  }
  input.set_with_string("placeholder", placeholder)
  status.set_with_string("textContent", message)
  status.set_with_string("hidden", message == "")
}

///|
fn sync_protocol() -> Unit {
  let app = input("app")
  let claude = app == "claude" ||
    app == "claude-desktop" ||
    input("api-format") == "anthropic"
  for id in ["sonnet-model", "haiku-model", "opus-model", "fast-mode"] {
    let el = by_id(id)
    if absent(el) {
      continue
    }
    let wrapper = call(el, "closest", [arg("label")])
    if !absent(wrapper) {
      wrapper.set_with_string(
        "hidden",
        if id == "fast-mode" {
          app != "codex"
        } else {
          !claude
        },
      )
    }
  }
}

///|
fn scope(app : Value) -> String {
  let candidate = first(
    framework(text(app)),
    ["providerAppType"],
    text(fallback(app, arg("openclaw"))),
  )
  let options = get(by_id("app"), "options")
  if size(options) == 0 {
    return candidate
  }
  let items = call(global("Array"), "from", [options])
  for id in [candidate, "openclaw"] {
    if some(items, item => field(item, "value") == id) {
      return id
    }
  }
  field(at(items, 0), "value")
}

///|
fn switch_scope(app : Value) -> Unit {
  let resolved = scope(app)
  if !absent(by_id("app")) {
    put("app", resolved)
    disable("app", false)
  }
  put("original-id", "")
  put("original-app", "")
  by_id("id").set_with_string("readOnly", false)
  reset_delete()
  test_result(nil())
  select_row("", "")
  disable("delete", true)
  disable("connect-app", true)
  status("")
  sync_protocol()
}

///|
fn focus(id : String) -> Unit {
  let el = by_id(id)
  if has(el, "focus") {
    ignore(call(el, "focus", []))
  }
}

///|
fn start(app : Value) -> Unit {
  clear(app, nil())
  by_id("editor").set_with_string("hidden", false)
  focus("template")
}

///|
fn close() -> Unit {
  by_id("editor").set_with_string("hidden", true)
  clear(arg(input("app")), nil())
  focus("clear")
}

///|
fn advanced(opened : Bool) -> Unit {
  let el = @dom.query(global("document"), ".provider-advanced")
  if !absent(el) {
    el.set_with_string("open", opened)
  }
}

///|
fn clear(app : Value, options : Value) -> Unit {
  ignore(advance("providerFormRevision"))
  reset_catalog("")
  update("original-id", "")
  limits(obj())
  for
    id in [
      "id", "name", "type", "base-url", "api-format", "api-key", "default-model",
      "sonnet-model", "haiku-model", "opus-model", "notes",
    ] {
    put(id, "")
  }
  put("template", field(options, "preserveTemplate"))
  for
    id in ["enabled", "full-url", "fast-mode", "clear-api-key", "clear-models"] {
    by_id(id).set_with_string("checked", id == "enabled")
  }
  show_credential(nil())
  switch_scope(fallback(app, arg(input("app"))))
  advanced(yes(options, "expandAdvanced"))
}

///|
fn fill(
  p : Value,
  app : String,
  id : String,
  existing : Value,
  template : Bool,
) -> Unit {
  let stored = truth(existing)
  put("original-app", if stored { app } else { "" })
  put("original-id", if stored { id } else { "" })
  put("app", app)
  disable("app", stored)
  put("id", id)
  by_id("id").set_with_string(
    "readOnly",
    stored && field(row(app), "mode") != "additive",
  )
  limits(fallback(existing, p))
  put("name", first(p, ["name", "providerName"], id))
  put("type", category(p))
  put("base-url", if template { field(p, "baseUrl") } else { base_url(p) })
  put(
    "api-format",
    if template {
      field(p, "apiFormat")
    } else {
      api_format(p)
    },
  )
  put("api-key", "")
  put("notes", field(p, "notes"))
  by_id("enabled").set_with_string("checked", !no(p, "enabled"))
  by_id("full-url").set_with_string("checked", yes(p, "isFullUrl"))
  by_id("fast-mode").set_with_string(
    "checked",
    if template {
      yes(p, "codexFastMode")
    } else {
      fast_mode(p)
    },
  )
  by_id("clear-api-key").set_with_string("checked", false)
  by_id("clear-models").set_with_string("checked", false)
  for (key, id) in models {
    put(id, field(get(p, "modelMapping"), key))
  }
  if stored {
    show_credential(existing)
    disable("delete", yes(existing, "builtIn"))
  }
  sync_protocol()
}

///|
fn edit(app : String, id : String) -> Unit {
  set("savedEditorRevision", arg(advance("providerFormRevision")))
  reset_catalog("")
  let p = saved(app, id)
  if absent(p) {
    clear(arg(app), nil())
    status("Provider not found in current view")
    return
  }
  by_id("editor").set_with_string("hidden", false)
  advanced(false)
  select_row(app, id)
  fill(p, app, id, p, false)
  reset_delete()
  let builtin = yes(p, "builtIn")
  by_id("delete").set_with_string(
    "title",
    if builtin {
      "Built-in providers cannot be deleted"
    } else {
      "Delete this configured provider"
    },
  )
  test_result(proof(p, app, id))
  disable("connect-app", no(p, "enabled"))
  let ids = array()
  each(global("builtinProviderTemplates"), fn(row) {
    let provider = get(row, "provider")
    if same(get(provider, "providerType"), get(p, "providerType")) &&
      same(get(provider, "baseUrl"), get(p, "baseUrl")) {
      push(ids, get(get(provider, "modelMapping"), "defaultModel"))
    }
  })
  suggestions(ids)
  status("Editing " + id + (if builtin { " (built-in provider)" } else { "" }))
  render_templates()
}

///|
fn form_changed(event : Value) -> Unit {
  let changed = field(get(event, "target"), "id")
  if [
      "provider-template", "provider-template-file", "provider-app", "provider-models-select",
    ].contains(changed) {
    return
  }
  ignore(advance("providerFormRevision"))
  reset_delete()
  if [
      "provider-base-url", "provider-api-format", "provider-type", "provider-api-key",
      "provider-clear-api-key",
    ].contains(changed) {
    reset_catalog("")
    let ids = array()
    each(global("visibleProviderTemplates"), fn(item) {
      if field(get(item, "provider"), "baseUrl") == input("base-url") {
        each(get(item, "models"), id => push(ids, id))
      }
    })
    suggestions(ids)
  }
  let app = input("original-app")
  let id = input("original-id")
  let p = saved(app, id)
  let draft = if truth(p) { payload() } else { nil() }
  let unchanged = truth(draft) &&
    !credential_change(draft) &&
    identity(p, app, id) == identity(draft, app_type(draft), id_of(draft))
  test_result(if unchanged { proof(p, app, id) } else { nil() })
  disable("connect-app", true)
  status(
    if unchanged {
      "Unsaved changes"
    } else {
      "Unsaved changes · test again after editing"
    },
  )
}
