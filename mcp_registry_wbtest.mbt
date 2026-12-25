///|
test "mcp server registry enforces app scoping, tool allowlists, and health filtering" {
  let reg = McpServerRegistry::new()
  assert_true(
    reg.register({
      id: "moonfish-research",
      transport: "stdio",
      endpoint: "/usr/local/bin/moonfish-experiment mcp",
      apps: ["moonclaw", "moontown"],
      allowed_tools: ["research_search", "research_source", "research_verify"],
      healthy: true,
    })
    is Ok(_),
  )
  assert_true(
    reg.tool_allowed("moonfish-research", "moonclaw", "research_search"),
  )
  assert_false(
    reg.tool_allowed("moonfish-research", "moonclaw", "drop_database"),
  )
  assert_false(
    reg.tool_allowed("moonfish-research", "external-app", "research_search"),
  )
  assert_eq(reg.list_for_app("moonclaw").length(), 1)
  assert_true(reg.set_health("moonfish-research", false))
  assert_eq(reg.list_for_app("moonclaw").length(), 0)
  assert_false(
    reg.tool_allowed("moonfish-research", "moonclaw", "research_search"),
  )
}
