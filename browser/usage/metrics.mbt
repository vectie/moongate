///|
fn stack(id : String, rows : Value, keys : Value) -> Unit {
  let panel = node(id)
  if absent(panel) {
    return
  }
  panel.set_with_string("innerHTML", "")
  if size(rows) == 0 {
    panel.set_with_string(
      "innerHTML",
      (
        $|<div class="row-card"><strong>No data yet</strong><small>Send an AI request through MoonGate to populate this panel.</small></div>
      ),
    )
    return
  }
  for i in 0..<size(rows).min(8) {
    let row = at(rows, i)
    let name = text(invoke("firstString", [row, keys]))
    let items = []
    if id == "provider-usage" {
      let source = fallback(
        get(row, "billingRequests"),
        record([("unknown", get(row, "requestCount"))]),
      )
      each(call(global("Object"), "entries", [source]), fn(pair) {
        let count = at(pair, 1)
        if num(count) > 0 {
          items.push(billing(at(pair, 0)) + ": " + compact(count))
        }
      })
    }
    let charges = if items.is_empty() {
      ""
    } else {
      "<small>" + esc(items.join(" · ")) + "</small>"
    }
    let n = num(
      first(row, ["requests", "requestCount", "totalRequests", "count"], arg(0)),
    )
    let div = create("div")
    div.set_with_string("className", "row-card")
    let title = if id == "app-usage" && name == "openclaw" {
      label("Moon apps (shared)")
    } else {
      name
    }
    let noun = html(if n == 1 { "request" } else { "requests" })
    div.set_with_string(
      "innerHTML",
      (
        $|<div><strong>\{content(arg(title))}</strong><small>\{compact(arg(n))} \{noun}</small>\{charges}</div>
        $|<strong>\{html(estimate_summary(row))}</strong>
      ),
    )
    append(panel, div)
  }
}

///|
fn stack_error(id : String, message : Value) -> Unit {
  let panel = node(id)
  if !absent(panel) {
    panel.set_with_string(
      "innerHTML",
      (
        $|<div class="row-card"><strong>Unavailable</strong><small>\{esc(text(message))}</small></div>
      ),
    )
  }
}

///|
fn params(extra : Value) -> Value {
  let app = field(node("usage-app"), "value")
  let range = text(fallback(get(node("usage-range"), "value"), arg("604800")))
  let data = copy(extra)
  if app != "" {
    data.set_with_string("appType", app)
  }
  if range != "all" {
    let end = now()
    data.set_with_string("endDate", end)
    data.set_with_string("startDate", end - number(arg(range)))
  }
  data
}

///|
fn trend_label(value : Value) -> String {
  if !truth(value) {
    return "-"
  }
  let raw = arg(string(value))
  let d = date(raw)
  if !finite(call(d, "getTime", [])) {
    return text(call(raw, "slice", [arg(0), arg(10)]))
  }
  text(
    call(d, "toLocaleDateString", [
      locale(),
      record([("month", arg("numeric")), ("day", arg("numeric"))]),
    ]),
  )
}

///|
fn trends(rows : Value) -> Unit {
  let panel = node("usage-trends")
  if absent(panel) {
    return
  }
  panel.set_with_string("innerHTML", "")
  if size(rows) == 0 {
    panel.set_with_string("textContent", label("No data yet"))
    return
  }
  let visible = call(rows, "slice", [arg(-36)])
  let tokens = fn(row : Value) {
    num(first(row, ["totalTokens", "tokens"], arg(0)))
  }
  let mut maximum = 1.0
  each(visible, fn(row) { maximum = maximum.max(tokens(row)) })
  each(visible, fn(row) {
    let n = tokens(row)
    let height = if n > 0 {
      number(call(global("Math"), "round", [arg(n / maximum * 118.0)]))
      .to_int()
      .max(1)
    } else {
      0
    }
    let value = trend_label(first(row, ["date", "timestamp", "bucket"], nil()))
    let bar = create("div")
    let title = value + ": " + compact(arg(n)) + " " + label("Tokens")
    bar.set_with_string("className", "trend-bar")
    bar.set_with_string("title", title)
    if has(bar, "setAttribute") {
      ignore(call(bar, "setAttribute", [arg("aria-label"), arg(title)]))
    }
    bar.set_with_string(
      "innerHTML",
      (
        $|<span style="height:\{height}px"></span><small>\{esc(value)}</small>
      ),
    )
    append(panel, bar)
  })
}

///|
fn estimate_summary(summary : Value) -> String {
  let total = number(
    first(
      summary,
      ["totalRequests", "requestCount", "requests", "count"],
      arg(0),
    ),
  )
  let count = get(summary, "estimatedRequests")
  let cost = first(
    summary,
    ["totalCostUsd", "totalCost", "costUsd", "cost"],
    nil(),
  )
  if absent(cost) || (total != 0 && same(count, arg(0))) {
    return label("Unavailable")
  }
  let coverage = if !absent(count) && number(count) < total {
    " (" + string(count) + "/" + string(arg(total)) + ")"
  } else {
    ""
  }
  text(invoke("money", [cost])) + coverage
}

///|
fn totals(summary : Value, stats : Value) -> Unit {
  let n = first(
    summary,
    ["totalRequests", "requests", "requestCount"],
    first(stats, ["total_requests", "totalRequests"], arg(0)),
  )
  update("request-total", compact(n))
  update("cost-total", estimate_summary(summary))
}

///|
fn metrics(summary : Value) -> Unit {
  let tokens = num(get(summary, "totalInputTokens")) +
    num(get(summary, "totalOutputTokens"))
  let n = first(summary, ["realTotalTokens", "totalTokens"], arg(tokens))
  update(
    "usage-filter-requests",
    compact(first(summary, ["totalRequests", "requests"], arg(0))),
  )
  update("usage-filter-cost", estimate_summary(summary))
  update("usage-filter-tokens", compact(n))
  update(
    "usage-filter-cache",
    text(invoke("percent", [first(summary, ["cacheHitRate"], arg(0))])),
  )
}

///|
fn load_metrics() -> Value {
  let generation = increment("usageLoadGeneration")
  let parameters = params(nil())
  let jobs = array()
  for
    route in [
      "usageSummary", "usageTrends", "providerStats", "modelStats", "usageByApp",
    ] {
    push(jobs, invoke("safeGetJson", [url(route, parameters)]))
  }
  chain(call(global("Promise"), "all", [jobs]), fn(probes) {
    if generation != integer(global("usageLoadGeneration")) {
      return record([
        ("warningCount", arg(0)),
        ("recentRequestCount", arg(0)),
        ("stale", arg(true)),
      ])
    }
    let warnings = some(probes, p => !has(p, "ok"))
    let result = at(probes, 0)
    let summary = if has(result, "ok") { get(result, "data") } else { obj() }
    let empty = !warnings &&
      same(first(summary, ["totalRequests", "requests"], nil()), arg(0))
    if !absent(node("usage-empty")) {
      node("usage-empty").set_with_string("hidden", !empty)
    }
    if has(result, "ok") {
      metrics(summary)
    } else {
      for key in ["requests", "cost", "tokens", "cache"] {
        update("usage-filter-" + key, "Unavailable")
      }
    }
    let render = fn(
      i : Int32,
      id : String,
      keys : FixedArray[String],
      names : FixedArray[String],
    ) {
      let probe = at(probes, i)
      if !has(probe, "ok") {
        stack_error(id, get(probe, "error"))
        return
      }
      let rows = invoke("arrayFrom", [get(probe, "data"), arg(keys)])
      if i == 1 {
        trends(rows)
      } else if i == 4 {
        let apps = map(rows, fn(row) {
          call(global("Object"), "assign", [obj(), row, get(row, "summary")])
        })
        let visible = if has(parameters, "appType") {
          filter(apps, row => {
            same(
              invoke("firstString", [row, arg(names)]),
              get(parameters, "appType"),
            )
          })
        } else {
          apps
        }
        stack(id, visible, arg(names))
      } else {
        stack(id, rows, arg(names))
      }
    }
    render(4, "app-usage", ["apps", "items", "data"], ["appType", "app", "name"])
    render(1, "usage-trends", ["data", "items", "trends"], [])
    render(2, "provider-usage", ["providers", "items", "data"], [
      "providerName", "providerId", "name",
    ])
    render(3, "filtered-model-usage", ["models", "items", "data"], [
      "model", "modelId", "name",
    ])
    record([("warningCount", arg(if warnings { 1 } else { 0 }))])
  })
}
