///|
fn note_id() -> Value {
  global("requestAnnotationId")
}

///|
fn change_annotation(kind : String, value : Value) -> Unit {
  let is_summary = kind == "summary"
  let summary = if is_summary { text(value) } else { overview() }
  let entries = copy_notes()
  if !is_summary {
    if !exists(collection(), note_id()) {
      return
    }
    if same(value, arg("")) {
      ignore(call(entries, "delete", [note_id()]))
    } else {
      ignore(call(entries, "set", [note_id(), value]))
    }
  }
  let panel = global("requestAnnotationUI")
  let limit = if is_summary { 8000 } else { 4000 }
  if !value.is_string() ||
    size(value) > limit ||
    bytes(stringify(note_document(collection(), summary, entries))) > NoteLimit {
    display(
      panel, "status", "That edit was not kept: use at most 4000 characters per note, 8000 for the summary, and 128 KiB total. Previous text is retained.",
    )
    if is_summary {
      set_input(panel, "summary", overview())
    } else {
      set_input(panel, "note", text(lookup(notes(), note_id())))
    }
    return
  }
  set("requestAnnotationSummary", arg(summary))
  set("requestAnnotationNotes", entries)
  disabled(
    ui(),
    "clear",
    size(collection()) == 0 && summary == "" && !has(entries, "size"),
  )
  render_merge()
  render_subset()
  if !is_summary && !search().trim().is_empty() {
    render_list()
  }
  display(
    panel, "status", "Text kept in this tab only. Save review JSON to keep it after reload. Operator annotations are unverified, not gateway facts.",
  )
}

///|
fn block(value : String) -> String {
  let normalized = value
    .replace_all(old="\r\n", new="\n")
    .replace_all(old="\r", new="\n")
  "  | " + normalized.replace_all(old="\n", new="\n  | ")
}

///|
fn investigation() -> Value {
  if size(collection()) == 0 {
    return nil()
  }
  let lines = [
    "MoonGate request investigation",
    Scope + ".",
    "Operator annotations below are unverified interpretations, not gateway facts, approval, or incident closure.",
    "Gateway metadata uses the existing allowlist; notes are user-written and are NOT automatically redacted. Inspect before sharing.",
    "Estimated costs are not settled charges; zero cost/timing may be unavailable. No request was replayed for this report.",
    "",
    "Operator-authored investigation summary (unverified):",
    block(if overview() == "" { "No summary entered." } else { overview() }),
    "",
  ]
  let item = fn(title : String, value : String) {
    lines.push(title + ":")
    lines.push(block(value))
  }
  each(collection(), fn(entry) {
    item("Kept observation", field(entry, "id"))
    item("Observation source", source(entry))
    item("Observed UTC", field(entry, "observedAt"))
    item("Source page", page_of(entry))
    item("Applied query", field(entry, "query"))
    each(get(entry, "fields"), pair => {
      item(text(at(pair, 0)), text(at(pair, 1)))
    })
    let note = lookup(notes(), get(entry, "id"))
    item(
      "Operator-authored note for this request (unverified)",
      text(fallback(note, arg("No note entered."))),
    )
    lines.push("")
  })
  let a = chosen(baseline())
  let b = chosen(candidate())
  if truth(a) && truth(b) && !same(a, b) {
    lines.push(
      "Comparison of kept observations (candidate minus baseline; no causal conclusion):",
    )
    item("Baseline", field(a, "id"))
    item("Candidate", field(b, "id"))
    lines.push(
      if differences() {
        "Identical displayed fields omitted."
      } else {
        "All displayed fields included."
      },
    )
    each(filter(comparison_rows(a, b), comparable), fn(row) {
      item(field(row, "label"), "Baseline: " + field(row, "before"))
      lines.push(block("Candidate: " + field(row, "after")))
      lines.push(block(field(row, "state")))
      lines.push(block(field(row, "delta")))
    })
  }
  arg(lines.join("\n") + "\n")
}

///|
fn download_investigation() -> Unit {
  download(investigation(), "text/plain", "moongate-request-investigation.txt")
}

///|
fn mount_annotations() -> Value {
  let section = child(get(ui(), "section"), "fieldset", id="annotations")
  describe(section, "legend", "Write investigation notes")
  describe(
    section, "p", "These are your unverified annotations, separate from recorded metadata. Notes are not automatically redacted. Do not enter credentials. Text stays in this tab until Save review JSON; inspect files before sharing.",
  )
  let area = fn(kind : String, id : String, title : String, max : Int32) {
    let el = child(child(section, "label", title~), "textarea", id~)
    el.set_with_string("rows", 4)
    el.set_with_string("maxLength", max)
    @dom.listen(el, "input", fn() { change_annotation(kind, get(el, "value")) })
    el
  }
  let summary = area(
    "summary", "investigation-summary", "Investigation summary (operator-authored)",
    8000,
  )
  let selected = child(
    child(section, "label", title="Kept request to annotate"),
    "select",
    id="note-id",
  )
  @dom.listen(selected, "change", fn() {
    set("requestAnnotationId", get(selected, "value"))
    render_annotations()
  })
  let note = area(
    "note", "note-text", "Note for the selected request (operator-authored)", 4000,
  )
  let download = button(
    section, "investigation-export", "Export investigation report", download_investigation,
  )
  let status = status_node(section, "p", "annotation-status")
  status.set_with_string(
    "textContent", "Save review JSON retains these notes for later editing. The report is a one-way readable export.",
  )
  record([
    ("section", section),
    ("summary", summary),
    ("selected", selected),
    ("note", note),
    ("download", download),
    ("status", status),
  ])
}

///|
fn render_annotations() -> Unit {
  if absent(ui()) {
    return
  }
  if absent(global("requestAnnotationUI")) {
    set("requestAnnotationUI", mount_annotations())
  }
  let panel = global("requestAnnotationUI")
  if !exists(collection(), note_id()) {
    set("requestAnnotationId", arg(""))
  }
  let ids = stringify(map(collection(), entry => get(entry, "id")))
  if field(panel, "optionIds") != ids {
    options(get(panel, "selected"), false)
    panel.set_with_string("optionIds", ids)
  }
  set_input(panel, "summary", overview())
  set_input(panel, "selected", text(note_id()))
  set_input(panel, "note", text(lookup(notes(), note_id())))
  disabled(panel, "note", !truth(note_id()))
  disabled(panel, "download", size(collection()) == 0)
}
