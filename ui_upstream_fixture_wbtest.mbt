///|
// Opt-in loopback upstream for UI qualification; never a live-provider claim.
#skip("Interactive UI qualification: run explicitly with --include-skipped")
async test "loopback upstream for provider editor qualification" {
  let server = @httpx.Server::new("127.0.0.1", 15734)
  defer server.close()
  // The companion page exercises the app's saved model, not an extra test
  // provider. Keep both endpoints fixed to this opt-in loopback fixture.
  let mut workspace = ""
  let wire : Array[String] = []
  @async.with_task_group(group => {
    group.spawn_bg(
      () => {
        server.serve((r, w) => {
          w.header().set("Content-Type", "application/json")
          let input = r.body.read_all().text()
          if r.path == "/client" && workspace != "" {
            let result = if moon_binding_moon_entry(workspace)
              is Some(
                {
                  "baseUrl": "http://127.0.0.1:15733/openclaw/v1",
                  "models": Array([{ "id": String(model), .. }, ..]),
                  ..
                },
              ) {
              if r.method_ == Post {
                let before = wire.length()
                let (response, data) = @http.post(
                  "http://127.0.0.1:15733/openclaw/v1/chat/completions",
                  (
                    {
                      "model": model,
                      "messages": [
                        { "role": "user", "content": "fixture-fast" },
                      ],
                    } : Json),
                )
                let sent = wire[before:].to_owned().join(", ")
                let outcome = match @json.parse(data.text()) {
                  {
                    "choices": Array(
                      [{ "message": { "content": String(text), .. }, .. }, ..],
                    ),
                    ..
                  } => text
                  { "error": { "code": String(code), .. }, .. } => code
                  _ => "Unexpected response"
                }
                "HTTP \{response.code} · \{outcome} · Requested: \{model} · Received upstream: \{if sent == "" { "none" } else { sent }}"
              } else {
                "Connected: " + model
              }
            } else {
              "Not connected"
            }
            w.header().set("Content-Type", "text/html; charset=utf-8")
            w.write_header(200)
            w.write(
              "<!doctype html><title>MoonGate fixture client</title><form method=post><button>Send chat</button></form>",
            )
            w.write(@html.p(result).render_to_string())
            w.flush()
            return
          }
          if r.path.has_suffix("/chat/completions") && workspace != "" {
            wire.push(
              json_string_field(@json.parse(input), "model").unwrap_or("?"),
            )
          }
          if input.contains("\"stream\":true") {
            w.header().set("Content-Type", "text/event-stream")
            let id = generate_request_log_id()
            fn frame(choice : Json) -> String {
              let chunk : Json = {
                "id": id,
                "object": "chat.completion.chunk",
                "created": trend_now_seconds(),
                "model": "fixture-reported",
                "choices": [choice],
              }
              "data: " + chunk.stringify() + "\n\n"
            }
            w.write(frame({ "index": 0, "delta": { "role": "assistant" } }))
            w.flush()
            @async.sleep(if input.contains("fixture-slow") { 6500 } else { 35 })
            if input.contains("fixture-error") {
              w.write("data: {\"error\":{\"code\":\"RuntimeUnavailable\"}}\n\n")
            } else {
              w.write(frame({ "index": 0, "delta": { "content": "OK" } }))
              w.flush()
              @async.sleep(75)
              w.write(
                frame({ "index": 0, "delta": {}, "finish_reason": "stop" }) +
                "data: [DONE]\n\n",
              )
            }
            w.flush()
            return
          }
          let body = if r.path.has_suffix("/models") {
            "{\"data\":[{\"id\":\"fixture-free:free\"},{\"id\":\"fixture-second\"}]}"
          } else if r.path.has_prefix("/invalid") {
            "<html>HTTP 200 is not a completed model response</html>"
          } else {
            "{\"id\":\"chatcmpl-cleanup-fixture\",\"object\":\"chat.completion\",\"model\":\"fixture-free:free\",\"choices\":[{\"index\":0,\"message\":{\"role\":\"assistant\",\"content\":\"OK\"},\"finish_reason\":\"stop\"}],\"usage\":{\"prompt_tokens\":2,\"completion_tokens\":1,\"total_tokens\":3}}"
          }
          w.write(body)
          w.flush()
        })
      },
      no_wait=true,
      allow_failure=true,
    )
    if @env.get_env_var("MOONGATE_UI_FIXTURE") == Some("1") {
      @fsx.with_temporary_directory("gate-ui-XXXXXX", async fn(tmp) {
        let root = @fs.realpath(tmp)
        let old = @os.getenv("MOONSUITE_WORKSPACE_ROOT") catch { _ => None }
        defer moon_wbtest_restore_env("MOONSUITE_WORKSPACE_ROOT", old)
        @os.setenv("MOONSUITE_WORKSPACE_ROOT", root, overwrite=true)
        workspace = root
        let desk = moon_binding_moondesk_service_path(root)
        @fsx.make_directory(
          @pathx.dirname(desk),
          recursive=true,
          exists_ok=true,
        )
        @fsx.write_to_file(
          desk,
          "{\"kind\":\"moondesk-moonclaw-service.v1\",\"version\":\"fixture\"}",
          create=0o600,
        )
        let gateway = Gateway::new(port=15733)
        let listener = @httpx.Server::new("127.0.0.1", 15733)
        defer listener.close()
        gateway.control.initialize()
        gateway.usage.stats.enable_persistent_store()
        for name in ["Lunar", "Solar"] {
          let solar = name == "Solar"
          gateway.proxy.provider_router.upsert_provider(
            ProviderRouteTarget::new(
              app_type="openclaw",
              provider_id=name,
              provider_name=name,
              api_format=Some("openai_chat"),
              base_url=Some("http://127.0.0.1:15734/v1"),
              api_key=Some("fixture-only"),
              settings_config=Some({
                "billingSource": if solar {
                  "plan"
                } else {
                  "metered"
                },
              }),
              model_mapping=Some(
                ModelMapping::new(
                  default_model=Some(
                    if solar {
                      "fixture-second"
                    } else {
                      "fixture-free:free"
                    },
                  ),
                ),
              ),
            ),
          )
        }
        if @env.get_env_var("MOONGATE_UI_QUEUE") == Some("1") {
          let router = gateway.proxy.provider_router
          router.set_failover_queue("openclaw", ["Lunar", "Solar"])
          router.set_auto_failover("openclaw", true)
        }
        @async.with_task_group(servers => {
          servers.spawn_bg(() => gateway.serve_routes(listener), no_wait=true)
          @async.sleep(1800000)
        })
      })
    } else {
      @async.sleep(600_000)
    }
  })
}
