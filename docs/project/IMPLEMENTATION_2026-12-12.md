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
