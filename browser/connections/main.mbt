///|
fn label_html(value : Value) -> String {
  text(
    call(@js.globalThis, "escapeHtml", [
      call(@js.globalThis, "uiLabel", [value]),
    ]),
  )
}

///|
fn sections(rows : Value, render : Value, expanded : Value) -> String {
  let headings = [
    ("attention", "Needs attention"),
    ("wired", "Connected apps"),
    ("paused", "Paused"),
    ("setup", "Not connected"),
    ("manual", "Manual setup"),
    ("other", "Other supported apps"),
  ]
  let buckets = Array::makei(headings.length(), _ => ([] : Array[Value]))
  let groups = call(@js.globalThis, "bindingGroups", [rows])
  each(groups, fn(group) {
    let n : Int32 = group.get_with_string("length")
    if n == 0 {
      return
    }
    let mut row = global("undefined")
    let mut priority = headings.length() - 1
    let names = []
    let states = FixedArray::makei(n, fn(i) {
      let item : Value = group.get_with_index(i)
      if absent(row) &&
        truth(prop(prop(item, "binding"), "installed")) &&
        !truth(prop(item, "warning")) {
        row = item
      }
      names.push(text(prop(prop(item, "app"), "label")))
      let result = health(item, global("undefined"), global("undefined"))
      let section = text(prop(result, "section"))
      for index, heading in headings {
        if heading.0 == section {
          priority = priority.min(index)
        }
      }
      result
    })
    let entry = obj()
    entry.set_with_string("row", fallback(row, group.get_with_index(0)))
    entry.set_with_string("group", group)
    entry.set_with_string("states", states)
    entry.set_with_string("names", names.join(" + "))
    entry.set_with_string("absent", headings[priority].0 == "other")
    buckets[priority].push(entry)
  })
  let html = StringBuilder()
  for i, heading in headings {
    let bucket = buckets[i]
    if bucket.is_empty() {
      continue
    }
    let key = heading.0
    let title = label_html(arg(heading.1))
    let collapsible = key == "other" || key == "manual"
    if collapsible {
      let open = if truth(call(expanded, "has", [arg(key)])) {
        "open"
      } else {
        ""
      }
      html.write_string(
        "<details class=\"other-apps\" data-group=\"\{key}\" \{open}><summary>\{title}</summary>",
      )
    } else {
      html.write_string("<h2 class=\"health-heading\">\{title}</h2>")
    }
    let body = call(
      arg(FixedArray::makei(bucket.length(), j => bucket[j])),
      "map",
      [render],
    )
    html.write_string(text(call(body, "join", [arg("")])))
    if collapsible {
      html.write_string("</details>")
    }
  }
  html.to_string()
}

///|
fn expanded_groups(target : Value) -> Value {
  let args : FixedArray[Value] = []
  let result : Value = global("Set").new(args)
  each(call(target, "querySelectorAll", [arg(".other-apps[open]")]), fn(el) {
    ignore(call(result, "add", [prop(prop(el, "dataset"), "group")]))
  })
  result
}

///|
fn billing_source(provider : Value) -> Value {
  fallback(
    prop(provider, "billingSource"),
    get(prop(provider, "settingsConfig"), "billingSource"),
  )
}

///|
fn caption(provider : Value) -> String {
  let model = fallback(
    get(prop(provider, "modelMapping"), "defaultModel"),
    prop(provider, "model"),
  )
  let billing = fallback(prop(provider, "billing"), billing_source(provider))
  let content = fn(value : Value) {
    text(call(@js.globalThis, "content", [value]))
  }
  let mut label = content(
    fallback(prop(provider, "name"), prop(provider, "id")),
  )
  if truth(model) {
    label += " · " + content(model)
  }
  if truth(billing) && text(billing) != "unknown" {
    let name = call(@js.globalThis, "billingLabel", [billing])
    label += " · " + text(call(@js.globalThis, "escapeHtml", [name]))
  }
  label
}

///|
fn notice(info : Value) -> String {
  if !yes(info, "different") || !yes(prop(info, "state"), "enabled") {
    return ""
  }
  let plan = text(billing_source(prop(info, "selected"))) == "plan"
  let label = if plan && text(prop(prop(info, "first"), "billing")) == "metered" {
    "A pay-per-use account goes before your plan."
  } else {
    "Queue priority overrides the default."
  }
  "<p class=\"priority-notice\">" + label_html(arg(label)) + "</p>"
}

///|
fn main {
  let root = @js.globalThis
  root.set_with_string("connectionState", state)
  root.set_with_string("configuredConnectionProvider", configured)
  root.set_with_string("connectionFacts", facts)
  root.set_with_string("appHealth", health)
  root.set_with_string("connectionSections", sections)
  root.set_with_string("expandedGroups", expanded_groups)
  root.set_with_string("providerCaption", caption)
  root.set_with_string("priorityNotice", notice)
}
