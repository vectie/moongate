///|
async test "request renewal uses only newer matching credentials near expiry" {
  @fsx.with_temporary_directory("moongate-cli-renewal-XXXXXX", async fn(home) {
    let previous = @os.getenv("HOME")
    @os.setenv("HOME", home)
    defer (match previous {
      Some(value) => @os.setenv("HOME", value)
      None => @os.unsetenv("HOME")
    })
    fn fixture(exp : Int32, subject : String) -> String {
      let body : Json = { "exp": exp, "iss": "test", "sub": subject }
      let payload = @base64.encode(
        @encoding/utf8.encode(body.stringify()),
        url_safe=true,
      )
      "test." + strip_padding(payload) + ".fixture"
    }
    let original : Credentials = {
      idToken: fixture(900, "first"),
      accessToken: fixture(1000, "first"),
      refreshToken: "fixture",
      accountId: "team",
    }
    let path = @pathx.join(home, ".codex/auth.json")
    @fsx.make_directory(@pathx.dirname(path))
    assert_eq(original.for_cli_request(1001L).accessToken, original.accessToken)
    for
      (now, exp, subject, use_new) in [
        (819L, 3000, "first", false),
        (820L, 3000, "first", true),
        (1001L, 3000, "first", true),
        (1001L, 3000, "second", false),
        (1001L, 1001, "first", false),
        (900L, 999, "first", false),
      ] {
      let candidate = fixture(exp, subject)
      let data : Json = {
        "tokens": {
          "id_token": fixture(exp, subject),
          "access_token": candidate,
          "refresh_token": "fixture",
          "account_id": "team",
        },
      }
      @fsx.write_to_file(path, data.stringify(), create=0o600)
      let selected = original.for_cli_request(now)
      assert_eq(
        selected.accessToken,
        if use_new {
          candidate
        } else {
          original.accessToken
        },
      )
      assert_eq(@fsx.read_file(path), data.stringify())
    }
  })
}
