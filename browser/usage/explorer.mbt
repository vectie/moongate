///|
fn query_summary(q : Value) -> String {
  let mode = if has(q, "relatedProviderId") {
    "Exact provider ID"
  } else if has(q, "providerName") {
    "Sent to"
  } else {
    "Related requests"
  }
  let scope = if field(q, "appType") == "openclaw" {
    label("Moon apps (shared)")
  } else {
    field(q, "appType")
  }
  let interval = if absent(get(q, "startDate")) {
    label("All retained history")
  } else {
    local_time(get(q, "startDate")) + " – " + local_time(get(q, "endDate"))
  }
  let terms = []
  for
    (name, value) in [
      ("App", scope),
      (
        mode,
        first_text(
          q,
          ["relatedProviderId", "providerName", "relatedProvider"],
          "",
        ),
      ),
      ("Model contains", field(q, "model")),
      ("HTTP status", field(q, "statusCode")),
      ("Time range", interval),
    ] {
    if value != "" {
      terms.push(label(name) + ": " + value)
    }
  }
  terms.join(" · ")
}

///|
fn valid_page(data : Value, index : Int32) -> Bool {
  let rows = get(data, "data")
  let total = get(data, "total")
  list(rows) &&
  whole(total) &&
  number(total) >= 0 &&
  same(get(data, "page"), arg(index)) &&
  same(get(data, "pageSize"), arg(PageSize)) &&
  size(rows) <= PageSize &&
  (
    size(rows) == 0 ||
    (index * PageSize + size(rows)).to_double() <= number(total)
  ) &&
  !some(rows, row => field(row, "requestId").trim().is_empty())
}

///|
fn reset_log() -> Unit {
  let log = request("log")
  if !absent(log) {
    log.set_with_string("innerHTML", "")
  }
}

///|
fn summary(warning : Bool, n : Int32) -> Value {
  record([
    ("warningCount", arg(if warning { 1 } else { 0 })),
    ("recentRequestCount", arg(n)),
  ])
}

///|
/// The query and its UTC bounds stay fixed across pages and retries.
fn load_requests() -> Value {
  if !truth(query()) {
    set("requestQuery", read_query())
  }
  let generation = increment("requestLoadGeneration")
  let q = copy(query())
  let index = page()
  set("requestListLoading", arg(true))
  set("requestPageSnapshot", nil())
  clear_selection()
  update("request-query-summary", query_summary(q))
  update("request-page-summary", "Loading retained requests…")
  reset_log()
  update("request-feedback", "Loading…")
  hide("feedback", false)
  controls()
  let payload = copy(q)
  payload.set_with_string("page", index)
  payload.set_with_string("pageSize", PageSize)
  chain(invoke("safeGetJson", [url("usageLogs", payload)]), fn(probe) {
    if generation != integer(global("requestLoadGeneration")) {
      return record([("warningCount", arg(0)), ("stale", arg(true))])
    }
    set("requestListLoading", arg(false))
    let data = get(probe, "data")
    let valid = has(probe, "ok") && valid_page(data, index)
    let n = if valid {
      let rows = map(get(data, "data"), copy)
      set(
        "requestPageSnapshot",
        record([
          ("query", q),
          ("page", arg(index)),
          ("total", get(data, "total")),
          ("rows", rows),
        ]),
      )
      render_logs(data)
      update("request-feedback", "")
      hide("feedback", true)
      size(rows)
    } else {
      update("request-page-summary", "Retained requests unavailable")
      update(
        "request-feedback", "Could not load this page. Retry the page or change filters.",
      )
      reset_log()
      0
    }
    controls()
    ignore(
      invoke("mergeReadinessState", [record([("recentRequestCount", arg(n))])]),
    )
    summary(!valid, n)
  })
}

///|
fn ensure_requests() -> Value {
  if !truth(query()) {
    return load_requests()
  }
  resolve(
    summary(!truth(snapshot()) && !loading(), size(get(snapshot(), "rows"))),
  )
}

///|
fn extra_filters(opened : Bool) -> Unit {
  hide("extra", !opened)
  let q = query()
  let applied = has(q, "appType") ||
    has(q, "model") ||
    has(q, "statusCode") ||
    has(q, "relatedProviderId") ||
    has(q, "relatedProvider") ||
    has(q, "providerName") ||
    number(get(q, "endDate")) - number(get(q, "startDate")) != 604800
  hide("query-summary", opened || !truth(q) || !applied)
  ignore(
    call(request("more"), "setAttribute", [
      arg("aria-expanded"),
      arg(opened.to_string()),
    ]),
  )
}

///|
fn open_provider(scope : String, id : String) -> Unit {
  extra_filters(true)
  put("app", scope)
  put("match", "id")
  put("provider", id)
  put("range", "all")
  put("model", "")
  put("status", "")
  ignore(watch(apply_filters(false)))
  ignore(invoke("navigateToPage", [arg("requests")]))
}

///|
fn apply_filters(reset : Bool) -> Value {
  if reset {
    for key in ["app", "provider", "model", "status"] {
      put(key, "")
    }
    put("range", "604800")
    put("match", "related")
    if has(request("more"), "setAttribute") {
      extra_filters(false)
    }
  }
  let data = @js.Error_::wrap(read_query) catch {
    @js.Error_::Error_(error) => {
      update("request-feedback", field(error, "message"))
      hide("feedback", false)
      return resolve(nil())
    }
  }
  set("requestQuery", data)
  set("requestPage", arg(0))
  load_requests()
}

///|
fn change_page(delta : Int32) -> Value {
  if loading() || (delta != 1 && delta != -1) || (delta == -1 && page() == 0) {
    return resolve(nil())
  }
  if delta == 1 &&
    (
      !truth(snapshot()) ||
      ((page() + 1) * PageSize).to_double() >= num(get(snapshot(), "total"))
    ) {
    return resolve(nil())
  }
  set("requestPage", arg(page() + delta))
  load_requests()
}

///|
fn select_detail(id : String) -> Value {
  if loading() ||
    absent(snapshot()) ||
    !some(get(snapshot(), "rows"), r => field(r, "requestId") == id) {
    return resolve(nil())
  }
  let order = integer(global("requestLoadGeneration"))
  let generation = increment("requestDetailGeneration")
  set("requestSelectedId", arg(id))
  set("requestSelectedDetail", nil())
  set("requestDetailLoading", arg(true))
  render_detail(nil(), arg("Loading selected request…"))
  controls()
  let path = text(endpoint("requestDetail")) +
    "/" +
    text(invoke("encodeURIComponent", [arg(id)]))
  chain(invoke("safeGetJson", [arg(path)]), fn(probe) {
    if generation != integer(global("requestDetailGeneration")) ||
      order != integer(global("requestLoadGeneration")) {
      return nil()
    }
    set("requestDetailLoading", arg(false))
    let detail = get(probe, "data")
    if has(probe, "ok") && truth(detail) && field(detail, "requestId") == id {
      set("requestSelectedDetail", copy(detail))
      set(
        "requestDetailObservedAt",
        call(date(call(global("Date"), "now", [])), "toISOString", []),
      )
      render_detail(selected(), nil())
    } else {
      render_detail(
        nil(),
        arg(
          "Selected request unavailable. It may no longer be retained. Retry details or reload the page.",
        ),
      )
    }
    controls()
    nil()
  })
}
