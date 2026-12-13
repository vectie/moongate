///|
fn ui() -> Value {
  global("requestCollectionUI")
}

///|
fn make(tag : String, title~ : String = "", id~ : String = "") -> Value {
  let el = create(tag)
  if title != "" {
    el.set_with_string("textContent", title)
  }
  if id != "" {
    el.set_with_string("id", "request-" + id)
  }
  el
}

///|
fn child(
  parent : Value,
  tag : String,
  title~ : String = "",
  id~ : String = "",
) -> Value {
  let el = make(tag, title~, id~)
  append(parent, el)
  el
}

///|
fn describe(parent : Value, tag : String, title : String) -> Unit {
  ignore(child(parent, tag, title~))
}

///|
fn attribute(el : Value, key : String, value : String) -> Unit {
  if has(el, "setAttribute") {
    ignore(call(el, "setAttribute", [arg(key), arg(value)]))
  }
}

///|
fn status_node(parent : Value, tag : String, id : String) -> Value {
  let el = child(parent, tag, id~)
  attribute(el, "role", "status")
  el
}

///|
fn[T] button(
  parent : Value,
  id : String,
  title : String,
  action : () -> T,
) -> Value {
  let el = child(parent, "button", id~, title~)
  el.set_with_string("type", "button")
  el.set_with_string("className", "button-secondary")
  ignore(call(el, "addEventListener", [arg("click"), arg(action)]))
  el
}

///|
fn control(parent : Value, id : String, kind : String) -> Value {
  let el = child(parent, "input", id~)
  el.set_with_string("type", kind)
  el
}

///|
fn disabled(ui : Value, key : String, state : Bool) -> Unit {
  get(ui, key).set_with_string("disabled", state)
}

///|
fn display(ui : Value, key : String, value : String) -> Unit {
  get(ui, key).set_with_string("textContent", value)
}

///|
fn set_input(ui : Value, key : String, value : String) -> Unit {
  get(ui, key).set_with_string("value", value)
}

///|
fn checked(ui : Value, key : String, state : Bool) -> Unit {
  get(ui, key).set_with_string("checked", state)
}

///|
fn mount_collection(host : Value) -> Value {
  let section = make("section", id="collection")
  describe(section, "h3", "Selected request observations")
  describe(
    section, "p", "Keep selected request metadata and notes. Save a review to resume after reload. Imported files and notes are unverified; inspect them before sharing.",
  )
  let keep_button = button(
    section, "collection-keep", "Keep selected metadata", keep,
  )
  let download = button(
    section, "collection-export", "Export selected collection CSV", download_collection,
  )
  let clear = button(
    section, "collection-clear", "Clear collection and notes", clear_collection,
  )
  let review = child(section, "fieldset")
  describe(review, "legend", "Save, reopen or combine investigations")
  let save = button(review, "review-save", "Save review JSON", fn() {
    download_review(false)
  })
  let label = child(review, "label", title="Choose saved review JSON")
  let picker = control(label, "review-picker", "file")
  picker.set_with_string("accept", ".json,application/json")
  let choose = fn(event : Value) {
    let target = get(event, "target")
    let file = get(get(target, "files"), "0")
    target.set_with_string("value", "")
    stage_review(file)
  }
  ignore(call(picker, "addEventListener", [arg("change"), arg(choose)]))
  let open = button(
    review, "review-open", "Open saved review (replace collection)", open_review,
  )
  let scope = child(
    review,
    "label",
    title="I confirm these reviews use the same gateway/request-ID namespace. File contents and origin are unverified.",
  )
  let confirm = control(scope, "review-merge-confirm", "checkbox")
  @dom.listen(confirm, "change", fn() {
    set("requestReviewMergeConfirmed", get(confirm, "checked"))
    render_merge()
  })
  let preview = status_node(review, "pre", "review-merge-preview")
  let merge = button(
    review, "review-merge", "Merge saved review into collection", merge_review,
  )
  let cancel = button(
    review, "review-cancel", "Cancel file choice", cancel_review,
  )
  let review_status = status_node(review, "p", "review-status")
  let status = status_node(section, "p", "collection-status")
  let subset_host = child(section, "div")
  let list = child(section, "div", id="collection-list")
  append(host, section)
  record([
    ("section", section),
    ("subsetHost", subset_host),
    ("keep", keep_button),
    ("download", download),
    ("clear", clear),
    ("status", status),
    ("list", list),
    ("saveReview", save),
    ("picker", picker),
    ("openReview", open),
    ("cancelReview", cancel),
    ("reviewStatus", review_status),
    ("mergeConfirm", confirm),
    ("mergeScope", scope),
    ("mergePreview", preview),
    ("mergeReview", merge),
  ])
}

///|
fn render_merge() -> Unit {
  if absent(ui()) {
    return
  }
  let plan = merge_plan()
  let confirmed = truth(global("requestReviewMergeConfirmed"))
  let errors = get(plan, "errors")
  let blocked = size(errors) > 0
  disabled(ui(), "mergeConfirm", absent(plan))
  checked(ui(), "mergeConfirm", confirmed)
  disabled(ui(), "mergeReview", absent(plan) || !confirmed || blocked)
  if absent(plan) {
    display(
      ui(),
      "mergePreview",
      "Choose a saved review to preview a merge. Current work stays unchanged until you merge.",
    )
    return
  }
  let added = integer(get(plan, "added"))
  let duplicates = integer(get(plan, "duplicates"))
  let count = integer(get(plan, "notesAdded"))
  let lines = [
    if blocked {
      "Merge blocked; nothing will change."
    } else {
      "Merge preview (nothing changed yet):"
    },
    "\{added} new observations; \{duplicates} matching IDs keep the current observation and capture context; \{count} new notes.",
    field(plan, "summaryAction"),
    "Current comparison choices stay selected; file comparison choices are not imported.",
  ]
  each(errors, error => lines.push(text(error)))
  if blocked {
    lines.push(
      "Inspect both original reviews. Resolve conflicting notes or remove a conflicting current observation only after saving it, then check this preview again. No conflict is silently overwritten.",
    )
  }
  lines.push("Resulting operator summary (unverified):")
  lines.push(
    first_text(get(plan, "annotations"), ["summary"], "No summary entered."),
  )
  display(ui(), "mergePreview", lines.join("\n"))
}

///|
fn render_collection() -> Unit {
  let host = request("investigation")
  if !has(host, "open") {
    return
  }
  if absent(ui()) {
    set("requestCollectionUI", mount_collection(host))
  }
  let panel = ui()
  let n = size(collection())
  let empty = n == 0 && overview() == ""
  disabled(
    panel,
    "keep",
    busy() || absent(selected()) || absent(global("requestDetailObservedAt")),
  )
  disabled(panel, "download", n == 0)
  disabled(panel, "saveReview", n == 0)
  disabled(panel, "clear", empty && !has(notes(), "size"))
  disabled(panel, "openReview", absent(pending()))
  get(panel, "keep").set_with_string("hidden", absent(selected()))
  for key in ["download", "saveReview", "clear", "status"] {
    get(panel, key).set_with_string("hidden", empty)
  }
  for
    key in [
      "openReview", "mergeScope", "mergePreview", "mergeReview", "cancelReview",
    ] {
    get(panel, key).set_with_string("hidden", absent(pending()))
  }
  display(panel, "reviewStatus", text(global("requestReviewMessage")))
  render_merge()
  display(
    panel,
    "status",
    "\{n} of 100 selected observations. " +
    text(global("requestCollectionMessage")),
  )
  render_subset()
  render_list()
  render_comparison()
  render_annotations()
  for
    (key, hidden) in [
      ("requestComparisonUI", n < 2),
      ("requestSubsetUI", n == 0),
      ("requestAnnotationUI", empty),
    ] {
    get(global(key), "section").set_with_string("hidden", hidden)
  }
}

///|
fn page_of(entry : Value) -> String {
  string(arg(number(get(entry, "page")) + 1))
}

///|
fn render_list() -> Unit {
  let list = get(ui(), "list")
  list.set_with_string("innerHTML", "")
  each(filtered(), fn(entry) {
    let id = get(entry, "id")
    let details = child(list, "details")
    let summary = child(
      details,
      "summary",
      title=text(id) +
        " · observed " +
        field(entry, "observedAt") +
        " · " +
        source(entry),
    )
    let lines = [
      "Source: " + source(entry),
      "Source page: " + page_of(entry),
      field(entry, "query"),
    ]
    each(get(entry, "fields"), pair => {
      lines.push(text(at(pair, 0)) + ": " + text(at(pair, 1)))
    })
    describe(details, "pre", lines.join("\n"))
    ignore(button(details, "", "Remove observation", fn() { remove(id) }))
    let choice = child(summary, "label", title=" Include in subset ")
    let checkbox = control(choice, "", "checkbox")
    checkbox.set_with_string("checked", contains(subset(), id))
    attribute(
      checkbox,
      "aria-label",
      "Include request " + text(id) + " in subset",
    )
    @dom.on(choice, "click", fn(e) {
      if has(e, "stopPropagation") {
        ignore(call(e, "stopPropagation", []))
      }
    })
    @dom.listen(checkbox, "change", fn() {
      ignore(
        call(
          subset(),
          if has(checkbox, "checked") {
            "add"
          } else {
            "delete"
          },
          [id],
        ),
      )
      render_subset()
    })
  })
}
