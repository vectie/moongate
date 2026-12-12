# MoonGate: trustworthy routing without routine supervision

Implements the [product review](MOONGATE_REVIEW_2026-12-12.md). Keep the
published MoonBit/Rabbita/Lepusa stack, six destinations and existing clients.
The gateway reports its part of a task, not agent completion or a billing claim.

| Phase | Deliverable | Exit check |
| --- | --- | --- |
| 1. Completion | Share protocol outcome handling, stream incrementally, settle each attempt once, distinguish transport status and model outcome. | Valid text/tool calls, error in HTTP 200, truncation, disconnect, cancellation, half-open circuit and retained usage. |
| 2. Binding | One control per write target; preserve app-specific service checks, actual versus expected address and read-back. | Shared switch/disconnect with impact visible, conflicting plans before writes, drift, partial failure and independent clients. |
| 3. Evidence | Explain requested, forwarded and reported model, overrides, provider attempts, billing boundary and timing from existing logs. | Routing across a subscription/API boundary is never implicit; preserve older records and never assert unreported spend. |
| 4. Everyday UI | Use real retained traffic instead of the window's test latch. Show per-workload capabilities, recent failures, recovery and request details in place. | Non-default model, more than 12 intervening rows, restart, grouped incidents, matching recovery, no automatic inference, localized narrow and desktop layouts. |
| 5. Qualification | Exercise loopback HTTP, rendered operator UI, packaging resources, contracts and regression suites; update help and handoff. | Record evidence and limits, verify generated files, stage scoped changes, push to GitHub main and compare the remote SHA. |

Do not schedule probes, store prompts for diagnosis, add a second policy engine,
change the user's client configuration during tests, or retry after emitting
partial output. Use isolated workspaces and deterministic upstreams for failure
cases. Keep a distinction between fixtures, real providers and native windows.

## What now decides each answer

```text
Provider settings → binding target → client configuration → read-back
                           ↓
MoonDesk → MoonClaw → shared gateway → provider attempts → streamed output
     ↑         ↑                         ↓                    ↓
     └─ display / caller tools ← protocol outcome ← terminal evidence
                                          ↓
                            retained request + usage + circuit
                                          ↓
                         Overview / Requests → next action
```

1. One pump handles Chat and Responses in either direction. Role and heartbeat
   frames do not start output timing. A completed tool handoff is not proof of
   execution. A missing terminal cannot produce a synthetic successful end.
   Native Gemini generation and Claude bridges use the same outcome model.
2. The workspace provider entry is the unit of change. Keep per-app service
   checks and independent client settings. No blind replay after an uncertain
   write. A verified binding is not evidence of quota or a successful request.
3. Request detail carries a small allowlist of routing facts and attempts,
   not message bodies or tool arguments. A fallback between different access
   methods requires both IDs in the enabled failover queue. No implicit OAuth
   route on selection failure. API estimates are not settled charges.
4. The dashboard computes recent activity from the bounded retained log, not
   an extra health service. It does not probe models. Imported sessions and
   historical rows without scenario evidence cannot attest to a route.
   Workload, provider, requested and sent model and streaming mode identify
   the scenario. Failure stage and reason separate incidents within it.
   Retention can age out evidence. Disappearance alone is not a recovery signal.

## Qualification — 2026-12-12

- Native MoonBit: `moon info`, `moon fmt`, strict native check and 1,356
  passing native tests. No generated public interface change. The restart
  case saves 117 mixed records, loads a fresh store and compares the projected
  failure and last success. A workspace test changes the expected port and
  interrupts takeover independently of the manifest.
- The four strict native adapter suites passed (31 tests total). Standalone
  Node: 152 pass, three native-server cases skipped without their environment.
  The native suite supplies those endpoints for requests, cohorts and usage
  files. Route Studio: eight passed using temporary input/output paths.
- Release CLI build succeeded. Regenerated `lepusa.rabbita.json` from its
  reported artifact and checked its root HTML against the generated shell.
  On this host the timed release build took 163.54 s, maximum RSS 1,980,137,472
  bytes. These are build-process figures under concurrent load, not runtime
  memory, a baseline comparison or a speedup claim.
- Browser with the native gateway in an isolated workspace: exercised the
  shared workspace choice, switch, disconnect, reconnect, graph, reload,
  localized details and Requests. Checked both desktop and 375 px layouts.
  A loopback upstream spaced text and end frames apart: one Chat request
  showed first event 4 ms, first output 39 ms, duration 119 ms. Two tool
  failures in HTTP 200 produced a single ×2 issue with separate request
  records. A different model's chat success left it open. The matching tool
  scenario cleared it. No model calls were necessary to inspect or refresh.
- Replaced the gateway with a fresh isolated workspace at the same address.
  The existing tab re-acquired control on Detect Again without a page reload.
  The Apps list and Overview returned to the unconnected state. The Node
  regression also verifies a shared refresh, no retry loop and no write replay.
- Reproduce the interactive fixture using
  `MOONGATE_UI_FIXTURE=1 moon test ui_upstream_fixture_wbtest.mbt --target native --deny-warn --include-skipped`.
  Open `http://127.0.0.1:15733/ui/rabbita#bindings`, select a fixture provider,
  and use the loopback Chat route in [MG-UI-004](../qualification/UI_TO_UI_USE_CASES.md).
  A streaming message containing `fixture-error` triggers the protocol error.
  The temporary server is not a packaged install. No live account, native
  MoonDesk window, subscription charge, new DMG or deployment is certified.
