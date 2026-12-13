///|
fn moongate_rabbita_transcript_page() -> @html.Html {
  moongate_rabbita_page("transcripts", "Transcript Reader", false, [
    @html.article(class="panel wide", [
      moongate_rabbita_panel_head("Local sources", "Open a transcript", []),
      @html.p(
        class="panel-description",
        "Open a local log without contacting a provider. MoonGate parses a copy and leaves the original unchanged.",
      ),
      @html.form(id="transcript-form", class="form-grid", [
        @html.label([
          @html.span("Exported log (up to 4 MiB)"),
          @html.input(
            input_type=File,
            id="transcript-file",
            accept=".json,.jsonl,.ndjson,application/json",
          ),
        ]),
        moongate_rabbita_select_label("Source format", "transcript-format", [
          ("auto", "Detect automatically"),
          ("codex", "Codex JSONL"),
          ("claude", "Claude Code JSONL"),
          ("json", "Role/content JSON or JSONL"),
        ]),
        @html.details(id="transcript-paste", class="span-2", [
          @html.summary("Or paste a transcript"),
          @html.textarea(
            id="transcript-content",
            rows=5,
            attrs=@html.Attrs::build().aria_label("Or paste a transcript"),
            placeholder="[{\"role\":\"user\",\"content\":\"Hello\"}]",
            "",
          ),
        ]),
        @html.div(class="inline-actions span-2", [
          @html.button(id="transcript-open", type_="submit", "Open transcript"),
          @html.button(
            id="transcript-sample",
            type_="button",
            class="button-secondary",
            "Try a sample",
          ),
          @html.button(
            id="transcript-clear",
            type_="button",
            class="button-secondary",
            "Clear",
          ),
        ]),
      ]),
      @html.p(
        id="transcript-status",
        attrs=@html.Attrs::build().aria_live("polite"),
        "",
      ),
      @html.section(id="transcript-reader-controls", hidden=true, [
        @html.div(class="form-grid", [
          moongate_rabbita_input_label(
            "Find text", "transcript-query", "Search messages", false,
          ),
          moongate_rabbita_select_label("Speaker", "transcript-role", [
            ("", "All speakers"),
          ]),
        ]),
        @html.div(class="inline-actions", [
          @html.button(
            id="transcript-json",
            type_="button",
            class="button-secondary",
            disabled=true,
            "Download visible JSON",
          ),
          @html.button(
            id="transcript-markdown",
            type_="button",
            class="button-secondary",
            disabled=true,
            "Download visible Markdown",
          ),
        ]),
        @html.p(id="transcript-count", ""),
      ]),
      @html.div(
        id="transcript-messages",
        class="transcript-messages",
        moongate_rabbita_empty(),
      ),
    ]),
  ])
}
