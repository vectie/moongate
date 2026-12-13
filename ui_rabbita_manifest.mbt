///|
#warnings("-alert_unstable")
pub fn moongate_rabbita_document_html(
  api_base~ : String = "http://127.0.0.1:15721",
) -> String {
  "<!DOCTYPE html>" +
  @html.html(lang="en", [
    @html.head([
      @html.meta(charset="utf-8"),
      @html.meta(name="viewport", content="width=device-width, initial-scale=1"),
      @html.title("MoonGate"),
    ]),
    @html.body([moongate_rabbita_shell_view(api_base~)]),
  ]).render_to_string()
}

///|
pub fn moongate_rabbita_shell_dom_ids() -> Array[String] {
  [
    "nav", "sidebar-gateway-dot", "sidebar-gateway-state", "ui-updated", "page-title",
    "topbar-updated", "overview", "page-overview", "page-connect", "page-connections",
    "page-providers", "page-requests", "page-usage", "page-operations", "page-suite",
    "refresh", "proxy-start", "proxy-stop", "gateway-dot", "gateway-endpoint", "gateway-state",
    "gateway-detail", "proxy-state", "request-total", "request-total-detail", "cost-total",
    "cost-detail", "readiness", "readiness-cards", "framework-total", "framework-detail",
    "gateway-port", "gateway-port-detail", "connection-board", "connection-copy-status",
    "provider-editor", "provider-form", "provider-original-id", "provider-original-app",
    "provider-app", "provider-template", "provider-template-load", "provider-template-reload",
    "provider-template-file", "provider-billing", "provider-limit-mode", "provider-limit-day",
    "provider-limit-month", "provider-template-status", "provider-id", "provider-name",
    "provider-type", "provider-base-url", "provider-api-format", "provider-api-key",
    "provider-default-model", "provider-sonnet-model", "provider-haiku-model", "provider-opus-model",
    "provider-notes", "provider-enabled", "provider-full-url", "provider-fast-mode",
    "provider-clear-api-key", "provider-clear-models", "provider-credential-status",
    "provider-save", "provider-delete", "provider-test", "provider-test-result",
    "provider-models-refresh", "provider-models-select", "provider-models-status",
    "dispatch-bar", "dispatch-panel", "dispatch-home", "dispatch-tools", "binding-index",
    "binding-editor", "routing-settings", "provider-query", "provider-search", "provider-no-match",
    "usage-empty", "transcript-paste", "provider-form-status", "bindings", "route-inspection",
    "binding-rows", "binding-status", "connection-graph", "connection-graph-routes",
    "service-alert", "setup-import-mcp", "setup-auth-state", "setup-auth-rows", "setup-runtime-state",
    "setup-runtime-rows", "setup-mcp-state", "setup-mcp-rows", "suite", "suite-write-status",
    "suite-write-moonclaw", "suite-status-path", "suite-app-rows", "request-investigation",
    "interface-settings", "resilience", "resilience-app", "resilience-provider",
    "resilience-refresh", "resilience-auto-state", "resilience-circuit-state", "resilience-queue-count",
    "resilience-limit-state", "resilience-circuit-status", "circuit-form", "circuit-failure-threshold",
    "circuit-success-threshold", "circuit-timeout-seconds", "circuit-error-rate-threshold",
    "circuit-min-requests", "resilience-reset-circuit", "resilience-stream-status",
    "stream-form", "stream-timeout-secs", "stream-max-retries", "stream-degraded-threshold-ms",
    "stream-codex-model", "stream-claude-model", "stream-gemini-model", "stream-test-prompt",
    "resilience-stream-check", "resilience-toggle-auto", "backup-preview", "failover-queue",
    "resilience-add-selected", "available-failover", "stream-check-results", "provider-health",
    "provider-clear", "provider-close", "request-close", "request-more", "request-latest",
    "request-extra", "provider-rows", "usage", "app-usage", "model-usage", "usage-explorer",
    "usage-app", "usage-range", "usage-apply", "usage-filter-requests", "usage-filter-cost",
    "usage-filter-tokens", "usage-filter-cache", "usage-trends", "provider-usage",
    "filtered-model-usage", "operations-latency-p50", "operations-latency-p95", "operations-latency-p99",
    "operations-ttft-p95", "operations-inflight", "operations-circuits", "operations-failovers",
    "operations-app", "routing-policy-form", "routing-policy-mode", "routing-policy-id",
    "routing-policy-weights", "routing-policy-limits", "routing-policy-save", "routing-policy-observe",
    "routing-policy-status", "routing-draft-revision", "routing-shadow-count", "routing-shadow-choice",
    "routing-active-policy", "routing-actor-principal", "routing-authority-decision",
    "routing-policy-activate", "routing-policy-rollback", "routing-receipt", "benchmark-run",
    "benchmark-mode", "benchmark-claim", "benchmark-p95", "benchmark-throughput",
    "benchmark-status", "operations-monitor-status", "requests", "cohort-query",
    "cohort-app", "cohort-streaming", "cohort-period", "cohort-capture", "cohort-summary",
    "cohort-retry", "cohort-status", "cohort-a-provider", "cohort-a-model", "cohort-b-provider",
    "cohort-b-model", "cohort-report", "cohort-export", "request-log", "request-detail-panel",
    "request-detail-id", "request-detail", "request-filters", "request-app", "request-range",
    "request-provider", "request-match", "request-model", "request-status", "request-apply",
    "request-reset", "request-query-summary", "request-feedback", "request-page-summary",
    "request-prev", "request-next", "request-retry", "request-detail-retry", "request-export-page",
    "request-export-detail", "error-box", "error-message", "toast", "toast-text",
    "page-transcripts", "transcript-form", "transcript-file", "transcript-format",
    "transcript-content", "transcript-open", "transcript-sample", "transcript-clear",
    "transcript-status", "transcript-query", "transcript-role", "transcript-json",
    "transcript-markdown", "transcript-count", "transcript-messages", "usage-file-form",
    "usage-file-picker", "usage-file-content", "usage-file-app", "usage-file-provider",
    "usage-file-model", "usage-file-start", "usage-file-end", "usage-file-open",
    "usage-file-sample", "usage-file-reset", "usage-file-clear", "usage-file-status",
    "usage-file-json", "usage-file-report", "usage-file-summary", "usage-file-rows",
  ]
}

///|
#warnings("-alert_unstable")
pub fn moongate_rabbita_shell_html(
  api_base~ : String = "http://127.0.0.1:15721",
) -> String {
  moongate_rabbita_shell_view(api_base~).render_to_string()
}

///|
pub fn moongate_rabbita_lepusa_manifest_json(
  api_base~ : String = "http://127.0.0.1:15721",
) -> Json {
  Json::object({
    "identifier": Json::string("dev.vectie.moongate.rabbita"),
    "productName": Json::string("MoonGate Rabbita Preview"),
    "version": Json::string(@suite.version()),
    "rootHtml": Json::string(moongate_rabbita_shell_html(api_base~)),
    "runtime": Json::object({
      "backend": Json::string("system-webview"),
      "assetProtocol": Json::string("lepusa"),
      "devtools": Json::boolean(false),
    }),
    "window": Json::object({
      "label": Json::string("main"),
      "title": Json::string("MoonGate"),
      "width": Json::number(1180.0),
      "height": Json::number(780.0),
      "resizable": Json::boolean(true),
    }),
    "plugins": Json::array([
      Json::object({ "name": Json::string("localhost") }),
      Json::object({ "name": Json::string("serviceDiscovery") }),
      Json::object({ "name": Json::string("opener") }),
    ]),
    "capabilities": Json::array([
      Json::object({
        "name": Json::string("main"),
        "windows": Json::array([Json::string("main")]),
        "permissions": Json::array([
          Json::string("localhost"),
          Json::string("service-discovery"),
          Json::string("opener"),
        ]),
      }),
    ]),
    "startup": Json::object({
      "effect": Json::string("connect-moongate-rabbita-preview"),
    }),
  })
}

///|
pub fn moongate_rabbita_lepusa_manifest(
  api_base~ : String = "http://127.0.0.1:15721",
) -> String {
  moongate_rabbita_lepusa_manifest_json(api_base~).stringify(indent=2)
}

///|
pub fn moongate_lepusa_manifest_json(port~ : Int32 = 15721) -> Json {
  Json::object({
    "identifier": Json::string("dev.vectie.moongate"),
    "productName": Json::string("MoonGate"),
    "version": Json::string(@suite.version()),
    "icon": Json::string("assets/moongate.icns"),
    "signing": Json::object({ "identity": Json::string("-") }),
    "runtime": Json::object({
      "backend": Json::string("system-webview"),
      "assetProtocol": Json::string("lepusa"),
      "devtools": Json::boolean(false),
    }),
    "bundleResources": Json::array([
      Json::object({
        "source": Json::string("public"),
        "path": Json::string("public"),
      }),
      Json::object({
        "source": Json::string("_build/native/release/build/cmd/main/main.exe"),
        "path": Json::string("moongate-server"),
        "executable": Json::boolean(true),
      }),
    ]),
    "window": Json::object({
      "label": Json::string("main"),
      "title": Json::string("MoonGate"),
      "width": Json::number(1180.0),
      "height": Json::number(780.0),
      "resizable": Json::boolean(true),
      "source": Json::object({
        "localhost": Json::object({
          "port": Json::number(port.to_double()),
          "path": Json::string("/ui/rabbita"),
          "readinessPath": Json::string("/health"),
          "command": Json::array([
            Json::string("moongate-server"),
            Json::string("start"),
          ]),
        }),
      }),
    }),
    "plugins": Json::array([
      Json::object({ "name": Json::string("localhost") }),
      Json::object({ "name": Json::string("serviceDiscovery") }),
      Json::object({ "name": Json::string("opener") }),
    ]),
    "capabilities": Json::array([
      Json::object({
        "name": Json::string("main"),
        "windows": Json::array([Json::string("main")]),
        "permissions": Json::array([
          Json::string("localhost"),
          Json::string("service-discovery"),
          Json::string("opener"),
        ]),
      }),
    ]),
    "startup": Json::object({ "effect": Json::string("connect-moongate") }),
  })
}

///|
pub fn moongate_lepusa_manifest(port~ : Int32 = 15721) -> String {
  moongate_lepusa_manifest_json(port~).stringify(indent=2)
}
