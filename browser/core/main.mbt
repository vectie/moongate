///|
fn main {
  let root = @js.globalThis
  root.set_with_string("attachDivider", attach_divider)
  root.set_with_string("frameworkRows", js_array())
  root.set_with_string("requestQuery", nil())
  root.set_with_string("requestPage", 0)
  root.set_with_string("requestSelectedId", "")
  root.set_with_string("readinessState", obj())
  root.set_with_string("localRouteErrors", local_route_errors())
  root.set_with_string(
    "endpoints",
    read_shell_json("moongate-endpoints", obj()),
  )
  root.set_with_string("readinessCards", read_readiness_cards())
  root.set_with_string("frameworkApps", read_framework_apps())
  root.set_with_string("controlTokenPromise", nil())
  for name in ["sharedReads", "providerTestResults"] {
    let args : FixedArray[Value] = []
    let cache : Value = global("Map").new(args)
    root.set_with_string(name, cache)
  }
  root.set_with_string("$", by_id)
  root.set_with_string("text", set_text)
  root.set_with_string("readShellJson", read_shell_json)
  root.set_with_string("readReadinessCards", read_readiness_cards)
  root.set_with_string("readFrameworkApps", read_framework_apps)
  root.set_with_string("providerScopes", provider_scopes)
  root.set_with_string("scopeOptions", scope_options)
  root.set_with_string("acquireControlToken", acquire_control_token)
  root.set_with_string("controlJson", control_json)
  root.set_with_string("getJson", get_json)
  root.set_with_string("postJson", post_json)
  root.set_with_string("deleteJson", delete_json)
  root.set_with_string("safeGetJson", safe_get_json)
  root.set_with_string("sharedGetJson", shared_get_json)
  root.set_with_string("invalidateSharedReads", invalidate_shared_reads)
  root.set_with_string("uiLabel", ui_label)
  root.set_with_string("content", content)
  root.set_with_string("actionIcon", action_icon)
  root.set_with_string("endpoint", endpoint)
  root.set_with_string("number", number)
  root.set_with_string("money", money)
  root.set_with_string("compact", compact)
  root.set_with_string("percent", percent)
  root.set_with_string("arrayFrom", array_from)
  root.set_with_string("objectRows", object_rows)
  root.set_with_string("recordCount", record_count)
  root.set_with_string("firstString", first_string)
  root.set_with_string("stateClass", state_class)
  root.set_with_string("stateText", state_text)
  root.set_with_string("escapeHtml", escape_html)
}
