///|
test "pane splits clamp within the available height or workspace width" {
  assert_eq(split_size(700.0, false, false, 1000.0, 800.0), 590.0)
  assert_eq(split_size(12.0, false, false, 1000.0, 800.0), 320.0)
  assert_eq(split_size(12.0, false, true, 1000.0, 800.0), 216.0)
  assert_eq(split_size(12.0, true, true, 1000.0, 800.0), 150.0)
  assert_eq(split_size(600.0, true, false, 1000.0, 800.0), 550.0)
}

///|
test "pointer, arrow keys and resets respect the active pane and orientation" {
  let window = obj()
  let media = obj()
  let pane = obj()
  let events = obj()
  let style = obj()
  let storage = obj()
  let handle = obj()
  let dataset = obj()
  let first = obj()
  let register = fn(key : String, listener : Value) {
    events.set_with_string(key, listener)
  }
  media.set_with_string("addEventListener", register)
  media.set_with_string("matches", false)
  window.set_with_string("innerHeight", 800)
  window.set_with_string("matchMedia", fn(_ : String) { media })
  @js.globalThis.set_with_string("window", window)
  storage.set_with_string("getItem", fn(key : String) { prop(storage, key) })
  storage.set_with_string("setItem", fn(key : String, value : String) {
    storage.set_with_string(key, value)
  })
  @js.globalThis.set_with_string("localStorage", storage)
  first.set_with_string("offsetWidth", 440)
  first.set_with_string("offsetHeight", 250)
  style.set_with_string("setProperty", fn(key : String, value : String) {
    style.set_with_string(key, value)
    let field = if key == "--split-x" { "offsetWidth" } else { "offsetHeight" }
    first.set_with_string(field, number(arg(value.replace(old="px", new=""))))
  })
  style.set_with_string("removeProperty", fn(key : String) {
    style.set_with_string(key, undef())
  })
  pane.set_with_string("firstElementChild", first)
  pane.set_with_string("style", style)
  pane.set_with_string("clientWidth", 1000)
  dataset.set_with_string("resize", "providers")
  handle.set_with_string("dataset", dataset)
  handle.set_with_string("parentElement", pane)
  handle.set_with_string("addEventListener", register)
  let mut captured = 0
  handle.set_with_string("setPointerCapture", fn(id : Int32) { captured = id })
  attach_divider(handle)
  let gesture = fn(dx : Int32, dy : Int32) {
    let event = obj()
    event.set_with_string("pointerId", 3)
    event.set_with_string("button", 0)
    event.set_with_string("clientX", 615)
    event.set_with_string("clientY", 400)
    ignore(call(events, "pointerdown", [event]))
    event.set_with_string("clientX", 615 + dx)
    event.set_with_string("clientY", 400 + dy)
    ignore(call(events, "pointermove", [event]))
    ignore(call(events, "lostpointercapture", []))
  }
  let press = fn(key : String) {
    let event = obj()
    event.set_with_string("key", key)
    event.set_with_string("preventDefault", fn() { () })
    ignore(call(events, "keydown", [event]))
  }
  gesture(41, 5)
  assert_eq(captured, 3)
  assert_eq(text(prop(style, "--split-x")), "481px")
  press("ArrowRight")
  assert_eq(text(prop(style, "--split-x")), "505px")
  media.set_with_string("matches", true)
  ignore(call(events, "change", []))
  gesture(100, -55)
  assert_eq(text(prop(style, "--split-y")), "195px")
  press("ArrowDown")
  assert_eq(text(prop(style, "--split-y")), "219px")
  media.set_with_string("matches", false)
  style.set_with_string("--split-x", undef())
  ignore(call(events, "change", []))
  assert_eq(text(prop(style, "--split-x")), "505px")
  ignore(call(events, "dblclick", []))
  assert_true(absent(prop(style, "--split-x")))
  dataset.set_with_string("resize", "activity")
  media.set_with_string("matches", true)
  ignore(call(events, "change", []))
  assert_true(absent(prop(style, "--split-y")))
}
