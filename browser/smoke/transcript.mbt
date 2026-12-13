///|
fn transcript_node(key : String) -> Value {
  by_id("transcript-" + key)
}

///|
fn change(id : String, value : String, event : String) -> Unit {
  let node = transcript_node(id)
  node.set_with_string("value", value)
  let changed : Value = global("Event").new([event])
  ignore(call(node, "dispatchEvent", [changed]))
}

///|
fn transcript_check() -> Bool {
  let list = transcript_node("messages")
  let status = transcript_node("navigation-status")
  let rows = fn() -> String {
    let indices = []
    @dom.each(prop(list, "children"), fn(node) {
      indices.push(text(prop(prop(node, "dataset"), "sourceIndex")))
    })
    indices.join(",")
  }
  change("query", "kelvin", "input")
  guard rows() == "0" && content(query(list, "mark")) == "Kelvin" else {
    return false
  }
  change("query", "[slow]", "input")
  guard rows() == "1,2,5" &&
    absent(query(list, "img")) &&
    content(query(list, "mark")) == "[slow]" else {
    return false
  }
  change("role", "assistant", "change")
  guard rows() == "1,5" && content(status).contains("Match 1 of 2") else {
    return false
  }
  change("context", "2", "change")
  guard rows() == "0,1,2,3" && content(list).contains("Nearby context") else {
    return false
  }
  click(transcript_node("next"))
  guard rows() == "3,4,5,6,7" &&
    prop(transcript_node("next"), "disabled").cast() &&
    @dom.attr(query(list, "[aria-current=true]"), "data-source-index") == "5" else {
    return false
  }
  let output = call(@js.globalThis, "transcriptExport", [arg("json")])
  let json = text(prop(output, "content"))
  guard json.contains("\"sourceMessageCount\": 8") &&
    json.contains("\"messageCount\": 2") &&
    !json.contains("img") else {
    return false
  }
  click(transcript_node("previous"))
  guard content(status).contains("source message 2") else { return false }
  ignore(call(@js.globalThis, "navigateTranscriptMatch", [arg(99)]))
  guard content(status).contains("Match 2 of 2") else { return false }
  change("query", "slow", "input")
  guard content(status).contains("Match 1 of 2") else { return false }
  ignore(call(@js.globalThis, "navigateTranscriptMatch", [arg(-99)]))
  change("context", "5", "change")
  guard rows() == "0,1,2,3,4,5,6" else { return false }
  change("query", ".*", "input")
  guard rows() == "" &&
    content(status).contains("No matches") &&
    prop(transcript_node("json"), "disabled").cast() &&
    absent(call(@js.globalThis, "transcriptExport", [arg("json")])) else {
    return false
  }
  change("query", "", "input")
  click(transcript_node("clear"))
  rows() == "" &&
  absent(global("transcriptSnapshot")) &&
  prop(transcript_node("previous"), "disabled").cast()
}

///|
fn test_transcript() -> Unit {
  let payload =
    #|{"schema":"moongate.transcript.v1","sourceName":"fixture","format":"json","messageCount":8,"skippedRecords":0,"messages":[
    #|  {"role":"user","content":"Kelvin"},
    #|  {"role":"assistant","content":"Checking latency [slow]."},
    #|  {"role":"tool","content":"<img src=x onerror=alert(1)> latency [slow] 10ms"},
    #|  {"role":"assistant","content":"Provider omitted usage."},
    #|  {"role":"user","content":"Try another interval."},
    #|  {"role":"assistant","content":"Latency [slow] again."},
    #|  {"role":"tool","content":"Other result."},
    #|  {"role":"assistant","content":"Done."}
    #|]}
  let mut reads = 0
  let preview = fn(path : String, body : Value) -> Value {
    reads += 1
    let result = if path == "preview" &&
      text(prop(body, "format")) == "auto" &&
      reads <= 2 {
      Value::from_json_string(payload) catch {
        _ => @dom.obj()
      }
    } else {
      @dom.obj()
    }
    call(global("Promise"), "resolve", [result])
  }
  @js.globalThis.set_with_string("postJson", preview)
  guard prop(transcript_node("next"), "disabled").cast() else { return }
  let opened = call(@js.globalThis, "openTranscript", [])
  let check = fn() {
    if !transcript_check() || reads != 1 {
      return
    }
    let stale = call(@js.globalThis, "openTranscript", [])
    change("content", "source edited", "input")
    let stale_check = fn() {
      if !absent(global("transcriptSnapshot")) ||
        content(transcript_node("messages")) != "" {
        return
      }
      let invalid = call(@js.globalThis, "openTranscript", [])
      let invalid_check = fn() {
        if absent(global("transcriptSnapshot")) &&
          content(transcript_node("status")).contains("unreadable") &&
          reads == 3 {
          verified("transcript")
        }
      }
      ignore(call(invalid, "then", [arg(invalid_check)]))
    }
    ignore(call(stale, "then", [arg(stale_check)]))
  }
  ignore(call(opened, "then", [arg(check)]))
}
