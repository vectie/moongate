///|
test "export reader preserves quoted CRLF, commas, escaped quotes and empty columns" {
  let values = csv(
    "label,note,cost\r\n\"β,新\",\"one\r\n\"\"two\"\"\",\r\nx,,0",
  )
  assert_eq(values.length(), 2)
  assert_eq(values[0]["label"], "β,新")
  assert_eq(values[0]["note"], "one\r\n\"two\"")
  assert_eq(values[0]["cost"], "")
  assert_eq(values[1]["cost"], "0")
  assert_true(csv("id,cost\r\n").is_empty())
}

///|
test "export reader rejects malformed CSV instead of truncating columns" {
  for
    sample in [
      "a,b\n\"unclosed,b", "a,b\n\"x\"bad,b", "a,a\nx,y", "a,b\nx", "a,b\nx,y,z",
      "a,b\nx\"y,z",
    ] {
    guard (Some(csv(sample)) catch { _ => None }) is None else {
      fail("Unexpectedly accepted \{sample}")
    }
  }
}
