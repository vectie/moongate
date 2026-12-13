///|
struct Override {
  mut enabled : Bool
  mut value : String
}

///|
struct Allocation {
  id : String
  name : String
  enabled : Bool
  weight : Override
  cap : Override
}

///|
struct Draft {
  app_id : String
  inventory : String
  form : String
  policy : String
  rows : Array[Allocation]
  weights : Value
  limits : Value
  mut preview : String
  mut busy : Bool
  mut unknown : Bool
}

///|
let editor : Ref[Draft?] = Ref(None)

///|
fn inventory() -> FixedArray[Value] raise InputError {
  let id = app()
  let rows = global("frameworkRows")
  guard !absent(rows) else {
    raise Invalid(
      "Provider inventory is unavailable. Refresh the dashboard, then load allocation rows.",
    )
  }
  let target = call(rows, "find", [
    arg(fn(row : Value) { text(prop(row, "id")) == id }),
  ])
  let providers = get(target, "providers")
  guard !truth(get(target, "error")) &&
    truth(call(global("Array"), "isArray", [providers])) else {
    raise Invalid(
      "Provider inventory is unavailable. Refresh the dashboard, then load allocation rows.",
    )
  }
  let n : Int32 = providers.get_with_string("length")
  let seen : Map[String, Bool] = Map([])
  let result = FixedArray::make(n, nil())
  let ids : FixedArray[String] = ["id", "providerId"]
  let names : FixedArray[String] = ["name", "providerName"]
  for i in 0..<n {
    let provider : Value = providers.get_with_index(i)
    let key = text(invoke("firstString", [provider, arg(ids), arg("")]))
    guard key != "" && !seen.contains(key) else {
      raise Invalid(
        "Provider inventory has missing or duplicate IDs. Refresh before editing.",
      )
    }
    seen[key] = true
    let p = obj()
    p.set_with_string("id", key)
    p.set_with_string(
      "name",
      invoke("firstString", [provider, arg(names), arg(key)]),
    )
    let enabled = prop(provider, "enabled")
    p.set_with_string("enabled", !enabled.is_bool() || truth(enabled))
    result[i] = p
  }
  result
}

///|
fn form_identity() -> String {
  let values : FixedArray[String] = [
    app(),
    input("routing-policy-id"),
    input("routing-policy-mode"),
    input("routing-policy-weights"),
    input("routing-policy-limits"),
  ]
  stringify(arg(values))
}

///|
fn policy_identity() -> String {
  stringify(fallback(get(policy.data, "draft"), nil()))
}

///|
fn allocation_number(value : String, weight : Bool) -> Double raise InputError {
  guard !value.is_empty() &&
    (value == "0" || !value.has_prefix("0")) &&
    value.iter().all(c => c >= '0' && c <= '9') else {
    raise Invalid("Use whole decimal integers without spaces or signs.")
  }
  let n : Double = global("Number").apply([arg(value)])
  if weight {
    guard n >= 1.0 && n <= 1000.0 else {
      raise Invalid("Weights must be 1–1000.")
    }
  } else {
    guard n >= 0.0 && n <= 2147483647.0 else {
      raise Invalid("Caps must be 0–2147483647; 0 means no policy cap.")
    }
  }
  n
}

///|
fn create_draft() -> Draft raise InputError {
  guard policy.app_id == app() else {
    raise Invalid(
      "Wait for the selected app’s shadow policy to load successfully.",
    )
  }
  let providers = inventory()
  guard providers.length() > 0 else {
    raise Invalid(
      "No configured providers for this app. Add one through Providers first.",
    )
  }
  let weights = integer_map("routing-policy-weights")
  let limits = integer_map("routing-policy-limits")
  for (data, weight) in [(weights, true), (limits, false)] {
    for key in keys(data) {
      ignore(allocation_number(string(prop(data, key)), weight))
    }
  }
  let rows = []
  for provider in providers {
    let id = text(prop(provider, "id"))
    let setting = fn(data : Value, default_value : String) -> Override {
      let enabled = own(data, id)
      {
        enabled,
        value: if enabled {
          string(prop(data, id))
        } else {
          default_value
        },
      }
    }
    rows.push({
      id,
      name: text(prop(provider, "name")),
      enabled: truth(prop(provider, "enabled")),
      weight: setting(weights, "1"),
      cap: setting(limits, "0"),
    })
  }
  {
    app_id: app(),
    inventory: stringify(arg(providers)),
    form: form_identity(),
    policy: policy_identity(),
    rows,
    weights,
    limits,
    preview: "",
    busy: false,
    unknown: false,
  }
}

///|
/// Provider IDs are arbitrary text. A null prototype preserves "__proto__"
/// and "constructor" as ordinary keys alongside retired provider overrides.
fn retained(draft : Draft) -> (Value, Value) {
  let known : Map[String, Bool] = Map([])
  for row in draft.rows {
    known[row.id] = true
  }
  let others = fn(data : Value) {
    let result = call(global("Object"), "create", [nil()])
    for key in keys(data) {
      if !known.contains(key) {
        result.set_with_string(key, prop(data, key))
      }
    }
    result
  }
  (others(draft.weights), others(draft.limits))
}

///|
fn prepared(draft : Draft) -> Value raise InputError {
  guard !draft.unknown else {
    raise Invalid("Load allocation rows before preparing another save.")
  }
  guard policy.app_id == draft.app_id &&
    draft.app_id == app() &&
    draft.form == form_identity() &&
    draft.policy == policy_identity() &&
    draft.inventory == stringify(arg(inventory())) else {
    raise Invalid(
      "The app, policy form, policy revision or provider inventory changed. Your row edits are retained. Load allocation rows to deliberately replace them with the current form.",
    )
  }
  let (weights, limits) = retained(draft)
  for row in draft.rows {
    if row.weight.enabled {
      weights.set_with_string(row.id, allocation_number(row.weight.value, true))
    }
    if row.cap.enabled {
      limits.set_with_string(row.id, allocation_number(row.cap.value, false))
    }
  }
  payload(draft.app_id, weights, limits)
}

///|
fn start() -> Unit {
  if editor.val is Some({ busy: true, .. }) {
    return
  }
  let draft = create_draft() catch {
    Invalid(message) => {
      note(message)
      return
    }
  }
  editor.val = Some(draft)
  clear_preview()
  render()
  note(
    "Edit several provider allocations, then preview. These are configured identities, not proof of eligibility or expected traffic.",
  )
}

///|
fn preview() -> Unit {
  guard editor.val is Some(draft) && !draft.busy else { return }
  let data = prepared(draft) catch {
    Invalid(message) => {
      draft.preview = ""
      clear_preview()
      note(message)
      return
    }
  }
  draft.preview = stringify(data)
  node("routing-allocation-payload").set_with_string(
    "textContent",
    stringify(data, pretty=true),
  )
  node("routing-allocation-save").set_with_string("disabled", false)
  note(
    "Exact shadow-policy input shown. Save replaces the shadow draft and resets its observation history; it does not activate routing. Defaults: weight 1, cap 0 (no policy cap).",
  )
}

///|
fn same_draft(draft : Draft) -> Bool {
  editor.val is Some(active) && physical_equal(active, draft)
}

///|
fn save_allocations() -> Value {
  guard editor.val is Some(draft) && !draft.busy else { return resolved() }
  let data = prepared(draft) catch {
    Invalid(message) => {
      note(message)
      render()
      return resolved()
    }
  }
  if draft.preview == "" || draft.preview != stringify(data) {
    note("Preview the current allocations before saving.")
    return resolved()
  }
  draft.busy = true
  render()
  write_maps(prop(data, "weights"), prop(data, "concurrencyLimits"))
  chain(save_shadow(nil()), fn(result) {
    draft.busy = false
    if same_draft(draft) {
      draft.unknown = true
      draft.preview = ""
      note(
        if truth(get(result, "policy")) {
          "Shadow save acknowledged. Continue with the ordinary Observe Shadow Decision button. Load allocation rows to edit again; activation remains a separate governed action."
        } else {
          "Save was not acknowledged. The prepared maps remain in the ordinary form. Refresh and inspect the shadow policy before deliberately loading rows or saving again; no automatic retry occurred."
        },
      )
      render()
    }
    nil()
  })
}
