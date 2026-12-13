///|
using @js {type Value}

///|
using @dom {
  arg,
  prop,
  call,
  absent,
  text,
  each,
  obj,
  global,
  by_id,
  query,
  on,
  listen,
  toggle,
}

///|
let steps : Array[(String, String, String)] = [
  (
    "基础信息", "填写姓名、邮箱与机构", "先填写姓名、邮箱与机构",
  ),
  (
    "赛道与材料", "选赛道并补齐作品资料", "基础信息已完成，继续选择赛道并补齐材料",
  ),
  (
    "确认提交", "同意协议并完成报名", "资料已经就绪，确认协议后即可提交",
  ),
]

///|
fn track_title(id : String) -> String {
  match id {
    "academic" => "🎓 学术龙虾 · 做科研的最强搭档"
    "productivity" => "⚡ 生产力龙虾 · 一人成军的效率引擎"
    "life" => "🏠 生活龙虾 · 把日子过好"
    _ => ""
  }
}

///|
fn current_step(value : (String) -> String) -> Int32 {
  for key in ["fullName", "email", "organization"] {
    if value(key).trim().is_empty() {
      return 1
    }
  }
  for
    key in [
      "track", "projectTitle", "projectDescription", "pdfUrl", "videoUrl", "posterUrl",
    ] {
    if value(key).trim().is_empty() {
      return 2
    }
  }
  3
}

///|
/// Only fixed labels and the current step number enter this markup.
fn render_progress(form : Value) -> Unit {
  let data : Value = global("FormData").new([form])
  let current = current_step(name => text(call(data, "get", [arg(name)])))
  by_id("progress-copy").set_with_string("textContent", steps[current - 1].2)
  let desktop = StringBuilder()
  let mobile = StringBuilder()
  for i, (name, detail, _) in steps {
    let index = i + 1
    let done = current > index
    let state = if done {
      "is-done"
    } else if current == index {
      "is-current"
    } else {
      ""
    }
    let mark = if done { "✓" } else { index.to_string() }
    let summary = if done {
      "已完成"
    } else if index == current {
      "当前步骤"
    } else {
      "步骤 \{index}"
    }
    let rail = if done { "is-done" } else { "" }
    let link = if index < steps.length() {
      "<div class=\"step-line \{rail}\"></div>"
    } else {
      ""
    }
    desktop.write_string(
      (
        $|<div class="step">
        $|  <div class="step-rail">
        $|    <div class="step-node \{state}">\{mark}</div>\{link}
        $|  </div>
        $|  <div class="step-copy"><small>\{summary}</small><strong>\{name}</strong><p>\{detail}</p></div>
        $|</div>
      ),
    )
    mobile.write_string(
      "<div class=\"progress-chip \{state}\">\{mark}. \{name}</div>",
    )
  }
  by_id("progress-panel").set_with_string("innerHTML", desktop.to_string())
  by_id("progress-mobile").set_with_string("innerHTML", mobile.to_string())
}

///|
fn valid_url(value : String, required : Bool) -> Bool {
  let raw = value.trim().to_owned()
  if raw.is_empty() {
    return !required
  }
  let url : Value = @js.Error_::wrap(fn() { global("URL").new([raw]) }) catch {
    _ => return false
  }
  text(prop(url, "protocol")) is ("http:" | "https:")
}

///|
fn error_message(message : String) -> Unit {
  let node = by_id("form-error")
  node.set_with_string("hidden", message.is_empty())
  node.set_with_string("textContent", message)
}

///|
fn validate(form : Value, track : Value) -> Bool {
  let mut invalid = false
  for key in ["pdfUrl", "videoUrl", "posterUrl", "repoUrl"] {
    let input = prop(prop(form, "elements"), key)
    let ok = valid_url(text(prop(input, "value")), key != "repoUrl")
    let field = call(input, "closest", [arg(".field")])
    if !absent(field) {
      toggle(field, "is-invalid", !ok)
    }
    if !ok {
      invalid = true
    }
  }
  let agreed : Bool = by_id("agree").get_with_string("checked")
  let message = if text(prop(track, "value")).is_empty() {
    "请选择一个参赛赛道。"
  } else if invalid {
    "请确保所有链接都可以正常访问后再提交。"
  } else if !agreed {
    "请先勾选同意参赛协议。"
  } else {
    ""
  }
  error_message(message)
  message.is_empty() && call(form, "reportValidity", []).cast()
}

///|
fn scroll_top() -> Unit {
  let options = obj()
  options.set_with_string("top", 0)
  options.set_with_string("behavior", "smooth")
  ignore(call(global("window"), "scrollTo", [options]))
}

///|
fn show_success(track : Value) -> Unit {
  let page = query(global("document"), ".page-main")
  let template = prop(by_id("success-template"), "content")
  let success = call(prop(template, "firstElementChild"), "cloneNode", [
    arg(true),
  ])
  query(success, "#success-track").set_with_string(
    "textContent",
    track_title(text(prop(track, "value"))),
  )
  listen(query(success, "#restart-button"), "click", fn() {
    ignore(call(success, "remove", []))
    page.set_with_string("hidden", false)
    scroll_top()
  })
  page.set_with_string("hidden", true)
  ignore(call(prop(global("document"), "body"), "appendChild", [success]))
  scroll_top()
}

///|
fn install_terms() -> Unit {
  let dialog = by_id("terms-dialog")
  let backdrop = by_id("terms-backdrop")
  let close = fn() {
    backdrop.set_with_string("hidden", true)
    ignore(call(dialog, "close", []))
  }
  listen(by_id("open-terms"), "click", fn() {
    backdrop.set_with_string("hidden", false)
    ignore(call(dialog, "showModal", []))
  })
  listen(by_id("close-terms"), "click", close)
  listen(backdrop, "click", close)
  listen(dialog, "close", fn() { backdrop.set_with_string("hidden", true) })
  on(dialog, "click", fn(event) {
    let rect = call(dialog, "getBoundingClientRect", [])
    let x : Double = event.get_with_string("clientX")
    let y : Double = event.get_with_string("clientY")
    let edge = fn(key : String) -> Double { rect.get_with_string(key) }
    if x < edge("left") ||
      x > edge("right") ||
      y < edge("top") ||
      y > edge("bottom") {
      close()
    }
  })
}

///|
fn main {
  let form = by_id("register-form")
  let grid = by_id("track-grid")
  let track = by_id("track-input")
  let submit = by_id("submit-button")
  on(grid, "click", fn(event) {
    let card = call(prop(event, "target"), "closest", [arg(".track-card")])
    if !absent(card) {
      let id = text(prop(prop(card, "dataset"), "track"))
      track.set_with_string("value", id)
      each(call(grid, "querySelectorAll", [arg(".track-card")]), fn(el) {
        toggle(
          el,
          "is-selected",
          text(prop(prop(el, "dataset"), "track")) == id,
        )
      })
      render_progress(form)
    }
  })
  listen(form, "input", fn() {
    error_message("")
    render_progress(form)
  })
  on(form, "submit", fn(event) {
    ignore(call(event, "preventDefault", []))
    let busy = fn(working : Bool) {
      submit.set_with_string("disabled", working)
      submit.set_with_string(
        "textContent",
        if working {
          "提交中…"
        } else {
          "提交参赛作品"
        },
      )
    }
    busy(true)
    if validate(form, track) {
      let ready = fn() {
        show_success(track)
        busy(false)
      }
      ignore(call(global("window"), "setTimeout", [arg(ready), arg(450)]))
    } else {
      busy(false)
    }
  })
  install_terms()
  render_progress(form)
}
