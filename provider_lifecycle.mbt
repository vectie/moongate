///|
// Standalone queues can have no default. Managed routes need a saved choice
// to decide whether sending to another account is allowed.
fn ProxyService::selection_required(self : ProxyService, app : String) -> Bool {
  self.takeover_for_app(app) && self.provider_router.current_target(app) is None
}

///|
fn ProxyService::provider_in_use(
  self : ProxyService,
  scope : String,
  id : String,
) -> Bool {
  self.takeover_for_app(scope) &&
  self.provider_router.current_provider_id(scope) == Some(id)
}

///|
fn ProxyService::universal_removal_in_use(
  self : ProxyService,
  id : String,
  replacement : Json?,
) -> Bool {
  universal_provider_apps.any(app => {
    self.provider_in_use(app, universal_app_provider_id(app, id)) &&
    !(replacement is Some(Object(obj)) &&
    universal_provider_app_enabled(obj, app))
  })
}

///|
// Membership and order only: this read never schedules a canary or contacts
// an upstream. The actual DELETE checks the binding again, not this response.
fn ProxyService::provider_removal_preview(
  self : ProxyService,
  scope : String,
  id : String,
) -> Json {
  let router = self.provider_router
  guard router.provider_by_id(scope, id) is Some(provider) else {
    return Json::null()
  }
  let queue = router.ordered_failover_queue(scope)
  let remaining : Array[Json] = []
  if queue.contains(id) {
    for key in queue {
      if key != id && router.provider_by_id(scope, key) is Some(candidate) {
        remaining.push({
          "name": candidate.provider_name,
          "billing": candidate.billing_source(),
          "enabled": candidate.enabled,
        })
      }
    }
  }
  {
    "name": provider.provider_name,
    "inUse": self.provider_in_use(scope, id),
    "queued": queue.contains(id),
    "remaining": remaining,
  }
}
