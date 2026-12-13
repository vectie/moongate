///|
fn summary(row : Value, state : Value) -> String {
  let b = binding(row)
  let stale = field(b, "bindingState") == "stale"
  let drift = if stale && !same(get(b, "configuredUrl"), get(b, "expectedUrl")) {
    let address = fn(key : String) {
      content(fallback(get(b, key), arg(label("Unknown"))))
    }
    (
      $|<small>\{html("Actual address")}: \{address("configuredUrl")}</small>
      $|<small>\{html("Expected address")}: \{address("expectedUrl")}</small>
    )
  } else {
    ""
  }
  let models = get(b, "modelDrift")
  let mismatch = if stale && truth(models) {
    (
      $|<small>\{html("App model")}: \{content(get(models,"configured"))}</small>
      $|<small>\{html("Gateway model")}: \{content(get(models,"expected"))}</small>
    )
  } else {
    ""
  }
  let status = match field(state, "section") {
    "setup" | "manual" | "other" => ""
    _ =>
      (
        $|<span class="app-status \{esc(field(state,"tone"))}">\{html(field(state,"label"))}</span>
      )
  }
  (
    $|<div class="app-health"><h3>\{content(get(app(row),"label"))}</h3>\{status}\{drift}\{mismatch}</div>
  )
}

///|
fn shared_details(group : Value) -> String {
  let detail = StringBuilder()
  each(group, fn(row) {
    let b = binding(row)
    let checks = []
    if has(row, "warning") {
      checks.push(label("Connection unavailable"))
    } else {
      checks.push(
        label(if has(b, "installed") { "Installed" } else { "Not installed" }),
      )
      for
        (key, positive, negative) in [
          ("serviceConfigured", "Service configured", "Service not configured"),
          (
            "workspaceInitialized", "Workspace initialized", "Workspace not initialized",
          ),
          ("takeoverEnabled", "Routing enabled", "Routing disabled"),
        ] {
        if !absent(get(b, key)) {
          checks.push(label(if has(b, key) { positive } else { negative }))
        }
      }
    }
    detail.write_string(
      (
        $|<small>\{content(get(app(row),"label"))}: \{esc(checks.join(" · "))}</small>
      ),
    )
  })
  (
    $|<details class="binding-impact"><summary>\{html("Switching or disconnecting affects both apps.")}</summary>
    $|\{detail.to_string()}<small>\{html("Changes the shared provider entry. Codex settings stay unchanged.")}</small></details>
  )
}

///|
fn disclosure(row : Value, scope : String, states : Value) -> String {
  let activity = get(row, "activity")
  let latest = get(activity, "latest")
  let detail = text(invoke("recentActivity", [activity]))
  if detail == "" {
    return "<small>" +
      html("Send a message in the app to verify delivery.") +
      "</small>"
  }
  let title = html(
    if scope == "openclaw" {
      "Shared activity"
    } else {
      "Activity"
    },
  )
  let description = if truth(latest) {
    let refused = invoke("unsentRoute", [latest])
    let items = []
    for
      value in [
        fallback(get(refused, "name"), get(latest, "providerName")),
        invoke("requestResult", [latest]),
        invoke("routeTime", [latest]),
      ] {
      if truth(value) {
        items.push(content(value))
      }
    }
    ": " + items.join(" · ")
  } else {
    ""
  }
  let opened = some(states, s => field(s, "tone") == "bad")
  (
    $|<details class="activity-proof"\{attr(opened,"open")}>
    $|<summary>\{title}\{description}</summary>\{detail}</details>
  )
}

///|
fn editor(current : Value) -> String {
  let row = get(current, "row")
  let group = get(current, "group")
  let states = get(current, "states")
  let facts = fact(row)
  let next = get(facts, "next")
  let scope = field(facts, "scope")
  let selected = has(facts, "selected")
  let key = esc(app_id(row))
  let b = binding(row)
  let queue = if !has(row, "warning") &&
    has(b, "installed") &&
    field(b, "bindingMode") != "manual" &&
    some(get(row, "providers"), p => !has(p, "builtIn")) {
    (
      $|<button type="button" class="text-action" data-queue-scope="\{esc(scope)}">\{html("Manage queue")}</button>
    )
  } else {
    ""
  }
  let controls = if has(row, "warning") {
    (
      $|<button class="button-secondary" data-refresh>\{html("Refresh")}</button>
    )
  } else if no(b, "workspaceInitialized") && has(b, "installed") {
    "<code>moonclaw onboard init</code>"
  } else {
    provider_cell(row) + actions(row)
  }
  let error = text(call(global("bindingErrors"), "get", [arg(app_id(row))]))
  let warning = if error != "" {
    (
      $|<p class="route-issue" role="alert">\{html(error)}</p>
    )
  } else {
    ""
  }
  let prediction = if has(next, "policy") ||
    has(next, "over") ||
    (has(next, "error") && has(get(facts, "state"), "enabled")) {
    forecast(next, scope, false, true)
  } else {
    ""
  }
  let preview = if prediction != "" {
    (
      $|<div class="forecast">\{prediction}</div>
    )
  } else {
    ""
  }
  let title = if !selected {
    get(current, "names")
  } else {
    arg(
      label(
        if size(group) > 1 {
          "Switch shared account"
        } else {
          "Switch account"
        },
      ),
    )
  }
  let impact = if size(group) > 1 { shared_details(group) } else { "" }
  let stale = if some(group, r => field(binding(r), "bindingState") == "stale") {
    Array::makei(size(group), i => summary(at(group, i), at(states, i))).join(
      "",
    )
  } else {
    ""
  }
  let last = if selected {
    (
      $|<section class="last-delivery"><h3>\{html("Last request")}</h3>\{disclosure(row,scope,states)}</section>
    )
  } else {
    ""
  }
  (
    $|<section data-binding-row="\{key}" class="connection-item">
    $|<div class="editor-head"><h2>\{content(title)}</h2>\{queue}</div>
    $|\{impact}\{stale}\{priority(facts)}\{preview}\{recovery(facts,key)}
    $|<div class="connection-controls">\{controls}</div>\{warning}\{last}</section>
  )
}

///|
fn dispatch(groups : Value, current : Value) -> Unit {
  let facts = fact(get(current, "row"))
  let selected = get(facts, "selected")
  let first = get(facts, "first")
  let next = get(facts, "next")
  let state = get(facts, "state")
  let cell = fn(title : String, value : String) {
    "<div><span>" + html(title) + "</span><strong>" + value + "</strong></div>"
  }
  let name = fn(p : Value) { content(fallback(get(p, "name"), get(p, "id"))) }
  let model = model_name(selected)
  let first_label = if truth(first) {
    let extra = if has(first, "billing") && field(first, "billing") != "unknown" {
      " · " + html(billing(first))
    } else {
      ""
    }
    name(first) + extra
  } else {
    html(
      if !truth(selected) {
        field(state, "label")
      } else if !has(state, "running") {
        "Routing stopped"
      } else if has(next, "policy") {
        "Routing policy active"
      } else if has(next, "error") {
        "Route blocked"
      } else {
        "Unavailable"
      },
    )
  }
  let scope = if size(groups) > 1 {
    let choices = StringBuilder()
    each(groups, fn(g) {
      choices.write_string(
        (
          $|<option data-i18n-scope="content" value="\{esc(target(get(g,"row")))}"\{attr(same(g,current),"selected")}>\{esc(field(g,"names"))}</option>
        ),
      )
    })
    (
      $|<select id="dispatch-scope" aria-label="\{html("Current scope")}">\{choices.to_string()}</select>
    )
  } else {
    content(get(current, "names"))
  }
  let opened = !has(node("dispatch-panel"), "hidden")
  let fields = cell("Current scope", scope) +
    (if truth(selected) {
      cell("Default account", name(selected)) +
      cell(
        "Default model",
        if truth(model) {
          content(model)
        } else {
          html("App default")
        },
      ) +
      cell("First choice", first_label)
    } else {
      cell("Connection status", first_label)
    })
  let title = html(
    if opened {
      "Close"
    } else if truth(selected) {
      "Switch"
    } else {
      "Set up"
    },
  )
  let bar = node("dispatch-bar")
  bar.set_with_string("hidden", false)
  bar.set_with_string(
    "innerHTML",
    (
      $|\{fields}<button type="button" class="button-secondary" id="dispatch-switch" aria-controls="binding-editor" aria-expanded="\{opened}">\{title}</button>
    ),
  )
}
