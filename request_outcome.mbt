///|
// A request ends once, even when its HTTP transport was already accepted.
priv enum ModelOutcome {
  Pending
  Completed
  ToolCall
  Incomplete
  UpstreamFailure
  Cancelled
}

///|
fn ModelOutcome::id(self : ModelOutcome) -> String {
  match self {
    Pending => "missing_terminal"
    Completed => "completed"
    ToolCall => "tool_call"
    Incomplete => "incomplete"
    UpstreamFailure => "upstream_error"
    Cancelled => "cancelled"
  }
}

///|
priv struct ModelProgress {
  mut outcome : ModelOutcome
  mut has_text : Bool
  mut has_tool : Bool
  mut first_event_ms : Int32?
  mut first_output_ms : Int32?
}

///|
fn ModelProgress::new() -> ModelProgress {
  {
    outcome: Pending,
    has_text: false,
    has_tool: false,
    first_event_ms: None,
    first_output_ms: None,
  }
}

///|
fn ModelProgress::complete(self : ModelProgress) -> Unit {
  self.outcome = if self.has_tool {
    ToolCall
  } else if self.has_text {
    Completed
  } else {
    Incomplete
  }
}

///|
fn ModelProgress::failed(self : ModelProgress) -> Bool {
  self.outcome is (Incomplete | UpstreamFailure | Cancelled)
}

///|
fn model_text(obj : Map[String, Json], key : String) -> Bool {
  obj.get(key) is Some(String(value)) && !value.is_empty()
}

///|
fn ModelProgress::observe(
  self : ModelProgress,
  event : Json,
  started : Int32,
) -> Unit {
  if self.failed() {
    return
  }
  guard event is Object(obj) else {
    self.outcome = UpstreamFailure
    return
  }
  if self.first_event_ms is None {
    self.first_event_ms = Some(max_int(0, @async.now().to_int() - started))
  }
  if obj.contains("error") && obj["error"] != Json::null() {
    self.outcome = UpstreamFailure
    return
  }
  match json_string_from_map(obj, "type").unwrap_or("") {
    "error" | "response.failed" => self.outcome = UpstreamFailure
    "response.cancelled" => self.outcome = Cancelled
    "response.incomplete" => self.outcome = Incomplete
    "response.output_text.delta" | "response.refusal.delta" =>
      if model_text(obj, "delta") {
        self.has_text = true
      }
    "response.output_item.done" =>
      if obj.get("item")
        is Some({ "type": String("function_call" | "custom_tool_call"), .. }) {
        self.has_tool = true
      }
    "response.completed" =>
      if obj.get("response") is Some(Object(response)) {
        self.response_body(response)
      } else {
        self.outcome = Incomplete
      }
    "content_block_start" =>
      if obj.get("content_block") is Some(Object(block)) {
        if block.get("type") == Some(Json("tool_use")) {
          self.has_tool = true
        }
        if model_text(block, "text") {
          self.has_text = true
        }
      }
    "content_block_delta" =>
      if obj.get("delta") is Some(Object(delta)) && model_text(delta, "text") {
        self.has_text = true
      }
    "message_delta" =>
      if obj.get("delta") is Some({ "stop_reason": String("max_tokens"), .. }) {
        self.outcome = Incomplete
      }
    "message_stop" => self.complete()
    _ =>
      if obj.get("choices") is Some(Array(choices)) {
        for choice in choices {
          guard choice is Object(fields) else { continue }
          if fields.get("delta") is Some(Object(delta)) {
            if model_text(delta, "content") || model_text(delta, "refusal") {
              self.has_text = true
            }
            if (
                delta.get("tool_calls") is Some(Array(calls)) &&
                calls.any(call => {
                  call is { "function": { "name": String(name), .. }, .. } &&
                  !name.is_empty()
                })
              ) ||
              (
                delta.get("function_call") is Some(Object(call)) &&
                model_text(call, "name")
              ) {
              self.has_tool = true
            }
          }
          match fields.get("finish_reason") {
            Some(String("tool_calls" | "function_call")) if !self.has_tool =>
              self.outcome = Incomplete
            Some(String("stop" | "tool_calls" | "function_call")) =>
              self.complete()
            Some(String("error")) => self.outcome = UpstreamFailure
            Some(String(_)) => self.outcome = Incomplete
            _ => ()
          }
          if self.failed() {
            break
          }
        }
      } else if obj.get("candidates") is Some(Array(candidates)) {
        for candidate in candidates {
          guard candidate is Object(fields) else { continue }
          if fields.get("content") is Some({ "parts": Array(parts), .. }) {
            for part in parts {
              guard part is Object(p) else { continue }
              if p.contains("functionCall") {
                self.has_tool = true
              }
              if model_text(p, "text") && p.get("thought") != Some(Json(true)) {
                self.has_text = true
              }
            }
          }
          match fields.get("finishReason") {
            Some(String("STOP")) => self.complete()
            Some(String(_)) => self.outcome = Incomplete
            _ => ()
          }
        }
      }
  }
  if self.first_output_ms is None && (self.has_text || self.has_tool) {
    self.first_output_ms = Some(max_int(0, @async.now().to_int() - started))
  }
}

///|
fn ModelProgress::response_body(
  self : ModelProgress,
  response : Map[String, Json],
) -> Unit {
  if response.contains("error") && response["error"] != Json::null() {
    self.outcome = UpstreamFailure
    return
  }
  match response.get("status") {
    Some(String("failed")) => self.outcome = UpstreamFailure
    Some(String("cancelled")) => self.outcome = Cancelled
    Some(String("completed")) | None => {
      if response.get("output") is Some(Array(items)) {
        for item in items {
          if item
            is {
              "type": String(
                "function_call"
                | "custom_tool_call"
                | "tool_search_call",
              ),
              ..
            } {
            self.has_tool = true
          } else if item is { "type": String("message"), .. } &&
            provider_test_has_output(item) {
            self.has_text = true
          }
        }
      }
      if model_text(response, "output_text") {
        self.has_text = true
      }
      self.complete()
    }
    _ => self.outcome = Incomplete
  }
}

///|
async fn UsageRequest::accept_model_body(
  self : UsageRequest,
  proxy : ProxyService,
  body : Json,
  format : String,
  bytes : Int32,
  tokens : TokenUsage?,
  w : @httpx.ResponseWriter,
) -> Bool {
  let progress = self.context.progress
  if body is Object(obj) {
    if format == "openai_responses" {
      if obj.get("object") == Some(Json("response.compaction")) &&
        obj.get("output") is Some(Array([_, ..])) {
        progress.outcome = Completed
      } else {
        progress.response_body(obj)
      }
    } else if provider_test_completed_json(body, format) {
      progress.outcome = if body
        is {
          "choices": Array(
            [{ "message": { "tool_calls": Array([_, ..]), .. }, .. }, ..],
          ),
          ..
        } ||
        body is { "content": Array([{ "type": "tool_use", .. }, ..]), .. } {
        ToolCall
      } else {
        Completed
      }
    } else {
      progress.outcome = UpstreamFailure
    }
    if response_model_from_json(body, ["model", "modelVersion"]) is Some(model) {
      self.context.trace["reportedModel"] = Json(model)
    }
  } else {
    progress.outcome = UpstreamFailure
  }
  self.settle_model(proxy, tokens, bytes)
  if progress.outcome is (Completed | ToolCall) {
    return true
  }
  w.header().set("Content-Type", "application/json")
  w.write_header(@status.BadGateway)
  w.write(
    "{\"error\":{\"type\":\"upstream_error\",\"message\":\"\{progress.outcome.id()}\"}}",
  )
  w.flush()
  false
}
