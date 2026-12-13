///|
fn error_message(err : Value) -> String {
  first(err, ["message"], string(err))
}

///|
fn read(app : Value, route : String) -> Value {
  let payload = record([("appType", get(app, "id"))])
  invoke("sharedGetJson", [url(route, payload)])
}

///|
fn load_row(app : Value) -> Value {
  let row = copy(app)
  let request = attempt(fn() { read(app, "providerCreate") })
  let response = chain(request, fn(probe) {
    if !has(probe, "ok") {
      return reject(field(probe, "error"))
    }
    row.set_with_string("providers", invoke("objectRows", [get(probe, "data")]))
    row
  })
  call(response, "catch", [
    arg(fn(err : Value) {
      row.set_with_string("providers", array())
      row.set_with_string("error", error_message(err))
      row
    }),
  ])
}

///|
fn verified_link(app : Value) -> Value {
  chain(read(app, "appBinding"), fn(probe) {
    let b = get(probe, "data")
    if has(probe, "ok") &&
      has(b, "installed") &&
      has(b, "bound") &&
      field(b, "bindingState") == "bound" &&
      !no(b, "takeoverEnabled") {
      record([
        ("scope", fallback(get(app, "providerAppType"), get(app, "id"))),
        ("id", get(b, "currentProviderId")),
        ("label", get(app, "label")),
      ])
    } else {
      nil()
    }
  })
}

///|
fn all(data : Value) -> Value {
  call(global("Promise"), "all", [data])
}

///|
fn load_frameworks() -> Value {
  let generation = advance("frameworkLoadGeneration")
  let rows = call(request_apps(), "map", [arg(load_row)])
  let supported = filter(apps(), app => {
    has(app, "bindingMode") && field(app, "bindingMode") != "manual"
  })
  let links = call(supported, "map", [arg(verified_link)])
  let reads : FixedArray[Value] = [all(rows), all(links)]
  chain(all(arg(reads)), fn(results) {
    if generation != revision("frameworkLoadGeneration") {
      return record([
        ("rows", array()),
        ("warningCount", arg(0)),
        ("stale", arg(true)),
      ])
    }
    let before = original()
    let inventory = at(results, 0)
    set("frameworkRows", inventory)
    set("providerBindings", filter(at(results, 1), truth))
    let after = original()
    // A resume from the bindings page may change availability while the user
    // is typing. Preserve every edit, including any unsaved checkbox change.
    let checkbox = by_id("enabled")
    if truth(before) &&
      truth(after) &&
      has(checkbox, "checked") == !no(before, "enabled") {
      checkbox.set_with_string("checked", !no(after, "enabled"))
      if revision("savedEditorRevision") == form_revision() {
        disable("connect-app", no(after, "enabled"))
      }
    }
    let providers = call(inventory, "flatMap", [
      arg(fn(row : Value) { fallback(get(row, "providers"), array()) }),
    ])
    let errors = filter(inventory, row => has(row, "error"))
    let issue = if size(providers) == 0 && size(errors) > 0 {
      get(at(errors, 0), "error")
    } else {
      arg("")
    }
    render_rows(providers, issue)
    let built_in = size(filter(providers, p => yes(p, "builtIn")))
    let stats = record([
      ("providerCount", arg(size(providers) - built_in)),
      ("builtInProviderCount", arg(built_in)),
      ("frameworkErrorCount", arg(size(errors))),
    ])
    ignore(invoke("mergeReadinessState", [stats]))
    record([
      ("rows", inventory),
      ("warningCount", arg(if size(errors) > 0 { 1 } else { 0 })),
    ])
  })
}
