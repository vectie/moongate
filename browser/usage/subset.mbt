///|
fn search() -> String {
  text(global("requestSubsetSearch"))
}

///|
fn filtered() -> Value {
  let term = lower(search().trim().to_owned())
  if term == "" {
    return collection()
  }
  filter(collection(), fn(entry) {
    let note = lookup(notes(), get(entry, "id"))
    lower(text(note)).contains(term) ||
    some(get(entry, "fields"), pair => lower(text(at(pair, 1))).contains(term))
  })
}

///|
fn mount_subset() -> Value {
  let section = child(get(ui(), "subsetHost"), "fieldset", id="subset")
  describe(section, "legend", "Find observations and save a focused subset")
  describe(
    section, "p", "Search only the kept metadata and per-request notes below. Search hides rows, never changes your selection. A subset is a partial investigation, not complete usage or billing evidence. Notes are unverified and are not automatically redacted; inspect before sharing.",
  )
  let wrapper = child(
    section,
    "label",
    title="Search kept metadata and request notes (literal text) ",
  )
  let search = control(wrapper, "subset-search", "search")
  let render = fn() {
    render_subset()
    render_list()
  }
  @dom.listen(search, "input", fn() {
    set("requestSubsetSearch", get(search, "value"))
    render()
  })
  let reset = button(section, "subset-show-all", "Show all kept observations", fn() {
    set("requestSubsetSearch", arg(""))
    render()
  })
  let select = button(
    section,
    "subset-select-visible",
    "Add visible observations to subset",
    fn() {
      each(filtered(), entry => {
        ignore(call(subset(), "add", [get(entry, "id")]))
      })
      render()
    },
  )
  let clear = button(section, "subset-clear", "Clear subset selection", fn() {
    ignore(call(subset(), "clear", []))
    render()
  })
  let label = child(
    section,
    "label",
    title="Include the entire investigation summary (may mention unselected requests) ",
  )
  let checkbox = control(label, "subset-summary", "checkbox")
  @dom.listen(checkbox, "change", fn() {
    set(
      "requestSubsetIncludeSummary",
      arg(has(checkbox, "checked") && overview() != ""),
    )
    render_subset()
  })
  let preview = status_node(section, "pre", "subset-preview")
  let save = button(section, "subset-save", "Save subset review JSON", fn() {
    download_review(true)
  })
  record([
    ("section", section),
    ("search", search),
    ("reset", reset),
    ("select", select),
    ("clear", clear),
    ("includeSummary", checkbox),
    ("preview", preview),
    ("save", save),
  ])
}

///|
fn render_subset() -> Unit {
  if absent(ui()) {
    return
  }
  if absent(global("requestSubsetUI")) {
    set("requestSubsetUI", mount_subset())
  }
  each(call(global("Array"), "from", [subset()]), fn(id) {
    if !exists(collection(), id) {
      ignore(call(subset(), "delete", [id]))
    }
  })
  let selected = filter(collection(), entry => {
    contains(subset(), get(entry, "id"))
  })
  let visible = filtered()
  let n = size(collection())
  let count = size(selected)
  let hidden = size(
    filter(selected, entry => !truth(call(visible, "includes", [entry]))),
  )
  if overview() == "" {
    set("requestSubsetIncludeSummary", arg(false))
  }
  let panel = global("requestSubsetUI")
  if field(get(panel, "search"), "value") != search() {
    set_input(panel, "search", search())
  }
  disabled(panel, "reset", search() == "")
  disabled(
    panel,
    "select",
    !some(visible, entry => !contains(subset(), get(entry, "id"))),
  )
  disabled(panel, "clear", count == 0)
  disabled(panel, "save", count == 0)
  let included = truth(global("requestSubsetIncludeSummary"))
  checked(panel, "includeSummary", included)
  disabled(panel, "includeSummary", overview() == "")
  let summary = if included { "included in full" } else { "omitted" }
  let num_notes = size(
    filter(selected, entry => contains(notes(), get(entry, "id"))),
  )
  let lines = [
    "\{size(visible)} of \{n} kept observations visible.",
    "Partial investigation export: \{count} of \{n} kept observations selected; \{hidden} selected observations hidden by search.",
    "\{num_notes} selected request notes included. Investigation summary \{summary}.",
    "Only comparison IDs contained in the subset will be retained. Full-review JSON, collection CSV and investigation report still include the whole collection.",
    "Selected request IDs (collection order):",
  ]
  each(selected, entry => lines.push(stringify(get(entry, "id"))))
  display(panel, "preview", lines.join("\n"))
}
