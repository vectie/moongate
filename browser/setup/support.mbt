///|
using @js {type Value}

///|
using @dom {arg, prop, call, absent, text, each, obj, global}

///|
using @dashboard {
  nil,
  get,
  same,
  truth,
  yes,
  no,
  fallback,
  invoke,
  field,
  has,
  array,
  size,
  at,
  find,
  some,
  filter,
  record,
  node,
  label,
  esc,
  html,
  content,
  attr,
  chain,
  resolve,
  reject,
  finally_do,
  watch,
  endpoint,
  url,
  set,
}

///|
fn scope_of(row : Value) -> Value {
  let app = prop(row, "app")
  fallback(prop(app, "providerAppType"), prop(app, "id"))
}

///|
fn provider_id(provider : Value) -> Value {
  fallback(get(provider, "id"), get(provider, "providerId"))
}
