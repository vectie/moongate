///|
fn main {
  scenario(
    "Explicit apply preserves order, verifies changes and omits credentials", ordered,
  )
  scenario(
    "Repeated staging replaces one draft and discard performs no writes",
    () => replace_draft(),
  )
  scenario("Configuration drift stops a change before its first write", drift)
  scenario("Only eligible unique providers on installed apps can be staged", () => {
    invalid()
  })
  scenario(
    "An uncertain write stops the plan until a read-only reconciliation", lost,
  )
  scenario("Failed read-back requires a new reviewed change", no_write)
  scenario("Unavailable read-back leaves Apply disabled", unreadable)
  scenario("Concurrent Apply and ordinary mutations are guarded", duplicate)
  scenario("Rendered plan controls invoke the real controller", controls)
  scenario("Direct actions respect uncertain state", guarded)
  scenario("A stored credential alone cannot verify active wiring", () => {
    wiring()
  })
  scenario(
    "The graph distinguishes candidates, defaults, priority and delivery",
    () => graph(),
  )
  scenario(
    "Explicit promotion requires the preview and matching queue read-back", promotion,
  )
  scenario("Working requires recent successful delivery in the exact scope", () => {
    receipt()
  })
  scenario(
    "A paused default may have a backup and a local refusal is not delivery",
    () => paused(),
  )
  scenario(
    "Triage sorts problems first and shares one action for both Moon apps",
    () => triage(),
  )
  scenario(
    "Paused providers, missing selections and stale files have distinct actions",
    () => recovery(),
  )
  scenario(
    "Workspace plans merge equivalent requests and reject conflicting choices", workspace,
  )
  scenario(
    "The shipped binding handler stages an app row and mounts controls",
    () => click(),
  )
  scenario(
    "Drafts follow shared targets and expire on save, disable or removal",
    () => drafts(),
  )
}
