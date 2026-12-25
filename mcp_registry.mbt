///|
/// Centralized private MCP Server Registry (`moongate.mcp-registry.v1`).
///
/// Tracks registered MCP servers across MoonSuite apps, enforces per-app
/// visibility and tool allowlists, and records server health without owning
/// agent execution state.

///|
#derive(Eq, Debug)
pub(all) struct McpServerEntry {
  id : String
  transport : String
  endpoint : String
  apps : Array[String]
  allowed_tools : Array[String]
  healthy : Bool
}

///|
pub struct McpServerRegistry {
  servers : Map[String, McpServerEntry]
}

///|
pub fn McpServerRegistry::new() -> McpServerRegistry {
  { servers: Map([]), }
}

///|
pub fn McpServerRegistry::register(
  self : McpServerRegistry,
  entry : McpServerEntry,
) -> Result[Unit, String] {
  if entry.id.trim() == "" || entry.endpoint.trim() == "" {
    return Err("MCP server id and endpoint are required")
  }
  self.servers[entry.id] = entry
  Ok(())
}

///|
pub fn McpServerRegistry::set_health(
  self : McpServerRegistry,
  id : String,
  healthy : Bool,
) -> Bool {
  match self.servers.get(id) {
    Some(entry) => {
      self.servers[id] = { ..entry, healthy, }
      true
    }
    None => false
  }
}

///|
pub fn McpServerRegistry::list_for_app(
  self : McpServerRegistry,
  app : String,
  healthy_only~ : Bool = true,
) -> Array[McpServerEntry] {
  let result : Array[McpServerEntry] = []
  for _, entry in self.servers {
    if healthy_only && !entry.healthy {
      continue
    }
    if entry.apps.is_empty() || entry.apps.contains(app) {
      result.push(entry)
    }
  }
  result.sort_by((a, b) => a.id.compare(b.id))
  result
}

///|
pub fn McpServerRegistry::tool_allowed(
  self : McpServerRegistry,
  server_id : String,
  app : String,
  tool_name : String,
) -> Bool {
  match self.servers.get(server_id) {
    Some(entry) =>
      entry.healthy &&
      (entry.apps.is_empty() || entry.apps.contains(app)) &&
      (
        entry.allowed_tools.is_empty() ||
        entry.allowed_tools.contains(tool_name)
      )
    None => false
  }
}
