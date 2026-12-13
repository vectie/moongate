///|

///|
fn main {
  scenario(
    "a blocked route offers direct recovery only for an eligible saved binding",
    () => direct(),
  )
  scenario(
    "binding and graph describe an ordered queue, not a failed first attempt",
    () => order(),
  )
  scenario(
    "provider inventory does not depend on current app selection", inventory,
  )
  scenario(
    "resume refreshes the saved checkbox without discarding edits or enabling Connect on a draft",
    resume_account,
  )
  scenario(
    "delete previews remaining order, then handles a new binding before confirmation",
    deletion,
  )
  scenario("scope selectors deduplicate Moon apps and retain their priority", () => {
    scopes()
  })
  scenario(
    "provider observations fetch two endpoints without overwriting global drafts",
    observe,
  )
  scenario(
    "saving one global form preserves the other and edits made during save", save_global,
  )
  scenario(
    "bootstrap outage recovers on retry, shares inflight work, and caches success",
    outage,
  )
  scenario(
    "a replaced gateway refreshes concurrent reads once but never replays writes or upstream 401",
    replacement,
  )
  scenario(
    "bootstrap denials stay visible without request bypass or automatic retry", denial,
  )
  scenario(
    "invalid bootstrap JSON can recover and protected-route denial does not refresh credentials",
    invalid_json,
  )
  scenario(
    "missing, non-string, and blank bootstrap tokens fail closed and can be retried",
    invalid_token,
  )
  scenario(
    "testing draft B retains every edit while saved A remains untested", draft,
  )
  scenario(
    "saved configuration proof matches exactly and ignores irrelevant server metadata",
    metadata,
  )
  scenario(
    "cosmetic edits and pausing retain the last connection test", cosmetic,
  )
  scenario(
    "testing changed draft B preserves any existing proof for saved A", preserve_proof,
  )
  scenario(
    "draft edits invalidate visible proof immediately, including credential input",
    dirty,
  )
  scenario(
    "draft key test never certifies saved credentials or retains the key in proof",
    secret,
  )
  scenario(
    "credential-clear and mapping-clear drafts cannot certify saved A", cleared,
  )
  scenario(
    "a late reply for alpha cannot select it again or overwrite beta's editor",
    () => late(false),
  )
  scenario("a late rejection for a previously selected provider is ignored", () => {
    late(true)
  })
  scenario(
    "edits, clearing the form, and template-style resets invalidate pending tests",
    invalidation,
  )
  scenario(
    "latest test wins when repeated clicks return out of order", reversed,
  )
  scenario(
    "selection changes during post-test refresh stay selected", refresh_choice,
  )
  scenario(
    "backend non-live rejection stays visible without claiming success", not_live,
  )
  scenario("editor input and select changes are wired to proof invalidation", () => {
    handlers()
  })
  scenario(
    "template browsing does not mark an unchanged provider draft dirty", browse,
  )
  scenario(
    "saving a credential change clears earlier saved-provider proof", save_key,
  )
  scenario(
    "deleting a provider clears its old proof before an ID can be reused", remove_saved,
  )
  scenario(
    "draft requests are wired to the backend non-persisting health guard",
    () => health_guard(),
  )
  scenario(
    "catalog picker reads saved identity only and selection is a draft edit", picker,
  )
  scenario(
    "catalog picker saves and reloads the selected model with no credential in the payload",
    save_model,
  )
  scenario(
    "catalog picker refuses unsaved connections and never sends a draft credential",
    refuse_drafts,
  )
  scenario(
    "catalog picker empty malformed and failed refresh preserve manual entry and recover",
    picker_recovery,
  )
  scenario(
    "catalog picker ignores old provider results and errors after navigation", picker_navigation,
  )
  scenario(
    "catalog picker latest refresh wins reversed replies and editing invalidates pending work",
    picker_reversed,
  )
  scenario(
    "model suggestions permit manual IDs without claiming availability", manual_id,
  )
  scenario(
    "catalog picker reports an externally changed saved provider instead of hanging",
    external_change,
  )
}
