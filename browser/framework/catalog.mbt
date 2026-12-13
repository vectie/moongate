///|
fn suggestions(values : Value) -> Unit {
  let ids = []
  if !absent(values) {
    each(values, fn(value) {
      let id = text(value)
      if id != "" && !ids.contains(id) {
        ids.push(id)
      }
    })
  }
  let free = fn(id : String) {
    id.has_suffix(":free") || id == "openrouter/free"
  }
  ids
  .mut_view()
  .stable_sort_by(fn(a, b) {
    if free(a) == free(b) {
      compare(a, b)
    } else if free(a) {
      -1
    } else {
      1
    }
  })
  let options = ids.map(fn(id) {
    (
      $|<option value="\{esc(id)}" data-i18n-scope="content"></option>
    )
  })
  by_id("models-select").set_with_string("innerHTML", options.join(""))
}

///|
fn catalog_status(message : String) -> Unit {
  update("models-status", message)
  by_id("models-status").set_with_string("hidden", message == "")
}

///|
fn reset_catalog(message : String) -> Unit {
  ignore(advance("providerCatalogGeneration"))
  let select = by_id("models-select")
  if !absent(select) {
    select.set_with_string("innerHTML", "")
  }
  if !absent(by_id("models-refresh")) {
    disable("models-refresh", false)
  }
  catalog_status(message)
}

///|
fn connection(p : Value) -> String {
  let values : FixedArray[Value] = [
    arg(base_url(p)),
    arg(api_format(p)),
    arg(category(p)),
    arg(yes(p, "isFullUrl")),
  ]
  stringify(arg(values))
}

///|
fn catalog_target() -> Value {
  let app = input("original-app")
  let id = input("original-id")
  let p = saved(app, id)
  if absent(p) || id == "" || input("app") != app || trimmed("id") != id {
    abort("Save this provider before refreshing models.")
  }
  let draft = payload()
  if credential_change(draft) || connection(draft) != connection(p) {
    abort(
      "Save connection or credential changes before refreshing models. Discovery uses only the saved provider.",
    )
  }
  record([
    ("appType", arg(app)),
    ("providerId", arg(id)),
    ("identity", arg(connection(p))),
    ("credential", arg(credential(p))),
  ])
}

///|
fn valid_id(id : String) -> Bool {
  if id == "" || id.length() > 256 {
    return false
  }
  for ch in id {
    let n = ch.to_int()
    if ch.is_whitespace() || n <= 31 || n == 127 || n == 133 || n == 65279 {
      return false
    }
  }
  true
}

///|
fn show_catalog(result : Value, target : Value) -> Unit {
  let models = get(result, "models")
  if app_type(result) != app_type(target) ||
    field(result, "providerId") != field(target, "providerId") ||
    !list(models) {
    catalog_status(
      "The model list did not match this saved provider. Refresh again.",
    )
    return
  }
  let ids = array()
  for i in 0..<size(models) {
    let id = field(at(models, i), "id")
    if !valid_id(id) {
      catalog_status(
        "The provider returned an invalid model ID. Enter a model ID manually or refresh again.",
      )
      return
    }
    if !truth(call(ids, "includes", [arg(id)])) {
      push(ids, arg(id))
    }
  }
  suggestions(ids)
  let n = size(ids)
  catalog_status(
    if n > 0 {
      "\{n} model IDs found. Choose one, then Save Provider. Discovery does not prove model availability or change the active route."
    } else {
      "The provider returned an empty model list. Your default model is unchanged; enter an ID manually or refresh again."
    },
  )
}

///|
fn refresh_models() -> Value {
  reset_catalog("")
  let target = @js.Error_::wrap(catalog_target) catch {
    @js.Error_::Error_(err) => {
      catalog_status(field(err, "message"))
      return resolve(nil())
    }
  }
  let generation = revision("providerCatalogGeneration")
  let version = form_revision()
  let current = fn() {
    if generation != revision("providerCatalogGeneration") ||
      version != form_revision() {
      return false
    }
    let now = @js.Error_::wrap(catalog_target) catch { _ => nil() }
    stringify(now) == stringify(target)
  }
  disable("models-refresh", true)
  catalog_status(
    "Fetching model IDs for " +
    field(target, "providerId") +
    "… No model completion is requested.",
  )
  let params = record([
    ("appType", get(target, "appType")),
    ("providerId", get(target, "providerId")),
  ])
  let request = attempt(fn() {
    invoke("getJson", [url("providerModels", params)])
  })
  let shown = chain(request, fn(result) {
    if current() {
      show_catalog(result, target)
    }
    nil()
  })
  let checked = call(shown, "catch", [
    arg(fn(err : Value) {
      if current() {
        catalog_status(
          first(err, ["message"], "Could not refresh models. Try again."),
        )
      }
      nil()
    }),
  ])
  finally_do(checked, fn() {
    if generation == revision("providerCatalogGeneration") {
      disable("models-refresh", false)
      if !current() {
        reset_catalog(
          "The saved provider changed during discovery. Refresh its model list again.",
        )
      }
    }
    nil()
  })
}
