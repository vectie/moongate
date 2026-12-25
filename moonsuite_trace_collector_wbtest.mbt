///|
test "moongate trace redactor scrubs provider keys and bearer tokens" {
  let raw = "Authorization: Bearer sk-proj-1234567890abcdef and ghp_abcdefgh12345678"
  let clean = redact_trace_secrets(raw)
  assert_false(clean.contains("1234567890abcdef"))
  assert_false(clean.contains("abcdefgh12345678"))
  assert_true(clean.contains("[REDACTED]"))
}

///|
test "moongate deterministic split keeps identical split_key isolated" {
  let s1 = deterministic_dataset_split("book-hotpotqa-wiki")
  let s2 = deterministic_dataset_split("book-hotpotqa-wiki")
  assert_eq(s1, s2)
  assert_true(s1 == "train" || s1 == "val" || s1 == "test")
}

///|
test "moongate SFT and DPO curation joins wire exchanges with verifier outcomes" {
  let ctx : MoonSuiteTraceContext = {
    trace_id: "trace-posttrain-1",
    span_id: "llm-1",
    parent_span_id: "town-root",
    product: "moonclaw",
    book_id: "book-flask-4992",
    consent_tag: "opt_in_default",
  }
  let llm_rejected = build_moongate_llm_exchange_span(
    ctx,
    "qwen3-coder",
    [
      {
        "role": "user",
        "content": "Fix Flask #4992 using key sk-secret1234567890",
      },
    ],
    "Bad patch attempt",
    200,
    1798170000000L,
    120,
    500,
    80,
  )
  let llm_rejected_marked : Json = match llm_rejected {
    Object(f) => {
      let m = f.copy()
      m["verifier_status"] = Json::string("rejected")
      Json::object(m)
    }
    other => other
  }
  let llm_good = build_moongate_llm_exchange_span(
    { ..ctx, span_id: "llm-2", },
    "qwen3-coder",
    [{ "role": "user", "content": "Fix Flask #4992" }],
    "Verified patch passing pytest",
    200,
    1798170005000L,
    140,
    520,
    95,
  )
  let llm_good_verified : Json = match llm_good {
    Object(f) => {
      let m = f.copy()
      m["verifier_status"] = Json::string("verified")
      Json::object(m)
    }
    other => other
  }
  let spans = [llm_rejected_marked, llm_good_verified]
  let sft = curate_post_training_records("trace-posttrain-1", spans, "sft")
  assert_eq(sft.length(), 2)
  assert_false(sft[0].stringify().contains("sk-secret1234567890"))
  let dpo = curate_post_training_records("trace-posttrain-1", spans, "dpo")
  assert_eq(dpo.length(), 1)
  assert_eq(trace_json_str(dpo[0], "chosen"), "Verified patch passing pytest")
  assert_eq(trace_json_str(dpo[0], "rejected"), "Bad patch attempt")
}
