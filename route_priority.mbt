///|
// Only queue membership/order changes. The catalog's sort indices and the
// selected account are independent. Preserve the order of all other entries.
fn ProviderRouter::prioritized(
  self : ProviderRouter,
  scope : String,
  id : String,
) -> Array[String] {
  let order = [id]
  for item in self.ordered_failover_queue(scope) {
    if item != id {
      order.push(item)
    }
  }
  order
}

///|
// Use the normal budget, availability and billing rules for both possibilities.
// Only the speculative router gets a new queue. Never ask the live scheduler.
fn ProviderRouter::change_preview(
  self : ProviderRouter,
  scope : String,
  id : String,
) -> Json {
  let current = self.next_route(scope, id)
  guard current is Object(fields) &&
    current is { "queue": true, "policy": false, .. } &&
    self.provider_by_id(scope, id) is Some(provider) &&
    provider.enabled &&
    provider.provider_type != Some("official") else {
    return current
  }
  let queue = self.ordered_failover_queue(scope)
  if queue.get(0) == Some(id) {
    return current
  }
  let projected = { ..self, failover_queues: self.failover_queues.copy(), }
  projected.failover_queues[scope] = self.prioritized(scope, id)
  let priority = projected.next_route(scope, id)
  if priority is { "first": { "id": String(first), .. }, .. } && first == id {
    fields["priority"] = priority
    fields["queueOrder"] = Json::array(queue.map(id => Json(id)))
  }
  current
}

///|
fn ProviderRouter::can_promote(
  self : ProviderRouter,
  scope : String,
  id : String,
  body : Json?,
) -> Bool {
  guard body is Some({ "preview": expected, .. }) &&
    expected is { "priority": Object(_), .. } else {
    return false
  }
  self.change_preview(scope, id) == expected
}
