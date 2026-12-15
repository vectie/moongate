///|
fn ascii_lex_compare(left : String, right : String) -> Int32 {
  let limit = if left.length() < right.length() {
    left.length()
  } else {
    right.length()
  }
  for i in 0..<limit {
    if left[i] < right[i] {
      return -1
    } else if left[i] > right[i] {
      return 1
    }
  }
  if left.length() < right.length() {
    -1
  } else if left.length() > right.length() {
    1
  } else {
    0
  }
}

///|
fn moon_models_endpoint_response_json(
  active_catalog : Json?,
  fallback_model~ : String = "",
) -> Json {
  match active_catalog {
    Some(catalog) if moon_model_catalog_has_models(catalog) => catalog
    _ =>
      if fallback_model.trim().is_empty() {
        Json({ "models": Json::array([]) })
      } else {
        @codex_config.model_catalog_json(fallback_model)
      }
  }
}

///|
fn moon_model_catalog_has_models(catalog : Json) -> Bool {
  match catalog {
    Object(fields) =>
      match fields.get("models") {
        Some(Array(models)) => !models.is_empty()
        _ => false
      }
    _ => false
  }
}

///|
/// Task roles are discovery hints. Callers send the selected concrete slug
/// on each request so concurrent jobs never mutate the provider default.
fn openclaw_task_catalog(fallback : String, config : String?) -> Json {
  let base = moon_models_endpoint_response_json(None, fallback_model=fallback)
  guard config is Some(raw) &&
    (@json.parse(raw) catch { _ => Json::null() }) is Object(bindings) &&
    base is { "models": Array(rows), .. } else {
    return base
  }
  let roles : Map[String, Json] = Map([])
  for role in ["thinking", "emergence", "coding"] {
    guard bindings.get(role) is Some(String(slug)) &&
      slug.has_prefix("gpt-") &&
      slug.length() > 4 &&
      slug.length() <= 100 &&
      slug
      .iter()
      .all(c => c is ('a'..<='z' | 'A'..<='Z' | '0'..<='9' | '.' | '-' | '_')) else {
      continue
    }
    roles[role] = Json::string(slug)
    if !rows.any(item => item is { "slug": String(id), .. } && id == slug) &&
      @codex_config.model_catalog_json(slug) is { "models": [item], .. } {
      rows.push(item)
    }
  }
  if roles.is_empty() {
    base
  } else {
    { "models": rows, "roles": roles }
  }
}
