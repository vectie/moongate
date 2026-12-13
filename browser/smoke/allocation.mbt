///|
fn parsed(s : String) -> Value {
  Value::from_json_string(s) catch {
    _ => @dom.obj()
  }
}

///|
fn deferred_check(run : () -> Unit) -> Unit {
  ignore(call(global("window"), "setTimeout", [arg(run), arg(10)]))
}

///|
fn allocation(key : String) -> Value {
  by_id("routing-allocation-" + key)
}

///|
fn control(id : String, kind : String, checkbox~ : Bool = false) -> Value {
  let prefix = if checkbox { "Override " } else { "" }
  query(
    allocation("rows"),
    "input[aria-label=\"" + prefix + kind + " for " + id + "\"]",
  )
}

///|
fn fire(target : Value, name : String) -> Unit {
  let event : Value = global("Event").new([name])
  ignore(call(target, "dispatchEvent", [event]))
}

///|
fn edit_row(id : String, kind : String, value : String) -> Unit {
  let checkbox = control(id, kind, checkbox=true)
  checkbox.set_with_string("checked", true)
  fire(checkbox, "change")
  let field = control(id, kind)
  field.set_with_string("value", value)
  fire(field, "input")
}

///|
fn fixture_response(data : Value) -> Value {
  let result = @dom.obj()
  result.set_with_string("ok", true)
  result.set_with_string("data", data)
  call(global("Promise"), "resolve", [result])
}

///|
fn test_allocations() -> Unit {
  let root = @js.globalThis
  let writes : Array[(String, Value)] = []
  let mut reads = 0
  let mut interrupt = false
  let inventory = parsed(
    "{\"a\":{\"name\":\"Alpha\"},\"b\":{\"name\":\"Beta\",\"enabled\":false}}",
  )
  let draft = parsed(
    "{\"draft\":{\"policy_id\":\"policy\",\"revision\":1,\"mode\":\"smooth-weighted-round-robin\",\"weights\":{\"a\":2,\"retired\":5},\"concurrency_limits\":{\"b\":3,\"retired\":4}},\"shadowDecisionCount\":0}",
  )
  root.set_with_string("endpoint", fn(path : String, params : Value) {
    path + "/" + text(prop(params, "appType"))
  })
  root.set_with_string("sharedGetJson", fn(_ : Value) {
    fixture_response(inventory)
  })
  root.set_with_string("safeGetJson", fn(path : String) {
    reads += 1
    if path == "policy/claude" {
      fixture_response(
        parsed("{\"draft\":{\"policy_id\":\"claude-policy\",\"revision\":4}}"),
      )
    } else if path == "policy/codex" {
      fixture_response(draft)
    } else {
      fixture_response(@dom.obj())
    }
  })
  root.set_with_string("postJson", fn(path : String, body : Value) {
    writes.push((path, body))
    if interrupt {
      return call(global("Promise"), "reject", [arg("interrupted")])
    }
    if path == "observe" {
      return call(global("Promise"), "resolve", [draft])
    }
    let reply = @dom.obj()
    reply.set_with_string("policy", prop(draft, "draft"))
    call(global("Promise"), "resolve", [reply])
  })
  let stage = fn(name : String) {
    prop(global("document"), "body").set_with_string("id", name)
  }
  let hit = fn(id : String) { click(allocation(id)) }
  let message = fn() { content(allocation("status")) }
  let raw = fn() { content(allocation("payload")) }
  let preview = fn() { parsed(raw()) }
  let input = fn(key : String) { by_id("routing-policy-" + key) }
  let app = by_id("operations-app")
  let load = fn() { ignore(call(root, "loadOperations", [])) }
  let check = fn() {
    stage("initial")
    hit("load")
    guard content(allocation("rows")).contains("Alpha (a)") &&
      content(allocation("rows")).contains("Beta (b) · disabled") &&
      prop(control("b", "weight"), "disabled").cast() &&
      prop(control("a", "concurrency cap"), "disabled").cast() else {
      return
    }
    let before = reads
    stage("overrides")
    click(control("a", "weight", checkbox=true))
    click(control("b", "concurrency cap", checkbox=true))
    hit("preview")
    guard !@dom.own(prop(preview(), "weights"), "a") &&
      !@dom.own(prop(preview(), "concurrencyLimits"), "b") &&
      content(allocation("rows")).contains("retired") else {
      return
    }
    for
      (kind, value) in [
        ("weight", "0"),
        ("weight", "1001"),
        ("weight", "1e2"),
        ("weight", " 3"),
        ("weight", "1.5"),
        ("concurrency cap", "-1"),
        ("concurrency cap", "2147483648"),
      ] {
      hit("load")
      edit_row("a", kind, value)
      hit("preview")
      hit("save")
      if !prop(allocation("save"), "disabled").cast() || raw() != "" {
        return
      }
    }
    stage("bounds")
    hit("load")
    edit_row("a", "weight", "1000")
    edit_row("a", "concurrency cap", "2147483647")
    edit_row("b", "concurrency cap", "0")
    hit("preview")
    guard raw().contains("2147483647") &&
      raw().contains("\"b\": 0") &&
      raw().contains("1000") else {
      return
    }
    let old_input = control("a", "weight")
    let old_check = control("b", "weight", checkbox=true)
    hit("clear")
    guard content(allocation("rows")) == "" &&
      text(prop(input("weights"), "value")).contains("\"a\": 2") else {
      return
    }
    hit("load")
    edit_row("a", "weight", "7")
    hit("preview")
    let exact = raw()
    fire(old_input, "input")
    fire(old_check, "change")
    guard raw() == exact && !prop(allocation("save"), "disabled").cast() else {
      return
    }
    edit_row("b", "weight", "3")
    hit("save")
    guard text(prop(control("a", "weight"), "value")) == "7" &&
      writes.is_empty() else {
      return
    }
    stage("drift")
    hit("preview")
    let rows : Value = global("frameworkRows")
    let row : Value = rows.get_with_index(0)
    let providers = prop(row, "providers")
    let provider : Value = providers.get_with_index(0)
    let revision = prop(draft, "draft")
    let mode = input("mode")
    for
      (target, key, change) in [
        (mode, "value", arg("priority")),
        (revision, "revision", arg(2)),
        (provider, "enabled", arg(false)),
        (app, "value", arg("claude")),
      ] {
      let prior = prop(target, key)
      target.set_with_string(key, change)
      hit("save")
      if !message().contains("changed") ||
        !writes.is_empty() ||
        text(prop(control("a", "weight"), "value")) != "7" {
        return
      }
      if key == "value" && text(change) == "claude" {
        hit("load")
        if !message().contains("Wait for") {
          return
        }
      }
      target.set_with_string(key, prior)
    }
    let previous = raw()
    row.set_with_string("error", "failed read")
    hit("load")
    guard message().contains("unavailable") && previous == raw() else { return }
    row.set_with_string("error", "")
    hit("load")
    guard raw() == "" && prop(allocation("save"), "disabled").cast() else {
      return
    }
    stage("literal-ids")
    row.set_with_string(
      "providers",
      parsed(
        "[{\"id\":\"__proto__\",\"name\":\"</script><img src=x>\"},{\"id\":\"constructor\",\"name\":\"文字\"}]",
      ),
    )
    hit("load")
    edit_row("__proto__", "weight", "4")
    edit_row("constructor", "concurrency cap", "3")
    hit("preview")
    guard raw().contains("\"__proto__\": 4") &&
      raw().contains("\"constructor\": 3") &&
      content(allocation("rows")).contains("<img src=x>") &&
      absent(query(allocation("rows"), "img")) else {
      return
    }
    row.set_with_string("providers", providers)
    hit("save")
    guard message().contains("changed") && writes.is_empty() else { return }
    stage("shadow")
    hit("load")
    edit_row("a", "weight", "3")
    edit_row("b", "weight", "1")
    edit_row("a", "concurrency cap", "2")
    hit("preview")
    guard writes.is_empty() &&
      reads == before &&
      raw().contains("\"retired\": 5") &&
      raw().contains("\"retired\": 4") else {
      return
    }
    let submitted = raw()
    hit("save")
    hit("save")
    let event : Value = global("Event").new(["submit"])
    ignore(call(input("form"), "dispatchEvent", [event]))
    guard writes.length() == 1 &&
      writes[0].0 == "configure" &&
      text(
        call(global("JSON"), "stringify", [
          writes[0].1,
          global("undefined"),
          arg(2),
        ]),
      ) ==
      submitted else {
      return
    }
    deferred_check(fn() {
      stage("observe")
      guard prop(allocation("save"), "disabled").cast() &&
        message().contains("acknowledged") else {
        return
      }
      click(input("observe"))
      guard writes.length() == 2 && writes[1].0 == "observe" else { return }
      interrupt = true
      hit("load")
      hit("preview")
      hit("save")
      deferred_check(fn() {
        stage("interrupted")
        hit("save")
        guard message().contains("not acknowledged") && writes.length() == 3 else {
          return
        }
        load()
        app.set_with_string("value", "claude")
        load()
        deferred_check(fn() {
          if text(prop(input("id"), "value")) == "claude-policy" &&
            writes.length() == 3 {
            verified("allocation")
          }
        })
      })
    })
  }
  load()
  deferred_check(check)
}
