///|
async fn refused(args : Array[String], reason~ : String = "") -> Unit {
  ignore(execute(parse_args(args))) catch {
    e => {
      if reason != "" {
        assert_true("\{e}".contains(reason), msg="\{e}")
      }
      return
    }
  }
  fail("Unexpectedly accepted invalid options")
}

///|
async fn files(dir : String, c : Obj) -> Array[String] {
  let base = dir + "/collection.json"
  let env = dir + "/environment.json"
  @fs.write_file(base, Json(c).stringify(indent=1) + "\n")
  @fs.write_file(env, Json(environment()).stringify(indent=3) + "\n")
  [
    "--collection", base, "--environment", env, "--environment-name", "Local 東京",
  ]
}

///|
async test "inspect is read-only, hides values and checks hashes" {
  let dir = @fs.tmpdir(prefix="pm-inspect")
  defer @fs.rmdir(dir, recursive=true)
  let args = files(dir, sample())
  let before = @fs.readdir(dir, sort=true)
  let report = as_fields(execute(parse_args(args)))
  assert_eq(@fs.readdir(dir, sort=true), before)
  assert_true(report["environmentName"] is "Local 東京")
  let b = as_fields(as_items(report["bindings"])[0])
  assert_true(
    Json(b)
    is { "selectable": true, "applicableRequests": [1], "selected": false, .. },
  )
  assert_false(b.contains("value"))
  assert_true(
    report["requests"]
    is [{ "references": [{ "scope": "collection variable", .. }, ..], .. }],
  )
  assert_eq(
    as_fields(report["sources"])["collection"],
    source_info(@fs.read_file(args[1]).binary()),
  )
  assert_true(report["warning"].stringify().contains("not complete redaction"))
}

///|
async test "prepare preserves originals, fingerprints, precedence, auth resets and reinspection" {
  let dir = @fs.tmpdir(prefix="pm-bundle")
  defer @fs.rmdir(dir, recursive=true)
  let c = sample()
  c["auth"] = {
    "type": "bearer",
    "bearer": [{ "key": "token", "value": "AUTH_SECRET_MARKER" }],
  }
  req(c)["auth"] = Json::empty_object()
  as_items(c["item"]).push({
    "name": "Folder",
    "auth": { "type": false },
    "item": [
      {
        "name": "Child",
        "request": {
          "method": "GET",
          "url": "{{base}}",
          "auth": { "type": "noauth" },
        },
      },
    ],
  })
  let args = files(dir, c)
  let out = dir + "/bundle"
  let collection = @fs.read_file(args[1]).binary()
  let environment = @fs.read_file(args[3]).binary()
  let flags = ["prepare"] +
    args +
    ["--select", "base", "--select", "model", "--out-dir", out]
  let result = as_fields(execute(parse_args(flags)))
  let path = out + "/prepared.postman_collection.json"
  let bytes = @fs.read_file(path).binary()
  let p = as_fields(@json.parse(@utf8.decode(bytes)))
  assert_eq(p["info"], c["info"])
  assert_true(
    p["variable"]
    is [
      { "key": "base", "value": "https://env.invalid", .. },
      { "key": "model", "value": "環境 ✨", .. },
    ],
  )
  assert_true(req(p)["url"] is { "raw": "{{base}}/models/{{model}}", .. })
  assert_eq(req(p)["auth"], Json::empty_object())
  let folder = as_fields(as_items(p["item"])[1])
  assert_eq(folder["auth"], Json::empty_object())
  assert_true(req(folder)["auth"] is { "type": "noauth", .. })
  assert_false(Json(p).stringify().contains("AUTH_SECRET_MARKER"))
  assert_eq(
    @fs.read_file(out + "/original.collection.json").binary(),
    collection,
  )
  assert_eq(
    @fs.read_file(out + "/original.environment.json").binary(),
    environment,
  )
  assert_eq(@fs.read_file(args[1]).binary(), collection)
  assert_eq(@fs.read_file(args[3]).binary(), environment)
  assert_eq(as_fields(result["prepared"])["sha256"], Json(hash(bytes)))
  let receipt = as_fields(@fs.read_file(out + "/provenance.json").json())
  assert_true(receipt["complete"] is True)
  assert_eq(
    as_fields(receipt["sources"])["environment"],
    source_info(environment),
  )
  assert_true(
    receipt["precedence"]
    is [
      "URL variable",
      "request item variable",
      "nearest folder variable",
      "selected environment binding",
      "collection variable",
    ],
  )
  assert_true(string(receipt, "nativeInteroperability").has_prefix("UNRUN"))
  args[1] = path
  let reopened = as_fields(execute(parse_args(args)))
  assert_true(reopened["unresolved"] is [])
  assert_true(
    reopened["requests"]
    is [{ "references": [{ "scope": "collection variable", .. }, ..], .. }, ..],
  )
}

///|
async test "invalid selection, malformed input and wrong environment fail before output" {
  let dir = @fs.tmpdir(prefix="pm-failure")
  defer @fs.rmdir(dir, recursive=true)
  let args = files(dir, sample())
  let out = dir + "/bundle"
  let command = ["prepare"] + args + ["--out-dir", out]
  for
    extra in [
      [],
      ["--select", "unknown"],
      ["--select", "base", "--select", "base"],
      ["--select", "base", "--show-values"],
    ] {
    refused(command + extra)
  }
  refused(["inspect", "--wat"], reason="Unknown")
  let wrong = args.copy()
  wrong[5] = "Wrong"
  refused(wrong, reason="name does not match")
  let c = sample()
  req(c)["url"] = "{{{model}}}"
  @fs.write_file(args[1], Json(c).stringify(), create_mode=CreateOrTruncate)
  refused(
    command + ["--select", "model"],
    reason="Malformed or nested placeholder",
  )
  @fs.write_file(args[3], b"{\xff}", create_mode=CreateOrTruncate)
  refused(args, reason="UTF-8 JSON")
  @fs.write_file(
    args[3],
    Bytes::make(MAX_BYTES + 1, 0),
    create_mode=CreateOrTruncate,
  )
  refused(args, reason="4 MiB")
  assert_false(@fs.exists(out))
}

///|
async test "existing directories, source files and source symlinks are never replaced" {
  let dir = @fs.tmpdir(prefix="pm-existing")
  defer @fs.rmdir(dir, recursive=true)
  let args = files(dir, sample())
  let before = @fs.read_file(args[1]).binary()
  let out = dir + "/existing"
  let link = dir + "/alias"
  @fs.mkdir(out)
  @fs.write_file(out + "/keep.txt", "DO NOT CHANGE")
  @fs.symlink(target=args[1], link)
  for dest in [out, args[1], link] {
    refused(["prepare"] + args + ["--select", "base", "--out-dir", dest])
    assert_eq(@fs.read_file(args[1]).binary(), before)
  }
  assert_eq(@fs.read_file(out + "/keep.txt").text(), "DO NOT CHANGE")
}

///|
async test "shipped synthetic environment preserves scoped chat model and omits scripts and tokens" {
  let dir = @fs.tmpdir(prefix="pm-example")
  defer @fs.rmdir(dir, recursive=true)
  let args = [
    "--collection", "examples/postman/model-library.postman_collection.json", "--environment",
    "examples/postman/local.postman_environment.json", "--environment-name", "Synthetic local",
  ]
  let preview = as_fields(execute(parse_args(args)))
  assert_true(
    as_items(preview["bindings"]).any(row => {
      row is { "key": "model", "selectable": false, .. }
    }),
  )
  let out = dir + "/bundle"
  let command = ["prepare"] +
    args +
    ["--select", "baseUrl", "--select", "trace", "--out-dir", out]
  ignore(execute(parse_args(command)))
  let p = as_fields(
    @fs.read_file(out + "/prepared.postman_collection.json").json(),
  )
  assert_true(
    item(p)["item"]
    is [_, _, { "variable": [{ "value": "fixture-chat", .. }, ..], .. }, ..],
  )
  assert_true(
    as_items(p["variable"]).any(row => {
      row
      is { "key": "baseUrl", "value": "https://local.example.invalid/v1", .. }
    }),
  )
  for marker in ["SYNTHETIC_TOKEN", "SYNTHETIC_SCRIPT"] {
    assert_false(Json(p).stringify().contains(marker))
  }
}

///|
async test "shipping CLI has no process, network, script or application dependency" {
  let manifest = @fs.read_file("postman_prepare/moon.pkg").text()
  let allowed = [
    "moonbitlang/async", "moonbitlang/core/env", "moonbitlang/core/json", "moonbitlang/core/encoding/utf8",
    "moonbitlang/async/fs", "moonbitlang/async/stdio", "moonbitlang/async/io", "moonbitlang/x/crypto",
  ]
  for line in manifest.split("\n") {
    let text = line.trim()
    if text.has_prefix("\"") {
      assert_true(allowed.contains(text.trim(chars="\",").to_owned()))
    }
  }
  for name in ["main", "request", "scope", "prepare"] {
    let source = @fs.read_file("postman_prepare/" + name + ".mbt").text()
    assert_false(source.contains("extern "))
  }
}
