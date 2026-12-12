///|
async test "moongate connections are the single landing page with semantic icons" {
  let html = moongate_rabbita_shell_html()
  assert_true(html.contains("href=\"#connections\""))
  assert_true(html.contains("href=\"#connect\""))
  assert_true(html.contains("data-resize=\"providers\""))
  assert_true(html.contains("data-resize=\"activity\""))
  assert_false(html.contains("id=\"goal-compass\""))
  assert_true(html.contains("aria-live=\"assertive\""))
  for icon in ["overview", "providers", "requests", "usage", "operations"] {
    assert_true(html.contains("/assets/nav/\{icon}.svg"))
    assert_true(@fsx.exists_as_file("public/assets/nav/\{icon}.svg"))
  }
  assert_false(html.contains(">OV<"))
  assert_false(html.contains(">PR<"))
  assert_false(html.contains(">AB<"))
}

///|
async test "moongate journey policy provides progress recovery and 44px controls" {
  let js = @fsx.read_file("public/assets/moongate.js")
  let css = @fsx.read_file("public/assets/moongate.css")
  assert_true(js.contains("page === \"bindings\""))
  assert_true(js.contains("service-alert"))
  assert_true(js.contains("Inspect request"))
  assert_true(js.contains("attachDivider"))
  assert_true(js.contains("ArrowDown"))
  assert_true(css.contains(".connection-item"))
  assert_true(css.contains(".route-line.observed"))
  assert_true(css.contains("min-height: 44px"))
  assert_true(css.contains("prefers-reduced-motion: reduce"))
}
