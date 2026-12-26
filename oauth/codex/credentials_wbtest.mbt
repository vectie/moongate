///|
test "codex credentials path is moongate product-owned state" {
  let path = get_credentials_path()
  let expected = @moonsuite.product_artifact_for_workspace_root(
    codex_active_workspace_root(),
    "moongate",
    "auth/codex-credentials.json",
  )
  assert_eq(path, expected)
  assert_false(path.contains("/.moonsuite/codex-credentials.json"))
}

///|
test "codex desktop storage prefers workspace then Lepusa app data" {
  assert_eq(
    codex_workspace_root_for(Some("/workspace"), Some("/app-data"), "/cwd"),
    "/workspace",
  )
  assert_eq(
    codex_workspace_root_for(None, Some("/app-data"), "/cwd"),
    "/app-data",
  )
  assert_eq(codex_workspace_root_for(None, None, "/cwd"), "/cwd")
}

///|
test "codex cli auth remains external source of truth" {
  let path = get_codex_auth_path() catch { _ => "" }
  assert_true(path == "" || path.has_suffix("/.codex/auth.json"))
}

///|
test "CLI renewal stays within a single signed-in user and account" {
  fn fixture(
    subject : String,
    issuer : String,
    account : String,
  ) -> Credentials {
    let body : Json = { "sub": subject, "iss": issuer, "exp": 2000 }
    let data = @base64.encode(
      @encoding/utf8.encode(body.stringify()),
      url_safe=true,
    )
    {
      idToken: "test." + strip_padding(data) + ".fixture",
      accessToken: "",
      refreshToken: "",
      accountId: account,
    }
  }
  let owner = fixture("a", "test", "team")
  assert_true(same_principal(owner, fixture("a", "test", "team")))
  assert_false(same_principal(owner, fixture("b", "test", "team")))
  assert_false(same_principal(owner, fixture("a", "other", "team")))
  assert_false(same_principal(owner, fixture("a", "test", "other")))
  assert_false(same_principal(owner, { ..owner, idToken: "", }))
  assert_eq(expiry_hint(owner.idToken), Some(2000.0))
  assert_true(expiry_hint("opaque") is None)
}
