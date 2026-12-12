///|
fn moongate_rabbita_divider(pane : String) -> @html.Html {
  @html.button(
    type_="button",
    class="pane-divider",
    attrs=@html.Attrs::build()
      .data_set("resize", pane)
      .aria_label("Resize panes"),
    moongate_rabbita_empty(),
  )
}
