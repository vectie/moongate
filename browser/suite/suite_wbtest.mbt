///|
test "published suite contracts describe support independently of installation or connection" {
  let entries = Value::from_json_string(
    "[{\"id\":\"moonbook\"},{\"id\":\"moondesk\"},{\"id\":\"other\"}]",
  )
  let integrations = Value::from_json_string(
    "{\"other\":{},\"moondesk\":{\"healthUrl\":\"/health\"},\"moonbook\":{\"usageSummaryUrl\":\"/usage\"}}",
  )
  let frameworks = Value::from_json_string(
    "[{\"id\":\"moondesk\",\"label\":\"MoonDesk\"},{\"id\":\"moonbook\",\"label\":\"MoonBook\"}]",
  )
  let apps = applications(entries, integrations, frameworks)
  let html = markup(apps, false, s => s)
  assert_true(html.contains("Supported"))
  assert_true(html.contains("data-connection=\"moondesk\">Review connection"))
  for state in ["Connected", "Ready", "Installed"] {
    assert_false(html.contains(state))
  }
  assert_eq(apps.map(a => a.label), ["MoonDesk", "MoonBook", "other"])
  assert_true(markup([], true, s => s).contains("unavailable"))
  assert_true(markup([], false, s => s).contains("No published integrations"))
}

///|
test "manual routes escape user content and an unpublished route has no action" {
  let apps = applications(
    Value::from_json_string(
      "[{\"id\":\"one\",\"priority\":2},{\"app\":\"two\",\"priority\":1}]",
    ),
    Value::from_json_string("{\"two\":true}"),
    Value::from_json_string(
      "[{\"id\":\"one\",\"label\":\"One\"},{\"id\":\"two\",\"label\":\"<Two>\",\"bindingMode\":\"manual\"}]",
    ),
  )
  let html = markup(apps, false, s => s)
  assert_true(html.contains("Manual setup"))
  assert_true(html.contains("Not published"))
  assert_true(html.contains("&lt;Two&gt;"))
  assert_false(html.contains("data-connection=\"one\""))
}
