///|
fn invalidate(app : String, id : String) -> Unit {
  ignore(call(proofs(), "delete", [arg(key(app, id))]))
}

///|
fn reload() -> Value {
  ignore(invoke("invalidateSharedReads", []))
  invoke("loadFrameworks", [])
}

///|
fn save() -> Value {
  let data = payload()
  let version = form_revision()
  let id = id_of(data)
  let app = app_type(data)
  if id == "" || !has(data, "name") {
    status("Provider ID and name are required")
    return resolve(nil())
  }
  let original_id = trimmed("original-id")
  let original_app = trimmed("original-app")
  let previous = if original_app == "" { app } else { original_app }
  let creating = original_id == ""
  if !creating {
    if previous != app {
      return reject(
        "Changing a provider framework is not supported; create a new provider instead.",
      )
    }
    data.set_with_string("originalId", original_id)
    data.set_with_string("originalAppType", previous)
  }
  let route = endpoint(
    if creating {
      "providerCreate"
    } else {
      "providerUpdate"
    },
  )
  let saved = chain(invoke("postJson", [route, data]), fn(_) {
    if credential_change(data) {
      invalidate(previous, if creating { id } else { original_id })
      invalidate(app, id)
    }
    reload()
  })
  chain(saved, fn(_) {
    if version != form_revision() {
      if input("id") == id && input("app") == app {
        put("original-id", id)
        put("original-app", app)
      }
      status("Saved the earlier draft. Current edits are unsaved.")
    } else {
      edit(app, id)
      status((if creating { "Created " } else { "Updated " }) + id)
    }
    nil()
  })
}

///|
fn run_action(action : Value) -> Value {
  if truth(global("providerActionBusy")) {
    return resolve(nil())
  }
  set("providerActionBusy", arg(true))
  for id in ["save", "test", "delete"] {
    disable(id, true)
  }
  let request = attempt(fn() { resolve(action.apply(([] : FixedArray[Value]))) })
  let checked = call(request, "catch", [
    arg(fn(err : Value) {
      reset_delete()
      let message = error_message(err)
      status(
        if message == "provider_id_in_use" {
          "Keep the provider ID while it is selected or queued. You can change its name."
        } else {
          message
        },
      )
      nil()
    }),
  ])
  finally_do(checked, fn() {
    set("providerActionBusy", arg(false))
    disable("save", false)
    disable("test", false)
    let p = original()
    disable("delete", absent(p) || yes(p, "builtIn"))
    nil()
  })
}

///|
fn in_use(app : String, name : Value) -> Value {
  reset_delete()
  let target = by_id("form-status")
  let title = if app == "openclaw" {
    "MoonDesk + MoonClaw"
  } else {
    app_label(app)
  }
  target.set_with_string("hidden", false)
  target.set_with_string(
    "innerHTML",
    (
      $|\{content(arg(title))} · \{content(name)}. \{html("Switch providers or disconnect before deleting.")}
      $|<button type="button" class="button-secondary" data-review-binding="\{esc(app)}">\{html("Review app connections")}</button>
    ),
  )
  nil()
}

///|
fn deletion_preview(app : String, id : String, version : Int32) -> Value {
  let path = url(
    "providerDelete",
    record([("appType", arg(app)), ("previewRemoval", arg(id))]),
  )
  chain(invoke("getJson", [path]), fn(preview) {
    if version != form_revision() {
      return nil()
    }
    if !get(preview, "inUse").is_bool() {
      return reject(label("Refresh providers before deleting."))
    }
    if has(preview, "inUse") {
      return in_use(app, get(preview, "name"))
    }
    set("pendingProviderDeleteKey", arg(key(app, id)))
    let button = by_id("delete")
    button.set_with_string("textContent", label("Confirm Delete"))
    ignore(call(get(button, "classList"), "add", [arg("delete-confirm")]))
    let panel = by_id("form-status")
    panel.set_with_string("hidden", false)
    let title = html("Permanently delete:") +
      " " +
      content(get(preview, "name"))
    let queue = if has(preview, "queued") {
      let remaining = []
      each(get(preview, "remaining"), fn(p) {
        let billing = esc(text(invoke("billingLabel", [get(p, "billing")])))
        let paused = if has(p, "enabled") {
          ""
        } else {
          " · " + html("Paused")
        }
        remaining.push(content(get(p, "name")) + " (" + billing + paused + ")")
      })
      let order = if remaining.is_empty() {
        html("No backups left")
      } else {
        remaining.join(" → ")
      }
      "<br>" + html("Backup order after deletion:") + " " + order
    } else {
      ""
    }
    panel.set_with_string("innerHTML", title + queue)
    nil()
  })
}

///|
fn remove() -> Value {
  let app = text(fallback(arg(trimmed("original-app")), arg(input("app"))))
  let id = text(fallback(arg(trimmed("original-id")), arg(trimmed("id"))))
  if id == "" {
    status("Select a provider before deleting")
    return resolve(nil())
  }
  let p = saved(app, id)
  if yes(p, "builtIn") {
    status("Built-in providers cannot be deleted")
    return resolve(nil())
  }
  let version = form_revision()
  if text(global("pendingProviderDeleteKey")) != key(app, id) {
    return deletion_preview(app, id, version)
  }
  let body = record([("appType", arg(app)), ("id", arg(id))])
  let request = invoke("deleteJson", [endpoint("providerDelete"), body])
  let deleted = fn(_ : Value) {
    invalidate(app, id)
    chain(reload(), fn(_) {
      if version == form_revision() {
        close()
        if !absent(global("showToast")) {
          ignore(invoke("showToast", [arg(label("Deleted") + " · " + id)]))
        }
      }
      nil()
    })
  }
  let failed = fn(err : Value) {
    if version != form_revision() {
      return nil()
    }
    if field(err, "message") == "provider_in_use" {
      return in_use(app, fallback(get(p, "name"), arg(id)))
    }
    call(global("Promise"), "reject", [err])
  }
  call(request, "then", [arg(deleted), arg(failed)])
}

///|
fn test_form() -> Value {
  reset_delete()
  let data = payload()
  let app = app_type(data)
  let id = id_of(data)
  if id == "" {
    status("Select a provider before testing")
    return resolve(nil())
  }
  let version = form_revision()
  let generation = advance("providerTestGeneration")
  let config = identity(data, app, id)
  let p = saved(app, id)
  let credentials = if credential_change(data) {
    nil()
  } else {
    arg(credential(p))
  }
  let draft = absent(p) || absent(credentials) || config != identity(p, app, id)
  let current = fn() {
    version == form_revision() &&
    generation == revision("providerTestGeneration")
  }
  test_result(nil())
  status("Testing this configuration…")
  let body = if draft { data } else { record([("appType", arg(app))]) }
  body.set_with_string("providerId", id)
  body.set_with_string("draft", draft)
  let request = invoke("postJson", [endpoint("providerStreamCheck"), body])
  let tested = chain(request, fn(result) {
    result.set_with_string("uiTestedAt", call(global("Date"), "now", []))
    if !current() {
      return nil()
    }
    if !draft {
      let evidence = record([
        ("config", arg(config)),
        ("credential", credentials),
        ("result", result),
      ])
      ignore(call(proofs(), "set", [arg(key(app, id)), evidence]))
    }
    test_result(result)
    disable("connect-app", draft || no(p, "enabled"))
    let done = fn(_ : Value) {
      if !current() {
        return nil()
      }
      if !yes(result, "networkRequestPerformed") {
        status("Test rejected: the backend did not perform a network request")
      } else {
        let title = first(
          result,
          ["message", "status"],
          "Provider test completed",
        )
        let note = if draft {
          " · Draft tested; save to keep these changes"
        } else {
          ""
        }
        status(title + " · " + http(result) + note)
      }
      nil()
    }
    if truth(p) {
      chain(invoke("loadFrameworks", []), done)
    } else {
      done(nil())
    }
  })
  call(tested, "catch", [
    arg(fn(err : Value) {
      if current() {
        call(global("Promise"), "reject", [err])
      } else {
        nil()
      }
    }),
  ])
}
