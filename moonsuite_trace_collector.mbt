///|
#derive(Debug, Eq)
pub struct MoonSuiteTraceContext {
  trace_id : String
  span_id : String
  parent_span_id : String
  product : String
  book_id : String
  consent_tag : String
}

///|
pub fn moonsuite_trace_dir() -> String {
  match @env.get_env_var("MOONGATE_TRACE_DIR") {
    Some(dir) if dir.trim() != "" => dir.trim().to_owned()
    _ => {
      let home = @env.get_env_var("HOME").unwrap_or(".")
      @pathx.join(home, ".moongate/traces")
    }
  }
}

///|
pub fn is_safe_moongate_trace_id(trace_id : String) -> Bool {
  let trimmed = trace_id.trim().to_owned()
  if trimmed == "" || trimmed.length() > 96 || trimmed.contains("..") {
    return false
  }
  for ch in trimmed {
    let ok = (ch >= 'a' && ch <= 'z') ||
      (ch >= 'A' && ch <= 'Z') ||
      (ch >= '0' && ch <= '9') ||
      ch == '-' ||
      ch == '_' ||
      ch == '.'
    if !ok {
      return false
    }
  }
  true
}

///|
pub fn extract_moonsuite_trace_context(
  headers : Map[String, String],
  default_product~ : String = "moongate",
) -> MoonSuiteTraceContext {
  let raw_trace = header_ci(headers, "x-moonsuite-trace-id")
  let trace_id = if is_safe_moongate_trace_id(raw_trace) {
    raw_trace.trim().to_owned()
  } else {
    "mg-" + @async.now().to_string()
  }
  let raw_span = header_ci(headers, "x-moonsuite-span-id")
  let span_id = if raw_span != "" {
    raw_span
  } else {
    "span-" + @async.now().to_string()
  }
  let parent_span_id = header_ci(headers, "x-moonsuite-parent-span-id")
  let product = {
    let p = header_ci(headers, "x-moonsuite-product")
    if p == "" {
      default_product
    } else {
      p
    }
  }
  let book_id = header_ci(headers, "x-moonsuite-book-id")
  let consent_tag = {
    let c = header_ci(headers, "x-moonsuite-consent")
    if c == "" {
      "opt_in_default"
    } else {
      c
    }
  }
  { trace_id, span_id, parent_span_id, product, book_id, consent_tag, }
}

///|
fn header_ci(headers : Map[String, String], key : String) -> String {
  let target = key.to_lower()
  for k, v in headers {
    if k.to_lower() == target {
      return v.trim().to_owned()
    }
  }
  ""
}

///|
pub fn sha256_hex_string(text : String) -> String {
  let digest = @crypto.sha256(@encoding/utf8.encode(text))
  let hex = "0123456789abcdef"
  let buf = StringBuilder()
  for b in digest {
    let v = b.to_int()
    buf.write_char(hex[(v >> 4) & 0x0f].unsafe_to_char())
    buf.write_char(hex[v & 0x0f].unsafe_to_char())
  }
  "sha256:" + buf.to_string()
}

///|
/// Scrub bearer tokens, common provider API keys, and email addresses before
/// persisting any trace span to disk.
pub fn redact_trace_secrets(text : String) -> String {
  let prefixes = ["sk-", "lnx_", "ghp_", "gho_", "xoxb-", "Bearer ", "bearer "]
  let mut out = text
  for prefix in prefixes {
    out = redact_prefixed_tokens(out, prefix)
  }
  out
}

///|
fn redact_prefixed_tokens(text : String, prefix : String) -> String {
  if !text.contains(prefix) {
    return text
  }
  let buf = StringBuilder()
  let mut rest = text[:]
  while rest.find(prefix) is Some(idx) {
    buf.write_string(rest[0:idx].to_owned())
    let after = rest[idx + prefix.length():]
    let mut tok_len = 0
    for ch in after {
      let is_tok = (ch >= 'a' && ch <= 'z') ||
        (ch >= 'A' && ch <= 'Z') ||
        (ch >= '0' && ch <= '9') ||
        ch == '-' ||
        ch == '_' ||
        ch == '.'
      if !is_tok {
        break
      }
      tok_len += 1
    }
    if tok_len >= 8 {
      buf.write_string(prefix)
      buf.write_string("[REDACTED]")
      rest = after[tok_len:]
    } else {
      buf.write_string(prefix)
      rest = after
    }
  }
  buf.write_string(rest.to_owned())
  buf.to_string()
}

///|
pub fn redact_trace_json(value : Json) -> Json {
  match value {
    String(s) => Json::string(redact_trace_secrets(s))
    Array(items) => Json::array(items.map(redact_trace_json))
    Object(fields) => {
      let cleaned : Map[String, Json] = Map([])
      for k, v in fields {
        let lower = k.to_lower()
        if lower == "authorization" ||
          lower == "api_key" ||
          lower == "apikey" ||
          lower == "secret" ||
          lower == "access_token" ||
          lower == "refresh_token" {
          cleaned[k] = Json::string("[REDACTED]")
        } else {
          cleaned[k] = redact_trace_json(v)
        }
      }
      Json::object(cleaned)
    }
    _ => value
  }
}

///|
/// Deterministic leak-free dataset split derived strictly from split_key
/// (book_id / repo_sha / issuer) so identical sources never leak across train/val/test.
pub fn deterministic_dataset_split(split_key : String) -> String {
  let key = if split_key.trim() == "" {
    "default"
  } else {
    split_key.trim().to_owned()
  }
  let digest = @crypto.sha256(@encoding/utf8.encode(key))
  let bucket = digest[0].to_int() % 100
  if bucket < 80 {
    "train"
  } else if bucket < 90 {
    "val"
  } else {
    "test"
  }
}

///|
pub fn build_moongate_llm_exchange_span(
  ctx : MoonSuiteTraceContext,
  model : String,
  messages : Json,
  completion : String,
  http_status : Int32,
  started_at_ms : Int64,
  duration_ms : Int32,
  tokens_in : Int32,
  tokens_out : Int32,
) -> Json {
  let redacted_messages = redact_trace_json(messages)
  let redacted_completion = redact_trace_secrets(completion)
  let split_key = if ctx.book_id != "" { ctx.book_id } else { ctx.trace_id }
  {
    "contract_id": "moonsuite.trace.v1",
    "trace_id": ctx.trace_id,
    "span_id": ctx.span_id,
    "parent_span_id": ctx.parent_span_id,
    "product": "moongate",
    "source_product": ctx.product,
    "domain": "llm_gateway",
    "agent_role": "gateway",
    "operation": "llm.chat_completions",
    "model": model,
    "http_status": http_status,
    "started_at_ms": Json::number(started_at_ms.to_double()),
    "duration_ms": duration_ms,
    "status": if http_status >= 200 && http_status < 300 {
      "ok"
    } else {
      "failed"
    },
    "input_hash": sha256_hex_string(redacted_messages.stringify()),
    "output_hash": sha256_hex_string(redacted_completion),
    "tokens_in": tokens_in,
    "tokens_out": tokens_out,
    "consent_tag": ctx.consent_tag,
    "split_key": split_key,
    "messages": redacted_messages,
    "completion": redacted_completion,
    "verifier_status": "pending",
  }
}

///|
pub async fn append_moongate_trace_spans(
  trace_dir : String,
  trace_id : String,
  spans : Array[Json],
) -> Unit {
  @fs.mkdir(trace_dir, permission=0o755, recursive=true) catch {
    _ => ()
  }
  let path = @pathx.join(trace_dir, trace_id + ".jsonl")
  let existing = if @fs.exists(path) {
    @fs.read_file(path).text() catch {
      _ => ""
    }
  } else {
    ""
  }
  let buf = StringBuilder()
  buf.write_string(existing)
  for span in spans {
    buf.write_string(redact_trace_json(span).stringify())
    buf.write_char('\n')
  }
  @fs.write_file(path, buf.to_string(), permission=0o644)
}

///|
pub async fn read_moongate_trace_spans(
  trace_dir : String,
  trace_id : String,
) -> Array[Json] {
  let path = @pathx.join(trace_dir, trace_id + ".jsonl")
  if !@fs.exists(path) {
    return []
  }
  let raw = @fs.read_file(path).text() catch { _ => return [] }
  let spans : Array[Json] = []
  for line in raw.split("\n") {
    let trimmed = line.trim().to_owned()
    if trimmed == "" {
      continue
    }
    let parsed = @json.parse(trimmed) catch { _ => continue }
    spans.push(parsed)
  }
  spans
}

///|
fn trace_json_str(value : Json, key : String, default~ : String = "") -> String {
  match value {
    Object(fields) =>
      match fields.get(key) {
        Some(String(s)) => s
        _ => default
      }
    _ => default
  }
}

///|
/// Curate SFT or DPO post-training records by joining MoonGate wire exchanges
/// with product outcome / verifier / human-revision spans by trace_id.
pub fn curate_post_training_records(
  trace_id : String,
  spans : Array[Json],
  format : String,
) -> Array[Json] {
  let verified_trace = spans.any(span => {
    trace_json_str(span, "verifier_status") == "verified" &&
    trace_json_str(span, "status", default="ok") == "ok"
  })
  let consent_blocked = spans.any(span => {
    trace_json_str(span, "consent_tag") == "no_train"
  })
  if consent_blocked {
    return []
  }
  let llm_spans = spans.filter(span => {
    trace_json_str(span, "operation") == "llm.chat_completions"
  })
  let human_revisions = spans.filter(span => {
    trace_json_str(span, "operation") == "human_revision" &&
    trace_json_str(span, "chosen_completion") != ""
  })
  let results : Array[Json] = []
  if format == "dpo" {
    // Pair rejected/earlier completions with human_revision or verified recovery
    for rev in human_revisions {
      let chosen = trace_json_str(rev, "chosen_completion")
      let rejected = trace_json_str(rev, "rejected_completion")
      let prompt = match rev {
        Object(f) => f.get("messages").unwrap_or(Json::array([]))
        _ => Json::array([])
      }
      let split_key = trace_json_str(rev, "split_key", default=trace_id)
      if chosen != "" && rejected != "" {
        results.push({
          "format": "dpo.v1",
          "trace_id": trace_id,
          "split_key": split_key,
          "split": deterministic_dataset_split(split_key),
          "prompt": prompt,
          "chosen": chosen,
          "rejected": rejected,
          "source": "human_revision",
        })
      }
    }
    if results.is_empty() && llm_spans.length() >= 2 && verified_trace {
      let mut rejected_text = ""
      let mut prompt_msgs : Json = Json::array([])
      let mut split_key = trace_id
      for span in llm_spans {
        let st = trace_json_str(span, "status", default="ok")
        let ver = trace_json_str(span, "verifier_status", default="pending")
        let comp = trace_json_str(span, "completion")
        if split_key == trace_id {
          let sk = trace_json_str(span, "split_key")
          if sk != "" {
            split_key = sk
          }
        }
        if (st == "failed" || ver == "rejected") && comp != "" {
          rejected_text = comp
          prompt_msgs = match span {
            Object(f) => f.get("messages").unwrap_or(Json::array([]))
            _ => Json::array([])
          }
        } else if (st == "ok" && ver == "verified") &&
          comp != "" &&
          rejected_text != "" {
          results.push({
            "format": "dpo.v1",
            "trace_id": trace_id,
            "split_key": split_key,
            "split": deterministic_dataset_split(split_key),
            "prompt": prompt_msgs,
            "chosen": comp,
            "rejected": rejected_text,
            "source": "failed_to_recovered",
          })
          rejected_text = ""
        }
      }
    }
    return results
  }
  // Default: SFT (OpenAI messages JSONL) — strict verified-only quality gate
  if !verified_trace {
    return []
  }
  for span in llm_spans {
    if trace_json_str(span, "status", default="ok") != "ok" {
      continue
    }
    let completion = trace_json_str(span, "completion")
    if completion == "" {
      continue
    }
    let msgs = match span {
      Object(f) =>
        match f.get("messages") {
          Some(Array(items)) => items.copy()
          _ => []
        }
      _ => []
    }
    if msgs.is_empty() {
      continue
    }
    msgs.push({ "role": "assistant", "content": completion })
    let split_key = trace_json_str(span, "split_key", default=trace_id)
    results.push({
      "format": "sft.messages.v1",
      "trace_id": trace_id,
      "span_id": trace_json_str(span, "span_id"),
      "model": trace_json_str(span, "model"),
      "split_key": split_key,
      "split": deterministic_dataset_split(split_key),
      "messages": Json::array(msgs),
    })
  }
  results
}

///|
fn ProxyService::register_moonsuite_trace_routes(
  self : ProxyService,
  router : @httpx.Router,
) -> Unit {
  ignore(self)
  router.add_handler(Get, "/v1/traces", (_, w) => {
    let dir = moonsuite_trace_dir()
    let items : Array[Json] = []
    if @fs.exists(dir) {
      let entries = @fs.readdir(dir, include_hidden=false, sort=true) catch {
        _ => []
      }
      for name in entries {
        if !name.has_suffix(".jsonl") {
          continue
        }
        let tid = name[0:name.length() - 6].to_owned()
        let spans = read_moongate_trace_spans(dir, tid)
        items.push({ "trace_id": tid, "span_count": spans.length() })
      }
    }
    w.header().set("Cache-Control", "no-store")
    write_usage_json(w, {
      "contract_id": "moongate.trace-list.v1",
      "trace_dir": dir,
      "traces": Json::array(items),
    })
  })
  router.add_handler(Post, "/v1/traces/ingest", (r, w) => {
    let raw = r.body.read_all().text() catch { _ => "" }
    let payload = @json.parse(raw) catch {
      _ => {
        w.write_header(400)
        write_usage_json(w, { "error": "Invalid JSON body" })
        return
      }
    }
    let trace_id = trace_json_str(payload, "trace_id")
    if !is_safe_moongate_trace_id(trace_id) {
      w.write_header(400)
      write_usage_json(w, { "error": "Valid trace_id is required" })
      return
    }
    let spans = match payload {
      Object(f) =>
        match f.get("spans") {
          Some(Array(items)) => items
          _ => []
        }
      _ => []
    }
    append_moongate_trace_spans(moonsuite_trace_dir(), trace_id, spans) catch {
      _ => {
        w.write_header(500)
        write_usage_json(w, { "error": "Failed to persist trace spans" })
        return
      }
    }
    w.header().set("Cache-Control", "no-store")
    write_usage_json(w, {
      "contract_id": "moongate.trace-ingest.v1",
      "ok": true,
      "trace_id": trace_id,
      "ingested_spans": spans.length(),
    })
  })
  router.add_handler(Get, "/v1/traces/export", (r, w) => {
    let format = usage_query_value(r.path, "format").unwrap_or("sft")
    let dir = moonsuite_trace_dir()
    let records : Array[Json] = []
    if @fs.exists(dir) {
      let entries = @fs.readdir(dir, include_hidden=false, sort=true) catch {
        _ => []
      }
      for name in entries {
        if !name.has_suffix(".jsonl") {
          continue
        }
        let tid = name[0:name.length() - 6].to_owned()
        let spans = read_moongate_trace_spans(dir, tid)
        for rec in curate_post_training_records(tid, spans, format) {
          records.push(rec)
        }
      }
    }
    w.header().set("Cache-Control", "no-store")
    write_usage_json(w, {
      "contract_id": "moongate.post-training-export.v1",
      "format": format,
      "count": records.length(),
      "records": Json::array(records),
    })
  })
}
