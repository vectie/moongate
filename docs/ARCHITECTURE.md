# MoonGate Architecture

MoonGate (`vectie/moongate`) is a MoonBit-native local proxy and usage statistics gateway for the Moon suite. It runs as a standalone localhost service (default `127.0.0.1:15721`) and desktop operator shell via Rabbita (`moonbit-community/rabbita`) and Lepusa (`vectie/lepusa`). For product scope, maturity, and security rules, read [PRODUCT_CONTRACT.md](PRODUCT_CONTRACT.md) and [RESPONSIBILITY_AND_TESTABILITY.md](RESPONSIBILITY_AND_TESTABILITY.md).

## Module and Package Structure

The repository compiles primarily to the native MoonBit target (`preferred_target = "native"` in `moon.mod`), with a separate MoonBit JavaScript workspace under `browser/` for dashboard scripts.

| Path | Responsibility |
| --- | --- |
| Root package (`*.mbt`) | Local HTTP gateway (`gateway_*.mbt`), provider CRUD and failover router, usage accounting (`usage*.mbt`), capability and constitutional registries (`capability_registry.mbt`, `constitutional_registry.mbt`), and Rabbita shell generators (`ui_rabbita*.mbt`) |
| `model/`, `suite/`, `cost/`, `transform/`, `clock/`, `deeplink/` | Public domain packages for wire models, suite discovery contracts, cost pricing math, payload transforms, time abstractions, and deep links |
| `telemetry/`, `benchmark/`, `routing/` | Typed operations contracts, percentile and cohort telemetry, deterministic/bounded benchmark boundaries, and versioned routing policy arithmetic |
| `oauth/codex/` | Codex OAuth device-flow and token management |
| `acp_gateway/`, `media_gateway/`, `text_gateway/`, `packmeter/` | Specialized gateway adapters for local ACP v1 text/tool bridges, media/text routes, and pack metering |
| `usage_preview/`, `usage_csv/`, `costs_review/`, `batch_usage/`, `chat_capture/`, `ollama_capture/`, `otel_usage/`, `response_capture/`, `har_diagnostics/`, `curl_import/`, `insomnia_import/`, `postman_prepare/` | Offline inspection, capture import, cost review, HAR diagnostics, and collection conversion libraries |
| `*_cli/` and `cmd/*` | Main service CLI (`cmd/main`), MoonFlow adapter entrypoint (`cmd/moonflow_adapter`), event gateway (`cmd/event-gateway`), and standalone offline CLI executables |
| `internal/*` | Process, OS, host, network, HTTP (`internal/httpx`), exact JSON, and client config helpers (`internal/codex_config`, `internal/claude_desktop`) with no public product types |
| `browser/`, `public/`, `lepusa*.json` | MoonBit-compiled dashboard modules (`browser/*`), static CSS/JS assets (`public/assets/`), and Lepusa desktop app manifests |

## Request and Control Flow

### 1. Client Proxy Data Path

1. Compatible local clients (Codex/OpenAI, Claude/Anthropic, Gemini, OpenCode, OpenClaw, Hermes, Claude Desktop, PaiWork, and MoonClaw) send HTTP or SSE requests to localhost routes such as `/v1/chat/completions`, `/v1/responses`, `/v1/messages`, `/openclaw/v1/chat/completions`, `/claude-desktop/v1/messages`, `/paiwork/v1/chat/completions`, and `/gemini/v1beta/*`.
2. Route handlers resolve the target app scope, active provider binding, and failover queue. When a versioned routing policy in `routing/` is active, selection evaluates candidate health, circuit-breaker state, and bounded SHA-256 session stickiness without storing raw session IDs.
3. Request translators adapt wire formats and provider-specific quirks (such as Codex OAuth streaming requirements or Google host header/field adjustments) while keeping upstream credentials inside MoonGate's mode-0600 store.
4. Stream pumps settle each attempt only on a verified protocol outcome, update circuit-breaker and failover state on upstream failure, and append a redacted request record to the usage store (`.moonsuite/products/moongate/usage_store_v1.json`) plus in-memory aggregates.

### 2. Management, Suite, and UI Control Path

- **Control-plane authentication**: Sensitive management routes (`/proxy/*`, `/providers/*`, `/routing/*`, `/settings/*`, `/operations/*`) require the mode-0600 control token at `.moonsuite/products/moongate/control-token` via `X-MoonGate-Control-Token`, plus strict `Host` and `Origin` checks against cross-site access and DNS rebinding.
- **Routing policy lifecycle**: New policies enter as shadow revisions in `routing/`. Activation and rollback verify MoonLib `PrincipalRefV1` and `AuthorityDecisionRefV1` wire codecs against current UTC time and write durable typed receipts.
- **Suite discovery and capabilities**: Startup refreshes `.moonsuite/suite-status.json` under `MOONSUITE_WORKSPACE_ROOT`. `GET /suite/manifest`, `GET /suite/status`, and `GET /suite/capabilities` project live health, MoonFlow adapter catalogs, and exact operation resolution ([CAPABILITY_REGISTRY.md](CAPABILITY_REGISTRY.md)).
- **Operator shell**: The gateway serves the Rabbita-generated HTML shell at `/` and `/ui/rabbita` using MoonBit-generated navigation and readiness contracts (`uiSections`, `frameworkApps`, `uiEndpoints`, `uiReadinessCards`). `lepusa.json` wraps this localhost service as a standalone desktop window, while `lepusa.rabbita.json` tracks the Rabbita-first preview shell ([LEPUSA_APP_RELEASE_HANDOVER.md](LEPUSA_APP_RELEASE_HANDOVER.md)).

### 3. Offline Analysis and Import Path

Offline libraries and their `cmd/*` wrappers read local JSON, JSONL, CSV, OpenTelemetry, HAR, Postman, Insomnia, OpenAPI, and curl artifacts without contacting external providers. They emit redacted usage artifacts, spreadsheets, comparison reports, or `.http` request files that operators can inspect from the CLI or dashboard file readers.

## System Boundaries

- **MoonGate owns** localhost proxy routing, credential isolation, failover and circuit breakers, usage and latency accounting, live suite observation, and the product-boundary policy registry.
- **MoonLib owns** shared filesystem path contracts, policy-free conformance DTOs, and deterministic validation logic. MoonGate validates observed state against MoonLib contracts and supplies the live policy registry.
- **Sibling MoonSuite apps** keep their own domains: MoonClaw executes agent jobs, MoonBook stores durable books and wiki truth, MoonTown schedules recurring work, MoonDesk presents the desktop operator shell, and MoonMold owns digital spatial modeling (`digital-artifact` ceiling).
- **Security invariants**: Provider keys and bearer tokens stay out of manifests, evidence bundles, and logs. High-cardinality request or session fields stay in bounded review records, while `/metrics` Prometheus labels remain restricted to stable app and provider identities.

## Key Interfaces and References

- **CLI**: `moon run cmd/main -- start | status | health | stats | usage | proxy | providers | auth | suite | acp`
- **HTTP**: `/health`, `/status`, `/stats`, `/metrics`, `/suite/*`, `/proxy/*`, `/providers/*`, `/usage/*`, `/operations/*`, `/routing/*`, `/benchmark/*`, and client proxy prefixes under `/v1/*`, `/openclaw/v1/*`, `/claude-desktop/v1/*`, `/paiwork/v1/*`, and `/gemini/*`
- **Design and operational docs**: [UI_GUIDE.md](UI_GUIDE.md), [ACP_BRIDGE.md](ACP_BRIDGE.md), [EVENT_MODEL_GATEWAY.md](EVENT_MODEL_GATEWAY.md), [MEDIA_GATEWAY.md](MEDIA_GATEWAY.md), [MOONCLAW_HARNESS_METRICS.md](MOONCLAW_HARNESS_METRICS.md), [MOONGATE_TECHNICAL_MIGRATION.md](MOONGATE_TECHNICAL_MIGRATION.md), and [project/HANDOFF.md](project/HANDOFF.md)
