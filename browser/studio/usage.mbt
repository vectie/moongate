///|
using @js {type Value}

///|
using @dom {arg, prop, call, absent, text, own, obj, global, listen}

///|
suberror StudioError {
  Invalid(String)
}

///|
const MaxBytes = 4194304

///|
fn bounded(s : String) -> Bool {
  if s.length() > MaxBytes {
    return false
  }
  let args : FixedArray[Value] = []
  let encoder : Value = global("TextEncoder").new(args)
  let size : Int32 = call(encoder, "encode", [arg(s)]).get_with_string("length")
  size <= MaxBytes
}

///|
fn stringify(v : Value, pretty~ : Bool = false) -> String {
  if pretty {
    text(call(global("JSON"), "stringify", [v, global("undefined"), arg(2)]))
  } else {
    text(call(global("JSON"), "stringify", [v]))
  }
}

///|
fn string(v : Value) -> String {
  global("String").apply([v])
}

///|
fn is_array(v : Value) -> Bool {
  call(global("Array"), "isArray", [v]).cast()
}

///|
fn is_record(v : Value) -> Bool {
  !absent(v) && v.is_object() && !is_array(v)
}

///|
fn length(v : Value) -> Int32 {
  v.get_with_string("length")
}

///|
fn parse(raw : String) -> Value raise StudioError {
  Value::from_json_string(raw) catch {
    _ => raise Invalid("Expected valid JSON.")
  }
}

///|
struct Pair {
  provider : String
  model : String
  mut count : Int32
}

///|
struct Observation {
  pairs : Array[Pair]
  observed : Int32
  total : Int32
  missing : Int32
  partial : Bool
  unknown : Bool
}

///|
fn usable(s : String) -> Bool {
  !s.trim().is_empty() && s != "Unknown"
}

///|
/// Keep exact provider/model identities and coverage only. The native
/// rehearsal validates usage and computes the hypothetical cost.
fn inspect_usage(raw : String) -> Observation raise StudioError {
  guard bounded(raw) else { raise Invalid("Usage JSON exceeds 4 MiB.") }
  let data = parse(raw)
  guard is_record(data) &&
    text(prop(data, "schema")) == "moongate.usage-file.v1" else {
    raise Invalid("Paste a canonical moongate.usage-file.v1 JSON export.")
  }
  guard !own(data, "usageEvidenceKind") && !own(data, "usageScenarioName") else {
    raise Invalid("Use original recorded usage, not a hypothetical scenario.")
  }
  let rows = prop(data, "data")
  guard is_array(rows) && length(rows) <= 10000 else {
    raise Invalid("Usage data must contain at most 10,000 rows.")
  }
  let n = length(rows)
  let total = prop(data, "sourceTotal")
  let number : Double = total.cast()
  guard call(global("Number"), "isSafeInteger", [total]).cast() &&
    number >= n.to_double() &&
    number <= 2147483647.0 else {
    raise Invalid(
      "Usage sourceTotal must be a whole number between the imported row count and 2147483647.",
    )
  }
  for key in ["partial", "sourceCoverageUnknown"] {
    guard !own(data, key) || prop(data, key).is_bool() else {
      raise Invalid("Usage " + key + " must be true or false.")
    }
  }
  let pairs : Array[Pair] = []
  let seen : Map[(String, String), Pair] = Map([])
  let mut missing = 0
  for i in 0..<n {
    let row : Value = rows.get_with_index(i)
    guard is_record(row) else {
      raise Invalid("Every usage row must be an object.")
    }
    let provider = text(prop(row, "providerId"))
    let model = text(prop(row, "model"))
    if !usable(provider) || !usable(model) {
      missing += 1
      continue
    }
    let key = (provider, model)
    match seen.get(key) {
      Some(pair) => pair.count += 1
      None => {
        let pair : Pair = { provider, model, count: 1, }
        pairs.push(pair)
        seen[key] = pair
      }
    }
  }
  let unknown = own(data, "sourceCoverageUnknown") &&
    prop(data, "sourceCoverageUnknown").cast()
  let partial = unknown ||
    number > n.to_double() ||
    (own(data, "partial") && prop(data, "partial").cast())
  { pairs, observed: n, total: number.to_int(), missing, partial, unknown, }
}

///|
fn Observation::to_js(self : Observation) -> Value {
  let result = obj()
  let pairs = FixedArray::makei(self.pairs.length(), fn(i) {
    let data = self.pairs[i]
    let item = obj()
    item.set_with_string("sourceProviderId", data.provider)
    item.set_with_string("sourceModel", data.model)
    item.set_with_string("count", data.count)
    item
  })
  result.set_with_string("pairs", pairs)
  result.set_with_string("observed", self.observed)
  result.set_with_string("sourceTotal", self.total)
  result.set_with_string("missing", self.missing)
  result.set_with_string("partial", self.partial)
  result.set_with_string("coverageUnknown", self.unknown)
  result
}

///|
fn Observation::summary(self : Observation) -> String {
  let scope = if self.unknown {
    "Source coverage is unknown; counts describe only this imported file."
  } else if self.partial {
    "Partial source: counts describe only the imported rows."
  } else {
    "Counts describe only this imported file."
  }
  "Loaded \{self.observed} observed rows; sourceTotal \{self.total}. \{self.pairs.length()} exact source pairs. \{self.missing} rows have missing, non-text, blank or Unknown labels and cannot seed mappings. \{scope} No token, price, health or route eligibility validation was performed. Targets and rates remain your explicit assumptions."
}
