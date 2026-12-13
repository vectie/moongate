///|
fn refresh() -> Value {
  ignore(invoke("invalidateSharedReads", []))
  invoke("refresh", [])
}

///|
fn change(id : String, disconnect : Bool) -> Value {
  if busy() {
    return reject("Wait for the binding plan to finish")
  }
  let row = get_row(id)
  guard !absent(row) else { return reject("Refresh the app list first") }
  let key = target(row)
  if some(plan(), p => {
      field(p, "target") == key && field(p, "status") == "uncertain"
    }) {
    return reject("Reconcile the uncertain change before changing this app")
  }
  let provider = text(invoke("selectedBindingProvider", [arg(id)]))
  if !disconnect && provider == "" {
    return reject("Choose a provider before connecting the app")
  }
  let choice = selector(id)
  let intent = mode(choice)
  let promote = !disconnect && intent == "promote"
  if !disconnect && has(get(choice, "preview"), "priority") && intent == "" {
    return reject(label("Choose what changes"))
  }
  let payload = record([("appType", arg(id))])
  let write = if disconnect {
    chain(invoke("deleteJson", [endpoint("appBinding"), payload]), fn(_) {
      let select = selector(id)
      if !absent(select) {
        select.set_with_string("value", "")
      }
      nil()
    })
  } else {
    payload.set_with_string("providerId", provider)
    if promote {
      payload.set_with_string("promote", true)
      payload.set_with_string("priorityOnly", get(choice, "sameDefault"))
      payload.set_with_string("preview", get(choice, "preview"))
    }
    invoke("postJson", [endpoint("appBinding"), payload])
  }
  chain(finally_do(write, refresh), fn(_) {
    ignore(call(global("bindingDrafts"), "delete", [arg(key)]))
    let current = get_row(id)
    let b = binding(current)
    let verified = if disconnect {
      !has(b, "bound") && !has(b, "managedBindingFound")
    } else {
      field(b, "bindingState") == "bound" &&
      field(b, "currentProviderId") == provider &&
      (!promote || field(b, "queueHead") == provider)
    }
    if absent(current) || has(current, "warning") || !verified {
      return reject(
        label("Could not verify the change. Check the app configuration."),
      )
    }
    invoke("showToast", [
      arg(
        label(
          if disconnect {
            "Disconnected"
          } else {
            "Configuration verified"
          },
        ),
      ),
    ])
  })
}

///|
fn resume_provider(id : String) -> Value {
  let row = get_row(id)
  let provider = field(binding(row), "currentProviderId")
  if provider == "" {
    return reject(label("Choose a default provider"))
  }
  let payload = record([
    ("appType", scope_of(row)),
    ("resumeProviderId", arg(provider)),
  ])
  let request = invoke("postJson", [endpoint("providerUpdate"), payload])
  let result = call(request, "catch", [
    arg(fn(err : Value) {
      if field(err, "message") == "provider_selection_changed" {
        reject(label("The default changed. Check the app connection."))
      } else {
        call(global("Promise"), "reject", [err])
      }
    }),
  ])
  finally_do(result, refresh)
}

///|
fn verify(id : String) -> Value {
  chain(invoke("loadSetupStatus", []), fn(_) {
    let row = get_row(id)
    if absent(row) || has(row, "warning") {
      return reject(label("Connection unavailable"))
    }
    let message = if field(binding(row), "bindingState") == "bound" {
      "Configuration verified"
    } else {
      "Not connected"
    }
    invoke("showToast", [arg(label(message))])
  })
}

///|
fn disable(target_node : Value, selector : String) -> Unit {
  each(call(target_node, "querySelectorAll", [arg(selector)]), fn(el) {
    el.set_with_string("disabled", true)
  })
}

///|
fn run_action(id : String, action : Value) -> Value {
  let active = global("bindingBusy")
  if truth(call(active, "has", [arg(id)])) {
    return resolve(nil())
  }
  ignore(call(active, "add", [arg(id)]))
  ignore(call(global("bindingErrors"), "delete", [arg(id)]))
  disable(
    global("document"),
    "[data-binding-row=\"\{id}\"] :is(button,select,input)",
  )
  let start = chain(resolve(nil()), fn(_) { action.apply([arg(id)]) })
  let result = call(start, "catch", [
    arg(fn(err : Value) {
      let message = fallback(get(err, "message"), invoke("String", [err]))
      ignore(call(global("bindingErrors"), "set", [arg(id), message]))
    }),
  ])
  finally_do(result, fn() {
    ignore(call(active, "delete", [arg(id)]))
    invoke("renderBindingRows", [rows()])
  })
}
