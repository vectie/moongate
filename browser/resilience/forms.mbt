///|
using @js {type Value}

///|
using @dom {arg, prop, call, absent, text, each, obj, global, by_id}

///|
fn invoke(name : String, args : FixedArray[Value]) -> Value {
  call(@js.globalThis, name, args)
}

///|
fn string(value : Value) -> String {
  global("String").apply([value])
}

///|
fn truth(value : Value) -> Bool {
  global("Boolean").apply([value])
}

///|
fn get(data : Value, key : String) -> Value {
  if absent(data) {
    global("undefined")
  } else {
    prop(data, key)
  }
}

///|
fn input(id : String) -> String {
  text(get(by_id(id), "value"))
}

///|
fn selected_app() -> String {
  let app = input("resilience-app")
  if app == "" {
    "openclaw"
  } else {
    app
  }
}

///|
fn selected_provider() -> String {
  input("resilience-provider")
}

///|
fn set_input(id : String, value : Value) -> Unit {
  let node = by_id(id)
  if !absent(node) {
    node.set_with_string(
      "value",
      if absent(value) {
        ""
      } else {
        string(value)
      },
    )
  }
}

///|
fn update(id : String, value : Value) -> Unit {
  ignore(invoke("text", [arg(id), value]))
}

///|
#derive(Eq)
enum Form {
  Circuit
  Stream
}

///|
fn Form::fields(self : Form) -> Array[(String, String, Bool)] {
  match self {
    Circuit =>
      [
        ("circuit-failure-threshold", "failureThreshold", true),
        ("circuit-success-threshold", "successThreshold", true),
        ("circuit-timeout-seconds", "timeoutSeconds", true),
        ("circuit-error-rate-threshold", "errorRateThreshold", true),
        ("circuit-min-requests", "minRequests", true),
      ]
    Stream =>
      [
        ("stream-timeout-secs", "timeoutSecs", true),
        ("stream-max-retries", "maxRetries", true),
        ("stream-degraded-threshold-ms", "degradedThresholdMs", true),
        ("stream-codex-model", "codexModel", false),
        ("stream-claude-model", "claudeModel", false),
        ("stream-gemini-model", "geminiModel", false),
        ("stream-test-prompt", "testPrompt", false),
      ]
  }
}

///|
fn Form::dirty_flag(self : Form) -> String {
  match self {
    Circuit => "circuitFormDirty"
    Stream => "streamFormDirty"
  }
}

///|
fn Form::endpoint(self : Form) -> String {
  match self {
    Circuit => "circuitConfig"
    Stream => "streamCheckConfig"
  }
}

///|
fn Form::fill(self : Form, config : Value) -> Unit {
  if absent(config) || !config.is_object() {
    return
  }
  for (id, key, _) in self.fields() {
    set_input(id, prop(config, key))
  }
}

///|
fn Form::payload(self : Form) -> Value {
  let data = obj()
  for (id, key, numeric) in self.fields() {
    let value = arg(input(id))
    data.set_with_string(
      key,
      if numeric {
        invoke("number", [value])
      } else {
        value
      },
    )
  }
  data
}

///|
fn Form::apply(self : Form, result : Value) -> Unit {
  let ok = truth(prop(result, "ok"))
  let dirty = truth(global(self.dirty_flag()))
  if ok && !dirty {
    self.fill(prop(result, "data"))
  }
  let status = if dirty {
    "Unsaved changes"
  } else if ok {
    "Configured"
  } else {
    "Unavailable"
  }
  let id = if self == Circuit {
    "resilience-circuit-status"
  } else {
    "resilience-stream-status"
  }
  ignore(invoke("setSetupState", [arg(id), arg(status), arg(ok && !dirty)]))
}

///|
/// Preserve in-flight edits and the other form's unsaved changes.
fn save(kind : String) -> Value {
  let form = if kind == "circuit" { Circuit } else { Stream }
  let payload = form.payload()
  let path = prop(global("endpoints"), form.endpoint())
  let request = invoke("postJson", [path, payload])
  chain(request, fn(_result) {
    let stringify = fn(value : Value) {
      text(call(global("JSON"), "stringify", [value]))
    }
    if stringify(form.payload()) == stringify(payload) {
      @js.globalThis.set_with_string(form.dirty_flag(), false)
    }
    load()
  })
}
