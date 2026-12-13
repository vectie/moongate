///|
fn revision(key : String) -> Int32 {
  global(key).cast()
}

///|
fn advance(key : String) -> Int32 {
  let value = revision(key) + 1
  set(key, arg(value))
  value
}

///|
fn form_revision() -> Int32 {
  revision("providerFormRevision")
}

///|
fn by_id(id : String) -> Value {
  node("provider-" + id)
}

///|
fn input(id : String) -> String {
  field(by_id(id), "value")
}

///|
fn trimmed(id : String) -> String {
  input(id).trim().to_owned()
}

///|
fn put(id : String, value : String) -> Unit {
  by_id(id).set_with_string("value", value)
}

///|
fn disable(id : String, value : Bool) -> Unit {
  by_id(id).set_with_string("disabled", value)
}

///|
fn update(id : String, value : String) -> Unit {
  ignore(invoke("text", [arg("provider-" + id), arg(value)]))
}

///|
fn status(value : String) -> Unit {
  update("form-status", label(value))
  by_id("form-status").set_with_string("hidden", value == "")
}

///|
fn finite(value : Value) -> Bool {
  truth(call(global("Number"), "isFinite", [value]))
}

///|
fn string(value : Value) -> String {
  global("String").apply([value])
}

///|
fn stringify(value : Value) -> String {
  text(call(global("JSON"), "stringify", [value]))
}

///|
fn first(p : Value, keys : Array[String], default_value : String) -> String {
  for key in keys {
    let value = field(p, key)
    if !value.trim().is_empty() {
      return value
    }
    let raw = get(p, key)
    if raw.is_bool() || raw.is_number() {
      return string(raw)
    }
  }
  default_value
}

///|
fn app_type(p : Value) -> String {
  first(p, ["appType", "app", "type"], "")
}

///|
fn id_of(p : Value) -> String {
  first(p, ["id", "providerId"], "")
}

///|
fn api_format(p : Value) -> String {
  first(p, ["apiFormat"], field(get(p, "settingsConfig"), "apiFormat"))
}

///|
fn base_url(p : Value) -> String {
  first(p, ["baseUrl", "websiteUrl"], "")
}

///|
fn category(p : Value) -> String {
  first(p, ["providerType", "category"], "")
}

///|
fn fast_mode(p : Value) -> Bool {
  yes(p, "codexFastMode") || yes(get(p, "settingsConfig"), "codexFastMode")
}

///|
fn key(app : String, id : String) -> String {
  app + ":" + id
}

///|
fn apps() -> Value {
  global("frameworkApps")
}

///|
fn framework(app : String) -> Value {
  find(apps(), r => field(r, "id") == app)
}

///|
fn row(app : String) -> Value {
  find(global("frameworkRows"), r => field(r, "id") == app)
}

///|
fn saved(app : String, id : String) -> Value {
  let rows = get(row(app), "providers")
  if absent(rows) {
    nil()
  } else {
    fallback(find(rows, p => id_of(p) == id), nil())
  }
}

///|
fn original() -> Value {
  saved(input("original-app"), input("original-id"))
}

///|
fn copy(p : Value) -> Value {
  call(global("Object"), "assign", [obj(), p])
}

///|
fn push(arr : Value, item : Value) -> Unit {
  ignore(call(arr, "push", [item]))
}

///|
fn list(value : Value) -> Bool {
  truth(call(global("Array"), "isArray", [value]))
}

///|
fn compare(a : String, b : String) -> Int32 {
  call(arg(a), "localeCompare", [arg(b)]).cast()
}

///|
fn sort(values : Value, by : (Value, Value) -> Int32) -> Value {
  call(call(values, "slice", []), "sort", [arg(by)])
}

///|
fn attempt(step : () -> Value) -> Value {
  @js.Error_::wrap(step) catch {
    @js.Error_::Error_(err) => call(global("Promise"), "reject", [err])
  }
}

///|
fn main {
  let g = @js.globalThis
  for
    key in [
      "providerBindings", "builtinProviderTemplates", "importedProviderTemplates",
      "visibleProviderTemplates",
    ] {
    set(key, array())
  }
  for
    key in [
      "frameworkLoadGeneration", "providerTemplateLoadGeneration", "providerFormRevision",
      "providerTestGeneration", "providerCatalogGeneration",
    ] {
    set(key, arg(0))
  }
  set("savedEditorRevision", arg(-1))
  set("pendingProviderDeleteKey", arg(""))
  set("selectedProviderKey", arg(""))
  set("providerActionBusy", arg(false))
  g.set_with_string("providerRouteKey", key)
  g.set_with_string("providerConfigIdentity", identity)
  g.set_with_string("providerCredentialIdentity", credential)
  g.set_with_string("savedProviderTestResult", proof)
  g.set_with_string("providerFormChanged", form_changed)
  g.set_with_string("selectProviderRow", select_row)
  g.set_with_string("providerFrameworkOrder", order)
  g.set_with_string("providerRequestApps", request_apps)
  g.set_with_string("sortedProviderRows", sorted)
  g.set_with_string("filterAccounts", filter_accounts)
  g.set_with_string("renderProviderRows", render_rows)
  g.set_with_string("initProviderAppSelect", init_provider)
  g.set_with_string("initUsageAppSelect", init_usage)
  g.set_with_string("initResilienceAppSelect", init_resilience)
  g.set_with_string("providerRow", row)
  g.set_with_string("providerById", saved)
  g.set_with_string("setProviderStatus", status)
  g.set_with_string("resetProviderDeleteConfirmation", reset_delete)
  g.set_with_string("setProviderTestResult", test_result)
  g.set_with_string("setProviderCredentialState", show_credential)
  g.set_with_string("syncProviderProtocolFields", sync_protocol)
  g.set_with_string("resolveProviderAppScope", scope)
  g.set_with_string("switchProviderAppScope", switch_scope)
  g.set_with_string("startProvider", start)
  g.set_with_string("closeProvider", close)
  g.set_with_string("clearProviderForm", clear)
  g.set_with_string("providerTemplateRows", template_rows)
  g.set_with_string("providerTemplateFrameworkLabel", app_label)
  g.set_with_string("sortedProviderTemplates", sorted_templates)
  g.set_with_string("renderProviderTemplates", render_templates)
  g.set_with_string("loadProviderTemplates", load_templates)
  g.set_with_string("selectedProviderTemplate", selected_template)
  g.set_with_string("applyProviderTemplate", apply_template)
  g.set_with_string("loadProviderTemplateFile", load_file)
  g.set_with_string("loadCachedProviderTemplates", load_cache)
  g.set_with_string("editProvider", edit)
  g.set_with_string("modelMappingFromForm", mapping)
  g.set_with_string("fillProviderLimits", limits)
  g.set_with_string("providerPayloadFromForm", payload)
  g.set_with_string("saveProvider", fn() { attempt(save) })
  g.set_with_string("runProviderAction", run_action)
  g.set_with_string("deleteProviderFromForm", fn() { attempt(remove) })
  g.set_with_string("testProviderFromForm", fn() { attempt(test_form) })
  g.set_with_string("renderModelSuggestions", suggestions)
  g.set_with_string("resetProviderModelCatalog", fn(msg : Value) {
    reset_catalog(text(msg))
  })
  g.set_with_string("providerCatalogTarget", catalog_target)
  g.set_with_string("refreshProviderModels", refresh_models)
  g.set_with_string("loadFrameworkRow", load_row)
  g.set_with_string("loadFrameworks", load_frameworks)
}
