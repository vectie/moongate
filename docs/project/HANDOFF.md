# MoonGate project handoff

## 2026-12-21 · Dedicated resident gateway

The regular desktop catalog may alias a deployment or omit tools. The native
`cmd/local-gateway` binary accepts PORT, HTTPS_ORIGIN, API_PATH, MODEL and
PRIVATE_KEY_FILE. Use a different loopback port and a private file outside the
checkout. Its account must already see the model and tool capability at
`API_PATH/models`. Use on a trusted single-user host. Local clients able to
connect can consume this deployment. No key is needed by MoonTown or MoonClaw.

The upstream serves one active request. Measure queue wait separately from
upstream service time. A 200 stream alone cannot confirm tool completion.
Check history counts alongside MoonClaw's sealed turn receipt.

## 2026-12-15 · Concurrent OpenClaw task models

The active Codex OAuth provider already forwards explicit client model IDs. Its OpenClaw model list previously reported only the fallback. Set `MOONGATE_OPENCLAW_CODEX_ROLES` to a JSON object such as `{"thinking":"gpt-6.3-astra","emergence":"gpt-6.3-astra","coding":"gpt-6.2-sol"}` on that gateway. GET /openclaw/v1/models now returns the opted-in roles and deduplicated slugs. Select a slug per request. Other providers, applications and the default stay unchanged. This catalog describes operator configuration. Verify availability using a streaming chat completion per slug and compare the request and billed model in the usage record. A non-streaming probe can return HTTP 400 on this upstream.

## 2026-12-15 · Consented round evidence

An openclaw call with a unique valid X-MoonGate-Round may request X-MoonGate-Evidence set to sha256. Hash the received bytes before model routing. Preserve route.roundKey and route.requestSha256 through settlement. Ordinary progress probes do not opt into body hashes. The usage store is bounded and request timestamps cannot recover a missing join.

## Browser build and control session — 2026-12-13

Build and check [the browser module](../../browser/README.md) separately
from the native module. Updating only a locale file leaves the shipped
catalog stale. Keep the shared provider-test cache in the core script so
token changes clear it even when the framework panel has already loaded.
A top-level JavaScript `const` with the same name shadows that cache across
classic scripts. Only a gateway control-token 401 may replay a GET once.
Keep versioned URLs such as `/assets/moongate-core.js?v=24` in the shell.
Fixture lookups must accept the query string. The transcript script installs
both file readers. The native cohort, request explorer and usage-file tests
run their generated Node fixtures with authenticated loopback HTTP.
Request IDs can contain slashes or Unicode. Match encoded path segments in
fixtures and compare the original IDs in saved reviews.

## Offline usage and HAR checks — 2026-12-13

Run [the native process checks](../../tests/usage_cli/README.md) after
building the commands. Main sends refusals to stderr. Some standalone
importers report them on stdout, while the HAR command uses stderr. Keep
both streams as separate evidence and check for redaction in both. Chat
import and CSV export must leave stdout empty on failure. The explorer
companion takes literal text on its command line. Only pass synthetic data.

## Route Atlas browser retest — 2026-12-13

Two open observations, no implementation change. Reproduced with the
[isolated two-window fixture](DISPATCH_UX_2026-12-13.md), not production:

- With a connected shared workspace, go from Usage to Connections and click
  **More** immediately. In three consecutive runs the menu was collapsed
  and **Disconnect workspace** was hidden after the connection read finished.
  Clicking after the read expanded it. Page entry starts a refresh, and
  `renderBindingRows` replaces the editor including that disclosure.
- Pause both accounts, then send from the companion client. The client
  returned HTTP 503 with no upstream and Activity showed **Not sent**.
  Usage → By Provider showed that request as **unknown**. At this checkpoint
  there were eight requests (Solar 4, Lunar 3, unknown 1), seven upstream
  deliveries. The extra row is not evidence of another account or a charge.

## Navigation can erase a pending switch — 2026-12-13

The old selector-based recovery lost the draft when navigating back to
Connections. Keep the choice in `bindingDrafts`, keyed by `bindingTarget`,
not by row, app display name or provider scope. Restore only an available
account and regenerate the preview. Never replay an earlier promotion
decision against a changed queue. Cover both navigation and refresh.

## The dispatcher moves existing controls — 2026-12-13

The app editor, request inspector, provider form and queue each have a
single DOM instance. A handler attached to the original page stops receiving
events after a panel moves. Attach to the moving control or delegate from
the document. In Usage → Switch, open the last request and inspect its HTTP
result **without leaving Usage**. Close the tool, then the dispatcher and
verify the previous scope and filter. The isolated walkthrough and expected
upstream results are in [the dispatch notes](DISPATCH_UX_2026-12-13.md).

## Paused is not disconnected — 2026-12-13

[App health plan and acceptance](APP_HEALTH_2026-12-12.md).
In the isolated two-account UI, pausing Lunar returned HTTP 200 via Solar.
Pausing both returned 503 without sending a request. Account availability is
not app wiring, and a routing decision is not a successful response. Read
`appHealth` for the same decision in Graph and List. A shared workspace has
one configuration action, not two independent traffic histories.

The catalog uses `sortIndex`. Routing uses the queue array, persisted per
account as `queueIndex`. Legacy files sort once by the old index then ID.
Do not sort the returned routing array in place or reuse the catalog sort
endpoint to move a provider. Compare the read-only preview before promotion
and verify `queueHead` on readback. A priority-only change must never fall
through to writing a client file. A conditional policy is not a forecast.

For UI checks, use the isolated skipped fixture with `MOONGATE_UI_FIXTURE=1`
and `MOONGATE_UI_QUEUE=1` (ports 15733/15734). The second browser client reads
the temporary MoonDesk manifest; its response shows the model received by
the test upstream. This is not the installed MoonDesk app. Stop the fixture
before other Moon commands in this checkout. Usage groups by pricing model;
the fixture reports a fixed model, so use Activity or the wire result to
verify what was actually sent.

## A default is not a receipt — 2026-12-12

[Connections UX phases and acceptance](CONNECTIONS_UX_2026-12-12.md).
Both views use `connectionFacts`. Never draw an edge from the first sorted
account. The app's verified default can be a plan account while an eligible
pay-per-use provider receives the request. A policy may not have a single
predictable next hop. A local rejection has no recipient.

Keep the five sidebar links and discovery metadata in `moongate_ui_sections`.
`#bindings` is a deep-link alias, not a sixth page. Count apps by their
read-back, accounts by distinct provider scope, and traffic by recorded scope.
Never initialize a connected count from the number of supported frameworks.
Make page-specific reads explicitly when opening a diagnostic section directly.

Use the two-window queue fixture below. Also verify mobile branch direction,
beyond overflow: two vertical arrows between providers suggest a false chain.
Regenerate `lepusa.rabbita.json` after changing page IDs or shell assets.

## Provider maintenance must not select a different account — 2026-12-12

[Baseline, phased changes and acceptance](PROVIDER_LIFECYCLE_2026-12-12.md).
Keep the saved provider ID when pausing: the billing/access check needs that
ID even when the provider cannot receive a request. Never infer a choice from
sort order, queue membership or a matching model. A managed default must be
switched or disconnected before removal; check again at mutation time.
For an Apps or Overview resume, refresh the availability field without losing
an open provider draft. A retry after upstream I/O must skip stale candidates.

Use `route_intent_wbtest.mbt` to distinguish two upstreams serving the same
model. The interactive fixture below shares one upstream: HTTP 200, a matching
model, or a Connected label alone cannot prove which account received it.
Check exact scope + ID across renames and examine the per-request attempts.
The fixture runs with isolated configuration, not a packaged app or paid plan.

## Reversible automatic backup — 2026-12-12

[Reproduction, fixes and two-window acceptance](ROUTE_LIFECYCLE_2026-12-12.md).
The two HTTP switches now share one mutation. Queue order and breaker resets
must not rewrite the selected provider. Test off → on → off through both
HTTP paths with a different queue head. Read back the shared binding and
the upstream model, beyond the 200. The opt-in fixture's companion at
`http://127.0.0.1:15734/client` reads the temporary MoonDesk manifest.

Async tests run concurrently: use `with_binding_workspace` for tests that
replace the process-wide workspace root. Separate temporary directories
alone do not isolate that variable. Distinguish an entirely disallowed
candidate list from capacity exhaustion, and use distinct forwarded and
reported model names when testing request search.

## Routing intent — 2026-12-12

[Reproductions, implementation and verification](ROUTE_INTENT_2026-12-12.md).
Rebinding does not reorder an existing failover queue. Use the read-only
baseline for previews. Calling the live selector advances canary and shadow
state. Resolve the session before selecting and keep that decision for retries.
Record the selected revision even when no upstream was contacted. Search
related requests by selection, attempts and destination. Do not rewrite the
accounting provider. A queue request can have a failed first attempt even
when the final provider matches the binding. Test the actual outbound bytes.

For browser checks use the opt-in UI fixture with `MOONGATE_UI_QUEUE=1`.
Advanced settings need their own provider inventory, not the Providers
page's cache. Deep links identify a specific round, not the latest one.

## Route consistency — 2026-12-12

[Implementation and verification](ROUTE_CONSISTENCY_2026-12-12.md) supersedes
the findings immediately below. Keep one stats instance per gateway. Import,
backfill and local period changes invalidate budget calculations. Evicting an
individual log must not. Coverage belongs in each aggregate as well as totals.

Do not use the transport ID as a database ID. A usage deduplication key can
replace the stored ID. Progress carries only a phase. Resolve the correlation
key to retained details on the protected read path. A successful later
request should not replace the inspection selected by a MoonDesk deep link.

The loopback UI fixture must return complete OpenAI chunks (including an ID,
creation time, model and choice index). A browser can show a valid-looking
stream even when MoonClaw cannot decode it. After bulk snapshot updates,
inspect the diff: nested JSON updates have landed in adjacent assertions.

## Post-refactor review — 2026-12-12

See [reproduction cases and priorities](MOONGATE_NEXT_2026-12-12.md) at
`a057e5a`. Findings only, not fixes or live account tests.

- A retained-detail limit is not a budget period. At row 501, a provider's
  day/month usage dropped from $1 to zero while its cost survived in rollups.
  Compare ordinary queue order with policy eligibility, and recheck both
  after loading the provider store: saved limits and usage state can differ.
- A 429 → B completion is one successful round with an unsuccessful attempt.
  The activity summary omitted A's 429. Saved observations and exports also
  omit protocol outcomes shown in detail. Do not infer recovery from either.

## Trustworthy routing — 2026-12-12

See the [five phases and qualification record](IMPLEMENTATION_2026-12-12.md).
Use [the UI guide](../UI_GUIDE.md) for the current sequence. Earlier notes
below describe the baseline or individual machines, not release attestations.

- Never settle an attempt on first byte, role frame, or HTTP 200. The stream
  pump needs a protocol outcome. Dispatching a tool is not execution. A
  failed fallback can also reach the final error handler: settle only once.
- Retain upstream evidence before translation invents a model or zero usage.
  Sort equal timestamps by append order, not UUID. Classify tool results by
  the current turn instead of any old tool message in the transcript.
- MoonDesk and MoonClaw share a write target but have distinct prerequisites.
  An expected address without working takeover is not a verified connection.
  Re-read after partial writes. Do not refresh away an open action menu.
- After changing instances, an old tab can hold a stale control token.
  Refresh a rejected gateway read once only for the explicit control error.
  Never automatically replay writes, provider tests or upstream 401s.
- The overview reads a bounded projection of proxy requests. Do not replace
  it with automatic model checks, imported sessions or a window-local flag.
  Rebuild the Lepusa preview manifest after changes to the Rabbita shell.

## MoonGate product review — 2026-12-12

See the [MoonGate findings and acceptance cases](MOONGATE_REVIEW_2026-12-12.md)
and [work-system review](WORK_SYSTEM_REVIEW_2026-12-12.md). Source review only,
not a fix or fresh live qualification. Two pitfalls to address first:
Chat/Responses streaming can credit success before a valid terminal outcome.
MoonDesk and MoonClaw in one workspace share the provider manifest removed
by either disconnect action. Keep actual traffic separate from a window's
manual test and never infer MoonDesk origin from the shared scope alone.

## Local MoonSuite Codex Pro route, 2026-12-07

- The desktop route at `127.0.0.1:15724` and the saved-workspace route at
  `127.0.0.1:15723` select `codex-pro` for the shared `openclaw` provider
  scope. Both managed LaunchAgents use `gpt-6.2-sol` and set
  `MOONGATE_OPENCLAW_CODEX_REASONING_EFFORT=high`. Each instance imports
  the matching signed-in Codex CLI account through the existing OAuth flow.
- The daemon applies the configured reasoning effort to OpenClaw's Codex OAuth
  traffic after protocol translation. Some clients send `none`, which
  GPT-6.2 Sol rejects. A test against the Responses route sent `none` and the
  upstream completion reported `high`. Live streaming Chat Completions worked
  on both installed routes. Codex upstream requires `stream: true`.
- Use the build artifact reported by `moon build`. The unqualified
  `_build/native/release/build/cmd/main/main.exe` path may still hold an older
  executable. The managed LaunchAgents now point to the separately named
  `moongate-sol-high` binary next to the previous one.

## Pure-UI provider audit & UX fixes (Suanli `glm-5.3.flash`) — 2026-11-25

Completed a pure-UI setup & live audit for `Suanli GLM-5.3 Flash` (`https://suanli.kechuangfuwu.com:8443/user/v1`, `glm-5.3.flash`, `openai_chat`, `openclaw` shared scope) and fixed the discovered frontend pitfalls:
- **Full `public/` sync pitfall**: Installing only partial asset files into `/Applications/MoonGate.app/Contents/Resources/public/assets/` caused `ReferenceError: uiLabel is not defined` and 404 on `moongate-connections.js`. Always `rsync -a --delete public/ /Applications/MoonGate.app/Contents/Resources/public/`.
- **Frontend UX fixes verified live** (`public/assets/{moongate.js,moongate-frameworks.js,moongate-setup.js}`):
  - Show visible `"Stored (leave blank to keep)"` status after saving an API key. Send `draft: false` when testing an unmodified saved provider.
  - Auto-expand `.provider-advanced` for custom/new providers, keep `"Custom provider"` selected in `#provider-template`, and hide irrelevant Claude/Codex override fields (`Sonnet/Haiku/Opus`, `Faster Codex requests`) when configuring `Moon apps` + `OpenAI Chat Completions`.
  - Disable redundant `Start Routing` / `Stop Routing` button on Overview based on live proxy state, inject SVG favicon link (0 `/favicon.ico` 404s), and keep paused custom providers visible (disabled) in `#bindings`.
- **Two backend findings logged for next native build (`moongate` migration to `moon 0.1.20261119`)**:
  1. `stream_check_request_body` (`gateway_provider.mbt:1892`) sends `max_tokens: 8` for non-Gemini models, which starves reasoning models like `glm-5.3.flash` (needs ~22 tokens to finish `reasoning_content` + `"OK"`). Raise `openai_chat` check budget to `256`.
  2. `moongate_rabbita_document_html` (`ui_rabbita_manifest.mbt`) omits `<!DOCTYPE html>` (renders in Quirks Mode).
- **Upstream `suanli.kechuangfuwu.com:8443` `glm-5.3.flash` finding**:
  - Plain `POST /user/v1/chat/completions` (no `tools`) returns HTTP 200 `"OK"` cleanly through MoonGate `/openclaw/v1/chat/completions`.
  - Any request containing OpenAI `tools: [...]` returns upstream `HTTP 502 RuntimeUnavailable` (or SSE `HTTP 200` `data: {"error":{"code":"RuntimeUnavailable",...}}`), which causes MoonClaw's tool-calling planner to fail with `JsonDecodeError((, Missing 'id' field))`.

## UI/UX polish, solid layering & provider setup form fixes — 2026-11-25

Aligned MoonGate's UI/UX with MoonProj and MoonDesk and fixed the provider setup pitfalls previously recorded in this handoff:
- **Provider setup bug fixes** (`public/assets/moongate-frameworks.js`, `public/assets/moongate.js`):
  - Changing **Request type** (`#provider-app`) now runs `switchProviderAppScope(...)` instead of `clearProviderForm(...)`, preserving already-typed Name, API Key, Base URL, Model, Protocol, and Notes.
  - Clicking **Add Provider First** for MoonDesk (`add-provider`) now resolves `"moondesk"` through `resolveProviderAppScope(...)` to its valid shared scope (`"openclaw"`), preventing a blank/invalid request-type dropdown.
- **Visual hierarchy, solid surfaces & focus motion** (`public/assets/moongate.css`, `public/assets/moongate.js`):
  - Removed sluggish `html { scroll-behavior: smooth; }`, switched `.sidebar` and `.topbar` to solid opaque surfaces (`var(--sidebar)` / `var(--bg)`), and stacked `#error-box` cleanly above `.toast` (`bottom: 74px; z-index: 45;`) with a dismiss button (`×`, `.error-box-dismiss`).
  - Added GPU-composited sliding sidebar indicator (`.mg-nav-indicator` via `syncSidebarNavIndicator`), calm current-step focus pulse on `.goal-step.current`, crisp `.page.active` entrance, readable minimum `12px` metadata typography, and full `@media (prefers-reduced-motion: reduce)` safety.
- **Verification**: JS syntax checks (`node --check`), `route_studio/responses.test.mjs` (25/25), and UI contract assertions passed. Backed up prior assets to `/tmp/moongate-app-backup-20261125/assets`, installed updated assets into `/Applications/MoonGate.app/Contents/Resources/public/assets`, strictly ad-hoc signed `/Applications/MoonGate.app`, and verified live on `http://127.0.0.1:15721`.

## ACP coding deployed on the cluster Mac — 2026-11-24

The user approved installing MoonFort and **LocalOs / AllowDegraded for ACP
Coding Demo only**, then requested practical execution defaults. Deployment is
complete. This goes beyond the earlier temporary text-only test.

- Installed apps: /Applications/MoonGate.app and /Applications/MoonDesk.app,
  both ad-hoc signed and verified. Updated executables target macOS 15.0 and
  actually run on the cluster's Sequoia 15.7.3.
- MoonDesk's bundled and managed MoonClaw version is **0.1.7-acp.4**. Provision
  a distinct version whenever bytes change: the installer rejects different
  bytes under an existing runtime version. Installing a new version does not
  replace a running different service. Stop only the known old app-owned PID,
  then let the app start its newly configured runtime.
- MoonGate app/proxy: 15721. MoonDesk app sidecar: 4201. ACP bridge: 15724,
  persisted by the user's LaunchAgent dev.vectie.moongate.acp. Keep MoonGate
  open while using MoonDesk through its proxy. Nothing depends on an SSH shell.
- Private durable runtime/config: ~/Library/Application Support/MoonSuite/ACP.
  It contains the official signed Antigravity 1.5.16, acp.json, executor.json,
  moonclaw.json, release MoonFort executables, receipts and logs. Never commit
  those files. The bridge clears API-key/ADC fallbacks and keeps official login,
  sandbox and telemetry-disabled options. No Google login was done locally.
- Provider **Google AI Pro ACP** uses advanced type acp / OpenAI Chat on the
  shared OpenClaw route, and is bound to MoonDesk. Its live check returned
  HTTP 200 for Neon. Codex app binding was NOT changed. One redundant test-owned
  Codex-scope ACP provider is disabled. Deletion awaits the user's answer.
- Command policy registers only production workspace/books/acp-coding-demo,
  inside the installed MoonDesk app-data workspace. SDK read roots, preinstalled
  Apple Command Line Tools, and common local command capabilities are configured
  once. No VM requirement or per-command deployment settings. Other Books are
  not implicitly trusted. Network stays denied.

Actual UI acceptance used the installed cluster backend and app UI resources
through an SSH-forwarded browser, not remote native-window automation. Session
mooncode-533681c58dd271fe used **Argon** for coding. Do not label it a Neon test.
The write tool saved acp_smoke.mbtx as fn main { println(6 * 7) }.
Ordinary moon run returned 42 / exit 0 (command bbe05c29d2d25b78).
Native Shell execution also passed (ed81503e7cd9ca37). The final plain
moon_cmd run --target native passed **without environment overrides**
(9d8e519d9a835ce6). Its expanded UI evidence shows output 42 / exit 0 and
**Degraded · cleanup verified** instead of an invalid-receipt warning.
Build-file promotion remains unavailable for degraded receipts. No Enforced
or VM-grade isolation claim is made. UI proof:
 /tmp/moongate-cluster-coding-native-passed.jpg.

Root causes and fixes:
- Missing MoonFort route initially refused all commands. The chosen local mode
  is explicit operator consent, not an unsandboxed fallback.
- Selected Xcode was below admin-writable /Applications and failed trusted-root
  validation. Register preinstalled /Library/Developer/CommandLineTools instead.
  MoonFort now selects that exact registered root via DEVELOPER_DIR automatically.
  Without its registration, existing selection is unchanged. System xcode-select
  and generic executable ownership checks were not changed.
- A global workspace_id must not redirect another Book's command into the demo.
  MoonCode supplies its canonical Book root to the config loader, which matches
  the executor-owned registry before grant publication.
- MoonClaw's public receipt projection lacked flat network/limits fields,
  encoded optional retention_id as an array, and exposed the directory sentinel
  as though it were a content hash. It now projects the expected JSON view:
  string/null retention, no file hash for directory sentinels, approved policy
  fields. Full execution evidence remains private. Validation was not bypassed.

Caller tools are opt-in (tools:true in private bridge config, provider type acp).
Declared functions become a request-owned MCP stdio relay. It only captures real
calls as OpenAI tool_calls. MoonClaw validates/approves/executes them. Allow-once
permission is limited to exact declared relay names in the correct session.
Native ACP filesystem/terminal callbacks remain unsupported. There is a fresh
agent/session per tool round, with noticeable startup cost. Catalog polling is
cheap and does not spawn agents. See docs/ACP_BRIDGE.md.

Validation: MoonGate native strict checks / 1,233 tests. MoonClaw 499 daemon
tests, 44 strict model/adapter tests, 3 strict operator-config tests. MoonFort
52 strict native sandbox tests. Info/fmt and whitespace checks completed.
Existing daemon warning debt prevents --deny-warn for that broad package.
Clean exports excluded unrelated dirty work in all repositories.
MoonClaw @mock.run requires the test executable physically beneath the source
root with one build-directory component. External --target-dir and symlinks fail
its path guard. Current clean build:
 /tmp/moonclaw-acp-compat.p0QWSY/_build.
MoonGate build: /tmp/moongate-acp-tools-macos15.
MoonFort build: /tmp/moonfort-acp-tools-macos15.

Rollback copies (original .bundle apps and three data trees) remain private at
/Users/jiaanguo/moonsuite-install-20261124/acp-deploy.W2roSY. Use .bundle for
backups to avoid duplicate Launchpad entries. Temporary isolated test services
were stopped. No user workspace was removed. Local disk was nearly full:
only task-owned build caches were cleared. Source changes for this deployment
are uncommitted. Earlier text-only commits 14649a7 / 9d779b63 were already pushed
to GitHub and GitLab. Do not publish to Gitee.

UI setup pitfall: changing Request type resets earlier form fields, so select it
first. The installed UI's MoonDesk Add Provider action left a request-type select
without a matching option. Select OpenClaw for its shared provider route. Merely
selecting a preset is not the same as applying it. These unrelated UI issues were
recorded, not hidden behind this execution-backend fix.

Remaining non-blocking display issue: the installed receipt view lists changed
build-file sizes as 0 B, although output and content fingerprints are present.
Do not use that display as a disk-size measurement. Reconcile the Int64 size
projection/decoder in a focused follow-up instead of broadening this execution
deployment further.

## ACP text-chat compatibility and cluster qualification — 2026-11-24

The user authorized fixing the failed qualification below and continuing.
The explicit `acp_text` provider type (OpenAI Chat wire format) now has an
`ACP (text chat only)` template for Moon Suite targets. Its provider check sends
a real minimal text generation, without unsupported token/reasoning controls.
Its model catalog reads the bridge allowlist under a two-second deadline and
marks `moongate.text_only`. An unavailable bridge retains that flag on the
default-model fallback. Catalog polling never starts an ACP child. Explicit
requested model IDs are preserved, not remapped to the provider default.

MoonClaw carries this capability through catalog -> Model -> request builder.
Only this mode uses text-chat instructions instead of the coding planner's
system prompt and omits tool schemas, generation controls and prompt-cache
hints. It uses Chat Completions even when Responses was preferred. Tool history
is rejected, not silently removed. The existing assistant-content completion
path delivers actual model text. Other provider behavior is unchanged. This
does NOT implement ACP coding tools or hard token limits.

Clean exports of MoonGate c39f751 and MoonClaw 073325d2 plus only these changes
were built for macOS 15.0 and deployed to the disposable cluster workspace,
not over `/Applications`. MoonDesk's installed sidecar/resources and its UI
Start action launched the updated isolated MoonClaw. The UI listed all four
configured Gemini 4 models. On Neon, two turns in the same conversation
`mooncode-be6d03367e875a28` completed and displayed `ACP_PRO_CLUSTER_OK`.
The second asked to recall the previous reply without supplying the marker.
The first proxy receipt is `req_8115615d-563b-4678-8074-3c9cbba41ff1`,
2026-11-24T12:30:48Z, HTTP 200, streaming, 7,567 ms total / 7,400 ms first text.
MoonGate UI Provider Test also passed a live inference: HTTP 200, 8,343 ms.
The follow-up proxy receipt is `req_cbd55ba8-2cbb-4fa1-878a-2d39e5dad525`,
2026-11-24T12:34:06Z, HTTP 200, 6,722 ms total / 6,513 ms first text.
Images: `/tmp/moondesk-acp-cluster-success.jpg` and
`/tmp/moongate-acp-cluster-passed.jpg`. This is browser interaction with the
actual cluster-served app resources over SSH, not remote native-window control.

Plan evidence: official unmodified Google Antigravity 1.5.16 on the cluster
reports Google AI Pro. Optional interaction collection and Use AI Credits are
OFF. API-key/ADC environment variables remain unset. Before the first successful
MoonDesk turn and provider test, weekly/five-hour remaining quota was
99.76% / 99.05%. A fresh CLI after those two calls reported 99.71% / 98.83%.
That is observed plan-quota consumption during this narrow test, not a per-call
token/cost receipt or qualification of every listed model. A later follow-up
also succeeded. IMPORTANT: `/usage` in an already-open CLI kept showing stale
quota. Start a fresh official runtime before comparing account counters.
Do not treat MoonGate's unavailable token/cost values as measured zero usage.

Validation: MoonGate working tree 1,230 strict native tests. Clean export 1,228.
Frontend 148 pass / 3 opt-in skips. Clean MoonClaw daemon/model/adapter checks
pass 541 tests after expected Model JSON snapshots were updated. One existing
approval/cancellation timing test failed under competing test/build loads,
passed alone, then all 541 passed serially. MoonDesk, MoonBook and MoonTown
adapters pass six strict tests each. MoonClaw adapter passes 13 normally.
Its two unused test imports were removed. The adapter now also passes strict
checks. Broad MoonClaw deny-warn still exposes pre-existing warnings outside
this change. Requests-page reload retained its original relative time-window
end. Reset Filters revealed the newer receipt. This unrelated UI refresh
pitfall is recorded, not fixed in this ACP compatibility change.
No automatic commit, push, release or production app installation is included.
Qualification cleanup stopped the isolated sidecar, MoonClaw, MoonGate and ACP
bridge, closed both official CLI instances and the SSH tunnels. Private test
files remain for reproduction. The official cluster Google sign-in is retained.

## Google Pro cluster ACP UI qualification — 2026-11-24

Result: failed integration, not a successful plan-quota inference. All services
and Google authentication ran on cluster Mac 192.168.2.195/macOS 15.7.3 via the
management host. The accidentally opened local Google sign-in page was closed
and its login attempt cancelled at the user's direction. A fresh official CLI
login on the cluster succeeded. The user explicitly approved the first-run
terms with optional interaction-data collection OFF. The CLI reports Google
AI Pro. `/config` shows Use AI Credits OFF. API-key/ADC environment variables
were removed from the tested runtime invocations. No API key was substituted.

Official Antigravity CLI 1.5.16 was downloaded from the manifest referenced by
Google's installer, extracted into a private test directory without changing
shell profiles, checksum-verified, and code-signature-verified as Google LLC
(EQHXZ8M8AV). Its ACP initialization reports protocol 1 and `Antigravity ACP
Server` 1.5.16. `session/new` exposes preferred base model IDs such as
`gemini-4-neon` with a separate `thought_level` selector. The legacy model list
also includes effort-suffixed IDs. Prefer the actual session's selectors, not
guessed IDs from the CLI list.

The actual installed MoonDesk sidecar/resources ran against an isolated book
at port 4205, connected through the MoonGate UI at 15736 to the ACP bridge at
15737. UI model refresh found all four configured base models. Provider Test
returned HTTP 400 because it sends `max_tokens`. A real general MoonDesk turn
(`mooncode-39596702a15ee480`, marker `ACP_PRO_CLUSTER_OK`) then failed through
MoonClaw -> MoonGate -> ACP bridge: request
`req_f13c12be-db41-4197-8589-6e23d6b5c86e`, HTTP 400 in 1 ms. The synthetic
session journal confirms `ACP text bridge does not support option: tools`.
MoonDesk displays a failed turn, with an unhelpful bounded-local-plan detail.
Do not mistake its fallback text for a model response. The Google runtime's
weekly/five-hour quota stayed at 99.76% / 99.05% before and after. No successful
Google generation or quota debit was established.

This verifies the documented subset is not yet compatible with MoonDesk's
normal agent requests. Do not silently discard `tools`, token budgets or
reasoning controls to manufacture a pass. Compatibility changes need explicit
semantics and fresh UI-to-UI qualification. The user was asked whether to fix
that compatibility and continue. No production app/configuration or source
implementation was changed in this test. Browser interaction used the actual
cluster-served installed app resources over SSH, not remote native-window
control. Do not claim the latter. Screenshots were saved locally as
`/tmp/moondesk-acp-cluster-failed.jpg` and
`/tmp/moongate-acp-cluster-rejected.jpg`.

Private test data is under `/private/tmp/moongate-acp-plan.HSoU2G` on the Mac.
Google authentication remains owned by the official runtime's private local
profile/keychain. It was not read back or exported. Temporary services were
retained while the user authorized a fix and continued qualification. Reuse the authenticated runtime when continuing,
but record a new quota baseline and verify credits remain OFF before testing.

## Commit qualification — 2026-11-24

The ACP bridge and pending Gemini multi-model changes pass a clean staged-tree
export: strict native check and 1,226 native tests, plus 148 frontend passes
and three opt-in skips. The working tree passes 1,228 native tests including
two unrelated in-progress tests, which are excluded from this commit.
MoonDesk/MoonBook/MoonTown adapters pass six strict tests each. MoonClaw passes
13 normally, with its same two unused imports still failing deny-warn. Final
info/format checks pass. Only GitHub and GitLab are push targets. No Gitee
publication or app release is part of this checkpoint. Live Google Pro quota
and a full MoonDesk ACP conversation remain unqualified.

## Experimental generic ACP text bridge — 2026-11-24

`moongate acp serve --config FILE [--port 15724]` is a separate opt-in loopback
API. Normal gateway startup, provider state and app bindings are unchanged.
It launches a trusted local ACP v1 executable directly (no shell), verifies the
requested model against each fresh session, and translates text output to
OpenAI Chat JSON/SSE. A required local bearer token is not an upstream API key.
No account credentials are copied. Official agent login must happen separately.

This is a text subset, not transparent raw-model parity. Unsupported fields,
tools and interactive callbacks are rejected. Requested permissions are
cancelled. It does not sandbox the executable or manage detached descendants.
History is a quoted transcript, not equivalent system-role authority. Model
allowlists are not account access proof. Usage/cost are unknown, not zero.
Current provider checks/MoonClaw clients send extra options and therefore are
not automatically qualified. See `docs/ACP_BRIDGE.md` for limitations and setup.

Do not promise Google Pro quota through a normal API. Google's November 2 ACP
clarification permits a narrow official-runtime interactive path, not a general
subscription-to-API entitlement. The generic adapter does not establish that
Google permits consumer-plan use. No Google OAuth extraction or headless quota
wrapper was added, and no live consumer-plan request was attempted here.

Each request has its own process/session (startup overhead, no idle pool or
model-poll spawn). Default concurrency is four with a request deadline. Child
processes are stopped and reaped on completion/failure/timeout. A silent
disconnect without another write is detected by the deadline, not immediately.
The native `.mbtx` fixture pins async 0.19.4: latest 0.22.10 conditional imports
are not supported by the current build tool, while fetching old 0.16.6 source
fails on its legacy manifest. Do not depend on implicit latest script packages.

Validation: nine focused ACP tests and the CLI registration test passed. Final
`moon info`, `moon fmt`, strict native check and all 1,228 native tests passed.
The existing CLI-family inventory test was updated for the new explicit family.
An actual built `main.exe acp serve` at isolated port 15764 returned HTTP 200
JSON and incremental SSE with successful `[DONE]` against the fixture. A warm
fixture request took 43 ms locally. That is not a live-agent latency promise.
Only the new package's public interface was added (opaque Bridge, JSON config,
serve and classified errors). The smoke server was stopped and its temporary
fixture configuration removed. No UI/package installation, live Google plan
request, commit, push or release was performed. Existing unrelated edits remain.

## Gemini 4 concurrent model selection — 2026-11-24

The current Google family is Hydrogen, Neon, Carbon and Argon. Argon was
missing from preset suggestions. One private model list now feeds both preset
suggestions and the selected Google connection's OpenClaw/Paiwork model
catalog. No remote catalog fetch was added to MoonDesk's polling path. Explicit
`gemini-*` request IDs are preserved instead of overwritten by the provider's
default mapping, so independent conversations can choose different models.
The default remains Hydrogen. Public interfaces and non-Google mappings stay
unchanged. Tests cover all four IDs together and mapping each ID independently.

Cluster UI qualification used the actual installed MoonDesk sidecar/UI and an
isolated updated MoonGate at 15735. All four models appeared together in the
MoonDesk picker from one Google provider. Four general conversations were
submitted within one second, selecting one different model each. MoonGate's
records show Neon, Carbon and Argon with their distinct requested/upstream
model IDs, all started at 2026-11-24T10:13:38Z, returning HTTP 429. Retrying
conversations were cancelled through MoonDesk. Hydrogen did not finish before
cancellation. Its bounded direct UI check returned HTTP 503/high demand in
10,248 ms. Neon, Carbon and Argon bounded direct checks returned HTTP 429 in
1,121, 1,153 and 1,133 ms respectively, with Google's explicit quota-exceeded/
plan-and-billing message. All four conversations were confirmed cancelled in
MoonDesk before teardown. These are not successful Gemini 4
generations, nor proof that all four can complete concurrently with this key.
An account with appropriate quota and an available Hydrogen backend is needed
to finish that acceptance. Do not substitute the previous 3.5 pass.

After qualification, the three isolated test services and SSH tunnels were
stopped, and the isolated provider credential file was removed. Production
configuration and the installed app bundle were not changed in this pass.

MoonDesk has a `Connect a model` connection-import dialog, opened by the
currently named `Scan connection QR` action in Code assistance/Book tools.
It accepts pasted settings and routes import through MoonClaw to MoonGate.
It is not a full provider management page. Provider storage/routing remains
owned by MoonGate. No separate provider page was added to MoonDesk here.

Checks: 1,218 strict native tests, 148 frontend passes/three skips. MoonDesk,
MoonBook and MoonTown adapters six passes each. MoonClaw adapter passes 13
normally. Its same two pre-existing unused imports still fail deny-warn.

Do not tell users Google AI Pro has no API benefit: the current official
[Developer Program benefits FAQ](https://developers.google.com/profile/help/benefits?hl=en)
includes $10/month in Cloud developer credits for eligible Pro subscribers,
usable for Gemini API after claiming/applying them. The API project's billing
and quotas are still separate from app subscription usage. The current
[API billing guide](https://aistudio.google.com/docs/billing) says Prepay users
must have an active purchased prepaid balance before eligible Cloud credits
can be consumed. These benefits are not an unlimited API entitlement, and a
429 response alone does not establish whether billing is disabled, credits
are unclaimed/depleted, or another model/project limit was hit.

## Bundled MoonDesk runtime follow-up — 2026-11-24

The installer blocker recorded below was repaired in MoonDesk: its app now
ships reviewed MoonClaw resources and provisions them on explicit Install.
Network updating remains disabled. Desktop startup creates/reuses private
workspace-bound local service authentication, without provider keys or Book
trust grants. MoonGate now recognizes and preserves the version-only managed
service descriptor. The old binding writer otherwise tried to replace it with
command/args/cwd fields that MoonDesk rejects. Legacy onboarding remains
supported for independently installed MoonClaw.

Cluster macOS 15.7.3 qualification used the updated installed app's actual
sidecar/resources through an isolated browser UI. A clean Install reached
account/model setup without the former updater refusal. A successful empty
model-route probe now carries explicit `model_ready=false`, so the models DTO
does not erase known configuration status and force an extra Retry. Google
Flash-Lite passed a fresh real UI check (HTTP 200, 1,836 ms), and the MoonDesk
binding was applied through the UI without changing its managed descriptor.

That test also exposed missing suite-default publication: a saved provider and
binding produced a catalog but no executable default for MoonClaw. Connect now
writes the selected model to suite status, and startup plus suite
status/manifest/export endpoints derive their default from the connected Moon
provider (without changing the Codex fallback). The helper uses the real
current-provider ID, not the intentionally empty additive-provider UI field.
Regression coverage checks unbound/connected/cleared defaults.

A real MoonDesk conversation then exposed Google's rejection of OpenAI-only
`prompt_cache_key` and `reasoning_effort=none`. The Google-host-specific request
adapter removes cache routing hints and maps `none` to `low` for Gemini 3/4,
without mutating the original request or other providers. Gemini 2.5 behavior
is unchanged. Google's [OpenAI compatibility documentation](https://aistudio.google.com/docs/openai)
states that thinking cannot be disabled for Gemini 3/4. Direct provider checks
had already used valid low effort and could not expose the client mismatch.

Final UI-to-UI result: the installed MoonDesk resources on cluster macOS 15.7.3
submitted a general, tool-free conversation through MoonClaw → MoonGate →
`gemini-3.5-flash-lite` and displayed exactly `MOONGATE_GEMINI_OK`, with the turn
marked done. The preceding two failed attempts and the successful retry are
retained in the isolated test session instead of rewritten as a clean pass.
Native remote-window behavior, Gemini 4 capacity, OAuth and Ark conversations
were not requalified in this follow-up. MoonDesk fix commit: `a1cb6422`.
Bundled MoonClaw came from clean archived commit `073325d2`, not dirty sibling
files. Temporary services are stopped and the private Gemini test-provider
copy removed after qualification. Installed app resources and rollback remain.

Final checks passed: isolated staged-tree native check/test with deny-warn
(1,215 tests), full working-tree native tests (1,217, including two unrelated
in-progress tests), and frontend tests (148 passed, three skipped). MoonDesk
native tests passed 1,731 and Rabbita JS tests 2,291. Six pre-existing native
warnings and one UI warning remain there. Only this task's changes were staged.

MoonDesk's previous app bundle is recoverable at
`/Users/jiaanguo/moonsuite-install-20261124/MoonDesk-before-runtime-fix-20261124.bundle`.
Do not call browser-to-cluster-sidecar tests a remote native-window test: this
connection provides no remote GUI control. Minimum OS remains 15.0. Both the
sidecar and bundled runtime were built with that deployment target. No Lepusa
domain code or dependency changes were needed.

## Third-round implementation and Gemini qualification — 2026-11-24

Removed the unused framework-table renderer/helpers/selector and its
`/providers/current` fetch dependency. Providers now fetch one inventory per
scope instead of inventory plus selection. Existing backend framework APIs
and app binding behavior remain supported. Scope selectors share the existing
registry, put the shared Moon-app scope first, and do not claim per-app origin.

Resilience provider changes fetch only circuit observations and limits (two
requests, formerly eight). Global forms retain dirty values during refresh.
Saving one form preserves the other and edits made while its save is pending.
No draft persistence, credential revisions, receipts or automatic retests were
added. Operations has one capture/refresh action, retry only after failure,
concise comparison output with the exact full report/export behind disclosure,
and collapsed developer diagnostics. The unsupported queue metric is omitted.

Google Gemini presets default to `gemini-4-hydrogen`, with Neon/Carbon and
Flash suggestions, verified against Google's current API/model documentation.
Moon apps and other OpenAI-style clients use Google's `/v1beta/openai` Chat
endpoint. The Gemini client retains its native protocol. Existing saved
providers are not silently rewritten. Catalog suggestions survive template
grouping. Saved Chat providers support account model discovery. Gemini 3/4
checks use low thinking and a 2,048-token completion/thinking budget, since the
old eight-token cap can finish before visible output.

Live testing exposed a genuine hang: the provider-check implementation ignored
its configured timeout. It now honors that existing setting, with a slow native
HTTP regression proving a failed, recoverable result after one second. No retry
loop or new timeout configuration was introduced.

`moon.mod` supplies the embedded suite/app release version. The suite's
`dev_build` rule generates `suite/release_metadata.mbt`. Commit that generated
file for downstream users. In this toolchain rule input/output paths are
package-relative, despite older guidance describing them as module-relative.
Both `suite lepusa --write` and `suite lepusa-rabbita --write` regenerate the
checked-in manifests. Their version is now 0.1.4. Asset revision is v18.

Validation: 1,213 native tests pass with warnings denied. Frontend tests:
148 passed, three opt-in standalone checks skipped. The core native suite runs
the real HTTP/served-asset bridges. MoonDesk/MoonBook/MoonTown adapter tests
pass strictly. MoonClaw's 13 tests pass normally. Strict mode still rejects
its two pre-existing unused imports. Browser and resource-updated Lepusa
preview checks cover presets, masked saved credentials, a completed loopback
check, independent draft saves, scope defaults and snapshot capture. The
375px Operations page has no horizontal page overflow. Public .mbti interfaces
are unchanged. Unrelated chat/provider-header/event-gateway work is preserved.

Cluster qualification used macOS 15.7.3 at 192.168.2.195. Build with
`MACOSX_DEPLOYMENT_TARGET=15.0`. `vtool` verified minimum macOS 15.0. Do not
diagnose this host as unreachable after trying only direct local SSH: connect
to the cluster management host first (the existing port-32123 management
connection), then SSH to `jiaanguo@192.168.2.195`. The Mac's host key was
matched to the already trusted local record. Credentials were entered only
through the password prompt/provider editor, never stored in source or logs.

The isolated gateway at `/tmp/moongate-round3.tCsT7s`, port 15735, returned
65 Google model IDs and completed a real `gemini-3.5-flash-lite` check with
HTTP 200 in 2,017 ms. `gemini-4-hydrogen` returned high-demand HTTP 503.
Its later stalled attempt exposed the timeout bug and was interrupted for the
fixed build. `gemini-4-neon` returned quota-exceeded HTTP 429. Do not claim
successful latest-model inference from a catalog listing or the Flash-Lite pass.

The installed MoonDesk sidecar/UI ran against an isolated test book on port
4204. Its code-assistance runtime is unavailable. Its Install action returns
`updater_sandbox_unavailable` because an isolated updater backend is not
configured. Full MoonDesk → MoonGate → Gemini, OAuth and Ark conversations
were therefore not qualified. Do not bypass that refusal or call it success.
Repairing the MoonDesk installation is a separate follow-up. Installed bundles
and existing user configurations were not replaced. Test services/tunnels were
stopped, the mode-0600 temporary Gemini provider file was removed, and the local
preview's imported OAuth credential copy was removed. No production release,
commit or push was performed.

## Third-round simplification review — 2026-11-24

Source review only. No fresh UI or live-provider qualification. The first two
rounds are implemented. Prefer a bounded removal/consistency pass followed by
feature qualification, not another navigation or framework rewrite.

- `renderFrameworkRows`, its three rendering helpers and `selectedProviderId`
  have no callers. Their old `framework-rows` target is absent. Keep the active
  provider inventory/editor and backend framework integrations.
- `loadFrameworkRow` still fetches `/providers/current` for that obsolete
  renderer. A failure in that request also discards a successfully fetched
  provider inventory. Decouple saved providers from app selection/binding.
  Remove the unused current-provider dependency, not the supported backend API.
- Resilience selection/refresh reloads global circuit and connection-test
  configuration, calling `fillCircuitForm` and `fillStreamForm` unconditionally.
  Preserve dirty global forms and refresh only provider-specific observations
  when changing a provider. Do not add a general draft-persistence subsystem.
- Scope choices still diverge: Resilience and cohort comparison explicitly
  default to Codex, Usage labels its choice "All frameworks", and cohorts expose
  raw scope IDs. Reuse the app registry's ordering and distinguish the shared
  Moon-app scope from individually attributable app traffic.
- Operations includes a queue-support metric although the monitor explicitly
  sets `queue_supported=false`, plus a visible deterministic-fixture card.
  Keep real observations prominent. Place developer diagnostics and statistical
  methodology behind local disclosure. Cohort capture/refresh are the same
  action. Retry with preserved bounds belongs to the failed-capture state.
- Module version is 0.1.4 while checked-in and generated Lepusa app manifests
  still declare 0.1.0. Align the intended release identity through one explicit
  version input instead of maintaining another manually synchronized value.

Unrelated chat/provider and event-gateway/text-gateway edits remain in progress.
This review did not modify them. No new tests or release were performed.

## Second-round implementation — 2026-11-24

Keep this a simplification, not a new hardening subsystem. Test results remain
local to the window: no durable receipts, credential hashes/revisions, forced
15-minute expiry, or automatic paid retests were added. Cosmetic provider
edits and pause/resume preserve the last result. Connection/model changes and
explicit key replacement invalidate it. A matching last check is not a
continuous availability guarantee. Reload or external credential edits require
a new check.

Suite now displays integration support only, without connected counts or
duplicate adapter cards. Primary route traffic is described as shared Moon-app
traffic, not proof of MoonDesk origin. Graph alternatives are disclosed per
app, with expansion retained on refresh. Hidden-page graph rendering and
startup allocation-editor creation were removed. Requests mounts investigation
tools only on opening. Comparison needs two kept requests, subset/notes need
kept data, and import/merge controls follow the actual file choice. All prior
investigation workflows remain covered by behavioral tests.

The language selector lives in Advanced. Changed request labels use explicit
translation calls/message keys. Provider/model values remain content. The
legacy translation fallback is retained, not rewritten project-wide.
On narrow screens the request header must wrap. A hidden details panel must
also release its master-detail column. Hiding only the panel leaves half the
desktop area empty. Inspect both selected and unselected states.

The final routed-usage check also exposed an older first-round regression:
the By App panel was still owned by the global/Overview refresh, so Usage
cleared it without loading it. Usage now owns its filtered fetch and reads the
endpoint's actual `{appType, summary}` rows. Do not flatten assumed fixture
fields instead of following that nested contract. One routed request now
agrees across totals, app, provider, model and request details.

Seven legacy desktop-effect routes now return HTTP 501 with an explicit
unsupported error instead of pretending to open, copy, restart, or update.
Their registered paths remain in the route inventory for compatibility and
discovery. The nonfunctional tray command is no longer recommended by the
suite command catalog/help. Pure fake-effect bookkeeping and its tests were
removed, replaced by one actual HTTP behavior test. Active adapters are intact.

Qualification: 1,211 native tests pass with warnings denied. Frontend behavior
tests pass. MoonDesk/MoonBook/MoonTown adapters pass strictly. MoonClaw's 13
tests pass normally, with the same two existing unused-import warnings. Browser
and generated Lepusa-preview checks use the isolated loopback fixture, not
live Ark/OpenRouter/Codex inference. A routed fixture request exercised actual
usage/detail/collection UI. The 375px selected-request view has no horizontal
page overflow. This does not install or publish a production bundle. CI policy
and broad backend file splitting were intentionally left unchanged.

## Second-round simplification review — 2026-11-24

Source review of the current working tree, including the uncommitted first
round. Not a fresh UI or live-provider qualification. Follow AGENTS.md's
feature-testing direction instead of starting a framework rewrite or broad
file-splitting campaign.

- Suite currently derives its "Connected apps" count from manifest app entries
  and labels an integration Ready when a route string is published. That is
  capability metadata, not installed, bound, reachable, or observed app evidence.
- Overview's primary traffic observation matches the shared OpenClaw scope,
  provider and model in the newest 12 rows. It cannot establish that MoonDesk
  specifically produced the request. Preserve unknown origin instead of
  inferring app identity from provider scope.
- Provider test identity includes presentation fields (name/notes) while the
  credential identity can fall back to the coarse stored/missing state. Review
  server-owned non-secret routing/credential revisions before making test proof
  persistent or sharing it across windows. Completion checks should cover
  truncated and explicitly failed terminal states for every supported protocol.
- Requests builds collection, merge, subset, comparison and annotation surfaces
  even with no retained/kept rows. Keep these supported tools on demand. Do not
  delete their workflows or hide consequential import/merge confirmations.
- Runtime opener, clipboard and restart handlers can return true without the
  named external effect. Inventory actual callers and either use published
  Lepusa or return an explicit unsupported result, updating CLI/suite contracts
  together. Do not remove active framework integrations as "compatibility".
- Page-scoped fetches do not make the shell lazy: every page's view and scripts
  still ship together. Measure transfer, startup scripting, repeated rendering,
  navigation latency and build/link cost before selecting further extraction.
- The checked-in CI definitions currently use `.yml.disabled` names. Do not
  describe local green checks as automatic push/PR validation. Decide the CI
  policy explicitly during release qualification.

Suggested order: evidence correctness and runtime contract truth, contextual
Requests/Graph/Suite disclosure, explicit localization/control consistency,
then measured dead-code/initialization cleanup and packaged feature tests.

## Simplification implementation — 2026-11-24

The review below is now implemented: one app/scope registry, six primary
destinations, Apps subviews, progressive provider configuration, and active-page
data loading. Preserve all framework integrations and old deep links. The
provider → selected/running route → verified app projection is shared. General
health must never substitute for configuration-matched test evidence. Evidence
is session-only, expires after 15 minutes, and requires completed model output
(HTTP 200 with HTML or an empty response is a failure).

UI validation uses an isolated workspace and loopback native upstream fixture,
including a deliberately invalid HTTP-200 response. It is not evidence of live
Ark/OpenRouter availability or MoonDesk inference. A generated Lepusa native
preview wraps the isolated gateway. No installed production bundle or real
Codex configuration was replaced. Saved secrets remain masked and authored
provider names must be protected from the legacy locale scanner.
Paused-only inventories must still return the saved provider in the shared
projection. Otherwise Apps incorrectly prompts users to add a second provider.
Keep the recovery link to that saved provider. Advanced policy drafts survive
refresh and default to the MoonDesk/OpenClaw scope.
Stopping routing while app takeover remains enabled is intentionally rejected
by the backend. Report it as a stop-action failure (not a failed refresh), and
offer a local return to app connections. Do not silently remove bindings.

Native suite: 1,213 passed with warnings denied. MoonDesk/MoonBook/MoonTown
adapter tests pass with warnings denied. MoonClaw's 13 tests pass normally.
Its strict run currently fails on existing unused async/httpx imports in the
sibling package. Generated manifest parity must still be refreshed after any
MoonBit view edit. Large policy/request investigation tools remain available.
They are not stale compatibility to delete during cleanup.

## Simplification review — 2026-11-24

Source review only. These findings have not been reproduced through the native
app in this review. Resolve the shared data contracts before simplifying copy:

- MoonDesk's template target in `provider_template_catalog.mbt` still uses
  `codex`, while `ui_contract.mbt` and `moon_binding_provider_app_type` use
  `openclaw`. MoonBook/MoonTown template targets also have no corresponding
  entry in the current framework-app list. Do not infer binding support from
  the presence of a template.
- `connectionGraphTestState` falls back from configuration-matched test proof
  to general `healthStatus`. The graph's route-ready calculation does not
  include the live proxy-running state. Keep provider health, tested revision,
  saved app wiring, and observed app traffic distinct.
- `refreshDashboard` loads hidden-page providers, bindings, usage, suite and
  resilience data on each refresh. Provider save/delete also call this global
  refresh. Measure request counts and interaction latency before changing the
  refresh design. Preserve drafts, selected providers and scroll position.
- The locale runtime still scans arbitrary DOM text and applies a Chinese-only
  body-font override. Provider names rendered without content boundaries can
  collide with system-label translations. Prefer explicit message keys and
  protect authored names, IDs, models, paths and request text.

Current worktree includes ongoing provider/chat, event-gateway and packaged-UI
work. Review and implement simplification in scoped changes without treating
these in-progress edits as an obsolete baseline.

## Cluster Mac UI and branding — 2026-11-24

Working style and UI/UX guidance now matches MoonTown's rules, with MoonGate's
own stylesheet path. Preserve the existing framework adapters and app boundary.
The overview retains the real next action and gateway/routing states, while
technical summaries and the setup-progress rail are collapsed disclosures.
Their existing IDs and handlers remain intact. The new Technical details label
has a Chinese translation. At narrow widths, the primary action must reset its
desktop grid position. Otherwise it creates an implicit overflowing column.
The narrow sidebar clips its outer overflow while its navigation still scrolls.

`lepusa.rabbita.json` embeds generated root HTML. Regenerate it with the built
CLI's `suite lepusa-rabbita --write` after view changes. Otherwise manifest
parity tests correctly fail. Native tests: 1,209 passed, including 13 UI asset
tests. Existing compiler warning debt remains. This is not a warning-free gate.

Installed on the M4/macOS 15 cluster Mac at 192.168.2.195 from clean `ebf4e1a`
plus this focused UI delta, excluding unrelated provider/chat worktree edits.
The service and Lepusa runtime target macOS 15. Strict deep signature checks
pass. Prior app copies and receipts are in the remote user's
`moonsuite-install-20261124` directory. Database/provider credentials were not
changed, and no external model request or app binding was performed.

The app icon is generated from `assets/moongate-macos.svg` with transparent
padding. Quick Look thumbnails can flatten that padding to white even when a
PNG has an alpha channel. Use `rsvg-convert` with no background color. The
sibling Mooncast `scripts/generate_macos_icon.mbtx` checks all four corner alpha
values at all ten ICNS sizes. Installed icon hashes matched these verified
outputs. Do not infer transparency from `hasAlpha` alone.

Mac native Lepusa windows can remain alive after SIGTERM stops their services.
Quit before replacing a bundle. The scoped installer stops only its own four
app process trees, preserves rollback bundles, and never treats an absent
service as proof that the native window exited. Remote served UI was checked
through SSH forwarding. Direct interaction with the remote WKWebView was not
available from this machine.

Launchpad follow-up: its database contained a second MoonGate entry bookmarked
to the old `backups/MoonGate.app`. Staged, rollback and old disk-image copies
were unregistered from LaunchServices. The canonical apps were re-registered
and Dock restarted without resetting layout. LaunchServices now lists only
the canonical copies, but Launchpad retained its duplicate database row at the
follow-up check. Do not claim visible cache/duplicate cleanup without a remote
screenshot. Backups and Launchpad layout were preserved. The installed ICNS
hash still matches the verified transparent output.

## 2026-11-25: ordinary Python request appeared stuck in MoonDesk

Do not infer readiness from the earlier tool-guided MoonBit smoke test. The
user's short `write` request invoked MoonClaw `ask_user`. Its question was hidden
inside MoonDesk's collapsed task inspector. The following Python hello-world
request was queued, so it could not answer the waiting question. No model or
Python process was active during that wait.

The MoonDesk task-controls runtime now opens and scrolls to each new question
once, preserving drafts/focus and intentional subsequent collapse. It uses the
existing answer API, adds no polling or permissions, and does not change queue
semantics. Cluster installed UI resources were backed up under
`/Users/jiaanguo/moonsuite-install-20261124/question-ui-20261125`, replaced, and
strict deep signature verification passed. Installed resources were UI-tested
over SSH. Direct remote native-window interaction is still unavailable.

The original queued text was converted to active guidance using the existing
UI, then sent unchanged as the pending question's answer. The task created
`hello.py` containing `print("Hello, World!")`. `python3 hello.py` exited 0 and
printed `Hello, World!`. macOS's Python shim also emitted denied xcrun cache
warnings. Do not report warning-free execution. The command receipt remains
LocalOs/Degraded with cleanup verified, not VM isolation. No Codex binding,
provider secret, quota setting, or sandbox permission was changed for this fix.

MoonDesk checks: production frontend build. Node frontend tests (517 passed,
one skipped). MoonBit JS tests (2,293 passed). `moon info`/`moon fmt` (existing
seven warnings, no new interface change). A different local Vite origin is
correctly refused by the installed sidecar. Don't disable origin checks to
make previews pass.

Fresh-conversation follow-up (`mooncode-d866e98d37142858`) used only `write me a
python version hello world`, without tool hints. It inspected the existing file,
ran Python, and visibly completed with exit 0/stdout `Hello, World!`. ACP tool
rounds remain noticeably slow. Don't equate successful completion with good
latency. The native window must quit/reopen to load the replaced resources.

## 2026-11-25: measured ACP latency alongside UI refresh

Read-only audit of the existing cluster journals, without another model call:
fresh Python command `791ee989e99cc99a` took 89,470 ms from its command record
to completion receipt. Its three recorded model/ACP round latencies were
60,951 / 14,171 / 13,986 ms (89,108 ms total), with zero model retries.
The user's MoonBit command `5c78d12338adde24` took 114,491 ms. Four model
rounds totaled 112,671 ms, also with zero model retries. One shell action
failed before a corrected call. This is not a clean first-attempt execution.
These are backend timings, not measured native-window paint times. Process
startup, ACP setup, provider waiting and generation are combined in each
model latency. Do not attribute the entire number to cold startup or Google.

The bridge creates/reaps a fresh child and ACP session for every model round.
MoonClaw requests streaming but its planner calls `@openai.chat`, whose text
callback defaults to a no-op. The final completion is decoded after the full
response. Consequently the transport can stream while the conversation still
has no incremental reply. The deployed clean MoonClaw export's transport file
matches the inspected source. MoonDesk's watch uses a 15-second idle long poll,
with 100-ms journal checks and early wake on changes, not a mandatory 15-second
delay per update. Additional native-window lag remains unmeasured. Timing
audit script and redacted metric projection: `/tmp/moongate-acp-timing-audit.mbtx`
and `/tmp/moongate-acp-timing-audit.jsonl`. No runtime/provider/security setting,
source implementation or deployment was changed in this diagnosis.

## 2026-11-25: ACP reuse and live replies deployed

The bridge now holds one ACP prompt/process across caller-tool round-trips.
The returned tool-call ID locates its waiting MCP invocation. The caller's
actual result resumes that same invocation. No execution moved into the bridge.
Independent turns remain independent. Changed models/tool catalogs and expired
sessions resume from the supplied transcript in a fresh process. Updated caller
instructions are preserved instead of ignored during reuse. Pending waits use
the existing timeout, and children are reaped on completion/failure/shutdown.

MoonClaw forwards text deltas from ACP/text-chat transport into the canonical
assistant_delta journal lane. A 75-ms token-burst coalescer avoids a disk append
per token. The existing MoonDesk watch displays partial text, and the completed
planner suppresses its duplicate full-text delta. Other provider modes retain
their prior behavior. No Lepusa or MoonDesk UI implementation change was needed.

Qualification: MoonGate 1,234 strict native tests. ACP package 13/13 includes
real MCP result return to the original session and incremental SSE before DONE.
Clean MoonClaw daemon 500/500. Focused live-text-before-provider-completion and
existing planner duplicate-text checks pass. Info/fmt, strict MoonGate check and
focused MoonClaw check pass. Existing MoonClaw warnings remain. One clean-export
info attempt ran out of local disk after successful tests/builds. Only owned
generated debug/check caches were removed. Working-tree info had passed, final
checks were repeated, and release binaries/receipts/source were preserved.

Installed minOS-15.0 release binaries on cluster macOS 15.7.3. MoonDesk bundles
and runs MoonClaw **0.1.7-acp.5**. Both apps were actually stopped/relaunched.
The old native window was not left caching pre-update UI. Strict deep signatures
pass. Rollback: `/Users/jiaanguo/moonsuite-install-20261124/acp-reuse-stream-20261125`.
Provider secrets, official Google login, credits setting and Book trust remain
unchanged. User declined remote-desktop setup. Acceptance uses browser-to-UI
against the installed cluster resources/backend, not native-window automation.

UI session `mooncode-1ac4196059a8aff7`, Argon:
- Plain `write me a python version hello world`: command 9ff0dbc1e7b4e47b,
  completion receipt at 21,763 ms. Text arrived incrementally in the journal.
  The model returned a snippet instead of writing a file. Don't count it as
  write/run acceptance or compare it as identical work to the former 89.5s run.
- Follow-up explicitly saved and ran `latency_hello.py`, exit 0/Hello, World!,
  then gave a requested ~400-word explanation. Command b0a2ec5f6e958d09 used
  tool IDs `call_chatcmpl-acp-1795539929-2_1` and `_2`. One Antigravity PID 99625
  remained through both calls and the final reply. Model round times were
  20,530 / 7,791 / 40,342 ms. Reuse is proven, not an instant-generation claim.
- Streaming test 2f5b8a06f3e3267c: first journal text at 9,393 ms, first visible
  UI text at 9,866 ms while Running with tip 2 incomplete. Backend completion
  at 19,889 ms. All 30 tips then appeared without reload or duplicate answer.
  Evidence: `/tmp/moondesk-acp-live-stream-partial.jpg` and `-finished.jpg`.

Redacted timing projection: `/tmp/moongate-acp-reuse-live.jsonl`. Audit helper
`/tmp/moongate-acp-reuse-audit.mbtx`. No commit/push/release was requested here.

## 2026-11-25: MoonDesk chat layout follow-up

The user's narrow/boxed reply complaint was a MoonDesk layout defect, not ACP
latency: the transcript centered twice, leaving 400px replies in a 1040px pane.
Sibling workbench CSS now gives replies/composer one 760px column, removes the
assistant outer card and redundant 132px bottom spacer, and stops auto-loading
prompt chips. Existing workbench runtime grows/shrinks the draft textarea within
its CSS bounds, skipping unchanged-draft measurements during polling. Keep this
presentation work out of MoonGate's proxy/domain code and Lepusa's general API.

UI-only resources deployed to cluster MoonDesk and app actually relaunched.
Strict signatures pass. Browser-to-installed-UI acceptance covers normal,
short/narrow windows, multiline/cleared drafts, settings and panel return.
Native-window automation is still unavailable. Codex capture was tool-blocked,
not obtained through another mechanism. No provider request or config/security
change. Details/rollback and screenshots are in sibling MoonDesk HANDOFF.

Qualified from committed MoonDesk 592abc64 plus the focused chat/previous question
delta, isolated from concurrently unfinished Office source. Node: 522 passed,
one skipped. MoonBit JS: 2,294 passed. Production build/info/fmt pass with existing
warnings and unchanged interfaces. Don't describe unrelated worktree Office
failures as chat regressions or overwrite that work. No commit/push requested.

## 2026-11-25: MoonDesk shared pane/control follow-up

Sibling frontend now has one shared accessible resize control for columns and
stacked rows, including Desk/Book, Code's input height and detail drawers.
Preferences are local presentation state, not gateway/provider configuration.
Responsive geometry has one owner. Select/menu controls use shared hierarchy
tokens while native option lists retain platform semantics. Flow fills its
available page height. No MoonGate or Lepusa domain/runtime code changed.

A Code-only prototype exposed an important Rabbita lifecycle bug: a runtime
divider appended to a reused main node became an enormous Packs overlay.
The final version uses body portals and synchronous departed-page teardown.
Popup ownership also recognizes controls targeting popup children, preventing
drawers from closing while resized. Tooltips cannot cover opened menus.
Cross-page navigation and real drags were browser-tested against the installed
cluster app, including both axes, persistence/reset and narrow/short states.
Native remote-window automation remains unavailable. Existing Flow data only
qualifies its empty/loading UI, not a new execution test.

Final integrated build preserves concurrent Word editing/typing work. Node 533
passed/one skipped. MoonBit JS 2,296 passed. Production build/info/fmt pass with
existing warnings, interfaces unchanged. Installed UI-only resources, relaunched
MoonDesk and verified strict signatures on macOS 15.7.3. No inference, auth,
quota, trust or provider change. See sibling HANDOFF for exact ownership,
rollback paths and screenshots. No commit/push/release requested here.

## 2026-12-26 · Shared Codex CLI renewal

The saved (15723) and desktop (15724) LaunchAgents use
`moongate-codex-sync-20261226` with `MOONGATE_FOLLOW_CODEX_CLI=1` and high
reasoning. Both returned complete Sol streams. A healthy catalog previously
coexisted with 401 responses because an existing local cache won over a
newer CLI login. The opt-in client checks the CLI snapshot within 180 seconds
of bearer expiry and prefers a later, unexpired credential only for the same
account, issuer and subject. This is a local selection hint. The upstream
authenticates the request. No refresh-token rotation or stream replay occurs.
A stale CLI login still needs renewal. Backups of the managed plists are
under ~/Library/Application Support/Vectie/MoonGate/ with suffix
`.before-sync-20261226.plist`. Verify ProgramArguments[1] is start when
changing the executable. An array edit with plutil inserted a second path
during installation. PlistBuddy Set retained the correct argument list.
