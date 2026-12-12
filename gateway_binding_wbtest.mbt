///|
test "automatic app bindings are limited to real managed config writers" {
  assert_eq(moon_binding_mode("moondesk"), "automatic")
  assert_eq(moon_binding_mode("moonclaw"), "automatic")
  assert_eq(moon_binding_mode("codex"), "automatic")
  assert_eq(moon_binding_mode("claude-desktop"), "automatic")
  assert_eq(moon_binding_mode("claude"), "manual")
  assert_eq(moon_binding_mode("gemini"), "manual")
  assert_eq(moon_binding_mode("opencode"), "manual")
  assert_eq(moon_binding_mode("openclaw"), "manual")
  assert_eq(moon_binding_mode("hermes"), "manual")
}

///|
test "MoonDesk and MoonClaw bindings use the OpenClaw provider scope" {
  assert_eq(moon_binding_provider_app_type("moondesk"), "openclaw")
  assert_eq(moon_binding_provider_app_type("moonclaw"), "openclaw")
  assert_eq(moon_binding_provider_app_type("claude"), "claude")
}

///|
async test "MoonGate preserves MoonDesk's managed version binding without legacy onboarding" {
  @fsx.with_temporary_directory("moongate-managed-desk-XXXXXX", root => {
    let service = moon_binding_moondesk_service_path(root)
    @fsx.make_directory(@pathx.dirname(service), recursive=true, exists_ok=true)
    let content = (
      { "kind": "moondesk-moonclaw-service.v1", "version": "0.1.7" } : Json).stringify()
    @fsx.write_to_file(service, content, create=0o600)
    assert_true(moon_binding_moonclaw_initialized(root))
    assert_true(moon_binding_moondesk_service_configured(root))
    assert_eq(moon_binding_write_moondesk_service(root), Ok(service))
    assert_eq(@fsx.read_file(service), content)
    assert_false(@fsx.exists(moon_binding_moonclaw_config_path(root)))
    @fsx.write_to_file(
      service,
      ({ "kind": "moondesk-moonclaw-service.v1", "version": "../escape" } : Json).stringify(),
    )
    assert_false(moon_binding_managed_moondesk_service(root))
  })
}

///|
async test "MoonClaw binding requires canonical onboarding config" {
  @fsx.with_temporary_directory("moongate-moonclaw-init-XXXXXX", tmpdir => {
    assert_false(moon_binding_moonclaw_initialized(tmpdir))
    let path = moon_binding_moonclaw_config_path(tmpdir)
    @fsx.make_directory(@pathx.dirname(path), recursive=true, exists_ok=true)
    @fsx.write_to_file(
      path,
      ({ "agents": {}, "gateway": {} } : Json).stringify(),
      create=0o600,
    )
    assert_true(moon_binding_moonclaw_initialized(tmpdir))
  })
}

///|
async test "MoonClaw binding owns only the moongate provider entry" {
  @fsx.with_temporary_directory("moongate-moonclaw-binding-XXXXXX", tmpdir => {
    let config_path = moon_binding_moonclaw_config_path(tmpdir)
    let provider_path = moon_binding_moondesk_provider_path(tmpdir)
    @fsx.make_directory(
      @pathx.dirname(config_path),
      recursive=true,
      exists_ok=true,
    )
    @fsx.write_to_file(
      config_path,
      ({ "agents": {}, "gateway": {} } : Json).stringify(),
      create=0o600,
    )
    @fsx.write_to_file(
      provider_path,
      (
        {
          "providers": {
            "direct": {
              "baseUrl": "https://api.example/v1",
              "apiKey": "sk-existing",
              "models": [],
            },
          },
        } : Json).stringify(),
      create=0o600,
    )
    assert_false(moon_binding_moon_entry(tmpdir) is Some(_))
    guard moon_binding_write_moondesk_provider(
        tmpdir, "127.0.0.1", 18081, "openai/gpt-5.6-sol",
      )
      is Ok(_) else {
      fail("expected MoonGate provider merge")
    }
    guard @json.parse(@fsx.read_file(provider_path)) is Object(root) else {
      fail("expected provider manifest")
    }
    guard root["providers"] is Object(providers) else {
      fail("expected provider map")
    }
    assert_true(providers.get("direct") is Some(_))
    guard providers["moongate"] is Object(moongate) else {
      fail("expected moongate provider")
    }
    assert_eq(
      moongate["baseUrl"],
      Json::string("http://127.0.0.1:18081/openclaw/v1"),
    )
    assert_true(moon_binding_moon_entry(tmpdir) is Some(_))
    let entry = moon_binding_moon_entry(tmpdir)
    assert_true(moon_binding_model_matches(entry, "openai/gpt-5.6-sol"))
    assert_false(moon_binding_model_matches(entry, "another-model"))
    assert_eq(moon_binding_target("moondesk"), moon_binding_target("moonclaw"))
    assert_false(
      moon_binding_target("codex") == moon_binding_target("moondesk"),
    )
    assert_eq(
      moon_binding_display_url(Some("http://127.0.0.1:18081/openclaw/v1")),
      Some("http://127.0.0.1:18081/openclaw/v1"),
    )
    assert_eq(moon_binding_display_url(Some("https://user:key@host/v1")), None)
    assert_eq(
      moon_binding_display_url(Some("https://host/v1?key=secret")),
      Some("https://host/…"),
    )
    guard moon_binding_remove_moondesk_provider(tmpdir) is Ok(_) else {
      fail("expected MoonGate provider removal")
    }
    guard @json.parse(@fsx.read_file(provider_path)) is Object(after) else {
      fail("expected provider manifest after removal")
    }
    guard after["providers"] is Object(after_providers) else {
      fail("expected provider map after removal")
    }
    assert_true(after_providers.get("direct") is Some(_))
    assert_true(after_providers.get("moongate") is None)
    assert_false(moon_binding_moon_entry(tmpdir) is Some(_))
    @fsx.write_to_file(provider_path, "malformed")
    assert_true(
      moon_binding_write_moondesk_provider(tmpdir, "127.0.0.1", 1, "test")
      is Err(_),
    )
    assert_eq(@fsx.read_file(provider_path), "malformed")
  })
}

///|
// The workspace environment variable is process-wide even for async tests.
let binding_workspace_lock : @async.Mutex = @async.Mutex()

///|
async fn with_binding_workspace(run : async (String) -> Unit) -> Unit {
  binding_workspace_lock.acquire()
  defer binding_workspace_lock.release()
  @fsx.with_temporary_directory("gate-binding-XXXXXX", dir => {
    let root = @fs.realpath(dir)
    let old = @os.getenv("MOONSUITE_WORKSPACE_ROOT") catch { _ => None }
    defer moon_wbtest_restore_env("MOONSUITE_WORKSPACE_ROOT", old)
    @os.setenv("MOONSUITE_WORKSPACE_ROOT", root, overwrite=true)
    let service = moon_binding_moondesk_service_path(root)
    @fsx.make_directory(@pathx.dirname(service), recursive=true, exists_ok=true)
    @fsx.write_to_file(
      service,
      "{\"kind\":\"moondesk-moonclaw-service.v1\",\"version\":\"fixture\"}",
      create=0o600,
    )
    run(root)
  })
}

///|
async test "shared binding readback distinguishes drift and interrupted takeover" {
  with_binding_workspace(root => {
    let proxy = Gateway::new(port=0).proxy
    proxy.provider_router.upsert_provider(
      ProviderRouteTarget::new(
        app_type="openclaw",
        provider_id="local",
        provider_name="local",
        model_mapping=Some(ModelMapping::new(default_model=Some("model"))),
      ),
    )
    proxy.provider_router.set_current_provider("openclaw", "local")
    assert_true(
      moon_binding_write_moondesk_provider(root, "127.0.0.1", 15123, "model")
      is Ok(_),
    )
    assert_true(
      proxy.app_binding_status_json("moondesk", "127.0.0.1", 15123)
      is {
        "bindingState": "stale",
        "serviceConfigured": true,
        "takeoverEnabled": false,
        ..
      },
    )
    proxy.proxy_takeover_enabled.set("openclaw", true)
    for app in ["moondesk", "moonclaw"] {
      assert_true(
        proxy.app_binding_status_json(app, "127.0.0.1", 15123)
        is { "bound": true, "bindingTarget": "moon-workspace", .. },
      )
      assert_true(
        proxy.app_binding_status_json(app, "127.0.0.1", 15124)
        is {
          "bindingState": "stale",
          "configuredUrl": "http://127.0.0.1:15123/openclaw/v1",
          "expectedUrl": "http://127.0.0.1:15124/openclaw/v1",
          ..
        },
      )
    }
    assert_true(
      moon_binding_write_moondesk_provider(
        root, "127.0.0.1", 15123, "previous-model",
      )
      is Ok(_),
    )
    assert_true(
      proxy.app_binding_status_json("moondesk", "127.0.0.1", 15123)
      is {
        "bindingState": "stale",
        "modelDrift": {
          "configured": "previous-model",
          "expected": "model",
          ..
        },
        ..
      },
    )
  })
}

///|
test "Codex detection checks app bundles and persistent state without NVM scanning" {
  let home = "/Users/example"
  let apps = "/Applications"
  let bundles = moon_binding_codex_app_bundle_paths(home, apps)
  assert_true(bundles.contains("/Applications/ChatGPT.app"))
  assert_true(bundles.contains("/Applications/Codex.app"))
  assert_true(bundles.contains("/Users/example/Applications/ChatGPT.app"))
  assert_true(bundles.contains("/Users/example/Applications/Codex.app"))
  let executables = moon_binding_codex_bundled_executable_paths(home, apps)
  assert_true(
    executables.contains("/Applications/ChatGPT.app/Contents/Resources/codex"),
  )
  let state = moon_binding_codex_state_paths(home)
  assert_true(state.contains("/Users/example/.codex"))
  assert_true(
    state.contains("/Users/example/Library/Application Support/OpenAI/Codex"),
  )
  assert_false(
    (bundles + executables + state).any(path => path.contains("/.nvm/")),
  )
}

///|
async test "Codex filesystem evidence recognizes persistent state" {
  @fsx.with_temporary_directory("moongate-codex-detection-XXXXXX", tmpdir => {
    let state = moon_binding_codex_state_paths(tmpdir)
    assert_false(moon_binding_any_path_exists(state))
    @fsx.make_directory(@pathx.join(tmpdir, ".codex"))
    assert_true(moon_binding_any_path_exists(state))
  })
}

///|
async test "MoonDesk binding reuses its managed MoonClaw runtime" {
  @fsx.with_temporary_directory("moongate-moondesk-runtime-XXXXXX", tmpdir => {
    let runtime_dir = @pathx.join(tmpdir, "runtime")
    let command = @pathx.join(runtime_dir, "moonclaw")
    @fsx.make_directory(runtime_dir, recursive=true, exists_ok=true)
    @fsx.write_to_file(command, "managed runtime", create=0o755)
    let service_path = moon_binding_moondesk_service_path(tmpdir)
    @fsx.make_directory(
      @pathx.dirname(service_path),
      recursive=true,
      exists_ok=true,
    )
    let service : Json = {
      "kind": "moondesk-moonclaw-service.v1",
      "cwd": runtime_dir,
      "daemon": {
        "command": command,
        "args": ["daemon", "--port", "0", "--serve", tmpdir],
      },
    }
    @fsx.write_to_file(service_path, service.stringify(), create=0o600)
    assert_eq(
      moon_binding_existing_moondesk_runtime(tmpdir),
      Some((command, ["daemon", "--port", "0", "--serve", tmpdir], runtime_dir)),
    )
  })
}

///|
test "app binding uses provider default model when configured" {
  let provider = ProviderRouteTarget::new(
    app_type="codex",
    provider_id="ark",
    provider_name="Ark",
    model_mapping=Some(ModelMapping::new(default_model=Some("kimi-k3"))),
  )
  assert_eq(provider.binding_model("fallback"), "kimi-k3")
}

///|
test "suite discovery uses the connected Moon provider model without a CLI default" {
  let gate = Gateway::new(port=0, model="")
  let provider = ProviderRouteTarget::new(
    app_type="openclaw",
    provider_id="gemini",
    provider_name="Gemini",
    model_mapping=Some(
      ModelMapping::new(default_model=Some("gemini-3.5-flash-lite")),
    ),
  )
  gate.proxy.provider_router.upsert_provider(provider)
  gate.proxy.provider_router.set_current_provider("openclaw", "gemini")
  assert_eq(gate.proxy.moon_suite_default_model(""), "")
  gate.proxy.proxy_takeover_enabled.set("openclaw", true)
  assert_eq(gate.proxy.moon_suite_default_model(""), "gemini-3.5-flash-lite")
  gate.proxy.provider_router.clear_current_provider("openclaw") |> ignore
  assert_eq(gate.proxy.moon_suite_default_model(""), "")
}

///|
test "app binding falls back when provider has no model mapping" {
  let provider = ProviderRouteTarget::new(
    app_type="codex",
    provider_id="oauth",
    provider_name="Codex OAuth",
  )
  assert_eq(provider.binding_model("gpt-5.6-sol"), "gpt-5.6-sol")
}

///|
test "Codex binding verification interpolates the gateway address" {
  assert_eq(
    moon_binding_codex_expected_url("127.0.0.1", 65321),
    "http://127.0.0.1:65321/v1",
  )
  assert_eq(
    moon_binding_codex_expected_url("localhost", 15721),
    "http://localhost:15721/v1",
  )
}
