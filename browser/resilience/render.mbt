///|
fn label(s : String) -> String {
  text(invoke("uiLabel", [arg(s)]))
}

///|
fn escaped(s : String) -> String {
  text(invoke("escapeHtml", [arg(s)]))
}

///|
fn billing(value : Value) -> String {
  text(invoke("billingLabel", [value]))
}

///|
fn field(row : Value, keys : FixedArray[String], fallback : String) -> String {
  text(invoke("firstString", [row, arg(keys), arg(fallback)]))
}

///|
fn provider_label(row : Value) -> Value {
  let id = field(row, ["providerId", "id"], "")
  let name = field(row, ["providerName", "name"], id)
  let result = obj()
  result.set_with_string("id", id)
  result.set_with_string("name", name)
  result
}

///|
fn render_providers(providers : Value) -> String {
  let select = by_id("resilience-provider")
  if absent(select) {
    return ""
  }
  let previous = selected_provider()
  let mut restore = false
  let options = StringBuilder()
  each(providers, fn(p) {
    let item = provider_label(p)
    let id = text(prop(item, "id"))
    if id == previous {
      restore = true
    }
    let name = escaped(text(prop(item, "name")))
    options.write_string("<option value=\"\{escaped(id)}\">\{name}</option>")
  })
  let html = options.to_string()
  select.set_with_string(
    "innerHTML",
    if html == "" {
      "<option value=\"\">No providers</option>"
    } else {
      html
    },
  )
  if restore {
    select.set_with_string("value", previous)
  }
  selected_provider()
}

///|
fn append(target : Value, cls : String, html : String) -> Unit {
  let div = call(global("document"), "createElement", [arg("div")])
  div.set_with_string("className", cls)
  div.set_with_string("innerHTML", html)
  ignore(call(target, "appendChild", [div]))
}

///|
fn render_stack(
  id : String,
  rows : Value,
  empty : String,
  action : String,
  inventory : Value,
) -> Unit {
  let target = by_id(id)
  if absent(target) {
    return
  }
  target.set_with_string("innerHTML", "")
  let n : Int32 = rows.get_with_string("length")
  if n == 0 {
    target.set_with_string(
      "innerHTML",
      "<div class=\"row-card\"><strong>\{escaped(label(empty))}</strong></div>",
    )
    return
  }
  let remove = action == "remove-failover"
  for i in 0..<n {
    let row : Value = rows.get_with_index(i)
    let entry = provider_label(row)
    let id = prop(entry, "id")
    let name = text(invoke("content", [prop(entry, "name")]))
    let key = escaped(text(id))
    let found = call(inventory, "get", [id])
    let provider = if absent(found) { row } else { found }
    let config = prop(provider, "settingsConfig")
    let source = prop(
      if truth(config) {
        config
      } else {
        provider
      },
      "billingSource",
    )
    let number = if remove { "\{i+1}. " } else { "" }
    let move_action = if remove && i != 0 {
      "<button type=\"button\" class=\"button-secondary\" data-resilience-action=\"first\" data-provider-id=\"\{key}\">\{escaped(label("Move to first"))}</button>"
    } else {
      ""
    }
    let cls = if remove { "danger-ghost" } else { "button-secondary" }
    let title = if remove { "Remove" } else { "Add" }
    let billing_title = escaped(label("Billing source"))
    let html =
      $|<div>
      $|  <strong>\{number}\{name}</strong>
      $|  <small>\{billing_title}: \{escaped(billing(source))}</small>
      $|</div>
      $|\{move_action}
      $|<button type="button" class="\{cls}" data-resilience-action="\{escaped(action)}" data-provider-id="\{key}">\{title}</button>
    append(target, "row-card", html)
  }
}

///|
fn render_results(rows : Value) -> Unit {
  let target = by_id("stream-check-results")
  if absent(target) {
    return
  }
  target.set_with_string("innerHTML", "")
  let n : Int32 = rows.get_with_string("length")
  if n == 0 {
    target.set_with_string(
      "innerHTML", "<div class=\"log-item\"><strong>No connection-test results</strong><small>Run Connection Test to check configured providers.</small></div>",
    )
    return
  }
  each(rows, fn(row) {
    let pair = truth(call(global("Array"), "isArray", [row]))
    let id = if pair {
      string(row.get_with_index(0))
    } else {
      field(row, ["providerId", "id"], "-")
    }
    let result = if pair { row.get_with_index(1) } else { row }
    let status = field(result, ["status", "message"], "unknown")
    let model = field(result, ["modelUsed", "model"], "")
    let elapsed = field(result, ["responseTimeMs"], "")
    let parts = [status]
    if model != "" {
      parts.push(model)
    }
    if elapsed != "" {
      parts.push(elapsed + " ms")
    }
    let detail = escaped(parts.join(" | "))
    append(
      target,
      "log-item",
      "<strong>\{escaped(id)}</strong><small>\{detail}</small>",
    )
  })
}

///|
fn backup_preview(next : Value) -> String {
  if !truth(next) {
    return ""
  }
  if truth(prop(next, "policy")) {
    return label("Routing policy active")
  }
  let source = fn(p : Value) {
    string(prop(p, "name")) + " (" + billing(prop(p, "billing")) + ")"
  }
  let first = prop(next, "first")
  let on = if truth(first) {
    source(first)
  } else {
    let message = text(
      call(global("localRouteErrors"), "get", [prop(next, "error")]),
    )
    label(if message == "" { "No eligible provider" } else { message })
  }
  let direct = if truth(prop(next, "queue")) {
    prop(next, "direct")
  } else {
    first
  }
  let off = if truth(direct) {
    source(direct)
  } else {
    label("No eligible provider")
  }
  label("With backup") +
  ": " +
  on +
  " · " +
  label("Without backup") +
  ": " +
  off
}
