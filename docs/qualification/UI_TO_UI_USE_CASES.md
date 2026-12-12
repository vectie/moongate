# MoonGate UI-to-UI use cases

## MG-UI-001 — Connect and inspect a provider safely

1. Open the published MoonGate operator application.
2. Confirm Overview proposes the next missing step. Open Readiness to see
   Provider → Routing → App → Observe.
3. Save a provider without exposing credentials in screenshots or reports.
4. Run the optional manual check once. It must not be a prerequisite for
   binding and must not count as application traffic.
5. Inspect the exact provider/model, latency, failure, circuit, and cost status.
6. Break the endpoint or withhold credentials and require an actionable
   unavailable state rather than a false running badge. If the gateway itself
   is unavailable, the goal panel must say what is blocked and offer **Retry
   gateway check** without resetting the selected setup context.

## MG-UI-002 — Resolve one pack capability

1. Select an installed pack operation.
2. Inspect manifest version, schemas, authority, claim ceiling, adapter, and
   health expiry through progressive disclosure.
3. Resolve it once and correlate the returned record.
4. Expire or version-drift the health input and require denial.

## MG-UI-003 — Restart and reconcile operational truth

1. Record provider and suite state.
2. Stop and restart the service over the same data root.
3. Confirm durable configuration and usage remain, while live reachability is
   freshly observed rather than replayed as healthy.

## MG-UI-004 — Shared workspace and actual outcomes

1. Use an isolated workspace. In Apps verify one MoonDesk + MoonClaw control,
   an empty initial choice, impact details, switch and disconnect. Confirm
   independent clients are unchanged and no inference ran.
2. Reconnect. Send a streamed Chat request and two failing requests with tools
   over the shared route. Return HTTP 200 and a protocol error after a role
   frame. Reload Overview. Expect one ×2 incident and the earlier successful
   round, not a green model result or an inferred app identity.
3. Inspect the request. A role frame has event time but no output time. Verify
   matching IDs in Requests and no raw errors, prompts or key in diagnostics.
4. An unrelated model's success must not clear the incident. Match the
   original model, workload and transport; only then should the alert clear.
   All individual rows remain in Requests.

Fixture provider success proves UI and policy behavior only. Production
acceptance requires real credentials, provider terms, redaction review, signed
distribution, and clean-machine lifecycle evidence.
