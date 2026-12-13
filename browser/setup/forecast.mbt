///|
fn billing(p : Value) -> String {
  text(invoke("billingLabel", [get(p, "billing")]))
}

///|
fn source(p : Value, compact : Bool) -> String {
  let model = if !compact && has(p, "model") {
    " · " + content(get(p, "model"))
  } else {
    ""
  }
  content(get(p, "name")) + model + " (" + esc(billing(p)) + ")"
}

///|
fn source_list(items : Value, compact : Bool) -> String {
  if size(items) == 0 {
    return ""
  }
  let values = []
  each(items, p => values.push(source(p, compact)))
  ": " + values.join(", ")
}

///|
fn route_error(next : Value) -> String {
  let message = call(global("localRouteErrors"), "get", [get(next, "error")])
  html(text(fallback(message, arg("No eligible provider"))))
}

///|
/// Always derive routing claims from the gateway preview. Unsaved selections
/// and compact forecasts cannot issue changes to a saved backup queue.
fn forecast(
  next : Value,
  scope : String,
  compact : Bool,
  saved : Bool,
) -> String {
  if !truth(next) {
    return ""
  }
  let lines = []
  let policy = has(next, "policy")
  if policy {
    lines.push(
      html("Routing policy active") +
      source_list(get(next, "candidates"), compact),
    )
  }
  let first = get(next, "first")
  if has(next, "queue") {
    let link = if compact {
      ""
    } else {
      (
        $| <button type="button" class="button-secondary" data-queue-scope="\{esc(scope)}">\{html("Edit order")}</button>
      )
    }
    let order = []
    if truth(first) {
      order.push(source(first, compact))
    }
    let backups = get(next, "backups")
    if !absent(backups) {
      each(backups, fn(p) { if truth(p) { order.push(source(p, compact)) } })
    }
    if order.is_empty() {
      lines.push(
        route_error(next) + source_list(get(next, "restricted"), true) + link,
      )
    } else {
      lines.push(
        html(if policy { "Baseline queue" } else { "Queue order" }) +
        ": " +
        order.join(" → ") +
        link,
      )
    }
    let direct = get(next, "direct")
    if !compact &&
      saved &&
      !policy &&
      truth(direct) &&
      field(next, "error") == "moongate_fallback_restricted" {
      let shared = if scope == "openclaw" {
        (
          $|<span class="shared-impact">\{html("Affects MoonDesk and MoonClaw")}</span>
        )
      } else {
        ""
      }
      lines.push(
        (
          $|<button type="button" class="button-secondary" data-direct-scope="\{esc(scope)}" data-provider-id="\{esc(field(direct,"id"))}">\{html("Turn off backup and use")} \{source(direct,true)}</button> \{shared}
        ),
      )
    }
  } else if has(next, "error") && !policy {
    lines.push(route_error(next))
  } else if !policy && truth(first) {
    lines.push(
      if compact {
        esc(billing(first))
      } else {
        html("First choice") + ": " + source(first, false)
      },
    )
  }
  if has(next, "over") && field(next, "limitMode") != "stop" {
    lines.push(
      html(
        if field(next, "limitMode") == "warn" {
          "Limit reached: warning only"
        } else {
          "Limit reached: policy routes only"
        },
      ),
    )
  }
  lines.join("<br>")
}

///|
fn disabled_option(select : Value) -> Bool {
  has(get(get(select, "selectedOptions"), "0"), "disabled")
}

///|
fn update_choice(select : Value) -> Unit {
  let id = field(get(select, "dataset"), "bindingProvider")
  let button = fn(action : String) {
    @dom.query(
      global("document"),
      "[data-binding-action=\"\{action}\"][data-app=\"\{id}\"]",
    )
  }
  let apply = button("bind")
  let stage = button("stage")
  let preview = get(select, "preview")
  let waiting = !truth(preview) ||
    disabled_option(select) ||
    truth(call(global("bindingBusy"), "has", [arg(id)]))
  let intent = mode(select)
  let unchanged = has(select, "sameDefault")
  let priority = has(preview, "priority")
  if !absent(apply) {
    apply.set_with_string("hidden", unchanged && !priority)
    apply.set_with_string("disabled", waiting || (priority && intent == ""))
    apply.set_with_string(
      "textContent",
      label(
        if intent == "promote" {
          "Use first"
        } else {
          field(get(apply, "dataset"), "label")
        },
      ),
    )
  }
  if !absent(stage) {
    stage.set_with_string(
      "disabled",
      waiting || unchanged || (priority && intent != "default"),
    )
  }
}

///|
fn model_name(p : Value) -> Value {
  fallback(get(get(p, "modelMapping"), "defaultModel"), get(p, "model"))
}

///|
fn show_model(p : Value) -> Unit {
  let model = node("dispatch-model")
  if absent(model) {
    return
  }
  model.set_with_string("disabled", !truth(p))
  model.set_with_string("title", label("Edit account model"))
  let name = fallback(
    model_name(p),
    arg(label(if truth(p) { "App default" } else { "—" })),
  )
  model.set_with_string(
    "innerHTML",
    (
      $|\{content(name)}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="m15 5 4 4M4 20l5-1L21 7l-4-4L5 15z" /></svg>
    ),
  )
}

///|
fn decision(next : Value, row : Value, id : String, unchanged : Bool) -> String {
  let scope = text(scope_of(row))
  if !has(next, "priority") {
    let summary = forecast(next, scope, true, false)
    if unchanged && truth(next) {
      return if has(next, "policy") || has(next, "error") {
        ""
      } else {
        summary
      }
    }
    return if summary == "" {
      html("Refresh to check routing")
    } else {
      summary
    }
  }
  let option = fn(mode : String, title : String, value : Value) {
    (
      $|<label><input type="radio" name="intent-\{esc(app_id(row))}" value="\{mode}"\{attr(unchanged,"checked")}>
      $|<span><strong>\{html(title)}</strong><br>\{forecast(value,scope,true,false)}</span></label>
    )
  }
  let fork = if unchanged {
    ""
  } else {
    (
      $|<div class="fork" aria-hidden="true">
      $|<svg viewBox="0 0 98 100" preserveAspectRatio="none">
      $|<path d="M8 50 H27 C49 50 54 25 76 25 H93 M88 20 L93 25 L88 30" />
      $|<path d="M8 50 H27 C49 50 54 75 76 75 H93 M88 70 L93 75 L88 80" />
      $|<circle cx="7" cy="50" r="5" />
      $|</svg></div>
    )
  }
  let keep = if unchanged {
    ""
  } else {
    option("default", "Change default only", next)
  }
  let promote = option(
    "promote",
    if unchanged {
      "Move to first place"
    } else {
      "Change default and use first"
    },
    get(next, "priority"),
  )
  let note = if truth(call(get(next, "queueOrder"), "includes", [arg(id)])) {
    ""
  } else {
    html("This adds the account to the backup queue.")
  }
  (
    $|<fieldset><legend>\{html("Choose what changes")}</legend>
    $|<div class="decision">\{fork}<div>\{keep}\{promote}</div></div>\{note}</fieldset>
  )
}

///|
fn preview(select : Value, row : Value) -> Value {
  let id = field(select, "value")
  let cell = get(select, "nextElementSibling")
  let b = binding(row)
  let unchanged = yes(b, "bound") && id == field(b, "currentProviderId")
  show_model(account(row, id))
  let cancel = @dom.query(
    global("document"),
    "[data-binding-action=\"cancel\"]",
  )
  if !absent(cancel) {
    cancel.set_with_string("hidden", unchanged || id == "")
  }
  select.set_with_string("sameDefault", unchanged)
  select.set_with_string("preview", nil())
  cell.set_with_string("textContent", "")
  update_choice(select)
  if id == "" ||
    disabled_option(select) ||
    (
      unchanged &&
      (
        !has(get(b, "next"), "queue") ||
        truth(call(select, "closest", [arg("details:not([open])")]))
      )
    ) {
    return resolve(nil())
  }
  cell.set_with_string("textContent", label("Loading…"))
  let round = obj()
  select.set_with_string("previewRound", round)
  let payload = record([
    ("appType", arg(app_id(row))),
    ("previewProviderId", arg(id)),
  ])
  chain(invoke("safeGetJson", [url("appBinding", payload)]), fn(result) {
    if !has(select, "isConnected") ||
      field(select, "value") != id ||
      !same(get(select, "previewRound"), round) {
      return nil()
    }
    let next = if has(result, "ok") { get(result, "data") } else { nil() }
    select.set_with_string("preview", next)
    cell.set_with_string("innerHTML", decision(next, row, id, unchanged))
    update_choice(select)
    nil()
  })
}
