///|
fn comparison_number(value : Value, kind : String) -> Value {
  // Only canonical decimal counters are exact. Cost and time deltas omit
  // ambiguous zeros because the service also uses zero when data is missing.
  let expression = if kind == "count" {
    "^(?:0|[1-9]\\d*)$"
  } else {
    "^(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$"
  }
  let pattern : Value = global("RegExp").new([expression])
  if !truth(call(pattern, "test", [value])) {
    return nil()
  }
  let n = number(value)
  if !finite(arg(n)) ||
    n < 0 ||
    n > 9007199254740991.0 ||
    (kind == "count" && !whole(arg(n))) ||
    (kind != "count" && n == 0) {
    return nil()
  }
  arg(n)
}

///|
fn comparison_rows(a : Value, b : Value) -> Value {
  let right : Value = global("Map").new([get(b, "fields")])
  map(get(a, "fields"), fn(pair) {
    let name = at(pair, 0)
    let before = at(pair, 1)
    let after = if contains(right, name) {
      lookup(right, name)
    } else {
      arg(Unknown)
    }
    let kind = match text(name) {
      "Estimated cost USD" => "estimate"
      "Input tokens"
      | "Output tokens"
      | "Cache read tokens"
      | "Cache write tokens" => "count"
      "Latency ms" | "First token ms" | "Duration ms" => "timing"
      _ => ""
    }
    let first = if kind == "" { nil() } else { comparison_number(before, kind) }
    let second = if kind == "" { nil() } else { comparison_number(after, kind) }
    let unavailable = text(before) == Unknown ||
      text(after) == Unknown ||
      (kind != "" && (absent(first) || absent(second)))
    let state = if unavailable {
      "Not comparable"
    } else if same(before, after) {
      "Same displayed value"
    } else {
      "Different displayed value"
    }
    let delta = if kind == "" {
      "Not a numeric measure"
    } else if unavailable {
      Unknown
    } else {
      let diff = number(second) - number(first)
      let formatted = if kind == "count" {
        string(arg(diff))
      } else {
        string(arg(number(call(arg(diff), "toPrecision", [arg(12)]))))
      }
      let units = match kind {
        "estimate" => " USD estimated (approx.)"
        "timing" => " ms (approx.)"
        _ => " tokens"
      }
      (if diff > 0 { "+" } else { "" }) + formatted + units
    }
    record([
      ("label", name),
      ("before", before),
      ("after", after),
      ("state", arg(state)),
      ("delta", arg(delta)),
    ])
  })
}

///|
fn mount_comparison() -> Value {
  let section = child(get(ui(), "section"), "section", id="comparison")
  describe(section, "h3", "Compare two kept requests")
  describe(
    section, "p", "Choose a baseline and candidate from your kept observations. Differences describe recorded metadata only. These may be unrelated requests with different workloads or outcomes; they do not establish a cause, benchmark, savings or provider charges. Zero cost/timing remains ambiguous.",
  )
  let controls = child(section, "div")
  controls.set_with_string("className", "request-filters")
  let select = fn(id : String, title : String, key : String) {
    let wrapper = child(controls, "label", title~)
    let node = child(wrapper, "select", id~)
    @dom.listen(node, "change", fn() {
      set(key, get(node, "value"))
      render_comparison()
    })
    node
  }
  let left = select(
    "compare-baseline", "Baseline request", "requestComparisonBaseline",
  )
  let right = select(
    "compare-candidate", "Candidate request", "requestComparisonCandidate",
  )
  let swap = button(controls, "compare-swap", "Swap baseline and candidate", fn() {
    let old = baseline()
    set("requestComparisonBaseline", candidate())
    set("requestComparisonCandidate", old)
    render_comparison()
  })
  let clear = button(controls, "compare-clear", "Clear comparison choices", fn() {
    set("requestComparisonBaseline", arg(""))
    set("requestComparisonCandidate", arg(""))
    render_comparison()
  })
  let label = child(section, "label")
  let checkbox = control(label, "compare-differences", "checkbox")
  @dom.listen(checkbox, "change", fn() {
    set("requestComparisonDifferencesOnly", get(checkbox, "checked"))
    render_comparison()
  })
  describe(label, "span", "Show only differences and unavailable fields")
  let status = status_node(section, "p", "compare-status")
  let context = child(section, "pre", id="compare-context")
  let wrap = child(section, "div")
  wrap.set_with_string("className", "table-wrap")
  let table = child(wrap, "table", id="compare-table")
  describe(
    table, "caption", "Kept metadata; numeric deltas are candidate minus baseline, arithmetic only",
  )
  let header = child(child(table, "thead"), "tr")
  for
    title in ["Field", "Baseline", "Candidate", "Comparison", "Recorded delta"] {
    child(header, "th", title~).set_with_string("scope", "col")
  }
  let body = child(table, "tbody")
  record([
    ("section", section),
    ("baseline", left),
    ("candidate", right),
    ("swap", swap),
    ("clear", clear),
    ("differences", checkbox),
    ("status", status),
    ("context", context),
    ("body", body),
    ("table", table),
  ])
}

///|
fn options(el : Value, time : Bool) -> Unit {
  el.set_with_string("innerHTML", "")
  child(el, "option", title="Choose a kept request").set_with_string(
    "value", "",
  )
  each(collection(), fn(entry) {
    let title = field(entry, "id") +
      (if time { " · observed " + field(entry, "observedAt") } else { "" })
    child(el, "option", title~).set_with_string("value", get(entry, "id"))
  })
}

///|
fn chosen(id : Value) -> Value {
  find(collection(), entry => same(get(entry, "id"), id))
}

///|
fn comparable(row : Value) -> Bool {
  !differences() || field(row, "state") != "Same displayed value"
}

///|
fn render_comparison() -> Unit {
  if absent(ui()) {
    return
  }
  if absent(global("requestComparisonUI")) {
    set("requestComparisonUI", mount_comparison())
  }
  let panel = global("requestComparisonUI")
  checked(panel, "differences", differences())
  for
    (id, key) in [
      ("baseline", "requestComparisonBaseline"),
      ("candidate", "requestComparisonCandidate"),
    ] {
    if !exists(collection(), global(key)) {
      set(key, arg(""))
    }
    options(get(panel, id), true)
    set_input(panel, id, text(global(key)))
    disabled(panel, id, size(collection()) == 0)
  }
  let a = chosen(baseline())
  let b = chosen(candidate())
  let invalid = absent(a) || absent(b) || same(a, b)
  disabled(panel, "clear", absent(a) && absent(b))
  disabled(panel, "swap", invalid)
  let body = get(panel, "body")
  body.set_with_string("innerHTML", "")
  display(panel, "context", "")
  if invalid {
    display(
      panel,
      "status",
      if truth(a) && same(a, b) {
        "Choose two different kept request IDs. A request cannot be compared with itself."
      } else {
        "Keep two requests using Details and Keep selected metadata, then choose a baseline and candidate."
      },
    )
    return
  }
  let context = fn(name : String, entry : Value) {
    name +
    ": " +
    field(entry, "id") +
    "\nObserved UTC: " +
    field(entry, "observedAt") +
    "\nSource page: " +
    page_of(entry) +
    "\n" +
    field(entry, "query") +
    "\nSource: " +
    source(entry)
  }
  display(
    panel,
    "context",
    context("Baseline", a) + "\n\n" + context("Candidate", b),
  )
  let rows = comparison_rows(a, b)
  let changed = size(
    filter(rows, r => field(r, "state") == "Different displayed value"),
  )
  let unavailable = size(
    filter(rows, r => field(r, "state") == "Not comparable"),
  )
  let identical = size(rows) - changed - unavailable
  let title = if differences() {
    "Identical fields are hidden."
  } else {
    "All fields are shown."
  }
  display(
    panel,
    "status",
    "\{changed} differing displayed fields; \{unavailable} unavailable or ambiguous; \{identical} identical displayed fields. \{title} Comparison uses kept observations, not a live refresh.",
  )
  each(filter(rows, comparable), fn(row) {
    let tr = child(body, "tr")
    child(tr, "th", title=field(row, "label")).set_with_string("scope", "row")
    for key in ["before", "after", "state", "delta"] {
      describe(tr, "td", field(row, key))
    }
  })
}
