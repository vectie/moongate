///|
fn set_message(message : String) -> Unit {
  set("requestCollectionMessage", arg(message))
  render_collection()
}

///|
fn keep() -> Bool {
  let observed = global("requestDetailObservedAt")
  if busy() || absent(snapshot()) || absent(selected()) || !truth(observed) {
    return false
  }
  let fields = pairs(safe(selected()))
  let id = get(selected(), "requestId")
  let prev = find(collection(), entry => same(get(entry, "id"), id))
  if truth(prev) {
    set_message(
      if stringify(get(prev, "fields")) == stringify(fields) {
        "This request is already kept. Its original observation and query are unchanged."
      } else {
        "This request now has different metadata. The kept observation is unchanged; inspect it, then remove it explicitly before keeping the new observation."
      },
    )
    return false
  }
  let item = record([
    ("id", id),
    ("fields", fields),
    ("observedAt", observed),
    ("page", get(snapshot(), "page")),
    ("query", arg(description(get(snapshot(), "query")))),
  ])
  if size(collection()) >= 100 ||
    bytes(stringify(call(collection(), "concat", [item]))) > MetadataLimit {
    set_message(
      "Collection limit reached (100 requests or 2 MiB). Export and remove observations before keeping more.",
    )
    return false
  }
  push(collection(), item)
  set_message(
    "Selected metadata kept. Page and filter changes will not replace it. Export before reloading or closing this tab.",
  )
  true
}

///|
fn remove(id : Value) -> Unit {
  set(
    "requestCollection",
    filter(collection(), entry => !same(get(entry, "id"), id)),
  )
  for items in [notes(), subset()] {
    ignore(call(items, "delete", [id]))
  }
  if same(global("requestAnnotationId"), id) {
    set("requestAnnotationId", arg(""))
  }
  set_message(
    "Observation removed from this tab’s collection. Retained gateway records are unchanged.",
  )
}

///|
fn reset_subset() -> Unit {
  ignore(call(subset(), "clear", []))
  set("requestSubsetSearch", arg(""))
  set("requestSubsetIncludeSummary", arg(false))
}

///|
fn clear_collection() -> Unit {
  set("requestCollection", array())
  reset_subset()
  ignore(call(notes(), "clear", []))
  set("requestAnnotationSummary", arg(""))
  set("requestAnnotationId", arg(""))
  set_message(
    "Collection and operator notes cleared from this tab. Retained gateway records are unchanged.",
  )
}

///|
fn review_message(message : String) -> Unit {
  set("requestReviewMessage", arg(message))
}

///|
fn reset_pending() -> Int32 {
  let generation = increment("requestReviewGeneration")
  set("requestReviewPending", nil())
  set("requestReviewMergeConfirmed", arg(false))
  generation
}

///|
fn stage_review(file : Value) -> Value {
  let generation = reset_pending()
  review_message(
    if truth(file) {
      "Reading local review file… Your current collection is unchanged."
    } else {
      "No review selected. Your current collection is unchanged."
    },
  )
  render_collection()
  if !truth(file) {
    return resolve(nil())
  }
  let length = get(file, "size")
  if !whole(length) ||
    number(length) < 1 ||
    number(length) > ReviewLimit.to_double() ||
    !has(file, "text") {
    review_message(FileGuide)
    render_collection()
    return resolve(nil())
  }
  let current = fn() {
    generation == integer(global("requestReviewGeneration"))
  }
  let read = @js.Error_::wrap(fn() { resolve(call(file, "text", [])) }) catch {
    _ => reject("Read failed")
  }
  let failed = fn(_ : Value) {
    if current() {
      review_message(
        "Could not read the local file. Choose it again; your current collection is unchanged.",
      )
      render_collection()
    }
    nil()
  }
  let loaded = fn(contents : Value) {
    if !current() {
      return nil()
    }
    let parsed = @js.Error_::wrap(fn() { parse_review(contents) }) catch {
      @js.Error_::Error_(err) => {
        review_message(field(err, "message"))
        render_collection()
        return nil()
      }
    }
    set("requestReviewPending", parsed)
    let count = size(get(parsed, "observations"))
    review_message(
      "\{count} observations ready. File contents and capture times are unverified. Open saved review replaces this tab’s collection, comparison choices and operator notes; cancel keeps them. Merge preview below combines observations without replacing this investigation.",
    )
    render_collection()
    nil()
  }
  call(read, "then", [arg(loaded), arg(failed)])
}

///|
fn cancel_review() -> Unit {
  ignore(reset_pending())
  review_message(
    "File choice canceled. Your current collection and comparison are unchanged.",
  )
  render_collection()
}

///|
fn imported(entry : Value) -> Value {
  let item = copy(entry)
  item.set_with_string("fromReviewFile", true)
  item
}

///|
fn open_review() -> Unit {
  let plan = pending()
  if absent(plan) {
    return
  }
  let annotations = get(plan, "annotations")
  let comparison = get(plan, "comparison")
  set("requestAnnotationSummary", get(annotations, "summary"))
  let entries = js_map()
  each(get(annotations, "notes"), fn(note) {
    ignore(call(entries, "set", [get(note, "requestId"), get(note, "text")]))
  })
  set("requestAnnotationNotes", entries)
  set("requestAnnotationId", arg(""))
  set("requestCollection", map(get(plan, "observations"), imported))
  reset_subset()
  set("requestComparisonBaseline", get(comparison, "baselineId"))
  set("requestComparisonCandidate", get(comparison, "candidateId"))
  set("requestComparisonDifferencesOnly", get(comparison, "differencesOnly"))
  ignore(reset_pending())
  review_message(
    "Review opened locally. Saved metadata and capture times are unverified; no request was fetched, replayed or added to gateway usage.",
  )
  set_message(
    "Opened saved observations. Inspect, compare or remove them, then Save review JSON again to keep your changes.",
  )
}

///|
fn copy_notes() -> Value {
  global("Map").new([notes()])
}

///|
/// Preview and Apply both recalculate conflicts. No staged file may overwrite
/// observations or notes solely because two request identifiers match.
fn merge_plan() -> Value {
  if absent(pending()) {
    return nil()
  }
  let observations = call(collection(), "slice", [])
  let notes = copy_notes()
  let errors = array()
  let mut added = 0
  let mut duplicates = 0
  let mut notes_added = 0
  each(get(pending(), "observations"), fn(entry) {
    let id = get(entry, "id")
    let current = find(collection(), p => same(get(p, "id"), id))
    if absent(current) {
      push(observations, imported(entry))
      added += 1
    } else {
      duplicates += 1
      if stringify(get(current, "fields")) != stringify(get(entry, "fields")) {
        push(
          errors,
          arg("Different recorded metadata for request " + stringify(id) + "."),
        )
      }
    }
  })
  let incoming = get(pending(), "annotations")
  each(get(incoming, "notes"), fn(note) {
    let id = get(note, "requestId")
    let value = get(note, "text")
    if contains(notes, id) {
      if !same(lookup(notes, id), value) {
        push(
          errors,
          arg("Different operator notes for request " + stringify(id) + "."),
        )
      }
    } else {
      ignore(call(notes, "set", [id, value]))
      notes_added += 1
    }
  })
  let extra = field(incoming, "summary")
  let separator = "\n\nImported review summary (operator-authored, unverified):\n"
  let (summary, action) = if extra == "" {
    (overview(), "Current summary kept.")
  } else if overview() == "" {
    (extra, "File summary will be adopted.")
  } else if overview() != extra && !overview().has_suffix(separator + extra) {
    (
      overview() + separator + extra,
      "File summary will be appended below the current summary, with an unverified imported-summary label.",
    )
  } else {
    (
      overview(),
      "File summary already matches the current summary or its final imported-summary block; text kept once.",
    )
  }
  let annotations = note_document(observations, summary, notes)
  if size(observations) > 100 || bytes(stringify(observations)) > MetadataLimit {
    push(
      errors,
      arg(
        "Combined collection exceeds 100 observations or 2 MiB. Save your current review, then remove observations before merging.",
      ),
    )
  }
  if summary.length() > 8000 || bytes(stringify(annotations)) > NoteLimit {
    push(
      errors,
      arg(
        "Combined annotations exceed the 8000-character summary or 128 KiB total limit. Shorten notes or summaries before merging.",
      ),
    )
  }
  record([
    ("observations", observations),
    ("annotations", annotations),
    ("notes", notes),
    ("added", arg(added)),
    ("duplicates", arg(duplicates)),
    ("notesAdded", arg(notes_added)),
    ("errors", errors),
    ("summaryAction", arg(action)),
  ])
}

///|
fn merge_review() -> Bool {
  let plan = merge_plan()
  if absent(plan) ||
    !truth(global("requestReviewMergeConfirmed")) ||
    size(get(plan, "errors")) > 0 {
    render_merge()
    return false
  }
  set("requestCollection", get(plan, "observations"))
  set("requestAnnotationSummary", get(get(plan, "annotations"), "summary"))
  set("requestAnnotationNotes", get(plan, "notes"))
  ignore(reset_pending())
  let added = integer(get(plan, "added"))
  let duplicates = integer(get(plan, "duplicates"))
  let notes_added = integer(get(plan, "notesAdded"))
  review_message(
    "Review merged locally: \{added} new observations, \{duplicates} matching IDs kept once, \{notes_added} new notes. Imported content is unverified. No request was fetched, replayed or added to gateway usage.",
  )
  set_message(
    "Combined investigation kept in this tab. Save review JSON to keep it after reload; original files are unchanged.",
  )
  true
}
