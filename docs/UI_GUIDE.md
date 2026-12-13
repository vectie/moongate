# MoonGate UI guide

MoonGate sits between AI apps on your Mac and AI providers. An app sends its request to MoonGate's local address. MoonGate then sends it to the eligible provider chosen by your routing rules. This gives several apps one place for provider setup, routing, request history, and usage.

If you are new to MoonGate, use this order:

1. Open **Providers → New Provider**, choose a preset, enter the provider's API key or use OAuth, choose a model, and **Save Provider**.
2. Choose **Connect app** or open **Connections → List**. **Test Provider** is optional. It runs an inference and may use quota.
3. Choose the provider, read the first choice or queue order below it, then **Connect App**. When the queue disagrees, choose whether to keep it or move this provider first. MoonDesk and MoonClaw in one workspace share a choice. Expand the impact note to check service and workspace configuration. Disconnecting the workspace does not edit Codex.
4. Check **Connections → Graph** for configuration and the separate manual-test result. For manual clients, copy the address from **Connections → Manual setup** into the client.
5. Send a message from your app. **Connections → Details** shows the relevant model round. **Activity** retains individual records and **Usage** shows totals.

## What each page is for

The sidebar has five destinations: **Connections**, **Providers**, **Activity**,
**Usage** and **Settings**. Old links such as `#bindings` still open the list.
**Settings** holds local gateway controls, recovery rules, diagnostics and help.
Open transcripts from Activity. **Try a sample** opens three example messages
without calling an AI model.

### Switch without leaving the current page

**Current scope** chooses the app or shared workspace you are looking at. It
does not change routing. The strip shows the saved default account and model,
then the **First choice** for the next request. A policy can defer that choice.
For an app that is not connected, look for **Set up** instead.

1. Click **Switch**, or select a row in **Connections → List**.
2. Choose a **New default account**. Click the model to edit that account's
   model, or **Manage queue** to inspect priority. **Back to switch** brings
   you back. Saving an account or editing a queue is separate from applying
   the app's default.
3. Compare the preview with the saved values above it. If the first choice
   would differ, deliberately choose one of the two paths below. **Close**
   returns to your previous view without applying the switch. **Cancel**
   discards the pending choice.
4. Check **Last request** after a real message. In **Activity**, use **Show
   latest** to advance the time window without losing your filters.

Provider search matches account names, models and apps. The search and
pending account choice survive navigation in this tab. A changed queue
requires you to confirm the intended priority again.

Provider and Activity details open beside the list on a wide window, below it
in a medium window, or in its place on a phone. Drag the divider or focus it
and use arrow keys. Double-click or press Home to reset. Close returns to the list.

### Connections

The list separates the current connection and default model from recent work.
**Shared activity** is not proof that a particular app sent a request.
**Latest request** is a retained proxy round, even if a different model was
requested or the window was reopened. An arrow shows a difference between the
requested model and the logged model. Open **Details** to distinguish
the forwarded model from the upstream-reported one. Missing evidence does not
mean the app is idle or an account has quota.

Repeated failures show a count and a next step. A later success in a different
model, streaming mode or tool scenario does not clear them. Expand **Observed
scenarios** to compare the most recent results. Nothing on this page calls a model.

Use **Settings** to start or stop local routing without closing the window.
The connection list also offers **Start routing** when stopped.

### Budgets and waiting

Choose the **Billing source** in the provider editor if known. It is your classification, not evidence of a subscription debit. Limits are under **Advanced provider options**.
Daily and monthly limits use local calendar time and known USD estimates.
Leave a field blank to clear it. **Warn only** keeps the route eligible.
**Stop new requests** excludes it once recorded spend reaches the threshold.
Existing limits without a mode keep their policy-only behavior until changed.
Concurrent requests can finish after the threshold. Missing prices, incomplete
usage and plans cannot be enforced as if MoonGate were your billing service.
Usage fractions such as (2/5) mean that two of five requests could be estimated.

Check the billing source before adding a backup. **Connections** distinguishes
the configured route from the provider that actually answered. A switch can
leave an unresolved warning for the first provider. Changing its account,
endpoint or model mapping makes older results history, not proof of recovery.

With updated MoonClaw and MoonDesk, a slow local call shows progress next to
Stop. **View in MoonGate** opens that call, even if another one finished more
recently. Forwarding means the gateway started sending output. It does not
measure when the screen painted. No matching request is not proof of queuing.
After the retained detail expires, the link cannot reconstruct it.

### Connections → Manual setup

Use Manual Connect only when App Bindings says **Manual setup**, or when another AI app asks for a **Base URL**, **API address**, or **environment variables**. Pick the API format named by the app and copy its value.

The **Monitoring data (advanced)** address is for Prometheus or another external monitoring dashboard. It is machine-readable text, not a MoonGate screen, so the UI only copies its URL.

### Connections → List

Start here to see which apps need attention. Problems come first; within a group MoonDesk comes first. One switch controls the shared workspace, but each app has its own configuration check. **Other supported apps** are not detected. Manual clients may have no installation probe.

- **Installed** means MoonGate found the app on this Mac.
- **Not connected** means MoonGate has not verified that the app points to it.
- **Setup verified** means MoonGate read back the application's configuration. Check the single service alert if routing is stopped.
- **Working** additionally requires a successful proxy result in the last 24 hours for this specific route, current account and revision. Tests and shared traffic cannot supply this evidence.
- **Default paused; backup active** means another eligible account may receive the next request, possibly on a different billing source. Pausing an account is not disconnecting the app.
- **Cannot verify** means a configuration or activity check failed. Refresh before making a change.
- **Manual setup** means MoonGate does not yet have a safe automatic configuration writer for that app.

MoonDesk, MoonClaw, Codex, and Claude Desktop support automatic binding. MoonDesk appears first and consumes providers from the shared OpenClaw scope through its initialized MoonClaw runtime. MoonBook and MoonTown have explicit manual setup entries. Their template availability does not claim automatic installation detection or binding.

“Detected command-line apps” means programs such as Codex, Claude, Gemini, and OpenCode installed on the Mac. MoonGate checks them so it knows which configurations it can support. They are not extra MoonGate features and you do not need to install every one.

The collapsed diagnostics area covers sign-ins, MCP connections, and app plugins. Ignore it unless an app or plugin specifically asks for MCP or an extension.

With automatic backup off and no policy, the selected provider gets the request.
When the preview shows **Queue order**, the first eligible queue entry gets it, even if
you just selected a different provider. This can use a pay-per-use account
before a subscription. In **Switch**, compare both previews:
**Change default only** leaves the queue intact. **Change default and use first**
also moves the account to the head of the shared queue (adding it if needed).
Confirm with **Use first**. When the default already matches, this only changes
priority. **Manage queue** opens the full queue. Sorting the provider library
never changes routing. A routing policy can instead choose by session or
load. The preview lists possible sources, not a promise of the next result.

**Backup and failure handling → Show advanced failure controls** shows which
provider and billing source would be used with backup on and off. Turning
backup on, off, or resetting a circuit keeps the selected provider. If you
change only the default while backup is on, the queue can still take precedence. A routing policy can still override the baseline.

If **Needs repair** shows different app and gateway models after an older
configuration change, choose the intended provider in **Connections → List** and
select **Repair Connection**. MoonDesk and MoonClaw share this change.

### Connections → Graph

Read left to right: **app → MoonGate → provider**. Select an app to review its
connection or a provider to edit the saved account. Dashed lines are unverified
or possible paths; a solid default path is configured, not proof of delivery.
**First choice** is an estimate. **Last sent to** identifies the latest recorded
destination, even on a failed upstream call. Expand **Connection details** for
other saved accounts and the endpoint. A manual provider test is separate.

### Providers

Open **New Provider** or select a saved row to add, edit, test, delete, or pause an upstream provider account. It never claims to connect an app.

**Pause**: open Edit, turn off **Available to MoonGate routing** and save. The app keeps its selected provider. An already allowed backup can still handle new requests. If none qualifies, the request stops locally. Pausing never authorizes a different billing source.

**Resume provider** in Connections restores availability for the selected account. It does not rewrite app files or resend a failed message. Send a new message to verify delivery. If you switched accounts in the meantime, making the old one available again does not switch you back. **Choose a default provider** means the managed connection has no saved choice; select one in Connections. Use **Repair Connection** for a configuration mismatch.

**Delete Provider**: if this is a connected app's default, open **Review app connections**. Switch to another provider and apply it, or disconnect the app first. MoonDesk and MoonClaw share this decision. Return to Providers and delete again. For a queued account, review the remaining order, paused entries and billing types before confirming. This is the saved order, not a guarantee that every backup is eligible. Deletion never picks a replacement.

Change **Name** to rename an account. Its internal ID is the link to app selections, queues and request history. Keep it unchanged while selected or queued.

**Request type** filters the preset list. It describes which client family can use this account; it does not configure the client. Choose **Custom provider** to enter an address and protocol. **Templates** offers JSON import and built-in refresh.

The table shows verified defaults, availability, and the saved configuration's last test. **Test Provider** requires completed model output, beyond an HTTP 200. It reports HTTP status, model, latency and time. Changing the endpoint, protocol, model or credentials invalidates that test. Renaming, notes, and pausing do not. Results stay in this window until reload, without a forced expiry or background paid retest. After external credential changes, test again. An empty test state never means the app is disconnected.

After saving an OpenAI-compatible or Anthropic API-key provider, use **Refresh models** to fetch its model IDs with the key already held by MoonGate. Choose an ID to fill **Default Model**, then use **Save Provider** to retain it. Save changed connection settings before discovery. OAuth-managed and Gemini Native providers retain manual model entry. Empty, unsupported, and unavailable catalogs leave the model unchanged and can be retried. Catalog discovery does not test inference, certify availability, change the active provider, or bind an app. **Test Provider** and **App Bindings** remain separate actions.

The preset picker includes DeepSeek, OpenRouter, Fireworks AI, SiliconFlow, Qwen Token Plan, Qwen Pay-As-You-Go, Google Gemini, Anthropic, OpenAI, Z.AI/GLM, and Moonshot/Kimi. Choose a preset to fill the endpoint and protocol automatically. Internal ID, request scope, protocol overrides and JSON template loading are secondary options. OpenRouter has one preset. Its Model field suggests `openrouter/free` and named free variants, and also accepts manual IDs. Save before discovering more upstream model IDs.

For **Google Gemini**, create a key at [Google AI Studio](https://aistudio.google.com/apikey), choose the Google Gemini preset, paste the key and save. The default model is `gemini-4-hydrogen`. Suggestions also include `gemini-4-neon`, `gemini-4-carbon`, and `gemini-4-argon`. Moon apps and other OpenAI-style clients use Google's `/v1beta/openai` Chat endpoint. The Gemini client uses the native endpoint. Saved providers are not silently migrated: select the updated preset when creating a new setup, or review the protocol and model explicitly when editing. **Refresh models** on the Chat provider discovers account-visible model IDs. Suggestions alone do not prove access. Connection tests for Gemini 3/4 allow up to 2,048 output/thinking tokens with low thinking effort so reasoning does not exhaust the old eight-token budget before returning text. A test is an explicit inference request and may consume quota.

Connect that one Google provider to MoonDesk. All four Gemini 4 models then
appear together in MoonDesk's model picker. Choose a model per conversation.
You do not need to replace the provider default or create four providers.
Concurrent chats keep their explicit model IDs. The picker advertises routing
support, not account quota: HTTP 429 requires checking Google's quota/billing,
and HTTP 503/high demand requires trying again when Google has capacity.

MoonDesk also has a **Connect a model** import dialog, currently opened by
**Scan connection QR** in Code assistance/Book tools. It accepts pasted
connection settings as well as QR input. Imported connections pass through
MoonClaw to MoonGate for storage and routing. This is not a full provider
management page. Use MoonGate's Providers page for its full editing controls.

OpenRouter still requires an OpenRouter API key for free models. “Free” means the selected model reports zero token prices. It does not mean anonymous requests are accepted. Free model availability can change, so use **Refresh Built-ins** after upgrading MoonGate, save the provider, and run **Test Provider**.

MoonDesk, MoonClaw, MoonBook and MoonTown share the OpenClaw provider scope. Codex remains a separate app scope. The upstream protocol is independent: a Moon app can use a Codex OAuth or Ark provider through MoonGate's conversion layer. Templates never contain API keys.

Templates fill non-secret configuration fields. API keys stay separate and are stored locally. When editing a provider, MoonGate shows that a credential is stored but never returns the secret value to the UI.

### Activity

Open **Filters** for app, time range, provider, matching mode, model, HTTP status and page export. Use **Apply filters** to run the new query. **Review connection** opens the affected app; **Back to Activity** keeps the request list. Select **Details** to inspect a request without repeating it.

The **Related requests** icon beside a provider's Edit button opens this page with its app scope and **Exact provider ID** selected, across all retained dates. This includes requests from before a rename; each keeps the name it had at the time. A reused ID in the same scope also matches its older records.

Search by provider with **Related requests** to include the selected provider,
previous attempts and the final destination, once per request. **Sent to**
filters by the final recorded provider name only. **Show latest** advances the last applied interval to now without applying a draft. **Reread this page** keeps the original interval.

**Model contains** matches requested, forwarded and reported model names once
per request. When the matching name differs from the displayed one, it appears
under the title. **As of** is the cutoff for this view, not the last dashboard
refresh. Activity and Connections times are local. Exact UTC times remain in request
metadata and exports.

**Not sent** means MoonGate stopped the request locally. It isn't an upstream
failure. For an estimated spending limit, **Connections → View limits** opens the
saved provider. Check the limit before making another request. **Read again**
only fetches the original record. It never retries inference.

**Billing or access change not allowed** means the available alternatives
would cross a billing or sign-in boundary without permission. Check **Edit
order**. When the selected provider can be used directly, **Turn off backup
and use …** appears on Connections. It changes the route for future
requests, without retrying the blocked message or adding a paid provider.

One request is a model round, not a completed user task. **HTTP status** and
**Model outcome** can disagree: a stream can fail after HTTP 200. **Tool call
returned** means the model proposed a call. **Tool result sent** means a request
contained a result, not that the task succeeded. **First event** can be a role
frame. **First output** is meaningful text or tool data. **Duration** ends at
MoonGate, not when the client finishes rendering.

Details show API, OAuth or ACP access, routing changes, earlier attempts and
available usage. Open **Request metadata** for IDs and token counts. Unknown
cost is not zero, and an API price estimate is not a bill or subscription
balance. Historical rows without protocol evidence do not prove completion.

Open **Investigation** to keep selected details and notes, save/reopen an
investigation, or choose another review and **Merge saved review into collection**.
Inspect the merge preview and confirm a common request-ID namespace first.
Conflicts block replacement. See the [request investigation guide](RETAINED_REQUEST_EXPLORER.md#combine-saved-investigations-without-replacing-current-work).

For a focused handoff, search kept metadata or notes, check **Include in subset**
on the relevant requests, and use **Save subset review JSON**. Hidden checked
requests remain included and are listed in the preview. Your full investigation
stays intact. The global summary is excluded unless you opt in. See
[focused subsets](RETAINED_REQUEST_EXPLORER.md#find-observations-and-save-a-focused-subset).

**Copy Developer JSON URL** copies a machine-readable data address for debugging. It does not navigate away from MoonGate.

### Usage

Use Usage to review totals for a time range or AI app. It shows request count, estimated cost, tokens, reused input, daily activity, and breakdowns by app, provider, and pricing model. Pricing uses the recorded pricing model or the logged model when absent. Provider counts use the recorded destination’s billing source. An unclassified or rolled-up request remains unknown; a missing estimate is not a zero charge.

### Operations

Use Operations to answer “can MoonGate route this provider request safely?”

1. Review p50/p95/p99 latency, first-token time, in-flight requests, quota state, circuit state, failovers, storage health and evidence freshness. `Not implemented` means the gateway has no real queue. It is not a zero-depth guarantee.
2. Select an app and save a routing policy. This creates only a shadow revision.
3. Click **Observe Shadow Decision**. Review the selected provider and every eligibility reason. Live routing is unchanged.
4. Paste the host-issued `moonsuite.principal-ref.v1` and fresh `moonsuite.authority-decision-ref.v1` JSON references, then activate only after the shadow choice is eligible. MoonGate does not create authority from a typed name. Keep the returned digest-bound receipt.
5. Use **Roll Back** to restore the previous policy. Rollback also creates a receipt.
6. **Run Deterministic Fixture** checks fixed local arithmetic. Its results are always labeled fixture-only and do not measure a provider.

The live benchmark API is intentionally absent from the normal UI until a real
adapter and authority verifier exist. Its typed request includes provider,
model, workload, request/token/cost ceilings, deadline and cancellation ID, and
currently returns a fail-closed denied/unavailable result without network I/O.

### Suite

Use **Settings → Moon Suite** to see published integration support, with MoonDesk first. **Supported** does not mean installed, connected, or recently used. Actual configuration is shown in **Connections**. Connections's observed traffic belongs to the shared Moon apps route, not necessarily MoonDesk alone.

The collapsed advanced section rewrites machine-readable suite files. Most users do not need those actions.

### Guide

The in-app Guide is available from **Settings → Help**.

**Interface language** is in Settings instead of floating over the work area.

Legacy gateway calls for directory picking, opening external URLs, clipboard,
update checking, tray updates and app restart now return HTTP 501. They never
performed those desktop effects. Use the desktop app or system controls. Active
AI framework routes are unchanged.

## Phrase guide

| Phrase | Meaning |
| --- | --- |
| AI routing | MoonGate receiving a request from an AI app and sending it to the selected provider. |
| Provider | An AI service or account that answers requests, such as Codex OAuth or Volcengine Ark. |
| App binding | A verified app-configuration change that points an installed app at MoonGate. |
| Verified route | A complete provider → MoonGate → app path with a saved, enabled, tested provider and a verified app binding. |
| Available to MoonGate routing | The provider may receive matching requests after an app is connected. It does not connect an app. |
| Request type | The request format a provider accepts. It does not prove the named app is installed or connected. |
| Model | The specific AI model a provider should run, such as `gpt-5.6-sol` or `kimi-k3`. |
| API key | A secret issued by a provider. MoonGate stores it locally and does not display the saved value again. |
| OAuth | Signing in through an account instead of pasting an API key. |
| Base URL / API address | The network address where an AI app sends requests. MoonGate's local address normally begins with `http://127.0.0.1`. |
| API protocol | The provider's request format: OpenAI Responses, OpenAI Chat, Anthropic Messages, or Gemini Native. |
| Template | A reusable provider setup that fills non-secret fields. The API key is still entered separately. |
| Command-line apps | Installed programs such as Codex, Claude, Gemini, and OpenCode. Older UI text called these “tools.” |
| AI tools | Actions an AI model can call, such as reading a file or using a service. This is different from installed command-line apps. |
| MCP | Model Context Protocol, a way for an AI app to connect to external capabilities such as files or services. It is optional unless an app asks for it. |
| Backup provider | Another provider MoonGate may try when the active provider fails. |
| Automatic backup / failover | The queue sets first priority and eligible retries. A prior failed attempt is shown separately from starting directly on a queue entry. |
| Pause a failing provider / circuit breaker | An advanced rule that temporarily stops sending requests to a repeatedly failing provider. |
| Streaming | Receiving an AI answer piece by piece instead of waiting for the complete response. |
| Tokens | Small pieces of text counted by AI providers for limits and billing. |
| Reused input / cache hit | Input the provider could reuse instead of processing again, which may reduce time or cost. |
| Monitoring data / Prometheus metrics | Machine-readable numbers for an external monitoring dashboard, not a MoonGate page. |
| Portable storage | An advanced mode that stores MoonGate data beside the app instead of in the normal user-data folder. |
| Suite connection / adapter | Code that lets another Moon app read MoonGate health, provider, or usage information. The UI calls these connections. |

## Provider setup examples

### Codex OAuth

1. Open **Providers → New Provider**. Set **Request type** to **Moon apps**.
2. Choose the **Codex OAuth** template.
3. Use the OAuth sign-in already available to Codex.
4. Save the provider.
5. Run **Test Provider** and confirm completed model output, beyond an HTTP status.
6. Open **Connections → List**, choose Codex OAuth for MoonDesk, and click **Connect App**.
7. Confirm **Connected**. To check configuration again, choose **Change provider → More → Verify**. Then send a message from MoonDesk and check **Latest request**.

### Volcengine Ark Agent Plan with Kimi K3

1. Open **Providers → New Provider**. Set **Request type** to **Moon apps**.
2. Choose the Ark Agent Plan preset for Moon apps.
3. Keep the default Moon apps scope. The preset fills the upstream protocol.
4. Enter the Ark API key. Do not put it in a template JSON file.
5. Confirm the default model is `kimi-k3`.
6. Save the provider, then run **Test Provider** and review completed output, model, and latency.
7. Open **Connections → List**, choose the Ark provider for MoonDesk, and connect it. Use **Connections → Manual setup** for MoonBook, MoonTown, or another app without automatic configuration support.

MoonGate supports both the OpenAI-style and Anthropic-style Ark Agent Plan addresses. Choose the template whose API protocol matches the AI app. Do not force an Anthropic template through a Codex/OpenAI form or the reverse.
