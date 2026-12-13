///|
#export_name("resolve")
pub fn resolve(
  root : Value,
  input : Value,
  ancestors : Value,
  strict : Value,
) -> Value {
  let (value, refs) = resolve_local(
    root,
    input,
    strings(ancestors),
    truth(strict),
  ) catch {
    Invalid(s) => abort(s)
  }
  resolved(value, refs)
}

///|
#export_name("loadSpecification")
pub fn load_specification(raw : Value) -> Value {
  load(raw) catch {
    Invalid(s) => abort(s)
  }
}

///|
#export_name("responseChoices")
pub fn response_choices(model : Value, index : Int32) -> Value {
  let result = choices(model, index) catch { Invalid(s) => abort(s) }
  array(result)
}

///|
#export_name("responseDetail")
pub fn response_detail(
  model : Value,
  index : Int32,
  status : String,
  strict : Value,
) -> Value {
  detail(model, index, status, truth(strict)) catch {
    Invalid(s) => abort(s)
  }
}

///|
#export_name("inspectResponse")
pub fn inspect_response(
  model : Value,
  index : Int32,
  status : String,
  media : String,
  strict : Value,
) -> Value {
  inspect_response_data(model, index, status, media, truth(strict)) catch {
    Invalid(s) => abort(s)
  }
}

///|
#export_name("comparisonChoices")
pub fn comparison_choices(
  left : Value,
  right : Value,
  selection : Value,
) -> Value {
  comparison_options(left, right, selection)
}

///|
#export_name("compareResponses")
pub fn compare_responses(
  left : Value,
  right : Value,
  selection : Value,
) -> Value {
  comparison(left, right, selection)
}

///|
#export_name("installExplorer")
pub fn install_explorer(document : Value) -> Unit {
  install(document)
}

///|
fn init {
  let document = global("document")
  if !absent(document) &&
    !absent(call(document, "getElementById", [arg("response-load")])) {
    install(document)
  }
}
