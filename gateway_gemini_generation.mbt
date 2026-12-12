///|
// Native generation differs from model listing and token counting. JSON
// arrays and SSE encode the same candidate events; preserve the wire format.
async fn ProxyService::forward_gemini_generation(
  self : ProxyService,
  usage : UsageRequest,
  url : String,
  body : Json,
  w : @httpx.ResponseWriter,
) -> Unit {
  let (origin, path) = split_origin_and_path(url)
  let client = @http.Client::Client(origin)
  defer client.close()
  let ctx = usage.context
  usage.note_input(body)
  ctx.trace["explicitModel"] = Json(true)
  ctx.trace["sentModel"] = optional_string_json(ctx.model)
  ctx.trace["format"] = Json("gemini_native")
  let response = client.post(
    path,
    body,
    extra_headers=to_ci_headers({ "Content-Type": "application/json" }),
  ) catch {
    _ => {
      usage.record_upstream_error_status_with_provider(
        self,
        0,
        @status.BadGateway,
      )
      w.header().set("Content-Type", "application/json")
      w.write_header(@status.BadGateway)
      w.write("{\"error\":{\"message\":\"Gemini upstream unavailable\"}}")
      w.flush()
      return
    }
  }
  let progress = ctx.progress
  let mut tokens : TokenUsage? = None
  let mut bytes = 0
  fn observe(event : Json) {
    progress.observe(event, ctx.started_at_ms)
    if token_usage_from_gemini_response(event) is Some(value) {
      tokens = Some(value)
    }
    if event is { "modelVersion": String(model), .. } {
      ctx.trace["reportedModel"] = Json(model)
    }
  }
  let sse = response.headers
    .get("content-type")
    .unwrap_or("")
    .contains("text/event-stream")
  if !(response.code is (200..<=299)) || !sse {
    let raw = client.read_all().text() catch { _ => "" }
    w.header().set("Content-Type", "application/json")
    if !(response.code is (200..<=299)) {
      usage.record_upstream_error_status_with_provider(
        self,
        raw.length(),
        response.code,
      )
    } else {
      let parsed = @json.parse(raw) catch { _ => Json::null() }
      match parsed {
        Array(chunks) =>
          for event in chunks {
            observe(event)
          }
        _ => observe(parsed)
      }
      usage.settle_model(self, tokens, raw.length())
      if !(progress.outcome is (Completed | ToolCall)) {
        w.write_header(@status.BadGateway)
        w.write("{\"error\":{\"message\":\"\{progress.outcome.id()}\"}}")
        w.flush()
        return
      }
    }
    w.write_header(response.code)
    w.write(raw)
    w.flush()
    return
  }
  errdefer {
    if !progress.failed() {
      progress.outcome = Cancelled
    }
    @async.protect_from_cancel(() => usage.settle_model(self, tokens, bytes))
  }
  w.header().set("Content-Type", "text/event-stream")
  w.write_header(response.code)
  while (client.read_until("\n") catch { _ => None }) is Some(line) {
    guard line is [.. "data:", .. rest] else { continue }
    let data = rest.trim().to_owned()
    if data.is_empty() {
      continue
    }
    observe(@json.parse(data) catch { _ => Json::null() })
    if progress.failed() {
      break
    }
    w.write("data: \{data}\n\n")
    bytes += data.length()
    w.flush()
    if progress.outcome is (Completed | ToolCall) {
      break
    }
  }
  if !(progress.outcome is (Completed | ToolCall)) {
    w.write("data: {\"error\":{\"message\":\"\{progress.outcome.id()}\"}}\n\n")
    w.flush()
  }
  usage.settle_model(self, tokens, bytes)
}
