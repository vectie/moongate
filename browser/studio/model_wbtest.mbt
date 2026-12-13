///|
fn sample_usage(extra : String) -> String {
  "{\"schema\":\"moongate.usage-file.v1\",\"sourceTotal\":1,\"data\":[{}]" +
  extra +
  "}"
}

///|
test "usage metadata and coverage are bounded, original, and correctly typed" {
  for
    raw in [
      "null",
      "[]",
      "{}",
      "{broken",
      sample_usage(",\"usageEvidenceKind\":null"),
      sample_usage(",\"usageScenarioName\":\"scenario\""),
      sample_usage(",\"partial\":\"true\""),
      sample_usage(",\"sourceCoverageUnknown\":1"),
    ] {
    assert_true((Some(inspect_usage(raw)) catch { _ => None }) is None)
  }
  for total in ["0", "-1", "1.5", "2147483648", "9007199254740992"] {
    let raw = sample_usage("").replace(old=":1,", new=":" + total + ",")
    assert_true((Some(inspect_usage(raw)) catch { _ => None }) is None)
  }
  for row in ["null", "[]", "1"] {
    let raw = sample_usage("").replace(old="[{}]", new="[" + row + "]")
    assert_true((Some(inspect_usage(raw)) catch { _ => None }) is None)
  }
  let mut text = "月"
  for _ in 0..<21 {
    text += text
  }
  assert_false(bounded(text))
  let rows = Array::make(10001, "{}")
  let raw = "{\"schema\":\"moongate.usage-file.v1\",\"sourceTotal\":10001,\"data\":[" +
    rows.join(",") +
    "]}"
  assert_true((Some(inspect_usage(raw)) catch { _ => None }) is None)
  assert_true(
    inspect_usage(sample_usage(",\"partial\":true"))
    .summary()
    .contains("Partial source"),
  )
}

///|
test "observed identities preserve exact case and spaces and exclude unusable rows" {
  let raw =
    #|{"schema":"moongate.usage-file.v1","sourceTotal":11,"data":[
    #|{"providerId":" P ","model":"m"},{"providerId":"P","model":"m"},{"providerId":" P ","model":"m"},
    #|{"providerId":"P","model":"M"},{"providerId":"月","model":"<img src=x>"},
    #|{"providerId":"Unknown","model":"m"},{"providerId":"P","model":"Unknown"},
    #|{"providerId":"","model":"m"},{"providerId":7,"model":"m"},{"providerId":"P","model":null},{"model":"m"}]}
  let result = inspect_usage(raw)
  assert_eq(result.pairs.length(), 4)
  assert_eq(result.pairs[0].provider, " P ")
  assert_eq(result.pairs[0].count, 2)
  assert_eq(result.missing, 6)
  assert_false(result.partial)
}

///|
test "route-plan validation rejects duplicates and conflicting target prices atomically" {
  let editor = Editor::new()
  let raw =
    #|{"sourceProviderId":"recorded","sourceModel":"a","targetProviderId":"candidate","targetModel":"small","inputUsdPerMillion":0,"outputUsdPerMillion":2}
  let row = parse(raw)
  editor.save(None, row, "test")
  let before = editor.download("test")
  assert_true(
    (Some(editor.save(None, row, "test")) catch { _ => None }) is None,
  )
  row.set_with_string("sourceModel", "b")
  row.set_with_string("outputUsdPerMillion", 3)
  assert_true(
    (Some(editor.save(None, row, "test")) catch { _ => None }) is None,
  )
  assert_eq(editor.download("test"), before)
  editor.remove(Some(0))
  assert_eq(length(editor.routes()), 0)
  editor.undo()
  assert_eq(editor.download("test"), before)
  for i in 0..<23 {
    editor.save(Some(0), parse(raw), i.to_string())
  }
  assert_eq(editor.history.length(), 20)
}
