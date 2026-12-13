///|
/// A workspace draft is shared by apps with the same binding target.
fn groups(data : Value) -> Value {
  let entries : Map[String, Value] = Map([])
  let result = array()
  each(data, fn(row) {
    let key = target(row)
    let group = match entries.get(key) {
      Some(value) => value
      None => {
        let value = array()
        entries[key] = value
        ignore(call(result, "push", [value]))
        value
      }
    }
    ignore(call(group, "push", [row]))
  })
  result
}

///|
fn account(row : Value, id : String) -> Value {
  find(prop(row, "providers"), p => {
    text(provider_id(p)) == id && !has(p, "builtIn")
  })
}

///|
fn choice(row : Value) -> String {
  let key = arg(target(row))
  let drafts = global("bindingDrafts")
  let saved = if has(binding(row), "bound") {
    field(binding(row), "currentProviderId")
  } else {
    ""
  }
  let draft = text(call(drafts, "get", [key]))
  if draft != "" && saved != draft {
    let p = account(row, draft)
    if !absent(p) && !no(p, "enabled") {
      return draft
    }
  }
  ignore(call(drafts, "delete", [key]))
  saved
}

///|
fn options(row : Value) -> String {
  let providers = filter(prop(row, "providers"), p => !yes(p, "builtIn"))
  let custom = invoke("sortedProviderRows", [providers])
  if size(custom) == 0 {
    return ""
  }
  let b = binding(row)
  let current = field(b, "currentProviderId")
  let id = if has(b, "bound") &&
    some(custom, p => text(provider_id(p)) == current) {
    current
  } else {
    ""
  }
  let out = StringBuilder()
  if id == "" {
    out.write_string(
      (
        $|<option value="" disabled selected>\{html("Choose provider")}</option>
      ),
    )
  }
  each(custom, fn(p) {
    let key = text(provider_id(p))
    let name = text(
      fallback(get(p, "name"), fallback(get(p, "providerName"), arg(key))),
    )
    let paused = no(p, "enabled")
    let suffix = if paused { " (" + label("Paused") + ")" } else { "" }
    out.write_string(
      (
        $|<option value="\{esc(key)}" data-i18n-scope="content"\{attr(id==key,"selected")}\{attr(paused,"disabled")}>\{esc(name+suffix)}</option>
      ),
    )
  })
  out.to_string()
}

///|
fn provider_cell(row : Value) -> String {
  let b = binding(row)
  if !has(b, "installed") || field(b, "bindingMode") == "manual" {
    return ""
  }
  let choices = options(row)
  if choices == "" {
    return ""
  }
  let key = esc(app_id(row))
  (
    $|<label for="dispatch-account">\{html("New default account")}</label>
    $|<select id="dispatch-account" data-binding-provider="\{key}">\{choices}</select><div class="binding-preview" aria-live="polite"></div>
    $|<span id="model-label">\{html("Default model")}</span>
    $|<button type="button" id="dispatch-model" aria-describedby="model-label" class="button-secondary" disabled></button>
    $|<button type="button" class="button-secondary" data-binding-action="cancel" data-app="\{key}" hidden>\{html("Cancel")}</button>
  )
}

///|
fn actions(row : Value) -> String {
  let b = binding(row)
  let key = esc(app_id(row))
  if !has(b, "installed") && !no(app(row), "detectionSupported") {
    return ""
  }
  if field(b, "bindingMode") == "manual" {
    return (
      $|<button type="button" class="button-secondary" data-binding-action="manual" data-app="\{key}">Manual Steps</button>
    )
  }
  if !has(b, "installed") {
    return ""
  }
  let providers = prop(row, "providers")
  let needs = !some(providers, p => !yes(p, "builtIn"))
  let add =
    $|<button type="button" data-binding-action="add-provider" data-app="\{key}">Add Provider First</button>
  let review =
    $|<button type="button" class="button-secondary" data-binding-action="test-provider" data-app="\{key}">Review Provider</button>
  if !has(b, "managedBindingFound") && needs {
    return add
  }
  let saved = yes(b, "bound") || field(b, "bindingState") == "stale"
  if !saved && !some(providers, p => !yes(p, "builtIn") && !no(p, "enabled")) {
    return review
  }
  let action = if !saved {
    "Connect App"
  } else if has(b, "bound") || has(b, "selectionRequired") {
    "Apply Provider"
  } else {
    "Repair Connection"
  }
  let primary = if needs {
    add
  } else {
    (
      $|<button type="button" data-binding-action="bind" data-label="\{action}" data-app="\{key}"\{attr(saved,"disabled")}>\{html(action)}</button>
    )
  }
  let secondary = if saved && !has(b, "selectionRequired") && !needs {
    review
  } else {
    ""
  }
  let disconnect = if saved {
    let name = if target(row) == "moon-workspace" {
      "Disconnect workspace"
    } else {
      "Disconnect"
    }
    (
      $|<button type="button" class="danger-ghost" data-binding-action="unbind" data-app="\{key}">\{html(name)}</button>
    )
  } else {
    ""
  }
  (
    $|<div class="inline-actions">\{primary}\{secondary}
    $|<details class="local-menu"><summary>\{html("More")}</summary>
    $|<button type="button" class="button-secondary" data-binding-action="stage" data-app="\{key}">Stage change</button>
    $|<button type="button" class="button-secondary" data-binding-action="verify" data-app="\{key}">Verify</button>
    $|\{disconnect}</details></div>
  )
}

///|
fn recovery(facts : Value, key : String) -> String {
  let selected = get(facts, "selected")
  if absent(selected) {
    return ""
  }
  if !has(get(facts, "state"), "enabled") {
    return (
      $|<button class="button-secondary recover" data-binding-action="resume" data-app="\{key}">\{html("Resume provider")}</button>
    )
  }
  if field(get(facts, "next"), "error") == "moongate_provider_quota_exhausted" {
    (
      $|<button class="button-secondary recover" data-account="\{esc(field(selected,"id"))}" data-scope="\{esc(field(facts,"scope"))}">\{html("View limits")}</button>
    )
  } else {
    ""
  }
}
