///|
fn app_label(app : String) -> String {
  if app == "openclaw" {
    label("Moon apps")
  } else {
    first(framework(app), ["label"], app)
  }
}

///|
fn template_rows(data : Value, source : String) -> Value {
  let input = if list(data) { data } else { get(data, "templates") }
  let rows = array()
  if !list(input) {
    return rows
  }
  for i in 0..<size(input) {
    let item = at(input, i)
    if absent(item) || !item.is_object() {
      continue
    }
    let provider = fallback(
      get(item, "form"),
      fallback(
        get(item, "provider"),
        if source == "JSON" {
          item
        } else {
          nil()
        },
      ),
    )
    if absent(provider) || !provider.is_object() {
      continue
    }
    let app = first(
      provider,
      ["appType"],
      first(item, ["providerAppType", "appType"], ""),
    )
    let id = id_of(provider)
    let name = first(provider, ["name", "providerName"], "")
    if app == "" || id == "" || name == "" {
      continue
    }
    let target = first(item, ["targetAppType", "appType"], app)
    let title = first(item, ["targetAppLabel"], app_label(target))
    let rank = get(item, "targetPriority")
    let raw_id = first(item, ["templateId", "id"], "\{app}:\{id}:\{i}")
    let p = copy(provider)
    p.set_with_string("appType", app)
    p.set_with_string("id", id)
    p.set_with_string("name", name)
    let models = get(item, "models")
    let entry = record([
      ("key", arg("\{source}:\{raw_id}:\{i}")),
      (
        "label",
        arg(first(provider, ["templateLabel"], first(item, ["label"], name))),
      ),
      ("provider", p),
      ("targetAppType", arg(target)),
      ("targetAppLabel", arg(title)),
      (
        "targetPriority",
        if finite(rank) {
          rank
        } else {
          arg(priority(framework(target)))
        },
      ),
      ("source", arg(source)),
      (
        "models",
        if list(models) {
          filter(models, id => id.is_string())
        } else {
          array()
        },
      ),
    ])
    push(rows, entry)
  }
  rows
}

///|
fn sorted_templates(data : Value) -> Value {
  sort(data, fn(a, b) {
    let left : Double = a.get_with_string("targetPriority")
    let right : Double = b.get_with_string("targetPriority")
    if left != right {
      return left.compare(right)
    }
    for key in ["targetAppLabel", "label", "source"] {
      let d = compare(field(a, key), field(b, key))
      if d != 0 {
        return d
      }
    }
    0
  })
}

///|
fn visible_templates(available : Value, scope : String) -> Value {
  let groups : Map[String, Value] = Map([])
  let rows = array()
  each(available, fn(item) {
    let p = get(item, "provider")
    if field(p, "appType") != scope {
      return
    }
    let source = field(item, "source")
    let router = source == "Built-in" &&
      field(p, "providerType") == "openrouter"
    let group = if router { "openrouter" } else { key(source, field(p, "id")) }
    let entry = match groups.get(group) {
      Some(value) => value
      None => {
        let value = copy(item)
        value.set_with_string("models", array())
        let provider = copy(p)
        if router {
          provider.set_with_string("id", "openrouter")
          provider.set_with_string("name", "OpenRouter")
          provider.set_with_string(
            "modelMapping",
            record([("defaultModel", arg("openrouter/free"))]),
          )
        }
        value.set_with_string("provider", provider)
        groups[group] = value
        push(rows, value)
        value
      }
    }
    let ids = get(entry, "models")
    let add_model = fn(id : Value) {
      if truth(id) && !truth(call(ids, "includes", [id])) {
        push(ids, id)
      }
    }
    add_model(get(get(p, "modelMapping"), "defaultModel"))
    let models = get(item, "models")
    if list(models) {
      each(models, add_model)
    }
  })
  rows
}

///|
fn render_templates() -> Unit {
  let select = by_id("template")
  if absent(select) {
    return
  }
  let previous = input("template")
  let available = call(global("builtinProviderTemplates"), "concat", [
    global("importedProviderTemplates"),
  ])
  let rows = visible_templates(sorted_templates(available), input("app"))
  set("visibleProviderTemplates", rows)
  let body = StringBuilder()
  body.write_string(
    (
      $|<option value="">\{html("Choose a provider")}</option><option value="custom">\{html("Custom provider")}</option>
    ),
  )
  each(rows, fn(row) {
    body.write_string(
      (
        $|<option value="\{esc(field(row,"key"))}" data-i18n-scope="content">\{esc(field(get(row,"provider"),"name"))}</option>
      ),
    )
  })
  select.set_with_string("innerHTML", body.to_string())
  if previous == "custom" || some(rows, row => field(row, "key") == previous) {
    put("template", previous)
  }
  update("template-status", "")
  by_id("template-status").set_with_string("hidden", true)
}

///|
fn load_templates() -> Value {
  let generation = advance("providerTemplateLoadGeneration")
  let path = url("providerPresets", record([("sortMode", arg("nameAsc"))]))
  chain(invoke("getJson", [path]), fn(data) {
    if generation == revision("providerTemplateLoadGeneration") {
      set("builtinProviderTemplates", template_rows(data, "Built-in"))
      render_templates()
    }
    nil()
  })
}

///|
fn selected_template() -> Value {
  let id = input("template")
  fallback(
    find(global("visibleProviderTemplates"), r => field(r, "key") == id),
    nil(),
  )
}

///|
fn apply_template() -> Unit {
  let template = selected_template()
  if absent(template) {
    update("template-status", "Choose a template first.")
    return
  }
  let p = get(template, "provider")
  let selected = input("template")
  let app = app_type(p)
  let id = id_of(p)
  let existing = saved(app, id)
  clear(arg(app), nil())
  put("template", selected)
  fill(p, app, id, existing, true)
  suggestions(get(template, "models"))
  status("")
  update("template-status", "")
}

///|
const CacheKey = "moongate.providerTemplates.v1"

///|
fn load_file(file : Value) -> Value {
  chain(call(file, "text", []), fn(source) {
    let data = call(global("JSON"), "parse", [source])
    let rows = template_rows(data, "JSON")
    let n = size(rows)
    if n == 0 {
      return reject("JSON contains no valid provider templates")
    }
    set("importedProviderTemplates", rows)
    let stored = @js.Error_::wrap(fn() {
      ignore(call(global("localStorage"), "setItem", [arg(CacheKey), source]))
      arg(true)
    }) catch {
      _ => arg(false)
    }
    let first = at(rows, 0)
    let app = app_type(get(first, "provider"))
    if !absent(framework(app)) {
      put("app", app)
    }
    let fallback = fn(_ : Value) { nil() }
    chain(call(attempt(load_templates), "catch", [arg(fallback)]), fn(_) {
      render_templates()
      put("template", field(first, "key"))
      let plural = if n == 1 { "" } else { "s" }
      let saved = if truth(stored) {
        " and saved locally"
      } else {
        " for this session"
      }
      update("template-status", "\{n} JSON template\{plural} loaded\{saved}.")
      nil()
    })
  })
}

///|
fn load_cache() -> Unit {
  let _ : Value = @js.Error_::wrap(fn() {
    let source = call(global("localStorage"), "getItem", [arg(CacheKey)])
    if truth(source) {
      set(
        "importedProviderTemplates",
        template_rows(call(global("JSON"), "parse", [source]), "JSON"),
      )
    }
    nil()
  }) catch {
    _ => {
      set("importedProviderTemplates", array())
      @js.Error_::wrap(fn() {
        call(global("localStorage"), "removeItem", [arg(CacheKey)])
      }) catch {
        _ => nil()
      }
    }
  }
}
