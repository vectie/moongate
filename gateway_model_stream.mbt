///|
async fn write_model_stream_error(
  w : @httpx.ResponseWriter,
  outcome : ModelOutcome,
  chat : Bool,
) -> Unit {
  let error = Json({
    "type": "upstream_error",
    "message": outcome.id(),
    "code": outcome.id(),
  })
  if chat {
    w.write("data: \{Json({"error": error}).stringify()}\n\n")
  } else {
    let event : Json = {
      "type": "response.failed",
      "response": { "status": "failed", "error": error },
    }
    ignore(write_codex_response_sse_event(w, event))
  }
  w.flush()
}

///|
// Shared pump for both cross-protocol bridges and both pass-through paths.
// Validate the source before synthesising any downstream terminal event.
async fn ProxyService::forward_model_stream(
  self : ProxyService,
  usage : UsageRequest,
  session : SessionService,
  client : @http.Client,
  first_line : String,
  chat_source : Bool,
  chat_target : Bool,
  model : String,
  request : Json,
  w : @httpx.ResponseWriter,
) -> Unit {
  defer client.close()
  let progress = usage.context.progress
  let id = generate_chat_completion_id()
  let created = @os.unix_seconds()
  let chat : ResponsesChatStream = {
    id,
    model,
    created,
    sent_text: false,
    tool_count: 0,
  }
  let bridge = if chat_source && !chat_target {
    Some(
      ChatToCodexResponsesStreamState::new_with_context(
        model,
        codex_chat_tool_context_from_responses_request(request),
      ),
    )
  } else {
    None
  }
  let events : Array[Json] = []
  let mut bytes = 0
  let mut tokens : TokenUsage? = None
  errdefer {
    progress.outcome = Cancelled
    @async.protect_from_cancel(() => usage.settle_model(self, tokens, bytes))
  }
  {
    w.header().set("Content-Type", "text/event-stream")
    w.header().set("Cache-Control", "no-cache")
    w.write_header(@status.Ok)
    if chat_target && !chat_source {
      w.write(
        "data: \{openai_chat_role_chunk(id, model, created).stringify()}\n\n",
      )
      w.flush()
    }
    let mut line = Some(first_line)
    while line is Some(raw) {
      if raw is [.. "data:", .. rest] {
        let data = rest.trim().to_owned()
        if data == "[DONE]" {
          break
        }
        if !data.is_empty() {
          let parsed = @json.parse(data) catch { _ => Json::null() }
          progress.observe(parsed, usage.context.started_at_ms)
          if !usage.context.trace.contains("reportedModel") {
            match parsed {
              { "model": String(id), .. }
              | { "response": { "model": String(id), .. }, .. } =>
                usage.context.trace["reportedModel"] = Json(id)
              _ => ()
            }
          }
          if chat_source {
            if parsed is { "usage": Object(_), .. } {
              tokens = token_usage_from_openai_response(parsed)
            }
          } else if parsed is { "response": response, .. } {
            if response is { "usage": Object(_), .. } {
              tokens = token_usage_from_codex_response_auto(response)
            }
            events.push(parsed)
          } else if parsed is { "type": "response.output_item.done", .. } {
            events.push(parsed)
          }
          if progress.failed() {
            break
          }
          if bridge is Some(state) {
            for event in state.push_chunk(parsed) {
              bytes += write_codex_response_sse_event(w, event)
            }
          } else if chat_source {
            w.write("data: \{data}\n\n")
            bytes += data.length()
            w.flush()
          } else if chat_target {
            bytes += chat.forward(parsed, w)
            if progress.outcome is (Completed | ToolCall) &&
              !chat.sent_text &&
              chat.tool_count == 0 {
              progress.outcome = Incomplete
              break
            }
          } else {
            bytes += write_codex_response_sse_event(w, parsed)
          }
          if !chat_source && progress.outcome is (Completed | ToolCall) {
            break
          }
        }
      }
      line = client.read_until("\n") catch {
        _ => {
          progress.outcome = UpstreamFailure
          None
        }
      }
    }
    if progress.outcome is (Completed | ToolCall) {
      if bridge is Some(state) {
        for event in state.finish() {
          events.push(event)
          bytes += write_codex_response_sse_event(w, event)
        }
      }
      if chat_source || chat_target {
        w.write("data: [DONE]\n\n")
      }
      w.flush()
      ignore(session.codex_chat_history.record_stream_events(events))
    } else {
      write_model_stream_error(w, progress.outcome, chat_target)
    }
  }
  usage.settle_model(self, tokens, bytes)
}
