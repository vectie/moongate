///|
fn note(message : String) -> Unit {
  node("routing-allocation-status").set_with_string("textContent", message)
}

///|
fn clear_preview() -> Unit {
  node("routing-allocation-payload").set_with_string("textContent", "")
  node("routing-allocation-save").set_with_string("disabled", true)
}

///|
fn add(
  parent : Value,
  tag : String,
  content~ : String = "",
  id~ : String = "",
) -> Value {
  let item = call(global("document"), "createElement", [arg(tag)])
  if id != "" {
    item.set_with_string("id", id)
  }
  if content != "" {
    item.set_with_string("textContent", content)
  }
  ignore(call(parent, "appendChild", [item]))
  item
}

///|
fn override_cell(
  parent : Value,
  draft : Draft,
  row : Allocation,
  weight : Bool,
) -> Unit {
  let setting = if weight { row.weight } else { row.cap }
  let description = if weight { "weight" } else { "concurrency cap" }
  let cell = add(parent, "td")
  let label = add(cell, "label")
  let check = add(label, "input")
  check.set_with_string("type", "checkbox")
  check.set_with_string("checked", setting.enabled)
  check.set_with_string("disabled", draft.busy || draft.unknown)
  let name = description + " for " + row.id
  ignore(
    call(check, "setAttribute", [arg("aria-label"), arg("Override " + name)]),
  )
  ignore(add(label, "span", content="Override"))
  let field = add(cell, "input")
  field.set_with_string("type", "text")
  field.set_with_string("inputMode", "numeric")
  field.set_with_string("value", setting.value)
  field.set_with_string(
    "disabled",
    !setting.enabled || draft.busy || draft.unknown,
  )
  ignore(call(field, "setAttribute", [arg("aria-label"), arg(name)]))
  let changed = fn() {
    draft.preview = ""
    clear_preview()
    note("Allocation edits are only in this tab. Preview again before saving.")
  }
  listen(check, "change", fn() {
    if !same_draft(draft) || draft.busy || draft.unknown {
      return
    }
    setting.enabled = truth(prop(check, "checked"))
    field.set_with_string("disabled", !setting.enabled)
    changed()
  })
  listen(field, "input", fn() {
    if !same_draft(draft) || draft.busy || draft.unknown {
      return
    }
    setting.value = text(prop(field, "value"))
    changed()
  })
}

///|
fn render() -> Unit {
  let target = node("routing-allocation-rows")
  if absent(target) {
    return
  }
  ignore(call(target, "replaceChildren", []))
  let busy = editor.val is Some({ busy: true, .. })
  let locked = busy ||
    editor.val is None ||
    editor.val is Some({ unknown: true, .. })
  node("routing-allocation-load").set_with_string("disabled", busy)
  node("routing-allocation-clear").set_with_string("disabled", busy)
  node("routing-allocation-preview").set_with_string("disabled", locked)
  node("routing-allocation-save").set_with_string(
    "disabled",
    locked || editor.val is Some({ preview: "", .. }),
  )
  guard editor.val is Some(draft) else { return }
  let table = add(target, "table")
  let head = add(table, "tr")
  for
    title in [
      "Configured provider", "Weight override (default 1)", "Concurrency cap override (default 0)",
    ] {
    ignore(add(head, "th", content=title))
  }
  for row in draft.rows {
    let tr = add(table, "tr")
    let title = row.name +
      " (" +
      row.id +
      ")" +
      (if row.enabled { "" } else { " · disabled" })
    ignore(add(tr, "th", content=title))
    override_cell(tr, draft, row, true)
    override_cell(tr, draft, row, false)
  }
  let (weights, limits) = retained(draft)
  let extra = obj()
  extra.set_with_string("weights", weights)
  extra.set_with_string("concurrencyLimits", limits)
  ignore(
    add(
      target,
      "p",
      content="Overrides for IDs absent from this inventory remain unchanged. To remove them deliberately, edit the ordinary JSON form and reload rows:",
    ),
  )
  ignore(add(target, "pre", content=stringify(extra, pretty=true)))
}

///|
fn bind(id : String, event : String, handler : Value) -> Unit {
  let target = node(id)
  if !absent(target) {
    ignore(call(target, "addEventListener", [arg(event), handler]))
  }
}

///|
fn install() -> Unit {
  let form = node("routing-policy-form")
  if absent(form) || !absent(node("routing-allocation")) {
    return
  }
  let section = add(form, "details", id="routing-allocation")
  section.set_with_string("className", "span-2 advanced-disclosure")
  ignore(
    add(section, "summary", content="Allocate across configured providers"),
  )
  ignore(
    add(
      section,
      "p",
      content="Load the current app inventory already read by the dashboard. Set relative weights and concurrency caps together, inspect the exact input, then save the shadow policy. A listed provider may be disabled, outside the routing pool or otherwise ineligible. Weights are used only by modes that support them; a cap of 0 is unlimited by this policy. No traffic share or availability is promised.",
    ),
  )
  let button = fn(key : String, title : String, callback : Value) {
    let id = "routing-allocation-" + key
    let item = add(section, "button", id~, content=title)
    item.set_with_string("type", "button")
    bind(id, "click", callback)
  }
  button("load", "Load allocation rows (replace row edits)", arg(start))
  button(
    "clear",
    "Discard allocation row edits",
    arg(fn() {
      if editor.val is Some({ busy: true, .. }) {
        return
      }
      editor.val = None
      clear_preview()
      note("Row edits discarded. The ordinary policy form is unchanged.")
      render()
    }),
  )
  ignore(add(section, "div", id="routing-allocation-rows"))
  button("preview", "Preview allocations", arg(preview))
  button("save", "Save allocations as shadow", arg(save_allocations))
  let status = add(
    section,
    "p",
    id="routing-allocation-status",
    content="No allocation rows loaded.",
  )
  ignore(call(status, "setAttribute", [arg("role"), arg("status")]))
  ignore(add(section, "pre", id="routing-allocation-payload"))
  render()
}

///|
fn main {
  let root = @js.globalThis
  let load_operations = fn(options : Value) {
    load(truth(get(options, "forcePolicy")))
  }
  let activate = fn() { change_policy(true) }
  let rollback = fn() { change_policy(false) }
  root.set_with_string("operationsPolicyState", nil())
  root.set_with_string("operationsAppType", app)
  root.set_with_string("installRoutingAllocationEditor", install)
  root.set_with_string("loadOperations", load_operations)
  root.set_with_string("renderOperationsMonitor", monitor)
  root.set_with_string("saveRoutingShadow", save_shadow)
  root.set_with_string("observeRoutingShadow", observe)
  root.set_with_string("activateRoutingPolicy", activate)
  root.set_with_string("rollbackRoutingPolicy", rollback)
  root.set_with_string("runDeterministicBenchmark", benchmark)
  bind("routing-policy-form", "submit", arg(save_shadow))
  bind("routing-policy-observe", "click", arg(observe))
  bind("routing-policy-activate", "click", arg(activate))
  bind("routing-policy-rollback", "click", arg(rollback))
  bind("benchmark-run", "click", arg(benchmark))
  bind("operations-app", "change", arg(load_operations))
}
