///|
using @js {type Value}

///|
using @dom {arg, prop, call, text, global, by_id, query, listen, absent}

///|
fn content(node : Value) -> String {
  text(prop(node, "textContent"))
}

///|
fn click(node : Value) -> Unit {
  ignore(call(node, "click", []))
}

///|
fn verified(name : String) -> Unit {
  prop(global("document"), "body").set_with_string("id", "verified-" + name)
}

///|
fn test_i18n() -> Unit {
  let api = global("MoonSuiteI18n")
  let lang = text(call(api, "locale", []))
  let chinese = lang == "zh-Hans"
  let label = fn(s : String) -> String { text(call(api, "label", [arg(s)])) }
  let target = query(by_id("interface-settings"), "#moonsuite-language")
  guard !absent(target) &&
    content(query(target, "span")) ==
    (if chinese { "界面语言" } else { "Interface language" }) &&
    text(prop(query(target, "select"), "value")) == lang &&
    label("  5 providers ") ==
    (if chinese { "  5 个账户 " } else { "  5 providers " }) &&
    label("my providers") == "my providers" &&
    content(by_id("name")) == "Filter accounts" &&
    content(by_id("title")) ==
    (if chinese { "筛选账户" } else { "Filter accounts" }) &&
    content(by_id("page")) ==
    (if chinese {
      "第 2 页 · 5–8 / 8 条请求"
    } else {
      "Showing 5–8 of 8 retained requests · Page 2"
    }) else {
    return
  }
  by_id("title").set_with_string("textContent", "Open transcript")
  by_id("field").set_with_string("placeholder", "First token p95: 300 ms")
  let check = fn() {
    if content(by_id("title")) ==
      (if chinese { "打开对话记录" } else { "Open transcript" }) &&
      text(prop(by_id("field"), "placeholder")) ==
      (if chinese {
        "首字延迟 p95：300 ms"
      } else {
        "First token p95: 300 ms"
      }) {
      verified(lang)
    }
  }
  ignore(call(global("window"), "setTimeout", [arg(check), arg(30)]))
}

///|
fn test_registration() -> Unit {
  let form = by_id("register-form")
  let page = query(global("document"), ".page-main")
  let put = fn(name : String, value : String) {
    let input = prop(prop(form, "elements"), name)
    input.set_with_string("value", value)
    let changed : Value = global("Event").new(["input"])
    ignore(call(form, "dispatchEvent", [changed]))
  }
  let submit = by_id("submit-button")
  guard content(by_id("progress-copy")) == "先填写姓名、邮箱与机构" else {
    return
  }
  put("fullName", "Demo")
  put("email", "demo@example.invalid")
  put("organization", "Demo")
  guard content(by_id("progress-copy")).has_prefix("基础信息已完成") else {
    return
  }
  put("projectTitle", "A synthetic title")
  put("projectDescription", "A synthetic description")
  for key in ["videoUrl", "posterUrl", "pdfUrl"] {
    put(key, "https://example.invalid/")
  }
  click(submit)
  guard content(by_id("form-error")) == "请选择一个参赛赛道。" else {
    return
  }
  click(query(form, "[data-track=academic] strong"))
  put("pdfUrl", "file:///invalid")
  click(submit)
  guard content(by_id("form-error")).has_prefix("请确保") else { return }
  put("pdfUrl", "https://example.invalid/test.pdf")
  click(submit)
  guard content(by_id("form-error")).has_prefix("请先勾选") else { return }
  click(by_id("open-terms"))
  guard prop(by_id("terms-dialog"), "open").cast() else { return }
  click(by_id("close-terms"))
  click(by_id("agree"))
  click(submit)
  let check = fn() {
    guard !absent(by_id("success-track")) &&
      content(by_id("success-track")).contains("学术龙虾") else {
      return
    }
    click(by_id("restart-button"))
    if absent(by_id("success-track")) && !prop(page, "hidden").cast() {
      verified("registration")
    }
  }
  ignore(call(global("window"), "setTimeout", [arg(check), arg(600)]))
}

///|
fn test_suite() -> Unit {
  let probe = fn(endpoint : String) -> Value {
    let result = @dom.obj()
    result.set_with_string("ok", true)
    let data = if endpoint == "status" {
      "{\"statusPath\":\"local.json\"}"
    } else {
      "{\"apps\":[{\"id\":\"moonbook\"},{\"id\":\"moondesk\"},{\"id\":\"other\"}],\"suiteIntegrations\":{\"moondesk\":{},\"moonbook\":{},\"other\":{}}}"
    }
    result.set_with_string(
      "data",
      Value::from_json_string(data) catch {
        _ => @dom.obj()
      },
    )
    call(global("Promise"), "resolve", [result])
  }
  @js.globalThis.set_with_string("safeGetJson", probe)
  let first = call(@js.globalThis, "loadSuite", [])
  let latest = call(@js.globalThis, "loadSuite", [])
  let both : FixedArray[Value] = [first, latest]
  let check = fn(results : Value) {
    let a : Value = results.get_with_index(0)
    let b : Value = results.get_with_index(1)
    let count : Int32 = b.get_with_string("warningCount")
    let table = by_id("suite-app-rows")
    guard prop(a, "stale").cast() &&
      count == 0 &&
      content(by_id("suite-status-path")) == "local.json" &&
      content(query(table, "td")) == "MoonDesk" &&
      content(query(table, "[data-connection=moondesk]")) == "Review connection" &&
      content(table).contains("Supported") else {
      return
    }
    verified("suite")
  }
  ignore(
    call(call(global("Promise"), "all", [arg(both)]), "then", [arg(check)]),
  )
}

///|
fn main {
  listen(global("document"), "DOMContentLoaded", fn() {
    if !absent(by_id("page-overview")) {
      test_dashboard()
    } else if !absent(by_id("binding-index")) {
      test_setup()
    } else if !absent(by_id("comparison-load")) {
      test_responses()
    } else if !absent(by_id("use-usage-pair")) {
      test_studio()
    } else if !absent(by_id("routing-policy-form")) {
      test_allocations()
    } else if !absent(by_id("transcript-form")) {
      test_transcript()
    } else if !absent(by_id("suite-app-rows")) {
      test_suite()
    } else if absent(by_id("register-form")) {
      test_i18n()
    } else {
      test_registration()
    }
  })
}
