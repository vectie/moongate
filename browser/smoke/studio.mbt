///|
fn studio_output(key : String, value : String) -> Unit {
  let document = global("document")
  let target = call(document, "createElement", [arg("pre")])
  target.set_with_string("id", key)
  target.set_with_string("textContent", value)
  ignore(call(prop(document, "body"), "appendChild", [target]))
}

///|
fn test_studio() -> Unit {
  let usage =
    #|{"schema":"moongate.usage-file.v1","sourceTotal":9,"data":[{"providerId":"recorded","model":"alpha","inputTokens":1000000,"outputTokens":100000,"totalCostUsd":5,"prompt":"PRIVATE_USAGE_PAYLOAD"},{"providerId":"recorded","model":"beta","inputTokens":2000000,"outputTokens":200000,"totalCostUsd":10},{"providerId":"recorded","model":"alpha","inputTokens":0,"outputTokens":0,"totalCostUsd":0},{"providerId":"other","model":"gamma","inputTokens":10,"totalCostUsd":3},{"model":"alpha","inputTokens":1,"outputTokens":0}],"sourceCoverageUnknown":true}
  let blobs : Array[Value] = []
  global("URL").set_with_string("createObjectURL", fn(blob : Value) {
    blobs.push(blob)
    "blob:fixture"
  })
  @dom.on(global("document"), "click", fn(event) {
    if text(prop(prop(event, "target"), "tagName")) == "A" {
      ignore(call(event, "preventDefault", []))
    }
  })
  let set = fn(key : String, value : String) {
    by_id(key).set_with_string("value", value)
  }
  let value = fn(key : String) { text(prop(by_id(key), "value")) }
  let hit = fn(key : String) { click(by_id(key)) }
  let message = fn() { content(by_id("message")) }
  let preview = fn() { content(by_id("preview")) }
  let target = fn() {
    set("targetProviderId", "candidate")
    set("targetModel", "small")
    set("inputUsdPerMillion", "1")
    set("outputUsdPerMillion", "2")
  }
  let row = fn(model : String, rate : String) {
    set("sourceProviderId", "recorded")
    set("sourceModel", model)
    target()
    set("inputUsdPerMillion", rate)
  }
  row("alpha", "1")
  hit("save")
  set("inputUsdPerMillion", "0.5")
  hit("save")
  hit("undo")
  guard preview().contains("\"inputUsdPerMillion\": 1") else { return }
  hit("new")
  row("alpha", "1")
  hit("save")
  guard message().contains("only one mapping") else { return }
  row("beta", "3")
  hit("save")
  guard message().contains("matching rates") else { return }
  set("inputUsdPerMillion", "")
  hit("save")
  guard message().contains("numeric rate") else { return }
  hit("download")
  guard blobs.is_empty() && message().contains("Save mapping edits") else {
    return
  }
  row("beta", "1")
  hit("save")
  hit("remove")
  hit("undo")
  set("name", "Two route rehearsal")
  hit("download")
  guard blobs.length() == 1 else { return }
  let received = fn(first : Value) {
    let data = text(first)
    guard data.contains("Two route rehearsal") &&
      data.contains("alpha") &&
      data.contains("beta") else {
      return
    }
    studio_output("manual-plan", data)
    set("import-text", data)
    hit("import")
    let before = preview()
    set("import-text", "{broken")
    hit("import")
    guard preview() == before else { return }
    set(
      "import-text", "{\"schema\":\"moongate.usage-route-plan.v1\",\"currency\":\"USD\",\"name\":\"Empty\",\"routes\":[]}",
    )
    hit("import")
    row("月", "0")
    set("sourceProviderId", "<img src=x onerror=alert(1)>")
    hit("save")
    guard preview().contains("<img") &&
      preview().contains("\"inputUsdPerMillion\": 0") &&
      absent(query(by_id("mapping"), "img")) else {
      return
    }
    hit("undo")
    let load = fn(raw : String) {
      set("usage-text", raw)
      fire(by_id("usage-text"), "input")
      hit("load-usage")
    }
    let choose = fn(i : String) {
      set("usage-pair", i)
      hit("use-usage-pair")
    }
    load(usage)
    let summary = content(by_id("usage-summary"))
    guard summary.contains("5 observed rows; sourceTotal 9") &&
      summary.contains("coverage is unknown") &&
      summary.contains("1 rows have missing") &&
      !summary.contains("PRIVATE_USAGE_PAYLOAD") &&
      content(by_id("usage-pair")).contains("2 observed rows") else {
      return
    }
    choose("")
    guard message().contains("Choose an observed") else { return }
    set("name", "Observed route rehearsal")
    for (i, model) in [("0", "alpha"), ("1", "beta")] {
      choose(i)
      guard value("sourceProviderId") == "recorded" &&
        value("sourceModel") == model &&
        value("name") == "Observed route rehearsal" &&
        value("targetModel") == "" &&
        value("inputUsdPerMillion") == "" else {
        return
      }
      target()
      hit("save")
    }
    choose("0")
    guard value("mapping") == "0" && value("targetModel") == "small" else {
      return
    }
    hit("download")
    guard blobs.length() == 2 else { return }
    let saved = preview()
    set("targetModel", "unsaved")
    choose("1")
    guard message().contains("Save mapping edits") &&
      value("targetModel") == "unsaved" else {
      return
    }
    load("{broken")
    guard prop(by_id("use-usage-pair"), "disabled").cast() &&
      content(by_id("usage-pair")) == "" &&
      preview() == saved &&
      value("targetModel") == "unsaved" else {
      return
    }
    load(usage)
    fire(by_id("usage-text"), "input")
    guard prop(by_id("use-usage-pair"), "disabled").cast() &&
      content(by_id("usage-summary")).contains("Load it again") else {
      return
    }
    let finish = fn(second : Value) {
      let plan = text(second)
      if !plan.contains("PRIVATE_USAGE_PAYLOAD") &&
        !plan.contains("inputTokens") &&
        plan.contains("Observed route rehearsal") &&
        plan.contains("alpha") &&
        plan.contains("beta") {
        studio_output("observed-plan", plan)
        studio_output("original-usage", usage + "\n")
        verified("studio")
      }
    }
    ignore(call(call(blobs[1], "text", []), "then", [arg(finish)]))
  }
  ignore(call(call(blobs[0], "text", []), "then", [arg(received)]))
}
