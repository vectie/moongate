///|
suberror InputError {
  Invalid(String)
}

///|
fn parse_object(raw : String, message : String) -> Value raise InputError {
  let result = Value::from_json_string(raw) catch {
    _ => raise Invalid("Invalid JSON. " + message)
  }
  guard !absent(result) &&
    result.is_object() &&
    !truth(call(global("Array"), "isArray", [result])) else {
    raise Invalid(message)
  }
  result
}

///|
fn keys(data : Value) -> Array[String] {
  let names = []
  each(call(global("Object"), "keys", [data]), fn(key) { names.push(text(key)) })
  names
}

///|
fn integer_map(id : String) -> Value raise InputError {
  let raw = input(id).trim().to_owned()
  let parsed = parse_object(
    if raw == "" {
      "{}"
    } else {
      raw
    },
    "Expected a JSON object keyed by provider ID",
  )
  for name in keys(parsed) {
    guard !name.trim().is_empty() &&
      truth(call(global("Number"), "isInteger", [prop(parsed, name)])) else {
      raise Invalid("Every provider value must be an integer")
    }
  }
  parsed
}

///|
fn reference(id : String, contract : String) -> Value raise InputError {
  let raw = input(id).trim().to_owned()
  guard raw != "" else {
    raise Invalid(
      "Paste a \{contract} JSON reference issued by the governing host",
    )
  }
  let parsed = parse_object(raw, contract + " must be a JSON object")
  guard text(prop(parsed, "contract_id")) == contract else {
    raise Invalid("Expected contract_id " + contract)
  }
  parsed
}

///|
fn payload(app_id : String, weights : Value, limits : Value) -> Value {
  let data = app_args(app_id)
  data.set_with_string(
    "policyId",
    input("routing-policy-id", default_value=app_id + ".routing"),
  )
  data.set_with_string(
    "mode",
    input("routing-policy-mode", default_value="priority"),
  )
  data.set_with_string("weights", weights)
  data.set_with_string("concurrencyLimits", limits)
  data
}

///|
fn handle(promise : Value, id~ : String = "routing-policy-status") -> Value {
  call(promise, "catch", [
    arg(fn(err : Value) {
      status(id, string(fallback(get(err, "message"), err)), bad=true)
      nil()
    }),
  ])
}

///|
fn ordinary_input() -> Value raise InputError {
  payload(
    app(),
    integer_map("routing-policy-weights"),
    integer_map("routing-policy-limits"),
  )
}

///|
fn save_shadow(event : Value) -> Value {
  if !absent(event) {
    ignore(call(event, "preventDefault", []))
  }
  if policy.saving {
    return resolved()
  }
  let data = ordinary_input() catch {
    Invalid(message) => {
      policy_status(message, bad=true)
      return resolved()
    }
  }
  policy.saving = true
  let request = invoke("postJson", [endpoint("routingPolicyConfigure"), data])
  let saved = chain(request, fn(result) {
    policy_status("Saved in shadow mode; live routing is unchanged.")
    if truth(get(result, "policy")) {
      chain(load(true), _ => result)
    } else {
      result
    }
  })
  call(handle(saved), "finally", [arg(fn() { policy.saving = false })])
}

///|
fn observe() -> Value {
  let app_id = app()
  let request = invoke("postJson", [
    endpoint("routingPolicyShadow"),
    app_args(app_id),
  ])
  handle(
    chain(request, fn(result) {
      if app_id == app() {
        render_policy(result, app_id)
        policy_status("Shadow decision recorded; live routing was unchanged.")
      }
      nil()
    }),
  )
}

///|
fn authorized_input(
  revision : Value,
  activate : Bool,
) -> Value raise InputError {
  let data = app_args(app())
  data.set_with_string(
    "actorPrincipal",
    reference("routing-actor-principal", "moonsuite.principal-ref.v1"),
  )
  data.set_with_string(
    "authorityDecision",
    reference(
      "routing-authority-decision", "moonsuite.authority-decision-ref.v1",
    ),
  )
  if activate {
    data.set_with_string("expectedRevision", revision)
  }
  data
}

///|
/// Activation and rollback remain separate, explicit actions. A shadow
/// draft does not itself grant permission to change routing.
fn change_policy(activate : Bool) -> Value {
  let revision = get(get(policy.data, "draft"), "revision")
  if activate && (!truth(revision) || policy.app_id != app()) {
    policy_status("A shadow policy is required before activation.", bad=true)
    return resolved()
  }
  let question = if activate {
    "Activate this reviewed provider-routing policy for its bounded canary fraction?"
  } else {
    "Roll back to the previous provider-routing policy?"
  }
  if !truth(call(global("window"), "confirm", [arg(question)])) {
    return resolved()
  }
  let data = authorized_input(revision, activate) catch {
    Invalid(message) => {
      policy_status(message, bad=true)
      return resolved()
    }
  }
  let path = if activate {
    "routingPolicyActivate"
  } else {
    "routingPolicyRollback"
  }
  let request = invoke("postJson", [endpoint(path), data])
  handle(
    chain(request, fn(receipt) {
      update("routing-receipt", arg(stringify(receipt)))
      policy_status(
        if activate {
          "Policy activated with a durable receipt."
        } else {
          "Rollback completed with a durable receipt."
        },
      )
      load(true)
    }),
  )
}

///|
fn benchmark() -> Value {
  status("benchmark-status", "Running fixed contract fixture…")
  let request = invoke("postJson", [endpoint("deterministicBenchmark")])
  let rendered = chain(request, fn(report) {
    update(
      "benchmark-mode",
      fallback(prop(report, "mode"), arg("deterministic-fixture")),
    )
    update("benchmark-claim", field(report, "claim_ceiling", "claimCeiling"))
    update(
      "benchmark-p95",
      arg(milliseconds(field(prop(report, "latency"), "p95_ms", "p95Ms"))),
    )
    let throughput = field(
      report, "output_tokens_per_second_milli", "outputTokensPerSecondMilli",
    )
    let milli : Double = invoke("number", [throughput]).cast()
    update(
      "benchmark-throughput",
      arg(
        text(call(arg(milli / 1000.0), "toLocaleString", [])) +
        " fixture tokens/s",
      ),
    )
    let live = prop(report, "live_provider")
    let fixture = live.is_bool() && !truth(live)
    status(
      "benchmark-status",
      if fixture {
        "Fixture complete. No provider request was timed."
      } else {
        "Unexpected live-provider flag; do not use this result as a fixture claim."
      },
      bad=!fixture,
    )
    nil()
  })
  handle(rendered, id="benchmark-status")
}
