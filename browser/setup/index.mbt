///|
fn compare(a : Value, b : Value) -> Int32 {
  let rank = fn(row : Value) -> Int32 {
    let p = get(app(row), "priority")
    if absent(p) {
      100
    } else {
      global("Number").apply([p])
    }
  }
  let p = rank(a) - rank(b)
  if p != 0 {
    return p
  }
  for key in ["installed", "bound"] {
    if has(binding(a), key) != has(binding(b), key) {
      return if has(binding(a), key) { -1 } else { 1 }
    }
  }
  call(get(app(a), "label"), "localeCompare", [get(app(b), "label")]).cast()
}

///|
fn index_entry(item : Value) -> String {
  let group = get(item, "group")
  let states = get(item, "states")
  let items = Array::makei(size(group), fn(i) {
    let state = at(states, i)
    (
      $|<span class="app-pair">\{content(get(app(at(group,i)),"label"))}<span class="app-status \{esc(field(state,"tone"))}">\{html(field(state,"label"))}</span></span>
    )
  })
  let shared = if size(group) > 1 {
    "<small>" + html("Shared configuration") + "</small>"
  } else {
    ""
  }
  (
    $|<button type="button" data-target="\{esc(target(get(item,"row")))}" aria-controls="binding-editor">\{items.join("")}\{shared}</button>
  )
}

///|
fn render_rows(data : Value) -> Unit {
  set("bindingRows", call(call(data, "slice", []), "sort", [arg(compare)]))
  let index = node("binding-index")
  if absent(index) {
    return
  }
  let groups = array()
  let scroll = get(index, "scrollTop")
  let body = sections(
    rows(),
    fn(item) {
      if has(item, "absent") {
        (
          $|<div class="absent-app">\{content(get(item,"names"))}<span>\{html("Not detected")}</span></div>
        )
      } else {
        ignore(call(groups, "push", [item]))
        index_entry(item)
      }
    },
    index,
  )
  index.set_with_string("innerHTML", body)
  index.set_with_string("scrollTop", scroll)
  let preferred = global("preferredBindingProvider")
  set("preferredBindingProvider", nil())
  let matched = find(groups, g => {
    same(scope_of(get(g, "row")), get(preferred, "scope"))
  })
  let current = if truth(matched) {
    matched
  } else {
    fallback(
      find(groups, g => target(get(g, "row")) == text(global("dispatchTarget"))),
      at(groups, 0),
    )
  }
  node("binding-status").set_with_string("hidden", true)
  let panel = node("binding-editor")
  panel.set_with_string("hidden", !truth(current))
  node("dispatch-bar").set_with_string("hidden", !truth(current))
  if !truth(current) {
    return
  }
  let row = get(current, "row")
  let key = target(row)
  set("dispatchTarget", arg(key))
  if truth(matched) && has(preferred, "id") {
    ignore(
      call(global("bindingDrafts"), "set", [arg(key), get(preferred, "id")]),
    )
  }
  each(call(index, "querySelectorAll", [arg("button[data-target]")]), fn(
    button,
  ) {
    let pressed = field(get(button, "dataset"), "target") == key
    ignore(
      call(button, "setAttribute", [
        arg("aria-pressed"),
        arg(pressed.to_string()),
      ]),
    )
    if pressed {
      let section = call(button, "closest", [arg("details")])
      if truth(section) {
        section.set_with_string("open", true)
      }
    }
  })
  dispatch(groups, current)
  panel.set_with_string("innerHTML", editor(current))
  let select = @dom.query(panel, "[data-binding-provider]")
  if truth(select) {
    let id = choice(row)
    let entries = call(global("Array"), "from", [get(select, "options")])
    if id != "" && some(entries, o => field(o, "value") == id) {
      select.set_with_string("value", id)
    }
    ignore(watch(preview(select, row)))
    if truth(matched) && has(preferred, "focus") {
      ignore(call(select, "focus", []))
    }
  }
  if truth(call(global("bindingBusy"), "has", [arg(app_id(row))])) {
    disable(panel, "button,input,select")
  }
  render_plan()
}
