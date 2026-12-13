///|
const PageSize = 12

///|
fn init_app() -> Unit {
  let el = request("app")
  if !absent(el) {
    el.set_with_string(
      "innerHTML",
      invoke("scopeOptions", [record([("all", arg(true))])]),
    )
  }
}

///|
fn read_query() -> Value {
  let status = input("status").trim()
  if !status.is_empty() &&
    (
      status.length() != 3 ||
      !status.iter().all(c => c >= '0' && c <= '9') ||
      status.code_unit_at(0) < 49 ||
      status.code_unit_at(0) > 53
    ) {
    abort("Enter an HTTP status from 100 to 599, or leave it blank.")
  }
  let range = text(fallback(arg(input("range")), arg("604800")))
  if !["86400", "604800", "2592000", "all"].contains(range) {
    abort("Choose a time range.")
  }
  let end = now()
  let provider = match input("match") {
    "id" => "relatedProviderId"
    "actual" => "providerName"
    _ => "relatedProvider"
  }
  let q = record([
    ("appType", arg(input("app"))),
    (provider, arg(input("provider").trim().to_owned())),
    ("model", arg(input("model").trim().to_owned())),
    ("statusCode", arg(status.to_owned())),
  ])
  if range != "all" {
    q.set_with_string("startDate", end - number(arg(range)))
  }
  q.set_with_string("endDate", end)
  q
}

///|
fn description(q : Value) -> String {
  if !truth(q) {
    return "No applied query"
  }
  let kind = label(
    if !absent(get(q, "relatedProviderId")) {
      "Exact provider ID"
    } else if !absent(get(q, "relatedProvider")) {
      "Related requests"
    } else {
      "Sent to"
    },
  )
  let start = if absent(get(q, "startDate")) {
    "earliest retained"
  } else {
    request_time(get(q, "startDate"))
  }
  "App: " +
  first_text(q, ["appType"], "all") +
  "; " +
  kind +
  ": " +
  first_text(q, ["relatedProviderId", "relatedProvider", "providerName"], "any") +
  "; model contains: " +
  first_text(q, ["model"], "any") +
  "; status: " +
  first_text(q, ["statusCode"], "any") +
  "; UTC interval: " +
  start +
  " through " +
  request_time(get(q, "endDate"))
}

///|
fn controls() -> Unit {
  render_collection()
  let snap = snapshot()
  let single = page() == 0 && (!truth(snap) || num(get(snap, "total")) <= 12)
  for id in ["prev", "next"] {
    hide(id, single)
  }
  hide("retry", truth(snap) && single)
  hide("page-summary", truth(snap) && single && !has(snap, "total"))
  let disable = fn(id : String, disabled : Bool) {
    let el = request(id)
    if !absent(el) {
      el.set_with_string("disabled", disabled)
    }
  }
  disable("prev", loading() || page() == 0)
  disable(
    "next",
    loading() ||
    !truth(snap) ||
    (num(get(snap, "page")) + 1) * 12 >= num(get(snap, "total")),
  )
  disable("retry", loading())
  disable("latest", loading())
  disable("export-page", loading() || size(get(snap, "rows")) == 0)
  disable("export-detail", busy() || !truth(selected()))
  disable("detail-retry", busy() || !truth(global("requestSelectedId")))
}

///|
fn clear_selection() -> Unit {
  ignore(increment("requestDetailGeneration"))
  set("requestSelectedId", arg(""))
  set("requestSelectedDetail", nil())
  set("requestDetailObservedAt", nil())
  set("requestDetailLoading", arg(false))
  render_detail(nil(), nil())
}

///|
fn hint(row : Value, visible : String, term : Value) -> String {
  let needle = lower(text(term))
  if needle == "" || lower(visible).contains(needle) {
    return ""
  }
  for
    (title, name) in [
      ("Requested model", get(row, "requestModel")),
      ("Reported model", get(trace(row), "reportedModel")),
      ("Model", get(row, "model")),
    ] {
    if lower(text(name)).contains(needle) {
      return "<small>" + html(title) + ": " + content(name) + "</small>"
    }
  }
  ""
}

///|
fn render_log(row : Value) -> Value {
  let div = create("div")
  div.set_with_string("className", "log-item")
  let refused = unsent(row)
  let model = first_text(
    trace(row),
    ["sentModel"],
    request_value(get(row, "model")),
  )
  let earlier = []
  each(attempts(row), fn(a) {
    let status = if has(a, "status") {
      arg("HTTP " + string(get(a, "status")))
    } else {
      nil()
    }
    earlier.push(join([get(a, "providerId"), status], " "))
  })
  let outcome = field(trace(row), "outcome")
  let failed = truth(refused) ||
    number(get(row, "statusCode")) >= 400 ||
    ["missing_terminal", "incomplete", "upstream_error"].contains(outcome) ||
    (
      has(row, "errorMessage") &&
      outcome != "cancelled" &&
      field(row, "errorMessage") != "cancelled"
    )
  let app = if field(row, "appType") == "openclaw" {
    label("Moon apps (shared)")
  } else {
    request_value(get(row, "appType"))
  }
  let provider = content(
    fallback(get(refused, "name"), arg(request_value(get(row, "providerName")))),
  )
  let prior = if earlier.is_empty() {
    ""
  } else {
    (
      $|<small class="route-issue">\{html("Previous attempts")}: \{content(arg(earlier.join(" → ")))}</small>
    )
  }
  let issue = if failed {
    (
      $|<small class="route-issue">\{html(advice(row))} <button class="text-action" data-review-scope="\{esc(field(row,"appType"))}">\{html("Review connection")}</button></small>
    )
  } else {
    ""
  }
  let state = [
    local_time(get(row, "createdAt")),
    app,
    "HTTP " + request_value(get(row, "statusCode")),
    result(row),
  ].join(" · ")
  let cost = if truth(refused) {
    ""
  } else {
    let duration = request_value(first(row, ["durationMs", "latencyMs"], nil()))
    "<small>" +
    esc(
      label("Estimated cost USD") +
      ": " +
      label(estimate(row)) +
      " · " +
      label("Duration ms") +
      ": " +
      label(duration),
    ) +
    "</small>"
  }
  div.set_with_string(
    "innerHTML",
    (
      $|<strong>\{provider} · \{content(arg(model))}</strong>
      $|\{hint(row,model,get(query(),"model"))}\{prior}\{issue}
      $|<small>\{esc(state)}</small>\{cost}
      $|<button type="button" data-request-id="\{esc(field(row,"requestId"))}">\{html("Details")}</button>
    ),
  )
  div
}

///|
fn render_logs(data : Value) -> Unit {
  let panel = request("log")
  if absent(panel) {
    return
  }
  panel.set_with_string("innerHTML", "")
  let rows = get(data, "data")
  let n = size(rows)
  if n == 0 {
    let message = if has(data, "page") {
      "Change filters, go back a page, or apply again to refresh the time interval."
    } else {
      "Send a message from your app or change the filters."
    }
    panel.set_with_string(
      "innerHTML",
      (
        $|<div class="log-item"><strong>\{html("No retained requests on this page")}</strong><small>\{html(message)}</small></div>
      ),
    )
  }
  each(rows, row => append(panel, render_log(row)))
  let current = integer(get(data, "page"))
  let start = if n == 0 { 0 } else { current * PageSize + 1 }
  let end = if n == 0 { 0 } else { current * PageSize + n }
  let total = get(data, "total")
  let api = get(global("window"), "MoonSuiteI18n")
  let params = record([
    ("start", arg(start)),
    ("end", arg(end)),
    ("total", total),
    ("page", arg(current + 1)),
  ])
  let translated = if has(api, "message") {
    call(api, "message", [arg("requests.page"), params])
  } else {
    nil()
  }
  let title = if truth(translated) {
    text(translated)
  } else {
    "Showing \{start}–\{end} of \{string(total)} retained requests · Page \{current+1}"
  }
  update(
    "request-page-summary",
    title + " · " + label("As of") + " " + local_time(get(query(), "endDate")),
  )
}
