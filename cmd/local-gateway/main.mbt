///|
/// Dedicated, single-deployment OpenAI listener. Catalog queries never
/// compete with generation and requests cannot select a different origin.
fn catalog(reply : Json, model : String) -> Json raise {
  guard reply is { "data": Array(items), .. } else { fail("Missing catalog") }
  for row in items {
    if row
      is {
        "id": String(id),
        "max_input_tokens": input,
        "max_output_tokens": output,
        "supports_tool_calls": true,
        "input_modalities": modes,
        ..
      } &&
      id == model {
      let entry : Json = {
        "id": model,
        "slug": model,
        "context_window": input,
        "input_modalities": modes,
        "max_output_tokens": output,
        "supports_tool_calls": true,
      }
      return {
        "models": [entry],
        "data": [entry],
        "roles": { "thinking": model, "coding": model, "emergence": model },
      }
    }
  }
  fail("Requested tool-capable deployment unavailable")
}

///|
fn prepare(
  raw : Json,
  model : String,
  max_output : Json,
) -> (String, Bool, Int32, Int32) raise {
  guard raw is Object(fields) &&
    raw is { "model": String(name), "messages": Array(turns), .. } &&
    name == model &&
    !turns.is_empty() else {
    fail("wrong model")
  }
  if !fields.contains("max_tokens") && !fields.contains("max_completion_tokens") {
    fields["max_completion_tokens"] = max_output
  }
  let mut calls = 0
  let mut results = 0
  for turn in turns {
    match turn {
      { "role": "assistant", "tool_calls": Array(items), .. } =>
        calls += items.length()
      { "role": "tool", .. } => results += 1
      _ => ()
    }
  }
  (raw.stringify(), raw is { "stream": true, .. }, calls, results)
}

///|
async fn send(c : @http.ServerConnection, code : Int32, value : Json) -> Unit {
  c.send_response(code, if code == 200 { "OK" } else { "Error" }, extra_headers={
    "Content-Type": "application/json",
  })
  c.write(value.stringify())
  c.end_response()
}

///|
async fn main {
  guard @env.args() is [_, port, origin, base, model, file] &&
    origin.has_prefix("https://") &&
    !origin[8:].contains("/") &&
    base.has_prefix("/") &&
    !base.contains("?") &&
    @string.parse_int(port) > 0 else {
    fail("PORT HTTPS_ORIGIN API_PATH MODEL PRIVATE_KEY_FILE")
  }
  let key = @fs.read_file(file).text().trim().to_owned()
  guard !key.is_empty() && !key.contains("\n") && !key.contains("\r") else {
    fail("Invalid credential")
  }
  let headers : Map[@http.CaseInsensitiveString, String] = {
    "Authorization": "Bearer " + key,
    "Content-Type": "application/json",
  }
  let info = @async.with_timeout(30000, () => {
    let (resp, body) = @http.get(origin + base + "/models", headers~)
    guard resp.code == 200 else { fail("Catalog HTTP \{resp.code}") }
    catalog(@json.parse(body.text()), model)
  })
  guard info is { "models": [{ "max_output_tokens": limit, .. }], .. } else {
    fail("Missing output budget")
  }
  let addr = "127.0.0.1:" + port
  let server = @http.Server(@socket.Addr::parse(addr))
  defer server.close()
  let slot = @async.Mutex()
  server.run_forever(
    async fn(req, body, c) {
      guard req.headers.get("Origin") is None &&
        req.headers.get("Host") == Some(addr) else {
        send(c, 403, { "error": "local clients only" })
        return
      }
      match (req.meth, req.path) {
        (Get, "/health") => send(c, 200, { "status": "ok", "model": model })
        (Get, "/v1/models" | "/openclaw/v1/models") => send(c, 200, info)
        (Post, "/openclaw/v1/chat/completions" | "/v1/chat/completions") => {
          let trace_id = req.headers
            .get("X-MoonSuite-Trace-Id")
            .unwrap_or("lg-" + @env.now().to_string())
          let span_id = req.headers
            .get("X-MoonSuite-Span-Id")
            .unwrap_or("span-" + @env.now().to_string())
          let parent_span_id = req.headers
            .get("X-MoonSuite-Parent-Span-Id")
            .unwrap_or("")
          let buf = @buffer.Buffer()
          while body.read_some(max_len=8192) is Some(bytes) {
            if buf.length() + bytes.length() > 8388608 {
              send(c, 413, { "error": "request too large" })
              return
            }
            buf.write_bytesview(bytes)
          }
          let (payload, stream, calls, results) = prepare(
            @json.parse(@utf8.decode(buf.to_bytes())),
            model,
            limit,
          ) catch {
            _ => {
              send(c, 400, { "error": "invalid request or unbound model" })
              return
            }
          }
          let queued = @env.now()
          slot.acquire()
          defer slot.release()
          let start = @env.now()
          let mut started = false
          try {
            let client = @http.Client(origin, headers~)
            defer client.close()
            let reply = @async.with_timeout(240000, () => {
              client.post(base + "/chat/completions", payload)
            })
            let status = reply.code
            if status != 200 {
              send(c, status, {
                "error": { "message": "local upstream HTTP \{status}" },
              })
            } else {
              started = true
              c.send_response(200, "OK", extra_headers={
                "Content-Type": if stream {
                  "text/event-stream"
                } else {
                  "application/json"
                },
                "X-MoonSuite-Trace-Id": trace_id,
                "X-MoonSuite-Span-Id": span_id,
              })
              while @async.with_timeout(240000, () => {
                      client.read_some(max_len=8192)
                    })
                    is Some(bytes) {
                c.write(bytes)
                c.flush()
              }
              c.end_response()
            }
            let record : Json = {
              "contract_id": "moonsuite.trace.v1",
              "trace_id": trace_id,
              "span_id": span_id,
              "parent_span_id": parent_span_id,
              "product": "moongate",
              "operation": "llm.chat_completions",
              "model": model,
              "http": status,
              "wait_ms": start - queued,
              "elapsed_ms": @env.now() - start,
              "history_calls": calls,
              "history_results": results,
              "bytes": payload.length(),
              "stream": stream,
            }
            @io.Writer::write(@stdio.stderr, record.stringify() + "\n")
          } catch {
            _ =>
              if started {
                c.close()
              } else {
                send(c, 502, { "error": "local upstream unavailable" })
              }
          }
        }
        _ => send(c, 404, { "error": "unknown route" })
      }
    },
    allow_failure=true,
  )
}
