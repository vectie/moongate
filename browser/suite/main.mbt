///|
using @js {type Value}

///|
using @dom {arg, prop, call, absent, text, global, each, obj, by_id, own}

///|
priv struct Application {
  id : String
  label : String
  priority : Double
  published : Bool
  setup : String?
}

///|
fn usage(id : String) -> String {
  match id {
    "moondesk" => "Controls health, providers, models, and usage"
    "moonclaw" => "Sends AI requests through MoonGate"
    "moonbook" => "Reads usage summaries for reports"
    "moontown" => "Checks MoonGate health for scheduled work"
    _ => "Uses MoonGate services"
  }
}

///|
fn escaped(s : String) -> String {
  s
  .replace_all(old="&", new="&amp;")
  .replace_all(old="<", new="&lt;")
  .replace_all(old=">", new="&gt;")
  .replace_all(old="\"", new="&quot;")
  .replace_all(old="'", new="&#39;")
}

///|
fn identifier(entry : Value) -> String {
  if !absent(entry) {
    for key in ["id", "app", "name"] {
      let value = prop(entry, key)
      if !text(value).trim().is_empty() {
        return text(value)
      }
      if value.is_number() || value.is_bool() {
        return global("String").apply([value])
      }
    }
  }
  "-"
}

///|
fn applications(
  entries : Value,
  integrations : Value,
  frameworks : Value,
) -> Array[Application] {
  let catalog : Map[String, Value] = Map([])
  each(frameworks, fn(app) {
    let id = text(prop(app, "id"))
    if !catalog.contains(id) {
      catalog[id] = app
    }
  })
  let result : Array[Application] = []
  each(entries, fn(entry) {
    let id = identifier(entry)
    let rank = if absent(entry) { entry } else { prop(entry, "priority") }
    let priority : Double = if absent(rank) {
      if id == "moondesk" {
        0.0
      } else {
        100.0
      }
    } else {
      let n : Double = global("Number").apply([rank])
      if n.is_finite() {
        n
      } else {
        0.0
      }
    }
    let published = own(integrations, id) &&
      global("Boolean").apply([prop(integrations, id)])
    let (label, setup) = match catalog.get(id) {
      None => (id, None)
      Some(app) => {
        let label = text(prop(app, "label"))
        let action = if text(prop(app, "bindingMode")) == "manual" {
          "Manual setup"
        } else {
          "Review connection"
        }
        (if label == "" { id } else { label }, Some(action))
      }
    }
    result.push({ id, label, priority, published, setup, })
  })
  result.mut_view().stable_sort_by((a, b) => a.priority.compare(b.priority))
  result
}

///|
fn markup(
  apps : Array[Application],
  failed : Bool,
  translate : (String) -> String,
) -> String {
  let ui = s => escaped(translate(s))
  if failed || apps.is_empty() {
    let message = if failed {
      "Integration list unavailable. Try Refresh."
    } else {
      "No published integrations."
    }
    return "<tr><td colspan=\"3\">\{ui(message)}</td></tr>"
  }
  let output = StringBuilder()
  for app in apps {
    let action = if !app.published {
      ui("Not published")
    } else if app.setup is Some(setup) {
      "<button class=\"text-action\" data-connection=\"\{escaped(app.id)}\">\{ui(setup)}</button>"
    } else {
      ui("Supported")
    }
    output.write_string(
      "<tr><td><span data-i18n-scope=\"content\">\{escaped(app.label)}</span></td><td>\{ui(usage(app.id))}</td><td>\{action}</td></tr>",
    )
  }
  output.to_string()
}

///|
fn render_suite_apps(
  entries : Value,
  integrations : Value,
  error : Value,
) -> Unit {
  let target = by_id("suite-app-rows")
  if absent(target) {
    return
  }
  let frameworks : Value = call(@js.globalThis, "readFrameworkApps", [])
  let apps = applications(entries, integrations, frameworks)
  let html = markup(apps, !text(error).is_empty(), s => {
    text(call(@js.globalThis, "uiLabel", [arg(s)]))
  })
  target.set_with_string("innerHTML", html)
}

///|
let suite_load_generation : Ref[Int32] = Ref(0)

///|
fn load_suite() -> Value {
  suite_load_generation.val += 1
  let generation = suite_load_generation.val
  let endpoints = call(@js.globalThis, "readShellJson", [
    arg("moongate-endpoints"),
    obj(),
  ])
  let probe = fn(key : String) {
    call(@js.globalThis, "safeGetJson", [prop(endpoints, key)])
  }
  let pending : FixedArray[Value] = [
    probe("suiteManifest"),
    probe("suiteStatus"),
  ]
  let complete = fn(results : Value) -> Value {
    let response = obj()
    response.set_with_string("warningCount", 0)
    if generation != suite_load_generation.val {
      response.set_with_string("stale", true)
      return response
    }
    let manifest_probe : Value = results.get_with_index(0)
    let status_probe : Value = results.get_with_index(1)
    let ok : Bool = manifest_probe.get_with_string("ok")
    let available : Bool = status_probe.get_with_string("ok")
    let manifest = if ok { prop(manifest_probe, "data") } else { obj() }
    let status = if available { prop(status_probe, "data") } else { obj() }
    let status_path = text(prop(status, "statusPath"))
    let fallback = text(prop(manifest, "statusFile"))
    let path = if !status_path.trim().is_empty() {
      status_path
    } else if !fallback.trim().is_empty() {
      fallback
    } else {
      "-"
    }
    ignore(call(@js.globalThis, "text", [arg("suite-status-path"), arg(path)]))
    let empty : FixedArray[Value] = []
    let entries = call(@js.globalThis, "arrayFrom", [
      prop(manifest, "apps"),
      arg(empty),
    ])
    render_suite_apps(
      entries,
      prop(manifest, "suiteIntegrations"),
      arg(if ok { "" } else { "unavailable" }),
    )
    if !ok || !available {
      response.set_with_string("warningCount", 1)
    }
    response
  }
  call(call(global("Promise"), "all", [arg(pending)]), "then", [arg(complete)])
}

///|
fn main {
  @js.globalThis.set_with_string("renderSuiteApps", render_suite_apps)
  @js.globalThis.set_with_string("loadSuite", load_suite)
}
