///|
test "built-in OpenRouter models merge only inside the selected app scope" {
  let rows = Value::from_json_string(
    (
      #|[
      #|{"targetPriority":2,"provider":{"appType":"codex","id":"free","providerType":"openrouter","name":"First","modelMapping":{"defaultModel":"m1"}},"models":["m2","m1"]},
      #|{"targetPriority":1,"provider":{"appType":"codex","id":"paid","providerType":"openrouter","name":"Second","modelMapping":{"defaultModel":"m3"}}},
      #|{"targetPriority":3,"provider":{"appType":"claude","id":"other","providerType":"openrouter","name":"Other"}}
      #|]
    ),
  )
  set("frameworkApps", array())
  let templates = sorted_templates(template_rows(rows, "Built-in"))
  let visible = visible_templates(templates, "codex")
  assert_eq(size(visible), 1)
  let entry = at(visible, 0)
  let p = get(entry, "provider")
  assert_eq(field(p, "id"), "openrouter")
  assert_eq(field(get(p, "modelMapping"), "defaultModel"), "openrouter/free")
  assert_eq(stringify(get(entry, "models")), "[\"m3\",\"m1\",\"m2\"]")
  assert_eq(field(get(at(templates, 0), "provider"), "id"), "paid")
  assert_eq(size(visible_templates(templates, "missing")), 0)
  assert_eq(size(visible_templates(template_rows(rows, "JSON"), "codex")), 2)
}

///|
test "credential revision and connection identity do not retain draft secrets" {
  let provider = Value::from_json_string(
    (
      #|{"appType":"codex","id":"one","baseUrl":"https://fixture.invalid","apiKey":"SECRET","credentialState":"stored","routeRevision":13}
    ),
  )
  let before = identity(provider, "codex", "one")
  assert_false(before.contains("SECRET"))
  assert_eq(credential(provider), "stored:13")
  provider.set_with_string("notes", "editor notes")
  provider.set_with_string("enabled", false)
  assert_eq(identity(provider, "codex", "one"), before)
  provider.set_with_string("routeRevision", 14)
  assert_eq(credential(provider), "stored:14")
  provider.set_with_string("baseUrl", "https://another.invalid")
  assert_not_eq(identity(provider, "codex", "one"), before)
}

///|
test "model discovery rejects empty, oversized and nonprinting IDs" {
  for
    id in [
      "",
      "a b",
      "a\nb",
      "a\u0085b",
      "a\u007fb",
      "a\ufeffb",
      "x".repeat(257),
    ] {
    assert_false(valid_id(id))
  }
  assert_true(valid_id("vendor/模型<&\""))
}
