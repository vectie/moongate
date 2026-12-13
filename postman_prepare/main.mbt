///|
priv struct Options {
  collection : String
  environment : String
  name : String
  selected : Array[String]
  show : Bool
  destination : String?
}

///|
fn parse_args(args : ArrayView[String]) -> Options raise {
  let mut command = "inspect"
  let mut i = 0
  if args.length() > 0 && !args[0].has_prefix("--") {
    command = args[0]
    i += 1
  }
  guard command == "inspect" || command == "prepare" else {
    fail("Command must be inspect or prepare")
  }
  let fields : Map[String, String] = Map([])
  let selected = []
  let mut show = false
  while i < args.length() {
    let key = args[i]
    i += 1
    if key == "--show-values" {
      show = true
      continue
    }
    guard [
      "--collection", "--environment", "--environment-name", "--out-dir", "--select",
    ].contains(key) else {
      fail("Unknown option: \{key}")
    }
    guard i < args.length() && !args[i].has_prefix("--") else {
      fail("Missing value for \{key}")
    }
    if key == "--select" {
      selected.push(args[i])
    } else {
      guard !fields.contains(key) else { fail("Repeated option: \{key}") }
      fields[key] = args[i]
    }
    i += 1
  }
  for name in ["--collection", "--environment", "--environment-name"] {
    guard fields.get(name).unwrap_or("") != "" else {
      fail(
        "Required: --collection FILE --environment FILE --environment-name NAME",
      )
    }
  }
  let destination = fields.get("--out-dir")
  if command == "prepare" {
    if destination.unwrap_or("") == "" || selected.is_empty() {
      fail(
        "Preparation requires --out-dir NEW_DIRECTORY and at least one explicit --select NAME",
      )
    }
    if show {
      fail("--show-values is only supported by inspect")
    }
  } else if destination is Some(_) {
    fail("--out-dir is only supported by prepare")
  }
  {
    collection: fields["--collection"],
    environment: fields["--environment"],
    name: fields["--environment-name"],
    selected,
    show,
    destination,
  }
}

///|
const MAX_BYTES = 4194304

///|
/// Limit bytes read even when another writer grows the file after stat.
async fn read_input(path : String, label : String) -> (Obj, Bytes) {
  guard @fs.kind(path) is Regular else {
    fail("\{label} must be a regular file")
  }
  let input = @fs.open(path, mode=ReadOnly)
  defer input.close()
  guard input.kind() is Regular && input.size() <= MAX_BYTES.to_int64() else {
    fail("\{label} must be a regular file of at most 4 MiB")
  }
  let bytes = FixedArray::make(MAX_BYTES + 1, b'\x00')
  let mut length = 0
  while length <= MAX_BYTES {
    let n = input.read(bytes, offset=length, max_len=MAX_BYTES + 1 - length)
    if n == 0 {
      break
    }
    length += n
  }
  if length > MAX_BYTES {
    fail("\{label} exceeds 4 MiB")
  }
  let raw = Bytes::from_array(bytes[:length])
  let parsed = @json.parse(@utf8.decode(raw, ignore_bom=true)) catch {
    _ => fail("\{label} must contain valid UTF-8 JSON")
  }
  (obj(parsed, label), raw)
}

///|
fn hash(bytes : Bytes) -> String {
  @crypto.bytes_to_hex_string(@crypto.sha256(bytes))
}

///|
fn source_info(bytes : Bytes) -> Json {
  { "sha256": Json(hash(bytes)), "bytes": Json(bytes.length()) }
}

///|
async fn write(dir : String, name : String, bytes : Bytes) -> Unit {
  @fs.write_file(
    dir + "/" + name,
    bytes,
    create_mode=CreateNew,
    permission=0o600,
  )
}

///|
async fn execute(options : Options) -> Json {
  let (collection, raw_collection) = read_input(
    options.collection,
    "Collection",
  )
  let (environment, raw_environment) = read_input(
    options.environment,
    "Environment",
  )
  let (prepared, report) = prepare(
    collection,
    environment,
    options.name,
    options.selected,
    options.show,
  )
  report["sources"] = {
    "collection": source_info(raw_collection),
    "environment": source_info(raw_environment),
  }
  guard options.destination is Some(dir) else { return Json::object(report) }
  let bytes = @utf8.encode(
    prepared.stringify(indent=2, escape_slash=false) + "\n",
  )
  if bytes.length() > MAX_BYTES {
    fail("Prepared collection exceeds the native converter 4 MiB limit")
  }
  // Never reuse directories or follow an existing destination symlink.
  @fs.mkdir(dir, permission=0o700)
  let destination = @fs.realpath(dir)
  write(destination, "original.collection.json", raw_collection)
  write(destination, "original.environment.json", raw_environment)
  write(destination, "prepared.postman_collection.json", bytes)
  report["schema"] = "moongate.postman-environment-preparation.v1"
  report["complete"] = true
  report["prepared"] = {
    "file": "prepared.postman_collection.json",
    "sha256": Json(hash(bytes)),
    "bytes": Json(bytes.length()),
  }
  report["originals"] = {
    "collection": "original.collection.json",
    "environment": "original.environment.json",
  }
  report["nativeInteroperability"] = "UNRUN: this command prepares files only and does not invoke the converter"
  // Write the completion record last. Leave incomplete bundles for inspection.
  write(
    destination,
    "provenance.json",
    @utf8.encode(
      Json::object(report).stringify(indent=2, escape_slash=false) + "\n",
    ),
  )
  let receipt : Obj = { "outputDirectory": Json(destination) }
  for
    key in [
      "schema", "complete", "prepared", "sources", "selectedBindings", "unresolved",
      "warning", "nativeInteroperability",
    ] {
    receipt[key] = report[key]
  }
  Json::object(receipt)
}

///|
async fn main {
  let output = execute(parse_args(@env.args()[1:])) catch {
    error => {
      @io.Writer::write(@stdio.stderr, "Postman preparation failed: \{error}\n")
      @env.exit(1)
    }
  }
  println(output.stringify(indent=2, escape_slash=false))
}
