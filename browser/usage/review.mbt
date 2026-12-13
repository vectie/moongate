///|
const MetadataLimit = 2097152

///|
const ReviewLimit = 3145728

///|
const NoteLimit = 131072

///|
const Scope = "Selected observations only; not complete history, current gateway evidence, or a billing statement"

///|
const FileGuide = "Choose a MoonGate review JSON file no larger than 3 MiB."

///|
const InvalidObservation = "Invalid observation metadata. Each request needs a unique ID, original capture context and the complete allowed display fields."

///|
const InvalidNotes = "Invalid operator annotations. Notes must refer to kept request IDs (4000 characters each, summary 8000; 128 KiB total)."

///|
fn notes() -> Value {
  global("requestAnnotationNotes")
}

///|
fn overview() -> String {
  text(global("requestAnnotationSummary"))
}

///|
fn pending() -> Value {
  global("requestReviewPending")
}

///|
fn subset() -> Value {
  global("requestSubsetIds")
}

///|
fn baseline() -> Value {
  global("requestComparisonBaseline")
}

///|
fn candidate() -> Value {
  global("requestComparisonCandidate")
}

///|
fn differences() -> Bool {
  truth(global("requestComparisonDifferencesOnly"))
}

///|
fn contains(items : Value, id : Value) -> Bool {
  truth(call(items, "has", [id]))
}

///|
fn lookup(items : Value, id : Value) -> Value {
  call(items, "get", [id])
}

///|
fn exists(items : Value, id : Value) -> Bool {
  some(items, item => same(get(item, "id"), id))
}

///|
fn note_document(
  observations : Value,
  summary : String,
  notes : Value,
) -> Value {
  let rows = array()
  each(observations, fn(entry) {
    let id = get(entry, "id")
    if contains(notes, id) {
      push(rows, record([("requestId", id), ("text", lookup(notes, id))]))
    }
  })
  record([("summary", arg(summary)), ("notes", rows)])
}

///|
fn annotation_document(summary : Value, entries : Value) -> Value {
  note_document(
    collection(),
    if absent(summary) {
      overview()
    } else {
      text(summary)
    },
    fallback(entries, notes()),
  )
}

///|
fn source(entry : Value) -> String {
  if has(entry, "fromReviewFile") {
    "Local review file (unverified; not refreshed)"
  } else {
    "Retained detail read in this tab (not a live refresh)"
  }
}

///|
fn serialize(observations : Value, annotations : Value) -> Value {
  if size(observations) == 0 {
    return nil()
  }
  let annotated = has(annotations, "summary") ||
    size(get(annotations, "notes")) > 0
  let extra = evidence(obj()).length()
  let extended = some(observations, fn(entry) {
    let tail = call(get(entry, "fields"), "slice", [arg(-extra)])
    some(tail, pair => text(at(pair, 1)) != Unknown)
  })
  let version = if extended { "3" } else if annotated { "2" } else { "1" }
  let doc = record([
    ("schema", arg("moongate.request-review.v" + version)),
    ("scope", arg(Scope)),
  ])
  if annotated || extended {
    doc.set_with_string("annotations", annotations)
  }
  doc.set_with_string(
    "observations",
    map(observations, fn(entry) {
      let fields = get(entry, "fields")
      record([
        ("id", get(entry, "id")),
        ("observedAt", get(entry, "observedAt")),
        ("page", get(entry, "page")),
        ("query", get(entry, "query")),
        (
          "fields",
          if extended {
            fields
          } else {
            call(fields, "slice", [arg(0), arg(-extra)])
          },
        ),
      ])
    }),
  )
  let keep = fn(id : Value) {
    if exists(observations, id) {
      id
    } else {
      arg("")
    }
  }
  doc.set_with_string(
    "comparison",
    record([
      ("baselineId", keep(baseline())),
      ("candidateId", keep(candidate())),
      ("differencesOnly", arg(differences())),
    ]),
  )
  arg(stringify(doc, pretty=true) + "\n")
}

///|
fn review_json() -> Value {
  serialize(collection(), note_document(collection(), overview(), notes()))
}

///|
fn subset_json() -> Value {
  let rows = filter(collection(), entry => contains(subset(), get(entry, "id")))
  let summary = if truth(global("requestSubsetIncludeSummary")) {
    overview()
  } else {
    ""
  }
  serialize(rows, note_document(rows, summary, notes()))
}

///|
fn download_review(partial : Bool) -> Unit {
  if partial {
    download(subset_json(), "application/json", "moongate-request-subset.json")
  } else {
    download(review_json(), "application/json", "moongate-request-review.json")
  }
}

///|
fn exact(data : Value, keys : Array[String]) -> Bool {
  !absent(data) &&
  !list(data) &&
  data.is_object() &&
  size(call(global("Object"), "keys", [data])) == keys.length() &&
  keys.iter().all(key => @dom.own(data, key))
}

///|
fn valid_time(timestamp : Value) -> Bool {
  timestamp.is_string() &&
  finite(call(global("Date"), "parse", [timestamp])) &&
  same(call(date(timestamp), "toISOString", []), timestamp)
}

///|
fn valid_fields(
  fields : Value,
  labels : Array[(String, String)],
  extra : Int32,
  id : Value,
) -> Bool {
  if !list(fields) || size(fields) + extra != labels.length() {
    return false
  }
  for i in 0..<size(fields) {
    let pair = at(fields, i)
    if !list(pair) ||
      size(pair) != 2 ||
      text(at(pair, 0)) != labels[i].0 ||
      !at(pair, 1).is_string() {
      return false
    }
  }
  same(at(at(fields, 0), 1), id)
}

///|
fn valid_notes(annotations : Value, ids : Value) -> Bool {
  let summary = get(annotations, "summary")
  let notes = get(annotations, "notes")
  if !exact(annotations, ["summary", "notes"]) ||
    !summary.is_string() ||
    size(summary) > 8000 ||
    !list(notes) ||
    size(notes) > 100 {
    return false
  }
  let seen = js_set()
  for i in 0..<size(notes) {
    let note = at(notes, i)
    let id = get(note, "requestId")
    let value = get(note, "text")
    if !exact(note, ["requestId", "text"]) ||
      !id.is_string() ||
      !contains(ids, id) ||
      contains(seen, id) ||
      !value.is_string() ||
      size(value) < 1 ||
      size(value) > 4000 {
      return false
    }
    ignore(call(seen, "add", [id]))
  }
  bytes(stringify(annotations)) <= NoteLimit
}

///|
/// File review parsing is local and validates every projected field. Versions
/// without routing facts receive explicit unavailable placeholders.
fn parse_review(contents : Value) -> Value {
  guard contents.is_string() && bytes(text(contents)) <= ReviewLimit else {
    abort(FileGuide)
  }
  let raw = text(contents)
  let source = match raw.strip_prefix("\uFEFF") {
    Some(rest) => rest.to_owned()
    None => raw
  }
  let doc = Value::from_json_string(source) catch {
    _ =>
      abort("Could not read JSON. Choose a file saved with Save review JSON.")
  }
  let version = field(doc, "schema")
  let extended = version == "moongate.request-review.v3"
  let annotated = extended || version == "moongate.request-review.v2"
  let keys = ["schema", "scope", "observations", "comparison"]
  if annotated {
    keys.push("annotations")
  }
  if !exact(doc, keys) ||
    (!annotated && version != "moongate.request-review.v1") ||
    field(doc, "scope") != Scope {
    abort(
      "Unsupported review format. Choose a file saved with Save review JSON (versions 1–3).",
    )
  }
  let rows = get(doc, "observations")
  if !list(rows) || size(rows) < 1 || size(rows) > 100 {
    abort("A review must contain between 1 and 100 selected observations.")
  }
  let labels = safe(obj())
  let ids = js_set()
  let missing = if extended { array() } else { pairs(evidence(obj())) }
  let normalized = array()
  for i in 0..<size(rows) {
    let entry = at(rows, i)
    let id = get(entry, "id")
    let page = get(entry, "page")
    let fields = get(entry, "fields")
    if !exact(entry, ["id", "observedAt", "page", "query", "fields"]) ||
      text(id).trim().is_empty() ||
      contains(ids, id) ||
      !get(entry, "query").is_string() ||
      !whole(page) ||
      number(page) < 0 ||
      number(page) >= 9007199254740991.0 ||
      !valid_time(get(entry, "observedAt")) ||
      !valid_fields(fields, labels, size(missing), id) {
      abort(InvalidObservation)
    }
    ignore(call(ids, "add", [id]))
    push(
      normalized,
      record([
        ("id", id),
        ("fields", call(fields, "concat", [missing])),
        ("observedAt", get(entry, "observedAt")),
        ("page", page),
        ("query", get(entry, "query")),
      ]),
    )
  }
  if bytes(stringify(normalized)) > MetadataLimit {
    abort("Review metadata exceeds the collection’s 2 MiB limit.")
  }
  let comparison = get(doc, "comparison")
  let valid_id = fn(key : String) {
    let id = get(comparison, key)
    id.is_string() && (text(id) == "" || contains(ids, id))
  }
  if !exact(comparison, ["baselineId", "candidateId", "differencesOnly"]) ||
    !get(comparison, "differencesOnly").is_bool() ||
    !valid_id("baselineId") ||
    !valid_id("candidateId") {
    abort(
      "Invalid comparison choices. Select only request IDs contained in this review.",
    )
  }
  let annotations = if annotated {
    get(doc, "annotations")
  } else {
    record([("summary", arg("")), ("notes", array())])
  }
  if !valid_notes(annotations, ids) {
    abort(InvalidNotes)
  }
  record([
    ("observations", normalized),
    ("comparison", copy(comparison)),
    ("annotations", annotations),
  ])
}
