///|
async fn basic() -> Unit {
  let h = harness(probe=standard)
  ignore(wait(h.capture()))
  assert_eq(h.calls.length(), 1)
  assert_eq(text(prop(h.element("a-provider"), "value")), "A")
  assert_eq(text(prop(h.element("b-provider"), "value")), "a")
  let report = text(h.report())
  for
    part in [
      "A: provider ID \"A\"; explicit request model \"moon\"", "B: provider ID \"a\"; explicit request model \"moon\"",
      "2xx 1/2 (50.0%)", "First-event coverage: 1/1 (100.0%)", "Small-sample warning: elapsed n<20",
    ] {
    assert_true(report.contains(part), msg=part)
  }
  assert_eq(text(prop(h.element("report"), "textContent")), report)
  h.download()
  assert_eq(h.blobs.length(), 1)
  assert_eq(text(wait(call(h.blobs[0], "text", []))), report + "\n")
  h.set("b-provider", "A")
  h.change("b-provider")
  assert_true(text(h.report()).contains("same cohort"))
  assert_eq(h.calls.length(), 1)
}

///|
fn deferred() -> Value {
  let item = obj()
  let callback = fn(resolve : Value) {
    item.set_with_string("resolve", resolve)
  }
  let promise : Value = global("Promise").new([arg(callback)])
  item.set_with_string("promise", promise)
  item
}

///|
async fn reversed() -> Unit {
  let pending = Array::makei(3, _ => deferred())
  let mut index = 0
  let h = harness(probe=fn(_path) {
    let next = pending[index]
    index += 1
    prop(next, "promise")
  })
  let reads = []
  for app in ["codex", "claude", "codex"] {
    h.set("app", app)
    reads.push(h.capture())
    ignore(wait(resolved(arg(""))))
  }
  assert_true(absent(h.report()))
  assert_eq(index, 3)
  for (i, id) in [(2, "latest-A"), (1, "B"), (0, "obsolete-A")] {
    ignore(call(pending[i], "resolve", [ok(snapshot(h.calls[i], [row(id)]))]))
    ignore(wait(reads[i]))
  }
  let report = text(h.report())
  assert_true(report.contains("latest-A"))
  assert_false(report.contains("obsolete-A"))
}

///|
async fn retry() -> Unit {
  let mut failed = true
  let h = harness(probe=fn(path) {
    if failed {
      resolved(parse("{\"ok\":false,\"error\":\"secret-raw-error\"}"))
    } else {
      standard(path)
    }
  })
  ignore(wait(h.capture()))
  assert_true(absent(h.report()))
  assert_true(prop(h.element("export"), "disabled").cast())
  assert_false(
    text(prop(h.element("status"), "textContent")).contains("secret-raw-error"),
  )
  h.clock.val = Epoch + 50
  failed = false
  ignore(wait(h.capture(retry=true)))
  assert_eq(h.calls[1], h.calls[0])
  assert_eq(json(prop(h.snapshot(), "end_seconds")), Epoch.to_string())
  ignore(wait(h.capture()))
  assert_eq(json(prop(h.snapshot(), "end_seconds")), (Epoch + 50).to_string())
  h.change("period")
  assert_true(absent(h.report()))
  assert_true(prop(h.element("retry"), "disabled").cast())
}

///|
async fn invalidate() -> Unit {
  for reason in ["Navigation", "token", "origin", "hash", "Gateway unavailable"] {
    let pending = deferred()
    let h = harness(probe=_ => prop(pending, "promise"))
    let read = h.capture()
    ignore(wait(resolved(arg(""))))
    let location = prop(prop(h.context, "window"), "location")
    match reason {
      "token" =>
        h.context.set_with_string(
          "controlTokenPromise",
          resolved(arg("replacement")),
        )
      "origin" => location.set_with_string("origin", "http://new.invalid")
      "hash" => location.set_with_string("hash", "#overview")
      _ => ignore(call(h.context, "invalidateCohortComparison", [arg(reason)]))
    }
    ignore(
      call(pending, "resolve", [ok(snapshot(h.calls[0], [row("pending")]))]),
    )
    ignore(wait(read))
    assert_true(absent(h.report()))
    h.download()
    assert_true(h.blobs.is_empty())
  }
  let h = harness(probe=standard)
  ignore(wait(h.capture()))
  h.context.set_with_string("controlTokenPromise", resolved(arg("new-token")))
  assert_true(absent(h.report()))
  let dashboard = asset("moongate.js")
  assert_true(dashboard.contains("invalidateCohortComparison"))
  assert_true(
    dashboard.contains(
      "Comparison cleared after navigation; capture a new snapshot",
    ),
  )
  assert_true(
    dashboard.contains("Gateway unavailable; capture again after recovery"),
  )
}

///|
async fn malformed() -> Unit {
  let h = harness(probe=path => resolved(ok(snapshot(path, []))))
  ignore(wait(h.capture()))
  let report = text(h.report())
  assert_true(report.contains("A: unavailable"))
  assert_true(report.contains("Matching oldest: unavailable"))
  for issue in ["time", "count", "duplicate"] {
    let bad = harness(probe=fn(path) {
      let item = row("A")
      let data = snapshot(
        path,
        if issue == "duplicate" {
          [item, item]
        } else {
          [item]
        },
      )
      if issue == "time" {
        data.set_with_string("end_seconds", Epoch + 1)
      }
      if issue == "count" {
        item.set_with_string("total", 3)
      }
      resolved(ok(data))
    })
    ignore(wait(bad.capture()))
    assert_true(absent(bad.report()))
  }
}

///|
async fn cleared() -> Unit {
  let h = harness(probe=standard)
  ignore(wait(h.capture()))
  h.set("app", "codex")
  ignore(call(h.context, "renderCohortComparison", []))
  assert_true(absent(h.report()))
  assert_true(prop(h.element("retry"), "hidden").cast())
  assert_true(prop(h.element("export"), "disabled").cast())
  assert_eq(
    text(prop(h.element("summary"), "textContent")),
    "No current comparison available",
  )
}

///|
async fn allowlist() -> Unit {
  let unusual = "月 & \"quoted\"\n<script>alert(1)</script>=SUM(A1)"
  let h = harness(probe=fn(path) {
    let item = row(unusual)
    item.set_with_string("request_model", unusual)
    for key in ["prompt", "error_message", "api_key"] {
      item.set_with_string(key, "secret-" + key)
    }
    let data = snapshot(path, [item])
    for key in ["token", "request_id", "raw"] {
      data.set_with_string(key, "secret-" + key)
    }
    resolved(ok(data))
  })
  ignore(wait(h.capture()))
  let first : Value = prop(h.element("a-provider"), "children").get_with_index(
    0,
  )
  assert_eq(text(prop(first, "textContent")), unusual)
  assert_eq(text(prop(h.element("report"), "innerHTML")), "")
  assert_true(text(h.report()).contains(json(arg(unusual))))
  assert_false((json(h.snapshot()) + text(h.report())).contains("secret-"))
  h.download()
  assert_false(text(wait(call(h.blobs[0], "text", []))).contains("secret-"))
}

///|
fn main {
  scenario(
    "one snapshot drives exact selectors, report and allowlisted download", basic,
  )
  scenario("reversed A-B-A replies cannot revive stale reports", reversed)
  scenario("retry holds UTC bounds and refresh advances them", retry)
  scenario(
    "navigation, control, gateway or health changes block pending exports", invalidate,
  )
  scenario("empty and malformed snapshots fail closed", malformed)
  scenario("cleared comparisons cannot restore stale reports", cleared)
  scenario(
    "metadata remains literal and no extra properties enter exports", allowlist,
  )
  scenario(
    "authenticated native HTTP, served assets and exact export",
    crossing,
    skip=env("MOONGATE_COHORT_TEST_URL") == "",
  )
}
