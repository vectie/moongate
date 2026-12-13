///|
using @js {type Value}

///|
pub fn[T] arg(x : T) -> Value {
  Value::cast_from(x)
}

///|
pub fn prop(obj : Value, name : String) -> Value {
  obj.get_with_string(name)
}

///|
pub fn call(obj : Value, name : String, args : FixedArray[Value]) -> Value {
  obj.apply_with_string(name, args)
}

///|
pub fn absent(value : Value) -> Bool {
  value.is_null() || value.is_undefined()
}

///|
pub fn text(value : Value) -> String {
  if value.is_string() {
    value.cast()
  } else {
    ""
  }
}

///|
pub fn each(list : Value, f : (Value) -> Unit) -> Unit {
  let n : Int32 = list.get_with_string("length")
  for i in 0..<n {
    f(list.get_with_index(i))
  }
}

///|
pub fn obj() -> Value {
  @js.Object::new().to_value()
}

///|
pub fn own(obj : Value, key : String) -> Bool {
  !absent(obj) &&
  call(prop(@js.globalThis, "Object"), "hasOwn", [obj, arg(key)]).cast()
}

///|
pub fn global(name : String) -> Value {
  prop(@js.globalThis, name)
}

///|
pub fn attr(element : Value, name : String) -> String {
  text(call(element, "getAttribute", [arg(name)]))
}

///|
pub fn set_attr(element : Value, name : String, value : String) -> Unit {
  if attr(element, name) != value {
    ignore(call(element, "setAttribute", [arg(name), arg(value)]))
  }
}

///|
pub fn listen(target : Value, event : String, f : () -> Unit) -> Unit {
  ignore(call(target, "addEventListener", [arg(event), arg(f)]))
}

///|
pub fn by_id(id : String) -> Value {
  call(global("document"), "getElementById", [arg(id)])
}

///|
pub fn query(root : Value, selector : String) -> Value {
  call(root, "querySelector", [arg(selector)])
}

///|
pub fn on(target : Value, event : String, f : (Value) -> Unit) -> Unit {
  ignore(call(target, "addEventListener", [arg(event), arg(f)]))
}

///|
pub fn toggle(node : Value, key : String, enabled : Bool) -> Unit {
  ignore(call(prop(node, "classList"), "toggle", [arg(key), arg(enabled)]))
}
