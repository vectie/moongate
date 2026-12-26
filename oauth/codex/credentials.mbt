///|
#derive(Debug, ToJson, FromJson)
pub(all) struct Credentials {
  idToken : String
  accessToken : String
  refreshToken : String
  accountId : String
}

///|
#derive(Debug)
pub struct IdTokenClaims {
  email : String
  chatgptAccountId : String
  chatgptPlanType : String
}

///|
fn add_base64_padding(s : String) -> String {
  let remainder = s.length() % 4
  if remainder == 0 {
    s
  } else {
    let padding = 4 - remainder
    let mut result = s
    for _ in 0..<padding {
      result = result + "="
    }
    result
  }
}

///|
fn parse_jwt(token : String) -> Json raise Error {
  let parts = token.split(".").to_array()
  if parts.length() != 3 {
    raise ParseError("Invalid JWT format")
  }
  let padded = add_base64_padding(parts[1].to_owned())
  let payload = @base64.decode(padded, url_safe=true) catch {
    _ => raise ParseError("Base64 decode failed")
  }
  let payload_str = @encoding/utf8.decode(payload)
  @json.parse(payload_str) catch {
    err => raise ParseError("JSON parse failed: \{err}")
  }
}

///|
pub fn extract_token_claims(token : String) -> IdTokenClaims raise Error {
  let payload = match parse_jwt(token) {
    Object(obj) => obj
    _ => raise ParseError("Invalid token payload")
  }
  let authClaims = match payload.get("https://api.openai.com/auth") {
    Some(Object(obj)) => obj
    _ => raise ParseError("Invalid auth claims")
  }
  {
    email: if payload.get("email") is Some(String(email)) {
      email
    } else {
      raise ParseError("No email found in token claims")
    },
    chatgptAccountId: if authClaims.get("chatgpt_account_id")
      is Some(String(chatgptAccountId)) {
      chatgptAccountId
    } else {
      raise ParseError("No chatgpt account id found in auth claims")
    },
    chatgptPlanType: if authClaims.get("chatgpt_plan_type")
      is Some(String(chatgptPlanType)) {
      chatgptPlanType
    } else {
      raise ParseError("No chatgpt plan type found in auth claims")
    },
  }
}

///|
fn get_home() -> String raise Error {
  @os.home() catch {
    err => raise ParseError("Failed to get home directory: \{err}")
  }
}

///|
fn codex_active_workspace_root() -> String {
  let configured = @os.getenv("MOONSUITE_WORKSPACE_ROOT") catch { _ => None }
  let app_data = @os.getenv("LEPUSA_APP_DATA_DIR") catch { _ => None }
  let fallback = @os.cwd() catch { _ => "." }
  codex_workspace_root_for(configured, app_data, fallback)
}

///|
fn codex_workspace_root_for(
  configured : String?,
  app_data : String?,
  fallback : String,
) -> String {
  match configured {
    Some(root) if !root.trim().is_empty() => root
    _ =>
      match app_data {
        Some(root) if !root.trim().is_empty() => root
        _ => fallback
      }
  }
}

///|
fn get_credentials_path() -> String {
  @moonsuite.product_artifact_for_workspace_root(
    codex_active_workspace_root(),
    "moongate",
    CREDENTIALS_ARTIFACT,
  )
}

///|
fn get_codex_auth_path() -> String raise Error {
  @pathx.join(get_home(), CODEX_AUTH_FILE)
}

///|
pub async fn save_credentials(credentials : Credentials) -> Unit raise Error {
  let path = get_credentials_path()
  let dir = @pathx.dirname(path)
  @fsx.make_directory(dir, recursive=true, exists_ok=true)
  @fsx.write_to_file(path, credentials.to_json().stringify(), create=0o600)
}

///|
async fn cli_snapshot() -> Credentials? {
  try {
    let codex_path = get_codex_auth_path()
    if !@fsx.exists_as_file(codex_path) {
      return None
    }
    let content = @fsx.read_file(codex_path)
    let json = @json.parse(content)
    guard json is Object(root) else { return None }
    guard root.get("tokens") is Some(Object(tokens)) else { return None }
    let id_token = match tokens.get("id_token") {
      Some(String(s)) => s
      _ => return None
    }
    let access_token = match tokens.get("access_token") {
      Some(String(s)) => s
      _ => return None
    }
    let refresh_token = match tokens.get("refresh_token") {
      Some(String(s)) => s
      _ => return None
    }
    let account_id = match tokens.get("account_id") {
      Some(String(s)) => s
      _ => return None
    }
    let credentials : Credentials = {
      idToken: id_token,
      accessToken: access_token,
      refreshToken: refresh_token,
      accountId: account_id,
    }
    Some(credentials)
  } catch {
    _ => None
  }
}

///|
fn expiry_hint(token : String) -> Double? {
  guard (parse_jwt(token) catch { _ => Json::null() })
    is { "exp": Number(exp, ..), .. } else {
    return None
  }
  Some(exp)
}

///|
fn same_principal(old : Credentials, fresh : Credentials) -> Bool {
  guard !old.accountId.is_empty() &&
    old.accountId == fresh.accountId &&
    (parse_jwt(old.idToken) catch { _ => Json::null() })
    is { "iss": String(issuer), "sub": String(subject), .. } &&
    (parse_jwt(fresh.idToken) catch { _ => Json::null() })
    is { "iss": String(next_issuer), "sub": String(next_subject), .. } else {
    return false
  }
  !issuer.is_empty() &&
  !subject.is_empty() &&
  issuer == next_issuer &&
  subject == next_subject
}

///|
/// Use the CLI's already renewed access token only for the same signed-in
/// identity. Expiration is a cache hint. The upstream still authenticates
/// the request. Never rotate the CLI refresh token or retry a streamed job.
///
/// ```mbt check
/// async test {
///   let c : @codex.Credentials = {
///     idToken: "",
///     accessToken: "opaque",
///     refreshToken: "",
///     accountId: "",
///   }
///   assert_eq(c.for_cli_request(0L).accessToken, "opaque")
/// }
/// ```
pub async fn Credentials::for_cli_request(
  self : Credentials,
  now_s : Int64,
) -> Credentials {
  let now = now_s.to_double()
  guard expiry_hint(self.accessToken) is Some(old) &&
    old <= now + 180 &&
    cli_snapshot() is Some(next) &&
    expiry_hint(next.accessToken) is Some(exp) &&
    exp > now &&
    exp > old &&
    same_principal(self, next) else {
    return self
  }
  next
}

///|
pub async fn load_credentials() -> Credentials raise Error {
  let path = get_credentials_path()
  if @fsx.exists_as_file(path) {
    let content = @fsx.read_file(path)
    return @json.from_json(@json.parse(content))
  }
  // Try to import from codex CLI
  if cli_snapshot() is Some(credentials) {
    save_credentials(credentials)
    logger.info("Imported credentials from codex CLI")
    return credentials
  }
  raise ParseError("Credentials file not found")
}

///|
/// Returns true if credentials file exists (either our own or from codex CLI)
pub async fn credentials_exist() -> Bool {
  try {
    let path = get_credentials_path()
    if @fsx.exists_as_file(path) {
      return true
    }
    let codex_path = get_codex_auth_path()
    @fsx.exists_as_file(codex_path)
  } catch {
    _ => false
  }
}

///|
/// Deletes the credentials file if it exists
pub async fn delete_credentials() -> Unit {
  try {
    let path = get_credentials_path()
    if @fsx.exists_as_file(path) {
      @fsx.remove(path)
    }
  } catch {
    _ => ()
  }
}

///|
pub extend Credentials with @moonbitlang/core/debug.Debug::{to_repr}

///|
pub extend Credentials with ToJson::{to_json}

///|
pub extend Credentials with @moonbitlang/core/json.FromJson::{from_json}

///|
pub extend IdTokenClaims with @moonbitlang/core/debug.Debug::{to_repr}
