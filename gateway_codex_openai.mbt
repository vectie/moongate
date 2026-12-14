///|
fn codex_forward_failed_error_message(
  provider_name : String,
  request_model : String,
  endpoint : String,
  cause : String,
) -> String {
  body_snippet(
    "MoonGate local proxy failed while handling Codex endpoint \{endpoint}. Provider: \{provider_name}; model: \{request_model}; cause: Codex upstream request failed: \{cause}",
    1800,
  )
}

///|
fn codex_forward_failed_error_json(
  provider : ProviderRouteTarget,
  request_model : String,
  endpoint : String,
  cause : String,
) -> Json {
  Json({
    "error": Json({
      "message": Json::string(
        codex_forward_failed_error_message(
          provider.provider_name,
          request_model,
          endpoint,
          cause,
        ),
      ),
      "type": Json::string("proxy_error"),
      "code": Json::string("moongate_forward_failed"),
      "param": Json::null(),
      "provider": Json::string(provider.provider_name),
      "model": Json::string(request_model),
      "endpoint": Json::string(endpoint),
    }),
  })
}

///|
fn codex_forward_failed_error_body(
  provider : ProviderRouteTarget,
  request_model : String,
  endpoint : String,
  cause : String,
) -> String {
  codex_forward_failed_error_json(provider, request_model, endpoint, cause).stringify()
}

///|
fn codex_chat_bridge_request(
  provider : ProviderRouteTarget,
  request : Json,
  client_model : String,
  original_chat_request~ : Json? = None,
) -> Json {
  // A Chat client talking to a Chat provider needs no lossy protocol roundtrip.
  // Preserve explicit vendor controls (e.g. Ark thinking disabled), JSON output
  // format and token options here; do not put them on the Codex OAuth request.
  let chat_request = original_chat_request.unwrap_or_else(() => {
    codex_responses_request_to_openai_chat_completion(request, client_model).unwrap_or(
      request,
    )
  })
  guard chat_request is Object(fields) else { return chat_request }
  let obj = fields.copy()
  obj["model"] = Json::string(provider.map_model_for_upstream(client_model))
  Json::object(obj)
}

///|
fn apply_openclaw_codex_reasoning(
  app_type : String,
  request : Json,
  effort : String?,
) -> Json {
  guard app_type == "openclaw" &&
    effort is Some(effort) &&
    ["low", "medium", "high", "xhigh"].contains(effort) &&
    request is Object(fields) else {
    return request
  }
  let updated = fields.copy()
  let reasoning = match fields.get("reasoning") {
    Some(Object(reasoning)) => reasoning.copy()
    _ => Map([])
  }
  reasoning["effort"] = Json::string(effort)
  updated["reasoning"] = Json::object(reasoning)
  Json::object(updated)
}

///|
fn openclaw_codex_request(app_type : String, request : Json) -> Json {
  let effort = @os.getenv("MOONGATE_OPENCLAW_CODEX_REASONING_EFFORT") catch {
    _ => None
  }
  apply_openclaw_codex_reasoning(app_type, request, effort)
}

///|
async fn ProxyService::handle_codex_responses(
  self : ProxyService,
  auth : AuthService,
  usage : UsageService,
  session_store : SessionService,
  model : String,
  r : @httpx.RequestReader,
  w : @httpx.ResponseWriter,
  compact~ : Bool = false,
  app_type~ : String = "codex",
) -> Unit {
  if app_type == "openclaw" &&
    !env_bool_default(["MOONGATE_OPENCLAW_RESPONSES_ENABLED"], false) {
    w.header().set("Content-Type", "application/json")
    w.write_header(@status.NotFound)
    w.write(
      "{\"error\":{\"message\":\"OpenClaw Responses transport is disabled\",\"type\":\"not_found\"}}",
    )
    w.flush()
    return
  }
  let body = r.body.read_all()
  let body_str = body.text()
  let usage = usage.begin_request(body_str.length())
  usage.track_round(
    app_type,
    r.headers.get("x-moongate-round"),
    evidence?=if r.headers.get("x-moongate-evidence") == Some("sha256") {
      Some(body_str)
    } else {
      None
    },
  )
  defer usage.detach_round()
  usage.record_request_context(app_type, model)
  let json_result : Result[Json, Error] = moon_result(() => {
    @json.parse(body_str)
  })
  match json_result {
    Err(_) => {
      usage.record_bad_request_with_provider(self)
      w.header().set("Content-Type", "application/json")
      w.write_header(@status.BadRequest)
      w.write(
        "{\"error\":{\"message\":\"Invalid JSON\",\"type\":\"invalid_request_error\"}}",
      )
      w.flush()
      return
    }
    Ok(json) => {
      usage.note_input(json)
      let stream = json_bool_field(json, "stream").unwrap_or(false)
      usage.record_stream_mode(stream)
      let request = normalize_codex_oauth_request(json)
      let client_format = moon_client_format_for_request(
        r.path.to_owned(),
        Some(json),
      ).to_string()
      let session = extract_client_session_context(
        r.headers,
        json,
        client_format,
      )
      ignore(usage.bind_routing_session(self, app_type, session.session_id))
      let upstream_session_id = session.upstream_session_id()
      usage.record_request_context(
        app_type,
        json_string_field(json, "model").unwrap_or(model),
        session_id=Some(session.session_id),
      )
      let endpoint = codex_backend_responses_endpoint(
        compact,
        request_path=r.path,
      )
      if stream {
        self.forward_streaming_codex_response(
          auth, usage, session_store, model, request, endpoint, upstream_session_id,
          app_type, w,
        )
      } else {
        self.forward_non_streaming_codex_response(
          auth, usage, session_store, model, request, endpoint, upstream_session_id,
          app_type, w,
        )
      }
    }
  }
}

///|
async fn ProxyService::handle_chat_completions(
  self : ProxyService,
  auth : AuthService,
  usage : UsageService,
  session_store : SessionService,
  model : String,
  r : @httpx.RequestReader,
  w : @httpx.ResponseWriter,
  app_type~ : String = "codex",
) -> Unit {
  let body = r.body.read_all()
  let body_str = body.text()
  let usage = usage.begin_request(body_str.length())
  usage.track_round(
    app_type,
    r.headers.get("x-moongate-round"),
    evidence?=if r.headers.get("x-moongate-evidence") == Some("sha256") {
      Some(body_str)
    } else {
      None
    },
  )
  defer usage.detach_round()
  usage.record_request_context(app_type, model)
  let json_result : Result[Json, Error] = moon_result(() => {
    @json.parse(body_str)
  })
  match json_result {
    Err(_) => {
      usage.record_bad_request_with_provider(self)
      w.header().set("Content-Type", "application/json")
      w.write_header(@status.BadRequest)
      w.write(
        "{\"error\":{\"message\":\"Invalid JSON\",\"type\":\"invalid_request_error\"}}",
      )
      w.flush()
      return
    }
    Ok(json) => {
      usage.note_input(json)
      let response_model = openai_chat_model(json).unwrap_or(model)
      let stream = json_bool_field(json, "stream").unwrap_or(false)
      usage.record_stream_mode(stream)
      let client_format = moon_client_format_for_request(
        r.path.to_owned(),
        Some(json),
      ).to_string()
      let session = extract_client_session_context(
        r.headers,
        json,
        client_format,
      )
      ignore(usage.bind_routing_session(self, app_type, session.session_id))
      let upstream_session_id = session.upstream_session_id()
      usage.record_request_context(
        app_type,
        response_model,
        session_id=Some(session.session_id),
      )
      let request = openai_chat_to_codex_response_request(json, response_model)
      guard request is Some(codex_request) else {
        usage.record_bad_request_with_provider(self)
        w.header().set("Content-Type", "application/json")
        w.write_header(@status.BadRequest)
        w.write(
          "{\"error\":{\"message\":\"Invalid Chat Completions request\",\"type\":\"invalid_request_error\"}}",
        )
        w.flush()
        return
      }
      if stream {
        self.forward_streaming_chat_completion(
          auth,
          usage,
          session_store,
          codex_request,
          response_model,
          upstream_session_id,
          app_type,
          w,
          original_chat_request=Some(json),
        )
      } else {
        self.forward_non_streaming_chat_completion(
          auth,
          usage,
          session_store,
          codex_request,
          response_model,
          upstream_session_id,
          app_type,
          w,
          original_chat_request=Some(json),
        )
      }
    }
  }
}

///|
async fn ProxyService::forward_non_streaming_chat_completion(
  self : ProxyService,
  auth : AuthService,
  usage : UsageRequest,
  session_store : SessionService,
  request : Json,
  response_model : String,
  session_id : String?,
  app_type : String,
  w : @httpx.ResponseWriter,
  original_chat_request~ : Json? = None,
) -> Unit {
  guard self.request_candidates(usage, app_type, w) is Some(providers) else {
    return
  }
  let attempted_provider_ids : Array[String] = []
  for ;; {
    let active_provider = self.active_provider_target(usage, providers)
    let (response, response_body) = match active_provider {
      Some(provider) if provider.can_use_codex_compatible_upstream() => {
        let use_chat_bridge = provider.codex_uses_chat_completions()
        let endpoint = if use_chat_bridge {
          codex_compatible_chat_completions_endpoint(
            "/backend-api/codex/responses",
          )
        } else {
          codex_compatible_responses_endpoint("/backend-api/codex/responses")
        }
        let provider_request = if use_chat_bridge {
          codex_chat_bridge_request(
            provider,
            request,
            response_model,
            original_chat_request~,
          )
        } else {
          request
        }
        match
          self.post_codex_compatible_provider_json(
            provider,
            endpoint,
            provider_request,
            usage=Some(usage),
          ) {
          Ok((response, body)) =>
            if use_chat_bridge && response.code == 200 {
              (response, converted_chat_body(body, response_model, request))
            } else {
              (response, body)
            }
          Err(error) => {
            let error_body = codex_forward_failed_error_body(
              provider,
              response_model,
              "/chat/completions",
              "\{error}",
            )
            if !providers.is_empty() {
              let next = self.activate_next_provider_after_upstream_status(
                usage,
                app_type,
                providers,
                attempted_provider_ids,
                @status.BadGateway,
              )
              if next is Some(_) {
                continue
              }
              usage.record_upstream_error_status(
                error_body.length(),
                @status.BadGateway,
              )
            } else {
              usage.record_upstream_error_status_with_provider(
                self,
                error_body.length(),
                @status.BadGateway,
              )
            }
            w.header().set("Content-Type", "application/json")
            w.write_header(@status.BadGateway)
            w.write(error_body)
            w.flush()
            return
          }
        }
      }
      _ => {
        guard active_provider is Some(provider) &&
          provider.access_method() == "oauth" else {
          usage.write_provider_selection_error(
            self,
            app_type,
            NoProvidersConfigured,
            w,
          )
          return
        }
        guard auth.credentials is Some(creds) else {
          usage.record_unauthorized_with_provider(self)
          w.header().set("Content-Type", "application/json")
          w.write_header(@status.Unauthorized)
          w.write(
            "{\"error\":{\"message\":\"Not authenticated. Please login first.\",\"type\":\"authentication_error\"}}",
          )
          w.flush()
          return
        }
        let client = auth.codex_client(
          creds,
          accept="application/json",
          session_id~,
        )
        let response = client.post(
          "/backend-api/codex/responses",
          usage.note_outbound(
            openclaw_codex_request(app_type, request),
            "openai_responses",
          ),
        )
        let response_body = client.read_all().text()
        client.close()
        (response, response_body)
      }
    }
    if response.code == 200 {
      let json = @json.parse(response_body) catch { _ => Json::null() }
      guard usage.accept_model_body(
        self,
        json,
        "openai_responses",
        response_body.length(),
        token_usage_from_codex_response_auto(json),
        w,
      ) else {
        return
      }
      ignore(session_store.codex_chat_history.record_response(json))
      let chat_response = codex_response_to_openai_chat_completion(
        json, response_model,
      )
      w.header().set("Content-Type", "application/json")
      w.write_header(@status.Ok)
      w.write(chat_response.stringify())
      w.flush()
      return
    }
    if !providers.is_empty() {
      let next = self.activate_next_provider_after_upstream_status(
        usage,
        app_type,
        providers,
        attempted_provider_ids,
        response.code,
      )
      if next is Some(_) {
        continue
      }
      usage.record_upstream_error_status(response_body.length(), response.code)
    } else {
      usage.record_upstream_error_status_with_provider(
        self,
        response_body.length(),
        response.code,
      )
    }
    w.header().set("Content-Type", "application/json")
    moon_forward_upstream_failure_headers(
      from_ci_headers(response.headers),
      response.code,
      response_body,
      w,
    )
    w.write_header(response.code)
    w.write(response_body)
    w.flush()
    return
  }
}

///|
async fn ProxyService::forward_streaming_chat_completion(
  self : ProxyService,
  auth : AuthService,
  usage : UsageRequest,
  session_store : SessionService,
  request : Json,
  response_model : String,
  session_id : String?,
  app_type : String,
  w : @httpx.ResponseWriter,
  original_chat_request~ : Json? = None,
) -> Unit {
  guard self.request_candidates(usage, app_type, w) is Some(providers) else {
    return
  }
  let attempted_provider_ids : Array[String] = []
  for ;; {
    let active_provider = self.active_provider_target(usage, providers)
    let (client, response, use_chat_bridge) = match active_provider {
      Some(provider) if provider.can_use_codex_compatible_upstream() => {
        let use_chat_bridge = provider.codex_uses_chat_completions()
        let endpoint = if use_chat_bridge {
          codex_compatible_chat_completions_endpoint(
            "/backend-api/codex/responses",
          )
        } else {
          codex_compatible_responses_endpoint("/backend-api/codex/responses")
        }
        let provider_request = if use_chat_bridge {
          codex_chat_bridge_request(
            provider,
            request,
            response_model,
            original_chat_request~,
          )
        } else {
          request
        }
        match
          self.post_codex_compatible_provider_stream(
            provider, endpoint, provider_request, usage,
          ) {
          Ok((client, response)) => (client, response, use_chat_bridge)
          Err(error) => {
            let error_body = codex_forward_failed_error_body(
              provider,
              response_model,
              "/chat/completions",
              "\{error}",
            )
            if !providers.is_empty() {
              let next = self.activate_next_provider_after_upstream_status(
                usage,
                app_type,
                providers,
                attempted_provider_ids,
                @status.BadGateway,
              )
              if next is Some(_) {
                continue
              }
              usage.record_upstream_error_status(
                error_body.length(),
                @status.BadGateway,
              )
            } else {
              usage.record_upstream_error_status_with_provider(
                self,
                error_body.length(),
                @status.BadGateway,
              )
            }
            w.header().set("Content-Type", "application/json")
            w.write_header(@status.BadGateway)
            w.write(error_body)
            w.flush()
            return
          }
        }
      }
      _ => {
        guard active_provider is Some(provider) &&
          provider.access_method() == "oauth" else {
          usage.write_provider_selection_error(
            self,
            app_type,
            NoProvidersConfigured,
            w,
          )
          return
        }
        guard auth.credentials is Some(creds) else {
          usage.record_unauthorized_with_provider(self)
          w.header().set("Content-Type", "application/json")
          w.write_header(@status.Unauthorized)
          w.write(
            "{\"error\":{\"message\":\"Not authenticated. Please login first.\",\"type\":\"authentication_error\"}}",
          )
          w.flush()
          return
        }
        let client = auth.codex_client(
          creds,
          accept="text/event-stream",
          session_id~,
        )
        let response = client.post(
          "/backend-api/codex/responses",
          usage.note_outbound(
            openclaw_codex_request(app_type, request),
            "openai_responses",
          ),
        )
        (client, response, false)
      }
    }
    if response.code != 200 {
      let error_body = client.read_all().text()
      client.close()
      if !providers.is_empty() {
        let next = self.activate_next_provider_after_upstream_status(
          usage,
          app_type,
          providers,
          attempted_provider_ids,
          response.code,
        )
        if next is Some(_) {
          continue
        }
        usage.record_upstream_error_status(error_body.length(), response.code)
      } else {
        usage.record_upstream_error_status_with_provider(
          self,
          error_body.length(),
          response.code,
        )
      }
      w.header().set("Content-Type", "application/json")
      moon_forward_upstream_failure_headers(
        from_ci_headers(response.headers),
        response.code,
        error_body,
        w,
      )
      w.write_header(response.code)
      w.write(error_body)
      w.flush()
      return
    }
    match (client.read_until("\n") catch { _ => None }) {
      None => {
        client.close()
        let error_body = "{\"error\":{\"message\":\"Streaming response ended before first chunk\",\"type\":\"upstream_error\"}}"
        if !providers.is_empty() {
          let next = self.activate_next_provider_after_upstream_status(
            usage,
            app_type,
            providers,
            attempted_provider_ids,
            @status.BadGateway,
          )
          if next is Some(_) {
            continue
          }
          usage.record_upstream_error_status(
            error_body.length(),
            @status.BadGateway,
          )
        } else {
          usage.record_upstream_error_status_with_provider(
            self,
            error_body.length(),
            @status.BadGateway,
          )
        }
        w.header().set("Content-Type", "application/json")
        w.write_header(@status.BadGateway)
        w.write(error_body)
        w.flush()
        return
      }
      Some(first_line) => {
        self.forward_model_stream(
          usage, session_store, client, first_line, use_chat_bridge, true, response_model,
          request, w,
        )
        return
      }
    }
  }
}

///|
async fn ProxyService::forward_non_streaming_codex_response(
  self : ProxyService,
  auth : AuthService,
  usage : UsageRequest,
  session_store : SessionService,
  model : String,
  request : Json,
  endpoint : String,
  session_id : String?,
  app_type : String,
  w : @httpx.ResponseWriter,
) -> Unit {
  guard self.request_candidates(usage, app_type, w) is Some(providers) else {
    return
  }
  let attempted_provider_ids : Array[String] = []
  for ;; {
    let active_provider = self.active_provider_target(usage, providers)
    let outbound_request = session_store.codex_provider_outbound_request(
      active_provider, request,
    )
    let (response, response_body) = match active_provider {
      Some(provider) if provider.can_use_codex_compatible_upstream() => {
        let use_chat_bridge = provider.codex_uses_chat_completions()
        let provider_endpoint = if use_chat_bridge {
          codex_compatible_chat_completions_endpoint(endpoint)
        } else {
          codex_compatible_responses_endpoint(endpoint)
        }
        let provider_request = if use_chat_bridge {
          codex_chat_bridge_request(
            provider,
            outbound_request,
            codex_request_model(request, model),
          )
        } else {
          outbound_request
        }
        match
          self.post_codex_compatible_provider_json(
            provider,
            provider_endpoint,
            provider_request,
            usage=Some(usage),
          ) {
          Ok((response, body)) =>
            if use_chat_bridge && response.code == 200 {
              (
                response,
                converted_chat_body(
                  body,
                  codex_request_model(request, model),
                  outbound_request,
                ),
              )
            } else {
              (response, body)
            }
          Err(error) => {
            let request_model = codex_request_model(request, model)
            let error_body = codex_forward_failed_error_body(
              provider,
              request_model,
              endpoint,
              "\{error}",
            )
            if !providers.is_empty() {
              let next = self.activate_next_provider_after_upstream_status(
                usage,
                app_type,
                providers,
                attempted_provider_ids,
                @status.BadGateway,
              )
              if next is Some(_) {
                continue
              }
              usage.record_upstream_error_status(
                error_body.length(),
                @status.BadGateway,
              )
            } else {
              usage.record_upstream_error_status_with_provider(
                self,
                error_body.length(),
                @status.BadGateway,
              )
            }
            w.header().set("Content-Type", "application/json")
            w.write_header(@status.BadGateway)
            w.write(error_body)
            w.flush()
            return
          }
        }
      }
      _ => {
        guard active_provider is Some(provider) &&
          provider.access_method() == "oauth" else {
          usage.write_provider_selection_error(
            self,
            app_type,
            NoProvidersConfigured,
            w,
          )
          return
        }
        guard auth.credentials is Some(creds) else {
          usage.record_unauthorized_with_provider(self)
          w.header().set("Content-Type", "application/json")
          w.write_header(@status.Unauthorized)
          w.write(
            "{\"error\":{\"message\":\"Not authenticated. Please login first.\",\"type\":\"authentication_error\"}}",
          )
          w.flush()
          return
        }
        let client = auth.codex_client(
          creds,
          accept="application/json",
          session_id~,
        )
        let response = client.post(
          endpoint,
          usage.note_outbound(
            openclaw_codex_request(app_type, request),
            "openai_responses",
          ),
        )
        let response_body = client.read_all().text()
        client.close()
        (response, response_body)
      }
    }
    if response.code == 200 {
      let parsed : Result[Json, Error] = moon_result(() => {
        @json.parse(response_body)
      })
      let json = parsed.unwrap_or(Json::null())
      guard usage.accept_model_body(
        self,
        json,
        "openai_responses",
        response_body.length(),
        token_usage_from_codex_response_auto(json),
        w,
      ) else {
        return
      }
      ignore(session_store.codex_chat_history.record_response(json))
      w.header().set("Content-Type", "application/json")
      w.write_header(@status.Ok)
      w.write(response_body)
      w.flush()
      return
    }
    if !providers.is_empty() {
      let next = self.activate_next_provider_after_upstream_status(
        usage,
        app_type,
        providers,
        attempted_provider_ids,
        response.code,
      )
      if next is Some(_) {
        continue
      }
      usage.record_upstream_error_status(response_body.length(), response.code)
    } else {
      usage.record_upstream_error_status_with_provider(
        self,
        response_body.length(),
        response.code,
      )
    }
    w.header().set("Content-Type", "application/json")
    moon_forward_upstream_failure_headers(
      from_ci_headers(response.headers),
      response.code,
      response_body,
      w,
    )
    w.write_header(response.code)
    w.write(response_body)
    w.flush()
    return
  }
}

///|
fn codex_request_model(request : Json, fallback : String) -> String {
  guard request is Object(obj) else { return fallback }
  json_string_from_map(obj, "model").unwrap_or(fallback)
}

///|
// Never turn missing upstream metadata into reported usage or a model.
fn converted_chat_body(body : String, model : String, request : Json) -> String {
  let source = @json.parse(body) catch { _ => return body }
  let converted = openai_chat_completion_to_codex_response_with_request(
    source, model, request,
  )
  if converted is Object(obj) {
    if json_string_field(source, "model") is None {
      obj.remove("model")
    }
    if token_usage_from_openai_response(source) is None {
      obj.remove("usage")
    } else if source is Object(raw) && !obj.contains("usage") {
      obj["usage"] = openai_chat_usage_to_codex_usage(raw.get("usage"))
    }
  }
  converted.stringify()
}

///|
async fn ProxyService::forward_streaming_codex_response(
  self : ProxyService,
  auth : AuthService,
  usage : UsageRequest,
  session_store : SessionService,
  model : String,
  request : Json,
  endpoint : String,
  session_id : String?,
  app_type : String,
  w : @httpx.ResponseWriter,
) -> Unit {
  guard self.request_candidates(usage, app_type, w) is Some(providers) else {
    return
  }
  let attempted_provider_ids : Array[String] = []
  for ;; {
    let active_provider = self.active_provider_target(usage, providers)
    let outbound_request = session_store.codex_provider_outbound_request(
      active_provider, request,
    )
    let (client, response, use_chat_bridge) = match active_provider {
      Some(provider) if provider.can_use_codex_compatible_upstream() => {
        let use_chat_bridge = provider.codex_uses_chat_completions()
        let provider_endpoint = if use_chat_bridge {
          codex_compatible_chat_completions_endpoint(endpoint)
        } else {
          codex_compatible_responses_endpoint(endpoint)
        }
        let provider_request = if use_chat_bridge {
          codex_chat_bridge_request(
            provider,
            outbound_request,
            codex_request_model(request, model),
          )
        } else {
          outbound_request
        }
        match
          self.post_codex_compatible_provider_stream(
            provider, provider_endpoint, provider_request, usage,
          ) {
          Ok((client, response)) => (client, response, use_chat_bridge)
          Err(error) => {
            let request_model = codex_request_model(request, model)
            let error_body = codex_forward_failed_error_body(
              provider,
              request_model,
              endpoint,
              "\{error}",
            )
            if !providers.is_empty() {
              let next = self.activate_next_provider_after_upstream_status(
                usage,
                app_type,
                providers,
                attempted_provider_ids,
                @status.BadGateway,
              )
              if next is Some(_) {
                continue
              }
              usage.record_upstream_error_status(
                error_body.length(),
                @status.BadGateway,
              )
            } else {
              usage.record_upstream_error_status_with_provider(
                self,
                error_body.length(),
                @status.BadGateway,
              )
            }
            w.header().set("Content-Type", "application/json")
            w.write_header(@status.BadGateway)
            w.write(error_body)
            w.flush()
            return
          }
        }
      }
      _ => {
        guard active_provider is Some(provider) &&
          provider.access_method() == "oauth" else {
          usage.write_provider_selection_error(
            self,
            app_type,
            NoProvidersConfigured,
            w,
          )
          return
        }
        guard auth.credentials is Some(creds) else {
          usage.record_unauthorized_with_provider(self)
          w.header().set("Content-Type", "application/json")
          w.write_header(@status.Unauthorized)
          w.write(
            "{\"error\":{\"message\":\"Not authenticated. Please login first.\",\"type\":\"authentication_error\"}}",
          )
          w.flush()
          return
        }
        let client = auth.codex_client(
          creds,
          accept="text/event-stream",
          session_id~,
        )
        let response = client.post(
          endpoint,
          usage.note_outbound(
            openclaw_codex_request(app_type, outbound_request),
            "openai_responses",
          ),
        )
        (client, response, false)
      }
    }
    if response.code != 200 {
      let error_body = client.read_all().text()
      client.close()
      if !providers.is_empty() {
        let next = self.activate_next_provider_after_upstream_status(
          usage,
          app_type,
          providers,
          attempted_provider_ids,
          response.code,
        )
        if next is Some(_) {
          continue
        }
        usage.record_upstream_error_status(error_body.length(), response.code)
      } else {
        usage.record_upstream_error_status_with_provider(
          self,
          error_body.length(),
          response.code,
        )
      }
      w.header().set("Content-Type", "application/json")
      moon_forward_upstream_failure_headers(
        from_ci_headers(response.headers),
        response.code,
        error_body,
        w,
      )
      w.write_header(response.code)
      w.write(error_body)
      w.flush()
      return
    }
    match (client.read_until("\n") catch { _ => None }) {
      None => {
        client.close()
        let error_body = "{\"error\":{\"message\":\"Streaming response ended before first chunk\",\"type\":\"upstream_error\"}}"
        if !providers.is_empty() {
          let next = self.activate_next_provider_after_upstream_status(
            usage,
            app_type,
            providers,
            attempted_provider_ids,
            @status.BadGateway,
          )
          if next is Some(_) {
            continue
          }
          usage.record_upstream_error_status(
            error_body.length(),
            @status.BadGateway,
          )
        } else {
          usage.record_upstream_error_status_with_provider(
            self,
            error_body.length(),
            @status.BadGateway,
          )
        }
        w.header().set("Content-Type", "application/json")
        w.write_header(@status.BadGateway)
        w.write(error_body)
        w.flush()
        return
      }
      Some(first_line) => {
        self.forward_model_stream(
          usage,
          session_store,
          client,
          first_line,
          use_chat_bridge,
          false,
          codex_request_model(request, model),
          outbound_request,
          w,
        )
        return
      }
    }
  }
}

///|
fn codex_backend_responses_endpoint(
  compact : Bool,
  request_path~ : StringView = "",
) -> String {
  let base = if compact {
    "/backend-api/codex/responses/compact"
  } else {
    "/backend-api/codex/responses"
  }
  endpoint_with_request_query(base, request_path)
}

///|
fn endpoint_with_request_query(
  endpoint : String,
  request_path : StringView,
) -> String {
  match request_path.find("?") {
    Some(index) => "\{endpoint}?\{request_path[index + 1:]}"
    None => endpoint
  }
}
