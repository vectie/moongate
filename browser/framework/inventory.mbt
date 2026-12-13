///|
fn select_row(app : String, id : String) -> Unit {
  let selected = if app != "" && id != "" { key(app, id) } else { "" }
  set("selectedProviderKey", arg(selected))
  each(
    call(global("document"), "querySelectorAll", [arg("tr[data-provider-row]")]),
    fn(el) {
      let active = field(get(el, "dataset"), "providerRow") == selected
      @dom.toggle(el, "selected", active)
      ignore(
        call(el, "setAttribute", [arg("aria-selected"), arg(active.to_string())]),
      )
    },
  )
}

///|
fn priority(app : Value) -> Int32 {
  let n = get(app, "priority")
  if absent(n) {
    100
  } else {
    global("Number").apply([n])
  }
}

///|
fn order(app : String) -> Int32 {
  let mut result : Int32? = None
  each(apps(), fn(row) {
    if first(row, ["providerAppType", "id"], "") == app {
      let n = priority(row)
      result = Some(
        match result {
          None => n
          Some(previous) => previous.min(n)
        },
      )
    }
  })
  result.unwrap_or(1000)
}

///|
fn request_apps() -> Value {
  sort(filter(apps(), app => !has(app, "providerAppType")), fn(a, b) {
    let d = order(field(a, "id")) - order(field(b, "id"))
    if d == 0 {
      compare(field(a, "label"), field(b, "label"))
    } else {
      d
    }
  })
}

///|
fn sorted(data : Value) -> Value {
  let index = fn(row : Value) -> Double {
    let value = get(row, "sortIndex")
    if finite(value) {
      value.cast()
    } else {
      9007199254740991.0
    }
  }
  let name = fn(row : Value) {
    first(row, ["providerName", "name", "providerId", "id"], "")
  }
  let settings = record([("sensitivity", arg("base"))])
  sort(data, fn(a, b) {
    let diff = order(app_type(a)) - order(app_type(b))
    if diff != 0 {
      return diff
    }
    let user = field(a, "origin") == "user"
    if user != (field(b, "origin") == "user") {
      return if user { -1 } else { 1 }
    }
    let position = index(a).compare(index(b))
    if position != 0 {
      return position
    }
    let by_name : Int32 = call(arg(name(a)), "localeCompare", [
      arg(name(b)),
      global("undefined"),
      settings,
    ]).cast()
    if by_name != 0 {
      return by_name
    }
    compare(
      first(a, ["providerId", "id"], ""),
      first(b, ["providerId", "id"], ""),
    )
  })
}

///|
fn lower(s : String) -> String {
  text(call(arg(s), "toLowerCase", []))
}

///|
fn filter_accounts() -> Unit {
  let search = by_id("query")
  let target = by_id("rows")
  if absent(search) || !has(target, "querySelectorAll") {
    return
  }
  let rows = call(target, "querySelectorAll", [arg("[data-provider-row]")])
  let single = size(rows) < 2
  by_id("search").set_with_string("hidden", single)
  let query = if single { "" } else { lower(trimmed("query")) }
  let mut found = false
  each(rows, fn(row) {
    let visible = field(get(row, "dataset"), "search").contains(query)
    row.set_with_string("hidden", !visible)
    if visible {
      found = true
    }
  })
  by_id("no-match").set_with_string("hidden", query == "" || found)
}

///|
fn render_account(p : Value) -> Value {
  let id = first(p, ["providerId", "id", "providerName", "name"], "-")
  let name = first(p, ["providerName", "name"], id)
  let app = app_type(p)
  let route = key(app, id)
  let result = proof(p, app, id)
  let linked = []
  each(global("providerBindings"), fn(b) {
    if field(b, "scope") == app && field(b, "id") == id {
      linked.push(field(b, "label"))
    }
  })
  let billing = fallback(
    get(p, "billingSource"),
    get(get(p, "settingsConfig"), "billingSource"),
  )
  let charge = match text(billing) {
    "plan" => "Subscription or plan"
    "metered" => "Pay per use"
    _ => "Unknown"
  }
  let passed = yes(result, "success") && yes(result, "networkRequestPerformed")
  let (state, tone) = if no(p, "enabled") {
    ("Paused", "warn")
  } else if absent(result) {
    ("Not tested", "")
  } else if passed {
    ("Test passed", "")
  } else {
    ("Test failed", "bad")
  }
  let model = first(
    p,
    ["model", "modelId", "activeModel", "routeModel"],
    first(get(p, "modelMapping"), ["defaultModel"], "-"),
  )
  let error = first(p, ["lastError", "error", "message"], "")
  let credential = match credential_state(p) {
    "stored" => ""
    "oauth" => "<span class=\"state good\">OAuth</span>"
    _ => "<span class=\"state warn\">API key needed</span>"
  }
  let tr = call(global("document"), "createElement", [arg("tr")])
  let dataset = prop(tr, "dataset")
  dataset.set_with_string("providerRow", route)
  dataset.set_with_string(
    "search",
    lower([name, id, model, app_label(app), linked.join(" ")].join(" ")),
  )
  dataset.set_with_string("providerApp", app)
  dataset.set_with_string("providerId", id)
  tr.set_with_string("tabIndex", 0)
  let selected = route == text(global("selectedProviderKey"))
  ignore(
    call(tr, "setAttribute", [arg("aria-selected"), arg(selected.to_string())]),
  )
  @dom.toggle(tr, "selected", selected)
  let prefix = if linked.is_empty() {
    content(arg(app_label(app))) + " · "
  } else {
    ""
  }
  let failure = if error == "" {
    ""
  } else {
    "<small>" + esc(error) + "</small>"
  }
  let links = if linked.is_empty() {
    html(
      if has(p, "inFailoverQueue") {
        "In backup queue"
      } else {
        "No verified default"
      },
    )
  } else {
    content(arg(linked.join(" + ")))
  }
  let primary = if linked.is_empty() {
    ""
  } else {
    html("Default provider") + " · "
  }
  let attrs = "data-provider-edit=\"" +
    esc(id) +
    "\" data-provider-app=\"" +
    esc(app) +
    "\""
  let edit = text(invoke("actionIcon", [arg("edit"), arg("Edit"), arg(attrs)]))
  let requests = text(
    invoke("actionIcon", [
      arg("requests"),
      arg("Related requests"),
      arg("data-provider-requests"),
    ]),
  )
  tr.set_with_string(
    "innerHTML",
    (
      $|<td><strong>\{content(arg(name))}</strong><small>\{prefix}\{content(arg(model))}</small>\{failure}</td>
      $|<td>\{html(charge)}</td><td>\{links}
      $|<small class="\{tone}">\{primary}\{html(state)}</small>\{credential}</td>
      $|<td><div class="inline-actions provider-actions">\{edit}\{requests}</div></td>
    ),
  )
  tr
}

///|
fn render_rows(data : Value, error : Value) -> Unit {
  let keys : FixedArray[String] = ["providers", "items", "data", "health"]
  let rows = sorted(
    filter(invoke("arrayFrom", [data, arg(keys)]), p => !yes(p, "builtIn")),
  )
  let panel = by_id("rows")
  if absent(panel) {
    return
  }
  panel.set_with_string("innerHTML", "")
  if size(rows) == 0 {
    let empty = if truth(error) {
      (
        $|<tr><td colspan="4"><strong>Providers unavailable</strong><small>\{esc(text(error))}</small></td></tr>
      )
    } else {
      (
        $|<tr><td colspan="4">No providers configured.</td></tr>
      )
    }
    panel.set_with_string("innerHTML", empty)
  } else {
    each(rows, fn(p) { ignore(call(panel, "appendChild", [render_account(p)])) })
  }
  filter_accounts()
}

///|
fn init_provider() -> Unit {
  let select = by_id("app")
  if absent(select) {
    return
  }
  let out = StringBuilder()
  each(request_apps(), fn(app) {
    let id = field(app, "id")
    out.write_string(
      (
        $|<option value="\{esc(id)}">\{esc(app_label(id))}</option>
      ),
    )
  })
  select.set_with_string("innerHTML", out.to_string())
}

///|
fn init_usage() -> Unit {
  let select = node("usage-app")
  if !absent(select) {
    select.set_with_string(
      "innerHTML",
      invoke("scopeOptions", [record([("all", arg(true))])]),
    )
  }
}

///|
fn init_resilience() -> Unit {
  let select = node("resilience-app")
  if absent(select) {
    return
  }
  select.set_with_string("innerHTML", invoke("scopeOptions", []))
  select.set_with_string(
    "value",
    field(at(invoke("providerScopes", []), 0), "id"),
  )
}
