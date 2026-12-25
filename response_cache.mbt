///|
/// Versioned semantic/normalized response cache (`moongate.response-cache.v1`).
///
/// Boundary rule: Only caches explicitly stable, versioned materials
/// (`cache_policy == "stable"` with non-empty `data_version`). Any change to
/// `data_version`, date window, or market/volatile policy bypasses and
/// invalidates stale entries automatically.

///|
#derive(Eq, Debug)
pub(all) struct SemanticCacheEntry {
  normalized_key : String
  model : String
  data_version : String
  response_body : String
  created_at_ms : Int64
  ttl_ms : Int64
}

///|
pub struct SemanticResponseCache {
  entries : Map[String, SemanticCacheEntry]
  mut hits : Int32
  mut misses : Int32
  mut invalidations : Int32
}

///|
pub fn SemanticResponseCache::new() -> SemanticResponseCache {
  { entries: Map([]), hits: 0, misses: 0, invalidations: 0, }
}

///|
pub fn normalize_semantic_cache_query(query : String) -> String {
  let parts : Array[String] = []
  for token in query.trim().to_lower().split(" ") {
    let t = token.trim().to_owned()
    if t != "" {
      parts.push(t)
    }
  }
  parts.join(" ")
}

///|
fn semantic_cache_slot_key(model : String, normalized_query : String) -> String {
  model.trim().to_owned().to_lower() + "::" + normalized_query
}

///|
pub fn SemanticResponseCache::put(
  self : SemanticResponseCache,
  model : String,
  query : String,
  cache_policy : String,
  data_version : String,
  response_body : String,
  now_ms~ : Int64,
  ttl_ms~ : Int64 = 300_000L,
) -> Bool {
  if cache_policy != "stable" || data_version.trim() == "" || ttl_ms <= 0L {
    return false
  }
  let normalized = normalize_semantic_cache_query(query)
  if normalized == "" {
    return false
  }
  let key = semantic_cache_slot_key(model, normalized)
  self.entries[key] = {
    normalized_key: key,
    model,
    data_version,
    response_body,
    created_at_ms: now_ms,
    ttl_ms,
  }
  true
}

///|
pub fn SemanticResponseCache::get(
  self : SemanticResponseCache,
  model : String,
  query : String,
  cache_policy : String,
  data_version : String,
  now_ms~ : Int64,
) -> String? {
  if cache_policy != "stable" || data_version.trim() == "" {
    self.misses += 1
    return None
  }
  let normalized = normalize_semantic_cache_query(query)
  let key = semantic_cache_slot_key(model, normalized)
  match self.entries.get(key) {
    Some(entry) =>
      if entry.data_version != data_version ||
        now_ms - entry.created_at_ms >= entry.ttl_ms {
        self.entries.remove(key)
        self.invalidations += 1
        self.misses += 1
        None
      } else {
        self.hits += 1
        Some(entry.response_body)
      }
    None => {
      self.misses += 1
      None
    }
  }
}
