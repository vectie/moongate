///|
fn graph_test(provider : Value, scope : Value) -> Value {
  let latest = invoke("savedProviderTestResult", [
    provider,
    scope,
    provider_id(provider),
  ])
  let passed = yes(latest, "networkRequestPerformed") && yes(latest, "success")
  let tone = if !truth(latest) {
    "warn"
  } else if passed {
    "good"
  } else {
    "bad"
  }
  let title = if !truth(latest) {
    "Not tested"
  } else if passed {
    "Tested: passed"
  } else {
    "Tested: failed"
  }
  record([("passed", arg(passed)), ("tone", arg(tone)), ("label", arg(title))])
}

///|
fn graph_account(provider : Value, scope : String) -> String {
  let result = graph_test(provider, arg(scope))
  let available = html(
    if no(provider, "enabled") {
      "Provider paused"
    } else {
      "Available for routing"
    },
  )
  let caption = text(invoke("providerCaption", [provider]))
  (
    $|<button type="button" class="account-link" data-account="\{esc(field(provider,"id"))}" data-scope="\{esc(scope)}">
    $|\{caption}<small>\{available} · \{html(field(result,"label"))}</small></button>
  )
}

///|
fn line(solid : Bool, observed : Bool) -> String {
  (
    $|<span aria-hidden="true" class="route-line\{attr(solid,"solid")}\{attr(observed,"observed")}"></span>
  )
}

///|
fn graph_paths(row : Value, facts : Value) -> (String, String) {
  let scope = field(facts, "scope")
  let first = get(facts, "first")
  let sent = get(facts, "sent")
  let selected_id = field(get(facts, "selected"), "id")
  let first_id = field(first, "id")
  let last_id = field(sent, "providerId")
  let shown = []
  for id in [selected_id, first_id, last_id] {
    if id != "" && !shown.contains(id) {
      shown.push(id)
    }
  }
  let candidates = filter(prop(row, "providers"), p => {
    !has(p, "builtIn") || selected_id == field(p, "id")
  })
  let paths = StringBuilder()
  for id in shown {
    let p = find(candidates, item => field(item, "id") == id)
    let receiving = id == last_id
    let flags = []
    if id == selected_id {
      flags.push(html("Default provider"))
    }
    if id == first_id && id != selected_id {
      flags.push(html("First choice"))
    }
    if receiving {
      flags.push(html("Last sent to"))
    }
    let title = if truth(p) {
      graph_account(p, scope)
    } else if receiving {
      content(fallback(get(sent, "providerName"), arg(id)))
    } else {
      content(get(first, "name"))
    }
    let proof = if receiving {
      let model = fallback(get(sent, "sentModel"), get(sent, "model"))
      (
        $|<small>\{content(model)} · \{content(invoke("routeTime",[sent]))}</small>
      )
    } else {
      ""
    }
    paths.write_string(
      (
        $|<div class="route-end\{attr(receiving,"observed")}">
        $|\{line(id==selected_id || receiving,receiving)}
        $|<div><small>\{flags.join(" · ")}</small>\{title}\{proof}</div></div>
      ),
    )
  }
  let others = StringBuilder()
  each(candidates, fn(p) {
    if !shown.contains(field(p, "id")) {
      others.write_string(graph_account(p, scope))
    }
  })
  let extra = others.to_string()
  (
    paths.to_string(),
    if extra == "" {
      ""
    } else {
      "<p>" + html("Other saved providers") + "</p>" + extra
    },
  )
}

///|
fn sections(data : Value, render : (Value) -> String, root : Value) -> String {
  text(
    invoke("connectionSections", [
      data,
      arg(render),
      invoke("expandedGroups", [root]),
    ]),
  )
}

///|
fn priority(facts : Value) -> String {
  text(invoke("priorityNotice", [facts]))
}

///|
fn graph(data : Value) -> Unit {
  let root = node("connection-graph-routes")
  let expanded : Array[String] = []
  each(call(root, "querySelectorAll", [arg("details[open]")]), fn(el) {
    expanded.push(field(get(el, "dataset"), "graphSection"))
  })
  let body = sections(
    data,
    fn(item) {
      let row = get(item, "row")
      let group = get(item, "group")
      let states = get(item, "states")
      let names = content(get(item, "names"))
      let status = if size(group) > 1 {
        Array::makei(size(group), i => {
          content(get(app(at(group, i)), "label")) +
          ": " +
          html(field(at(states, i), "label"))
        }).join("<br>")
      } else {
        html(field(at(states, 0), "label"))
      }
      if has(item, "absent") {
        return (
          $|<div class="absent-app">\{names}<span>\{status}</span></div>
        )
      }
      let facts = fact(row)
      let selected = has(facts, "selected")
      let next = get(facts, "next")
      let id = esc(app_id(row))
      let (paths, others) = graph_paths(row, facts)
      let button = if size(group) > 1 {
        status
      } else {
        names + "<small>" + status + "</small>"
      }
      let route = if has(next, "policy") {
        "Routing policy active"
      } else {
        text(fallback(get(app(row), "routeLabel"), arg("Local AI route")))
      }
      let path = content(
        fallback(get(app(row), "routePath"), arg("MoonGate local API")),
      )
      let review = if selected &&
        some(states, s => field(s, "section") == "attention") {
        (
          $|<button class="text-action" data-connection="\{id}">\{html("Review connection")}</button>
        )
      } else {
        ""
      }
      let shown = if paths != "" {
        paths
      } else {
        let title = if field(binding(row), "bindingMode") == "manual" {
          "Manual setup"
        } else {
          "Review connection"
        }
        (
          $|<div class="route-end">\{line(false,false)}<button class="text-action" data-connection="\{id}">\{html(title)}</button></div>
        )
      }
      let issue = if has(next, "error") && !has(next, "policy") {
        (
          $|<p class="route-issue">\{route_error(next)}</p>
        )
      } else {
        ""
      }
      let prediction = if truth(next) {
        "<p>" + forecast(next, field(facts, "scope"), false, true) + "</p>"
      } else {
        ""
      }
      (
        $|<section class="route-map">
        $|<div class="route-lane"><button type="button" class="app-link" data-connection="\{id}">\{button}</button>
        $|\{line(selected,has(facts,"sent"))}
        $|<div class="route-middle"><strong>MoonGate</strong><small>\{html(route)}</small>\{review}</div>
        $|<div>\{shown}</div></div>\{priority(facts)}\{issue}
        $|<details class="graph-detail" data-graph-section="\{id}"\{attr(expanded.contains(app_id(row)),"open")}>
        $|<summary>\{html("Connection details")}</summary><code>\{path}</code>\{prediction}\{others}
        $|</details></section>
      )
    },
    root,
  )
  root.set_with_string("innerHTML", body)
}
