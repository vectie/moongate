///|
fn main {
  scenario(
    "estimated coverage survives grouping and missing usage never looks free",
    () => estimates(),
  )
  scenario(
    "a frozen list labels its local cutoff and explains hidden model matches without changing UTC exports",
    cutoff,
  )
  scenario(
    "request diagnosis uses only route evidence and never claims subscription or missing spend",
    () => diagnosis(),
  )
  scenario(
    "ordinary requests do not initialize investigation tools until opened", unopened,
  )
  scenario(
    "local refusals show the selected name but never invent a sent request", refused,
  )
  scenario(
    "paging uses the applied query and fixed interval; apply and reset return to page one",
    paging,
  )
  scenario(
    "reversed list responses and A-B-A queries cannot restore stale pages or exports",
    reversed,
  )
  scenario(
    "detail A-B-A and list changes invalidate previous detail responses", details,
  )
  scenario(
    "failed list/detail loads are explicit and retryable; stale success is never exportable",
    retry,
  )
  scenario(
    "empty and shifted last pages have honest counts and safe backward recovery",
    shifted,
  )
  scenario(
    "allowlisted exports round-trip Unicode, quotes and newlines and neutralize CSV formulas",
    exports,
  )
  scenario("request filtering does not change aggregate app/time queries", () => {
    aggregate()
  })
  scenario("empty usage buckets have no bar, even beside a nonzero bucket", () => {
    bars()
  })
  scenario(
    "Usage owns and filters its app breakdown instead of leaving it empty", by_app,
  )
  scenario(
    "actual dashboard events submit filters, navigate, select and download", dashboard,
  )
  scenario(
    "native seeded routes cross into the real UI state, detail and export pipeline",
    crossing,
    skip=env("MOONGATE_REQUEST_TEST_URL") == "",
  )
  scenario(
    "collection controls keep chosen details across pages and filters with exact observation provenance",
    provenance,
  )
  scenario(
    "collection retains original metadata on duplicate or changed observations until explicit removal",
    duplicate,
  )
  scenario(
    "pending, failed, mismatched and superseded details cannot enter the collection",
    invalid,
  )
  scenario(
    "collection stores only allowlisted values and downloads formula-safe CSV bytes",
    bytes,
  )
  scenario(
    "collection remains inspectable/exportable after a subsequent list failure",
    interrupted,
  )
  scenario(
    "collection bounds refuse additional entries without losing earlier observations",
    bounds,
  )
  scenario(
    "comparison controls diagnose a failed request against a kept successful reference across pages",
    compare_pages,
  )
  scenario(
    "comparison keeps missing and ambiguous measurements unknown while showing recorded estimate arithmetic",
    measures,
  )
  scenario(
    "comparison removal, same-ID choice, clear and recapture never substitute another observation",
    recapture,
  )
  scenario(
    "comparison preserves chosen observation values through changed details and an interrupted refresh",
    compare_failed,
  )
  scenario(
    "comparison uses literal allowlisted metadata without rendering payloads or interpreting labels",
    literals,
  )
  scenario(
    "saved review download reopens in a new dashboard with exact comparison and redacted capture context",
    saved_download,
  )
  scenario(
    "choosing and canceling a saved review preserve the current collection until explicit replace",
    cancel,
  )
  scenario(
    "a resumed investigation can remove observations, add a fresh detail and save again without silently updating duplicates",
    resumed,
  )
  scenario(
    "unreadable or unsupported review files never discard an active investigation or reveal raw parse errors",
    unreadable,
  )
  scenario(
    "a newer file choice or cancel supersedes pending file reads without replacing the current review",
    superseded,
  )
  scenario(
    "operator investigation notes survive actual save/reopen and produce an explicitly unverified incident report",
    investigation,
  )
  scenario(
    "per-request notes stay bound to kept IDs across filter changes, failed refresh and selector switching",
    note_binding,
  )
  scenario(
    "v1 review import replaces annotations only when explicitly opened, while cancel preserves them",
    v1_review,
  )
  scenario(
    "removal and recapture do not attach an old annotation to a newly observed request",
    note_remove,
  )
  scenario(
    "literal operator text can be edited after reopening and saved again without changing original download bytes",
    edit_again,
  )
  scenario(
    "annotation size errors retain previous text and recover; orphan note files do not replace active work",
    too_long,
  )
  scenario(
    "clear collection and notes remains usable for a summary with no kept observations",
    clear_empty,
  )
  scenario(
    "merge combines saved investigations through dashboard controls and saves a resumable annotated result",
    merged,
  )
  scenario(
    "v1 merge preserves exact case-sensitive IDs and repeat imports keep matching observations once",
    case_ids,
  )
  scenario(
    "conflicting recorded metadata and notes block the whole merge and identify the exact request",
    collision,
  )
  scenario(
    "editing a kept note while a file is staged recomputes conflicts and permits an explicit recovery",
    staged_edit,
  )
  scenario(
    "canceling or choosing a newer file clears merge confirmation and cannot apply an interrupted older read",
    interrupted_file,
  )
  scenario(
    "combined observation capacity is previewed and a saved current review can be trimmed before merging",
    capacity,
  )
  scenario(
    "combined summary capacity is actionable and changing the current summary updates the staged preview",
    summary_capacity,
  )
  scenario(
    "merge previews and combined exports keep unverified operator text literal and metadata-only CSV separate",
    merge_literal,
  )
  scenario(
    "a focused subset is saved and reopened with exact chosen observations and notes while full work is preserved",
    focused,
  )
  scenario(
    "search and manual or visible selection preserve hidden choices and never narrow full exports",
    choices,
  )
  scenario(
    "subset summary inclusion is explicit and exported annotations reflect the latest accepted edit",
    include_summary,
  )
  scenario(
    "staging or canceling preserves subset choices but explicit replacement resets even same-ID choices",
    replace_selection,
  )
  scenario(
    "merge preserves current subset choices, added observations start unchecked, and recapture cannot revive a selection",
    merge_selection,
  )
  scenario(
    "failed gateway refreshes do not discard a local focused handoff and search changes never fetch",
    local_only,
  )
  scenario(
    "literal Unicode and punctuation searches preserve opaque IDs, notes and unknown measures",
    unicode,
  )
}
