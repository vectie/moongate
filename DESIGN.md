---
name: "MoonGate"
description: "A daylight workspace for frequent account and model switches."
colors:
  primary: "#176f5c"
  accent-strong: "#0d5546"
  accent-soft: "#dff1ea"
  sidebar: "#103d35"
  rail-selected: "#275e51"
  rail-label: "#c1dfd4"
  good: "#106651"
  warn: "#92540a"
  bad: "#af332b"
  bg: "#f6faf8"
  panel: "#fff"
  panel-3: "#e8f2ee"
  line: "#d9e5df"
  line-strong: "#b3c9bf"
  text: "#17352f"
  text-2: "#405e54"
  text-3: "#536d64"
typography:
  headline:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", \"PingFang SC\", \"Microsoft YaHei\", sans-serif"
    fontSize: "20px"
    fontWeight: 600
    lineHeight: 1.45
    letterSpacing: "-0.02em"
  title:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", \"PingFang SC\", \"Microsoft YaHei\", sans-serif"
    fontSize: "19px"
    fontWeight: 600
    lineHeight: 1.45
  body:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", \"PingFang SC\", \"Microsoft YaHei\", sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", \"PingFang SC\", \"Microsoft YaHei\", sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.15
  meta:
    fontFamily: "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", \"PingFang SC\", \"Microsoft YaHei\", sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.45
  metric:
    fontFamily: "\"JetBrains Mono\", \"SFMono-Regular\", Consolas, \"Liberation Mono\", monospace"
    fontSize: "18px"
    fontWeight: 700
    lineHeight: 1.45
rounded:
  control: "6px"
  navigation: "7px"
  card: "8px"
  panel: "10px"
  pill: "999px"
spacing:
  compact: "4px"
  small: "8px"
  row: "12px"
  panel: "16px"
  section: "24px"
  gutter: "28px"
components:
  button-primary:
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "7px 12px"
    backgroundColor: "{colors.primary}"
    textColor: "{colors.panel}"
  button-primary-hover:
    backgroundColor: "{colors.accent-strong}"
  button-secondary:
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "7px 12px"
    textColor: "{colors.text-2}"
  button-secondary-hover:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.text}"
  button-danger:
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "7px 12px"
    textColor: "{colors.bad}"
  button-text:
    textColor: "{colors.accent-strong}"
    padding: "4px 0"
    typography: "{typography.label}"
  field:
    textColor: "{colors.text}"
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.control}"
    padding: "7px 9px"
  nav-item:
    textColor: "{colors.rail-label}"
    rounded: "{rounded.navigation}"
    padding: "8px 10px"
  nav-item-active:
    textColor: "{colors.panel}"
    backgroundColor: "{colors.rail-selected}"
  state-warning:
    textColor: "{colors.warn}"
    rounded: "{rounded.pill}"
    padding: "4px 9px"
    typography: "{typography.meta}"
  panel:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.panel}"
  index-selected:
    textColor: "{colors.accent-strong}"
    backgroundColor: "{colors.accent-soft}"
    padding: "12px"
    rounded: "{rounded.control}"
  route-choice:
    textColor: "{colors.text-2}"
    padding: "14px 4px"
  route-choice-selected:
    textColor: "{colors.accent-strong}"
---

# Design System: MoonGate

## Overview

**Creative North Star: "Route Atlas"**

MoonGate sits beside a light editor. A deep pine rail holds the five destinations still while the mist-green index and white editing surface change with the selected app.

Frequent switching depends on being able to look back and compare. Keep saved values in the sticky strip, draft choices in the editor and actual delivery below a rule. The short green branch follows the user's choice.

**Key Characteristics:**

- System type with aligned labels and values.
- Flat surfaces separated by tone and fine lines.
- A labeled control for each consequential choice.

## Colors

- Primary: pine marks actions, focus and the chosen path. Deep pine adds emphasis on hover. Mint wash marks selection on light surfaces. The darker rail has its own lighter selection and lettering.
- Secondary: green confirms a named state. Amber flags a consequence or warning; red marks failure or a destructive action. Pair each with text.
- Neutral: green mist surrounds white panels. Use pine ink for values, secondary ink for labels and quiet ink for hints. Use the stronger stroke for controls and drag handles.

**The Branch Rule.** Highlight only the chosen path. Leave both neutral until the user chooses.

## Typography

Use the system sans stack for English and Simplified Chinese. Set page and editor titles a step apart, with semibold section labels (15px) and medium panel headings (14px). Keep captions above the values they describe. Use monospace for endpoints, code and usage totals, leaving app and model names in the surrounding type.

## Layout

- Wide: a sticky rail (184px) borders a fluid workspace capped at 1500px. The app index starts at 268px with a 12px resize track. Give the editor the remaining width.
- At 1100px and below, collapse the rail to icons (76px) and stack the index above the editor with a horizontal handle.
- At 760px and below, move the five links to a sticky top row with visible labels. Halve the side gutters to 14px. Wrap the saved values into two columns.
- Size fields to their pane. At an editor width of 550px or less, stack account and model, hide the drawn fork and keep both radio labels and forecasts.

## Elevation & Depth

Keep working surfaces flat. Use opaque sticky regions, white space and one-pixel rules. Reserve the shadow for the fixed error banner above the toast.

## Shapes

Use small corners for controls and rail links, slightly wider corners for bordered panels and square edges on the flush switch editor. Reserve full rounding for compact state and endpoint labels.

## Components

- **Navigation.** Pair Moon Suite line icons (20px) with Connections, Providers, Activity, Usage and Settings. Keep names accessible in the compact rail. Put local views below the saved-state strip.
- **Actions.** Fill the primary action, outline secondary and destructive actions, and underline inline actions on hover. Use a pine focus outline (2px with 2px offset). Standard buttons start at 32px on fine pointers and 44px on small or coarse-pointer screens.
- **Fields.** Align the account selector and editable model at a shared minimum height (38px). Wrap long values. Keep labels visible outside the fields.
- **Panels and states.** Group related rows under one header with a trailing action. Keep an app's status beside its name. A shared configuration gets one selectable row containing both names.
- **Route choice.** Show the queue beneath each radio label. Trace the selected branch once (240ms), skipping motion when requested. Keep Apply separate from selection and show the last request in its own section.

## Do's and Don'ts

- Do keep both queue outcomes and their billing sources visible before applying a change.
- Do localize labels and accessible names while preserving account names, model IDs and paths.
- Don't repeat status in a second set of cards.
- Don't use a selected branch or a provider test as evidence of delivery.
