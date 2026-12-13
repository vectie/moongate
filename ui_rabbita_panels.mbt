///|
fn moongate_rabbita_provider_editor_panel() -> @html.Html {
  @html.article(id="provider-editor", hidden=true, class="panel wide", [
    moongate_rabbita_panel_head("", "Provider", [
      @html.button(
        id="provider-close",
        class="button-secondary",
        type_="button",
        "Close",
      ),
    ]),
    @html.form(id="provider-form", class="form-grid", [
      @html.input(input_type=Hidden, id="provider-original-id"),
      @html.input(input_type=Hidden, id="provider-original-app"),
      @html.div(class="provider-template-picker span-2", [
        moongate_rabbita_select_label("Request type", "provider-app", []),
        @html.label([
          @html.span("Provider preset"),
          @html.select(id="provider-template", [
            @html.option(value="", "Choose a template"),
          ]),
        ]),
        @html.div(class="inline-actions", [
          @html.details(class="local-menu", [
            @html.summary("Templates"),
            @html.button(
              id="provider-template-load",
              class="button-secondary",
              type_="button",
              "Load JSON",
            ),
            @html.button(
              id="provider-template-reload",
              class="button-secondary",
              type_="button",
              "Refresh Built-ins",
            ),
          ]),
        ]),
        @html.input(
          input_type=File,
          id="provider-template-file",
          accept="application/json,.json",
          hidden=true,
        ),
        @html.small(
          id="provider-template-status",
          "Templates fill the form; API keys are always entered separately.",
        ),
      ]),
      moongate_rabbita_input_label("Name", "provider-name", "", true),
      moongate_rabbita_password_label("API Key", "provider-api-key"),
      @html.small(
        id="provider-credential-status",
        class="field-hint",
        "Enter the API key required by this provider.",
      ),
      @html.label(class="span-2", [
        @html.span("Model"),
        @html.input(
          id="provider-default-model",
          list="provider-models-select",
          placeholder="Choose or enter a model ID",
        ),
        @html.datalist(id="provider-models-select", moongate_rabbita_empty()),
      ]),
      @html.div(class="span-2", [
        @html.div(class="inline-actions", [
          @html.button(
            id="provider-models-refresh",
            class="button-secondary",
            type_="button",
            "Refresh models",
          ),
        ]),
        @html.small(
          id="provider-models-status",
          "Save to discover more models.",
        ),
      ]),
      moongate_rabbita_select_label("Billing source", "provider-billing", [
        ("unknown", "Unknown"),
        ("plan", "Subscription or plan"),
        ("metered", "Pay per use"),
      ]),
      @html.details(class="advanced-disclosure provider-advanced span-2", [
        @html.summary("Advanced provider options"),
        @html.div(class="provider-advanced-fields", [
          moongate_rabbita_input_label(
            "Provider ID (internal name)", "provider-id", "Generated automatically",
            false,
          ),
          moongate_rabbita_input_label(
            "Base URL",
            "provider-base-url",
            "https://api.example.com",
            false,
            class="span-2",
          ),
          moongate_rabbita_select_label("API protocol", "provider-api-format", [
            ("", "Default"),
            ("openai", "OpenAI Responses"),
            ("openai_chat", "OpenAI Chat Completions"),
            ("anthropic", "Anthropic"),
            ("gemini_native", "Gemini Native"),
          ]),
          moongate_rabbita_input_label(
            "Provider type", "provider-type", "openrouter, codex_oauth, gemini",
            false,
          ),
          moongate_rabbita_input_label(
            "Sonnet model override", "provider-sonnet-model", "", false,
          ),
          moongate_rabbita_input_label(
            "Haiku model override", "provider-haiku-model", "", false,
          ),
          moongate_rabbita_input_label(
            "Opus model override", "provider-opus-model", "", false,
          ),
          moongate_rabbita_select_label(
            "At estimated limit",
            "provider-limit-mode",
            [
              ("warn", "Warn only"),
              ("stop", "Stop new requests"),
              ("policy", "Policy routes only"),
            ],
          ),
          moongate_rabbita_input_label(
            "Daily estimate (USD)", "provider-limit-day", "No limit", false,
          ),
          moongate_rabbita_input_label(
            "Monthly estimate (USD)", "provider-limit-month", "No limit", false,
          ),
          @html.div(class="check-row span-2", [
            moongate_rabbita_check_label(
              "provider-clear-api-key", "Remove stored API key", false,
            ),
            moongate_rabbita_check_label(
              "provider-full-url", "Base URL is the complete request URL", false,
            ),
            moongate_rabbita_check_label(
              "provider-fast-mode", "Faster Codex requests", false,
            ),
            moongate_rabbita_check_label(
              "provider-clear-models", "Clear all model mappings", false,
            ),
          ]),
          @html.label(class="span-2", [
            @html.span("Notes"),
            @html.textarea(
              id="provider-notes",
              rows=3,
              moongate_rabbita_empty(),
            ),
          ]),
        ]),
      ]),
      @html.div(class="check-row span-2", [
        moongate_rabbita_check_label(
          "provider-enabled", "Available to MoonGate routing", true,
        ),
      ]),
      @html.div(class="form-actions span-2", [
        @html.button(id="provider-save", type_="submit", "Save Provider"),
        @html.button(
          id="provider-delete",
          class="danger",
          type_="button",
          "Delete Provider",
        ),
        @html.button(
          id="provider-test",
          class="button-secondary",
          type_="button",
          "Test Provider",
        ),
        @html.button(
          id="provider-connect-app",
          class="button-secondary",
          type_="button",
          disabled=true,
          "Connect app",
        ),
        @html.span(id="provider-test-result", class="state", "Not tested"),
        @html.span(id="provider-form-status", ""),
      ]),
    ]),
  ])
}

///|
fn moongate_rabbita_bindings_panel() -> @html.Html {
  @html.article(id="bindings", class="panel wide", [
    @html.div(id="binding-rows", class="dispatch-workspace", [
      @html.div(id="binding-index", moongate_rabbita_empty()),
      moongate_rabbita_divider("apps"),
      @html.div(id="binding-editor", moongate_rabbita_empty()),
    ]),
    @html.div(id="dispatch-tools", hidden=true, moongate_rabbita_empty()),
    @html.section(
      id="binding-change-plan",
      hidden=true,
      moongate_rabbita_empty(),
    ),
    @html.p(id="binding-status", class="panel-description", "Detecting apps…"),
    @html.details(class="advanced-disclosure setup-advanced", [
      @html.summary("App diagnostics and extensions"),
      @html.p(
        "Diagnostics report sign-in and local extension files. Extensions let an AI app call capabilities such as files or services; they are separate from provider connections.",
      ),
      @html.div(class="setup-grid", [
        moongate_rabbita_setup_card(
          "Signed-in accounts", "setup-auth-state", "setup-auth-rows",
        ),
        moongate_rabbita_setup_card(
          "MoonGate service", "setup-runtime-state", "setup-runtime-rows",
        ),
        moongate_rabbita_setup_card(
          "AI app extensions", "setup-mcp-state", "setup-mcp-rows",
        ),
      ]),
      @html.button(
        id="setup-import-mcp",
        class="button-secondary",
        type_="button",
        "Detect App Extensions",
      ),
    ]),
  ])
}

///|
fn moongate_rabbita_connection_graph_panel() -> @html.Html {
  @html.article(
    id="connection-graph",
    class="panel wide connection-graph-panel",
    [
      @html.div(
        id="connection-graph-routes",
        class="connection-graph-routes",
        attrs=@html.Attrs::build().aria_live("polite"),
        [@html.p(class="panel-description", "Loading saved routes…")],
      ),
    ],
  )
}

///|
fn moongate_rabbita_setup_card(
  title : String,
  state_id : String,
  rows_id : String,
) -> @html.Html {
  @html.div(class="setup-card", [
    @html.div(class="setup-card-head", [
      @html.strong(title),
      @html.span(id=state_id, class="state warn", "Loading"),
    ]),
    @html.div(id=rows_id, class="setup-list", moongate_rabbita_empty()),
  ])
}

///|
fn moongate_rabbita_suite_panel() -> @html.Html {
  @html.article(id="suite", class="panel wide", [
    moongate_rabbita_panel_head("", "Supported Moon apps", []),
    moongate_rabbita_table(["App", "Integration", "Action"], "suite-app-rows"),
    @html.details(class="advanced-disclosure suite-advanced", [
      @html.summary("Advanced suite files"),
      @html.p(
        "These actions refresh machine-readable files used by other Moon apps. Most users do not need them.",
      ),
      @html.div(class="advanced-actions", [
        @html.button(
          id="suite-write-status",
          type_="button",
          "Rewrite Status File",
        ),
        @html.button(
          id="suite-write-moonclaw",
          class="button-secondary",
          type_="button",
          "Rewrite MoonClaw Providers",
        ),
        @html.code(id="suite-status-path", "Loading status file…"),
      ]),
    ]),
  ])
}

///|
fn moongate_rabbita_resilience_panel() -> @html.Html {
  @html.article(id="resilience", class="panel wide", [
    moongate_rabbita_panel_head("Advanced", "Backup & failure handling", [
      @html.div(class="filter-row", [
        @html.select(
          id="resilience-app",
          attrs=@html.Attrs::build().aria_label("Resilience framework"),
          moongate_rabbita_empty(),
        ),
        @html.select(
          id="resilience-provider",
          attrs=@html.Attrs::build().aria_label("Resilience provider"),
          moongate_rabbita_empty(),
        ),
        @html.button(
          id="resilience-refresh",
          class="button-secondary",
          type_="button",
          "Refresh",
        ),
      ]),
    ]),
    @html.div(class="resilience-grid", [
      @html.div(class="setup-card", [
        @html.div(class="setup-card-head", [
          @html.strong("Queue order"),
          @html.button(
            id="resilience-toggle-auto",
            class="button-secondary",
            type_="button",
            "Turn Automatic Backup On",
          ),
        ]),
        @html.p(id="backup-preview", class="card-help", ""),
        @html.div(id="failover-queue", class="stack", moongate_rabbita_empty()),
      ]),
      @html.div(class="setup-card", [
        @html.div(class="setup-card-head", [
          @html.strong("Available backups"),
          @html.button(
            id="resilience-add-selected",
            class="button-secondary",
            type_="button",
            "Add Selected",
          ),
        ]),
        @html.div(
          id="available-failover",
          class="stack",
          moongate_rabbita_empty(),
        ),
      ]),
    ]),
    @html.details(class="advanced-disclosure", [
      @html.summary("Show advanced failure controls"),
      @html.div(class="usage-metrics", [
        moongate_rabbita_status_value(
          "Automatic backup", "resilience-auto-state",
        ),
        moongate_rabbita_status_value(
          "Selected provider", "resilience-circuit-state",
        ),
        moongate_rabbita_status_value("Backup count", "resilience-queue-count"),
        moongate_rabbita_status_value(
          "Provider limits", "resilience-limit-state",
        ),
      ]),
      @html.div(class="resilience-grid", [
        moongate_rabbita_circuit_card(),
        moongate_rabbita_stream_card(),
      ]),
      @html.div(
        id="stream-check-results",
        class="log-list",
        moongate_rabbita_empty(),
      ),
    ]),
  ])
}

///|
fn moongate_rabbita_circuit_card() -> @html.Html {
  @html.div(class="setup-card", [
    @html.div(class="setup-card-head", [
      @html.strong("Pause a failing provider"),
      @html.span(id="resilience-circuit-status", class="state warn", "Loading"),
    ]),
    @html.p(
      class="card-help",
      "Pause after repeated failures, then resume after enough successful checks. Failure rate uses a value from 0 to 1.",
    ),
    @html.form(id="circuit-form", class="compact-form", [
      moongate_rabbita_input_label(
        "Failures before pause",
        "circuit-failure-threshold",
        "",
        false,
        inputmode="numeric",
      ),
      moongate_rabbita_input_label(
        "Successes before recovery",
        "circuit-success-threshold",
        "",
        false,
        inputmode="numeric",
      ),
      moongate_rabbita_input_label(
        "Pause duration (seconds)",
        "circuit-timeout-seconds",
        "",
        false,
        inputmode="numeric",
      ),
      moongate_rabbita_input_label(
        "Failure rate (0 to 1)",
        "circuit-error-rate-threshold",
        "",
        false,
        inputmode="decimal",
      ),
      moongate_rabbita_input_label(
        "Minimum requests",
        "circuit-min-requests",
        "",
        false,
        inputmode="numeric",
      ),
      @html.div(class="inline-actions", [
        @html.button(type_="submit", "Save Failure Rules"),
        @html.button(
          id="resilience-reset-circuit",
          class="button-secondary",
          type_="button",
          "Reset Selected",
        ),
      ]),
    ]),
  ])
}

///|
fn moongate_rabbita_stream_card() -> @html.Html {
  @html.div(class="setup-card", [
    @html.div(class="setup-card-head", [
      @html.strong("Streaming connection test"),
      @html.span(id="resilience-stream-status", class="state warn", "Loading"),
    ]),
    @html.p(
      class="card-help",
      "Checks that a provider can return an answer piece by piece. These settings affect only the test.",
    ),
    @html.form(id="stream-form", class="compact-form", [
      moongate_rabbita_input_label(
        "Test timeout (seconds)",
        "stream-timeout-secs",
        "",
        false,
        inputmode="numeric",
      ),
      moongate_rabbita_input_label(
        "Max Retries",
        "stream-max-retries",
        "",
        false,
        inputmode="numeric",
      ),
      moongate_rabbita_input_label(
        "Slow after (milliseconds)",
        "stream-degraded-threshold-ms",
        "",
        false,
        inputmode="numeric",
      ),
      moongate_rabbita_input_label(
        "Codex Model", "stream-codex-model", "", false,
      ),
      moongate_rabbita_input_label(
        "Claude Model", "stream-claude-model", "", false,
      ),
      moongate_rabbita_input_label(
        "Gemini Model", "stream-gemini-model", "", false,
      ),
      moongate_rabbita_input_label(
        "Test prompt",
        "stream-test-prompt",
        "",
        false,
        class="span-2",
      ),
      @html.div(class="inline-actions span-2", [
        @html.button(type_="submit", "Save Test Settings"),
        @html.button(
          id="resilience-stream-check",
          class="button-secondary",
          type_="button",
          "Run Connection Test",
        ),
      ]),
    ]),
  ])
}

///|
fn moongate_rabbita_provider_health_panel() -> @html.Html {
  @html.article(id="provider-health", class="panel wide", [
    moongate_rabbita_panel_head("Upstream services", "Saved Providers", [
      @html.button(id="provider-clear", type_="button", "New Provider"),
    ]),
    @html.label(id="provider-search", hidden=true, [
      @html.span("Filter accounts"),
      @html.input(
        id="provider-query",
        input_type=Search,
        placeholder="Account, model or app",
      ),
    ]),
    @html.p(
      id="provider-no-match",
      hidden=true,
      class="panel-description",
      "No matching accounts",
    ),
    moongate_rabbita_table(
      ["Provider", "Billing source", "Connections", "Action"],
      "provider-rows",
    ),
  ])
}

///|
fn moongate_rabbita_usage_panel() -> @html.Html {
  @html.article(id="usage", class="panel", [
    moongate_rabbita_panel_head("All-time totals, all apps", "By App", []),
    @html.div(id="app-usage", class="stack", moongate_rabbita_empty()),
  ])
}

///|
fn moongate_rabbita_stack_panel(
  eyebrow : String,
  title : String,
  id : String,
) -> @html.Html {
  @html.article(class="panel", [
    moongate_rabbita_panel_head(eyebrow, title, []),
    @html.div(id~, class="stack", moongate_rabbita_empty()),
  ])
}

///|
fn moongate_rabbita_usage_explorer_panel() -> @html.Html {
  @html.article(id="usage-explorer", class="panel wide", [
    moongate_rabbita_panel_head("Statistics", "Usage Explorer", [
      @html.div(class="filter-row", [
        @html.select(
          id="usage-app",
          attrs=@html.Attrs::build().aria_label("Usage framework"),
          moongate_rabbita_empty(),
        ),
        @html.select(
          id="usage-range",
          attrs=@html.Attrs::build().aria_label("Usage range"),
          [
            @html.option(value="86400", "24 hours"),
            @html.option(value="604800", selected=true, "7 days"),
            @html.option(value="2592000", "30 days"),
            @html.option(value="all", "All time"),
          ],
        ),
        @html.button(
          id="usage-apply",
          class="button-secondary",
          type_="button",
          "Apply",
        ),
      ]),
    ]),
    @html.div(class="usage-metrics", [
      moongate_rabbita_status_value("Requests", "usage-filter-requests"),
      moongate_rabbita_status_value("Estimated cost", "usage-filter-cost"),
      moongate_rabbita_status_value("Tokens", "usage-filter-tokens"),
      moongate_rabbita_status_value("Reused input", "usage-filter-cache"),
    ]),
    @html.p(
      id="usage-empty",
      hidden=true,
      class="panel-description",
      "No requests for this app and period.",
    ),
    @html.p(class="chart-unit", "Tokens by period"),
    @html.div(id="usage-trends", class="trend-bars", moongate_rabbita_empty()),
  ])
}

///|
fn moongate_rabbita_request_log_panel() -> @html.Html {
  @html.article(id="requests", class="panel wide", [
    @html.div(class="activity-tools", [
      @html.button(
        id="request-more",
        type_="button",
        class="button-secondary",
        "Filters",
      ),
      @html.a(
        href="#transcripts",
        attrs=@html.Attrs::build().data_set("goto", "transcripts"),
        "Open transcript",
      ),
      @html.button(id="request-latest", type_="button", "Show latest"),
    ]),
    @html.div(id="request-extra", hidden=true, [
      @html.form(id="request-filters", class="request-filters", [
        @html.label([
          @html.span("App"),
          @html.select(id="request-app", moongate_rabbita_empty()),
        ]),
        @html.label([
          @html.span("Time range"),
          @html.select(id="request-range", [
            @html.option(value="86400", "24 hours"),
            @html.option(value="604800", selected=true, "7 days"),
            @html.option(value="2592000", "30 days"),
            @html.option(value="all", "All retained history"),
          ]),
        ]),
        @html.label([
          @html.span("Provider"),
          @html.input(id="request-provider", placeholder="Any provider"),
        ]),
        @html.div(class="request-extra", [
          @html.label([
            @html.span("Match provider"),
            @html.select(id="request-match", [
              @html.option(value="related", "Related requests"),
              @html.option(value="id", "Exact provider ID"),
              @html.option(value="actual", "Sent to"),
            ]),
          ]),
          @html.label([
            @html.span("Model contains"),
            @html.input(id="request-model", placeholder="Any model"),
          ]),
          @html.label([
            @html.span("HTTP status"),
            @html.input(id="request-status", placeholder="Any status, e.g. 200"),
          ]),
        ]),
        @html.div(class="filter-row", [
          @html.button(id="request-apply", type_="submit", "Apply filters"),
          @html.button(
            id="request-reset",
            class="button-secondary",
            type_="button",
            "Reset filters",
          ),
        ]),
      ]),
      @html.button(
        id="request-export-page",
        class="button-secondary",
        type_="button",
        disabled=true,
        "Export displayed page CSV",
      ),
    ]),
    @html.p(id="request-query-summary", hidden=true, ""),
    @html.p(
      id="request-feedback",
      attrs=@html.Attrs::build().aria_live("polite"),
      "",
    ),
    @html.div(class="request-pagination", [
      @html.button(
        id="request-prev",
        class="button-secondary",
        type_="button",
        disabled=true,
        "Previous",
      ),
      @html.span(
        id="request-page-summary",
        attrs=@html.Attrs::build().aria_live("polite"),
        "Loading retained requests…",
      ),
      @html.button(
        id="request-next",
        class="button-secondary",
        type_="button",
        disabled=true,
        "Next",
      ),
      @html.button(
        id="request-retry",
        class="button-secondary",
        type_="button",
        "Reread this page",
      ),
    ]),
    @html.div(
      id="request-log",
      class="log-list",
      attrs=@html.Attrs::build().data_set("i18n-scope", "technical"),
      moongate_rabbita_empty(),
    ),
    @html.details(id="request-investigation", class="advanced-disclosure", [
      @html.summary("Investigation"),
      @html.p(
        class="panel-description",
        "Pages use offsets and can shift as records expire. Usage shows aggregate totals. This is not a complete billing record; zero cost or latency can also mean unavailable.",
      ),
    ]),
  ])
}

///|
fn moongate_rabbita_request_detail_panel() -> @html.Html {
  @html.article(id="request-detail-panel", class="panel wide", [
    moongate_rabbita_panel_head("Request", "Request Detail", [
      @html.button(
        id="request-close",
        type_="button",
        class="button-secondary",
        "Close",
      ),
      @html.span(id="request-detail-id", class="pill", "No selection"),
      @html.button(
        id="request-detail-retry",
        class="button-secondary",
        type_="button",
        disabled=true,
        "Retry details",
      ),
      @html.button(
        id="request-export-detail",
        class="button-secondary",
        type_="button",
        disabled=true,
        "Export selected report",
      ),
    ]),
    @html.div(
      id="request-detail",
      class="detail-grid",
      attrs=@html.Attrs::build().data_set("i18n-scope", "technical"),
      moongate_rabbita_empty(),
    ),
  ])
}
