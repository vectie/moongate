///|
fn split_size(
  value : Double,
  vertical : Bool,
  apps : Bool,
  width : Double,
  height : Double,
) -> Double {
  if vertical {
    value.max(150.0).min((height - 250.0).max(200.0))
  } else {
    let available = if width == 0.0 { value } else { width - 410.0 }
    value.min(available).max(if apps { 216.0 } else { 320.0 })
  }
}

///|
/// Remember each workspace and orientation independently. Storage can be
/// disabled by the host, in which case resizing remains local to this view.
fn attach_divider(handle : Value) -> Unit {
  let pane = prop(handle, "parentElement")
  let win = global("window")
  let media = call(win, "matchMedia", [arg("(max-width: 1100px)")])
  let vertical = fn() { truth(prop(media, "matches")) }
  let axis = fn() { if vertical() { "y" } else { "x" } }
  let name = fn() { text(prop(prop(handle, "dataset"), "resize")) }
  let key = fn() { "moongate.split." + name() + "." + axis() }
  let position = fn(event : Value) -> Double {
    event.get_with_string(if vertical() { "clientY" } else { "clientX" })
  }
  let current = fn() -> Double {
    prop(pane, "firstElementChild").get_with_string(
      if vertical() {
        "offsetHeight"
      } else {
        "offsetWidth"
      },
    )
  }
  let resize = fn(size : Double, persist : Bool) {
    let value = split_size(
      size,
      vertical(),
      name() == "apps",
      pane.get_with_string("clientWidth"),
      win.get_with_string("innerHeight"),
    )
    let property = arg("--split-" + axis())
    let style = prop(pane, "style")
    let pixels = if size == 0.0 { "0" } else { string(arg(value)) }
    if size == 0.0 {
      ignore(call(style, "removeProperty", [property]))
    } else {
      ignore(call(style, "setProperty", [property, arg(pixels + "px")]))
    }
    if persist {
      let _ : Value = @js.Error_::wrap(fn() {
        call(global("localStorage"), "setItem", [arg(key()), arg(pixels)])
      }) catch {
        _ => nil()
      }
    }
  }
  let restore = fn() {
    let saved : Value = @js.Error_::wrap(fn() {
      call(global("localStorage"), "getItem", [arg(key())])
    }) catch {
      _ => nil()
    }
    resize(number(saved), false)
  }
  let mut drag : (Int32, Double)? = None
  @dom.on(handle, "pointerdown", fn(event) {
    let button : Int32 = event.get_with_string("button")
    if button != 0 {
      return
    }
    let id : Int32 = event.get_with_string("pointerId")
    ignore(call(handle, "setPointerCapture", [arg(id)]))
    drag = Some((id, position(event) - current()))
  })
  @dom.on(handle, "pointermove", fn(event) {
    let pointer : Int32 = event.get_with_string("pointerId")
    if drag is Some((id, offset)) && id == pointer {
      resize(position(event) - offset, false)
    }
  })
  @dom.listen(handle, "lostpointercapture", fn() {
    if drag is Some(_) {
      resize(current(), true)
    }
    drag = None
  })
  @dom.listen(handle, "dblclick", fn() { resize(0.0, true) })
  @dom.on(handle, "keydown", fn(event) {
    let key = text(prop(event, "key"))
    let (previous, next) = if vertical() {
      ("ArrowUp", "ArrowDown")
    } else {
      ("ArrowLeft", "ArrowRight")
    }
    if key == previous {
      resize(current() - 24.0, true)
    } else if key == next {
      resize(current() + 24.0, true)
    } else if key == "Home" || key == "Enter" {
      resize(0.0, true)
    } else {
      return
    }
    ignore(call(event, "preventDefault", []))
  })
  @dom.listen(media, "change", restore)
  restore()
}
