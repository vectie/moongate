///|
fn route_time(row : Value) -> String {
  text(invoke("localRequestTime", [get(row, "createdAt")]))
}

///|
fn description(row : Value, scenario : Bool) -> String {
  let refused = invoke("unsentRoute", [row])
  let parts = []
  if truth(refused) {
    parts.push(content(get(refused, "name")))
  } else {
    let sent = fallback(get(row, "sentModel"), get(row, "model"))
    let requested = get(row, "requestModel")
    let model = if truth(requested) && !same(requested, sent) {
      arg(string(requested) + " → " + string(sent))
    } else {
      sent
    }
    parts.push(content(get(row, "providerName")))
    parts.push(content(model))
    if scenario {
      parts.push(content(invoke("requestScenario", [row])))
    }
  }
  parts.push(content(invoke("requestResult", [row])))
  parts.push(content(arg(route_time(row))))
  parts.join(" · ")
}

///|
fn count(v : Value) -> String {
  string(invoke("Number", [v]))
}

///|
fn activity(value : Value) -> String {
  let latest = get(value, "latest")
  let issues = fallback(get(value, "incidents"), array())
  if has(value, "failed") {
    return "<p class=\"route-issue\">" +
      html("Could not read recent requests.") +
      "</p>"
  }
  if !truth(latest) {
    return if has(value, "historical") {
      "<p>" +
      html("Settings changed. Earlier requests are in Activity.") +
      "</p>"
    } else {
      ""
    }
  }
  let lines = StringBuilder()
  let request = field(latest, "requestId")
  lines.write_string(
    (
      $|<p>\{html("Latest request")}: \{description(latest,false)} <button type="button" class="text-action" data-inspect="\{esc(request)}">\{html("Details")}</button></p>
    ),
  )
  if !has(latest, "success") && has(value, "lastSuccess") {
    lines.write_string(
      (
        $|<p>\{html("Last successful round")}: \{description(get(value,"lastSuccess"),false)}</p>
      ),
    )
  }
  each(issues, fn(issue) {
    let row = get(issue, "latest")
    let id = field(row, "requestId")
    let stage = field(issue, "stage")
    let title = match stage {
      "stream" => "Stream"
      "upstream" => "Upstream"
      "response" => "Response"
      "routing" => "Routing"
      _ => ""
    }
    let context = if id == request {
      ""
    } else {
      description(row, false) + " · "
    }
    let inspect = if id == request {
      ""
    } else {
      (
        $|<button class="button-secondary" type="button" data-inspect="\{esc(id)}">\{html("Inspect request")}</button>
      )
    }
    let entry = call(global("Object"), "assign", [
      obj(),
      row,
      record([("stage", arg(stage))]),
    ])
    let advice = html(text(invoke("requestAdvice", [entry])))
    lines.write_string(
      (
        $|<p class="route-issue">\{context}<strong>\{html(title)} · HTTP \{count(get(row,"statusCode"))} × \{count(get(issue,"count"))}</strong> — \{advice} \{inspect}</p>
      ),
    )
  })
  each(fallback(get(value, "degraded"), array()), fn(change) {
    let id = field(change, "requestId")
    let link = if id == request && size(issues) == 0 {
      ""
    } else {
      (
        $|<button class="button-secondary" data-inspect="\{esc(id)}">\{html("Details")}</button>
      )
    }
    lines.write_string(
      (
        $|<p class="route-issue"><strong>\{content(get(change,"from"))} · HTTP \{count(get(change,"status"))}</strong> → \{content(get(change,"to"))} · \{content(get(change,"model"))} · \{html("Primary recovery not observed")} \{link}</p>
      ),
    )
  })
  let cases = get(value, "capabilities")
  if size(cases) > 1 {
    lines.write_string(
      "<details><summary>" +
      html("Observed scenarios") +
      " (" +
      size(cases).to_string() +
      ")</summary>",
    )
    each(cases, row => {
      lines.write_string("<p>" + description(row, true) + "</p>")
    })
    lines.write_string("</details>")
  }
  "<div class=\"route-activity\">" + lines.to_string() + "</div>"
}

///|
fn inspection_markup(
  detail : Value,
  message : String,
  id : String,
  retry : Bool,
) -> String {
  let button = fn(action : String, title : String) {
    (
      $|<button type="button" class="button-secondary" data-\{action}="\{esc(id)}">\{html(title)}</button>
    )
  }
  let title = if truth(detail) {
    (
      $|<strong class="inspection-title">\{html("Request details")} · \{esc(route_time(detail))} · HTTP \{count(get(detail,"statusCode"))}</strong>
    )
  } else {
    ""
  }
  let body = text(invoke("requestDetailMarkup", [detail, arg(label(message))]))
  title +
  body +
  (if retry { button("reread", "Read again") } else { "" }) +
  button("inspect", "Close")
}

///|
fn inspect_route(id : String, reread : Bool) -> Value {
  let panel = node("route-inspection")
  if absent(panel) || id == "" {
    return resolve(nil())
  }
  if data(panel, "round") != "" {
    history("replaceState", "overview")
  }
  unset(panel, "round")
  if !reread && data(panel, "request") == id {
    panel.set_with_string("hidden", true)
    unset(panel, "request")
    return resolve(nil())
  }
  panel.set_with_string("hidden", false)
  scroll_to(arg(0))
  dataset(panel).set_with_string("request", id)
  panel.set_with_string("textContent", label("Loading…"))
  let path = text(endpoint("requestDetail")) +
    "/" +
    text(invoke("encodeURIComponent", [arg(id)]))
  chain(invoke("safeGetJson", [arg(path)]), fn(probe) {
    if data(panel, "request") != id {
      return nil()
    }
    let ok = has(probe, "ok")
    let detail = if ok && field(get(probe, "data"), "requestId") == id {
      get(probe, "data")
    } else {
      nil()
    }
    let message = if ok {
      "Request no longer available"
    } else {
      "Could not read request"
    }
    panel.set_with_string(
      "innerHTML",
      inspection_markup(detail, message, id, !ok),
    )
    nil()
  })
}

///|
fn read_round(panel : Value, key : String) -> Unit {
  let current = fn() { data(panel, "round") == key && page() == "overview" }
  if !current() {
    return
  }
  let path = url("usageLogs", record([("view", arg("round"))]))
  let request = invoke("controlJson", [
    path,
    arg("GET"),
    nil(),
    arg(true),
    arg(key),
  ])
  let checked = call(request, "catch", [arg(fn() { nil() })])
  run(
    chain(checked, fn(result) {
      if !current() {
        return nil()
      }
      let phase = field(result, "phase")
      let (message, waiting) = match phase {
        "received" => ("Request received", true)
        "waiting" => ("Waiting for model output", true)
        "forwarding" => ("Forwarding output", true)
        "unobserved" => ("Request not observed", false)
        _ =>
          (
            if truth(result) {
              "Request no longer available"
            } else {
              "Could not read request"
            },
            false,
          )
      }
      let markup = inspection_markup(
        get(result, "detail"),
        message,
        key,
        !truth(result) || phase == "unobserved",
      )
      panel.set_with_string("innerHTML", markup)
      if waiting {
        ignore(
          invoke("setTimeout", [arg(fn() { read_round(panel, key) }), arg(2000)]),
        )
      }
      nil()
    }),
  )
}
