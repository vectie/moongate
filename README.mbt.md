<img align="right" src="assets/moongate.svg" width="88" height="88" alt="MoonGate" />

# MoonGate

[中文文档](README_CN.md)

> **Platform/application · feature-testing alpha.** Read the
> [product contract](docs/PRODUCT_CONTRACT.md) for provider prerequisites,
> security, capability status and release gates.

MoonGate's active technical identity is moongate across its module, CLI,
environment variables, APIs, assets, and product state. See
[the technical identity migration](docs/MOONGATE_TECHNICAL_MIGRATION.md) for
the one-time, conflict-safe legacy-state procedure.

MoonGate is the MoonBit-native local proxy/statistics gateway for the Moon
suite. It is a standalone app and also fits beside:

- MoonClaw: agent runtime and job executor
- MoonBook: durable books, wiki, and output workspace
- MoonTown: scheduler and town control plane
- MoonDesk: desktop operator shell

The proxy listens on `127.0.0.1:15721` by default.

**Workload attribution** assigns exact saved request IDs to operator-defined
project/work labels. Reopen the private review, correct assignments, find
unassigned usage, and export workload groups without changing recorded usage.
See the [offline editing workflow](docs/usage-workload-attribution.md) and
`moongate usage attribute --file examples/usage/workload-usage.json --scope fixture-run --report`.

**Saved Responses captures** turn a saved Responses JSON object or HTTP SSE
stream into a private usage review. Terminal incomplete/failed outcomes remain
separate from their explicit token consumption. Interrupted captures stay
visible without invented totals. See the [offline capture workflow](docs/responses-capture-import.md)
and `moongate usage import-responses --file examples/usage/response-completed.json`.

**Transcript Reader** opens exported Codex/Claude logs or role/content JSON
without an AI provider. Find text, filter by speaker, and download the visible
conversation as JSON or Markdown. See the [local transcript workflow](docs/TRANSCRIPT_READER.md)
and `moongate sessions preview --file examples/transcripts/codex.jsonl`.

**Retained request comparison** lets an operator keep a failed request and a
successful reference across pages, then inspect metadata differences and guarded
recorded-value deltas directly in Requests. **Save review JSON** and explicitly
reopen it later to continue the investigation, including the chosen comparison.
Reopened metadata is labeled as unverified file content, separate from live detail.
**Merge saved review into collection** combines an earlier review with current
observations and notes after namespace confirmation and conflict preview. See
[combine investigations](docs/RETAINED_REQUEST_EXPLORER.md#combine-saved-investigations-without-replacing-current-work).
For a focused handoff, search the kept metadata/notes, check exact requests, and
**Save subset review JSON** without deleting the remaining investigation. Hidden
selections stay included. The global summary is opt-in. See
[focused subsets](docs/RETAINED_REQUEST_EXPLORER.md#find-observations-and-save-a-focused-subset).
See the [request review workflow](docs/RETAINED_REQUEST_EXPLORER.md#compare-a-failed-request-with-a-reference).

**Named Postman environment preparation** inspects a sanitized collection and
environment, applies explicitly selected literal bindings, and saves a separate
collection plus private original-byte/hash provenance. It runs offline with Node.
Native converter interoperability remains unrun. See the
[preparation guide](docs/POSTMAN_ENVIRONMENT_PREPARATION.md).

## Current Phase

MoonGate is currently in a feature-testing phase. The backend, suite discovery,
typed client surface, metrics route, and framework integrations are in place, so
new work should prioritize validating real workflows before more structural
cleanup. The ordered correctness, hardening, parity, packaging, and deferred UI
work is tracked in [PLAN.md](PLAN.md).

Framework integrations are product features and should remain supported:
Codex/OpenAI-compatible clients, Claude/Anthropic-compatible clients, Claude
Desktop, OpenClaw, Hermes, Gemini, OpenCode-style logs, GitHub Copilot, and the
MoonClaw/MoonBook/MoonTown/MoonDesk suite adapters. Cleanup should target stale
old-version aliases, deprecated command shims, dead local probes, and
unnecessary compatibility paths, not active framework support.

The main known cleanup backlog is organizational: split remaining large files
such as `cmd/main/cmd_misc.mbt`, `gateway_provider.mbt`,
`gateway_claude_anthropic.mbt`, and `gateway_usage.mbt` when testing exposes
friction or before a release-hardening pass. Lepusa is the frontend/desktop
framework for MoonGate. The checked-in `lepusa.json` wraps MoonGate's own
localhost gateway as the standalone app shell, while the desktop dashboard
payload is the generated Rabbita route at `/ui/rabbita`.

Desktop/UI integration depends on published packages instead of local sibling
checkouts. MoonGate imports published Rabbita (`moonbit-community/rabbita`) and
published Lepusa (`vectie/lepusa`) releases in `moon.mod`. Keep `../rba` and
`../lepusa` only as reference/test worktrees for reading upstream behavior.

## Product Scope And Boundary

MoonGate owns observability and local model/proxy integration:

- localhost gateway and provider routing
- framework compatibility for Codex/OpenAI, Claude/Anthropic, Gemini,
  OpenCode, OpenClaw, Hermes, Claude Desktop, GitHub Copilot, and suite
  adapters
- usage logs, summaries, pricing, quota, request detail, and session sync
- provider CRUD, failover, circuit breakers, stream checks, and resilience
  reports
- suite discovery/status projection and contract-drift reporting
- the authoritative product-boundary registry for constitutional conformance
- Rabbita/Lepusa dashboard shell for local operator control

MoonGate does not own shared filesystem path construction, durable MoonBook
truth, MoonClaw execution, MoonTown scheduling, or MoonDesk desktop browsing.
MoonLib owns layout contracts. MoonGate validates and reports their observed
state. MoonLib also owns the policy-free conformance DTOs and deterministic
validator. MoonGate supplies the live policy registry. The registry declares
each product's owned operations, permitted authority, input/output contracts,
claim ceiling, and prohibited claims. It does not transfer acceptance or
physical authority to the gateway.

The embodied-workspace registry adds MoonMold as the owner of digital spatial
modeling, representation transforms, geometry validation, and manufacturing-
candidate preparation. Its initial authority ceiling excludes external and
physical effects, and its claim ceiling is `digital-artifact`. A printable or
otherwise manufacturable candidate therefore cannot authorize a printer,
machine, or robot. MoonDesk and MoonClaw may present or execute scoped browser
actions, but each consequential browser effect is still evaluated through its
MoonGate authority envelope.

## Implementation Guidance

Keep framework support additive. Cleanup should remove stale aliases and dead
compatibility shims, not active provider integrations. Large files can be split
when a feature test exposes friction, but splitting should preserve the public
route and CLI contracts.

The frontend shell should keep reading generated MoonBit route/section
contracts instead of growing separate JavaScript navigation lists.

## Run

```sh
moon run cmd/main -- start
```

Use a custom bind address or port:

```sh
moon run cmd/main -- start --host 127.0.0.1 --port 15721 --model gpt-5
```

Login uses Codex OAuth credentials:

```sh
moon run cmd/main -- auth login
moon run cmd/main -- auth status
moon run cmd/main -- auth poll --device-code dev_... --user-code USER-CODE
```

Status and counters:

```sh
moon run cmd/main -- health
moon run cmd/main -- status
moon run cmd/main -- stats
curl http://127.0.0.1:15721/metrics
moon run cmd/main -- usage logs
```

Open the operator UI at `http://127.0.0.1:15721/` or
`http://127.0.0.1:15721/ui/rabbita`, or launch it through Lepusa with the
checked-in `lepusa.json` manifest. Lepusa is the frontend framework and desktop
shell. It owns the system WebView, localhost service lifecycle, readiness
probe, service discovery, and opener capability. The MoonGate gateway serves
the generated Rabbita dashboard at both `/` and `/ui/rabbita`, so the same view
works in a browser and inside the Lepusa shell. The UI reads the
same `/status`, `/proxy/status`,
`/usage/*`, and `/metrics` surfaces used by the CLI and suite integrations. The
UI also
exposes proxy start/stop/sync controls and provider create/update/delete/test
flows for Claude Code, Claude Desktop, Codex, Gemini, OpenCode, OpenClaw, and
Hermes without removing additive-provider behavior. Its first-screen operator
workflow exposes common setup/routing actions, and the connection board shows
copyable localhost endpoints for OpenAI, Anthropic, Claude Desktop, OpenClaw,
and metrics clients plus generated environment snippets for client setup. Its
usage explorer filters
summary, trend, provider, model, request-log, and request-detail views through
the same `/usage/*` endpoints used by automation. The setup panel checks auth,
config, runtime, tool, Claude Desktop, MCP, Claude plugin, proxy-running, and
proxy-takeover state through the same standalone management routes used by CLI
automation. The resilience panel manages failover queues, auto-failover,
circuit-breaker config/stats, provider limits, and stream-check config/results
through the same `/proxy/*` and `/usage/provider-limits` routes. The suite
panel reads and writes the MoonClaw/MoonBook/MoonTown/MoonDesk discovery
contracts through `/suite/*` routes. `moongate-core.js` owns shared
route/helper code, `moongate-frameworks.js` owns framework/provider controls,
`moongate-usage.js` owns usage and request-log views.
`moongate-transcript.js` installs the transcript and usage file readers.
`moongate-operations.js` manages operations and routing policy allocation.
`moongate-setup.js` owns
first-run integration checks, `moongate-suite.js` owns Moon suite status, and
`moongate-resilience.js` owns failover/circuit/stream-check controls.
`moongate.js` owns dashboard orchestration inside the Lepusa app payload.
The dashboard shell contracts are generated by MoonBit:
`uiSections`, `frameworkApps`, `uiEndpoints`, and `uiReadinessCards` are
exposed in the suite manifest and embedded into the Rabbita shell. The frontend
reads those contracts from the generated shell instead of maintaining separate
hardcoded navigation, support, route, or readiness lists.

The Providers page separates built-in routes from providers configured by the
operator. Choose **Start from a template** to prefill a provider, then enter the
API key separately and save. **Load JSON** hot-loads a local template bundle at
runtime without rebuilding MoonGate. Use
[`docs/provider-templates.example.json`](docs/provider-templates.example.json)
as the `moongate.provider-templates.v1` schema example. API keys are ignored in
template files and must be entered in the password field.

MoonDesk is the primary Moon Suite operator surface. Suite manifests and the
provider-template picker assign it priority `0` and list it before MoonClaw,
MoonBook, and MoonTown. MoonDesk, MoonClaw, MoonBook, and MoonTown templates
reuse the OpenClaw provider scope, so Moon Suite support does not duplicate
credentials or provider state.

An opt-in experimental `moongate acp serve --config FILE` bridge exposes local
ACP agents through a text-only OpenAI Chat API. It is not a transparent model
API or verified Google Pro subscription integration. See
[ACP bridge setup and limitations](docs/ACP_BRIDGE.md).

Initialize MoonClaw with `moonclaw onboard init` before using its automatic App
Binding. MoonGate then atomically merges only `providers.moongate` into the
canonical MoonClaw `providers.json`, points it at `/openclaw/v1`, and preserves
all other providers. Unbinding removes only that MoonGate-owned entry.

For a desktop shell, use published Lepusa against the checked-in `lepusa.json`
manifest. The manifest follows Lepusa's gateway-source shape, wraps the
existing MoonGate gateway as a localhost app, opens `/ui/rabbita`, and does not
depend on local `../lepusa` or `../rba` workspaces. Regenerate the primary
desktop manifest with `moon run cmd/main -- suite lepusa`.
The published Apple Silicon desktop build targets macOS 11 Big Sur or newer.
Intel Macs require a separate x86_64 artifact.

`lepusa.rabbita.json` is the migration preview for the Rabbita-first desktop
UI path. It uses Lepusa `rootHtml` and is paired with
`moongate_rabbita_shell_html`, which renders the Rabbita-authored shell from
MoonBit for tests and future generation. The production Lepusa manifest opens
the same generated dashboard through the localhost gateway. The preview shell
carries the full dashboard DOM contract, including the existing CSS and
JavaScript assets. It is also served by the standalone gateway at `/ui/rabbita`
for runtime validation. Regenerate the preview contract with
`moon run cmd/main -- suite lepusa-rabbita --write`.

## Feature Testing Focus

### Retained-request cohort comparison

Open **Operations → Cohort comparison**, choose the app, streaming mode, and
24-hour, 7-day, 30-day, or all-retained interval, then **Capture snapshot**.
Choose A and B by exact provider ID and explicitly recorded request model.
Both selections use the same native snapshot. Changing A/B does not fetch data.
The report and its text export have identical allowlisted metadata.

The authenticated, no-store `GET /operations/cohort-snapshot` endpoint accepts
`appType`, `streaming` (`all`, `streaming`, `non-streaming`), `period`
(`24h`, `7d`, `30d`, `all`), and an integer Unix-second `end`. Bounds are UTC
`[end - interval, end)`, or all valid retained timestamps before `end`.
**Retry same UTC bounds** preserves the failed query's interval. Retained data
may change between attempts. **Refresh with new upper bound** captures again.
Editing filters or leaving Operations invalidates the previous report and export.

This endpoint is a synchronous read-only projection. It never calls the usage
log endpoint's repricing/backfill path, persists files, reads imported session
files, invokes a provider, changes routing, or substitutes daily rollups for
samples. Its independent limits are 500 retained rows and 262,144 UTF-8 response
bytes. Exceeding either refuses the whole snapshot. There is no truncated report.
The source retention limit can evict older requests, so this is not complete
historical coverage. Missing explicit request models are unclassified, rather
than inferred from a success/error-dependent stored response model.

Status buckets count 2xx, 4xx, 5xx, and all other statuses. Successful timing
samples additionally require no recorded error and positive elapsed latency.
Percentiles use the existing native nearest-rank implementation. First-event
samples use successful streaming requests, a valid elapsed time, and a recorded
first accepted stream event between zero and elapsed time inclusive. Their
coverage denominator is all successful streaming requests, with separate missing
or invalid timing exclusions. Non-streaming rows never supply first-event samples.
The response-model mix is shown separately for successful rows only. Error rows
can contain a request-model fallback, so they do not establish a response model.
Successful stored model values can also fall back to the outbound/request model
when the response omits its model. The mix is not proof of the actual model used.

No samples means unavailable. Counts, UTC coverage, exclusions, and sample sizes
are always shown. Fewer than 20 timing samples triggers a descriptive small-sample
warning. This is not a statistical sufficiency threshold. First accepted stream
event timing is not guaranteed first-token timing, and duration duplicates elapsed
latency. These records cannot establish proxy overhead, provider causality, an
SLA, a ranking, savings, or a routing recommendation.

Regression coverage: `operations_cohorts_wbtest.mbt` and
`tests/moongate-cohorts.test.cjs`. The native test starts an authenticated loopback
gateway, fetches the generated shell and exact served JavaScript, executes the
comparison code against the real native endpoint, and checks report/export parity.

Use the current codebase for end-to-end feature testing. The highest-value
areas are:

- Proxy routing: Codex/OpenAI-compatible, Claude/Anthropic-compatible, Gemini,
  OpenCode, OpenClaw, and Claude Desktop gateway paths.
- Streaming behavior: SSE conversion, first-byte and idle timeout handling,
  stream-check provider/all/config commands, and fallback behavior.
- Usage accounting: request logs, summaries, trends, model/provider stats,
  request detail, pricing overrides, balance/quota queries, and session sync
  from Claude, Codex, Gemini, and OpenCode sources.
- Provider management: CRUD, live import, universal providers, endpoint
  metadata, sort order, failover queues, auto-failover, and circuit breakers.
- Suite discovery: `.moonsuite/suite-status.json` written by `start`, read by
  MoonClaw, MoonBook, MoonTown, and MoonDesk adapters.
- Install/config flows: hosts reroute, Codex config, Claude Desktop profile,
  OpenClaw/Hermes state, MCP/prompt import, and skill storage operations.
- Failure paths: missing credentials, bad provider auth, malformed request
  bodies, unavailable upstreams, circuit-open routing, and interrupted streams.

Baseline validation before and after feature-test changes:

```sh
moon info
moon fmt
moon check --target native --deny-warn
moon test --target native --deny-warn
```

Use the [browser build and offline checks](browser/README.md) after changing
the MoonBit dashboard scripts or localization catalogs.

Run the [offline usage and HAR checks](tests/usage_cli/README.md) to exercise
the native executables with synthetic files. The MoonBit runner checks output,
failure diagnostics, source hashes and exported CSV without a provider account.

For suite-adapter changes, also run the moongate plugin tests in sibling
projects:

```sh
(cd ../moonclaw && moon test plugin/moongate --target native --deny-warn)
(cd ../moondesk && moon test plugin/moongate --target native --deny-warn)
(cd ../moontown && moon test src/plugin/moongate --target native --deny-warn)
(cd ../moonbook && moon test plugins/moongate --target native --deny-warn)
```

## Worth Noticing

- Provider credentials and gateway logs must stay redacted.
- Streaming bugs are usually integration bugs. Test first byte, idle timeout,
  SSE conversion, cancellation, and fallback behavior together.
- Suite status should report drift from MoonLib contracts, not define new path
  contracts.
- Desktop manifests should use published Lepusa/Rabbita packages.

## Future Plan

The detailed execution plan is maintained in [PLAN.md](PLAN.md). Its immediate
order is usage-accounting correctness, durable storage, control-plane security,
process-level feature tests, removal of false compatibility surface, explicit
CCS parity tracking, and standalone Lepusa packaging. Broad UI work remains
deferred until the published Lepusa framework settles.

Provider model discovery probes `/v1/models`-style catalogs and returns the
MoonGate frontend wire shape, `[{ "id": "...", "ownedBy": "..." }]`:

```sh
moon run cmd/main -- models fetch --base-url https://api.example.com --api-key sk-...
moon run cmd/main -- usage codex-oauth-models --account-id acct_...
moon run cmd/main -- models candidates --base-url https://api.deepseek.com/anthropic
```

Moon suite discovery:

```sh
export MOONSUITE_WORKSPACE_ROOT="$HOME/moonsuite"
moon run cmd/main -- suite manifest
moon run cmd/main -- suite status
moon run cmd/main -- suite constitution --checked-at 2026-07-12T09:00:00+08:00
moon run cmd/main -- suite constitution-negative --checked-at 2026-07-12T09:00:00+08:00
moon run cmd/main -- suite capabilities --root "$MOONSUITE_WORKSPACE_ROOT"
moon run cmd/main -- suite capability-resolve \
  --root "$MOONSUITE_WORKSPACE_ROOT" \
  --product moonmold \
  --operation spatial.operation.execute
moon run cmd/main -- suite write-status
```

`MOONSUITE_WORKSPACE_ROOT` is authoritative for suite state. Set it whenever
MoonGate is launched from a product checkout. Otherwise the current directory
is used only as a local development fallback.

`suite manifest`, `suite status`, `GET /suite/manifest`, and `GET /suite/status`
print JSON contracts for MoonClaw,
MoonBook, MoonTown, MoonDesk, or any other local probe. They expose the
gateway URLs, status file, capabilities, and command map needed by suite
launchers. The `suite status` CLI reads the saved endpoint when available and
probes its live `/health` route. It reports `stopped` and `ready: false` when
that endpoint is unreachable, even if an old status file says `running`. Pass
`--host` and `--port` to probe a different instance. The file is a startup
snapshot and can outlive a crashed process, so consumers must probe the
published health or models URL before treating it as ready. `suite write-status`
and `POST /suite/status/write` write the status contract to
`.moonsuite/suite-status.json` by default, and `start` refreshes that file when
the gateway boots. `GET /suite/moonclaw-providers`
and `POST /suite/moonclaw-providers/write` expose the MoonClaw providers file
contract over HTTP.

`suite capabilities` and `GET /suite/capabilities` produce the live
`moonsuite.capability-projection.v1` contract. The projection keeps inventory
presence separate from executable operations and verifies pack manifests,
versioned schemas, generic authority classes, claim ceilings, runtime
bindings, health evidence and endpoint or MoonFlow adapter availability.
`suite capability-resolve` and `GET /suite/capabilities/resolve` resolve one
exact product/tool pair without aliases or fuzzy matching. See
[the executable capability projection](docs/CAPABILITY_REGISTRY.md).

MoonFlow remains the orchestration and adapter-catalog compiler. MoonGate
consumes its canonical `moonflow.capability-catalog.v1`, derived from
`moonflow.adapter-declaration.v1` and `moonflow.adapter-health.v1`. It does not
create another runtime.

`suite constitution` returns the 12-product registry together with a shared
validator report for every boundary. `suite constitution-negative` is a
diagnostic fixture: it must fail closed and retain typed findings for physical
overclaim, simulation-to-physical escalation, MoonMold fabrication escalation,
hidden acceptance, ownership violations, and workspace escape.

The suite discovery contract also includes a machine-readable
`suiteIntegrations` object:

- MoonClaw gets local OpenAI/Anthropic base URLs, env names, a
  `moonclawProvidersFileJson` provider entry, and the project/home config
  paths where MoonClaw can load that entry.
- MoonBook gets usage summary/log/trend/data-source URLs, the durable usage log
  and pricing files, and the MoonBook adapter package names used by MoonDesk and
  MoonTown.
- MoonTown gets health/status/stats and provider-limit probe URLs plus the
  MoonClaw provider-manifest path/command used for MoonBook task providers.
- MoonDesk gets the status file, health/status/stats, model catalog, and Claude
  Desktop gateway base URL plus adapter packages for MoonClaw, MoonBook, and
  MoonTown.

## Proxy Surface

MoonGate currently exposes the standalone local routes below:

- `GET /`
- `GET /assets/moongate.css`
- `GET /assets/moongate-core.js`
- `GET /assets/moongate-frameworks.js`
- `GET /assets/moongate-usage.js`
- `GET /assets/moongate-setup.js`
- `GET /assets/moongate-suite.js`
- `GET /assets/moongate-resilience.js`
- `GET /assets/moongate.js`
- `GET /health`
- `GET /status`
- `GET /stats`
- `GET /metrics`
- `GET /suite/manifest`
- `GET /suite/status`
- `GET /suite/capabilities`
- `GET /suite/capabilities/resolve`
- `POST /suite/status/write`
- `GET /suite/moonclaw-providers`
- `POST /suite/moonclaw-providers/write`
- `GET /proxy/status`
- `POST /proxy/start`
- `POST /proxy/stop`
- `POST /proxy/stop-with-restore`
- `GET /proxy/global-config`
- `POST /proxy/global-config`
- `GET /proxy/global-url`
- `POST /proxy/global-url?url=http://127.0.0.1:7890`
- `POST /proxy/test-url?url=http://127.0.0.1:7890`
- `GET /proxy/upstream-status`
- `GET /proxy/local-proxies`
- `GET /proxy/app-config?appType=claude`
- `POST /proxy/app-config?appType=claude&enabled=true`
- `GET /proxy/default-cost-multiplier?appType=claude`
- `POST /proxy/default-cost-multiplier?appType=claude&value=1.25`
- `GET /proxy/pricing-model-source?appType=claude`
- `POST /proxy/pricing-model-source?appType=claude&value=request`
- `GET /proxy/provider-health?appType=claude&providerId=codex-oauth`
- `GET /proxy/circuit-breaker-config`
- `POST /proxy/circuit-breaker-config`
- `GET /proxy/circuit-breaker-stats?appType=claude&providerId=codex-oauth`
- `POST /proxy/reset-circuit-breaker?appType=claude&providerId=codex-oauth`
- `GET /proxy/failover-queue?appType=claude`
- `POST /proxy/failover-queue?appType=claude&providerId=codex-oauth`
- `DELETE /proxy/failover-queue?appType=claude&providerId=codex-oauth`
- `GET /proxy/available-failover-providers?appType=claude`
- `GET /proxy/auto-failover-enabled?appType=claude`
- `POST /proxy/auto-failover-enabled?appType=claude&enabled=true`
- `GET /proxy/takeover-status`
- `POST /proxy/takeover-status?appType=claude&enabled=true`
- `POST /proxy/switch-provider?appType=claude&providerId=codex-oauth`
- `POST /proxy/sync-current-providers-live`
- `POST /proxy/import-default-config?appType=codex`
- `GET /providers?appType=codex`
- `GET /providers/current?appType=codex`
- `POST /providers?appType=codex&id=custom&name=Custom`
- `POST /providers/update?appType=codex&id=custom&name=Custom`
- `DELETE /providers?appType=codex&id=custom`
- `DELETE /providers/live?appType=codex&id=custom`
- `POST /providers/switch?appType=codex&id=custom`
- `GET /providers/live-settings?appType=codex`
- `GET /providers/live-ids?appType=openclaw`
- `GET /providers/live-provider?appType=openclaw&providerId=custom`
- `POST /providers/import-live?appType=openclaw`
- `GET /openclaw/config-health`
- `GET /openclaw/default-model`
- `POST /openclaw/default-model?primary=gpt-5&fallbacks=sonnet,opus`
- `GET /openclaw/model-catalog`
- `POST /openclaw/model-catalog?catalog={"fast":{"alias":"f"}}`
- `GET /openclaw/agents-defaults`
- `POST /openclaw/agents-defaults?defaults={"model":{"primary":"gpt-5"}}`
- `GET /openclaw/env`
- `POST /openclaw/env?key=OPENAI_API_KEY&value=...`
- `GET /openclaw/tools`
- `POST /openclaw/tools?allow=bash,read&deny=write`
- `GET /hermes/model-config`
- `GET /hermes/memory?kind=memory`
- `POST /hermes/memory?kind=memory&content=...`
- `GET /hermes/memory-limits`
- `POST /hermes/memory-enabled?kind=user&enabled=false`
- `POST /hermes/web-ui?path=/`
- `POST /hermes/dashboard`
- `GET /config/claude/status`
- `GET /config/status?appType=codex`
- `GET /config/claude-code/path`
- `GET /config/dir?appType=codex`
- `POST /config/folder/open?appType=codex`
- `GET /runtime/portable-mode`
- `GET /tools/versions?tools=codex,claude`
- `POST /runtime/window-theme?theme=dark`
- `POST /runtime/lightweight-mode/enter`
- `POST /runtime/lightweight-mode/exit`
- `GET /runtime/lightweight-mode`
- `POST /files/dialogs/save?defaultName=config.json`
- `POST /files/dialogs/open`
- `POST /files/dialogs/open-zip`
- `GET /skills/installed`
- `GET /skills/backups`
- `POST /skills/backups/delete?backupId=moongate-usage-1`
- `POST /skills/backups/restore?backupId=moongate-usage-1&currentApp=claude`
- `POST /skills/install-unified?directory=moongate-usage&currentApp=codex`
- `POST /skills/uninstall-unified?id=moongate-usage`
- `POST /skills/toggle-app?id=moongate-usage&appType=hermes&enabled=true`
- `GET /skills/unmanaged`
- `POST /skills/import-apps`
- `GET /skills/discover`
- `GET /skills/updates`
- `POST /skills/update?id=moongate-usage`
- `POST /skills/migrate-storage`
- `GET /skills/search?query=proxy&limit=10`
- `GET /skills`
- `GET /skills/app?appType=codex`
- `GET /skills/repos`
- `POST /skills/repos?owner=vectie&name=moongate-skills&branch=main`
- `POST /skills/repos/remove?owner=vectie&name=moongate-skills`
- `POST /skills/install-zip?filePath=/tmp/moongate-usage&currentApp=codex`
- `GET /providers/claude-desktop/status`
- `GET /providers/claude-desktop/default-routes`
- `POST /providers/claude-desktop/import`
- `POST /providers/claude-desktop/official`
- `GET /config/app-path`
- `GET /config/app-folder/open`
- `GET /settings`
- `POST /settings`
- `GET /settings/app-config-dir`
- `POST /settings/app-config-dir?path=/tmp/moongate`
- `POST /settings/auto-launch?enabled=true`
- `GET /settings/auto-launch`
- `GET /settings/rectifier`
- `POST /settings/rectifier?enabled=true`
- `GET /settings/optimizer`
- `POST /settings/optimizer?cacheTtl=5m`
- `GET /settings/copilot-optimizer`
- `POST /settings/copilot-optimizer?warmupModel=gpt-5-mini`
- `GET /settings/log`
- `POST /settings/log?level=debug`
- `GET /config/snippets/claude`
- `POST /config/snippets/claude?snippet={}`
- `GET /config/snippets?appType=codex`
- `POST /config/snippets?appType=codex&snippet=model=gpt-5`
- `POST /config/snippets/extract?appType=claude&settingsConfig={}`
- `GET /config/env/conflicts?appType=claude`
- `POST /config/env/delete`
- `POST /config/env/restore?backupPath=...`
- `GET /mcp/claude/status`
- `GET /mcp/claude/config`
- `POST /mcp/claude/servers?server={"id":"filesystem"}`
- `DELETE /mcp/claude/servers?id=filesystem`
- `GET /mcp/validate?command=npx`
- `GET /mcp/config?appType=codex`
- `POST /mcp/config/servers?appType=codex&server={"id":"filesystem"}`
- `DELETE /mcp/config/servers?id=filesystem`
- `POST /mcp/enabled?appType=codex&id=filesystem&enabled=true`
- `GET /mcp/servers`
- `POST /mcp/servers?server={"id":"filesystem"}`
- `DELETE /mcp/servers?id=filesystem`
- `POST /mcp/apps/toggle?appType=codex&id=filesystem&enabled=true`
- `POST /mcp/import-apps`
- `GET /plugin/claude/status`
- `GET /plugin/claude/config`
- `POST /plugin/claude/config?official=false`
- `GET /plugin/claude/applied`
- `POST /plugin/claude/onboarding-skip`
- `POST /plugin/claude/onboarding-skip/clear`
- `GET /workspace/memory`
- `GET /workspace/memory/file?filename=2026-06-14.md`
- `POST /workspace/memory/write?filename=2026-06-14.md&content=...`
- `GET /workspace/memory/search?query=plan`
- `DELETE /workspace/memory/file?filename=2026-06-14.md`
- `POST /workspace/memory/delete?filename=2026-06-14.md`
- `GET /workspace/files?filename=AGENTS.md`
- `POST /workspace/files?filename=AGENTS.md&content=...`
- `POST /workspace/open?subdir=memory`
- `GET /prompts?appType=codex`
- `POST /prompts?appType=codex&id=review&content=Check`
- `DELETE /prompts?appType=codex&id=review`
- `POST /prompts/enable?appType=codex&id=review`
- `POST /prompts/import-file?appType=codex&path=/tmp/prompts.md`
- `GET /prompts/current-file?appType=codex&path=/tmp/prompts.md`
- `POST /providers/import-live?appType=opencode`
- `POST /providers/import-live?appType=openclaw`
- `POST /providers/import-live?appType=hermes`
- `GET /providers/universal`
- `GET /providers/universal/item?id=custom`
- `POST /providers/universal?id=custom&name=Custom&apps=claude,codex`
- `DELETE /providers/universal?id=custom`
- `POST /providers/universal/sync?id=custom`
- `POST /providers/test-endpoints?urls=https://api.example.com/v1` (URL syntax validation only, no network request, HTTP status, or latency claim)
- `GET /operations/monitor`
- `POST /benchmark/deterministic`
- `POST /benchmark/live` (typed, bounded control request, fails closed until authority verification and a live adapter exist)
- `GET /routing/policies?appType=codex`
- `POST /routing/policies/configure`
- `POST /routing/policies/shadow`
- `POST /routing/policies/activate`
- `POST /routing/policies/rollback`
- `POST /providers/sort-order?appType=codex&id=custom&sortIndex=0`
- `GET /providers/endpoints/list?appType=codex&providerId=custom`
- `POST /providers/endpoints?appType=codex&providerId=custom&url=https://api.backup.example.com/v1`
- `DELETE /providers/endpoints?appType=codex&providerId=custom&url=https://api.backup.example.com/v1`
- `POST /providers/endpoints/touch?appType=codex&providerId=custom&url=https://api.backup.example.com/v1`
- `GET /proxy/running`
- `GET /usage/logs`
- `GET /usage/summary`
- `GET /usage/summary/by-app`
- `GET /usage/trends`
- `GET /usage/provider-limits`
- `GET /usage/provider-stats`
- `GET /usage/model-stats`
- `GET /usage/data-sources`
- `POST /usage/sync-session`
- `GET /usage/model-pricing`
- `POST /usage/model-pricing`
- `DELETE /usage/model-pricing`
- `GET /usage/request-detail/{request_id}`
- `GET /usage/provider-usage?providerId=codex-oauth&appType=codex`
- `GET /usage/balance?baseUrl=https://api.deepseek.com&apiKey=...`
- `GET /usage/subscription-quota?tool=codex`
- `GET /usage/codex-oauth-quota?accountId=...`
- `GET /usage/codex-oauth-models?accountId=...`
- `GET /usage/coding-plan-quota?baseUrl=https://api.kimi.com/coding/v1&apiKey=...`
- `GET /auth/status?authProvider=codex_oauth`
- `GET /auth/accounts?authProvider=codex_oauth`
- `POST /auth/login?authProvider=codex_oauth`
- `POST /auth/poll?authProvider=codex_oauth&deviceCode=...`
- `DELETE /auth/account?authProvider=codex_oauth&accountId=...`
- `POST /auth/default-account?authProvider=codex_oauth&accountId=...`
- `POST /auth/logout?authProvider=codex_oauth`
- `GET /auth/status?authProvider=github_copilot`
- `POST /auth/login?authProvider=github_copilot&githubDomain=github.com`
- `POST /auth/poll?authProvider=github_copilot&deviceCode=...`
- `GET /copilot/status`
- `GET /copilot/accounts`
- `GET /copilot/authenticated`
- `POST /copilot/device-flow?githubDomain=github.com`
- `POST /copilot/poll-auth?deviceCode=...`
- `POST /copilot/poll-account?deviceCode=...`
- `DELETE /copilot/account?accountId=...`
- `POST /copilot/default-account?accountId=...`
- `POST /copilot/logout`
- `GET /copilot/token?accountId=...`
- `GET /copilot/models?accountId=...`
- `GET /copilot/usage?accountId=...`
- `POST /usage/test-script?providerId=codex-oauth&appType=codex`
- `POST /proxy/stream-check/provider?appType=codex&providerId=codex-oauth`
- `POST /proxy/stream-check/all?appType=codex&proxyTargetsOnly=true`
- `GET /proxy/stream-check/config`
- `POST /proxy/stream-check/config?codexModel=gpt-5.6-sol&timeoutSecs=45`
- `GET /v1/models`
- `POST /config/models?baseUrl=https://api.example.com&apiKey=sk-...`
- `GET /claude-desktop/v1/models`
- `POST /v1/messages`
- `POST /claude-desktop/v1/messages`
- `POST /v1/responses`
- `POST /v1/responses/compact`
- `POST /v1/chat/completions`
- `POST /openclaw/v1/chat/completions`
- `ANY /gemini/v1beta/*path`
- `ANY /gemini/v1/*path`

`/status`, `/proxy/status`, and `/stats` include MoonGate request counts,
success/failure counts, active connections, token totals, cache token totals,
last request time, last error, current provider metadata, and success rate.
MoonClaw's per-round cache, prompt-shape, and selected-tool observations map to
these gateway aggregates as documented in
[`docs/MOONCLAW_HARNESS_METRICS.md`](docs/MOONCLAW_HARNESS_METRICS.md). Detailed
prompt and tool-bundle fields remain bounded session/evaluation evidence rather
than high-cardinality Prometheus labels.
`/proxy/takeover-status` and `/proxy/running` expose standalone HTTP endpoints
for proxy control. Their POST endpoints accept camelCase JSON bodies or query
parameters for standalone scripts. `/proxy/global-config`, `/proxy/app-config`,
`/proxy/default-cost-multiplier`, and `/proxy/pricing-model-source` expose the
MoonGate global/app config and pricing defaults using the same env-backed
settings that request accounting uses. Global/app config and takeover setters
mutate MoonGate's standalone runtime state without requiring an external
database.
`/proxy/provider-health`, `/proxy/circuit-breaker-config`,
`/proxy/circuit-breaker-stats`, and `/proxy/reset-circuit-breaker` expose
failover health and circuit-breaker control over MoonGate's in-memory
router state. The circuit-breaker config update accepts the same camelCase
shape across CLI and HTTP callers, including `failureThreshold`, `successThreshold`,
`timeoutSeconds`, `errorRateThreshold`, and `minRequests`, and hot-applies it to
existing breakers. `/proxy/failover-queue`,
`/proxy/available-failover-providers`, and `/proxy/auto-failover-enabled`
manage MoonGate's failover queue and app auto-failover settings using
standalone provider router state. The standalone CLI accepts grouped proxy,
failover, provider, and stream-check commands, for example
`moongate proxy start`,
`moongate proxy app-config set --appType codex --enabled true`, and
`moongate stream-check provider --appType codex --providerId provider-1`.
`/proxy/global-url`, `/proxy/test-url`, `/proxy/upstream-status`, and
`/proxy/local-proxies` manage outbound proxy state and deterministic proxy test
responses without external network access.
The `/providers`, `/providers/current`, `/providers/update`,
`/providers/live`, and `/providers/switch` routes manage provider CRUD and
current-provider state. `/providers/live-settings`,
`/proxy/sync-current-providers-live`, `/providers/test-endpoints`, and
`/providers/sort-order` expose live settings, live sync, URL-syntax validation,
and `sortIndex` updates. The compatibility-named `test-endpoints` route does not
perform a network request and always returns `probePerformed: false` with null
HTTP status and latency fields.
`/providers/live-ids`, `/providers/live-provider`, and
`/providers/import-live` expose suite-facing provider views against MoonGate's
standalone provider router state. The standalone OpenClaw health scan returns an
empty warning list because MoonGate does not own OpenClaw's live config file.
PaiWork has an isolated OpenAI-compatible route at
`http://127.0.0.1:15721/paiwork/v1` (or the configured MoonGate port).
Create a provider with `appType: "paiwork"`, a `baseUrl`, `apiKey`,
`apiFormat: "openai_chat"`, and a `modelMapping.defaultModel` using the
authenticated `POST /providers` management route. The credential is stored in
MoonGate's mode-0600 provider store. Reads omit it. `GET /paiwork/v1/models`
advertises the current mapped model, and `POST /paiwork/v1/chat/completions`
uses the isolated provider. PaiWork only needs the local base URL and model ID.
The OpenClaw default-model/catalog/agents/env/tools routes and Hermes
model/memory/dashboard routes keep their JSON state in MoonGate, returning
`null` or defaults before a standalone caller sets them. Config-folder,
common-snippet, and environment routes use `/config/status`, `/config/dir`,
`/config/snippets`, `/config/snippets/extract`, `/config/env/conflicts`,
`/config/env/delete`, and `/config/env/restore`. Folder open uses
`/config/folder/open`. Legacy directory-pick, external-opener, clipboard,
update/tray and app-restart gateway calls return HTTP 501. Use desktop or
system controls instead. File-sourced env
conflicts are backed up under
`.moonsuite/products/moongate/backups`, removed from shell config files, and
restored from that backup JSON. Process environment conflicts remain
non-destructive for Unix system entries. Snippets are kept in gateway memory.
Settings and Claude plugin commands use `/settings...` routes plus the Claude
plugin/onboarding routes.
MoonGate atomically persists these settings to
`.moonsuite/products/moongate/config.json`, preserves hidden
WebDAV/S3 secrets during `save_settings`, validates optimizer
`cacheTtl`, and treats restart/update/autolaunch/plugin filesystem operations
as deterministic local state changes instead of mutating the desktop OS.
`usageDashboardRefreshIntervalMs` accepts `0`, `5000`, `10000`, `30000`, or
`60000`. `0` disables automatic dashboard refresh.
OpenClaw workspace commands are exposed as `/workspace/memory...` and
`/workspace/files...` routes. Standalone mode stores the same whitelisted
workspace files and `memory/YYYY-MM-DD.md` daily memory files under
`.moonsuite/products/moongate/openclaw/workspace`, returns MoonGate camelCase metadata, and keeps
directory opening non-destructive while still ensuring the target directory
exists.
MCP and prompt commands are exposed through `/mcp/...` and `/prompts...`
routes. Standalone mode stores MCP servers and prompts in gateway memory,
exports the Claude `mcpServers` JSON text shape, validates command names, and
imports Claude/Gemini JSON MCP server maps plus Codex `config.toml`
`mcp_servers` entries. It also imports, reads, and enables suite prompt files
(`CLAUDE.md`, `AGENTS.md`, or `GEMINI.md`). Enabling a prompt writes the
selected content to that app's prompt file.
`/providers/universal`, `/providers/universal/item`, and
`/providers/universal/sync` manage universal-provider JSON and can sync enabled
Claude/Codex/Gemini apps into concrete router providers named
`universal-claude-*`, `universal-codex-*`, and `universal-gemini-*`.
`/providers/endpoints/list`, `/providers/endpoints`, and
`/providers/endpoints/touch` manage provider custom endpoint metadata, including
URL normalization, newest-first listing, and best-effort last-used updates.
`/usage/logs` returns
recent `proxy_request_logs` rows with MoonGate provider/app/model, token,
cache-token, cost, latency, status, session, streaming, and data-source fields.
Gateway startup loads the versioned, atomically replaced usage snapshot from
`.moonsuite/products/moongate/usage_store_v1.json`. Existing request-log,
daily-rollup, and session-sync JSONL files remain migration inputs. Editable
model pricing is stored
in `.moonsuite/products/moongate/model_pricing.jsonl`. Manual `moongate usage sync` saves usage
state after importing Claude, Codex, Gemini, and OpenCode-compatible session logs.
OpenCode sync reads `opencode.db` directly when `sqlite3` is available, honoring
`OPENCODE_DB` and `XDG_DATA_HOME`. It also accepts JSONL rows exported
from `opencode.db` with `session_id`, `message_id`, and `data` fields as a
fallback, defaulting to `~/.local/share/opencode/opencode.messages.jsonl`.
`/usage/balance` queries provider balance for DeepSeek, StepFun,
SiliconFlow CN/EN, OpenRouter, and Novita AI by detecting provider from
`baseUrl`, querying the vendor balance endpoint with `apiKey`, and returning the
same `UsageResult` shape used by `usage provider-usage`.

`/usage/subscription-quota` queries native subscription quota for
`claude`, `codex`, and `gemini`. It reads the same macOS keychain entries and
fallback credential files, calls the official quota endpoints, and returns the
MoonGate `SubscriptionQuota` JSON shape. Gemini expired-token refresh reads
`MOONGATE_GEMINI_OAUTH_CLIENT_ID` and `MOONGATE_GEMINI_OAUTH_CLIENT_SECRET`
at runtime.
`/usage/codex-oauth-quota` queries Codex OAuth quota over the
same WHAM usage protocol. `/usage/codex-oauth-models` fetches Codex OAuth
model-list command against `chatgpt.com/backend-api/codex/models`, returning the
same fetched model array shape as provider model fetch. The `/auth/...` endpoints
manage `codex_oauth`: status/list expose the local
MoonGate Codex account, start/poll use OpenAI's device-code flow, and
remove/logout clear `.moonsuite/products/moongate/auth/codex-credentials.json`. For
`github_copilot`, the same `/auth/...` surface delegates to the Copilot
device-code flow and `.moonsuite/products/moongate/auth/copilot-credentials.json`. The dedicated
`/copilot/...` endpoints expose Copilot account, token, model, and usage
commands against GitHub/Copilot APIs. `/usage/coding-plan-quota`
queries coding-plan quota for Kimi, Zhipu CN/EN, MiniMax CN/EN,
and ZenMux-compatible quota URLs, returning the same `SubscriptionQuota` tier
names and fields. Zhipu Team Plan uses `codingPlanProvider=zhipu_team` plus
`teamOrganizationId` and `teamProjectId`. MoonGate sends `type=2` and the
`bigmodel-organization` and `bigmodel-project` headers. Quota queries retain a
recent successful value for up to ten minutes across network errors, timeouts,
HTTP 429, and HTTP 5xx responses. Authentication and parse failures remain
immediate.

Privileged management routes require the mode-`0600` control token at
`.moonsuite/products/moongate/control-token`. `MoonGateClient` reads it
automatically for local operations or accepts `control_token`. Direct callers
can send `X-MoonGate-Control-Token`. Inference routes retain their OpenAI,
Anthropic, Gemini, OpenClaw, and Claude Desktop authentication semantics. Host
and Origin checks reject cross-origin browser access and DNS rebinding.

Claude Desktop gateway routes are open by default for standalone local use. Set
`MOONGATE_CLAUDE_DESKTOP_TOKEN` or `CLAUDE_DESKTOP_GATEWAY_TOKEN` to require
`Authorization: Bearer <token>` on `/claude-desktop/v1/models` and
`/claude-desktop/v1/messages`, using MoonGate gateway-token behavior without an
external database dependency.

For Claude Desktop standalone setup, run
`moongate claude-desktop install --port 15721`. MoonGate writes the same gateway
profile shape under Claude Desktop's `Claude-3p/configLibrary`, stores a
local token at `.moonsuite/products/moongate/auth/claude-desktop-gateway-token`, and the gateway reads
that token automatically. Use `moongate claude-desktop uninstall` to restore the
profile mode.

Claude model rerouting honors the standard Anthropic environment names:
`ANTHROPIC_MODEL`, `ANTHROPIC_DEFAULT_HAIKU_MODEL`,
`ANTHROPIC_DEFAULT_SONNET_MODEL`, and `ANTHROPIC_DEFAULT_OPUS_MODEL`.
When present, MoonGate maps the client's Haiku/Sonnet/Opus/default request
model to that upstream model and strips the local `[1M]` context marker before
forwarding.

For Codex standalone setup, run
`moongate codex install --port 15721 --model gpt-5`. MoonGate writes a managed
MoonGate provider block to `~/.codex/config.toml` using
`wire_api = "responses"` and `base_url = "http://127.0.0.1:15721/v1"`, matching
local proxy takeover expectations while preserving unrelated user config. Use
`moongate codex uninstall` to remove only the managed block.

Gemini routes proxy to `https://generativelanguage.googleapis.com` by default
and accept either a `?key=` query parameter or `GEMINI_API_KEY` /
`GOOGLE_API_KEY` in the environment. Set `GOOGLE_GEMINI_BASE_URL` or
`GEMINI_BASE_URL` to route through another Gemini-compatible base URL. Set
`MOONGATE_GEMINI_FULL_URL=1` when the base URL is an opaque relay endpoint that
should not have the Gemini model path appended.
Aliased `/gemini/v1beta/...` and `/gemini/v1/...` requests are normalized back
to the upstream `/v1beta/...` and `/v1/...` paths.

## Suite Role

MoonGate is the network edge for local Moon apps. Point Codex-style clients,
MoonClaw provider checks, or MoonDesk/MoonTown integration probes at
`http://127.0.0.1:15721` and use `/status` or `/stats` for health dashboards.
The suite manifest also publishes an `agentClients` array for Codex,
Claude Code, Claude Desktop, OpenClaw, OpenCode, Gemini, GitHub Copilot, and
generic OpenAI-compatible clients, with each client's app type, protocol, base
URL, primary route, and setup command when MoonGate owns one.

MoonBook remains the durable output owner, MoonTown owns scheduling and standing
goals, MoonClaw owns execution, and MoonDesk owns the local operator UI.
MoonGate owns local traffic rerouting and usage/statistics accounting.

## Prepare a saved Insomnia workspace

`moongate provider insomnia --file examples/insomnia/workspace-v4.json` inventories
legacy Insomnia v4 JSON. Select exact `--workspace`, `--folder` or `--request` IDs
and add `--http` for an editable request collection. Source IDs and omissions
remain visible, original input stays read-only, and no requests or scripts run.
The `cmd/import_insomnia` companion shares the workflow. See
[Insomnia preparation and limits](docs/INSOMNIA_IMPORT.md).

## Import a copied curl request

`moongate provider curl --file examples/curl/chat.curl` converts a literal curl
command into an editable `.http` request without executing it. It preserves a
single URL, method, repeated headers and literal body, and replaces recognizable
credential headers with edit placeholders. The lightweight `cmd/import_curl`
companion uses the same importer. See [curl import support and limits](docs/CURL_IMPORT.md).

## OpenAPI request collections

For provider API integration, `moongate provider openapi --file examples/openapi/model-api.json --operation createChat --http` explores an OpenAPI 3 JSON export and creates an editable offline request collection. Filter by tag or operation, inspect local-reference examples and prepare `.http` requests without contacting a provider. See [OpenAPI collection workflow and limits](docs/OPENAPI_COLLECTION.md).

## Usage File Explorer

Import locally saved OpenAI Batch result/error JSONL with `moongate usage import-batch --file results.jsonl --errors errors.jsonl`. Add `--requests input.jsonl` to join the supplied request manifest by exact `custom_id`, exposing missing and unexpected results without copying prompts. Reopen the normalized usage JSON in Usage File Explorer. Missing telemetry and failed results remain visible, costs stay unknown, and response bodies are omitted. See [Batch usage import](docs/batch-usage-import.md).

Compare two exported snapshots offline with `moongate usage compare --before before.csv --after after.json --report`. Review observed token/request differences and added/removed models, apps and providers, with explicit unknown-cost and partial-source caveats. See [usage comparison](docs/usage-comparison.md) for independent UTC windows and JSON output.

Use **Usage → Usage File Explorer** to open JSON/JSONL request exports, filter by app/provider/model/UTC day, inspect known and unknown costs, and download filtered JSON or a readable report. Imported rows are temporary and never change live usage. The offline CLI is `moongate usage preview --file examples/usage/requests.json [--app codex] [--report]`. See [formats, examples and limits](docs/usage-file-explorer.md).

### Merge overlapping usage exports offline

`moongate usage merge --scope NAME --file FILE --file FILE [--report]` combines
local request exports without double-counting identical IDs in one declared
namespace. Conflicting telemetry is refused. Incomplete coverage and unknown
costs remain visible. See [usage merge](docs/usage-merge.md).

## Hypothetical offline usage pricing

`moongate usage price --file FILE --rates RATE_CARD.json [--report]` applies an
explicit user-supplied USD rate card to local CSV/JSON/JSONL usage. It preserves
unknown costs and original normalized estimates, and produces an export that
reopens in the Usage File Explorer. No prices are fetched and no accounting is
changed. See [usage pricing](docs/usage-pricing.md) for the complete workflow,
example rate card and calculation limits.

## Offline HAR request diagnostics

Use `moongate requests har --file capture.har` to inspect a saved HAR 1.2 capture's
HTTP outcomes and timing phases without model/token telemetry or a running gateway.
Filter errors or a captured origin, then use `--entry N --report` to inspect the
original request number. No capture is replayed. See the complete synthetic
[request investigation journey](docs/har-diagnostics.md).

Compare two saved captures with `moongate requests compare-har --baseline before.har --candidate after.har`.
Review per-origin/method HTTP outcomes and recorded latency differences, including
unknown timings and unmatched groups. See [HAR comparison](docs/har-comparison.md).

Saved Anthropic Message Batches results are supported with `import_batch_usage --format anthropic --file results.jsonl` (shared by `moongate usage import-batch`). It includes cache-read/cache-write token categories, per-result outcomes and explicit missing-component coverage, and reopens in Usage File Explorer. See [Anthropic Batch usage review](docs/anthropic-batch-usage.md) for the qualified executable, input subset and unknown-value behavior.

## Offline Ollama capture review

`moongate usage import-ollama --file capture.ndjson` reviews one saved Ollama
generate/chat response per file and exports complete terminal usage for the
Usage File Explorer. It preserves interruption/error states and nanosecond
timing evidence without contacting Ollama. See [the capture workflow](docs/ollama-capture-import.md).

Stage several app/provider connection changes, apply them sequentially, and
reconcile uncertain results in the [staged connections workflow](docs/STAGED_APP_CONNECTIONS.md).

## Route scenario authoring

See [the local workflow guide](docs/route-scenario-studio.md) for the new offline editor and existing native consumer.
The studio can load a canonical saved usage JSON export and seed mappings from
exact observed provider/model pairs, while retaining missing-label and partial
coverage warnings. Target routes and rate assumptions remain explicit choices.
