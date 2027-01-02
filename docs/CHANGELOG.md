# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/).

## Table of contents

- [[Unreleased]](#unreleased)
- [[2.97.1] - 2027-01-02](#2971---2027-01-02)
- [[2.97.0] - 2027-01-02](#2970---2027-01-02)
- [[2.96.2] - 2027-01-02](#2962---2027-01-02)
- [[2.96.1] - 2027-01-01](#2961---2027-01-01)
- [[2.96.0] - 2026-12-30](#2960---2026-12-30)
- [[2.95.0] - 2026-12-29](#2950---2026-12-29)
- [[2.94.0] - 2026-12-28](#2940---2026-12-28)
- [[2.93.1] - 2026-12-28](#2931---2026-12-28)
- [[2.93.0] - 2026-12-28](#2930---2026-12-28)
- [[2.92.0] - 2026-12-27](#2920---2026-12-27)
- [[2.91.0] - 2026-12-27](#2910---2026-12-27)
- [[2.90.0] - 2026-12-26](#2900---2026-12-26)
- [[2.89.0] - 2026-12-26](#2890---2026-12-26)
- [[2.88.1] - 2026-12-18](#2881---2026-12-18)
- [[2.88.0] - 2026-12-18](#2880---2026-12-18)
- [[2.87.1] - 2026-12-17](#2871---2026-12-17)
- [[2.87.0] - 2026-12-16](#2870---2026-12-16)
- [[2.86.1] - 2026-12-16](#2861---2026-12-16)
- [[2.86.0] - 2026-12-15](#2860---2026-12-15)
- [[2.85.0] - 2026-12-15](#2850---2026-12-15)
- [[2.84.1] - 2026-12-15](#2841---2026-12-15)
- [[2.84.0] - 2026-12-15](#2840---2026-12-15)
- [[2.83.0] - 2026-12-13](#2830---2026-12-13)
- [[2.82.0] - 2026-12-03](#2820---2026-12-03)
- [[2.81.0] - 2026-12-02](#2810---2026-12-02)
- [[2.80.0] - 2026-12-01](#2800---2026-12-01)
- [[2.79.0] - 2026-11-28](#2790---2026-11-28)
- [[2.78.0] - 2026-11-28](#2780---2026-11-28)
- [[2.77.0] - 2026-11-27](#2770---2026-11-27)
- [[2.76.0] - 2026-11-27](#2760---2026-11-27)
- [[2.75.0] - 2026-11-27](#2750---2026-11-27)
- [[2.74.1] - 2026-11-25](#2741---2026-11-25)
- [[2.74.0] - 2026-11-24](#2740---2026-11-24)
- [[2.73.0] - 2026-11-24](#2730---2026-11-24)
- [[2.72.0] - 2026-11-24](#2720---2026-11-24)
- [[2.71.0] - 2026-11-23](#2710---2026-11-23)
- [[2.70.0] - 2026-11-23](#2700---2026-11-23)
- [[2.69.0] - 2026-11-23](#2690---2026-11-23)
- [[2.68.0] - 2026-11-23](#2680---2026-11-23)
- [[2.67.0] - 2026-11-23](#2670---2026-11-23)
- [[2.66.1] - 2026-11-22](#2661---2026-11-22)
- [[2.66.0] - 2026-11-22](#2660---2026-11-22)
- [[2.65.0] - 2026-11-22](#2650---2026-11-22)
- [[2.64.0] - 2026-11-22](#2640---2026-11-22)
- [[2.63.2] - 2026-11-22](#2632---2026-11-22)
- [[2.63.1] - 2026-11-21](#2631---2026-11-21)
- [[2.63.0] - 2026-11-21](#2630---2026-11-21)
- [[2.62.0] - 2026-11-21](#2620---2026-11-21)
- [[2.61.0] - 2026-11-20](#2610---2026-11-20)
- [[2.60.0] - 2026-11-20](#2600---2026-11-20)
- [[2.59.0] - 2026-11-19](#2590---2026-11-19)
- [[2.58.1] - 2026-11-18](#2581---2026-11-18)
- [[2.58.0] - 2026-11-18](#2580---2026-11-18)
- [[2.57.0] - 2026-11-18](#2570---2026-11-18)
- [[2.56.0] - 2026-11-18](#2560---2026-11-18)
- [[2.55.1] - 2026-11-17](#2551---2026-11-17)
- [[2.55.0] - 2026-11-17](#2550---2026-11-17)
- [[2.54.0] - 2026-11-17](#2540---2026-11-17)
- [[2.53.0] - 2026-11-16](#2530---2026-11-16)
- [[2.52.2] - 2026-11-16](#2522---2026-11-16)
- [[2.52.1] - 2026-11-16](#2521---2026-11-16)
- [[2.52.0] - 2026-11-16](#2520---2026-11-16)
- [[2.51.0] - 2026-11-13](#2510---2026-11-13)
- [[2.50.0] - 2026-11-13](#2500---2026-11-13)
- [[2.49.1] - 2026-11-13](#2491---2026-11-13)
- [[2.49.0] - 2026-11-11](#2490---2026-11-11)
- [[2.48.1] - 2026-11-11](#2481---2026-11-11)
- [[2.48.0] - 2026-11-11](#2480---2026-11-11)
- [[2.47.0] - 2026-11-11](#2470---2026-11-11)
- [[2.46.0] - 2026-11-10](#2460---2026-11-10)
- [[2.45.0] - 2026-11-10](#2450---2026-11-10)
- [[2.44.0] - 2026-11-10](#2440---2026-11-10)
- [[2.43.1] - 2026-11-10](#2431---2026-11-10)
- [[2.43.0] - 2026-11-09](#2430---2026-11-09)
- [[2.42.1] - 2026-11-09](#2421---2026-11-09)
- [[2.42.0] - 2026-11-09](#2420---2026-11-09)
- [[2.41.1] - 2026-11-09](#2411---2026-11-09)
- [[2.41.0] - 2026-11-09](#2410---2026-11-09)
- [[2.40.0] - 2026-11-08](#2400---2026-11-08)
- [[2.39.0] - 2026-11-08](#2390---2026-11-08)
- [[2.38.0] - 2026-11-07](#2380---2026-11-07)
- [[2.37.0] - 2026-11-07](#2370---2026-11-07)
- [[2.36.1] - 2026-11-07](#2361---2026-11-07)
- [[2.36.0] - 2026-11-07](#2360---2026-11-07)
- [[2.35.0] - 2026-11-06](#2350---2026-11-06)
- [[2.34.0] - 2026-11-06](#2340---2026-11-06)
- [[2.33.1] - 2026-11-06](#2331---2026-11-06)
- [[2.33.0] - 2026-11-06](#2330---2026-11-06)
- [[2.32.0] - 2026-11-06](#2320---2026-11-06)
- [[2.31.0] - 2026-11-06](#2310---2026-11-06)
- [[2.30.0] - 2026-11-05](#2300---2026-11-05)
- [[2.29.1] - 2026-11-05](#2291---2026-11-05)
- [[2.29.0] - 2026-11-05](#2290---2026-11-05)
- [[2.28.0] - 2026-11-05](#2280---2026-11-05)
- [[2.27.2] - 2026-11-04](#2272---2026-11-04)
- [[2.27.1] - 2026-11-04](#2271---2026-11-04)
- [[2.27.0] - 2026-11-04](#2270---2026-11-04)
- [[2.26.0] - 2026-11-04](#2260---2026-11-04)
- [[2.25.0] - 2026-11-04](#2250---2026-11-04)
- [[2.24.0] - 2026-11-03](#2240---2026-11-03)
- [[2.23.1] - 2026-11-03](#2231---2026-11-03)
- [[2.23.0] - 2026-11-02](#2230---2026-11-02)
- [[2.22.0] - 2026-11-02](#2220---2026-11-02)
- [[2.21.0] - 2026-11-01](#2210---2026-11-01)
- [[2.20.0] - 2026-10-31](#2200---2026-10-31)
- [[2.19.0] - 2026-10-30](#2190---2026-10-30)
- [[2.18.0] - 2026-10-30](#2180---2026-10-30)
- [[2.17.5] - 2026-10-30](#2175---2026-10-30)
- [[2.17.4] - 2026-10-30](#2174---2026-10-30)
- [[2.17.3] - 2026-10-29](#2173---2026-10-29)
- [[2.17.2] - 2026-10-28](#2172---2026-10-28)
- [[2.17.1] - 2026-10-28](#2171---2026-10-28)
- [[2.17.0] - 2026-10-28](#2170---2026-10-28)
- [[2.16.1] - 2026-10-28](#2161---2026-10-28)
- [[2.16.0] - 2026-10-28](#2160---2026-10-28)
- [[2.15.4] - 2026-10-27](#2154---2026-10-27)
- [[2.15.3] - 2026-10-26](#2153---2026-10-26)
- [[2.15.2] - 2026-10-26](#2152---2026-10-26)
- [[2.15.1] - 2026-10-26](#2151---2026-10-26)
- [[2.15.0] - 2026-10-26](#2150---2026-10-26)
- [[2.14.0] - 2026-10-25](#2140---2026-10-25)
- [[2.13.2] - 2026-10-25](#2132---2026-10-25)
- [[2.13.1] - 2026-10-25](#2131---2026-10-25)
- [[2.13.0] - 2026-10-24](#2130---2026-10-24)
- [[2.12.1] - 2026-10-24](#2121---2026-10-24)
- [[2.12.0] - 2026-10-24](#2120---2026-10-24)
- [[2.11.0] - 2026-10-24](#2110---2026-10-24)
- [[2.10.1] - 2026-10-23](#2101---2026-10-23)
- [[2.10.0] - 2026-10-23](#2100---2026-10-23)
- [[2.9.0] - 2026-10-23](#290---2026-10-23)
- [[2.8.0] - 2026-10-23](#280---2026-10-23)
- [[2.7.0] - 2026-10-23](#270---2026-10-23)
- [[2.6.1] - 2026-10-21](#261---2026-10-21)
- [[2.6.0] - 2026-10-21](#260---2026-10-21)
- [[2.5.3] - 2026-10-20](#253---2026-10-20)
- [[2.5.2] - 2026-10-19](#252---2026-10-19)
- [[2.5.1] - 2026-10-19](#251---2026-10-19)
- [[2.5.0] - 2026-10-19](#250---2026-10-19)
- [[2.4.0] - 2026-10-18](#240---2026-10-18)
- [[2.3.1] - 2026-10-18](#231---2026-10-18)
- [[2.3.0] - 2026-10-18](#230---2026-10-18)
- [[2.2.0] - 2026-10-18](#220---2026-10-18)
- [[2.1.0] - 2026-10-18](#210---2026-10-18)
- [[2.0.1] - 2026-10-18](#201---2026-10-18)
- [[2.0.0] - 2026-10-17](#200---2026-10-17)
- [[1.17.5] - 2026-10-17](#1175---2026-10-17)
- [[1.17.4] - 2026-10-16](#1174---2026-10-16)
- [[1.17.3] - 2026-10-16](#1173---2026-10-16)
- [[1.17.2] - 2026-10-16](#1172---2026-10-16)
- [[1.17.1] - 2026-10-16](#1171---2026-10-16)
- [[1.17.0] - 2026-10-16](#1170---2026-10-16)
- [[1.16.0] - 2026-10-13](#1160---2026-10-13)
- [[1.15.0] - 2026-10-13](#1150---2026-10-13)
- [[1.14.0] - 2026-10-13](#1140---2026-10-13)
- [[1.13.2] - 2026-10-13](#1132---2026-10-13)
- [[1.13.1] - 2026-10-13](#1131---2026-10-13)
- [[1.13.0] - 2026-10-13](#1130---2026-10-13)
- [[1.12.0] - 2026-10-12](#1120---2026-10-12)
- [[1.11.0] - 2026-10-09](#1110---2026-10-09)
- [[1.10.1] - 2026-10-09](#1101---2026-10-09)
- [[1.10.0] - 2026-10-09](#1100---2026-10-09)
- [[1.9.2] - 2026-10-09](#192---2026-10-09)
- [[1.9.1] - 2026-10-07](#191---2026-10-07)
- [[1.9.0] - 2026-10-07](#190---2026-10-07)
- [[1.8.5] - 2026-09-27](#185---2026-09-27)
- [[1.8.4] - 2026-09-25](#184---2026-09-25)
- [[1.8.3] - 2026-08-24](#183---2026-08-24)
- [[1.8.2] - 2026-08-19](#182---2026-08-19)
- [[1.8.1] - 2026-08-18](#181---2026-08-18)
- [[1.8.0] - 2026-08-15](#180---2026-08-15)
- [[1.7.0] - 2026-08-05](#170---2026-08-05)
- [[1.6.0] - 2026-08-04](#160---2026-08-04)
- [[1.5.1] - 2026-08-04](#151---2026-08-04)
- [[1.5.0] - 2026-08-04](#150---2026-08-04)
- [[1.4.0] - 2026-08-04](#140---2026-08-04)
- [[1.3.0] - 2026-08-03](#130---2026-08-03)
- [[1.2.1] - 2026-08-03](#121---2026-08-03)
- [[1.2.0] - 2026-08-03](#120---2026-08-03)
- [[1.1.0] - 2026-08-03](#110---2026-08-03)
- [[1.0.0] - 2026-08-03](#100---2026-08-03)

## [Unreleased]

### Added

- **Corner tab tokens** (Beacon board card 148a4383): `.nowo-ui-corner-tab` reads `--nowo-ui-corner-tab-offset-block`,
  `-offset-inline`, `-corner-radius`, `-radius`, `-border`, `-bg`, `-color`, `-hover-bg`, `-hover-color`, `-shadow` and
  `-hover-shadow` (the fold tab of a filter card too, mirrored right to left). Their defaults are the 2.97.0 values:
  a page that sets none renders as before (computed styles checked against the 2.97.0 stylesheet, both directions).
- **Round corner button**: `.nowo-ui-corner-tab--round` (`_corner_tab` option `shape: 'round'`), or
  `data-nowo-ui-corner-tabs="round"` on any ancestor for every corner tab inside it (table mode toggle and filter fold
  included). A circle on the host's inline-end edge (the left edge right to left), a little below the top corner, half
  outside the card; at least 24×24 CSS px, larger on touch screens (`pointer: coarse`), the kit's focus ring and a
  system-coloured border in forced colours. Tokens `--nowo-ui-corner-tab-round-size`, `-round-size-touch`,
  `-round-offset`, `-round-outset`. A kit card that holds one no longer clips its content. The rules are in the
  `nowo-ui` layer, without `!important`, and weigh as `.nowo-ui-corner-tab` alone: a host rule on that class wins.
- Kitchen sink: a round corner button, left to right and right to left. Playwright `corner-tab-round` (make
  `test-e2e-corner-tab`, Chromium): the 2.97.0 rendering of the default tab, the round button on the edge at 320 and
  1440 px in both directions, focus ring, forced colours, tokens and a host override.

## [2.97.1] - 2027-01-02

### Fixed

- **Toasts with the Stimulus peer `toast-stack` and `js/nowo-ui-toast.js` on one page** (hosts with
  `theme.toasts.in_dialogs`, which needs the script) ran two auto-dismiss timers on each toast, and a toast with the
  keyboard focus inside it left as soon as the pointer left it: the peer started its time again without looking at the
  focus. The peer now keeps no timer for a toast the script armed (`data-nowo-ui-toast-armed`): the script owns its
  time, pause and resume, and the peer's `dismiss` action still goes through `window.nowoUiDismissToast`. Whatever the
  load order: a timer the peer started before the script armed the toast stops when the attribute appears. Without
  the script, the peer no longer starts the time again on `mouseleave` while the focus is inside the toast, nor on a
  `focusout` to another control of the same toast, as the script does (WCAG 2.2.1). A stack moved into a dialog keeps
  the time each toast had left in both cases. The peer's header now says both may be loaded.
- **A toast restored by Turbo from its snapshot cache is timed again.** It kept `data-nowo-ui-toast-armed` without the
  script's listeners, so nothing dismissed it (with the peer, which leaves armed toasts to the script, neither).
  `js/nowo-ui-toast.js` now arms such copies again on `turbo:render`, once. The peer no longer starts the time of a
  toast that connects again (a moved stack) while the focus is inside it or the pointer over it.
- **A toast is dismissed once.** `window.nowoUiDismissToast` on a toast that is already leaving does nothing, so a
  Stimulus `dismiss` action and the kit's own click on the same button no longer run the leave (and the focus hand-off)
  twice.

## [2.97.0] - 2027-01-02

### Added

- **Place of the toasts (2.97).** `theme.toasts.placement`: `bottom-end` (default, unchanged), `bottom-center`,
  `bottom-start`, `top-end` or `top-center`, and the tokens `--nowo-ui-toast-inset-block`, `--nowo-ui-toast-inset-inline`,
  `--nowo-ui-toast-width`, `--nowo-ui-toast-clear` and `--nowo-ui-toast-clear-end` (free at the opposite edge, for example
  under a fixed header). A stack taller than the screen now scrolls instead of leaving it,
  also when a script of the page fills it with `appendChild()`.
- **Toasts over a dialog (2.97).** `theme.toasts.in_dialogs` (default `false`) shows them as the last row of the open modal
  dialog, back in the page when it closes, with their time kept. `nowoUiToast({whenModalCloses: true})`, or
  `data-nowo-ui-toast-when-modal-closes` on a button, waits until no modal dialog is open. An error that waits is
  kept until the page is loaded again; do not let an error wait that the person must see. The `toasts` partial takes
  `toast_placement` and `toast_in_dialogs`.
- **Work after the dialogs (2.97).** `window.nowoUiAfterModals(callback)` in `js/nowo-ui-toast.js` runs a callback when no
  modal dialog is open, in one order with the toasts that wait, and returns a function that cancels it. A full page load
  loses what waits.
- **A small form in the dialog (2.97).** `@NowoUiKit/layout/form_fragment.html.twig` prints a `FormPage` as the body of the
  remote form dialog: errors, fields, actions in the footer, or the reason why there is no form (`blocked`).
  `RemoteDialogResponder::conflictStatus()` gives 422 in the dialog and 409 on the page; the `form_actions` partial takes
  `row_attrs`.
- Dismissing a toast with the keyboard moves the focus to the next toast, or back to where it came from. A page that loads
  `js/nowo-ui-toast.js` more than once binds it once.
- `data-nowo-ui-filter-uncounted` in the `attr` of a filter's form field leaves it out of the number of active filters.

### Fixed

- **A toast stack at the top keeps its edge in a content with gaps between its blocks.** A fixed stack takes no flow
  margins any more: `.nowo-ui-toast-stack:not([data-nowo-ui-toast-row])` sets `margin-block: 0` with the weight of two
  classes, so a rule such as `main > * + * { margin-top: 2rem }` in the kit's layer no longer pushes it down. A host rule
  outside the layer, or in a later layer (components, utilities, for example space-y-*), still wins; do not give the
  stack margins there.
- **Demo platform: side dialogs and the toast stack keep their place.** The gap between the blocks of the content and of a
  demo section (`nowo-ui-demo-platform.css`) is no longer applied to a `<dialog>` or to the toast stack, which stand on the
  screen: it pushed a side dialog and a stack at the top down by the gap.

## [2.96.2] - 2027-01-02

### Fixed

- **Names inside the filter fields: a field with `attr_translation_parameters`** rendered with `names: inside` (list
  filters, `filter_bar`, `_filter_rows`) failed: the form theme refused the translatable placeholder. Its
  `attr.placeholder` and `attr.title` are now translated once, with those parameters, and the widget renders with
  `attr_translation_parameters: []`, so the theme never translates them again (an ICU message keeps its value once; a
  translated text that is also a catalogue key is not translated a second time). A `FilterField` placeholder of a field
  that is pretranslated (domain `false` or parameters) goes to the theme as a literal too. The placeholder of a search
  field is covered in both modes, under a named and a nameless form, for every way a host gives it (`attr.placeholder`
  literal, catalogue key, ICU message, `TranslatableMessage`, `FilterField` text or `Label`).
- **The fold tab of a filter card stays inside the card.** With a text label (icon set `none`, a long translation) the
  label spilled out of the 24px tab; the tab now grows with its label up to the width of the card, where the label ends
  with an ellipsis. With a text label a row as tall as the tab opens above the fields and the "N active filters" line,
  so the wide tab covers neither; with an icon the line keeps clear of the tab by its end padding and wraps long words.
  The fold tab sits in the inline-end corner: top-left right to left (the other corner tabs keep their top-right corner).
  Its rule weighs as `.nowo-ui-corner-tab` alone, so a host that restyles `.nowo-ui-corner-tab` after the kit keeps its
  look on the fold tab too.
- **Image input: the native file input is hidden by its data attribute too.** Once enhanced, a host input with
  `data-nowo-ui-image-input-file` but without the class `nowo-ui-image-input__file` (or a root with
  `data-nowo-ui-image-input` but without `nowo-ui-image-input`) stayed visible. The rule matches either, inside
  `:is()`, with the weight of the previous rule; it stays visually hidden, not `display: none`.

### Changed

- Documentation: the placeholder of a text field with the names inside, the fold tab with a text label and the hidden
  image input (USAGE); the code inventory is audited for 2.96.2.

## [2.96.1] - 2027-01-01

### Fixed

- **Filter and Clear keep their text inside the button.** With labels above, the group of the "N per page" field, Filter
  and Clear did not wrap, so in long languages, on narrow screens or with larger text the buttons shrank under their own
  text and the page could scroll sideways. The group now wraps, and it takes two columns of the grid from 48rem, with
  text or icon buttons, so the three fit on one line without borrowing `nowo-ui-filters__header-actions`. The group may
  therefore take a new row of the grid, also where it already fitted in one column.
- `--nowo-ui-filters-actions-span` set by the host on the form or `:root` now wins with header actions in the filter row
  too, not only without them.
- An extra action or a header action wider than a phone breaks its text instead of leaving its button or the page, also
  on a host without a `box-sizing` reset.
- A long pager option (names inside) and the fields and buttons of `filter_bar` with larger text stay within the form on
  a phone.
- With labels above, a `FilterField` placeholder on an `expanded` choice no longer prints a `placeholder` attribute on a
  `<div>`.
- With labels above and Symfony's plain form theme, the boxes of an `expanded` choice have space around their texts.
- With names inside and Bootstrap linked after the layered stylesheet, the symbol of a money or percent field stays
  beside its input in a narrow field.

### Changed

- Security policy: only the latest major version (2.x) receives security fixes; 1.x is no longer supported.
- Documentation: how to override the texts of the kit, `theme.tabs.current_mark` and `theme.tabs_overflow_step` in the
  configuration reference, complete tables of contents, and the code inventory of 2.88 to 2.96.
- CI: the two coverage steps fail when a test fails (`pipefail`); they returned the exit code of `tee`.

## [2.96.0] - 2026-12-30

### Added

- **Names inside the filter fields (2.96, opt-in).** `nowo_ui_kit.theme.pages.list.filters.names: inside` (default
  `above` = the 2.95 output, byte for byte), or per page `ListPage(filtersNames: 'inside')`, or per bar the `filter_bar`
  option `filter_names: 'inside'`. No label shows above a field: a text field shows its placeholder, an optional select
  its first option, and dates, selects that always have a value and other controls their short name inside the border.
  The label stays in the page as the accessible name, which always contains the visible text. Fields fill the width and
  wrap only when the next one does not fit; the two days of a period stay together; "N per page", Filter and Clear close
  the last line next to its last field. A name that does not fit beside its value takes its own line inside the border, so
  it is never cut (320 px, text at 200 %). The error of a field shows under it and describes its control; a check box
  keeps the row and the error of the form theme. A kit leaves the option unset and follows the host. New partials
  `_filter_field`, `_filter_rows` and `_filter_choices` for pages that draw their own bar, classes
  `nowo-ui-filter-fields`, `nowo-ui-filter-field__errors` and `nowo-ui-filter-choices--invalid`, and tokens
  `--nowo-ui-filters-field-min`, `--nowo-ui-filters-gap`, `--nowo-ui-filter-name-color`,
  `--nowo-ui-filter-choices-max`, `--nowo-ui-filter-choices-z`. `FilterField` gets
  `several` and `label`; `filter_bar` gets `filter_fields` and `filter_pager`.
- **One-line field for several values (2.96).** An `expanded` choice in such a bar is a `<details>` that reads "Any
  status", the only name ticked or "3 statuses". It works without JavaScript; the runtime `filter-choices` keeps the text
  in step and closes it with Escape, a click outside or the focus leaving. The two partials print the script (with the
  CSP nonce) only when there is such a field. New text `filters.several` in the 7 languages.
- **Test helper for filter bars (2.96).** `Test\FilterBarNames` and the trait `Test\FilterBarNamesAssertions`
  (`assertFilterFieldNames()`, `assertFilterFieldNamesInEveryLocale()`) fail on a label above a field, a field without a
  name, generic words alone, one text on two fields, a raw key, or an accessible name that does not contain the visible
  one. `PageContractTestCase` runs it on every page with a filter bar when `filterNamesChecked()` returns true.

### Changed

- The development image takes Node.js 22 from `node:22-alpine`, the version CI uses (it was the one of the Alpine
  release).
- Tests: the template guard against reading the debug flag also sees `app['debug']`, `attribute(app, 'debug')` and
  `app.getDebug()`; the tree byte comparison only ignores the label and badge hooks on their own spans.

## [2.95.0] - 2026-12-29

### Added

- **Current-tab mark (2.95, D-20261228-45, for Beacon v1.229).** New `nowo_ui_kit.theme.tabs.current_mark: button|underline`
  (default unset = no attribute, the 2.94 output byte for byte), printed when set by the kit layouts (`document`, so
  `admin` / `guest`, `status` and the error layout) as `<html data-nowo-ui-tab-mark="…">` (not printed twice when the `document` slot attributes already set it; Twig
  `nowo_ui_theme.tabsCurrentMark()` / `tabMarkAttribute(bundle)` for host layouts). A host may set
  `data-nowo-ui-tab-mark` on any ancestor (a per-person preference on `<html>`, one card); the nearest wins. Inside it
  every tab row marks its current tab ONE way, whatever its level: page tabs and sub-tabs (the `tabs` partial, both
  levels, with or without `overflow: scroll_buttons | more`), locale tabs, in-card tab strips (`tab_panels`) and edge
  tabs (the open one); segmented controls are not tabs and keep their look. The current tab is the one with
  `aria-current` (not `false`) or `aria-selected="true"`; the `is-active` / `nowo-ui-tabs__item--active` classes keep
  working. `button` = filled and bordered (the `--nowo-ui-tab-pill-active-*` tokens; the border falls back to
  `--nowo-ui-tab-active-border`, then the primary colour), no row hairline; `underline` = a real bottom border (not a
  shadow: forced-colours mode keeps it, as `Highlight`), the row on its hairline. The secondary level and in-card strips
  differ only by size. New tokens: `--nowo-ui-tab-underline-color` (default `--nowo-ui-tab-active-border`, then the
  primary colour: 3:1 or more against the surface in both kit palettes), `--nowo-ui-tab-underline-width` (`2px`),
  `--nowo-ui-tab-underline-offset` (`0px`, extra room between the label and the underline),
  `--nowo-ui-tabs-secondary-scale` (`0.875`). Only the ancestor context (`[data-nowo-ui-tab-mark]`) is wrapped in
  `:where()`; the inner `:is()` lists keep their weight, (0,2,0) per tab and (0,4,0) for the current tab. The tab's box
  (padding, border, radius, secondary font size) and the current tab's colours are `!important`, as the 2.80 overflow
  strip does against framework rules, so Tailwind utilities and Bootstrap `.nav-tabs .nav-link.active` never change
  the mark; with a mark configured the Tailwind current tab no longer prints `border-b-2` (unset: the 2.94 classes).
  The mode travels as inherited internal custom properties (`--nowo-tab-mark-*`, not tokens). In forced colours the
  button mode keeps the `CanvasText` hairline that overflow / More rows draw. The error layout does not print the
  attribute when `error_pages.html_attributes` sets it. Demo: `/demo/tabs-overflow` shows both marks.

### Fixed

- **Popover menus follow their own size (TB-ROW-MENU-TOP-LAYER, Beacon AI Flow #542).** An open `popover: true` menu
  (`js/nowo-ui-popover.js`) is placed again whenever its panel's size changes (a submenu or a nested `<details>`
  unfolds, items are injected): one `ResizeObserver` per open panel runs the same placement as on open (below the
  toggle, above it when there is no room below, kept inside the viewport horizontally). It is disconnected when the
  panel closes, or when the panel left the page while open (the panel is forgotten, its toggle collapsed); on `turbo:before-cache` every open panel is closed, so no observer or window listener outlives a Turbo
  visit. Without `ResizeObserver` the 2.94 behaviour stays. (The `<details>` menus of 2.94 already did this.)

## [2.94.0] - 2026-12-28

### Added

- **Empty-state media slot (2.94, names confirmed by Beacon).** The `empty` partial takes `empty_media_template` (+
  `empty_media_vars`, default `{}`, rendered with `include(empty_media_template, empty_media_vars, with_context = false)`) or `empty_media_html`
  (pre-rendered markup printed `|raw`, caller-trusted only: never user input); `empty_media_template` wins. The media is the
  first child of the root in `<div class="nowo-ui-empty__media">` (no `aria-hidden`; the caller sets it) and the root
  gets `nowo-ui-empty--with-media`, in the `empty` (`View\EmptyState`) form and the 1.x `message` form (there the root
  becomes a `<div>` holding the media and `<p class="nowo-ui-empty__message">`; without media it is the 1.x `<p>`,
  byte for byte). `embedded: true` keeps the media inside. CSS (`:where()` only): `--nowo-ui-empty-media-gap`
  (default `0.75rem`, `margin-block-end`), `display: flex; justify-content: center; max-inline-size: 100%`. No
  `EmptyState::withMedia()`. The names carry the `empty_` prefix (audit ZRM-L1, confirmed by Beacon) because an
  include without `with_context = false` passes the caller's variables in; include the partial with
  `with_context = false`.
- **Copied state of copy buttons (2.94, owner decision D-20261228-37, names confirmed by Beacon).**
  `js/nowo-ui-clipboard.js` and the `secret_once` runtime set `data-copied` + `data-copied-label` on the button while
  the "copied" notice lasts (same timer; a new click restarts it), `data-copy-failed` instead on a failure, with the
  failed text as `data-copied-label` (the `secret_once` runtime: its `copy_failed` text). The clipboard runtime takes
  the failed text from the button's new optional `data-nowo-ui-clipboard-failed-label`, else from the new translation
  `clipboard.copy_failed` ("Could not copy", 7 locales) that the `scripts` partial prints on the `clipboard`
  <script> (same attribute) and the `code_block` button carries, else English; the button's label shows it for the
  flash time, as "Copied" does (names confirmed by Beacon). Icon-only buttons with `.nowo-ui-copy__icon` get an optional done icon slot
  (`.nowo-ui-copy__icon--done`, shown while `[data-copied]`) and a `::after` tooltip from `data-copied-label`. Tokens
  `--nowo-ui-copy-done-color` (success), `--nowo-ui-copy-done-bg` (transparent), `--nowo-ui-copy-failed-color`
  (danger). `:where()` selectors only; no transition under `prefers-reduced-motion`. Labels, the `secret_once` live
  region and `data-failed` are unchanged; no config.

### Fixed

- **Menus clipped by scrollers and cards (owner-reported, Beacon v1.225, TaskBoard list rows).** A `<details>` menu
  (`menu` partial without `popover`, `<details>` `kebab`) drew its panel `position: absolute` inside the page: a table
  scroller (`.nowo-ui-table-wrap { overflow-x: auto }`), a card's `overflow` or a `contain` ancestor clipped it, it
  never flipped up and it lined up with the menu root instead of the toggle. `js/nowo-ui-popover.js` now promotes the
  panel of an open `<details>` menu to the top layer (`popover="auto"` + `data-nowo-ui-menu-layer`, set by script) and
  anchors it to the toggle: CSS anchor positioning (`position-area: block-end span-inline-start`,
  `position-try-fallbacks: flip-block, flip-inline, flip-block flip-inline`) where supported, else the popover menus'
  script placement (flip above, inline-end aligned, clamped, re-placed on scroll / resize / panel resize, so items
  injected while the menu opens are measured); last resort `max-height: min(70vh, 32rem)` with internal scroll, and a
  panel that fits on neither side goes to the side with more room, shrunk to it. Markup, options,
  keyboard and focus return unchanged (new module `nowo-ui-menu-layer.ts`). Sheet kebabs on narrow screens and
  browsers without the Popover API keep the 2.93 behaviour. Turbo (audit ZRM-M1/L2): on `turbo:before-cache` every
  promoted panel is closed and handed back to its `<details>` (no `popover`, no marker, no inline anchor styles in the
  snapshot), a restored panel that still carries the marker is cleaned and promoted again, and a menu removed without
  a toggle (Turbo Stream, Live re-render, a sortable move) drops its entry, observer and listeners; moved while open,
  it is promoted again — not after a light dismiss or Escape (`beforetoggle` to closed; audit ZRM-v-L1, Firefox ran
  the resize observer before the `toggle` and kept the kebab open).
- **Vault Q3a: `data-nowo-ui-dialog-replace` on remote form openers.** A `data-nowo-ui-dialog-form` opener with
  `data-nowo-ui-dialog-replace` inside an open dialog now replaces that dialog (as link openers do since 2.2) instead
  of stacking a second one, in `js/nowo-ui-dialog.js` and the `remote-form-dialog` peer (delegated mode and `open`
  action): the first dialog closes once the next one has loaded its form (audit ZRM-L3: a failed load keeps it, and
  so does a submit in flight in the first dialog) and hands its focus return over. Without the attribute the dialogs
  stack as before. A replaced dialog (link or form opener) no longer focuses its own opener as a fallback behind the
  new modal; the replaced mark has one consumer (ZRM-I1: the session's close for remote form dialogs, the dialog
  runtime otherwise).
- **Copy buttons get their own label back (audit ZRM-L4).** After the "copied" or "failed" flash a button comes back
  with exactly the texts, `title` and `aria-label` it had before the first flash (an absent `aria-label` stays absent),
  instead of `data-nowo-ui-clipboard-label` or "Copy". Changes a host makes to the button during the 1.6 s flash are
  reverted when it ends.

## [2.93.1] - 2026-12-28

### Fixed

- Hidden forms inside dialogs and UiKit forms stay hidden ([hidden] is no longer overridden by the form layout rule).

## [2.93.0] - 2026-12-28

### Added

- **Card primary action switch (2.93, Beacon request, TB-3.33 proposal §A).** `theme.pages.list.card_primary_action`
  is an enum `off` (default) | `on` | `never`; `true` / `false` stay accepted as `on` / `off` (beforeNormalization, no
  deprecation). `never` wins over `ListPage` / `DashboardPage::$cardPrimaryAction` and the kit values: no card copy
  (`<testid>-card`) anywhere — `nowo_ui_card_primary_actions()` returns `[]` for `ListPage`, `DashboardPage` (its
  `primaryCard` included) and `PageHeader`, the `card` partial drops `primary_actions`, the list scaffold's card header
  prints nothing and the `action` partial renders nothing with `card_copy: true`. The page-header action and
  empty-state buttons stay. New `Theme::CARD_PRIMARY_ACTION_MODES`, `Theme::listCardPrimaryActionMode()`,
  `Theme::listCardPrimaryActionNever()`; `Theme::listCardPrimaryAction()` is unchanged (true for `on` only). No new
  Twig props, blocks, CSS or translations.

## [2.92.0] - 2026-12-27

### Added

- **Tree node context menu (2.92, Beacon request, spec 326).** `nowo-ui-tree.js` emits the cancelable
  `nowo-ui:tree:menu` on the tree root, detail `{id, nodeId, element, via: keyboard|pointer, clientX, clientY}`
  (`element` is the treeitem; coordinates are null from the keyboard), on Shift+F10 or the ContextMenu key on a
  focused treeitem and on a right-click on a node row, for server-rendered and lazy nodes (not the Retry row).
  Cancelled: the browser's menu is suppressed (also the `contextmenu` that follows the key) and Shift+F10 does not
  enter the row's actions. Not cancelled: unchanged behaviour. Shift + right-click, an open row popover or menu, a
  text selection and an already cancelled `contextmenu` keep the native menu.
- **Lazy `item_attr` / `link_attr` (2.92, Beacon request).** The lazy allow-list (`safeTreeAttrs()`) also accepts
  `aria-*` on the treeitem link (not the `aria-*` the tree owns, nor `aria-hidden`, `aria-live`,
  `aria-activedescendant` or `aria-modal`) and URL-like `data-*` on both when the value is same-origin (kept as sent).
  URL-like means the anchored name rule of `nowo_ui_safe_attrs()`, so `data-transaction-id` stays plain text. Names are checked first against the attribute-name rule of
  `nowo_ui_safe_attrs()` (no spaces, quotes or `=`; `on*` in any case refused). The JSON shape and the full
  allow-list are documented in docs/USAGE.md "Lazy children".

### Fixed

- **Lazy tree attributes and kit hooks.** The lazy-node allow-list now refuses every `data-nowo-*` name, not only
  `data-nowo-ui-*`: names such as `data-nowo-modal-open` or `data-nowo-confirm-*` belong to kit runtimes and are no
  longer copied from `children_url` JSON onto lazy nodes.

## [2.91.0] - 2026-12-27

### Added

- **Public tree styling hooks (2.91, Beacon request).** The `tree` partial prints `data-nowo-ui-tree-label` on every
  node label and `data-nowo-ui-tree-badge` on every badge; `nowo-ui-tree.js` prints the same on lazy rows. New tokens
  `--nowo-ui-tree-gap`, `--nowo-ui-tree-label-text`, `--nowo-ui-tree-label-size`, `--nowo-ui-tree-badge-bg`,
  `--nowo-ui-tree-badge-size`, `--nowo-ui-tree-badge-padding` and `--nowo-ui-tree-badge-radius` (defaults keep the
  2.24 look) join `--nowo-ui-tree-badge-text`. Documented as public, semver-covered API in docs/THEMING.md "Public
  styling hooks (2.91)".
- **App header anchor token (2.91, Beacon request).** Read-only `--nowo-ui-app-header-bottom` on `:root`: the app
  header's bottom edge (anchor `--nowo-ui-app-header`, never negative; fallback `--nowo-ui-header-block-end`, then
  `--nowo-ui-header-height`) for host elements positioned under the header without naming kit classes.
  `data-nowo-ui-header-anchor`, the anchor name `--nowo-ui-app-header` and `--nowo-ui-edge-tab-top` (set on `:root`)
  are now documented as the public way for a host to declare its own header as the anchor (docs/THEMING.md "App
  header anchor").
- Twig function `nowo_ui_debug()`: `kernel.debug`, injected into `ThemeExtension` (`debug` constructor argument,
  default false).

### Fixed

- **Tree partial with a bare `AppVariable` (2.91).** `_tree.html.twig` read `app.debug`, which throws
  ("The "app.debug" variable is not available.") on an `AppVariable` without `setDebug()` — `|default` does not catch
  it — and broke host bundle Twig tests (TaskBoard). The debug markers now follow `nowo_ui_debug()`; no kit template
  reads `app.debug` (guarded by a test).

## [2.90.0] - 2026-12-26

Planned as **2.90.0**.

### Added

- **Header priority «more» menu (2.90, Beacon H-01 / D-20261226-06).** `app_shell_open` (and `app_shell`) option
  `header_end_items`: a list of `{key, html, overflow?, overflowed?, label?}` printed after `header_end` (unchanged) and
  before the UiKit user menu. Items with `overflow: true` fold into a «more» disclosure below the breakpoint
  (`header_overflow_at`: `phone` 40rem, the default; `narrow` 48rem; `tablet` 64rem; `never` = no folding, the 2.88
  header). One DOM instance of every control: the panel is the popover itself and turns into `display: contents` above
  the breakpoint, so Stimulus controllers, badges and nested popovers stay single-source. DOM order = visual order =
  Tab order at every width (row items, toggle, panel). `label` is shown next to the control in the open panel. `key`
  (`^[a-z0-9-]{1,40}$`, unique) becomes the `data-nowo-ui-header-item` hook; a malformed item throws. Twig
  `nowo_ui_header_end_items()`.
- **Dynamic header items.** `overflow: 'dynamic'` (+ `overflowed` for the initial state): the host flips
  `data-nowo-ui-overflow="1|0"` on the item and `nowo-ui-popover.js` moves that same element between the row end and the
  panel start (`moveBefore()` where supported, `insertBefore()` otherwise), restores focus (a focused control that goes
  into a closed, hidden panel hands it to the «more» toggle), and closes an open panel left empty (focus on the moved
  item). A panel left open below the breakpoint closes when the window widens past it. Without JavaScript the item
  stays where the server put it.
- **Menu toggle badge.** `menu` partial options `toggle_badge` (`true` dot, int count with `99+`, a short string, or
  `'auto'`: a CSS `:has()` dot while the menu holds a `[data-nowo-ui-badge]` other than `0`) and `toggle_badge_label`
  (visually hidden text appended to the toggle's name; default `menu.has_updates` "New items", new key in the 7 locales).
  Text badges are cut to 4 graphemes with `ext-intl` (code points without it). An icon toggle with a badge drops its
  `aria-label` and `title`, so its name is announced once. The `auto` label follows badge attributes and badge nodes
  inserted, removed or replaced (Turbo Streams, `innerHTML`).
  The header «more» toggle rolls up the badges of the folded items (below the breakpoint only). Tokens
  `--nowo-ui-menu-badge-bg` / `-fg` / `-size`; forced colours use `Mark` / `CanvasText`. Twig `nowo_ui_menu_badge()`.
- `menu` partial option `panel_attr` (extra panel attributes, class appended; `on*` throws; the kit's own `id`,
  `popover`, `role`, `aria-labelledby`, `aria-controls` and `data-nowo-ui-popover-panel` are dropped).
- **Edge tabs anchored to the header (H-01).** The shell header gets `anchor-name: --nowo-ui-app-header` (a host header
  outside the shell: `data-nowo-ui-header-anchor`); edge tabs and their launcher sit under its real bottom edge with CSS
  anchor positioning, never above the viewport. A host `--nowo-ui-edge-tab-top` still wins. Where anchor positioning is
  missing, the opt-in `edge-tabs` runtime sets `--nowo-ui-header-block-end` from a `ResizeObserver` (after
  `DOMContentLoaded` when loaded from `<head>`). With `shell.kit_styles: false` the header needs
  `data-nowo-ui-header-anchor`, else the 2.89 formula applies.
- Demo `/demo/header-more` (six controls, three folding, a dynamic timer, edge tabs) with Playwright and axe tests.

### Fixed

- **Popover menus with free `content` are disclosures (Q-UH-6).** Their toggle announced `aria-haspopup="menu"`
  although the panel has no menu items; it now carries `aria-controls` and no `aria-haspopup` (root
  `data-nowo-ui-menu-semantics="disclosure"`), whatever `menu_semantics` says. Item menus are unchanged.

## [2.89.0] - 2026-12-26

### Added

- **Tree: lazy node parity (2.89, Beacon spec 326).** JSON children of the `tree` partial accept the server node keys:
  `icon`, `current`, `badge` + `badge_label` (text alternative), `item_attr` / `link_attr` (allow-list), `actions`
  (a `lazy_actions` template key or `false`), `draggable`, `drop`, `drag_kind`; snake_case or camelCase keys
  (camelCase wins); at most 500 rows; repeated ids are dropped. Labels stay text. See docs/USAGE.md "Tree: lazy
  children, drop rules and load errors".
- **Tree: per-node drag and drop rules.** `draggable` (default: the tree's `movable`), `drag_kind` and `drop`
  (`inside`, `between`, `none`, a list, or a map keyed by the dragged node's kind) on server and lazy nodes; Twig
  `nowo_ui_tree_drop()` / `nowo_ui_tree_drop_rules()` give the script's defaults. Pointer drops fall back to the nearest
  allowed zone, auto-expand only where `inside` is allowed, and Alt+arrows follow the same rules (WCAG 2.5.7); a refused
  keyboard move announces "Can't move here." `nowo-ui:tree:move` and `nowo-ui:tree:drop` gain `targetId`, `position`,
  `parentId`, `index`, `kind` and `via` (BC supersets). The script never moves the DOM.
- **Tree: load errors.** A failed children request (`http`, `network`, `timeout` after 15 s, `invalid`) emits the
  cancellable `nowo-ui:tree:load-error` {id, url, status, reason, attempt} and, unless cancelled, adds a "Couldn't load ·
  Retry" treeitem, announced politely without moving focus. Enter, Space, a click, or collapsing and expanding retries.
  One request per group at a time.
- **Tree: actions of lazy nodes.** Partial option `lazy_actions`: rendered once as `<template data-nowo-ui-tree-actions>`
  and cloned per lazy node with `{id}`, `{href}`, `{label}` filled as text. Shift+F10 / ContextMenu move focus from a
  treeitem into its actions and Escape back (`aria-keyshortcuts="Shift+F10"` on treeitems with actions); type-ahead is
  suspended there. `actions: false` leaves a node's actions out (server nodes too).
- **Tree: helpers** `setTreeNodeBusy()`, `reloadTreeChildren()`, `focusTreeNode()`, `setTreeFetcher(null)` (restores the
  built-in loader), and exported `TreeLoadError`.
- Translations `tree.load_error`, `tree.load_error_announce`, `tree.move_unavailable` in the 7 locales (`action.retry`
  reused); the root of trees with lazy nodes or 2.89 drag keys prints them for the script.
- Demo `/demo/tree-lazy` with Playwright and axe tests.

### Changed

- Lazy group ids get the tree id prefix, and group ids use an injective encoding of the node id (letters, digits and `-`
  unchanged; any other byte `_XX`), the same on the server and in the script: `fav:board:1` and `fav-board-1` no longer
  share an id. Ids with other characters (`_`, `:`, spaces…) get new group ids.
- A lazy response that is not a JSON array is a load error (it was an empty success).
- A failed load shows the Retry row (it failed silently).
- In a tree that drags, links that do not drag get `draggable="false"`.
- Only the first node carrying `current` gets `aria-current` and the tab stop.
- Type-ahead matches the label only, not the badge.

### Fixed

- Lazy tree links and children URLs are limited to the page origin; other values become `#` (links) or are not
  requested (children).
- Two quick expands of a lazy node no longer add its children twice.

## [2.88.1] - 2026-12-18

### Fixed

- **Tab strip ids in fetched fragments (ZMQ-v-L1).** A `scroll_buttons` row rendered in a fragment fetched on its own
  (a Turbo Frame, lazy `src` frames included, an XHR or `fetch()`, a remote dialog, an ESI / hinclude fragment) got
  `nowo-ui-tabs-1` again, repeating an id of the page it landed in: its chevrons' `aria-controls` could point at
  another strip (axe `duplicate-id-aria`). Those requests now get salted ids, `nowo-ui-tabs-<salt>-1`, new for each
  request. Full-page document requests (Turbo Drive visits included) keep the deterministic `nowo-ui-tabs-1`, `-2`….
  Pass `attr.id` in a fragment when you need a stable id.

## [2.88.0] - 2026-12-18

### Added

- **Tab-by-tab chevrons (2.88).** `nowo_ui_kit.theme.tabs_overflow_step: page|tab` (default `page`, unchanged) and the
  `tabs` partial option `overflow_step`. With `tab`, each chevron click (or Enter / Space) of a `scroll_buttons` row
  reveals only the next hidden or cut tab, clear of the chevron, with the browser's smooth scroll (a jump under reduced
  motion), mirrored in RTL. Press-and-hold (pointer, or Enter / Space held) keeps stepping and stops on release,
  cancel, focus loss, window blur or the end of the row. Every press (pointer, Enter, Space) steps once at once; the
  release never fires an extra step. Hover does not scroll these rows.
- **Per-request overflow mode (2.88).** Optional host port `Nowo\UiKitBundle\Theme\TabsOverflowResolverInterface`
  (`tabsOverflow(): ?string`): a `tabs` include without `overflow` uses its answer (`none`, `scroll_buttons` or `more`)
  before `theme.tabs_overflow`, so each person can choose between the chevrons and the More menu. The include option
  still wins; null or an unknown answer falls back to the theme. With a resolver the `scripts` partial always loads the
  `tabs-overflow` runtime (both modes). Twig global `nowo_ui_tabs_overflow`, read on every render (worker safe).
- The chevrons of a `scroll_buttons` row carry `aria-controls` pointing at the tab strip, which gets one id: its
  `attr.id` or slot id, else `nowo-ui-tabs-<n>` numbered per request in render order (`nowo_ui_tabs_overflow.nextStripId()`),
  so the same page renders the same markup.
- More menu (`overflow: 'more'`): Tab / Shift+Tab close the open menu at once and move on from its button.
- Demo: "Tab by tab" rows (LTR and RTL) and a "Per-request overflow mode" row on `/demo/tabs-overflow`
  (`?tabs_mode=scroll_buttons|more`), with Playwright tests.

## [2.87.1] - 2026-12-17

### Fixed

- **Target size (WCAG 2.2 SC 2.5.8).** Icon-only row actions were 31×21 CSS px, the corner tab (table mode toggle,
  filter fold) 24×22 and the toast dismiss button 17×20, so axe `target-size` could flag them in dense tables. Every
  `.nowo-ui-btn` (row actions and `.nowo-ui-btn--icon` included), `.nowo-ui-corner-tab` and `.nowo-ui-toast__dismiss`
  now has a 24×24 CSS px minimum box (`min-inline-size` / `min-height`): the glyph keeps its size, only the box grows
  (padding, centred content). Size tokens set below 24px (`--nowo-ui-control-height`, `--nowo-ui-btn-sm-size`,
  `--nowo-ui-row-action-size`, `--nowo-ui-corner-tab-*`, the `--nowo-ui-control-size-touch: 0px` opt-out) are raised
  to that floor. `--nowo-ui-corner-tab-height` defaults to `1.5rem` (was `1.375rem`). Bootstrap and Tailwind stacks
  get the same floor through the semantic classes. The more specific rules keep it too: the one-time secret actions
  (`max(24px, 1.5rem)`), the list-filter icon-only actions and, on touch screens with the opt-out, the breadcrumb `…`.
  A hidden toast dismiss button (`[hidden]`) stays hidden. The demo e2e runs axe with the `wcag22aa` tag
  (`target-size`).

## [2.87.0] - 2026-12-16

### Changed

- **KPI rows fill the full width.** `.nowo-ui-kpis` now uses `repeat(auto-fit, minmax(12rem, 1fr))` (was `auto-fill`),
  so a dashboard with few tiles no longer keeps empty tracks and the tiles stretch across the row. `.nowo-ui-cards`
  is unchanged.

### Added

- `.nowo-ui-kpis--fill` modifier: keeps the previous `auto-fill` tracks for a host that wants the old layout.

### Tests

- `KpisAutoFitCssTest` guards the `auto-fit` default and the `--fill` modifier in both shipped stylesheets.

## [2.86.1] - 2026-12-16

### Fixed

- **Empty `page/list.html.twig` renders byte-identical to 2.85 again (audit ZKL-v-1).** The `_embedded` / `_in_card`
  tags added in 2.86.0 drifted the whitespace of the default empty-list markup (24 spaces before the empty state, 12
  before `</section>`). They now use whitespace control, so a host's byte-exact HTML snapshot of an empty list (card copy
  and `empty_embedded` both off) is unchanged. Nothing renders differently with them on.

### Tests

- The empty-list scaffold is compared with a fixture rendered by the 2.85.0 templates
  (`tests/Fixtures/bc-2.85/empty_list.html`).

## [2.86.0] - 2026-12-15

### Added

- **Card primary action (CARD-PRIMARY, Beacon D-20261215-10):** `View\Action::$cardPrimary` (+ `withCardPrimary()`,
  `cardCopyAttributes()`) marks a page-header action (a list's create / add) that the page's main list card draws again
  at its top right — the same `Action` instance, so `visible` is decided once and both copies open the same dialog
  (`dialogId`, remote dialog `href`) with the same label and no-JS URL; the copy's `data-testid` / `id` get `-card`.
  `ListPage` draws it in a new header row **inside** the table card (first child of `table_wrap`, through the `table`
  partial option `card_header_html`; slot `list_card_header`, region `card-actions`, block `nowo_ui_list_card_header`; no
  title needed; an empty list gets the same card element, `data-nowo-ui-list-card`, around the row and the empty state); `DashboardPage::$primaryCard` names
  the card that gets it; the `card` partial takes `primary_actions` and draws an actions-only header when it has no
  title (`nowo-ui-card__header--actions-only`). Twig `nowo_ui_card_primary_actions(page, card = null)`. Off by default:
  host option `theme.pages.list.card_primary_action` (default `false`), per page `ListPage` / `DashboardPage::$cardPrimaryAction`.
  A Confirm on the action keeps one dialog (the copy prints only its toggle; shared mode: its own hidden form).
- **Empty state inside a card (Beacon UX audit v1.200 #20):** `empty` partial option `embedded: true` renders the empty
  state flat (slot `empty_embedded`, modifier `nowo-ui-empty--embedded`: no border, background or shadow) so a host that
  paints `empty` as a panel gets no card inside a card. The list scaffold passes `ListPage::$emptyEmbedded` ??
  `theme.pages.list.empty_embedded` (default `false`: the 2.84 markup).
- `card` partial option `actions_header: true` draws the header for `actions` / `toolbar` without a title (default
  `false`: a card without a title stays headerless).
- A card copy with a per-action Confirm renders the dialog itself, once per request, when the page header did not (new
  Twig functions `nowo_ui_confirm_dialog_mark()` / `nowo_ui_confirm_dialog_pending()`).
- Node `>=22 <25` (`engines`, `.nvmrc` 22): Node 25's built-in `localStorage` breaks happy-dom in the TS tests.
- Demo `/demo/card-primary` (list, empty / embedded empty, dashboard) and `e2e/tests/card-primary.spec.ts`.

## [2.85.0] - 2026-12-15

Planned **2.85.0** (on top of 2.84.1).

### Added

- **Priority+ tab rows: `overflow: 'more'`** (Beacon request, replaces its interim `tab_more.ts`). The `tabs` partial option
  `overflow: 'more'` (or `theme.tabs_overflow: more`, now a valid value; the optional `more_label` replaces the button's
  label) keeps the tabs on one row and moves the ones that do not fit into a trailing **More** menu button (label, hidden
  count, chevron; translation `tabs.more.label`, 7 locales). The current tab never leaves the row (the tabs before it go
  first). The menu is a native `popover` with `role="menu"`, filled with links on `beforetoggle` and emptied on close, so
  no tab link is in the page twice and there is never a second `aria-current`. WAI-ARIA keyboard: ArrowDown / Enter /
  Space open on the first item, ArrowUp on the last, arrows (wrapping), Home / End, Escape (focus back to the button),
  Tab and an outside click close it. Layout is measured once per frame (writes, one read pass, writes), on resize, DOM
  changes and loaded fonts. On phones (`(max-width: 40rem), (pointer: coarse)`) and without the Popover API the row scrolls
  sideways with the current tab in view. Same opt-in runtime `tabs-overflow`. The default overflow stays `none`: no
  change without the option.
- **Pointer-only tab hover** (Beacon request item 3): every tab hover rule (underline rows and secondary pill rows) now
  applies only under `(hover: hover)`, so a touch screen keeps no hovered tab after a tap. New tokens
  `--nowo-ui-tab-pointer-hover-text` / `--nowo-ui-tab-pointer-hover-bg` win over `--nowo-ui-tab-hover-*` and, for pill
  rows, `--nowo-ui-tab-pill-hover-bg`; `--nowo-ui-tab-pointer-hover-bg: transparent` is a text-only hover on every level.
  Unset, hover on a mouse looks as before. The runtime does not wait for the pointer to move (a resting pointer under a
  tab after a click-navigation still shows the hover, as before).
- Menu links copy an allow-list of the tab's attributes (`href`, `target`, `rel`, `hreflang`, `download`, `title`,
  `lang`, `data-turbo*`, `aria-*` except state and wiring); host controllers (`data-controller`, `data-action`, `hx-*`)
  and ids (also inside a cloned icon) never reach the clone.
- The More button has no generated ids (same output on every render, cache- and ESI-safe): the runtime wires the popover
  target and the accessible relations; the panel is named by `aria-label`. The count is followed by a visually hidden
  "hidden tabs" (`tabs.more.count`, 7 locales). Open menus are closed and emptied on `turbo:before-cache`. The
  observer and `pointermove` listener of the priority+ rows start with the first such row.
- Demo `/demo/tabs-overflow` shows the `more` rows (primary, secondary, right to left); Playwright spec
  `tabs-more.spec.ts` (1000 / 1900 / 390 px, keyboard, Escape, outside click, single `aria-current`, axe).

### Fixed

- **Priority+ rows on phones**: the scrolling fallback aligns the current tab's start (its scroll-snap point), so the
  proximity snap no longer pulls it back and leaves it cut off at 390 px.

## [2.84.1] - 2026-12-15

### Fixed

- **Tab overflow rows (`overflow: 'scroll_buttons'`): the empty tail no longer hides tabs** (Beacon report 2026-12-15).
  2.83 left an empty tail after the last tab so a whole tab could start right after the start chevron, sized only by
  that alignment and kept while the row overflowed at all: a row 21 px too wide got an 86 px tail and showed the
  chevron and the current tab alone. The tail is now set (never added to a previous one) from the scroll range without
  it, never wider than the tabs' own overflow (such a row rests at its end with only its first tab cut), recomputed on
  first sight (a Turbo snapshot's old tail goes), and dropped with the scroll position clamped whenever the row fits or
  its overflow shrinks below the tail (resize).
- **Tab overflow chevrons read as scrolling**: `aria-label` and `title` "Scroll tabs left" / "Scroll tabs right" (new
  keys `tabs.overflow.scroll_left` / `.scroll_right`, 7 locales; the runtime swaps them in right-to-left rows), and each
  button draws its own chevron instead of the start one being a mirrored copy that read as *Back*.

## [2.84.0] - 2026-12-15

### Added

- **Host header actions slot contract** (Beacon spec 284): `Nowo\UiKitBundle\HeaderSlot\HeaderActionsProviderInterface::actions(string $subjectType, string $subjectId, ?UserInterface $viewer): iterable<Action>` (autoconfigured, tag `nowo_ui_kit.header_actions_provider`), `HeaderActionsRegistry` (collects every provider, no memoisation), the Twig function `nowo_ui_header_slot_actions()` and the `header_slot` partial (renders nothing without actions; escaped; an `href` / `fallbackHref` with an unsafe scheme, a `style` / `srcdoc` attribute, a script-running URL-like attribute (`formaction`, `data-*-src`...) or `visible` false drops the action; options `slot_actions` / `slot_attr` (never the generic `actions` / `attr`, so a page's own variables cannot leak into the slot; include with `false` / `only`), given `slot_actions` go through the same filter (`nowo_ui_header_slot_filter()`); `SafeAttributes::isUrlAttribute()`; empty block `nowo_ui_header_slot_extra`). Bundles do not filter, the host decides visibility; each consuming kit owns its subject type constants. `symfony/security-core` is only suggested (viewer `null` without it). See `docs/HEADER_SLOT.md`.

### Changed

- **Cally 0.10 for the date-range peer**: the peer maps `firstDayOfWeek` `0` (Sunday) to the ISO value `7` that Cally 0.10 expects (`0` is deprecated there); the optional `cally` peer range is now `^0.10.0`. Dev tooling: lucide 1.89.0, vite 8.4.2.

## [2.83.0] - 2026-12-13

### Added

- **A reopened remote dialog is titled from the peer's own openers** (Beacon UX audit v1.200 #21): `reopenOpener()` also
  matches `a[href][data-action~="remote-form-dialog#open"]` links in the controller's scope: the one whose same-origin
  `href` equals the reopen URL (path and query), else the first with the same path (the controller may add a query such
  as `?target=`). The title is its `data-remote-form-dialog-title` (else its label) and it receives the focus back on
  close, as for an IIFE opener (`data-nowo-ui-dialog-open` + `-src`, which still wins). New exports `PEER_OPENER`,
  `reopenOpenerTitle()`; `reopenOpener(dialog, url, scope = document)`.
- **`--nowo-ui-tabs-overflow-snap`** (default `x proximity`; `none` opts out) and a `--nowo-ui-tabs-overflow-tail` custom
  property (set by the runtime, never by a host): see Changed.

### Changed

- **MUX-04 touch targets cover kebab / popover menus and the breadcrumb ellipsis** (UX audit v1.200 #24 / #35): under
  `@media (pointer: coarse)` the items of `.nowo-ui-kebab__item` are at least `--nowo-ui-control-size-touch` (44px) tall
  (same text size, a flex row centres the label), and `.nowo-ui-kebab__summary` (the kebab / header-context actions
  toggle) and `.nowo-ui-header-crumbs__more` keep their box (a 2rem header row keeps its height) and get an invisible
  `::after` hit area of the token's size. The breadcrumb ellipsis sits in rows that clip their overflow, so it grows a
  real box instead: `.nowo-ui-header-crumbs__more` and BreadcrumbKit's `.breadcrumb-collapse__toggle` (inside
  `.nowo-ui-breadcrumbs[data-nowo-ui-breadcrumbs="kit"]`) get the token as `min-height` / `min-width`; the header row may
  grow by a few pixels on touch. `.nowo-ui-menu__item` is lifted to the token's height too.
  `--nowo-ui-control-size-touch: 0px` drops every minimum size and hit area (kebab items stay flex rows with centred text, which looks the same as before).
- **Tab overflow rows rest on whole tabs** (UX audit v1.200 #14): the strip has `scroll-snap-type: inline proximity` and its
  tabs `scroll-snap-align: start` (with the existing `scroll-padding-inline`), so a swipe settles with a tab starting
  right after the start chevron; the runtime's own scrolls follow: showing the current tab on load nudges the row to a
  tab boundary (when the last tab is current and the row has no room left, it leaves an empty tail after it through the
  `--nowo-ui-tabs-overflow-tail` custom property, dropped again once the row fits), and a chevron pages by whole tabs
  (the first tab cut or hidden on that side becomes the first / last visible one) instead of 85 % of the width; paging to
  the end leaves the same tail when the row has no room left, so the last page does not leave half a tab under the
  start chevron either. The tail spacer is only rendered while a tail is set (`data-nowo-ui-tabs-overflow-tail`). The
  whole-tab nudge and paging have no opt-out of their own (only the snap has one). A row
  whose tabs cannot be measured still pages one visible width. Opt out of the snap with
  `--nowo-ui-tabs-overflow-snap: none`.

## [2.82.0] - 2026-12-03

### Added

- **`remote_dialog.direct_get.routes.<route>.pages`** (Beacon request 2026-12-02, D-20261202-14): a direct-GET entry
  whose owning page depends on the record lists the owning pages it may land on (`pages: [issue_show, monitor_show]`,
  instead of `page`) and a `page_resolver` (required) chooses one per record. The resolver's route must be one of the
  list, else no redirect (the same answer as "no page link"). `page` and `pages` are exclusive; at most 32 distinct
  route names. Each listed page is checked like `page` when the cache is warmed, and a listed page that is itself a
  marked route fails the build. The route is in the reopen safe list of every listed page for its dialog id
  (`RemoteDialogContent::ownerPages()`, `RemoteDialogContentMap::routesOf()`).
- **List query values on the reopen**: a direct GET of a marked route with `tags[]=a&tags[]=b` is now redirected and
  reopened with the list (before: no redirect, the route kept its own page). One level of scalars only (a map, a deeper
  nesting or an empty list still cancels the redirect), each item ≤ 512 characters and counted in the bound of 32
  values. On the owning page a list is accepted only when the router puts it in the dialog URL's query string (a crafted
  list for a path variable prints no target).

## [2.81.0] - 2026-12-02

Target: **2.81.0**.

### Added

- The form scaffolds render **form-level errors** (Beacon request 2/12, from ApiStudio): `form.vars.errors` of the root
  form (`$form->addError()`, the CSRF error, errors bubbled from children with `error_bubbling`) were printed by no
  scaffold. `page/form.html.twig`, the settings `section_form` and the wizard `wizard_form` now print them above the
  fields in the `form_errors` slot (`<div id="<form id>_root_errors" role="alert" data-nowo-ui-region="form-errors">`
  around `form_errors(form)`; the `<form>` gets `aria-describedby` on it). New internal include
  `partials/_form_root_errors.html.twig`. Forms without root errors render byte for byte as in 2.80.
- `rootErrors` (default `true`) on `FormPage`, `SettingsSection` and `WizardPage`, as on `AuthPage`: `false` skips the
  box when the host prints `form_errors(form)` itself. Not rendered twice by default: the box lives in the default
  `nowo_ui_form_body` block / the `section_form` and `wizard_form` partials, so a host override of those replaces it.
  See [USAGE.md](USAGE.md#form-level-errors-in-the-form-scaffolds-281).

## [2.80.0] - 2026-12-01

Target: **2.80.0**.

### Added

- Opt-in overflow handling for the `tabs` partial (Beacon request): `overflow: 'scroll_buttons'` on the partial, or
  `nowo_ui_kit.theme.tabs_overflow: scroll_buttons` (new enum, default `none`) for every tab row (both levels, the page
  header area nav included). The tabs stay on one row that scrolls sideways (scrollbar hidden, swipe kept) inside
  `.nowo-ui-tabs-overflow`; a chevron `<button type="button">` on each side ("Previous tabs" / "More tabs", keys
  `tabs.overflow.previous` / `tabs.overflow.next` in the 7 locales) and an edge fade show only while tabs are hidden on
  that side. Hover scrolls continuously and stops at the end; click / Enter / Space pages by about one visible width;
  a focused tab and the current tab are scrolled into view; reduced motion jumps instead of scrolling smoothly. The
  buttons are rendered `hidden` over the row's edges (showing them never moves the tabs). New opt-in runtime `tabs-overflow`
  (`js/nowo-ui-tabs-overflow.js`, appended by the `scripts` partial with the theme option), new tokens
  `--nowo-ui-tabs-overflow-*`, `Theme::tabsOverflow()` / `Theme::TABS_OVERFLOWS`. Without the option the markup is
  byte-identical to 2.79 (fixture `tests/Fixtures/bc-2.79`). See [USAGE.md](USAGE.md#tab-overflow-buttons-280).
- Demo: `/demo/tabs-overflow` (many tabs at both levels, Bootstrap and the icon tab styles) and its Playwright e2e.

### Changed (internal)

- The reduced-motion check (`data-motion` on `<html>` / `<body>`, then `prefers-reduced-motion`) moved from
  `nowo-ui-edge-tabs.ts` to the shared `nowo-ui-motion-core.ts`, used by both `edge-tabs` and the new `tabs-overflow`
  runtime. `nowo-ui-edge-tabs.ts` still exports `reducedMotion()`; the built `js/nowo-ui-edge-tabs.js` behaves the same.

### Documentation

- Spec Kit code inventory re-audited at 479/479 source files up to 2.79.0 (`View/PaginationRequest.php` mapped).

### Changed

- Demo: Symfony 8.2.

## [2.79.0] - 2026-11-28

### Changed

- PHP 8.6: `composer.json` allows PHP below 8.7 (was below 8.6). CI adds a forward-compatibility workflow with a
  PHP 8.6 cell and a Symfony 8.2 cell (both stable, no allowed failures).
- **BC break (test support only):** `Nowo\UiKitBundle\Test\StubHost::NAMESPACE` is renamed `TWIG_NAMESPACE`: PHP 8.6
  deprecates `namespace` as a class constant name, and the declaration alone triggers the deprecation in every suite
  that loads `PageContractTestCase`.

## [2.78.0] - 2026-11-28

### Fixed

- Remote form dialog (IIFE runtime and `remote-form-dialog` peer): a save answered with `204` + `X-Nowo-Redirect` to the current page with another hash only (for example `/x/access#browser-keys` while on `/x/access`) now reloads the page at that hash. `location.assign()` only scrolled there, so the saved row did not show. Same origin, path and query with a hash in the target: the hash is set with `history.replaceState()` and the page reloads (when `replaceState()` throws, for example with throttled history or in a sandboxed document, the page still reloads at its current URL). Every other target still goes through `assign()`, and the cancelable `saved` event is unchanged. Hosts can drop their own reload-on-`saved` workaround. See [USAGE.md](USAGE.md#remote-form-dialog-228).
- Remote form dialog: the clicked submit button's `name=value` (for example `name=reset`) is sent again. The dialog disabled its buttons before it built the `FormData`, so a disabled submitter was left out. The entry list is now built first (`new FormData(form, submitter)`, with a manual append where the second argument is unsupported), and the buttons are disabled after that. The submitter's `formaction`, `formmethod` and `formenctype` still win. Hosts can drop their own `formaction` / hidden-field workarounds.
- `scripts` partial: a `script_names` list that holds `dialog` (the runtime of the remote form dialog, whose fragments use `data-confirm`) but not `confirm` now gets `confirm` appended, once. Pages no longer need to add `confirm` by hand next to the remote dialog. The default list already holds both, so its output is byte-identical; only explicit lists with `dialog` and without `confirm` print one more `<script>`.
- Menu a11y (`menu` partial with `menu_semantics: 'menu'`): Action entries rendered through the `action` partial now carry `role="menuitem" tabindex="-1"` in the markup, like the menu's links and buttons, and a POST Action's `<form>` carries `role="none"`. Before, only `nowo-ui-popover.js` set these roles at run time. The arrow-key roving already includes these submit buttons. New `action` partial option `menu_role`, and `form_attr` on the internal `_action_post`. **Output change:** only menus with `menu_semantics: 'menu'` change; the default (`null`) and `disclosure` are byte-identical.

### Changed

- `user_menu` logout button (`_user_menu_logout_form` and the deprecated `_user_menu_logout_legacy`): the inline `style="width:100%;text-align:left;border:0;background:transparent;cursor:pointer;font:inherit;"` is replaced by the kit class `nowo-ui-user-menu__logout-button` in `nowo-ui.css` / `nowo-ui.unlayered.css`, so a CSP `style-src` without `'unsafe-inline'` keeps the look. **Output change:** the button's `class` gains `nowo-ui-user-menu__logout-button` and loses the `style` attribute. The class uses `inline-size: 100%` and `text-align: start` (correct in right-to-left locales), and the button now shows the same hover background as the other user-menu links.

## [2.77.0] - 2026-11-27

### Added

- Keyset cursors for the `infinite` / `responsive` pagination modes: `View\Pagination::withNextQuery(array $query, ?array $cursorParams = null)` (and the `next_query` / `cursor_params` partial variables) merges query parameters such as `['after' => $cursor]` only into the next URL (`data-nowo-ui-pagination-next` and the pager's Next link), built server-side by the router. The `list-pagination` peer drops the cursor parameters (`data-nowo-ui-pagination-cursor-params`, default the next-query keys) from the address it writes with `history.replaceState`, so a reload or a shared link lands on `?page=N`. The next-query and cursor names are removed from every other link (Previous, page numbers, per page), so a full-page Next never leaves a stale cursor on them. The cursor is opaque to the kit: hosts must sign or validate it. See [USAGE.md](USAGE.md#keyset-cursors-with-infinite-scroll-277).
- `View\PaginationRequest::isLoadMore($request)`: true for the peer's "Load more" fetches (`X-Nowo-Ui-Pagination: 1`), so hosts can skip the row count; `PaginationRequest::vary($response)` adds `Vary: X-Nowo-Ui-Pagination` for responses that branch on it; `Pagination::progressiveFetch()` / `withoutTotal(bool $hasNext)` build a pagination without a total (`totalKnown` false): "Showing x–y" without "of N" (new key `pagination.showing_range`, 7 locales), Previous / Next only, and the next URL while a next page exists. The peer hides the stale "of N" line when a response has none.
- Without the new options the pagination markup is byte-identical to 2.76 (fixtures `tests/Fixtures/bc-2.76`), so hosts need no action.

## [2.76.0] - 2026-11-27

### Added

- `partials/_edge_tab.html.twig` (button variant): the tab's inner markup is now a Twig `content` block (override it with `embed`) and a `content` variable (trusted markup, for `include`) replaces the icon span; the new `wrap` option (default true) set to false prints the button alone, without the positioned `.nowo-ui-edge-tab` slot (`class` and `testid` then go on the button). Classes, `title` / `aria-label`, `pinned` and `attr` are kept and the default output is byte-identical, so hosts need no action. See [USAGE.md](USAGE.md#page-edge-tab-and-route-links).

## [2.75.0] - 2026-11-27

### Added

- Dates for people: `Nowo\UiKitBundle\Date\DateFormatterInterface::format(DateTimeInterface $date, string $kind = 'datetime', bool $zone = false): string` with the kinds `date`, `datetime`, `datetime_seconds`, `time` and `month` (`KINDS`; any other kind throws `InvalidArgumentException`). The default `IsoDateFormatter` (service `nowo_ui_kit.date_formatter`, aliased to the interface) keeps the fixed ISO-style output (`Y-m-d`, `Y-m-d H:i`, `Y-m-d H:i:s`, `H:i`, `Y-m`, plus ` T` with `$zone`), so nothing changes until a host aliases the interface to its own formatter. Day kinds are printed in the zone of the value (a calendar day keeps its day). New Twig filters `nowo_date(kind, zone)` (text) and `nowo_time_tag(kind, zone, attributes)` (`<time datetime="ISO-8601" title="…">text</time>`, every value escaped, `data-no-relative` on day kinds), which read values like `|date` (a date object, an int, float or digit-string timestamp, a date string) and print nothing for null or ''. The time kinds are moved to Twig's time zone; the day kinds never move a date object, so a calendar day keeps its day for readers west of UTC. `nowo_time_tag` attributes are compared lower-case and refuse event handlers (`on*`), `style`, URL attributes, the tag's own attributes, duplicates and non-scalar values (`InvalidArgumentException`). The demo shows both filters on the catalogue's data display page. Stateless, safe in worker mode. See [USAGE.md](USAGE.md#dates-for-people-275).

## [2.74.1] - 2026-11-25

### Changed

- Demo and screenshots moved to the shared demo shell: the demo opens on the component catalogue (`/` redirects there; the kitchen sink moved to `/kitchen-sink` in the Shell lab), the admin catalogue pages and the Stimulus dialogs showcase no longer pick up the host-theme (Acme) classes, and the README shows the catalogue on the nowo-tech demo platform shell. Every README / docs screenshot is regenerated without the Symfony debug toolbar; 13 unreferenced sidebar screenshots are removed.

### Fixed

- Demo platform shell: the pagination per-page select (table card footer) uses the platform input border (3:1 or more), like the other fields.
- List filters, "More filters" panel: its rows stack label above control and the control fills the grid track like the main row (they sat side by side at the control's intrinsic width in the default theme); `lg` / `full` widths span there too.
- List filters: the search input, selects and date fields share one height (`--nowo-ui-filter-control-height`, default `--nowo-ui-control-height`), with zero specificity so a host that sizes its fields wins.
- `toolbar` / page header: `flex-direction: row` is explicit, so a toolbar that is also a dialog form (CrmKit HubSpot "Replace key" / "Disconnect") keeps its actions inline and wrapping instead of stacking at 390px.

## [2.74.0] - 2026-11-24

### Added

- Remote dialog content opened directly, owning page parameters (Beacon request, follow-up of D-20261124-05): a `remote_dialog.direct_get.routes` entry can now give `page_parameters` as a map `{pageParam: dialogParam}` (the list form, copied by identical name, is unchanged), fixed `page_defaults` (`{section: access}`) and a `page_resolver` service implementing the new `Nowo\UiKitBundle\Dialog\RemoteDialogPageResolverInterface` for page parameters that come from the record. The resolver runs only for a direct GET the listener converts, after the controller's access check answered `200`; `null`, an exception (logged with the route and exception class only), another route or a value that cannot be carried make no redirect, exactly as when the page link cannot be generated (no existence oracle). The configuration refuses a parameter both mapped and defaulted, invalid names or values and a page parameter named like the reopen query parameter; a compiler pass checks the resolver service; a non-optional cache warmer checks entries that use the new options against the route collection when the container is built (unknown route or parameter, missing required page parameter, default against a requirement). Entries without the new options get no new service and behave exactly as in 2.73. After the 2.74 security audit (ZBD, Pass-Low): the resolver runs only when the request's controller ran without an exception (new internal `RemoteDialogControllerRanListener`, marked on `kernel.controller_arguments` after `#[IsGranted]`, cleared on `kernel.exception`) and never for a `StreamedResponse`, so a `200` from an entry point or interstitial never reaches it (L1); the docs state that a resolver must still check access to the record itself (L1) and that `cache:warmup` in CI is the real gate for mapping errors, as the warmer only fails the first boot after a container dump (L2); resolver keys named like the reopen `query_parameter` or `_fragment` make no redirect, like the configuration (`RemoteDialogContentMap::isReservedPageParameter()`, I1). New `RemoteDialogContent::pageParameterMap()` / `usesPageMapping()`, `$pageDefaults` / `$pageResolver` constructor arguments, `RemoteDialogContentMap::reopenClash()` / `resolvers()` / `mappedEntries()`.

### Changed

- Dev lock: `twig/twig` 3.31.0 → 3.31.1 (Twig sandbox advisories of 2026-11-24; audit ZBD-I5). The runtime constraint `^3.8` is unchanged, so hosts resolve 3.31.1 themselves.
- CI (not shipped): the Dependabot asset rebuild (`.github/workflows/dependabot-assets.yml`, was `dependabot.yml`) is split into a read-only build job (no persisted credentials, `pnpm install --frozen-lockfile --ignore-scripts`) and a commit job, the only one with write access, that never installs or builds: it accepts only regular files under the asset paths from the build artifact, commits them and dispatches `ci.yml` (now `workflow_dispatch`-able) so the required checks run on the rebuilt head (audits ZAWD-M1, ZAWD-L2). It now runs on Dependabot npm branches only.
- Demo (not shipped): `demo/symfony8` drops its `HotReloadCspNonceBridge` subscriber and the `csp_nonce_request_attribute` setting. HotReloadBundle 1.8 reuses the Web Profiler's response `script-src` nonce for the scripts it injects, so the demo requires `nowo-tech/hot-reload-bundle` ^1.8 (lock 1.8.0). The CSP-asserting e2e pages stay violation-free. Demo only, no bundle change.

## [2.73.0] - 2026-11-24

### Added

- Remote dialog content opened directly (Beacon D-20261124-05): `nowo_ui_kit.remote_dialog.direct_get` marks routes whose answer is loaded into a remote form dialog, each with its owning page route and dialog id (opt-in per route, empty by default; kits prepend their own). A top-level navigation to such a route (`Sec-Fetch-Mode: navigate`, no `X-Nowo-Dialog` header; not a link of the same origin, which keeps the no-JS page unless `redirect_same_origin`) answered `200` HTML is redirected (`302`) to the owning page with a reopen query (`_dialog[route]` + `_dialog[params]`), and the page opens the dialog on that route. The redirect runs on `kernel.response`, after the firewall and the controller's own access check, so denied requests keep their `403` / `404`; POSTs, `422` re-renders, dialog fetches and unmarked routes are unchanged. On the owning page the `remote_form_dialog` partial prints the dialog's safe list and the target the router generated again (`nowo_ui_remote_dialog_reopen_attrs()`); both runtimes open it only for a safe-listed route and a same-origin path, then drop the parameter with `history.replaceState`. New value objects `RemoteDialogContent` and `RemoteDialogContentMap`, internal services `RemoteDialogReopen` and `RemoteDialogDirectGetListener` (configured, not called); new module `nowo-ui-remote-dialog-reopen.ts`. `RemoteFormSession::open()` takes an optional `{followOnLoadError}` (a reopened dialog shows its alert instead of following the URL).

- `remote_dialog.direct_get` after the 2.73 security audit (SHIP, Lows folded in): an owning page that is itself a marked route fails the container build (no `a → b → a` redirect loop, L3); the redirect is not made when a route parameter or query value cannot be carried whole (nested, over 512 characters, more than 32 values), like the owning page's own check (L5); a host entry replaces a kit's entry for the same route whole, and `routes.<route>: false` (or `{enabled: false}`) unmarks a kit route (I8). USAGE and SECURITY state the rules for marked routes: safe GETs only (L1), the controller runs twice on a direct GET (L2), never ESI-include one (L4), and `redirect_same_origin: true` to keep the dialog after a login hop (I7).

### Changed

- PHP-CS-Fixer also covers the demo PHP (REQ-CS-009), except the Flex-managed `config/bundles.php` and `config/reference.php`.

## [2.72.0] - 2026-11-24

### Fixed

- `announceScript()` (console banner) no longer reads or writes the page global `window.__nowoScriptBanners` unguarded: page HTML can clobber it (DOM named access), and under a strict or ESM build the write would throw and stop every UiKit runtime that loads. A module-scope set is the fallback, the global is only trusted when it is a plain object, and every access is wrapped in `try/catch` (audit ZAI-A1). Once-per-page output is unchanged.

## [2.71.0] - 2026-11-23

### Documentation

- UPGRADING "To 2.70.0": a group confirm dialog moved to `<body>` loses ancestor-scoped CSS and theme wrappers;
  how to target it instead (audit ZAF-R-I2).

### Added

- **Console**: each shipped script (`nowo-ui-<name>.js`, every one except the inlined pre-paint `nowo-ui-theme-boot.js`; a script loaded twice logs once) logs one line on load, `📦 [ui-kit/<name>] script loaded, build: 2026-11-23 14:05 UTC`, with the house `createBundleLogger`. The build time is read from the committed `build-info.json` (`{sourceHash, builtAt}`): it is reused while the sources are unchanged and renewed only when they change, so rebuilding unchanged sources never rewrites the committed assets (no wall-clock stamp, no user data). Quiet switch: `<html data-nowo-console="quiet">` or `globalThis.NOWO_CONSOLE = 'quiet'` prints nothing; the default is unchanged.

## [2.70.0] - 2026-11-23

### Added

- **Stimulus runtime for the on-demand dialogs** (Beacon v1.173 per-row dialogs). New `nowo_ui_kit.dialogs.runtime`
  (`iife` default | `stimulus`; Twig global `nowo_ui_kit_dialogs_runtime`) and a per-component `runtime` option
  (`stimulus: true` on `confirm_dialog`): with `stimulus` the `remote_form_dialog` shell, `confirm_dialog` with
  `dialog_src` and the shared confirm dialog (`confirm_shared` partial, `table_confirm: shared`, the `table` option
  `runtime`) carry the Stimulus peers, so pages that load only the peers (no `js/nowo-ui-dialog.js` /
  `js/nowo-ui-confirm.js`) work. The openers, toggles and row forms keep their markup; the shells keep the IIFE
  attributes and add the peer ones. Same protocol in both runtimes (one shared core): `X-Nowo-Dialog` GET fragment,
  `422` re-rendered in place, `204` + `X-Nowo-Redirect` (same-origin path), `204` + `X-Nowo-Dialog-Location` steps,
  shared confirm bound to the row's own hidden POST form (target + CSRF).
- `remote-form-dialog` peer: **delegated mode** (`data-remote-form-dialog-delegate-value="true"`, controller on the
  `<dialog>`): opens from any opener of the page with the IIFE attributes (`data-nowo-ui-dialog-open` / `-src` /
  `-form`, e.g. many rows sharing one shell), reads unset values from the dialog's `data-nowo-ui-remote-form-*`
  settings and also dispatches the `nowo-ui:remote-form:*` events. In every mode it now closes on
  `[data-nowo-ui-dialog-close]` (the partial's ×) itself.
- New Stimulus peer **`confirm-shared`** (`stimulus-peers/confirm_shared_controller.ts`) for the shared confirm dialog
  (and any kit confirm dialog with an id): fill from the row toggle, `form="…"` binding, type-to-confirm, safe first
  focus, focus return.
- **Both runtimes on one page**: a peer claims its dialog when it connects (`data-nowo-ui-runtime-owner="stimulus"`,
  set by script) and the IIFE runtimes leave a claimed dialog alone (openers, close buttons, backdrop, `close` event),
  so loading `js/nowo-ui-dialog.js` / `js/nowo-ui-confirm.js` next to the peers never handles a click twice nor posts a
  form twice; before the peers connect, or without them, the IIFE runtimes drive the same markup. A second copy of
  either script binds nothing (window-level guard). Two remote form sessions bound to one dialog: only the one that
  opened it last handles submit / close.
- `confirm-submit` peer: **title and button labels** — `data-confirm-submit-title-value` / `data-confirm-title`
  (dialog heading, the message becomes the body), `data-confirm-submit-confirm-label-value` / `data-confirm-label` and
  `data-confirm-submit-cancel-label-value` / `data-confirm-cancel-label`; native mode asks "title, blank line,
  message". Without them nothing changes. The IIFE fail-closed fallback of `nowo-ui-confirm.js` asks the title too.
  Helpers `confirmTexts()` / `nativeQuestion()` in `ask_confirm.ts`.
- **Shared confirm dialog for menus and row actions outside the `table` partial** (opt-in per partial):
  `row_actions` / `menu` / `action` accept `confirm_shared: true` (group `nowo-ui-menu-confirm`), a group id string, or
  `confirm_group: '<id>'` (+ `confirm_row`, `runtime`): every Confirm action of the group opens ONE `confirm_shared`
  dialog, rendered once per request and group (after the first menu, never inside its panel) and moved by both
  runtimes to the end of `<body>` (`data-nowo-confirm-portal`), one per id (a fragment's duplicate is dropped). Each
  row keeps a hidden POST form with its own CSRF token (form id `<confirmId>-form-<10 chars of confirmKey>-<row>`).
  Twig functions `nowo_ui_confirm_group()`, `nowo_ui_confirm_shared_once()` (ids kept on the main request: worker
  safe), `nowo_ui_dialogs_runtime()`.
- Demo `/kit/stimulus-dialogs/{stimulus,iife,both}` and its Playwright e2e (Stimulus-only page, IIFE page, both
  runtimes: the shared confirm posts the clicked row's target and token, one request per open, one POST per submit).

### Changed

- **`nowo_ui_kit.table_confirm: shared` now also covers Confirm actions outside the `table` partial.** With it, every
  Confirm action rendered by `row_actions`, `menu` or `action` without `confirm_external` — row kebabs, button
  clusters, the page-header actions (Delete in `header_actions` / the "more" menu) — opens the shared group dialog
  `nowo-ui-menu-confirm` instead of its own per-action dialog. The markup changes (toggle with `data-nowo-confirm-*`,
  hidden row form, one `<dialog>` per page). With `table_confirm: per_row` (the default) nothing changes. Opt out per
  partial with `confirm_shared: false`; see UPGRADING.
- `remote-form-dialog` peer (2.28 ancestor mode): it now closes the dialog on `[data-nowo-ui-dialog-close]` itself and
  marks its dialog `data-nowo-ui-runtime-owner="stimulus"` while connected, so `js/nowo-ui-dialog.js` leaves it alone.
- `RemoteFormSession`: the "last opener" registry lives on `window` (`Symbol.for('nowo-ui.remote-form.active')`, shared
  by every bundled copy), a closed dialog has no active session, a submit another handler already prevented is not
  posted, and the IIFE runtime's session stands aside while a peer owns the dialog (audit ZAF-M1: no double POST when
  `js/nowo-ui-dialog.js` and the peers are both loaded).
- Dev: Igor 0.11 (REQ-CS-008) — `RemoteDialogRedirectEvent::$request` is a per-dispatch event, never a shared service; documented `@igor-ignore` (false positive). `igor-php/igor-php` accepts `^0.11.0` (supersedes #151).

## [2.69.0] - 2026-11-23

### Added

- **One-time secret** (theme partial `secret_once`, opt-in runtime `secret-once`, owner decision 2026-11-23 for the
  ApiToken "new token" page): the secret is printed exactly once, as the escaped text of the value element — no
  `data-*` attribute, hidden input, `title`, `aria-label` or second text node, and the runtime makes no copy (Clipboard
  API from the node; the `execCommand` fallback is fed by a `copy` listener, no temporary `<textarea>`). Without
  JavaScript it is plain selectable text; with it, it starts masked (CSS `display: none` by state, static bullet
  mask), a toggle button (`aria-pressed`) reveals it, Copy announces the result in a `role="status"` region.
  `clear_on_hide` / `clear_after` wipe the text in place and disable the controls (`aria-disabled`); by default
  (`wipe_on_leave`, audit ZAB S3-L1) it is also wiped when its enclosing `<dialog>` closes and on `pagehide`, so it
  never comes back from the back/forward cache, nor stays in a Turbo snapshot (`turbo:before-cache`). Roots inserted
  later (remote dialog fragments, Turbo frames) are upgraded by a `MutationObserver` / `nowo-ui:dialog-loaded`; the
  listeners are bound once per window. Hosts must send the page and its fragments with `Cache-Control: no-store`. Strings in the 7 locales, light / dark tokens, no inline style or
  script. Demo on `/catalogue/admin/data-display`; Vitest, PHPUnit page contract and Playwright (the secret counted in
  `document.documentElement.outerHTML`: 1 before and after reveal / copy, 0 once cleared) tests. The
  `temporary-reveal` Stimulus peer is unchanged.

## [2.68.0] - 2026-11-23

### Added

- `confirm_dialog` on demand: `dialog_src: path(…)` renders only the opener, a real link to that URL (it works without JavaScript), and an empty `remote_form_dialog` shell; the body is fetched when the dialog opens through the existing remote form dialog runtime (`X-Nowo-Dialog: 1`, `aria-busy` while loading, `422` re-rendered in place, `204` + `X-Nowo-Redirect` followed, a failed load follows the link or shows the load error). The `form` / `body` / `footer` blocks are not rendered, so a listing no longer builds a hidden form per row. `dialog_shell: false` renders only the opener (many rows share one shell rendered once with `only_dialog: true, dialog_shell: true` and the same `dialog_id`), and a custom `trigger` block gets `dialog_opener_href` / `dialog_opener_attr`. A `javascript:` / `vbscript:` / `data:` / `blob:` `dialog_src` prints a disabled opener (SafeHref, as `back_link` and `tree`). Only a non-empty string turns the mode on: without `dialog_src` (or with `null` / `''` / `false`, a number or an object) the markup is byte-identical to 2.67.0. See `docs/USAGE.md#confirm-dialog` ("On demand") for the host migration, and `docs/PAGE_CONTRACT.md#dialogs` for the on-demand rule.
- One shared confirm dialog per table (opt-in): `nowo_ui_kit.table_confirm: shared`, or the `table` partial option `confirm_shared: true` (id `confirm_shared_id`, default `nowo-ui-table-confirm`). Row actions with a `View\Confirm` then print only their toggle (the dialog content as `data-nowo-confirm-*` attributes) and a hidden POST form with their target and CSRF token; the table prints one `confirm_shared` dialog that `nowo-ui-confirm.js` fills with `textContent` when it opens (title, message in the body or header, confirm / cancel labels, variant, size, type-to-confirm) and whose confirm button submits the row form through `form="…"`. Same accessible structure as the per-row dialog (native modal, `aria-labelledby`, ×, Cancel focused first for a danger action, focus back to the row toggle) and the same no-JavaScript behaviour (a `type="button"` toggle, `Action::fallbackHref` `<noscript>` link). A 50-row list with an edit and a delete action per row: 50 dialogs → 1, 173,777 → 130,471 bytes. New partial `confirm_shared`; `row_actions` / `menu` / `action` option `confirm_shared`; `fillSharedConfirm()` in `nowo-ui-confirm.ts`. See `docs/PAGE_CONTRACT.md#view-models` and `docs/UPGRADING.md`.

### Deprecated

- One confirm dialog per table row (`nowo_ui_kit.table_confirm: per_row`, the 2.x default). It stays the default and byte-identical in 2.x; `shared` becomes the default in 3.0.

## [2.67.0] - 2026-11-23

### Added

- Layout block `nowo_ui_after_page_header`: an empty slot right after `nowo_ui_page_header` (before the flashes and `nowo_ui_content`) in `layout/admin`, `layout/guest`, `layout/status`, `demo_platform/layout` and the host bridge `nowo_ui_bridge_body`, so a host shell can place a bar below the page title. Empty by default, the rendered HTML is byte-identical to before. See `docs/PAGE_CONTRACT.md#the-nowo_ui_after_page_header-slot`.

### Changed

- CI: new `release-gates` job runs the `make release-check` gates that CI did not run (`rector-dry`, `validate-phpdoc`, `validate-translations`, `check-twig-extra`) on full-mode PRs and on every push, one check per gate, through the repo's own Makefile targets; a gate the Makefile does not define is skipped with a notice. Light mode does not run them. Not a required check. See `docs/GITHUB_CI.md#release-gates-in-full-mode`.
- `docs/images/demo/`: 39 of the 42 published demo screenshots regenerated from the current demo (the shell and host-theme pages after the demo platform shell and the 2.66 form actions order); `page-contract-form`, `page-contract-settings` and `page-contract-wizard` keep their earlier captures until the host-theme form field layout is fixed.

### Fixed

- `CookieListingPreferenceStore::load()` now has a PHPDoc description and its `@return` array shape, so `make validate-phpdoc` passes.
- `docs/UPGRADING.md`: the duplicated "To 2.61.0" and "To 2.6.0" sections are merged into one each, keeping all their text.
- Form theme `@NowoUiKit/form/nowo_ui_layout.html.twig` without a CSS framework (`custom`, `none`, and the default theme): a
  row's label now sits above its control instead of on the same line, and a money / percent field shows its symbol in
  an input group (`nowo-ui-input-group`, addon `nowo-ui-input-group__addon`) instead of as bare text between the label
  and the input. Every row of the theme now carries `nowo-ui-form-row` (checkbox / radio rows already did), and
  `nowo-ui.css` makes the label of a text, select or textarea row a block as wide as its text, `--nowo-ui-form-label-gap`
  above the control (zero specificity, so a host row or label class still wins). The kit never stacked these rows on
  its own: Bootstrap's `.form-control` (a block) did. It showed when 29ce390 (#132, 2.62.0, "every UiKit showcase on the
  demo platform shell") moved the demo from Bootstrap and `bootstrap_5_layout` to this theme with no framework: the
  host-theme form, settings and wizard pages printed "Customer" against its field, "Total€" with no group and selects
  inline. The `/page-contract/default/…` default-theme pages had the same inline rows before. Regression check:
  label / control geometry in `demo/symfony8/e2e/tests/page-contract.spec.ts`.

## [2.66.1] - 2026-11-22

### Changed

- **Form actions order: `primary_first` is the default again** (owner decision 2026-11-22). The 2.66.0 change of the
  `nowo_ui_kit.theme.form_actions_order` default to `cancel_first` (UX-017) is reverted: the form scaffold
  (`page/form.html.twig`) and the `form_actions` partial put the primary first, then Cancel, as in 2.65.
  `cancel_first` stays as an opt-in (`form_actions_order: cancel_first`). With the default and no override of the
  `form_actions` partial, the form scaffold prints the 2.65 actions row byte for byte (no `data-nowo-ui-form-actions`
  / `data-nowo-ui-form-cancel` markers; `tests/Fixtures/bc-2.42/page_form.html` restored); with `cancel_first`, or a
  host / bundle override of the partial, it renders the row through the partial.
- Dialog, confirm and wizard anatomies keep Cancel / Back first, as before 2.66: a `form_actions` row whose Cancel
  closes the UiKit dialog (`cancel_dialog`, or `data-nowo-ui-dialog-close` in `cancel_attrs` on a `cancel_href` link)
  defaults to `cancel_first` whatever the theme says; the partial option `order` still wins. Only page form rows follow
  the option.
- Page contract test kit: the opt-in order test (`formActionsOrderChecked()`) is now
  `testPageFormActionsFollowTheConfiguredOrder` (was `testPageFormActionsPutCancelFirst`) and checks the **configured**
  order with the new `assertFormActionsOrder(RenderedPage $page, ?string $order = null)`: page form rows in the stub
  theme's order, dialog / confirm / wizard rows Cancel first. New hook `formActionsOrder(): ?string` (null = the UiKit
  default; return `cancel_first` to render and check the pages as a cancel-first host), `configuredFormActionsOrder()`
  and `RenderedPage::formActionsRowAnatomies()` (`dialog` / `confirm` / `wizard` / `form`). `assertFormActionsCancelFirst()`
  is unchanged. The DOM order stays the visual and focus order (Chrome Modern Web Guidance `forms` /
  `accessibility`: no CSS reordering; Cancel is never a submit button).

## [2.66.0] - 2026-11-22

### Added

- **Form actions partial** (`partials/_form_actions.html.twig`, theme partial `form_actions`, UX-017): one actions row
  for every form — Cancel (secondary) first, then the secondary actions (`extra_actions`), then the primary last, on the
  right, the order of the dialog footers, the full-page confirm and the wizard. Cancel is a link (`cancel_href`) or a
  `type="button"` button closing the UiKit dialog (`cancel_dialog`), marked `data-nowo-ui-form-cancel`; options
  `submit_label`, `submit_attrs`, `submit`, `cancel_label`, `cancel_attrs`, `order`. The DOM order is the visual and
  the focus order (no CSS `order` / `row-reverse`); on a phone the row wraps in that order, the primary stays last.
- `nowo_ui_kit.theme.form_actions_order` (`cancel_first` default, `primary_first`) and `Theme::formActionsOrder()` /
  `Theme::FORM_ACTIONS_ORDERS`.
- Page contract test kit: `RenderedPage::formActionsRows()`, `assertFormActionsCancelFirst()` and the opt-in test
  `testPageFormActionsPutCancelFirst` (`formActionsOrderChecked()`, default false): fails a form actions row whose
  primary comes before Cancel.

### Changed

- **Form scaffold order** (`page/form.html.twig`): the submit / cancel row renders through the `form_actions` partial,
  so **Cancel now comes first and the primary second** (2.65: primary first, then Cancel). The Cancel link gains
  `data-nowo-ui-form-cancel` and the row `data-nowo-ui-form-actions="cancel_first"`; labels, slots and classes are
  unchanged. Hosts that want the old order set `nowo_ui_kit.theme.form_actions_order: primary_first`. Tests that match
  the exact Cancel markup or rely on the button position need updating.
- Demo: the remote form dialog fragment renders its row with the `form_actions` partial.

## [2.65.0] - 2026-11-22

### Added

- **List filters phone sheet** (`nowo_ui_kit.theme.pages.list.filters.sheet`, default `false`): the list scaffold
  filter card (`list_filters` partial, so `ListPage` lists) gets the `filter_bar` phone sheet. Below 48rem the card
  folds behind a "Filters (n)" button that opens the same form node in a native modal `<dialog>` bottom sheet; the
  `scripts` partial appends the `filter-sheet` runtime by itself when the option is on. Inside the sheet the fold
  toggle is hidden and a folded card shows its fields. Off, the output is byte-identical to 2.64.
- `macros/filter_sheet.html.twig`: the "Filters (n)" button, the active-filter count and the sheet `<dialog>`, shared
  by `filter_bar` and `list_filters` (the `filter_bar` markup is unchanged).

### Changed

- **Filter sheet follows Chrome Modern Web Guidance** (`dialog`, `prevent-page-scroll-under-modal-dialog`):
  `.nowo-ui-filter-sheet__dialog:modal` gets `overscroll-behavior: contain` and its `::backdrop` `overflow: hidden;
  overscroll-behavior: contain`, so scrolling over the backdrop or at the end of the sheet no longer scrolls the page.
  `js/nowo-ui-filter-sheet.js` opens the sheet with `showModal()` only: the `open` attribute fallback is gone and,
  where `showModal()` is missing, the fields stay inline instead of folding. The browser returns the focus to the
  button on close; the runtime only focuses it itself when moving the panel back left the focus nowhere.
- The folded filter-card rules (`form:has(> .nowo-ui-filters-collapse.is-collapsed) …`) skip a form inside the sheet
  (`:not(.nowo-ui-filter-sheet__dialog-body form)`); `.nowo-ui-filter-sheet__panel form` skips the list filter form
  (`:not([data-nowo-ui-filters])`) so it keeps its grid. Hosts that copied these selectors keep working.

## [2.64.0] - 2026-11-22

### Added

- **`option_cards` partial** (`nowo_ui_partial('option_cards')`): clickable radio / checkbox cards over an expanded
  `ChoiceType`, written from scratch in the kit style (the UX pattern of admin templates only). REQ-TWIG-005: the
  partial takes `field` (a `FormView`) and draws each card's control with `form_widget()` of the child (name, value,
  checked and disabled come from the form; radio, or checkbox when the field is `multiple`), inside a `<label>`
  inside a `<fieldset>`: the whole card is clickable and arrow keys and the post work without JavaScript. Vars:
  `field`, `options_meta` (a map keyed by choice value: `{description, meta, icon, badges, content | content_template +
  content_context, attr}`; the title is the choice label), `columns` (1-4; one column on phones, two from 40rem, all
  from 48rem), `variant` (`basic`: control top-left, title with `meta` on the right, description, wrapped badges |
  `icon`: centred icon, title, description, the control centred at the bottom), `legend` (default the field label,
  `false` for none), `legend_sr_only`, `errors` (print `form_errors` / `form_help`, default true), `attr`, `bundle`.
  The choice label names the control (`aria-labelledby`) and the description describes it (`aria-describedby`). The
  selected state is a 2 px primary border plus a faint primary tint through `:has(:checked)`; hover raises the
  border; `:focus-visible` rings the card; a disabled card is dimmed with `cursor: not-allowed`. Twelve theme slots
  (`option_cards`, `option_cards_legend`, `option_cards_grid`, `option_card`, `option_card_input`, `option_card_icon`,
  `option_card_header`, `option_card_title`, `option_card_meta`, `option_card_description`, `option_card_badges`,
  `option_card_content`) and `--nowo-ui-option-card-*` tokens (docs/THEMING.md); Tailwind-free CSS that follows the
  base tokens in dark mode and needs no inline style (strict CSP). The bare radio / checkbox widgets come from the
  small form theme `form/nowo_ui_option_card_input.html.twig`, which the partial applies to each card. Demo: Form
  patterns of the admin catalogue (a small Symfony form). No new strings, no script.

## [2.63.2] - 2026-11-22

### Fixed

- **Inline `.nowo-ui-link` told apart by more than colour**: a `nowo-ui-link` inside a paragraph, `dd`, `blockquote`,
  `figcaption`, `label`, `small`, `.nowo-ui-content` or `.nowo-ui-muted` is now underlined (offset 2px, current colour,
  so light and dark follow the link token), fixing axe `link-in-text-block` (found by the demo-alignment batch 11).
  Links outside text blocks, and links with their own class (nav, buttons), are unchanged.
- **`ul.ux-share-links__list` (UxLinkBundle) showed list bullets**: the list is reset (no bullets, no margin or
  padding, wrapping flex row with a gap). Pure CSS, no markup or token change.

## [2.63.1] - 2026-11-21

### Fixed

- **Contrast of the upcoming step labels in the tinted dialog header**: with `header_steps` (and the `header_steps`
  block) the muted `nowo-ui-steps__label` / `nowo-ui-steps__hint` text measured 4.39:1 (`#64748b` on the `#f5f6f6`
  header tint) in light mode, below WCAG AA, so axe `color-contrast` failed on desktop (found by CrmKit 0.4.1). Inside
  `.nowo-ui-dialog__steps` the muted text now mixes 20% of `--nowo-ui-text` into `--nowo-ui-muted` (about `#536178`,
  5.79:1 on the tint in light; `#a4b1c3`, 7.55:1 in dark, which already passed at 6.41:1). Upcoming steps stay muted
  against the current and done labels (full text colour), and steps in a page body are unchanged (4.76:1 light, 6.96:1
  dark). Pure CSS, no markup or token change.

## [2.63.0] - 2026-11-21

### Added

- **Phone sheet for `confirm_dialog`**: `phone: 'sheet'` (anatomy only; default `'inset'`) makes the dialog fill the screen
  at 40rem and below (class `nowo-ui-confirm-dialog--sheet`): header and footer stay, the body scrolls, safe areas are
  kept, and the native modal dialog keeps its focus trap, Escape and focus return. Opt-in, so no existing dialog changes.
- **Header steps for the `confirm_dialog` anatomy**: `header_steps` (the `steps` partial's items) with
  `header_steps_label`, or the `header_steps` block, render the steps indicator inside the header (`nowo-ui-dialog__steps`,
  compact on phones: only the current step shows its label). Without steps the header markup is byte-identical.
- **Default style for `.nowo-ui-section` dividers in a dialog body**: two non-card sections in a `nowo-ui-dialog__body`
  are separated by a `border-top` and the form row gap.
- Demo: "Import (phone sheet, steps)" on `/kit/dialogs`; Playwright e2e `dialog-sheet.spec.ts` (size, sticky header and
  footer, keyboard, divider, axe on desktop and phone); PHPUnit `DialogSheetStepsSections263Test`.

## [2.62.0] - 2026-11-21

### Added

- **Demo platform helpers** in `css/nowo-ui-demo-platform.css`: `.nowo-ui-measure-sm|md|lg|xl`, `.nowo-ui-inline`,
  `.nowo-ui-list-plain`, `.nowo-ui-stack-sm`, `.nowo-ui-image-round`, `.nowo-ui-mono`, `.nowo-ui-card--row`,
  `.nowo-ui-spacer-tall`, a board (`.nowo-ui-board`, `.nowo-ui-board-card`, sortable handle and steps); under the
  shell, dialogs are bottom sheets on phones, the page scroll leaves room for the sticky bar and `color-scheme`
  follows the theme; `.nowo-ui-dialog-fill` gives the page's dialogs their size's height (as `theme.dialog.height: size`).

### Changed

- **Demo**: no CSS framework and no demo stylesheet. The component showcases run on the demo platform shell under
  "Component showcases" (with the 2.23 scaffold pages); the full-page previews of the kit's own shells (app shell,
  sidebar layouts, focus mode, compact header, wiki layout, phone mode, kitchen sink) are the "Shell lab", on UiKit's
  default theme; `/page-contract` stays the one host-theme preview (Acme). Their few host-side rules moved into
  `css/nowo-ui-demo-platform.css` (helpers, a board, the Shell lab section). Bootstrap is now only an e2e fixture
  (`card-intro-contrast.spec.ts`). `make demo-style-lint` checks the demo.

## [2.61.0] - 2026-11-20

### Added

- **Admin components (2.61).** New theme partials for admin screens, each with tokens-only CSS (light and dark), no
  inline style or handler, a no-JavaScript fallback, and strings in the 7 locales: `filter_bar` (filter row that
  becomes a bottom sheet on phones, runtime `filter-sheet`), `bulk_bar` + `bulk_toggle` (bulk selection with a polite
  count, mixed page toggle and an explicit "select all N rows" step, runtime `bulk-select`), `table_view` (row density
  and column visibility, remembered in the browser, runtime `table-view`), `tab_panels` (client-side WAI-ARIA tabs,
  progressive), `error_summary`, `form_fieldset`, `dropzone` (runtime `dropzone`), `timeline`, `skeleton`,
  `avatar_group`, `chip`, `code_block`, `tooltip` (runtime `tooltip`) and `steps`. CSS patterns: `.nowo-ui-dl`,
  `.nowo-ui-stat-row--tiles`, `.nowo-ui-input-group`, `.nowo-ui-form-row--switch`, `.nowo-ui-choice-group`,
  `.nowo-ui-form-grid`, `.nowo-ui-readonly-view`, `.nowo-ui-card--sticky-footer`, `.nowo-ui-btn[aria-busy]`,
  `.nowo-ui-progress-field--<tone>`, `.nowo-ui-table-footer`, `.nowo-ui-stack`. Runtime `form-busy`: busy submit
  button (`data-nowo-ui-busy-on-submit`) and error summary focus. `View\Stat` gains `delta`, `trend`, `deltaTone`
  and `icon`; `View\EmptyState` gains `icon` (illustrated empty state). Client toasts (`toasts` partial,
  `toast_client: true`, `window.nowoUiToast()`, `data-nowo-ui-toast-show`). `kebab` takes `menu_semantics: 'menu'` (APG
  menu button). Clipboard copies an element's text (`data-nowo-ui-clipboard-target`). Catalogue: five new pages under
  "Admin components" (`/catalogue/admin/{group}`). See docs/USAGE.md "Admin components (2.61)".

### Changed

- **Toasts** pause their countdown while hovered or focused and leave without animation with reduced motion.
- **Destructive confirm**: a danger `View\Confirm` without a type-to-confirm value opens on Cancel (the confirm runtime focuses it; markup unchanged).
- **Table scroller**: `.nowo-ui-table-wrap` is `position: relative`, so visually hidden texts inside it no longer
  widen the page on phones.
- **Demo**: the UiKit demo uses `icon_set: svg_inline` (the demo platform shell loads no icon font).
- **Admin components hardening (audit XJ, before 2.61.0).** The bulk "every page" field is cleared whenever the page
  is not fully selected (render it empty with `autocomplete="off"`); danger bulk actions can ask first (`confirm`).
  Partial-scoped options: `toast_client` (only `true`), `filter_id`, `code_id`, `tooltip_id` (an inherited `client` or
  `id` is ignored). `chip` `remove_href`, `steps` `href` and `filter_bar` `reset_href` go through
  `nowo_ui_safe_href()`. Code copies are not trimmed; a refused `execCommand` copy reports a failure. Escape on a
  tooltip (also a native modal `<dialog>`: the key press is prevented) or the columns menu does not close a
  surrounding dialog. Every click on a bulk action with `confirm` asks (XJ-10). The busy button clears after
  `data-nowo-ui-busy-timeout`. `data-nowo-ui-confirm-cancel-first` forces the Cancel-first focus on or off.

## [2.60.0] - 2026-11-20

### Added

- **Demo platform shell (2.60).** New layout `@NowoUiKit/demo_platform/layout.html.twig` that every nowo-tech bundle
  demo can extend, so all demos look like one "nowo · bundles" platform: a top bar (platform brand, bundle name and
  optional version, locale pills, theme toggle, sign-in button or UiKit user menu), the aside navigation grouped in
  sections (a drawer behind the burger on phones), a content area at `--nowo-ui-content-max-width` with the page
  header and flashes, and a footer with the repository link. It is the app shell (below-header, classic) with UiKit's
  default theme always on (`css/nowo-ui-base.css`), `nowo-ui-shell.js`, and a new tokens-only stylesheet
  `css/nowo-ui-demo-platform.css`. A demo declares everything in one Twig variable, `nowo_ui_demo_platform` (bundle,
  home route, repository, locales, nav items with route / params / `active` prefixes / section / test id, auth links),
  set in its `base.html.twig`; extension blocks `nowo_ui_demo_platform_header_end`, `nowo_ui_demo_platform_aside_end`
  and `nowo_ui_demo_platform_footer`. No config, service or listener: worker-safe with the kernel kept alive.
  Accessibility: skip link, named landmarks, `aria-current` on the current item and locale, no inline style or
  handler. New translation keys `demo_platform.*` (7 locales). Demo page `/kit/demo-platform` with an axe e2e. See
  [USAGE.md — Demo platform shell](USAGE.md#demo-platform-shell-260).
- **Demo platform after the UX review (2.60).** The shell owns its light and dark tokens and never prints host theme
  tokens; five-step type scale, one spacing scale (`--nowo-ui-space-1..4`), one button size per slot, 44 px targets on
  coarse pointers, input borders 3:1 or more with an outline focus ring, cards above the page in dark mode; flashes
  with icon, type prefix, live region and dismiss (`demo_platform/_flashes.html.twig`); sections with a centred empty
  state (icon, `state_title`), skeleton loading and an error alert; required / invalid / checkbox / error styles;
  tables, badges and code never break mid-token; phone dialogs as bottom sheets; the brand links to the demo home;
  `nowo-ui-demo-style-lint` fails on host token output.
- **Demo layout grammar (2.60).** `@NowoUiKit/demo_platform/_section.html.twig`: the one content card of a demo
  (header with title, intro and actions on the right; `kind` table / form / list / detail / content — a table body
  is a focusable scroll region, a form footer lays its actions out at the bottom right; `state` empty / loading /
  error with the kit blocks). The demo platform stylesheet adds one spacing scale (`--nowo-ui-demo-space-1..4`,
  `--nowo-ui-demo-gap`), paints the scaffolds' table / form regions and `nowo-ui-form-panel` as cards, stacks plain
  Symfony form rows (label above control, `role="group"` widgets on one line) and keeps unclassed bundle buttons
  transparent. Rules in [USAGE.md — Demo platform shell](USAGE.md#demo-platform-shell-260).
- **Vendored Tom Select theme (2.60).** `css/vendor/tom-select.default.min.css` (Tom Select 2.6.2 default theme,
  Apache-2.0, see [THIRD_PARTY.md](THIRD_PARTY.md)), so hosts and bundles load it from UiKit's asset package (then
  `css/nowo-ui-tom-select.css`) instead of a CDN. `make token-lint` allow-lists `css/vendor/`.
- **`bin/nowo-ui-demo-style-lint` (2.60)** (`Nowo\UiKitBundle\Lint\DemoStyleLint`): fails when a demo app has a
  stylesheet of its own, a `<style>`, a `style=""` or a stylesheet link other than UiKit's and the bundles' assets.
- **Accessible drawer (2.60, opt-in).** `data-nowo-ui-drawer-a11y` on a two-mode app shell root: the hidden aside is
  `inert`, the burgers carry the real state on load and on breakpoint changes, opening the phone drawer moves the focus
  in, makes the page inert and locks the scroll (`html.nowo-ui-drawer-open`), closing returns the focus to the burger.
  Generic `[data-nowo-ui-dismiss]` / `[data-nowo-ui-dismissible]` handler in `nowo-ui-shell.js`.
- **States (2.60).** Disabled and read-only buttons and inputs, `aria-invalid` inputs, `.nowo-ui-cell--num` /
  `--date` / `--nowrap`, `.nowo-ui-flash--danger` (alias of `--error`), reduced motion for the shell transitions,
  `--nowo-ui-shadow-drawer`.
- **Tree toggle outside the tree partial (2.60).** `button.nowo-ui-tree__toggle` (reset button, chevron that turns with
  its own `aria-expanded`, or with the `aria-expanded` of the button that holds a `.nowo-ui-tree__toggle` span),
  `.nowo-ui-tree__disclosure` (a full-width disclosure row: label + toggle) and `.nowo-ui-collapse` (a script-driven
  panel hidden until `.show` / `.is-open`), so a bundle menu (DashboardMenu `toggle_style: kit`) gets the kit toggles
  without a CSS framework.

### Fixed

- The primary button hover kept its text below WCAG AA in the default light theme (white mix, 3.97:1). The light
  hover now darkens the primary (`color-mix(… 85%, black)`, 6.6:1); the default dark theme sets
  `--nowo-ui-primary-hover` to a white mix (its primary carries dark text, 8.5:1). Hosts that set
  `--nowo-ui-primary-hover` or `--nowo-ui-btn-primary-hover-bg` are unchanged.

## [2.59.0] - 2026-11-19

### Added

- **Scrollbars: one source of truth (2.59).** Public tokens `--nowo-ui-scrollbar-size` (`6px`),
  `--nowo-ui-scrollbar-thumb` (text at 28 %), `--nowo-ui-scrollbar-thumb-hover` (text at 45 %) and
  `--nowo-ui-scrollbar-track` (`transparent`) are public; size and track are declared on `:root`, the thumb tokens default
  through the fallback (text colour at 28 % / 45 %, so light and dark follow `--nowo-ui-text`). New utility `.nowo-ui-scrollbar` (same bar as `.nowo-ui-thin-scroll`, kept as an alias) and
  `.nowo-ui-scrollbar-none` for scrollers that scroll without a visible bar. New SCSS mixins `scrollbar($selectors)`
  and `scrollbar-none($selectors)` in `assets/styles/_thin-scrollbars.scss` read the same tokens with the kit
  fallbacks, so bundles that ship standalone CSS get the identical bar. Firefox's standard `scrollbar-width` /
  `scrollbar-color` apply only under `@supports not selector(::-webkit-scrollbar)` (Chromium 121+ would otherwise
  drop the `::-webkit-scrollbar` bar). See [THEMING.md — Scrollbars](THEMING.md#scrollbars).

### Changed

- `data-nowo-ui-thin-scrollbars` on `<html>` now also covers the dialogs, confirm dialogs, side panel, code blocks,
  combobox listbox, emoji picker grid, date range panel, kebab menu and `[data-nowo-ui-scroll-region]` scrollers. The
  track colour follows `--nowo-ui-scrollbar-track`.

## [2.58.1] - 2026-11-18

### Fixed

- **Context menu sheet (2.58.0): the long press that opens a bottom sheet no longer runs the sheet item under the
  finger.** A sheet covers the bottom of the screen, so the finger that opened it could rest on one of its items, and
  the click that ends the press activated that item and closed the sheet (reported from the ChatKit message menu). That
  click is now swallowed inside a sheet too; the next tap runs the item. Menus placed at the finger keep their
  behaviour.
- **A right-click or long press right after a backdrop tap closed a sheet opens a menu again at once.** The backdrop tap
  no longer holds back the browser's `contextmenu` for 800 ms.

## [2.58.0] - 2026-11-18

### Added

- **Context menu rows, separators and phone bottom sheet** (Beacon request for the ChatKit message menu, owner decision
  D-20261118-02). All opt-in; without them nothing changes.
  - The `kebab` partial takes `{separator: true}` (`<hr class="nowo-ui-kebab__separator" role="separator">`) and
    `{row: [items], label}`, a horizontal `role="group"` of items marked `data-nowo-ui-menu-row` (quick reactions, a toolbar).
  - The `context-menu` runtime mirrors a row as one `role="group"` row of `menuitem`s: Left / Right move inside it (wrapping,
    mirrored in RTL), Down / Up leave it, and a row is entered on its first item.
  - New `sheet` option of the `kebab` partial (`data-nowo-ui-sheet`). Below 40rem the kebab menu and its context menu open as a
    bottom sheet above a backdrop, with items at least 44 px tall. A tap on the backdrop closes the sheet and never reaches the
    page. Submenus open as sheets too. The slide-in respects `prefers-reduced-motion`.
  - CSP unchanged: the sheet is placed by CSS, no style attribute or inline script.
  - Demo `/kit/context-menu` gains a chat-like message card; e2e `context-menu-row.spec.ts` (Chromium, Firefox, WebKit) and
    `context-menu-sheet.spec.ts` (phone 390 × 844, Chromium and WebKit). See [USAGE.md](USAGE.md#rows-separators-and-the-phone-bottom-sheet-258).

## [2.57.0] - 2026-11-18

### Added

- **Focus bar offset tokens** (Beacon ask, items 1 and 5 of focus-drawer-1118): `--nowo-ui-focus-bar-height` (`0px`
  by default; `nowo-ui-focus-mode.js` sets the measured height on `<html>` with `style.setProperty` while the sticky crumbs
  bar shows, follows it with a `ResizeObserver`, removes it on exit; CSP-safe), `--nowo-ui-focus-bar-z` (the bar's
  z-index, default `45`) and `--nowo-ui-top-offset` (`--nowo-ui-host-top-height`, set by the host, plus the bar's height).
  Documented in USAGE and THEMING with a drawer example (`inset-block-start: var(--nowo-ui-top-offset)`).

### Changed

- The built-in `edge_tabs` focus region also hides the tabs printed by the `_edge_tab` partial (not its `inline`
  link), and the edge-tabs gutter (`--nowo-ui-edge-tabs-gutter`) drops while the region hides the launcher. With focus
  mode off nothing changes.

## [2.56.0] - 2026-11-18

### Added

- **`keyset_pager` partial** (`nowo_ui_partial('keyset_pager')`, Beacon ask C9 / UX-1117-28): the pager of a cursor-paged
  list. A `<nav>` with an aria-label and Newer / Older links (`rel="prev"` / `rel="next"`, decorative icons of the UiKit
  icon partial) from `next_cursor` / `prev_cursor` (`null` hides the link); `route`, `route_params` and `query` are merged
  into every URL, built only by `path()`, and the cursor parameter name is `cursor_param` (default `cursor`). Labels
  default to the new translation keys `keyset_pager.newer` / `.older` / `.nav` (overridable per call, `trans_domain`); an
  optional per-page selector (`per_page_options`, `per_page`, `per_page_param`) is a list of links back to the first page
  with `aria-current` on the current one; `testid` names the nav and its links. Slots `keyset_pager`, `keyset_pager_link`,
  `keyset_pager_per_page`, `keyset_pager_option` with Bootstrap 4/5, Tailwind and Foundation defaults. Translations in
  en, es, de, fr, it, nl and pt. See [USAGE](USAGE.md#keyset-pager-256).

## [2.55.1] - 2026-11-17

### Fixed

- **An empty `script_names` list prints no default runtimes** (Beacon report). The `scripts` partial used
  `script_names|default(nowo_ui_script_names())`, and Twig's `default` filter treats an empty array as unset, so a host
  passing `script_names: []` (to get only the theme-appended runtimes such as `context-menu` / `focus-mode`) got the whole
  default list printed again and every runtime twice. The partial now tests `is defined and is not null`: `[]` prints only
  the theme-appended runtimes (once each), while an undefined or `null` value still prints the defaults. Same fix for
  `burger_static_icons` / `static_icons` (the `app_shell_open` shell and the `burger` partial): `[]` now means "no static
  icon in the morph burger" instead of both. The `page_header` partial also drops a needless hash-key quote (`twig-cs-fixer`
  lint).

## [2.55.0] - 2026-11-17

### Added

- **Shell focus mode** (Beacon request; spec `014-shell-focus-mode`, [USAGE](USAGE.md#shell-focus-mode-255)). Config
  `nowo_ui_kit.theme.focus_mode` (`enabled` false by default, `regions`, `keep`, `shortcut`, `fullscreen`); partials
  `focus_mode_toggle` (the button a bundle puts in its toolbar; renders nothing while focus mode is off) and
  `focus_mode_bar` (exit / fullscreen buttons, one-line breadcrumb with `keep: [breadcrumb_min]`, polite live region);
  runtime `js/nowo-ui-focus-mode.js` (`focus-mode`, added to the `scripts` partial when enabled). Level 1 sets
  `data-focus-mode="on"` on the shell root and hides the regions `sidebar`, `header`, `footer`, `side_panels`,
  `edge_tabs` and `dock` (+ any `data-nowo-ui-focus-region="<name>"`) with `inert` + `display: none`, keeping
  `data-nowo-ui-focus-keep` elements; level 2 adds the Fullscreen API on the shell (`data-focus-mode="fullscreen"`), stays
  in level 1 without an error when it is unsupported or refused, and follows a browser-side exit. `F` toggles (never
  while typing, with a modifier or with a dialog / menu open), Escape leaves fullscreen first and then focus mode only
  when nothing else owns it and no text field is focused, Ctrl+K is untouched; `F` is also ignored while a link, button
  or other control has the focus (WCAG 2.1.4 note in USAGE). A second copy of the script binds nothing more; `inert`
  written by the host on a hidden element during focus mode stays the host's. Remembered per `data-nowo-ui-focus-area` in localStorage
  (`nowo-ui-focus:<area>`, every access in try / catch). Event `nowo-ui:focus-mode:change`, API `window.NowoUiFocusMode`,
  slots `focus_mode_toggle`, `focus_bar`, `focus_bar_exit`, `focus_bar_fullscreen`, `focus_mode.*` strings in 7 locales.
  `app_shell_open` options `focus_mode`, `focus_area`, `focus_crumbs`, `focus_header`, `focus_home_href`. Off by default:
  the shell, the scripts and both partials render the 2.54 markup byte for byte.
- Demo: `/kit/focus-mode` (wiki-like page with the toggles, a kept search field and timer chip, a messages dock) and the
  Playwright spec `focus-mode.spec.ts`; the demo config enables focus mode.

### Documentation

- Spec Kit: feature spec `014-shell-focus-mode`; `code-inventory.md` maps the six focus mode files; `spec.md` gains FR-FOCUSMODE-001..004.

## [2.54.0] - 2026-11-17

### Added

- **Context menus** (Beacon request, owner-approved): a right-click, the ContextMenu key, Shift+F10 or a long press (~500 ms,
  touch / pen) on a row or card opens the **same items** as the kebab / row-action menu it already renders, at the pointer
  (keyboard: under the focused element). The items are proxies that forward the click to the kebab item, so links, POST forms,
  confirm and remote dialogs and Stimulus actions behave as from the kebab; no new item, no new authorization surface. Opt-in:
  runtime `context-menu` (`js/nowo-ui-context-menu.js`, not in `nowo_ui_script_names()`); `theme.context_menus: true` marks every
  `kebab` / `row_actions` partial and appends the runtime in the `scripts` partial; partial option `context_menu` (`kebab`,
  `row_actions`, `menu`); host attribute `data-nowo-ui-context-menu` (empty, a kebab id, or `off`), scope attribute
  `data-nowo-ui-context-menu-scope` (besides `tr`, `[role="row"]`, `[data-nowo-ui-card]`). WAI-ARIA menu: arrows, Home / End,
  typeahead, Enter / Space, Escape returns focus, Right / Left submenus (nested menus / nested lists of the kebab), Tab closes.
  The browser's menu stays with selected text, on fields, contenteditable and links, and with Shift or Ctrl held. One menu at a
  time; closes on an outside click, scroll, resize, window blur, Turbo cache and another kit popover opening. Top-layer
  `popover="manual"` panel (fixed-position fallback), placed through the CSSOM: strict-CSP safe. Events
  `nowo-ui:context-menu:open` (cancelable) / `nowo-ui:context-menu:close`. New translation key `context_menu.label` (7 locales).
  Hidden, inert, aria-hidden, unrendered and disabled kebab entries are never run; a second copy of the script binds nothing.
  Sanitizers of user HTML must strip `data-nowo-ui-context-menu*` (docs/SECURITY.md).
  Demo `/kit/context-menu`; e2e in Chromium, Firefox, WebKit and touch emulation. See [USAGE.md](USAGE.md#context-menus).

### Changed (demo)

- Demo no longer loads Bootstrap, Bootstrap Icons or Tailwind from a CDN (REQ-DEMO-014 / UI-003; the whole demo is the host-theme exemption). Bootstrap 5.3.3 and Bootstrap Icons 1.11.3 are vendored in `demo/symfony8/public/third-party/`; the Tailwind demo serves a prebuilt `public/css/tailwind.css` (Tailwind CLI 3.4.17 pinned in its `package.json`, `make build-css`) instead of the Play CDN runtime JIT. Rendered pages are pixel-identical to the CDN version (35 pages, light and dark); demo screenshots refreshed. No change to `src/`.

### Documentation

- Spec Kit baseline: `code-inventory.md` maps `Shell/SidebarStyle*.php` and `nowo-ui-focus-return.ts` (406 units, 2.53.0 line); `spec.md` gains FR-SIDEBARSTYLE-001 and FR-DIALOG-002 (REQ-SPECKIT-003).
- Spec Kit: feature spec `specs/013-context-menus/spec.md`; `code-inventory.md` maps `nowo-ui-context-menu.ts` and its build output.

## [2.53.0] - 2026-11-16

### Added

- **Async grouped combobox (`nowo-ui-combobox`, opt-in).** A text input that searches a URL of the host as the user types and lists the
  answers in a grouped listbox ("This wiki" / "Other wikis"), approved on 2026-11-16 to reduce host overrides. New partial `combobox`,
  form type `Nowo\UiKitBundle\Form\ComboboxType` (block `nowo_ui_combobox_widget`, prepended to `twig.form_themes` and used by
  `form/nowo_ui_layout.html.twig`), runtime `js/nowo-ui-combobox.js` (add `combobox` to `script_names`), slots `combobox`,
  `combobox_listbox`, `combobox_status`, tokens `--nowo-ui-combobox-width` / `-height` / `-z`, and `combobox.*` translations
  (en, es, de, fr, it, nl, pt).
  - Request: `GET <url>?q=<term>` (`param` configurable) on the page's origin only, `mode: 'same-origin'`, after `debounce` ms
    (default 250) once the trimmed term has `min_length` characters (default 2); a newer term aborts the request in flight and an older
    answer is dropped.
  - Answer: `{"groups": [{"label": "…", "options": [{"value": "…", "label": "…", "description": "…"}]}]}` (or `{"options": […]}` / a
    bare list), `application/json` or `+json`; strings only, at most 20 groups, 100 options and 300 characters per text, inserted with
    `textContent` only.
  - WAI-ARIA 1.2 combobox with a grouped listbox: `role="combobox"`, `aria-expanded`, `aria-controls` and `aria-activedescendant` on
    the field (added by the script), Down / Up / Alt+Down / Alt+Up / Enter / Escape / Tab, a polite status with the result count, no
    results, the minimum length or the failure. Escape closes the list, not a dialog around it; Enter on an option never submits.
  - Events `nowo-ui:combobox:pick` (cancelable) `{value, label, description, group}`, `nowo-ui:combobox:results` `{term, count}`,
    `nowo-ui:combobox:error` `{term}`. Partial option `value_input`: a hidden input of the same form takes the picked value while the
    field shows its label; typing again empties it.
  - Without JavaScript the field is a plain text input that submits what was typed. No inline script or style (CSSOM placement), top
    layer `[popover]`, light and dark, LTR and RTL, phone width. Stateless on the server (FrankenPHP worker mode, kernel reset off).
  - Demo `/kit/combobox` (with its fixture endpoint `/kit/combobox/search`), Vitest, and the Playwright spec `combobox.spec.ts` in
    Chromium, Firefox and WebKit (`make -C demo/symfony8 test-e2e-combobox`).
  - Opt-in: nothing changes for a page that does not use the partial, the form type or the runtime; existing markup is unchanged.
    FormKit can map its fields to `ComboboxType` in a follow-up of its own (`FormTypeMap`, as for `emoji_picker`).
  - Audit RU (2026-11-16): RELEASE OK, no High or Medium. Fixed before the tag: RU-L1 (leaving the field now drops the planned
    search and aborts the request in flight; before, the list could reopen after Tab with `aria-expanded="true"` and Escape could
    not close it), RU-I1 (`value_input` is written only when the field and the hidden input share a real form), RU-I2
    (`ComboboxType` refuses an absolute `url` on another origin, or any absolute `url` without a current request, by the script's
    rules; it takes the `request_stack` service).

## [2.52.2] - 2026-11-16

### Fixed

- **Focus return from dialogs opened through the page-actions menu (WCAG 2.4.3, Beacon request).** A confirm dialog
  (`nowo-ui-confirm.js` or the `confirm-dialog` peer), a remote form dialog (IIFE driver or `remote-form-dialog`
  peer) or a kit `dialog` whose trigger is `hidden` and is opened by a page-actions menu item (symfony-beacon's
  `opens:` items forward the click to it) left focus on the body when it closed: the browser's own restoration and
  the kit's `opener.focus()` both target an element that cannot take focus (the hidden trigger, or the item in the
  closed menu). The kit now records the clicked menu item (`js/nowo-ui-popover.js` and the dialog runtimes, capture
  phase) and, on close — Escape, Cancel, Confirm, ×, backdrop, a saved or closed remote form — focuses the first of
  the opener, that item, then the toggles of the menus around it (nested menus innermost first) that is connected
  and focusable; never a hidden element. Visible triggers keep getting the focus back as before; focus held by
  another open modal (a replacing or nested dialog) is left alone. New module `src/nowo-ui-focus-return.ts` (state
  shared by the IIFEs and the peers through `Symbol.for('nowo-ui.focus-return')`); hosts may call
  `window.nowoUiRecordOpener(item, fallback?)` before forwarding a click some other way. No markup, option or PHP
  change; CSP-safe. Rebuilt `js/nowo-ui-confirm.js`, `js/nowo-ui-dialog.js`, `js/nowo-ui-popover.js`.

### Changed

- Demo: `/kit/page-actions-dialogs` (confirm, remote form and kit dialogs opened from the page-actions menu through
  hidden triggers, with a copy of Beacon's `page-actions` controller in `public/js/demo-page-actions.js`, built by
  `pnpm run build:demo-peers`) and its Playwright spec `page-actions-focus` (Chromium, Firefox, WebKit; phone width;
  axe). Vitest: `nowo-ui-focus-return.test.ts`.

## [2.52.1] - 2026-11-16

### Fixed

- **Current aside item contrast (WCAG 1.4.3, visible change).** The classic `.nowo-ui-aside__link.is-current` /
  `--active` text now falls back to `color-mix(in srgb, var(--nowo-ui-primary) 85%, var(--nowo-ui-text))`, as the inset
  style already did, instead of the plain primary: 4.37:1 → 5.28:1 on its tint with the light defaults (dark 6.45:1).
  The item is a shade darker in light mode; `--nowo-ui-nav-active-text` still wins. The inset rule for the same colour
  is gone (the classic rule now gives it).
- **Focus outline contrast (WCAG 1.4.11, visible change).** Every `:focus-visible` outline (buttons, links, tabs,
  pagination, toggles, menus, checkboxes, aside links…: 24 rules) falls back to an 80 % primary instead of 35 %:
  about 1.65:1 → 3.51:1 or more on the default light surfaces, 4.23:1 or more in dark. The outline is a stronger blue;
  a host that sets `--nowo-ui-focus-ring-color` keeps its own colour. The 0.2rem box-shadow halos (focused kit inputs,
  the opt-in Bootstrap bridge) keep the 35 % mix.
- **Inset style, content width and an edge-tabs gutter.** The edge-tabs gutter rule replaced the inset centring padding
  (the content grew by about 56 px and sat off-centre); the gutter now adds to the centring padding.

### Changed

- Tests: the 1000-request worker test of `SidebarStyleResolver` now sends a request without a preference right after an
  inset one (it could not see an inset leak before), for an inset config too; a Twig-level test renders the shell for
  alternating requests with one Environment. New e2e `sidebar-contrast.spec.ts` (classic / inset, light / dark, UiKit
  defaults and the demo host palette: current item ≥ 4.5:1, focus outline ≥ 3:1, axe) and an edge-tabs gutter check.
- Docs: THEMING states which palette each axe run covers, the 4.55:1 muted-on-shell margin, and that the inset surface
  defaults resolve on `:root` (a palette override scoped to `.nowo-ui-shell` does not reach them); USAGE shows every
  inset screenshot in an HTML table; UPGRADING (2.52.0) notes that template-file overrides of the shell stay classic.
  The classic sidebar, app shell and confirm dialog screenshots are refreshed.

## [2.52.0] - 2026-11-16

### Added

- **Inset sidebar style for the app shell (opt-in, 2.52).** `nowo_ui_kit.shell.sidebar_style: classic | inset`
  (default `classic`, the 2.51 markup byte for byte). `inset`, modelled on GitLab: on desktop (901 px and up) the
  header, the aside and the footer share one shell surface with no border or separator between them, and the content
  is an inset panel with rounded corners, its own surface and a small gap from the aside, the header and the viewport
  edges. Works with both sidebar layouts (`below-header`, `full-height`), every aside mode (expanded, icons-only rail,
  hover-expanded rail, hidden), both content widths, sticky content and fixed side panels / drawers; phones are
  unchanged (no inset); toggling the aside moves only the panel's start edge. Per request / per user: the
  `app_shell_open` option `sidebar_style`, then the request attribute `_nowo_ui_sidebar_style`
  (`Nowo\UiKitBundle\Shell\SidebarStyle::ATTRIBUTE`, set from a `kernel.request` listener — the same pattern as
  `sidebar_layout`), then the config. New: `SidebarStyle` enum, `SidebarStyleResolver` (reads the request on every
  call, keeps nothing: FrankenPHP worker safe), Twig function `nowo_ui_sidebar_style()`, root hooks
  `is-sidebar-inset` / `data-nowo-ui-sidebar-style="inset"`. Tokens with light and dark defaults:
  `--nowo-ui-shell-inset-gap` (`0.5rem`), `--nowo-ui-shell-inset-radius` (`0.75rem`), `--nowo-ui-shell-inset-surface`
  (light `--nowo-ui-surface-muted`, dark `--nowo-ui-surface`), `--nowo-ui-shell-inset-panel-surface` (light
  `--nowo-ui-surface`, dark `--nowo-ui-surface-muted`); optional `--nowo-ui-shell-inset-panel-border` and
  `--nowo-ui-shell-inset-hover-bg`. The two surfaces join `Theme::LIGHT_ONLY_TOKENS`. Contrast of both surfaces in both
  themes is documented in THEMING; the current aside item's text is mixed towards the text colour on the shell surface
  so it stays at 4.5:1 or more. Demo: `/demo/sidebar-layout?style=inset` (`?width=content`, `?panel=column|drawer`),
  Playwright e2e (geometry, no layout shift, content width, sticky side panel, drawer, phone, focus order, axe in
  light and dark) and WebP screenshots. Requested by Symfony Beacon (Account → Interface, Beacon 1.160).

### Changed

- docs: Spec Kit baseline refreshed (REQ-SPECKIT-001 / REQ-SPECKIT-003 sweep 2026-11-16): `specs/001-baseline/code-inventory.md` maps all 403 production units under `src/` (79 added: brand appearance, remote form dialog, image input, listing ports, compact header, side panel, rail, tree, layout state, base stylesheet) and `spec.md` gains the matching `FR-*` group; no code change
- CI, `make coverage-check` and `composer coverage-check`: the PHP line-coverage gate is now **100%** (was 99%). The suite is already at 100%; the gate only stops a regression from merging.
- CI: the Dependabot asset-rebuild workflow also runs `build:demo-peers`, so an npm bump no longer leaves `demo/symfony8/public/js/demo-peers.js` out of sync (the "built assets are committed" check failed on the vite bump).

## [2.51.0] - 2026-11-13

### Added

- **UiKit's default theme: `nowo-ui-base.css` (opt-in).** `nowo-ui.css` paints UiKit's components but never the
  document around them — it sets no body font, no page gutter and no masthead height. A host that adopts the UiKit
  layouts with a CSS framework (Bootstrap in the `base` layer, Tailwind) or its own theme file got those from there;
  a host with **neither** (`css_framework: custom` / `none`, and every REQ-DEMO-014 demo) fell back to the browser
  defaults: a **serif** body font, content flush against the window edges and a masthead one line tall. The new
  `src/Resources/public/css/nowo-ui-base.css` is that missing document base — sans-serif font stack, heading and
  prose rhythm, `box-sizing`, page gutters on `.nowo-ui-content` (`--nowo-ui-content-max-width`) and the shell's
  header height + gutter alignment for a masthead `.nowo-ui-header`. Everything it paints reads a `--nowo-ui-*`
  token, so host tokens, the appearance SPI and dark mode follow with no override.

  Turn it on with `nowo_ui_kit.base_stylesheet: true`; `layout/document.html.twig` and `error/layout.html.twig`
  then link it **before** `nowo-ui.css`. **Off by default** — switching it on for every host would be a visual
  change they did not ask for. Its rules live in `@layer theme.nowo-ui-base`, a **nested sub-layer** of the first
  layer of UiKit's canonical order, so they sit below `base`, `nowo-ui`, `components`, `utilities` and anything the
  host writes in `theme` itself: a framework in the `base` layer, the kit's own `nowo-ui` layer, host utilities in
  theme slots and all unlayered host CSS beat it whatever their specificity or load order. (A new *top-level* layer
  would not do: the order is fixed by the first stylesheet that names the layers, and a later statement can only
  append unknown names — at the end, on top of everything.) It only paints what nothing else paints, and it never
  uses `!important`.
  New Twig function `nowo_ui_base_stylesheet()`. Docs: `docs/THEMING.md#default-theme`.
- **`.nowo-ui-header__nav`** — the main navigation of a masthead `.nowo-ui-header` (the page contract's
  `nowo_ui_navigation` region, outside the kit shell): a wrapping flex row of links with the `[aria-current]` item
  in the active colour and weight. A bare `<nav>` directly inside `.nowo-ui-header` gets the same row, so mastheads
  written before this stop running their links together.

### Changed

- `.nowo-ui-header` sets `padding-block: 0; padding-inline: var(--nowo-ui-header-padding-inline, 1rem)` instead of
  the `padding: 0 1rem` shorthand (same rendering). A shorthand in the `nowo-ui` layer would beat a `padding-inline`
  from any lower layer, so the token is how a theme — `nowo-ui-base.css`, or a host — lines the masthead up with the
  page gutter.

### Fixed

- Demo: the `/page-contract/default/…` pages, which exist to show **UiKit's default theme**, were only presentable
  because the demo layout loaded Bootstrap from a CDN and hand-wrote the content gutters. They now load UiKit's two
  stylesheets and nothing else (REQ-DEMO-014), and their masthead uses `.nowo-ui-header` / `.nowo-ui-brand` /
  `.nowo-ui-header__nav` instead of Bootstrap navbar markup.

## [2.50.0] - 2026-11-13

### Added

- Token `--nowo-ui-edge-tabs-launcher-gap` (default `0`, no visual change): an extra gap between the launcher and the first unfolded edge tab, so a host no longer needs its own `top` values.

### Fixed

- Edge-tabs chevron rotates again on browsers without CSS `d` (Safari/iOS): a test now guards the `@supports not (d: path(...))` fallback (transition, `rotate(-90deg)`, reduced-motion override) in both compiled stylesheets.

### Documentation

- `docs/SECURITY.md`: record the 2.48.0, 2.48.1 and 2.49.0 AI security audits (Appendices LV, ME, MR) with dates and grade (REQ-SEC-004).

## [2.49.1] - 2026-11-13

Target **2.49.1** (patch; REQ-RUNTIME-002, batch C9). Tests and docs only, plus one CSS fix (image input phone overflow): no PHP, markup, JS or template change.

### Fixed

- Image input no longer overflows its card on narrow screens (`.nowo-ui-image-input` is one `minmax(0, 1fr)` column;
  the controls shrink and long file names wrap).

### Added

- `tests/Integration/Worker/WorkerKeptAliveKernelTest`: one kernel kept alive with no services resetter (FrankenPHP
  worker, `reset_kernel: false`), 1,000 main requests through `http_kernel`, two users of two brands in alternation.
  Checks that the appearance provider is asked once per request (the `AppearanceView` main-request memo never crosses
  requests), that brand name, logos and `<head>` links never leak to the other brand, that a provider failure on one
  request falls back for that request only, that the cookie listing store gives each user only their own layout, and
  that memory grows less than 2 MiB after a 50-request warm-up. A second test reads the view outside any request
  (console / Messenger) right after each request: the last request's memo is never reused.

### Changed

- `docs/FRANKENPHP-WORKER-AUDIT.md` refreshed for 2.49.1: services table (appearance view, listing builder, error
  illustration provider budget), the three kept-alive kernel tests with N, users and memory margin, Igor result.

## [2.49.0] - 2026-11-11

Target **2.49.0** (minor; REQ-ARCH-001 rule 3, B2). No markup, CSS, JS or template change; no BC break.

### Added

- **`Listing\ListingPreferenceReaderInterface`**: framework-free listing preference port,
  `load(string $listingKey, ListingContext $context)` + `cookieName()`. The default `CookieListingPreferenceStore`
  implements it (same cookie, same parsing rules: tested equivalent for every cookie fixture). A host reader alias wins
  over the default store.
- **`Listing\ListingContext`** VO (`cookies`, `viewerId`, `route`, `routeParameters`, `locale`; strings / scalars only)
  and the optional **`Listing\ListingViewerResolverInterface`** SPI that fills `viewerId` (no default implementation).
- **`ListingCustomizerViewBuilder::buildForContext()`**: builds a listing view without an HttpFoundation request.
- **`RemoteDialogRedirectEvent`** request-free accessors: `getRequestPath()`, `getRequestRoute()`,
  `getRouteParameters()`, `getRedirectTargetUrl()`, `getRedirectStatusCode()`.
- DDD-host kernel test (`tests/Integration/DddHostListingKernelTest.php`): host reader, viewer resolver and a
  scalar-only redirect listener, 400 requests through `http_kernel` without the services resetter, two viewers in
  alternation, flat memory.
- `docs/USAGE.md`: "Standard host" and "DDD host" sections.

- Reader contract (audit MR-U-L2): a per-viewer `ListingPreferenceReaderInterface` returns null for a null `viewerId`
  (fail closed). With `kernel.debug` on, the builder logs a warning (`logger` service) when a server-side reader
  (`cookieName()` null) runs without a `ListingViewerResolverInterface`.

### Security

- `ListingContext::$cookies`, built from the request, holds only the `nowo_ui_listing_*` cookies (audit MR-U-L1):
  session, remember-me and other host cookies are never handed to a reader.

### Deprecated

- `Listing\ListingPreferenceStoreInterface` (`load(string, Request)`): implement `ListingPreferenceReaderInterface`.
  A legacy-only host store still works and triggers one `E_USER_DEPRECATED` notice when the builder is built. Removed
  in 3.0.
- `RemoteDialogRedirectEvent::getRequest()` / `getResponse()`: use the scalar accessors. Each call triggers an
  `E_USER_DEPRECATED` notice (audit MR-U-I1). Removed in 3.0.

## [2.48.1] - 2026-11-11

Target **2.48.1** (patch; Beacon report 2026-11-11 after adopting 2.48.0).

### Fixed

- **`page-loader` peer: a cancelled link click no longer shows the overlay.** The peer intercepts link clicks in the
  capture phase, before the link's own handlers run, so it showed the "Loading…" overlay even when a toggle handler on
  the `<a>` then called `preventDefault()` (the page never navigated and the overlay stayed until the 8 s safety hide).
  The decision now happens in the `link-delay` timeout, after the click has reached every handler: when
  `event.defaultPrevented` is set by then, nothing is shown. Uncancelled same-origin links behave as before.
- **Visible change with Turbo Drive (audit ME-U-L1):** Turbo Drive cancels the link clicks it handles, so the peer no
  longer shows the overlay on Turbo visits (there is no full page unload). For a loader on Turbo visits, use Turbo's own
  progress bar, or call `window.nowoUiShowPageLoader()` on `turbo:visit` and `window.nowoUiHidePageLoader()` on
  `turbo:load` (see UPGRADING).
- `page-loader` peer: the `link-delay` timeout is cleared on `disconnect()`, so a controller removed within the delay no
  longer shows the overlay and arms an 8 s safety hide afterwards (audit ME-U-I1, already present before 2.48.1).
- `data-no-page-loader` also opts a link out when written as a bare attribute (`<a data-no-page-loader>`); the
  `data-no-page-loader="true"` form keeps working.

### Tests

- `page_loader_controller.test.ts`: link interception — a click cancelled by the link's own handler or by a later
  document handler shows nothing, an uncancelled same-origin click shows the overlay, both `data-no-page-loader`
  forms opt out, and a disconnect within the link delay shows nothing. The test teardown now removes the markup before
  `app.stop()`, so each test's controllers are disconnected (they used to keep their document listeners).

## [2.48.0] - 2026-11-11

Wiki page view layout (Beacon 1.149): side panel drawer breakpoint and remembered state, a collapsible column rail,
tabs and actions on one header row, a reading-width token and overflow helpers. Every option is opt-in; without them
the markup is byte-identical to 2.47.0. See [UPGRADING](UPGRADING.md#to-2480).

### Added

- **Side panel `drawer_below`** (`md` default | `lg` | `xl`, also on `side_panel_container`): the panel docks as a
  column only from 768 / 1200 / 1440 px and is the overlay drawer below (modifier `nowo-ui-side-panel--drawer-<bp>`,
  `data-drawer-below`). `js/nowo-ui-side-panel.js` reads the panel's breakpoint and follows each media query change
  (inert, backdrop, overlay registration, focus trap).
- **Side panel `persist`** (`data-nowo-ui-side-panel-persist`): a localStorage fallback for hosts without a store of
  their own (`nowo-ui-panel:<key>`), written only in the inline state and never opening a drawer on load; storage errors
  are ignored. The host store (server-rendered `open`) stays primary.
- **`js/nowo-ui-layout-state.js`**: optional blocking `<head>` script (external, no inline code) that applies remembered
  panel and rail states while the document is parsed, before the first paint; `<html data-nowo-ui-panel-<key>>` /
  `data-nowo-ui-rail-<key>` mirror them for host CSS.
- **Rail toggle** (partial and slot `rail_toggle`, `js/nowo-ui-rail.js`, opt-in `script_names` entry `rail`): collapses
  an in-page column (`[data-nowo-ui-rail-host]`) to a `--nowo-ui-rail-width` rail; `[data-nowo-ui-rail-body]` parts are
  `display: none`. Button or no-JS link with `aria-controls` / `aria-expanded`, "Collapse / Expand %title%" labels
  (`rail.collapse`, `rail.expand`, 7 locales), vertical title in the rail, focus kept on the toggle, optional shortcut,
  `nowo-ui:rail:change` event, `window.NowoUiRail`, host store (`state_url` POST with CSRF header) or localStorage
  fallback (`persist`), no width transition under reduced motion.
- **Page header `tabs_inline`** (`true` only; partial, `page/_page_header.html.twig`, `nowo_ui_page_header()` options):
  with `header.tabs`, the tabs and the toolbar share one row (`nowo-ui-page-header__bar`) that wraps on narrow widths.
- **Reading width:** token `--nowo-ui-reading-width: 75ch` and the utility `.nowo-ui-readable`.
- **Overflow helpers:** CSS for `[data-nowo-ui-scroll-region]` (`max-inline-size: 100%; overflow-x: auto`), `pre` and
  `table` inside `.nowo-ui-rendered-content` / `[data-nowo-ui-rendered-content]` scroll sideways, `.nowo-ui-grid-fit`
  (one `minmax(0, 1fr)` column, children `min-inline-size: 0`); nothing inside a `contenteditable` area is touched.
- **`js/nowo-ui-scroll-region.js`:** also handles `pre` / `table` in rendered content (a table gets only the tab stop),
  skips regions inside `contenteditable` areas (removing attributes it set before), and `data-nowo-ui-scroll-role="group"`.

### Changed

- The keyboard shortcut helpers of the side panel moved to `nowo-ui-shortcut-core.ts` (re-exported; no behaviour change).

### Security

Fixes from the independent audit Appendix LV (2026-11-11, **Pass-Low** on `ed5365c`), before the tag:

- **LV-L1:** `rail_toggle` `attr` goes through `nowo_ui_safe_attrs()` (no `on*`, `style`, `srcdoc` or script-running
  URLs) with the attributes the partial owns reserved (`href`, `role`, `type`, `aria-controls`, `aria-expanded`,
  `aria-keyshortcuts`, `data-nowo-ui-rail-*`); `href` and `state_url` go through `nowo_ui_safe_href()` (a refused `href`
  renders the button, a refused `state_url` no store attributes).
- **LV-L2:** a side panel with `drawer_below: 'lg' | 'xl'` that the server renders `open` starts closed when the page
  loads at or under its breakpoint, like a remembered `open`, instead of a modal drawer that made the content and the
  shell inert on every load at laptop / tablet widths. No event, nothing stored; `md` and `overlay` panels keep the
  server state. Applied before the first paint by `js/nowo-ui-layout-state.js`, else by `nowo-ui-side-panel.js`.
- **LV-I1 / LV-I2:** `drawer_below` compares strictly (`true` no longer renders `--drawer-1`); the persist-key pattern
  has the `D` modifier (no trailing newline).
- **LV-I3:** `js/nowo-ui-rail.js` posts the state (and the CSRF header) only to a store URL on the page's own origin
  (`mode: 'same-origin'`); another origin is never fetched.
- **LV-I6:** modified (Ctrl / Cmd / Shift / Alt) and non-primary clicks on the rail link keep the browser's behaviour.

## [2.47.0] - 2026-11-11

Optional error-illustration provider with a safe fallback, and an opt-in image input with instant preview. See [UPGRADING](https://github.com/nowo-tech/UiKitBundle/blob/v2.47.0/docs/UPGRADING.md#to-2470).

### Added

- **Error illustration provider** (`nowo_ui_kit.error_pages.illustration_provider`): an optional host service
  implementing `View\ErrorIllustrationProviderInterface` returns the illustration of each status code
  (`ErrorIllustration::fromUrl(src, width, height, webpSrcset, srcset, sizes)`) or null for the configured
  `illustrations` map. A null answer, any `Throwable` or an invalid illustration falls back to the map (code, then
  `default`), logging one warning per failed or slow call. The provider is injected lazily (a service closure resolved
  inside the guard), so a provider whose constructor or dependency throws (database down) never breaks Twig or the
  error page. Optional guard `error_pages.illustration_provider_budget_ms`: a call over
  budget makes the rest of the same request skip the provider (flag on the Request, nothing kept across requests;
  FrankenPHP worker safe, N-request `http_kernel` test without the resetter). Provided illustrations render
  `<picture>` with an optional WebP `<source srcset sizes>` and `<img src srcset sizes>`; URLs are validated
  (http(s), protocol-relative or path; no other scheme) and escaped, never passed through `asset()`. Without a
  provider the page is byte-identical to 2.46.0. A missing provider service or one that does not implement the
  interface fails the container build (`ErrorIllustrationProviderPass`).
- `View\ErrorIllustration` gains optional `src`, `srcset`, `sizes`, `webpSrcset` (URL mode), `fromUrl()` and
  `isUrl()`; the asset path mode is unchanged.
- **Image input** (FileType option `nowo_ui_image_input`, `Form\ImageInputTypeExtension`, form theme
  `form/nowo_ui_image_input.html.twig`, partial `image_input`, `js/nowo-ui-image-input.js` opt-in `image-input`): the
  field's own box shows the stored image (`current_url`, a URL or a closure on the field) or the default (`default_url`,
  "Default" badge), swaps to a local preview (object URL) on pick or drop, and holds Replace / Remove / Undo. Remove only
  when something is stored: it drives the host's sibling checkbox (`remove_field`), rendered inside the box. With
  `nowo_ui_image_crop` the crop's preview targets the box and the cropped result shows after Apply. Keyboard reachable
  (Replace is a button; the input leaves the tab order but stays visible to assistive technology), buttons described by
  the field name, help and errors, one `aria-describedby` on the input, drag and drop with a hint, object URLs revoked
  when a box leaves the page, a `current_url` closure whose stored value is unusable renders without it (one warning
  instead of a failing form), polite live region with the chosen file name,
  `alt` from the field label, checkerboard / light / dark backdrop. No-JS: the plain file input, the current image and the
  remove checkbox. CSP-safe (needs `img-src blob:`, as the crop step). 9 theme slots, 4 tokens, 11 labels in 7 locales.
  Opt-in: a FileType without the option renders exactly as before. Worker safe (nothing kept between requests).

### Documentation

- [ROADMAP.md](ROADMAP.md): new section "Ideas from an admin-template review (2026-11)" with prioritised gaps (RTL readiness, a top navigation layout, alert and tooltip partials, statistic cards with trends, bulk selection, an activity timeline, avatar groups and table extras), and ideas routed to other bundles.

## [2.46.0] - 2026-11-10

Edge-tabs launcher: morphing chevron SVG (CSS d transition, rotate fallback), softer default unfold and launcher-only motion tokens. See [UPGRADING](https://github.com/nowo-tech/UiKitBundle/blob/v2.46.0/docs/UPGRADING.md#to-2460).

### Added

- **Morphing chevron (`edge_tabs_launcher` `icon: 'chevron'`):** the kit's own inline SVG with two stroke arms that
  morph from the left chevron to the down chevron (CSS `d` transition on `aria-expanded="true"`, the reverse on close;
  rotate fallback where CSS `d` is not supported). Tokens `--nowo-ui-edge-tabs-icon-duration` (240ms) and
  `--nowo-ui-edge-tabs-icon-easing` (`cubic-bezier(0.34, 1.56, 0.64, 1)`). Same markup under every icon set (no
  `ux_icon()` call); `aria-hidden` SVG, the button keeps its label; nothing moves under reduced motion.
- **Launcher motion tokens:** `--nowo-ui-edge-tabs-motion-duration`, `-motion-easing`, `-motion-close-easing`,
  `-motion-scale` and `-motion-stagger` (defaults to `--nowo-ui-edge-tabs-stagger`), so a host tunes the unfold
  without touching `--nowo-ui-motion-*`.

### Changed

- **Softer default unfold:** opacity + translateY + scale from 0.96, `cubic-bezier(0.22, 1, 0.36, 1)`, 260ms per tab
  (2.45: 200ms `--nowo-ui-motion-ease-out`, no scale). See UPGRADING to restore the 2.45 timing.
- `icon: 'chevron'` no longer follows `nowo_ui_kit.action_icons.chevron_left` (the morph needs the kit SVG).

### Fixed

- KV-L1: `turbo:before-cache` ends a running fold, so a Turbo snapshot never restores inert, aria-hidden tabs over
  the launcher.
- KV-I1: if reading the computed styles throws while the fold starts, the fold ends at once.
- KV-I2: a focused tab gives the focus to the launcher before it becomes `aria-hidden` (no Chrome warning).

## [2.45.0] - 2026-11-10

Page-edge tabs launcher: size tokens (`--nowo-ui-edge-tab-{width,height,hover-width,icon,gap}`), staggered unfold and `icon: 'chevron'` with a morph. See [UPGRADING](https://github.com/nowo-tech/UiKitBundle/blob/v2.45.0/docs/UPGRADING.md#to-2450).

### Added

- **Edge tab size tokens (MUX-01, Beacon):** `--nowo-ui-edge-tab-width` (2.25rem), `--nowo-ui-edge-tab-height`
  (2.75rem), `--nowo-ui-edge-tab-hover-width` (2.6rem), `--nowo-ui-edge-tab-icon` (1.15rem) and
  `--nowo-ui-edge-tab-gap` (0.5rem), read by every `.nowo-ui-edge-tab__link` and by the edge tabs launcher, which had
  a hard-coded size. `--nowo-ui-edge-tab-step` now defaults to height + gap (still 3.25rem). With a custom height the
  first unfolded tab keeps the same gap under the launcher as the others (it overlapped the 2.75rem launcher before).
- **Edge tabs unfold / fold animation:** the tabs slide down from the launcher (opacity + translateY, 200ms
  ease-out, 30ms stagger per tab, `--nowo-ui-edge-tabs-stagger`) and fold back the same way, the last one first.
  While they fold `<html>` carries `data-nowo-ui-edge-tabs-closing` and each folding tab is `inert` and
  `aria-hidden="true"`. Off under reduced motion; the no-JS fallback is unchanged.
- **`edge_tabs_launcher` `icon: 'chevron'`:** a chevron pointing left while folded, turned −90° (pointing down) while
  open, in 200ms (`nowo-ui-edge-tabs-launcher--chevron`). It is the kit's `chevron_left` icon in every icon set
  (`bi:chevron-left` under `ux_icon`). `more` stays the default.

### Changed

- The edge tabs launcher widens on hover (`--nowo-ui-edge-tab-hover-width`) and turns to the primary colour, like the
  tabs. The `gutter` width follows `--nowo-ui-edge-tab-width`.
- `.nowo-ui-edge-tab__link` is `box-sizing: border-box`, like the launcher and the `<button>` tabs. No change on hosts
  with a global box-sizing reset (Bootstrap, Tailwind); on hosts without one, link tabs (`<a>`) were 1px wider and 2px
  taller than button tabs and the launcher, and now share their size.

## [2.44.0] - 2026-11-10

Target 2.44.0.

### Added

- **Auth panel brand option:** `nowo_ui_kit.auth_panel.brand: auto | none` (Twig global `nowo_ui_kit_auth_panel`,
  parameter `%nowo_ui_kit.auth_panel.brand%`). `auto` (default) keeps the 2.43 panel byte for byte: the appearance logo
  lockup, else `AuthPage::brand` as text. `none` leaves the brand region out of the `page/auth.html.twig` panel, for a
  host guest layout that prints its own brand (no more double logo on login, reset, e-mail link, QR, two-factor). A
  per-render variable `nowo_ui_auth_brand` (`auto` | `none`: a `render()` variable, a `{% set %}` in a template
  extending `page/auth`, or in the guest layout before `nowo_ui_content`) wins over the config, and the new block
  `nowo_ui_auth_brand` wraps the region. See [CONFIGURATION](CONFIGURATION.md#auth-panel-244) and
  [USAGE](USAGE.md#auth-panel-brand-244).

## [2.43.1] - 2026-11-10

Target 2.43.1. Request from Symfony Beacon (spec 222 "provider-dependent fields").

### Fixed

- **`visible-when` rules chain:** a row whose controlling field sits inside a hidden row is now hidden too, whatever
  that field's value. Before, a dependent kept the visibility of its own rule only: with storage region "Other" and
  provider R2, the custom region row stayed visible although the region row was hidden. The peer re-applies until no
  more rows hide, so the order of the rows in the DOM does not matter (a cycle keeps what its own values say). Hidden
  inputs are still never disabled or cleared; markup, attributes, `data-testid`s and the `visible-when:synced` event
  are unchanged (its `hidden` list now includes the chained rows). New export `fieldElements()`. Demo peers bundle
  rebuilt.

### Documentation

- USAGE: new section "Using it from a DDD / hexagonal application" (where the bundle sits in a hexagonal host, the ports, events and DTOs to build an anti-corruption layer on, and the known limitations).

## [2.43.0] - 2026-11-09

Target 2.43.0. Request from Symfony Beacon (owner decision D-20261109-09, for Beacon 1.143).

### Added

- **Image crop step for file inputs (opt-in):** `js/nowo-ui-image-crop.js` (add `image-crop` to `script_names`). When an
  image is picked in a file input that carries `data-nowo-ui-image-crop`, a dialog with the kit's dialog anatomy (opened
  through `js/nowo-ui-dialog.js` when loaded) shows it under a square or round frame. The image moves by drag, one
  finger or the arrow keys and zooms by the slider, the wheel, a pinch or `+` / `-`; Home resets, Enter applies, Escape
  cancels. "Apply" draws the crop on a canvas (EXIF orientation applied, `createImageBitmap` with
  `imageOrientation: 'from-image'`) and puts it in the input in place of the picked file (DataTransfer), so the server
  receives and validates an ordinary upload. Cancel, the close button and Escape clear the input. Options as
  attributes: `-shape` (`square` | `circle`), `-aspect` (`1` | `free` | a ratio), `-max` / `-min` (px), `-format`
  (`auto` default, `png`, `webp`, `jpeg`), `-max-bytes`, `-quality`, `-bake-circle`, `-preview` (an `<img>` id that
  shows the crop), `-labels` (JSON). Events `nowo-ui:image-crop:open` (cancelable), `:cropped`, `:cancel`, `:error`.
- **`format: auto` (the default):** WebP when the engine really encodes it (`toBlob` answered `image/webp`), else PNG
  for a crop with transparent pixels (a baked circle, or any pixel of the output's alpha channel below 255) and JPEG for
  an opaque one. Name and type follow what was encoded.
- **`max_bytes` / `data-nowo-ui-image-crop-max-bytes`:** over it, WebP and JPEG are encoded again at lower qualities
  (0.92 → 0.5), then the output steps down by 0.85× (never below `min`; PNG only steps the size), at most 10 async
  encodes. If nothing fits, the dialog stays open with a translated message (`image_crop.too_large`) and `:error` fires
  with `reason: 'size'`.
- **Audit JL:** Cancel, Escape and close put the input's previous file list back and dispatch `input` / `change` only if
  it then differs, so `autosubmit` never posts an empty file (JL-L2). A refused or fallen-back crop dispatches the
  picked file's events again; a newer pick while decoding wins; a crop on screen refuses another (`reason: 'busy'`); a
  session whose dialog was removed is dropped (JL-L1). The dialog has `data-turbo-temporary`, ids unique per build, and
  stale copies are removed (JL-L3). Apply keeps the focus while encoding (`aria-disabled`) and after a size error
  (JL-L4). A polite "Optimizing the image…" line (`image_crop.optimizing`) shows while it encodes again; 0.55 added to
  the quality steps and the cap raised to 10 encodes. A malformed `max-bytes` attribute is ignored with a console
  warning; `quality: NAN` is refused in PHP. Browsers without
  DataTransfer, canvas `toBlob` or `<dialog>`, `multiple` inputs, SVG, non-images and images the browser cannot decode
  upload as picked, with no error. No dependency (about 15 KB minified), no style attribute, no inline script. See
  [USAGE](USAGE.md#image-crop).
- **`ImageCrop::attributes($options, $translator)`** (`Nowo\UiKitBundle\Form\ImageCrop`): the attribute contract as a
  map, options validated (`InvalidArgumentException`), dialog texts translated from `image_crop.*` (seven locales). Also
  the **FileType option `nowo_ui_image_crop`** (`ImageCropTypeExtension`: `false` | `true` | options; refused with
  `multiple`; the field's `attr` wins) and the **Twig function `nowo_ui_image_crop_attrs(options)`**. FormKit's planned
  `crop: {shape, aspect, max}` maps onto the same options.
- **Demo** `/kit/image-crop` and its Playwright e2e in Chromium and WebKit, desktop and phone (`make -C demo/symfony8
  test-e2e-image-crop`), with an EXIF-rotated fixture, a transparent logo, a large photo under `max_bytes` (and an engine
  without a WebP encoder), an impossible limit, and axe on the open dialog in light and dark mode.

## [2.42.1] - 2026-11-09

Target 2.42.1. Request from TaskBoard (`manage/gantt.html.twig`, `manage/calendar.html.twig`).

### Fixed

- **`attr.class` no longer prints a second `class` attribute:** a partial that prints its own `class` and then the
  caller's attribute map printed every key of the map, `class` included, so the element got two `class` attributes
  and browsers dropped the caller's (e.g. `_tabs` with `attr: {class: 'nowo-task-gantt__scales'}`). The map's `class`
  is now appended to the element's classes and the rest of the map prints as before, as `_show_more`, `_emoji_picker`
  and the 2.34 per-element options (`footer_attr`, `link_attr`…) already did. It is HTML-escaped inside the one quoted
  `class` attribute. Partials and options:
  - `partials/_tabs.html.twig` `attr` (primary and `level: 'secondary'`, with and without the ThemeExtension) and item
    `attr`; `_card`, `_burger`, `_shell` `attr` (both branches); `_kebab`, `_aside_nav_items` item `attr`;
    `_row_actions` hash `attr` on the link / button (the POST form is unchanged: its `class` stays the kit's);
  - `shell/_burger.html.twig` and `shell/_open.html.twig` (`attr` / `shell_attr`) `attr`;
  - `attr` of `_side_panel_toggle`, `_side_panel`, `_side_panel_container`, `_header_context`, `_header_actions`,
    `_header_crumbs`, `_stat_row`, `_segmented`, `_sort_header`, `_locale_tabs`, `_tree`, `_progress`,
    `_confirm_dialog`, `_listing_customizer`, `_dialog`, `_responsive_table`, `_tour`, `_corner_tab`, `_edge_tab`,
    `_edge_tabs_launcher`, `_menu` (root and `toggle_attr`); `_dialog` `title_attr` / `body_attr`; `_confirm_dialog`
    `dialog_attr`; `_segmented` option `attr`; `_locale_tabs` panel `attr`; `_menu` link items' `attr` /
    `attributes`;
  - the `attributes` of `View\Action` (`_action`: links, buttons, POST forms, dialog / modal openers; menu items),
    `Stat` (`attributes` / `valueAttributes`), `DetailItem` (`attributes` / `valueAttributes`), `PageStatus`, `Table`, `ListPage::$filtersSubmit` and the
    root `attributes` of the list, show, form, settings, dashboard, confirm, wizard and auth scaffolds.
  Without a `class` key the markup is byte-identical to 2.42.0 (`AttrClassMerge2421Test`, fixtures under
  `tests/Fixtures/bc-2.42` rendered by the 2.42.0 templates).

## [2.42.0] - 2026-11-09

Target 2.42.0. Requests from Symfony Beacon (MUX-01 adoption, MUX-20 / MUX-22).

### Added

- **`ListingField::$phone` (MUX-20 / MUX-22):** a listing column's place in the phone card of a `responsive_table` with
  `phone_layout: 'cards'` — `primary` | `meta` | `hide`, the same values and validation as `View\Column::$phone` (shared
  `Column::assertPhone()`; an invalid value throws `InvalidArgumentException`). Null (default) changes nothing. The
  resolved layout carries it (`ListingLayout::visibleColumns()` / `visibleColumnGroups()` are the `ListingField`s), and
  `partials/_listing_head.html.twig` / `_listing_cells.html.twig` print `data-nowo-ui-phone` on the header and row
  cells of the group the column leads, only when it is set (default markup byte-identical). It comes from the
  definition only: a stored customization (order, visibility, stacking) never changes it.
- **Pinned edge tab (MUX-01):** `partials/_edge_tab.html.twig` option `pinned` prints `data-nowo-ui-edge-tab-pinned` on
  the tab; the edge tabs launcher never folds it.

### Fixed

- **An expanded edge tab never folds (MUX-01):** with the edge tabs launcher folded, an `.nowo-ui-edge-tab__link` with
  `aria-expanded="true"` (its drawer or panel open, e.g. a drawer whose edge tab is its only close control) or
  `data-nowo-ui-edge-tab-pinned` stays visible at its own `top` (the slot formula; only the open launcher stacks the
  tabs under it). A click outside the launcher folds the others and leaves it in place. When such a tab folds while it
  has the focus (its panel closed), `js/nowo-ui-edge-tabs.js` moves the focus to the launcher.

## [2.41.1] - 2026-11-09

Target 2.41.1. Follow-up of audit Appendix JC-D. Audit: re-verification pending.

### Fixed

- **Edge tabs launcher focus return (JC-L1, WCAG 2.4.3):** a dialog opened from a folded edge tab (the listing
  customizer, a tour) gave the focus back to the tab, which the fold hides, so it fell to `<body>`. When a dialog
  closes and the focus is lost (on `<body>`, or on that hidden tab), `js/nowo-ui-edge-tabs.js` moves it to the
  launcher.
- **Hidden launcher (JC-I12):** the fold applies only while the launcher has no `hidden` attribute, so a hidden launcher
  no longer leaves the edge tabs unreachable. Hosts must not hide a launcher with CSS where its `when` applies.

### Added

- **`aria-controls` on the launcher (JC-I15):** the runtime lists the ids of the tabs it shows when it opens (a tab
  without an id gets `nowo-ui-edge-tab-<n>`).

## [2.41.0] - 2026-11-09

Target 2.41.0. Phone mode from Beacon's mobile UX audit of 2026-11-09 (390 px, iPhone / WebKit). Audit: batch,
re-verification pending.

### Added

- **Page-edge tabs launcher (MUX-01, opt-in):** partial `edge_tabs_launcher` and runtime `js/nowo-ui-edge-tabs.js`
  (`script_names` entry `edge-tabs`). On phones (viewports up to 40rem, touch screens up to 64rem; `when: always` for
  every viewport) every `partials/_edge_tab` of the page folds behind one labelled launcher tab at the first slot; a
  tap shows them under it. Escape, a click elsewhere, using a tab or moving the focus away folds them; a keyboard
  opening focuses the first tab and ArrowUp / ArrowDown walk the launcher and the tabs; Tab is never captured. Without
  the runtime the launcher stays hidden and the tabs keep their 2.40 places. Option `gutter`: the folded launcher's
  width stays free on the right of `.nowo-ui-main` (token `--nowo-ui-edge-tabs-gutter`). Event
  `nowo-ui:edge-tabs:toggle`. See [USAGE](USAGE.md#page-edge-tabs-on-phones-241).
- **Phone place of a column (MUX-20 / MUX-22):** `Column::$phone` (`primary` | `meta` | `hide`, default null) prints
  `data-nowo-ui-phone` on the header and row cells of the list scaffold and the `table` partial. In the ListPage card
  mode (container under 40rem) `primary` leads the card without a label, `meta` is a small muted line, `hide` stays out.
- **Phone cards for the `responsive_table` partial (MUX-20, opt-in):** `phone_layout: 'cards'` — in Responsive mode on a
  phone (`phone_query`) every row is a card of labelled cells instead of a squeezed table; header cells with
  `data-nowo-ui-phone` place their column (the peer copies it to the row cells). In the column fit, `hide` columns go
  first and `primary` ones never hide. Peer value `phoneLayout`, root attribute `data-rt-cards`, cell attribute
  `data-rt-label`.
- **Select geometry (MUX-40):** class `.nowo-ui-select` for any host `<select>`; kit selects (`select.nowo-ui-input`,
  the pagination per-page select) and `.nowo-ui-select` drop the native appearance and draw the chevron in
  `currentColor` (token `--nowo-ui-select-chevron-gutter`), so WebKit no longer cuts their text. On iOS kit fields are
  at least 16px (no zoom on focus).
- **Touch targets (MUX-04):** token `--nowo-ui-control-size-touch` (44px under `pointer: coarse`) as the minimum height of
  icon buttons, tabs, pagination links, sort headers, row detail buttons and the burger (and minimum width of the
  square ones). Opt out with `--nowo-ui-control-size-touch: 0px`.
- **Font-size floor (MUX-161):** token `--nowo-ui-font-size-min` (default 0.75rem) for badges and the kit's meta labels
  on phones and touch screens.
- **Guest header (MUX-150, opt-in):** partial `guest_header` (brand linked home, sign-in link; unsafe schemes print no
  link) and block `nowo_ui_guest_header` in the guest layout, printed when the page or host layout sets
  `nowo_ui_guest_header`.

### Changed

- **Responsive table overflow (MUX-20):** when only required columns are left and they still do not fit, the table
  now scrolls sideways and words stay whole. The 2.40 last resort (words broken anywhere, letter by letter in narrow
  columns) is the partial's `overflow: 'break'`.
- Kit selects look slightly different on desktop too: the chevron is the kit's instead of the browser's.

## [2.40.0] - 2026-11-08

Spec 220 slice S1 (brand configurable per project): logo slots, an optional brand contract consumer and a token lint.
Audit: batch, re-verification pending.

### Added

- **Appearance logos:** `AppearanceLogos` (`lightSrc`, `darkSrc`, `markSrc`, `faviconSrc`, `appleTouchSrc`, `wordmark`; URLs filtered by `SafeHref::filterImage()`) on `Appearance::$logos` (optional, last constructor argument; `with(['logos' => …])`; not in `toArray()`). With logos and no page `brand_html` / `brand`, the app shell header and the full-height aside print the light / dark `<img class="nowo-ui-brand__logo" data-nowo-ui-theme-only>` pair (alt = the brand name) and the icons-only rail the mark; the auth panel brand, a new guest layout region (block `nowo_ui_guest_brand`) and a new error layout region (block `nowo_ui_error_brand`) print the lockup. Precedence: page options > appearance logos > `shell.brand`. Tokens `--nowo-ui-brand-logo-height`, `--nowo-ui-brand-region-logo-height`. See [THEMING](THEMING.md#brand-and-logos-240).
- **Brand contract consumer:** with `appearance.provider: null`, `appearance.brand: auto` (new, default) and a `nowo-tech/brand-contracts` ^1.0 `BrandProviderInterface` service, `BrandAppearanceProvider` serves the brand's name, eyebrow (translatable), colours and logos; corner, border and footer stay from `defaults`, which are also served (and a warning logged) when the brand provider throws. The package is `suggest`ed, not required; `conflict` with `<1.0 || >=2.0`. Compiler pass `BrandAppearanceProviderPass` (a provider re-aliased by another pass, such as InstanceSettings' bridge, wins). Parameter `%nowo_ui_kit.appearance.provider_is_default%`.
- **Appearance head (opt-in):** `nowo_ui_appearance_head()` (favicon / apple-touch links of the logos, `meta theme-color` per colour scheme, escaped); the kit document and error layouts print it with `appearance.head_links: true` (default false).
- **Never-throwing appearance for templates:** service `nowo_ui_kit.appearance.view` (`AppearanceView`) and Twig `nowo_ui_appearance_or_null()`, `nowo_ui_appearance_head_links()`, registered whether the appearance is on or off; a failing provider gives null (logged once per main request: the result or the failure is memoised per main request and dropped on `kernel.reset`), so error pages render their config chrome. The kit's fallback is the private `nowo_ui_kit.appearance.defaults_provider`, so a host may still decorate `nowo_ui_kit.appearance.config_provider`. `nowo_ui_appearance()`, `nowo_ui_appearance_css()`, `nowo_ui_appearance_style()` and so `nowo_ui_tokens()` no longer throw either: a provider exception is logged as a warning and the config `defaults` are used.
- **`bin/nowo-ui-token-lint`** (`Lint\TokenLint`): reports colour literals in bundle CSS / SCSS / Twig outside `var()` fallbacks, comments and an allow-list; exit 2 for a missing path; `make token-lint`.

## [2.39.0] - 2026-11-08

Page header presentation variants `inline`, `no_intro`, `no_title` and `no_header` (Beacon UI-6). Audit: Appendix IN, Pass.

### Added

- **Page header variants (UI-6):** `HeaderPresentation` (config `nowo_ui_kit.header.presentation`, request attribute `_nowo_ui_header_presentation`, `presentation` option) gains `inline` (the intro on the title's row, wrapping under it), `no_intro` (no intro), `no_title` (the `h1` stays, visually hidden) and `no_header` (both). Breadcrumbs, back link, status, toolbar and tabs stay; nothing moves to the top bar. The root gets `nowo-ui-page-header--<value>` and `data-nowo-ui-page-header="<value>"`; tokens `--nowo-ui-page-header-inline-gap`, `--nowo-ui-page-header-inline-intro-min`. `standard` (the default) and `compact` render as before. See [USAGE](USAGE.md#page-header-variants-239).

## [2.38.0] - 2026-11-07

### Added

- **Motion tokens:** `--nowo-ui-motion-small`, `-small-close`, `-medium`, `-medium-close`, `-ease-out`, `-ease-in`, `-lift`, `-scale`. Dialogs and their backdrop, row detail, menus and popovers, the date range, emoji picker and `multi-select` panels, `collapse-panel` and filters collapse now animate opening and closing through them; tabs and the icon-tab tooltip opening only. `prefers-reduced-motion` and `html[data-motion]` keep a short fade. The kit's own closes wait for the fade, with a timer as a fallback. A closing modal dialog is `inert`, and fades end on `turbo:before-cache`. See [THEMING](THEMING.md#motion).

### Fixed

- **Table cards on a phone:** a card `td` is now `box-sizing: border-box`, so its padding no longer overflows the row, and its `::before` label has `pointer-events: none`, so it no longer catches taps meant for the value.
- **Emoji picker:** Escape is no longer swallowed by a picker that has left the page (HR-DI1).
- **Popover menus:** in WebKit, the first Escape in a dialog opened from a menu was taken by the menu, which the browser had already closed.

## [2.37.0] - 2026-11-07

### Added

- **Dialog back button:** a fragment's `[data-nowo-ui-dialog-back]` (a `<button type="button">`) moves into the remote form dialog's header, before the title, and goes when the body is replaced. See [USAGE](USAGE.md#dialog-back-button).
- **`emoji_picker` (new, opt-in):** `EmojiPickerType` and the partial: a text input with a toggle, a search box and a keyboard-navigable grid. One grapheme, checked on the server, up to 64 bytes by default. Nothing was run on a phone or with a real screen reader. A plain input without JavaScript. `js/nowo-ui-emoji-picker.js`, not in `ThemeSlots::SCRIPTS`. Event `nowo-ui:emoji-picker:pick`. See [USAGE](USAGE.md#emoji-picker).
- **`show_more` (new, opt-in):** the partial and `js/nowo-ui-show-more.js`: a CSS line-clamp fold with a real button. See [USAGE](USAGE.md#show-more).

## [2.36.1] - 2026-11-07

### Security

- **A `style` attribute in fetched HTML skipped the page's CSP.** Chromium and WebKit: `list-pagination` (since 2.23) and `auto-refresh` (since 1.12), through `document.importNode()`. WebKit only: fetched dialogs (remote form since 2.28, `data-nowo-ui-dialog-src` since 2.33), because moving parsed content had the same effect. Each attribute is now set in the page's document, so the policy decides. Pages without such a policy see no change. It needs `style=` to reach same-origin fetched HTML, and runs no script. Found while auditing `sortable` (HH-M3).

## [2.36.0] - 2026-11-07

### Added

- **`sortable` (new component, opt-in):** `js/nowo-ui-sortable.js` reorders by pointer, touch and keyboard, within a list
  and between lists, over host markup (`data-nowo-ui-sortable`, `-list`, `-item`, `-handle`, `-axis`, `-zone`,
  `-disabled`, `-ignore`, `-move`, `-label`, `-list-label`, `-labels`). `data-nowo-ui-sortable-move` on a button you draw runs a
  move with no drag (WCAG 2.5.7). No partial, no Stimulus peer, no third-party library, not
  in `ThemeSlots::SCRIPTS`. Placeholder, moving copy, auto-scroll, long press on whole items so a swipe still scrolls,
  Alt+arrows with focus kept and a live region. Events `nowo-ui:sortable:start`, `:move` (cancelable, before the DOM
  changes), `:moved` (with `detail.revert()` for a failed write), `:cancel`, `:reverted`. Tokens
  `--nowo-ui-sortable-drop-bg`, `-drop-line`, `-ghost-shadow`, `-z`. See [USAGE](USAGE.md#sortable), which has the
  accessibility contract and a checklist for real devices: touch was tested only by emulation.
  **Not run on a real device.** Touch was tested only by emulation in Chromium, and this release is opt-in on that basis. On touch screens, use handles and keep a route that needs no drag until the checklist in USAGE has been run on your devices.

## [2.35.0] - 2026-11-06

### Added

- **`nowo_ui_kit.action_icons`** (opt-in, kind → `[prefix:]name`, validated at container build): every use of a canonical
  kind follows it, chrome included, without callers changing; an explicit `icon` wins. Under `ux_icon` the name goes to
  `ux_icon()` as written; `tabler-icons` / `bootstrap-icons` take their own prefix or a bare name; anything a set cannot
  draw keeps the kit default, and `svg_inline` / `none` ignore the map. Setting a kind also draws its icon on toolbar
  `Action`s without an icon and on menu items, which stay text without the option.
- **`nowo_ui_kit.action_variants`** (opt-in, kind → `primary` | `secondary` | `danger`): the variant of a kind when the
  action has no explicit one; the key `filter` also drives the default of the filter submit. `delete` stays danger: any other
  value is refused at build.
- Canonical kinds, with defaults in every icon set, labels in all 7 locales and in `Action::KINDS`: `extend`, `revoke`,
  `refresh`, `archive`, `pause`, `resume`, `download`, `send`, `sign_in`, `sign_out`, `reset`, `mark_done`, `mark_all_done`,
  `move`, `enable`, `disable`, `hide`, `run`, `retry`, `stop`. `import`, already an `Action` kind with a label, gets its
  icon in every set.
- `docs/ROW_ACTIONS.md`: the recommended table of one icon per action.

### Fixed

- `nowo-ui-clipboard.js`, the `clipboard-copy` peer and the `temporary-reveal` peer replaced the whole content of a button
  with `textContent`, so a button with an icon lost it after the first use (Copy, Show / Hide). They now update only the
  first label node (`[data-nowo-ui-label]`, `.nowo-ui-action__label`, `.nowo-ui-icon--text`, `.visually-hidden`, else the last
  text outside an icon, badge or `aria-hidden` node), a `title` only when it mirrors the label, and `aria-label` as before. A
  text-only button renders as before; an icon-only button keeps no visible text. With `clearOnHide`, `temporary-reveal` leaves
  only the toggle's icon and label.

### Changed

- `_icon` names that were free strings and are kinds now draw the kind's default: under `svg_inline` instead of the eye
  fallback; under `bootstrap-icons`, `ux_icon`, `tabler-icons` for names the set does not have, such as `bi bi-import`,
  `bi:refresh`, `ti ti-pause`. The one name that did exist is `ti ti-run`, now `ti ti-player-play`. Kinds that existed before
  are byte-identical. A menu item with the free name `refresh` under `bootstrap-icons` keeps `bi bi-refresh` until the next
  major.

## [2.34.0] - 2026-11-06

Small options for the TaskBoard migration and other bundles (`TASKBOARD_UIKIT_MAP_2026-11-06.md`, K2..K6). All opt-in; the
default output is unchanged (markup byte for byte, the BC fixtures untouched, new fixtures `bc-2.33`).

### Added

- **`window.nowoUiAskConfirm(message, options)`** (`js/nowo-ui-confirm.js`, in the default `scripts`): `askConfirm()` for
  code without the Stimulus peers. A `Promise<boolean>` and a kit `<dialog>`, for actions whose target is only known at
  runtime.
- **Table row attributes and foot:** `View\Table::$rowAttributes` and `ListPage::$rowAttributes`
  (`fn (row, key): array`, `class` merged after the `table_row` slot); block `nowo_ui_table_foot`, options `foot_html` and
  `foot_attr`, slot `table_foot`, and block `nowo_ui_list_foot` on the list scaffold. No `<tfoot>` while the foot is empty.
- **Tree node hooks:** `node.link_attr`, `node.item_attr`, `leading_template` (inside the link, before the label, with
  `{node}`). Server-rendered nodes only, not lazy children.
- **Dialog hooks:** `footer_attr`, `header_attr`, `back_href` and `back_label` (back arrow before the title, new slot
  `dialog_back`). `remote_form_dialog` forwards `placement`, and as a side panel it takes the whole phone screen.
- **Progress:** `value` + `max` next to `percent`, `label_visible: false`, `meter_attr`.
- **`View\SafeAttributes`** and the Twig function `nowo_ui_safe_attrs()`: the check of the new attribute options.
  Refuses `on*`, `style` and `srcdoc` (exception); a value that runs script (`javascript:`, `vbscript:`, `data:`, `blob:`) in
  an attribute that holds a URL is dropped, not printed. See [SECURITY](SECURITY.md).
- **`SafeHref::runsScript()`**, also `nowo_ui_theme.hrefRunsScript()` in templates.

### Security

Audit Appendix HG (2026-11-06): Pass (good), overall risk Low.

- **`tree` `node.href` (HG-L2, Low; since 2.24):** a `javascript:`, `vbscript:`, `data:` or `blob:` value now prints `href="#"`.
  It ran on click unless the host's CSP stopped it.
- **`back_link` and `View\BackLink` `href` (HG-L3, Low; since 2.7):** the same schemes now print no link.
- Other values print as before; see [UPGRADING](UPGRADING.md#to-2340).
- **`window.nowoUiAskConfirm` and `askConfirm()` (HG-I7, Info):** read `document.body`, `documentElement` and
  `createElement` through the prototype, so an injected `<img name="body">` cannot hide the dialog and leave the question
  unanswered.

## [2.33.1] - 2026-11-06

### Security

Leftovers of audit Appendix GT. Audited 2026-11-06: Pass (good), overall risk Low; nothing above Info open.

- **`auto-refresh` same-origin and filtered (GT-L4, Low):** a `url` on another origin, or a polled URL redirecting there,
  put that origin's region in the host page, and its `<img onerror>` ran with no click. A `url` on another origin, or not
  http(s), is now refused with one console warning and no request; the fetch uses `mode: 'same-origin'`; each region goes
  through the fragment filter while it is still in the response's inert document. After the first refresh, regions lose `<script>`, including `type="application/json"` data blocks, and inline `on*`: see UPGRADING.
- **`list-pagination` shares the fragment filter (GT-I6, Info):** `sanitizeImported()` also removes `meta[http-equiv]`,
  `<base>`, `<object>`, `<embed>`, non-http(s) iframes and SVG animations of `href`, and enters nested `<template>`
  content. It keeps its stricter rules (`srcdoc`, script URLs of `src`, `data`, `poster`). It now returns `false` when
  the root element itself was dropped.

### Changed

- New `nowo-ui-fragment-filter.ts`: the filter of `parseFragment()`, now shared with the two peers above, whose output
  for the dialogs is unchanged. `DROPPED_ELEMENTS` is still exported by the remote form core.
- **Form controls named like form properties (GT-I7, Info):** `submitTarget()`, `submitButtons()`, `liftActions()` and
  `submit()` read through the prototypes. A form with a control named `action`, `method`, `enctype`, `hasAttribute` or `getAttribute` now posts through the dialog, where it fell back to a full-page native POST; one named `elements` keeps its submit buttons disabled while saving; one with `ownerDocument` and lifted actions now opens, where it failed.

### Fixed

- **Import without a DOM (GT-I8, Info):** `nowo-ui-remote-form-core.ts` read `Element.prototype` at module load and
  `nowo-ui-overlay.ts` touched `window`, so a server-side import or a Node test environment threw `ReferenceError`.

## [2.33.0] - 2026-11-06

Symfony Beacon override requests UI-1…UI-5 (`docs/ops/OVERRIDES-INVENTORY.md`, UiKit group). All opt-in; the default
output is unchanged (markup byte for byte, the BC fixtures untouched).

### Added

- **Remote form dialog steps (UI-1):** a 2xx answer with a valid `X-Nowo-Dialog-Location: <path>` keeps the dialog
  open and loads that same-origin path into it (the next step of a multi-step flow; cancelable `step` event
  `{url, status}`; it wins over `X-Nowo-Redirect`). An invalid value (another origin, `//`, backslash, control
  character, dot segment, `%2e`, > 2048 characters) is ignored with a warning, never fetched. A load answered with a
  step follows it at most 5 times in a row. Server side: `RemoteDialogResponder::step()` / `stepToRoute()` (a
  redirect without the dialog header), `RemoteDialogResponder::dialogStep()`, `RemoteDialog::LOCATION_HEADER`.
- **`nowo_ui_kit.remote_dialog.step_routes`** (UI-1): route names (`*` = any characters) whose redirects become step
  answers for dialog requests (also with `convert_redirects: false`); their answers vary on the request header.
  **`Nowo\UiKitBundle\Dialog\RemoteDialogRedirectEvent`**: per redirect, a listener can change the answer
  (`step` / `redirect` / null) or its path (re-validated, same origin only).
- **`nowo_ui_kit.remote_dialog.request_header` / `redirect_header` / `location_header`** (UI-1, defaults
  `X-Nowo-Dialog` / `X-Nowo-Redirect` / `X-Nowo-Dialog-Location`; validated header tokens, three different names):
  read by `RemoteDialogResponder`, the redirect listener, `nowo_ui_dialog_request()` and both drivers. The
  `remote_form_dialog` partial prints the non-default names as `data-nowo-ui-remote-form-*-header` on the `<dialog>`
  (Twig `nowo_ui_remote_dialog_attrs()`); the peer reads them when its own values are not set and gains the
  `locationHeader` value. Service `Nowo\UiKitBundle\Dialog\RemoteDialogHeaders`.
- **Native `<dialog>` in `nowo-ui-modal.js` (UI-2):** a `<dialog class="nowo-ui-modal">` root opens with
  `showModal()` and closes with `close()`; a native close removes `nowo-ui-modal-open`, focus returns to the trigger;
  `data-nowo-modal-open="<id>"` works without `data-nowo-modal-target`; listeners bound once per page even when the
  script runs twice.
- **Listing customizer scopes (UI-3):** partial options `scopes` / `scope` and peer values `scopes` / `scope` (targets
  `scope`, `scopeState`, action `#changeScope`, event `scope-changed`): several layouts in one panel, each saved to its
  own URL with `{scope, ...params}`, per-scope confirms, a confirm before discarding unapplied edits; peer action
  `#toggle`. Translations `listing.scope*` (7 locales).
- **Density tokens (UI-4):** `--nowo-ui-row-actions-gap`, `--nowo-ui-row-action-size`, `--nowo-ui-pagination-gap`;
  the morph swap classes `nowo-ui-morph-swap` / `__static` / `__morph` (+ `--nowo-ui-morph-size`), so host toggles
  need no `display: … !important`.

### Changed

- **`release_check.enabled` / `current_version` accept container parameters and env placeholders (UI-5):**
  `prepend()` no longer validates them before parameters resolve (the Twig global keeps the raw reference, TwigBundle
  resolves it); `load()` passes `enabled` to `ReleaseUpdateChecker` (an env placeholder registers the checker, which
  skips the check when it resolves to false).
- The `remote-form-dialog` peer and the IIFE driver accept header names that are header tokens only (others fall back
  to the default).
- A chain of remote dialog steps that passes the cap now logs a console warning (GT-I4).

### Security

Findings of the independent audit Appendix GT (2026-11-06). All need a host mistake first (HTML injection into a
fragment, an open redirect, user text at the source URL) or are configuration errors; none works alone in the default
configuration. Re-verified 2026-11-06: Pass (good), overall risk Low.

- **Fragment filter (GT-L1, Low):** `parseFragment()` removes an `<iframe>` whose `src` is not http(s), read with the URL
  parser, so ` java&#9;script:`, mixed case and `data:` are caught. It ran on insertion, without a click.
- **Form controls hiding a form from the filter (GT-L3, Low):** on a `<form>`, a control named `attributes` hid the
  attribute list, so `<form onfocusin="…"><input name="attributes" autofocus></form>` ran without a click and
  `action="javascript:…"` survived. `parseFragment()` (also inside nested `<template>` content) and the list pagination's
  `sanitizeImported()` now use `Element.prototype` calls that a control name cannot shadow.
- **Known limits, unchanged in this version:** the `auto-refresh` peer does not check the origin of `url`, follows
  redirects and inserts regions unfiltered (GT-L4, Low): keep `url` same-origin and set `script-src` and `connect-src`.
  The list pagination's `sanitizeImported()` is narrower than the fragment filter (GT-I6, Info).
- **Plain `data-nowo-ui-dialog-src` path (GT-L2, Low):** `loadDialogContent()` now uses the fragment filter, inserts only
  `text/html` fragments or an empty answer, and fetches http(s) sources with `mode: 'same-origin'`, so a redirect to
  another origin fails. `<meta http-equiv=refresh>`, `on*`, `srcdoc`, `<base>`, `<object>` and `<embed>` no longer take
  effect there. The module comment and PAGE_CONTRACT no longer claim it was CSP-safe by itself.
- **Click-time URLs and nested templates (GT-I1):** the filter removes `javascript:` / `vbscript:` values of `href`,
  `xlink:href`, `action` and `formaction`, removes SVG `<animate>` / `<set>` of `href`, and also runs inside nested
  `<template>` content. Other-origin frames, forms and subresources stay, because hosts use them: USAGE and SECURITY now
  list the CSP directives that limit them.
- **Reserved header names (GT-I2):** `RemoteDialogHeaders::invalid()` refuses standard HTTP names (`Accept`,
  `Authorization`, `Cache-Control`, `Cookie`, `Location`, `Sec-*`…) for `remote_dialog.*_header`.
- **Listing customizer (GT-I3):** both fetches use `mode: 'same-origin'`, so `X-CSRF-TOKEN` no longer follows a redirect
  to another origin; the listing `url` and `tokenUrl` get the same origin check as scope URLs, which now also refuses
  non-http(s) same-origin URLs such as `blob:`. USAGE says the server must authorise each scope key.
- **`docs/SECURITY.md` (GT-I5):** covers `X-Nowo-Dialog-Location`, `step_routes`, `RemoteDialogRedirectEvent`, the
  configurable header names and the limits of the filter.
- **Demo (not shipped):** the policy of the remote form and side panel pages gains `script-src 'self'`.

## [2.32.0] - 2026-11-06

Configurable full-height sidebar (`shell.sidebar_layout: below-header|full-height`, per-request override), aside brand slot from config (`shell.brand.*`, validated URLs), optional hover-expanded rail (`shell.hover_expand`). Default output unchanged.

Minor release: configurable full-height sidebar layout of the app shell (Symfony Beacon request
2026-11-06, `BUNDLES-REQUESTS/2026-11-06-uikit-sidebar-layout.md`). Opt-in; the default output is unchanged.

### Added

- **`nowo_ui_kit.shell.sidebar_layout: below-header | full-height`** (default `below-header`, the 2.31 markup byte for
  byte). Per request: the `app_shell_open` / `app_shell` option `sidebar_layout`, then the request attribute
  `_nowo_ui_sidebar_layout` (`Shell\SidebarLayout::ATTRIBUTE`); `Shell\SidebarLayoutResolver` and the Twig function
  `nowo_ui_sidebar_layout(layout = null)` resolve it. In `full-height` the root gets `is-sidebar-full-height` +
  `data-nowo-ui-sidebar-layout="full-height"` and the aside an aside head (slot `app_aside_head`, hook
  `data-nowo-ui-aside-head`) with a second burger (same partial and options) and the aside brand (slot
  `app_aside_brand`, hook `data-nowo-ui-aside-brand`). Kit CSS (901 px and up): the aside from the top edge, the header
  and the footer at its right edge (grid areas, following the slide / rail width), the burger centred on the rail's
  icon column; expanded: brand icon + name on the burger's row; icons-only rail: the icon under the burger, the name
  visually hidden; hidden aside: the header burger and brand come back. Phones unchanged.
- **Aside brand without template overrides:** `aside_brand_html` (block `nowo_ui_shell_aside_brand` of `app_shell`;
  class `nowo-ui-aside-brand__name` marks what the rail hides), or the parts `brand_icon_html` / `brand_icon_src` +
  `brand_name` + `brand_href`, defaulting to the new config **`nowo_ui_kit.shell.brand.{name, href, icon_src}`**; the
  parts also fill an otherwise empty header brand. Slots `app_aside_brand_icon`, `app_aside_brand_name`. `brand_name`
  is escaped; `shell.brand.href` (relative, http, https, mailto) and `shell.brand.icon_src` (relative, http, https) are
  validated when the container compiles, and the options go through the same filters at render (Twig
  `nowo_ui_safe_image_src()`, `SafeHref::isSafeImage()`). **`aside_brand_html`, `brand_icon_html` and the
  `nowo_ui_shell_aside_brand` block are trusted HTML printed raw**, like `brand_html` / `aside_html` (now documented
  as such): never user or tenant input — an uploaded logo goes to `brand_icon_src` (an `<img>`, where SVG scripts do
  not run), a name to `brand_name`.
- **Hover-expanded rail** (`hover_expand` option / **`nowo_ui_kit.shell.hover_expand`**, kit styles + `rail_mode`):
  `data-nowo-ui-sidebar-hover-expand`; `nowo-ui-shell.js` adds `is-aside-peek` on hover (120 ms) or keyboard focus and
  removes it on leave (220 ms), Escape or a mode change; the panel widens over the page (and over the header in the
  full-height layout, carrying its burger) without moving the content. Both layouts.
- Tokens `--nowo-ui-aside-peek-width`, `--nowo-ui-aside-brand-icon-size`, `--nowo-ui-shell-inset-start` (for a host's
  fixed footer).
- Demo `/demo/sidebar-layout` (`?layout=`, `?mode=`, `?hover=`, `?footer=fixed`) with Playwright geometry / axe checks
  and screenshots at 1280 and 390 px.

### Changed

- `nowo-ui-shell.js`: a two-mode (non-rail) shell keeps `aria-expanded` of every `[data-nowo-ui-burger]` in sync (it
  updated the first one only); after a burger click hides the focused burger, the focus moves to the burger now shown.
  The hover-expanded rail closes when the pointer leaves after a mouse click inside it; keyboard focus keeps it open.

## [2.31.0] - 2026-11-06

Dialog rule v2: dialogs take their content height by default (`theme.dialog.height: content|size`), header and footer get a tinted chrome, `askConfirm()` gains a × that cancels, and `View\Confirm` renders with the dialog anatomy. CI now fails when built assets drift from source.

Planned **2.31.0** (minor): dialog rule v2 (owner decision D-20261105-54, Symfony Beacon) — the height of every kit
dialog follows its content, and the JS confirm gets the header close button. A **visual default change**: see
[UPGRADING](UPGRADING.md#to-2310) (one line of config keeps the 2.29 / 2.30 height).

### Changed

- **Dialog height = content** (nowo-ui.css): the centred `dialog` partial, the `confirm_dialog` anatomy
  (`anatomy: true`), the `remote_form_dialog`, the row detail dialog and own markup on the `nowo-ui-dialog*` classes
  are as tall as their content, capped at `min(size height token, 100dvh - 2rem)` (`--nowo-ui-dialog-max-h`); only the
  body scrolls, header and footer always visible. 2.29 / 2.30 gave every dialog with a field, list, table or fold the
  size's height. Widths, tokens and markup are unchanged (the 2.27 / 2.28 / 2.29 markup fixtures are byte-identical).
  A free `confirm_dialog` panel (no anatomy) is no longer at least the size's height.
- **`View\Confirm` dialogs on the dialog anatomy** (partial `confirm`: row / page action confirmations such as
  UptimeMonitor *Delete monitor*, Wiki, Yopass; also the release and row detail dialogs and `askConfirm()`): a tinted
  header with the title and ×, then a divider; the body with the message, and the type-to-confirm input right under
  it, is the only part that scrolls; a tinted footer outside the body holds Cancel and then the single primary
  (solid danger for a destructive confirm). The width is medium and the height follows the content, capped. This is
  CSS only: the markup, ids, `nowo-ui-confirm__*` classes, CSRF forms and `nowo-ui-confirm.js` behaviour are
  unchanged. WikiBundle can drop its `manage/_confirm_dialog.html.twig` override.
- **Tinted dialog header and footer**: the `dialog` partial and the `confirm_dialog` anatomy get the same chrome:
  a tinted header with a divider and a tinted footer. The tint comes from `--nowo-ui-dialog-chrome-bg`, which has no
  `:root` value. Its default is `color-mix(in srgb, var(--nowo-ui-text) 4%, var(--nowo-ui-surface))`.

### Added

- **`nowo_ui_kit.theme.dialog.height`**: `content` (default) | `size`. `size` prints `--nowo-ui-dialog-fill: 1` on
  `:root` through `nowo_ui_theme_css()` / the document layout tokens, which gives the 2.29 / 2.30 height back
  (`Theme::dialogHeight()`, `Theme::DIALOG_HEIGHTS`). The token can also be set by hand (on `:root` or one dialog).
- **`askConfirm()` close button (×)** (`stimulus-peers/ask_confirm.ts`, also used by `confirm-submit` in dialog
  mode): after the title in the header, cancels (resolves `false`); options `dismissible` (default true, or
  `<html data-confirm-dismissible="false">` or `"0"` for the page; any other value keeps it) and `closeLabel` (default `<html data-confirm-close>`, e.g.
  `action.close`, else "Close"); class `close` in `ConfirmClasses` (optional; kit default `nowo-ui-confirm__close`).
  New helpers `pageConfirmCloseLabel()`, `pageConfirmDismissible()`.
- Demo `/kit/dialogs`: content-height dialogs, `?height=size` for the 2.30 height, a JS confirm (`confirm-submit`
  dialog mode); e2e `dialog-sizes.spec.ts` / `page-contract.spec.ts` assert the content height and the ×.

## [2.30.0] - 2026-11-05

Planned **2.30.0** (minor): list-filter host options, so a host draws its filter card without overriding the
`list_filters` partial (Symfony Beacon OVERRIDES-INVENTORY B2b). See [UPGRADING](UPGRADING.md#to-2300).

### Added

- **`nowo_ui_kit.theme.pages.list.filters`** (list page type only, `Theme\ListFiltersOptions`, `Theme::listFilters()`):
  `display` (default display of the apply / clear / extra filter buttons; the plain clear link follows it once set),
  `submit_icon` / `clear_icon`, `submit_class` / `clear_class` (host classes replacing the `btn_<variant>` classes),
  `grid` (`auto-fit` default, `auto-fill` via `nowo-ui-filters--grid-auto-fill`, or a validated track list printed as
  the `--nowo-ui-filters-grid-columns` token — no inline style) and `fold` (`enabled`, `cookie`, `cookie_path`, `icons`,
  `testids`, `morph`): the `_filters_collapse` toggle as the first child of the filters form, `aria-controls` = the form
  id (`nowo-ui-filters-<form name>` unless the `filters` slot attributes give one).
- **`ListPage::filtersFold`, `filtersFoldKey`, `filtersGrid`**: per-call counterparts (win over the host options).
- `partials/_filters_collapse.html.twig`: `fold_cookie_path` (the peer's `cookiePath` value) and `controls`
  (`aria-controls`); `partials/_action.html.twig`: `toolbar_class` (toolbar context, replaces the `btn_<variant>`
  classes).
- nowo-ui.css: `--nowo-ui-filters-grid-columns`, `.nowo-ui-filters--grid-auto-fill`, `.nowo-ui-filters--grid-auto-fit`.
- Demo: the page-contract orders list uses the host options (fold toggle, track list, icon + text buttons) and registers
  the `filters-collapse` peer (`public/js/demo-peers.js`).

### Security

- REQ-SEC-004 audit GD (PR #66): `theme.tokens` / `tokens_dark` / bundle token values and the
  `pages.list.filters.grid` track list refuse the CSS comment delimiters `/*` and `*/` (GD-L1: an unterminated
  comment swallowed the rest of the token stylesheet). Host config only; a token value containing them now fails at
  container compile time.

### Fixed

- `filters-collapse` peer: a malformed (not URI-decodable) fold cookie reads as empty and is rewritten on the next
  toggle instead of blocking persistence (GD-I4); the cookie keeps the 50 most recently folded page keys
  (`FILTERS_COLLAPSE_MAX_KEYS`, GD-I2).
- Demo e2e: the default-theme confirm dialog width assertion follows the 2.29 unified sizes (medium, `min(40rem,
  100vw - 2rem)`).

### Tests

- `ListFilters230BcTest` (fixtures `tests/Fixtures/bc-2.29`, rendered by 2.29.1): list pages without the new options
  print byte-identical to 2.29 in Bootstrap 5, Tailwind and custom; config tree, options, rendering and peer tests.

## [2.29.1] - 2026-11-05

Patch release. See [UPGRADING](UPGRADING.md#to-2291).

Planned **2.29.1** (patch): follow-ups of the REQ-SEC-004 audits of 2.28 (appendix ES) and 2.29 (appendix FK).

### Fixed

- **Scroll regions (KIT-71, audit ES-I9):** regions that leave the document are unobserved (with the first child the
  `ResizeObserver` watched; a new first child replaces the old one), so long-lived pages with many "load more" or
  dialog cycles no longer keep detached wraps alive. A pass after a mutation or a resize syncs only the regions
  concerned instead of scanning the whole document; the full scan runs once at start-up. An `aria-label` the script
  set follows the caption / label when it changes. New exports of `nowo-ui-scroll-region.ts`: `forgetDisconnected()`,
  `watchedCount()`, `regionsOfMutations()`; `schedule()` takes optional regions.
- **Full-width inputs overflowed their container (audit FK-I5):** the `input_wide` / `input_full` slots
  (`.nowo-ui-input--wide` / `--full`) are `box-sizing: border-box`, so a full-width textarea stays inside a dialog
  body on hosts without a global box-sizing reset.

### Changed

- **Remote form dialog (audit FK-I7):** a fragment form that gets a generated id keeps its original id in
  `data-nowo-ui-form-id`, so host CSS, scripts and tests can still target it (`ORIGINAL_ID_ATTR` export).
- Demo `/kit/dialogs` handles its forms (CSRF, validation) and redirects after a valid POST (audit FK-I5).

### Documentation

- USAGE: nest an anatomy `confirm_dialog` with `only` or pass `anatomy: false` (audit FK-I6); target re-identified
  fragment forms by `data-nowo-ui-form-id` (FK-I7); scroll-region passes (ES-I9).
- PAGE_CONTRACT "Dialog sizes and anatomy": a `View\Confirm` with its type-to-confirm input keeps its natural height
  at the medium width (audit FK-I3, documented exception).

## [2.29.0] - 2026-11-05

Unified dialog sizes and anatomy (owner rule, symfony-beacon `docs/identity/UI-PATTERNS.md` §16): two sizes only, set
by public tokens other kits share, the body as the only scrolling part and the footer outside it. Markup of the
existing options is unchanged (fixtures under `tests/Fixtures/bc-2.27` still match; `confirm_dialog` embeds without
`only` stay byte-identical to 2.28 whatever `title`, `status` or `size` the context holds — fixtures
`tests/Fixtures/bc-2.28`); the sizes change visually — see UPGRADING.

### Added

- **Dialog size tokens** `--nowo-dialog-width-md` (`min(40rem, 100vw - 2rem)`), `--nowo-dialog-height-md`
  (`min(36rem, 100dvh - 2rem)`), `--nowo-dialog-width-wide` (`min(56rem, 100vw - 2rem)`) and
  `--nowo-dialog-height-wide` (`min(52rem, 100dvh - 2rem)`). No `:root` value is declared: a host sets them once and
  every kit reads them with the same fallbacks.
- `dialog` partial: `size: 'wide'` (`nowo-ui-dialog--wide`), `status` (a `View\PageStatus` or
  `{label, tone, title, attributes}` badge next to the title, in `nowo-ui-dialog__title-row`) and `footer_target` (an
  empty hidden `[data-nowo-ui-dialog-footer]` a script fills). A hash `tone` outside `PageStatus::TONES` (`primary`
  included) renders `neutral`; any other `status` value (a string, a number, a hash without a `label` — e.g. a
  `status` variable inherited from the template context) is **ignored** (no badge, no error).
- `confirm_dialog` partial: the **anatomy**, an explicit opt-in with **`anatomy: true`** — the dialog renders header
  (`title` / `title_html`, `status`, close × with `aria-label`), body (`body` block, the only part that scrolls; its
  default is the `form` block) and footer (`footer` block, always visible; bind a form in the body to its submit with
  `form="…"`). Options read only with `anatomy: true`: `title`, `title_html`, `status`, `size: 'md' | 'wide'`,
  `close_label`, `dismissible`, `title_id`; `aria-labelledby` then points to the header `<h2>` (which the anatomy
  always renders) unless `aria_labelledby` is given.
- `View\PageStatus::fromOption()` and the Twig function `nowo_ui_dialog_status()`: the `status` option of both
  partials, normalised as above.
- Remote form dialog: the dialog has a footer and the fragment's form actions (`[data-nowo-ui-dialog-actions]`, else
  the form's `.nowo-ui-form__actions`) move into it, each control bound to the form with `form="…"`, so the submit
  never scrolls away. A form whose id another element of the page already holds gets a generated id (and the
  fragment's `form="<old id>"` references follow it); the actions move only if every bound control then resolves to
  that form, else they stay in place. Opt out per form with `data-nowo-ui-dialog-keep-actions`. New exports of
  `nowo-ui-remote-form-core.ts`: `liftActions()`, `dialogFooter()`, `submitButtons()`.
- `docs/PAGE_CONTRACT.md` "Dialog sizes and anatomy": the markup and classes every kit dialog follows.

### Changed

- Sizes: `dialog` and `confirm_dialog` are medium by default; the legacy modifiers map onto the two sizes — `sm` /
  `md` → medium, `lg` / `xl` → wide (the remote form dialog, `lg` by default, is wide). The centred `dialog` (not the
  side panels) has the size's **height**, with header and footer fixed and the body scrolling; a plain yes / no (no
  field, list, table or fold) keeps its natural height. The `confirm` dialog (View\Confirm) takes the medium width
  for every size and keeps its natural height. The row detail dialog is medium (width and height).
- Remote form dialog on phones (≤ 40 rem): the screen width with a 16 px gutter by default
  (`--nowo-ui-remote-dialog-phone-inset` now defaults to `1rem`, the radius to the modal radius); `0` keeps the full
  screen of 2.28.
- A free `confirm_dialog` `form` panel with a field, list, table or fold is at least the size's height.

## [2.28.0] - 2026-11-05

Remote form dialog, the overlay registry and the public layer scale (contract v1.0 with symfony-beacon, 2026-11-04).
Opt-in in the markup: with the new options left out, the `menu` partial, the `dialog` partial, the side panel partials
and the `_scripts` output render byte-identical to 2.27.2 (fixtures under `tests/Fixtures/bc-2.27`). Two behaviour
changes, both in UPGRADING: the side panel drawer also makes the shell header and aside `inert`, and every UiKit dialog / drawer now dispatches `nowo:overlay-*` and sets `html[data-nowo-overlay]`.

### Added

- **Remote form dialog**: a form page loaded into a native `<dialog>` and posted back with `fetch`
  (`nowo-ui-remote-form-core.ts`). `GET` with `X-Nowo-Dialog: 1` (+ `X-Requested-With`, `Accept: text/html`),
  `mode: 'same-origin'`, `redirect: 'manual'`; `422` / HTML fragments re-render the body and focus the first invalid
  control; `204` or a valid `X-Nowo-Redirect` dispatch the cancelable `saved` event, then close and follow (reload
  without a valid target); errors keep the typed form with a `role="alert"` line; a failed load follows the opener's
  link. Closing aborts the request, empties the body (Stimulus controllers of the fragment disconnect) and returns
  focus to the opener; Escape inside a Tom Select dropdown, popover or nested dialog closes that first. The clicked
  submit button's `name=value` is posted. Only `method="post"` forms with a same-origin action are intercepted.
  - IIFE mode of `js/nowo-ui-dialog.js`: openers with `data-nowo-ui-dialog-src` **and** `data-nowo-ui-dialog-form`;
    events `nowo-ui:remote-form:loaded|invalid|saved|failed|closed`; `window.nowoUiOpenRemoteForm(id, url, opener?)`.
  - Stimulus peer **`remote-form-dialog`** (`stimulus-peers/remote_form_dialog_controller.ts`; targets `dialog`,
    `title`, `body`; values `loading`, `error`, `loadError`, `requestHeader`, `redirectHeader`, `invalidSelector`,
    `followOnLoadError`, `closeOnBackdrop`; actions `open`, `close`, `submit`), symfony-beacon's attributes.
  - Partial **`remote_form_dialog`** (`partials/_remote_form_dialog.html.twig`, both drivers; `backdrop_close`
    default `false`); full screen on phones (≤ 40 rem, token `--nowo-ui-remote-dialog-phone-inset` /
    `--nowo-ui-remote-dialog-phone-radius`).
  - Server side: `Nowo\UiKitBundle\Dialog\RemoteDialog` (`REQUEST_HEADER`, `REDIRECT_HEADER`, `isRequest()`,
    `vary()`), the autowirable **`RemoteDialogResponder`** (`redirect()` / `redirectToRoute()`: `204` +
    `X-Nowo-Redirect` + `Vary` + `no-store` for dialog requests, a `RedirectResponse` otherwise; `template()`), and
    the opt-in `kernel.response` listener **`nowo_ui_kit.remote_dialog.convert_redirects`**. Redirect targets are
    same-origin paths only (`RemoteDialogTarget`).
  - Twig `nowo_ui_dialog_request()`, `nowo_ui_remote_form_opener(dialog_id, title?, stimulus?, src?)` and the
    fragment layout `@NowoUiKit/layout/fragment.html.twig`.
  - `dialog` partial option `root_class`.
  - Translation keys `remote_form_dialog.loading`, `.load_failed`, `.save_failed` (7 locales).
- **Overlay registry** `window.NowoUiOverlay` (`js/nowo-ui-overlay.js`, also bundled into the dialog and side-panel
  scripts): `acquire(owner, {kind, inertShell, closeOnBackdrop})` → handle with `release()`; `<html data-nowo-overlay>`
  while overlays are open; `nowo:overlay-open` / `nowo:overlay-close` on `document` (`{depth, kind, owner}`); shell
  regions (`[data-nowo-ui-shell] > header`, `[data-nowo-ui-aside]`, host `[data-nowo-ui-overlay-region]`) made
  `inert` while a drawer is open, removing only what it set (`aria-hidden` where `inert` is unsupported);
  `closeOnBackdrop` per kind (`dialog` / `host` false, `side-panel` / `drawer` true).
- Side panel option **`backdrop_close`** (default `true`; `false` renders `data-nowo-ui-side-panel-backdrop-close="false"`).
- **`menu_semantics`** on the `menu` partial and `nowo_ui_kit.theme.menu_semantics` (`null` default = 2.27 markup;
  `menu` = APG menu button with `role="menu"` / `menuitem` and Up / Down / Home / End roving focus in
  `nowo-ui-popover.js`; `disclosure` = no `aria-haspopup`). Popover menus with items only.
- **Focusable scroll regions** (KIT-71, symfony-beacon audit 2026-11-05): opt-in `js/nowo-ui-scroll-region.js`
  makes overflowing table wraps (`[data-nowo-ui-region="table"]`) and `[data-nowo-ui-scroll-region]` elements
  `tabindex="0"` + `role="region"` + `aria-label` while they overflow, also for content inserted later
  (`MutationObserver` + `ResizeObserver`, one pass per animation frame); `table` partial option `scroll_label`.
- `RemoteDialogResponder::fragment(Response)` adds `Vary: X-Nowo-Dialog` (KIT-68).
- **Layers as public API** (THEMING "Layers"): scale tokens `--nowo-ui-z-overlay` (1040), `--nowo-ui-z-modal` (1050),
  `--nowo-ui-z-popover` (1080), `--nowo-ui-z-toast` (1100), `--nowo-ui-z-loader` (1200) as fallbacks behind the
  existing specific tokens (`--nowo-ui-side-panel-z`, `--nowo-ui-menu-z-index`, `--nowo-ui-date-range-z`,
  `--nowo-ui-multi-select-z`); `--nowo-ui-edge-tab-z` (74) documented as public. No `:root` value added.

### Changed

- **Side panel drawer** (overlay layout, or ≤ 767 px): registers with the overlay registry, so the shell header and
  aside become `inert` too (only the main column was). The `aside` keeps its own role (ARIA in HTML does not allow
  `role="dialog"` on `<aside>`); the inert outside is what makes the drawer modal.
- Dialogs opened by `nowo-ui-dialog.js` register with the overlay registry (`kind: 'dialog'`, no shell inert: the top
  layer already does it).

### Security

- REQ-SEC-004 appendix ES (unreleased code, fixed before the tag):
  - **ES-M1:** `X-Nowo-Redirect` targets with dot segments (`/.//evil.example`, `/..//`, `/%2e//`, `/%2E%2E//`,
    `/a/..//`) passed both checks and the browser normalised them to a protocol-relative URL on another origin. The
    client (`sameOriginPath()`) and the server (`RemoteDialogTarget::tryPath()`, also for reduced absolute URLs) now
    refuse any `.` / `..` segment and any `%2e` (either case; decoded once), and anything that decodes or resolves to
    `//…` (also KIT-68 of the symfony-beacon audit of 2026-11-05).
  - ES-L1: an owner removed from the DOM while open is released at once (the shell and the side panel's main column
    no longer stay `inert`).
  - ES-L2: submits use `FormData(form, submitter)` and honour `formaction` / `formmethod` / `formenctype`.
  - ES-I1–I5: an action-less form posts to the dialog's URL; the fragment also loses `iframe[srcdoc]`,
    `meta[http-equiv]`, `<base>`, `<object>` / `<embed>` and inline `on*` attributes; a close queued before a reopen
    no longer tears the new dialog down; `convert_redirects` keeps the redirect's security headers;
    `X-Nowo-Redirect` counts on 2xx answers only.
- Dev dependency `symfony/yaml` 7.4.23 in `composer.lock`.

### Fixed

- Order-dependent Vitest tests (`collapse_panel_controller.test.ts` failed under `--sequence.shuffle --sequence.seed=3`):
  happy-dom binds `Storage` methods on first access, so a `Storage.prototype` spy was either ignored or captured for
  the rest of the file depending on test order. The storage-failure tests of the collapse-panel peer, the sidebar core
  and the theme toggle stub the `window.localStorage` getter instead, and CI runs Vitest shuffled with seeds 1, 2, 3
  and 42.

## [2.27.2] - 2026-11-04

### Fixed

- **Full-height boxes on iOS Safari** (found by symfony-beacon on iPhone): `.nowo-ui-shell`, `.nowo-ui-page`,
  `.nowo-ui-date-range__panel` and the `layout/status.html.twig` body add a `dvh` declaration after their `100vh`
  fallback (`100dvh`, `calc(100dvh - 1rem)`), so the large viewport no longer makes them scroll under the toolbars.
  The demo's `acme-theme.css` shell and guest boxes do the same.

## [2.27.1] - 2026-11-04

### Fixed

- **Side panel on phones** (2.25+, found by symfony-beacon on iPhone): the overlay panel and the ≤ 767 px drawer are
  `100dvh` high (with a `100vh` fallback) instead of `100%` / `100vh`, and the sticky column is capped at `100dvh`, so
  iOS Safari's bottom toolbar no longer covers the last controls; `.nowo-ui-side-panel__body` adds
  `env(safe-area-inset-bottom)` to its bottom padding. USAGE: hide fixed footers and floating launchers while a drawer
  is open.

### Security

- `_menu` link items (hashes and `View\Link`) drop `href`, `style` and `ping` from their `attr`, so the item's own
  href is the only link target and no inline style or tracking ping can be added through it (EH follow-up).
- Attribute names ending in a line feed (`"style\n"`, `"ping\n"`, `"href\n"`, `"onclick\n"`) are refused: the name
  pattern of `Theme` (theme attributes, `nowo_ui_html_attrs`, menu item `attr`) and of `Action::assertAttributes` now
  uses the PCRE `D` modifier, so `$` no longer matches before a final `\n` — such a key slipped past the `on*` refusal
  and the `href` / `style` / `ping` drop, and the browser read it as the bare attribute.
- SECURITY.md names the backslash forms `/\host` and `\\host` next to protocol-relative `//host`: the compact header's
  href check is about the scheme, not the origin.

## [2.27.0] - 2026-11-04

The compact header — the breadcrumb and the page actions in the top bar (compact header
contract v1, approved by symfony-beacon). Opt-in and additive: with the new options left empty, the shells, the page
header, the split header actions, `_menu` hash items with `href` and the `_scripts` output render byte-identical to
2.26.0 (fixtures under `tests/Fixtures/bc-2.26`).

### Added

- **Header slot in the shells**: the `header_context` option of `app_shell_open`, `app_shell` (also the block
  **`nowo_ui_shell_header_context`**) and the legacy `shell` partial renders `<div class="nowo-ui-app-shell__header-context
  nowo-ui-header__context" data-nowo-ui-header-context>` between the header's start and end (theme slot
  `app_header_context`), and the shell root gets `has-header-context`. Blank or whitespace renders nothing.
- **`header_context` partial** (`partials/_header_context.html.twig`): the ready-made filling — the page-actions
  trigger, the home link (square icon button named `nav.home`) and the compact breadcrumb, in that DOM / Tab order,
  each only with content; nothing at all when the three are empty.
- **`header_crumbs` partial** (`partials/_header_crumbs.html.twig`): a one-line breadcrumb (`nav aria-label="Breadcrumb"`)
  whose last level is the current page (`aria-current="page"`, never a link); levels without a link are plain text;
  every label is escaped and carries its full text in `title`; separators come from the
  `--nowo-ui-header-crumbs-separator` token (CSS, never read). With more than `max_visible` levels (default 3) the
  middle ones collapse behind an APG **disclosure** "…" (`aria-expanded` / `aria-controls`, a native `[popover]` panel
  of links driven by `nowo-ui-popover.js`: Escape returns focus, outside click, item click). On phones (≤ 30 rem, CSS
  only) only a "‹" link to the nearest linked ancestor (`breadcrumbs.up`) and the current level show. Data: `crumbs`
  (`View\Crumb`, `{label, href?}` hashes or BreadcrumbKit nodes), `header` (`View\PageHeader`, resolved like the
  page-header trail) or BreadcrumbKit's default trail; the first level is dropped when it is `home_href`
  (`drop_home_crumb`, default true). BreadcrumbKit's icon HTML is never printed.
- **`js/nowo-ui-header-crumbs.js`** (opt-in, not in the default `scripts` list; add `header-crumbs` to
  `script_names`): sets `data-collapsed="true"` on collapsible trails and reveals "…", at start-up and for trails
  inserted later (`MutationObserver`). Without it, or without the Popover API, the whole trail shows on one line, each
  level truncated.
- **`page_actions` partial** (`partials/_page_actions.html.twig`, slot `page_actions`): the square popover `menu`
  (default icon `grid`, label `action.page_actions`, id `nowo-ui-page-actions`) of `View\Action`s and/or hash `items`,
  with the confirm dialogs of its actions after the menu. Nothing without items.
- **`_menu` hash items**: `icon` prints the `_icon` component before the label (modifier `nowo-ui-menu__item--icon`), and
  an item without `href` renders `<button type="button" class="nowo-ui-menu__item" data-nowo-ui-menu-button>` with its
  `attr` (data / aria attributes; `on*` refused), so host scripts (Stimulus actions) can drive it.
  `nowo-ui-popover.js` closes the popover when such a button is chosen. `_menu` also takes `root_class`.
- **Compact page-header presentation**: `presentation: 'standard' | 'compact'` on `nowo_ui_page_header()` (positional
  or in the new options-hash form `nowo_ui_page_header(header, {presentation: …})`), `page/_page_header.html.twig`,
  the scaffold macro and the `page_header` partial. Compact keeps the title as the page's `h1` with `visually-hidden`,
  renders no intro, breadcrumbs or back link, keeps the status badge, the toolbar (unless the actions moved to the bar)
  and the tabs, adds `nowo-ui-page-header--compact` / `data-nowo-ui-page-header="compact"`, and
  `data-nowo-ui-page-header-empty` when nothing visible is left (the box collapses). Host overrides receive
  `presentation` and `title_hidden`; 1.x overrides receive `intro: null`.
- **Presentation resolution**: the option, else the request attribute `_nowo_ui_header_presentation`
  (`Nowo\UiKitBundle\Shell\HeaderPresentation::ATTRIBUTE`, set per request by the host, e.g. from the user's
  preference; an invalid value is ignored), else **`nowo_ui_kit.header.presentation`** (`standard` | `compact`,
  default `standard`). Twig `nowo_ui_header_presentation()` returns the resolved value (global `nowo_ui_header`,
  a stateless `HeaderPresentationResolver`, safe in FrankenPHP workers).
- **`nowo_ui_kit.header.compact_actions`** (`page` | `bar`, default `page`): with `bar`, the page header leaves
  `header.actions` out in the compact presentation (`extra_actions` stay), so the host shows them in the top bar.
- **`nowo_ui_breadcrumb_kit_trail(collection = null, context_key = '')`**: BreadcrumbKit's `breadcrumb_trail()` mapped to
  `list<View\Crumb>` (a level with `linkEnabled: false` has no href); `[]` without BreadcrumbKit. It ignores
  `nowo_ui_kit.breadcrumbs.breadcrumb_kit` (calling it is the opt-in). No BreadcrumbKit release or dependency.
  **`nowo_ui_header_crumbs()`** returns the trail model the partial renders.
- `_icon` kinds **`home`**, **`grid`**, **`chevron_left`** (bootstrap-icons, tabler-icons, `ux_icon`, `svg_inline`).
- Translation keys `nav.home`, `action.page_actions`, `breadcrumbs.more`, `breadcrumbs.up` in the 7 locales.
- Theme slots `app_header_context`, `header_context`, `header_context_home`, `header_crumbs`, `header_crumbs_list`,
  `header_crumbs_item`, `header_crumbs_link`, `header_crumbs_current`, `header_crumbs_up`, `header_crumbs_more`,
  `header_crumbs_panel`, `header_crumbs_panel_link`, `page_actions`.
- Tokens `--nowo-ui-header-context-gap`, `--nowo-ui-header-crumbs-*` (font size, colours, weight, separator and its
  RTL variant, item max, current min, focus inset, panel background / border / shadow) and
  `--nowo-ui-main-padding-top-compact`; `header-crumbs-panel-shadow` has a dark default (`Theme::LIGHT_ONLY_TOKENS`).
- Demo `/demo/compact-header` (Standard / Compact, six-level trail, RTL, strict CSP) with a Playwright suite: axe in
  light and dark, 320 / 375 / 1280 px without horizontal scroll, Tab order, the two menus, no-JS, landmarks, CSP, RTL.

### Changed

- The split page header's "more" menu (`header_actions`) now includes the `page_actions` partial
  (`page_actions_slot: false`): the markup is unchanged, and a host override of `menu` serves both places.
- `nowo-ui-popover.js`: a menu whose root has `nowo-ui-menu--start` or `data-nowo-ui-popover-align="start"` places its
  panel on the toggle's start edge (the right edge in RTL); end-aligned menus are placed as before. Existing menus
  with `align: 'start'` therefore open from their start edge now.
- Hash items of `_menu` without `href` (and so of `page_actions`) keep only the `data-*` / `aria-*` entries of their
  `attr`; `on*` still fails, anything else (`style`, `type`, `formaction`, `popovertarget`…) is dropped. Link items keep
  their 2.3 behaviour.
- The compact header drops link targets with an unsafe scheme: crumb hrefs (the level renders as text and is never the
  "‹" link), `home_href` and `page_actions` hash item hrefs (the item becomes a button). Allowed: relative URLs, `#…`,
  `http`, `https`, `mailto`, checked as a browser reads them (case, tabs and line breaks, leading controls). New Twig
  function `nowo_ui_safe_href()`.
- The page-header presentation ignores any value but `standard` / `compact` (a host context variable that happens to be
  called `presentation`, an object or a boolean), and `title_hidden` must be `true`. A page header rendered in a
  sub-request falls back to the main request's `_nowo_ui_header_presentation`.
- `js/nowo-ui-header-crumbs.js` observes `document.documentElement`, so trails still collapse after a Turbo Drive visit
  replaces `<body>`.

### Security

- **Popover menu panel `id` escaped** (`_menu.html.twig`, since 2.4.0): with `popover: true` the panel's `id` was printed
  unescaped inside a raw attribute string, so a menu `id` containing a quote could add attributes (for example an
  `on*` handler) to the panel. Reachable in 2.4 – 2.26 through `_menu` `id` and the split header's `more_id` (2.21; `row_actions`
  passes no id and the kebab escapes its own); 2.27 added `page_actions` `id` and `header_context` `actions_id`. The
  id is now escaped (`html_attr`); output only changes for ids with characters that need escaping. Low: it needs a host
  that builds a menu id from untrusted data.

## [2.26.0] - 2026-11-04

Avatars, the shared person picture of the kit and the feature bundles (avatar contract v1.1, §9).

### Added

- **`Nowo\UiKitBundle\Avatar\AvatarUrlPolicy::sanitize()`** and the **`nowo_ui_avatar_url`** Twig filter: the only
  picture URLs that reach `<img src>` are `https://` URLs without userinfo and same-origin paths starting with a single
  `/`. `http:`, `javascript:`, `data:` (including `data:image/…`), `blob:`, protocol-relative `//host`, backslashes,
  control characters / whitespace (also a trailing line feed), quotes, `<`, `>`, backtick, IPv6-literal hosts, ports
  outside 1–65535 or with a leading zero (`:0`, `:0443`), strings that are not valid UTF-8 and anything over 2048 bytes
  give `null` (the initials). The partial prints the accepted URL as a string,
  so a `Twig\Markup` value is escaped too. One case table (`tests/Fixtures/avatar/url-policy-cases.json`) drives the
  PHP and the JS tests. Bundles that require UiKit
  call the PHP class instead of keeping a copy.
- **`js/nowo-ui-avatar.js`**, in the default `scripts` list: one capture-phase `load` and one capture-phase `error`
  listener on the document (no inline handlers), for `img.nowo-ui-avatar__image` and for `img[data-nowo-avatar-image]`
  (bundles that only suggest UiKit opt in with the attribute). `load` adds `is-loaded` to the wrapper; `error` removes
  the picture and `has-image`, and remembers the URL for the page's lifetime (a later fragment with that URL loses its
  picture before it is fetched again). Pictures that finished before the script ran are settled at start-up, and the
  same client-side URL check as the server runs again.
- `partials/_avatar.html.twig`: the **`xs`** size (20 px, dense table cells), and the `name`, `decorative` and `attr`
  (`data-*` only) options.

### Changed

- **`partials/_avatar.html.twig` is the single shared avatar markup.** The initials are always printed; a picture that
  passes the policy goes over them (`<img class="nowo-ui-avatar__image" alt="" width height loading="lazy"
  decoding="async" referrerpolicy="same-origin">`, sizes xs 20 / sm 24 / default 32 / lg 44) and the initials hide
  only after `load`, so a broken picture degrades to the initials even without JavaScript. With `alt` or `name` (and
  not `decorative`) the wrapper is `role="img"` with `aria-label`, so the name survives the fallback; otherwise it is
  `aria-hidden`. No inline style or handler.
- Avatar initials contrast: the text colour is now `color-mix(primary 70%, --nowo-ui-text)` instead of the primary
  colour (4.18:1 → about 6:1 on the default theme, WCAG AA; found by the avatar e2e axe run).
- `_user_menu` (and so the shell's `avatar_src`) passes `name` and `avatar_src` through the partial: the picture is
  filtered by the policy, and both avatars are decorative (the summary has its own label, the panel prints the name).

## [2.25.0] - 2026-11-04

Side panel component (start/end, inline/drawer, toggle, shortcuts, inert handling)

### Added

- **Side panel / drawer** (2.25, partials `side_panel`, `side_panel_toggle`, `side_panel_container`, slots
  `side_panel*`, and **`js/nowo-ui-side-panel.js`**): a complementary panel at the end (default) or start side —
  an inline column beside the content on wide screens, an overlay full-height drawer at ≤ 767 px (or always with
  `layout: 'overlay'`). The `aside` is named by its heading (`<id>-title`, `tabindex="-1"`), which takes the focus on
  open; closing returns focus to the toggle that opened it; Escape closes; open / close are announced in a polite
  status region. Inline mode has no focus trap; the drawer shows a backdrop (click closes), makes the container's main
  column `inert` (an `inert` set by the host is never removed) and cycles Tab inside. Toggles carry `aria-controls` /
  `aria-expanded`, an optional icon (`tabler:message-circle`, falling back to the visible label), a count badge that
  is part of the accessible name (0 hides it: the name is the bare label) and an optional shortcut
  (`aria-keyshortcuts`; none by default). Works without JavaScript: the toggle and close controls are links to the
  host's open / closed URLs. The body comes from `content_template` + `content_context`, the embed block
  `nowo_ui_side_panel_body` or `content` (**trusted HTML only**, printed raw: never user or tenant input). A toggle
  that draws its icon carries the stable, public modifier class `nowo-ui-side-panel-toggle--icon`.
  `href` / `close_href` must be host-generated URLs, and host sanitizers must strip `data-nowo-ui-*` from user HTML
  (see USAGE). Events `nowo-ui:side-panel:open` / `close` (`{ id, source }`) to persist the state, and
  `window.NowoUiSidePanel` (`open(id, { focus })`, `close`, `toggle`, `isOpen`, `setCount`). Tokens
  `--nowo-ui-side-panel-width` / `-bg` / `-border` / `-shadow` / `-backdrop` / `-z`; no inline styles or handlers.
  Opt-in: no existing partial, slot default or the default `scripts` list changes. Demo: `/kit/side-panel`. First
  consumer: the WikiBundle 1.16 comments panel.

## [2.24.0] - 2026-11-03

accessible treeview partial (APG) with lazy children, keyboard move and drag-and-drop events

### Added

- **`tree` partial** (2.24, slots `tree`, `tree_item`, `tree_link`, `tree_group`) and **`js/nowo-ui-tree.js`**: a
  navigation tree following the WAI-ARIA APG treeview (`ul[role=tree]` > `li[role=none]` > `a[role=treeitem]` +
  `ul[role=group]`, `aria-level` / `setsize` / `posinset` / `expanded` / `owns` / `current`). One tab stop (roving
  tabindex), Up / Down / Right / Left / Home / End, `*` expands the siblings, type-ahead; lazy children from a JSON URL
  (built with DOM APIs, safe links only); `nowo-ui:tree:toggle` after each fold change (persist it), and on `movable`
  trees the cancellable `nowo-ui:tree:move` (Alt+arrows, the keyboard alternative to dragging) and
  `nowo-ui:tree:drop` (pointer drag with a drop line and auto-expand) for the host to move nodes;
  `announceTree()` for a polite result. No inline handlers or style attributes. Opt-in: no existing partial, slot
  default or the default `scripts` list changes, so existing pages render byte-identical. Group ids are prefixed with
  the tree id (`attr.id` or a generated one) and sanitised; the current node's ancestors are always expanded; solid
  focus ring (`--nowo-ui-focus-ring-color` overrides) and an AA badge colour (`--nowo-ui-tree-badge-text`); the
  chevron mirrors in RTL, the toggle has a pointer once the script runs and a 2rem target on coarse pointers. First
  consumer: WikiBundle
  1.14's page tree.

## [2.23.1] - 2026-11-03

card intro text meets WCAG AA contrast (optional --nowo-ui-card-intro-text token)

### Fixed

- Card intro (`.nowo-ui-card__intro`, e.g. the section intro of the settings scaffold) failed WCAG AA colour contrast on
  the bootstrap5 stack: plain muted `#64748b` on Bootstrap's `.card-header` cap (`rgba(33, 37, 41, 0.03)` over the white
  card, `#f8f8f9`) measured **4.48:1** (< 4.5:1 for 0.875rem text). CSS only, no markup change: the intro colour is now
  `var(--nowo-ui-card-intro-text, color-mix(in srgb, var(--nowo-ui-muted) 85%, var(--nowo-ui-text)))` (new optional
  component token, docs/THEMING.md). With the default palette it computes to `#57667c` in light mode (was `#64748b`)
  and `#a0adc0` in dark mode (was `#94a3b8`); it follows host `muted` / `text` remaps. Ratios measured in the demo
  (settings scaffold, Bootstrap 5.3.3 in the `base` layer and unlayered): light **4.48:1 → 5.50:1**; dark **6.53:1 →
  7.37:1** (layered) and **5.57:1 → 6.28:1** (unlayered). On a card without a header background (custom / tailwind
  stacks, white card): light 4.76:1 → 5.84:1, dark 6.96:1 → 7.85:1. New demo e2e `card-intro-contrast.spec.ts`
  (computed ratio ≥ 4.5 and axe `color-contrast` in light and dark, layered and unlayered Bootstrap). Hosts that
  excluded `.nowo-ui-card__intro` from axe can drop the exclusion.

## [2.23.0] - 2026-11-02

Opt-in per-item attributes on Stat / PageStatus / DetailItem, infinite and responsive list pagination (list-pagination peer, pager links always rendered), provider-dependent form fields (visible-when peer: hidden + inert, never disabled or cleared), window.confirm fallback when the confirm peer is missing, path-only error retry link. Defaults render byte-identical to 2.22. See [UPGRADING](https://github.com/nowo-tech/UiKitBundle/blob/v2.23.0/docs/UPGRADING.md#to-2230).

### Added

- `attributes` on `View\Stat` (tile), `View\PageStatus` (badge) and `View\DetailItem` (item, e.g. a `facts` cell),
  plus `valueAttributes` on `Stat` / `DetailItem` (the value `<dd>`): host hooks for live updates
  (`data-detail-status`, `data-uptime-24h`…), validated with `Action::assertAttributes()` (no `on*`), printed escaped.
- Pagination modes: `View\Pagination::$mode` `pager` (default) | `infinite` | `responsive` (`modeNarrow`, `modeWide`,
  `breakpoint` default `(max-width: 900px)`, `autoLoads` default 3), `withMode()`, `isProgressive()`; the
  `_pagination_mode` partial adds the peer contract to the `pagination` / `pagination_compact` partials (pager links
  kept as the no-JS fallback); the list scaffold marks its rows `data-nowo-ui-list-rows`; new Stimulus peer
  `list-pagination` (IntersectionObserver auto-load, "Load more" button, same-origin fetch of the next page's full HTML,
  rows-only append, `history.replaceState`, live region, `nowo-ui:rows-appended`, live `matchMedia` switching).
- Provider-dependent fields: Stimulus peer `visible-when` (hidden + inert + aria-hidden, never disabled or cleared),
  `Form\VisibleWhen` (`attributes()`, `fromOption()`, `rowAttr()`, `containerAttributes()`) and the Twig function
  `nowo_ui_visible_when()`.
- Translations `pagination.load_more`, `pagination.loaded`, `pagination.load_error` (7 locales).
- Demo routes `/kit/2.23/item-attributes`, `/kit/2.23/pagination/{pager|infinite|responsive}`,
  `/kit/2.23/provider-fields` with Playwright e2e (phone and desktop widths, axe) and the demo Stimulus app
  `demo/symfony8/public/js/demo-peers.js` (`pnpm run build:demo-peers`).

### Security

- Audit CK L1: `js/nowo-ui-confirm.js` fails closed for `confirm-submit` forms submitted without the peer connected
  (`window.confirm()` fallback; `blocked` stays cancelled, an empty message passes).
- Audit CK L2: the `confirm-submit` peer clears `approved` in a `finally` around the replayed `requestSubmit()` /
  `click()`.
- Audit CS L1: `list-pagination` refuses redirects (`redirect: 'error'`), rejects non-`basic` / off-origin
  responses and strips `on*`, `srcdoc` and `javascript:` URLs from imported nodes.
- Audit CS L2: the L1 fallback parses `blocked` like Stimulus (`""`, `1`… block); the `confirm-submit` peer deletes
  its mark on `disconnect()`.
- Audit CS info: `pathOnlyUrl()` ignores leading C0 controls; `visible-when` resolves ids inside the form only and
  lifts `required` on hidden rows (restored when shown).
- Audit CK O1: the error page retry URI is path-only (`ErrorPageExtension::pathOnly()`; `pathOnlyUrl()` in the
  countdown as defence in depth).

### Fixed

- Demo e2e "list: the table turns into labelled cards on a phone" expected `display: grid` for labelled cells; since
  2.11 they are blocks with a positioned label (test aligned, no CSS change).

## [2.22.0] - 2026-11-02

Opt-in row_actions_confirm (inline default byte-identical, native, dialog) with a missing-peer console warning, iOS date-input width fix, release-status route on #[Route] (same name/path), configurable timeouts, 100% PHP/TS line coverage. See [UPGRADING](https://github.com/nowo-tech/UiKitBundle/blob/v2.22.0/docs/UPGRADING.md#to-2220).

### Added

- `nowo_ui_kit.row_actions_confirm` (`inline` default | `native` | `dialog`) and the `_row_actions` option `confirm_mode`: a 1.x POST hash's `confirm_message` can use the UiKit confirm contract (the `confirm-submit` Stimulus peer attributes) instead of the inline `onsubmit="return confirm(…)"` handler, in `_row_actions_form` and `_row_actions_legacy` (REQ-UI-003). Default output is byte-identical to 2.21 (`RowActionsConfirmBcTest`, fixtures `tests/Fixtures/bc-2.21`); opt-in output is pinned in `tests/Fixtures/confirm-contract-2.22`. See [ROW_ACTIONS.md](ROW_ACTIONS.md#confirm-contract-for-post-hashes-222).
- `js/nowo-ui-confirm.js` warns in the console (once per form) when a `confirm-submit` form (`row_actions_confirm` / `confirm_mode` `native` | `dialog`) submits with no peer connected; the peer marks the elements it connects to with `Symbol.for('nowo-ui.confirm-submit')` (a property, not an attribute). Documented the peer requirement and the host `attr.onsubmit` difference in [CONFIGURATION.md](CONFIGURATION.md#row-actions-confirm-222).
- `nowo_ui_kit.release_check.timeout` (default `5.0` s) and `release_check.releases_timeout` (default `8.0` s): the GitHub request timeouts of the release check are configurable (0.1–60 s) and documented with the timeout hierarchy ([CONFIGURATION.md](CONFIGURATION.md#release-check-timeouts-req-runtime-001), REQ-RUNTIME-001). Defaults unchanged.
- `make validate-translations` (and CI) checks key parity of every locale against `en`, not only YAML syntax (`.scripts/check-translation-parity.php`, REQ-MAKE-004). CI also runs `composer igor` (REQ-CS-008).
- Overridable `<subpath>` table, freeze rule and override procedure in [USAGE.md](USAGE.md#overriding-templates-req-twig-001) (REQ-TWIG-001).

### Changed

- The release-status route is declared with `#[Route]` on `ReleaseStatusController`; `Resources/config/routes/release_check.yaml` remains the opt-in import (now a thin `type: attribute` import). Route name `nowo_ui_kit_release_status`, path `GET /_nowo-ui/release/status` and the import line are unchanged; the route's `_controller` default is now the class name (a public alias points it at the same `nowo_ui_kit.release_status_controller` service) (REQ-SF-004).
- PHP-CS-Fixer import rules (`fully_qualified_strict_types`, `global_namespace_import`, `ordered_imports`, `no_unused_imports`) and Rector `php82` set; code reformatted, no behaviour change (REQ-CS-001, REQ-CS-003).
- `release-check` runs in the canonical order with `cs-fix` and translations parity; `test-coverage` fails under 99% (REQ-MAKE-002). Integration tests live in `tests/Integration` (REQ-TEST-002). PHP and TS line coverage are 100% (REQ-TEST-003).
- Demos publish their port on `127.0.0.1` only; `.env.example` comments every variable (REQ-DEMO-003).
- Repository hygiene: canonical issue / PR templates, `.github/SECURITY.md` lists 2.x, README `## Documentation` canonical list with Engram, CONTRIBUTING links the Code of Conduct and documents the Cursor Agent settings, TOCs, Spec Kit inventory covers all of `src/` with specs for 2.18–2.21.

### Fixed

- `.scripts/check-twig-extra.sh` no longer reports "Twig does not apply": under `pipefail`, `find | grep -q` failed with SIGPIPE and hid the bundle templates, so the REQ-TWIG-004 checks were skipped.
- iOS WebKit: a native `input[type=date]` in kit filters / forms (`.nowo-ui-filters`, `.nowo-ui-filter-bar`, `form.nowo-ui-form`, dialog forms) fills its field (`appearance: none; min-width: 0` under `@supports (-webkit-touch-callout: none)`); iOS ignored `width: 100%`. CSS only, no markup change.

## [2.21.0] - 2026-11-01

Detail page patterns from Symfony Beacon's UI standardisation: status badge, split header actions, key figures and
the compact details grid, plus font preload tags

### Added

- **Status next to the title**: `View\PageStatus` (label translated by the host, tone `success` / `danger` / `warning`
  / `neutral` / `info`, optional `title` tooltip) on `PageHeader::$status` (`withStatus()`); rendered by the new
  theme partial **`page_status`** (slots `page_status` + `badge_<tone>`) inside a `page_title_row` wrapper. The scaffold
  page header passes it pre-rendered as `status_badge` to host `page_header` overrides.
- **Split header actions**: `PageHeader::$actionsLayout` (`toolbar` default \| `split`, `withSplitActions()`) and the
  new theme partial **`header_actions`** — square icon buttons (`aria-label` + `title`), at most one primary button and
  the square "more" menu (popover) with the rest, destructive actions last and in red; POST / confirm / dialog actions
  render as menu items and their confirm dialogs **outside** the popover panel. `View\HeaderActions::split()` holds
  the rules (`icons`, `primary`, `more`, `confirmActions()`), Twig `nowo_ui_header_actions(actions)`; `extra` takes
  host markup after the icon buttons (share dialog, watch toggle). Slot `header_actions`; icon `more` (vertical dots)
  in every icon set.
- `Action::withDisplay(display, icon = null)` and `Action::asIcon(icon = null)`: immutable copies marked icon-only (or
  another display mode) — `display: icon` puts an action among the icon buttons of a split header.
- `menu` partial: `square: true` paints an icon-only toggle like the icon buttons next to it (slots `btn_secondary` +
  `btn_icon` + the new `menu_toggle_square`; same width and height); `menu_items: true` draws POST / confirm / dialog
  actions as `menu_item`s (the `action` partial's new `menu_item` option) instead of toolbar buttons.
- **Key figures row**: `View\Stat` (label, value, hint, tone, href) and the theme partial **`stat_row`** (a `<dl>` of
  compact tiles; slots `stat_row`, `stat`, `stat_label`, `stat_value`, `stat_hint`); `ShowPage::$stats` renders it above
  the sections (block `nowo_ui_show_stats`).
- **Compact details grid**: `DetailSection::$layout` `facts` (label over value, several per row) — the `detail_list`
  partial with `modifier: 'facts'` and the new slot `detail_list_facts`.
- **Font preload** (Beacon KIT #24): `nowo_ui_kit.font_preload` (`fonts` URLs and / or a Vite `manifest` with `entry`,
  `prefixes`, `base`) and Twig `nowo_ui_font_preload()` print `<link rel="preload" as="font" type crossorigin>` after
  the viewport meta of the document and error layouts (`Theme\FontPreload`, manifest memoized per build — FrankenPHP
  worker safe; font preloads need no CSP nonce).
- CSS tokens `--nowo-ui-header-actions-gap`, `--nowo-ui-stat-*`, `--nowo-ui-detail-facts-*` (light / dark through the
  base tokens); no inline styles or SVG.
- Demos: the order page (`/page-contract/orders/{id}` and the default-theme view) shows the status badge, icon actions,
  the primary button, the "more" menu with a confirm-protected delete, the key figures and the details grid; Playwright
  e2e with axe (`@axe-core/playwright`) on that page.

### Changed

- Nothing for existing pages: without the new options (no status, `toolbar` actions layout, no stats, list sections,
  menus without `square` / `menu_items`, no `font_preload`) the scaffolds, partials and layouts render byte-identical
  to 2.20 (`DetailPagePatternsBcTest` compares them with 2.20.0 renders).

## [2.20.0] - 2026-10-31

Sortable column headers in the list scaffold and the `table` partial

### Added

- **`Listing\SortRequest`**: the validated sort of a server-side list — `fromRequest()` / `fromQuery()` check `sort` /
  `dir` against a whitelist (key => first-click direction; unknown key → the default sort, unknown direction → the
  key's first-click one, never an error), `fieldsOf()` (whitelist from `Column`s / `ListingField`s / a listing
  definition), `nextDirection()`, `query()`, `linkQuery()` (current query + next sort, page parameter dropped),
  `withPageParam()` and `sortRows()` (rows built in PHP: empty values last, stable, natural strings).
- **Server-side sortable headers**: `ListPage` / `Table` take `sorting:` (a `SortRequest`); sortable columns link to the
  next order keeping the filters and rows per page and going back to page 1 (the pagination's page parameter); the
  sorted `<th>` carries `aria-sort`.
- **Client-side sortable headers**: `clientSort: true` on `Table` / `ListPage` (lists rendered whole; a `ListPage`
  with more than one page is rejected) — `data-controller="table-sort"` on the `<table>`, `data-sortable` /
  `data-sort-type` / `data-sort-first` on the headers, `data-sort-value` on default cells — and the Stimulus peer
  `table-sort` (`stimulus-peers/table_sort_controller.ts`: text / number / date, `data-sort-value`, empty values last,
  stable, pinned rows, column spans, `table-sort:sorted` event; 100 % statements in Vitest).
- `Column`: `sortKey` (whitelisted key, default the column key), `sortFirst`, `sortType`, `sortValueKey`,
  `isSortable()`, `sortField()`. `ListingField`: `sortKey`, `sortFirst`; `listing_head` takes `sorting` (server links)
  or `client_sort` (buttons). `Table`: `sorting`, `isSortedBy()`, `ariaSort()`, `sortQuery()`.
- Theme partial **`sort_header`** (`partials/_sort_header.html.twig`): label, direction arrow, visually hidden hint;
  a link (`href`) or a `table-sort` button; reusable in host `<th>` cells. Slot `sort_button`. Canonical icons `sort`,
  `sort_asc`, `sort_desc` in every icon set. Strings `table.sort.hint_asc` / `table.sort.hint_desc` in the 7 locales.
  Tokens `--nowo-ui-sort-hover`, `--nowo-ui-sort-icon-opacity`.
- Demos: the Orders list sorts on the server (`SortRequest`), the dashboard's recent orders in the browser; the
  kitchen sink shows both (`kitchen_tables`).

### Changed

- Sortable header links (1.x `sortable` columns with `sort:` / `direction:`) print the label, an arrow icon and a
  visually hidden hint instead of the CSS `::after` arrow, and drop the page parameter (a new order starts on page 1).
  The `sort` / `direction` query parameters of those links are unchanged. Tables without sort information render the
  same markup as 2.19.

## [2.19.0] - 2026-10-30

Every UiKit form is a Form Type (REQ-TWIG-005)

### Changed

- **No raw form markup left in the kit views.** The partials that still printed a hand-written `<form>` / `<input>` /
  `<select>` render Form Types through `form_start` / `form_label` / `form_widget` / the child `form_row` loop /
  `form_end`. The requests are unchanged (URL, method, field names and values, field order, button markup, classes,
  `data-*` attributes); the markup differs only in attribute order and `form_div_layout` details (`data-x=""`,
  `selected="selected"`, `checked="checked"`, `/>`):
  - `row_actions`: a 1.x POST hash (`tag: form`) — `Form\HiddenFieldsType` with `csrf_token` in `csrf_field`; the
    form keeps `class="nowo-ui-row-actions__form"`, the transitional `confirm_message` handler and `attr` (the kit's
    `class` / `onsubmit` win, as before).
  - `user_menu`: the logout form (`logout_path` + `logout_csrf` → `_csrf_token`).
  - `locale_switcher`: entries with `form_action` (`csrf_field` / `csrf_token`, `redirect`).
  - `filters`: `Form\SearchFilterType` (GET, `q_name`, input id `nowo-ui-filter-q`, visually hidden label).
  - `pagination_compact`: the per-page form — `Form\PerPageType` (other query parameters as hidden fields, nested
    names such as `status[0]` kept, then the select with its id, classes, `data-nowo-ui-autosubmit` and slot
    attributes).
  - `segmented`: the plain-checkbox mode (`name`, `checked`, `value`, `id`) is a `CheckboxType` view; without `id`
    the input gets the generated id (`prefs_involved` for `prefs[involved]`).
  - `_action_form_view`: the hidden fields of a shared action `FormView` print through `nowo_ui_form_hidden()` (the
    `hidden_widget` block of `form/nowo_ui_kit_fields.html.twig`, same markup) instead of a hand-written input.
  - Kitchen sink demo view: its controls are Symfony Forms passed by the demo controller (`kitchen_forms`); without
    them (a host without symfony/form) those samples are skipped. Demo app shell: the void dialog posts a Form.
- The type-to-confirm input of `confirm` / `page/confirm` stays a nameless control that is never submitted (browser
  validation only) — a documented REQ-TWIG-005 exception (`twig-005-ignore`).

### Added

- `make check-no-raw-html-form` (`.scripts/check-no-raw-html-form.sh`), wired into `release-check` and CI: fails on
  raw `<form` / `<input` / `<textarea` / `<select` in `src/Resources/views` and `demo/*/templates` outside the form
  themes (`src/Resources/views/form/`), the deprecated `*_legacy` fallbacks and `twig-005-ignore` controls.
- `Form\HiddenFieldsType`, `Form\SearchFilterType`, `Form\PerPageType` and `Form\UiFormViews`; Twig
  `nowo_ui_form(kind, options)` (`hidden`, `search`, `per_page`, `checkbox`) and `nowo_ui_form_hidden(field)`;
  form theme `form/nowo_ui_kit_fields.html.twig`; dispatcher `partials/_ui_form.html.twig` (internal).

### Deprecated

- The raw fallbacks of those partials (`_row_actions_legacy`, `_user_menu_logout_legacy`, `_locale_switcher_legacy`,
  `_filters_legacy`, `_pagination_per_page_legacy`, `_segmented_legacy_checkbox`): rendered with a deprecation when
  symfony/form or its Twig extension is missing, or a field name is not a valid form field name. Removed in 3.0.

## [2.18.0] - 2026-10-30

POST actions without a raw `<form>` (REQ-TWIG-005)

### Changed

- **Actions** (`partials/_action_post.html.twig`): a POST `View\Action` that carries a `csrfToken` instead of a
  `form` no longer renders a hand-written `<form>` / `<input>`. UiKit builds a nameless CSRF-only form for it
  (`Form\ActionCsrfType`: one hidden field named `csrfField`, default `_token`, holding the token; the form's own CSRF
  protection is off, so there is no second token) and renders it through `form_start` / `form_end`
  (`_action_form_view`), like an action with a `form`. The request is unchanged: same URL, `method="post"`, same
  `_token` (or custom `csrfField`) name and value, `_method` for PUT / PATCH / DELETE, same button markup, classes,
  `data-*` / `disabled` attributes, `class="nowo-ui-action__form"` and `id` (type-to-confirm). Only the order inside
  the form differs: the token now follows the button and `_method` is printed by `form_start` (`<input … />`). Used by
  toolbar actions, row actions, the confirm dialog and the `page/confirm` scaffold.

### Added

- `nowo_ui_action_form(action)` (Twig, `ThemeExtension`): the `FormView` a POST action renders — its `form`, else the
  CSRF-only form of its `csrfToken`; null for GET actions.
- `Form\ActionCsrfType` (CSRF-only Form Type, `ActionCsrfType::createActionView()`), built on a standalone form
  factory (core types only: host type extensions do not change the action forms), service
  `nowo_ui_kit.action_form_factory` (registered only with symfony/form).

### Deprecated

- The raw `<form>` fallback (`partials/_action_post_legacy.html.twig`) for a POST action without a `form` when
  symfony/form or its Twig extension (`form_start`) is missing, or when `csrfField` is not a valid form field name
  (for example `token[x]`). It triggers a deprecation and will be removed in 3.0: install symfony/form, or pass a
  CSRF-only `FormView` as `Action::$form`.

## [2.17.5] - 2026-10-30

Tour tab without layout shift

### Fixed

- **Tour** (`partials/_tour.html.twig`, Stimulus peer `product-tour`): the root is rendered with the `hidden`
  attribute and the peer removes it on `connect()`. Until then the "Tour this page" edge tab no longer sits in the page
  flow, where it pushed the page title down until the stylesheet made it `position: fixed` and everything jumped back
  up (cumulative layout shift). CSP-proof (an HTML attribute, no `style=`) and not overridable by a framework's
  `[hidden] { display: none !important }` (the tab only appears once the peer runs). Without JavaScript the tour (and
  its tab) stays hidden — it cannot run there anyway. Regression tests: the partial renders the root `hidden`, the peer
  shows it on connect.
- The link mode of `partials/_edge_tab.html.twig` (e.g. "Read this chapter in the manual") is unchanged: it has no
  script and must keep working without JavaScript, and hiding it with an attribute that a stylesheet reveals would keep
  it hidden for good under Tailwind v4's preflight (`[hidden] { display: none !important }` in the `base` layer).

## [2.17.4] - 2026-10-30

Page contract without Twig deprecations

### Fixed

- **Page contract** (`PageContractTestCase::assertExtendsScaffoldOrUnique()`): the inheritance chain no longer calls
  `Twig\Environment::mergeGlobals()` (deprecated since Twig 3.14) nor `TemplateWrapper::unwrap()` without arguments
  (deprecated since Twig 3.30). It renders the page with Twig's profiler and reads each parent from its profile, so a
  bundle can run its contract test with `failOnDeprecation="true"` without `ignoreIndirectDeprecations="true"`. Same
  verdicts as before: an error inside a block is still ignored, a dynamic `extends` that fails is still thrown. A
  regression test proves the helper triggers no deprecation.

## [2.17.3] - 2026-10-29

Burger tap target on phones

### Fixed

- **Burger** (`.nowo-ui-burger`, app shell and `_burger` partials): `flex-shrink: 0` and a 32×32px minimum, so a
  crowded phone header (a flex row with `min-width: 0`) no longer squeezes it to its 20px glyph. A regression test also
  pins the skip link to the theme's surface / text pair, which keeps it readable in dark themes.

## [2.17.2] - 2026-10-28

Dependency update

### Changed

- **Dependencies updated** within their constraints: Symfony 8.1.9 patch releases, PHPStan 2.3.3, Rector 2.8.1 (development); Vite 8.3.5 and Vitest 4.1.12 (asset build). No change in the bundle's behaviour or configuration.

## [2.17.1] - 2026-10-28

### Fixed

- **Tab icons with a prefixed name** (`tabler:bug`, `bi:gear`) render only with an icon set that has them: `ux_icon`,
  or the matching font set (`tabler-icons` / `bootstrap-icons`) without the prefix. With any other set the tab shows
  its label only, instead of a broken `bi bi-tabler:bug` class (bundles pass Tabler names to every host).

## [2.17.0] - 2026-10-28

Icons on area navigation and settings section tabs

### Added

- **`AreaNavItem::$icon`** and **`SettingsSection::$icon`** (optional, last constructor argument): the page header's
  area navigation and the settings scaffold's section tabs pass them to the tabs partial, so a bundle's own tabs
  follow the host's tab style (`data-tab-style`, 2.16) like any other tab row. Without an icon nothing changes.

## [2.16.1] - 2026-10-28

### Fixed

- **Icon-only tabs**: the tooltip of the first (and last) tab of a row starts at the tab's outer edge, so it no longer
  runs off the left (right) side of the page; the edge rules were less specific than the centring rule.

## [2.16.0] - 2026-10-28

Tab icons and the host's tab style (text, icon + text, icon only)

### Added

- **Tab icons** (`partials/_tabs.html.twig`): an item may carry `icon` (a canonical kind or an icon name such as
  `tabler:bug`, rendered by `components/_icon`). It then renders `<span class="nowo-ui-tabs__icon">` and
  `<span class="nowo-ui-tabs__label">`, and `data-rail-label` with the label. Items without an icon, and every item
  with `icon_set: none`, render exactly as before.
- **Tab style** (`data-tab-style` on any ancestor, usually `<html>`): absent or `text` shows the label only (the
  default, no visual change); `icon-text` shows icon and label; `icon` shows the icon, keeps the label as the
  accessible name (visually hidden) and visible on the current tab, and shows it as a tooltip on hover and keyboard
  focus. Under 30rem, `icon-text` rows of five or more tabs behave like `icon`, so they stay on one line.

## [2.15.4] - 2026-10-27

Bootstrap theme, form rows, file inputs, light-only palette tokens and back link fixes

### Fixed

- **back_link**: with `icon_set: none` the label is printed once. That set renders an icon as its label text, so the
  partial printed "Dashboard Dashboard"; it now prints no icon span at all.
- **Bootstrap form rows**: the `form_row` and `form_row_check` slots default to `mb-3` on Bootstrap (`bootstrap`,
  `bootstrap5`, `bootstrap4`, `tabler`), so text rows of the UiKit form theme are spaced like checkbox rows and like
  `bootstrap_5_layout`. A class the row already has (`row_attr`, FormKit's `mb-3` fallback) is not added twice, the
  form flex gap of `nowo-ui.css` already gives that rem back, and list filter grid fields drop the margin (the grid gap
  spaces them). Tailwind / Foundation / none keep no row class (the form flex gap spaces rows there).
- **File inputs**: the UiKit form theme gives `<input type="file">` the `input` slot (Bootstrap `form-control`, plus
  `input_invalid` on errors); it was skipped.
- **Bootstrap dark mode**: the theme boot, the theme toggle and OS colour-scheme changes set `data-bs-theme` together
  with `data-theme`, so Bootstrap 5.3 components follow the kit theme. It is set on every stack (no other stack reads
  it); `<html data-nowo-ui-bs-theme="off">` leaves it to the host. The toggle peer now also follows OS
  `prefers-color-scheme` changes live while no theme is stored or server-preferred.
- **`theme.tokens` without `tokens_dark`**: host / bundle `tokens` for a palette token that has a UiKit dark default
  (`text`, `surface`, `border`, `primary`, `muted`, the status colours, …: `Theme::LIGHT_ONLY_TOKENS`) are emitted
  for light mode only (`:root:where(:not([data-theme=dark]))`, same specificity as `:root`). Under
  `data-nowo-ui-host-tokens` the UiKit dark defaults have zero specificity, so a plain `:root` value also won in dark
  mode (dark text on a white surface). Dark mode now keeps the UiKit dark defaults unless `tokens_dark` sets the token;
  other tokens (radii, fonts, metrics, component tokens) still apply in both modes. See
  [UPGRADING](UPGRADING.md#to-2154).

## [2.15.3] - 2026-10-26

The date-range panel is repositioned when its size changes

### Fixed

- **date-range**: the open panel is repositioned whenever its size changes (`ResizeObserver`). Cally renders its months after the panel is first measured, so 2.15.2 placed a still-short panel below the control and the grown calendar overflowed the viewport again.

## [2.15.2] - 2026-10-26

The date-range popover always stays whole inside the viewport

### Fixed

- **Date-range panel out of the viewport** (2.15.0, `date-range` peer): when the popover fitted neither below nor
  above the control it was placed below and its bottom overflowed the viewport (e.g. a two-month calendar at
  1280×720 with the field in the 4th row of a filter grid), so the lower days could not be reached with the pointer.
  The panel is now moved up until it is whole inside the viewport (it may cover the control); its height is capped
  to the viewport minus the margins (inline `max-height`, so a taller panel scrolls inside), and the left edge is
  clamped between both margins. Placement below / above and keyboard behaviour are unchanged.

## [2.15.1] - 2026-10-26

Date-range filters submit a nameless form whose request carries only a range; dev dependency bumps (assets unchanged); twig include fixes; worktree-friendly co-author check.

### Fixed

- **Date range in a nameless GET form** (2.15.0): Symfony only submits a form without a root name (FormKit's GET
  filter forms, `getBlockPrefix() === ''`) when one of its children's names is in the request, and a
  `DateRangeType` field is submitted under the host's `from_name` / `to_name`, not its own name. A URL carrying only
  a range (`?min_receipt_issue_date=2026-01-01`) filtered the host's list while the form stayed unsubmitted and the
  field rendered empty. New `Form\DateRangeRequestHandler` decorates the FrameworkBundle request handler
  (`form.type_extension.form.request_handler`): for a nameless form whose request carries a range's from / to
  parameter and no other child, it hands the inner handler a copy of the request with an empty entry under the
  range's name, so the form is submitted as for any present field and `DateRangeSubmitExtension` maps the two days
  onto the range. Named forms, other methods and other requests are passed through unchanged.
- `partials/_listing_head.html.twig` / `_listing_cells.html.twig`: the row-detail head / cell use the `include()`
  function instead of the `include` tag (twig-cs-fixer); same output.
- `.scripts/check-no-cursor-coauthor.sh` accepts a git worktree (`.git` file).

### Changed

- Dev dependencies lucide 1.61.0, sass 1.106.1 and happy-dom 21.0.4: the shipped assets (`src/Resources/public`,
  `views/inline/nowo-ui-theme-boot.js`) rebuild byte-identical, sass prints no deprecation and the Vitest suite
  passes unchanged.

## [2.15.0] - 2026-10-26

Date-range filter field (one labelled control, lazy Cally range calendar, native fallback); multi-select keeps chips and input on one line longer.

### Added

- **Date-range filter field** (`Form\DateRangeType`, block prefix `nowo_ui_date_range`): one labelled field per from /
  to pair of days. Its two days are submitted as two plain parameters whose names the host chooses (`from_name` /
  `to_name`, default `<name>_from` / `<name>_to`, siblings of the field), so existing query names keep working; data
  `['from' => ?string, 'to' => ?string]` (`Y-m-d`). Options `placeholder`, `from_label` / `to_label`,
  `from_options` / `to_options`, `picker` (`controller`, `months`, `first_day_of_week`, `locale`, `labels`; `false`
  for two native inputs only). `Form\DateRangeSubmitExtension` maps the two parameters onto the field on submit.
- Form theme `form/nowo_ui_date_range.html.twig` (only `nowo_ui_date_range_*` blocks), prepended to
  `twig.form_themes` and used by `form/nowo_ui_layout.html.twig`: a `role="group"` named by the placeholder with two
  labelled native `<input type="date">` ("From" / "To" visible) — the whole control without JavaScript.
- Stimulus peer `date-range` (`stimulus-peers/date_range_controller.ts`): one control as tall as the other filter
  cells showing the range in the viewer's locale (`Intl.DateTimeFormat`), a clear button and a range calendar in a
  popover (Popover API, positioned inside the viewport; inline without it). Calendar: [Cally](https://wicky.nillia.ms/cally/)
  web components (optional peer dependency `cally` ^0.9, MIT, imported the first time a panel opens). The native
  inputs move into the panel (typed entry) and keep their names. Keyboard and screen reader: trigger button with
  `aria-haspopup="dialog"` / `aria-expanded`, ArrowDown opens, Escape closes and returns the focus, Cally's grid
  keyboard. Events `date-range:change`, `date-range:ready`, `date-range:unavailable`.
- `date_range.*` translations (`from`, `to`, `clear`, `previous`, `next`, `done`) in every shipped locale; theming
  tokens `--nowo-ui-date-range-z`, `--nowo-ui-date-range-shadow`, `--nowo-ui-date-range-day-size`,
  `--nowo-ui-date-range-range-bg`.
- `Listing\ListingField::$queryKeys` / `queryKeys()`: the query parameters of a filter that are not just its key (a
  date range's two days); a hidden filter drops all of them (`ListingLayout::filterRequest()`) and is reported by
  `ignoredFilters()` when any carries a value.

### Changed

- `filters-collapse` counts the fields inside one `[data-nowo-ui-filter-group]` element once (a date range's two days
  are one active filter); the server-side count of `_filters_collapse.html.twig` already counted the range's array
  value once.

### Fixed

- Multi-select: with chips, the search input's minimum width drops from 4rem to 1.5rem, so the chips and the input
  stay on one line longer.

## [2.14.0] - 2026-10-25

Multi-select filter field (Tom Select chips, progressive enhancement) for listings; the folded filter summary counts multiple choices.

### Added

- **Multi-select filter field** (upstream note U-007-2 from core-nowo-v2): a `ChoiceType` with `multiple: true`
  shown as chips with a remove button and a search inside the control, keyboard accessible, as core-nowo's
  autocomplete multi-selects (policy status, policy type). Progressive: without JavaScript the native
  `<select multiple>` stays and submits the same GET query (`status[]=…`).
  - ChoiceType option `nowo_ui_multi_select` (`Nowo\UiKitBundle\Form\MultiSelectTypeExtension`, registered when
    symfony/form is installed; EntityType / EnumType inherit it): `true` or `{controller, options, labels,
    dropdown_parent}`; writes the class `nowo-ui-multi-select`, `data-controller` and the peer's values with the new
    `multi_select.remove` / `multi_select.no_results` translations (every shipped locale). Expanded choices are
    left alone.
  - Stimulus peer `multi-select` (`stimulus-peers/multi_select_controller.ts`): Tom Select imported on demand
    (`tom-select` ^2.3 as an optional peer dependency, checked against 2.6.2), `remove_button`, the select's own
    classes kept off the wrapper, the dropdown attached to `<body>` (not clipped by a card with `overflow: hidden`;
    inline inside a `<dialog>`), destroy on disconnect keeping the chosen values; events `multi-select:ready` /
    `multi-select:unavailable`.
  - Standalone skin `css/nowo-ui-multi-select.css` (no Tom Select stylesheet needed): input height when collapsed
    (filter-bar control height), wrapping chips, kit tokens for light / dark, focus ring, invalid state, reduced
    motion; `nowo-ui.css` keeps the native fallback of a filter multi-select to about four rows.
  See [USAGE](USAGE.md#multi-select-filter-214) and [STIMULUS](STIMULUS.md#multi-select-stimulus-peer-only).

### Fixed

- `filters_collapse`: the server-side active filter count (`filter_form`) now counts a multiple choice, as the
  `filters-collapse` peer does: a multi-select once when anything is chosen, a checkbox list once per checked box
  (arrays were ignored, so a folded card read "No active filters" with chosen statuses).

## [2.13.2] - 2026-10-25

Page-edge tabs stack in eight slots (0–7). See [UPGRADING](UPGRADING.md#to-2132).

### Changed

- Page-edge tabs stack in **8 slots (0–7)** instead of 4: a listing with its customizer, tour and several manual tabs no longer needs host CSS for the fifth tab (`edge_tab` `slot`, `listing_customizer` `slot`, `tour` `tab_slot`).

## [2.13.1] - 2026-10-25

Peers type-check under strict host tsconfigs; product tour records seen on every close (driver.js 1.8–1.10). See [UPGRADING](UPGRADING.md#to-2131).

### Fixed

- Stimulus peers type-check under a stricter host `tsconfig`: `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`,
  `noImplicitOverride`, `noImplicitReturns`, `noFallthroughCasesInSwitch`, `isolatedModules` and
  `verbatimModuleSyntax` (ES2022 target). Lifecycle methods and static `targets` / `values` carry `override`;
  `ConfirmOptions` (`ask_confirm.ts`) accepts explicit `undefined` values; index reads in `listing_customizer_controller.ts`
  and `tabs_controller.ts` are typed. New `tsconfig.strict-host.json`, checked by `pnpm run typecheck` (CI), keeps the
  peers' sources on those options. Hosts no longer need to hide the peers from `tsc` behind a declaration file.
- Product tour (`product-tour` peer): closing a tour (close button, Esc, overlay, Done, `product-tour#stop`) records it
  as seen and dispatches `product-tour:ended` itself, instead of waiting for driver.js's `onDestroyed`. driver.js
  (1.8 to 1.10) never calls `onDestroyed` for a tour destroyed before its first highlight settled, so a tour closed
  during its opening animation stayed unseen (it auto-started again on every visit) and kept `data-tour-active`. The
  end runs once whichever path comes first; a disconnect still tears down without marking seen, and a tour destroyed
  because another driver.js instance started (driver.js 1.10 reason `replaced`) is cleaned up without being marked
  seen. Checked against driver.js 1.8 and 1.10 hook semantics (unit tests with both, plus a browser probe of
  1.8.0 / 1.9.0 / 1.10.2); dev dependency `driver.js` 1.10.2.

## [2.13.0] - 2026-10-24

Listing customizer (cookie preferences) and guided product tour, ported from Symfony Beacon. See [UPGRADING](UPGRADING.md#to-2130).

### Added

- Listing customizer (ported from symfony-beacon): the viewer chooses, reorders, hides and stacks the columns of a listing table and shows / hides / reorders its filters, with a reset to the defaults. PHP API under `Nowo\UiKitBundle\Listing`: `ListingDefinitionInterface` (autoconfigured tag `nowo_ui_kit.listing_definition`), `ListingField`, `ListingFieldState`, `ListingLayout` (stacked column groups, `filterRequest()` drops hidden filters and a sort on a hidden column, `ignoredFilters()`, `withoutColumns()`), `ListingLayoutMerger` (lenient merge of stored layouts, strict `normalize()` / `normalizeLayout()` of submitted ones), `ListingRegistry`, `ListingTableMode`, `ListingCustomizerView` and `ListingCustomizerViewBuilder::forRequest()` (services `nowo_ui_kit.listing.registry`, `nowo_ui_kit.listing.view_builder`). Preferences live in the browser: port `ListingPreferenceStoreInterface` with the default `CookieListingPreferenceStore` (cookie `nowo_ui_listing_<key>`, JSON, size-guarded, lenient parse) so the server renders the chosen columns on first paint; a host aliases the port to a server store and passes `save_url`. See [USAGE](USAGE.md#listing-customizer).
- Partials `listing_customizer` (page-edge tab + `dialog` side panel with Columns / Filters tabs, drag and keyboard reorder, visibility toggles, "stack under the previous column", reset; hidden-filters notice), `listing_head`, `listing_cells` (`cell_<key>` blocks, stacked cells as `[data-cell-part]` lines, row detail cell), `listing_filter_fields`; theme slots `listing_customizer`, `listing_customizer_toggle`, `listing_customizer_tabs`, `listing_customizer_tab`, `listing_customizer_panel`, `listing_customizer_list`, `listing_customizer_actions`, `listing_notice`; canonical icon kinds `sliders`, `grip`, `stack`; `listing.*` translations in every shipped locale.
- Stimulus peer `listing-customizer` (`stimulus-peers/listing_customizer_controller.ts`) and the cookie helpers `stimulus-peers/listing_cookie.ts`: Apply writes the cookie (path `/`, SameSite=Lax, one year) and reloads; with a `url` value it sends the layout to the host instead (CSRF, token refresh on 403); events `listing-customizer:saved` / `listing-customizer:save-failed`.
- Responsive table `save_cookie` option (peer value `cookie`): without `save_url`, the table mode toggle keeps its choice in the listing cookie (`ListingCustomizerView::tableOptions()` passes it with `table_mode`). Hosts passing `save_url` are unchanged.
- **Guided tour** (D-055, ported from Symfony Beacon's per-screen tours): `Nowo\UiKitBundle\Tour\Tour`,
  `TourStep` (selector or centred, `Label` or string title / description, side / align, `TourStep::anchor()` for
  `[data-tour="…"]`) and the immutable `TourBuilder` (`welcome()`, `step()`, `add()`, `build()`); the `tour` partial
  (`partials/_tour.html.twig`, `nowo_ui_partial('tour')`): a "Tour this page" page-edge tab plus the steps as a
  Stimulus value (no inline script, CSP-safe); the Stimulus peer `product-tour`
  (`stimulus-peers/product_tour_controller.ts`): driver.js imported on demand, steps without their anchor skipped,
  reduced motion honoured, closed `<details>` opened for a highlight. The "seen" state is kept in the browser
  (localStorage `nowo-ui-tour-seen`, D-056): auto-start once per tour key, replay from the tab; an optional
  `seen_url` also posts `{"key": …}` with the CSRF header for hosts that persist it server-side. `tour.*`
  translations in every locale, the `tour` icon in every icon set, `driver.js` as an optional peer dependency.
  [USAGE](USAGE.md#guided-tour) and [STIMULUS](STIMULUS.md#product-tour-stimulus-peer-only).
- **Page-edge tab** `button: true` (a `<button>` instead of the link); the 2.12.1 `attr` option also applies to the
  inline link and the button.

## [2.12.1] - 2026-10-24

Edge tab attr option (open a page in the side panel). See [UPGRADING](UPGRADING.md#to-2121).

### Added

- Edge tab `attr` option (`partials/_edge_tab.html.twig`): extra attributes on the tab link (bare `true`, omitted `false` / `null`, `on*` handlers dropped), e.g. `data-nowo-ui-dialog-open` + `data-nowo-ui-dialog-src` to open the linked page in a side panel (dialog `placement: 'end'`, 2.12) with `href` as the no-JS fallback.

## [2.12.0] - 2026-10-24

Side-panel placement for the native dialog. See [UPGRADING](UPGRADING.md#to-2120).

### Added

- Dialog `placement: 'end' | 'start'` (`partials/_dialog.html.twig`): a full-height side panel stuck to that edge that slides in (`@starting-style`, none with `prefers-reduced-motion`); `size` sets its width (sm 22 rem, md 32 rem, lg 48 rem, xl 64 rem, capped at the viewport) and the body scrolls. Combined with the opener's `data-nowo-ui-dialog-src` it is the side-panel pattern for help, manuals and customizers. Unknown placements keep the centred dialog. 

## [2.11.0] - 2026-10-24

### Added

- **Host layout bridge blocks** (re-audit OVR-09 from Symfony Beacon): `layout/_bridge.html.twig`, for `{% use %}` in a
  host layout that extends the host's own shell — `nowo_ui_bridge_title` (document title + optional
  `nowo_ui_document_title_suffix`), `nowo_ui_bridge_assets`, `nowo_ui_bridge_body` (the new `host_page` slot wrapper,
  `nowo-ui-host-page--<page type>`, `data-nowo-ui-bundle`, with navigation, page header, flashes and content),
  `nowo_ui_bridge_flashes` and `nowo_ui_bridge_end`; pages keep overriding the canonical blocks. New `page_width` slot:
  a container's width per page type through `theme.pages`. See [PAGE_CONTRACT](PAGE_CONTRACT.md#example-host-integration).
- **Density tokens** (re-audit OVR-11): button, compact button (square icon buttons), input, badge (with per-tone
  colours), table head, pagination and tab metrics as optional `--nowo-ui-*` tokens, and the `nowo-ui-tabs--pill`
  modifier. Unset, every component keeps its metrics. See [THEMING](THEMING.md#density-tokens-211).

### Changed

- `--nowo-ui-control-height` now also sets the minimum height of `.nowo-ui-btn` and `.nowo-ui-input`, and the table
  cell tokens also apply to `.nowo-ui-table`.

### Fixed

- Responsive tables in card mode (phones): the actions cell keeps the full width and its actions wrap (they collapsed
  into a narrow column drawn over the previous cell), and a labelled cell with several children no longer spills into
  the label column (the label is positioned; an inline indentation, e.g. DashboardMenu's tree depth, is overridden).

## [2.10.1] - 2026-10-23

### Fixed

- Checkbox / radio rows of the UiKit form theme take the new `form_row_check` slot instead of `form_row`: a host whose
  `form_row` classes stack a column (`flex flex-col`) centred its checkbox rows (Symfony Beacon's *Remember me*).

## [2.10.0] - 2026-10-23

### Added

- **Form rows and labels from the theme** (re-audit OVR-06 from Symfony Beacon): the UiKit form theme
  (`form/nowo_ui_layout.html.twig`) gives rows the `form_row` slot classes (also on checkbox rows; a class already in
  `row_attr` is not repeated) and labels the `form_label` slot (both empty by default), and the new
  `theme.form_errors_after_widget` option prints a field's errors after its widget (before the help on checkbox rows)
  instead of Symfony's order. Only `form_row_render` is themed, so Symfony's `aria-describedby` / `aria-invalid` stay.
  An app can style its AuthKit pages (whose default form theme is this one) without a form theme of its own.
  [PAGE_CONTRACT](PAGE_CONTRACT.md) (*Form theme*) and [THEME_SLOTS](THEME_SLOTS.md).

## [2.9.0] - 2026-10-23

### Added

- **Toasts a host can extend** (re-audit OVR-02 from Symfony Beacon): `partials/_toasts.html.twig` options
  `toast_roles` (false: no role per toast — the stack is the live region, no double announcement), `timeouts` (merged
  over `{error: 8000, warning: 8000, default: 5000}`; 0 keeps a toast until dismissed), `toast_classes` (`toast`,
  `content`, `title`, `message`, `dismiss`), `toast_type_classes` (per flash type, `default`) and
  `toast_flash_slots` (false: the `flash_<type>` slots stay on inline flashes only), and the blocks
  `toast_attributes`, `toast_text` and `toast_dismiss_attributes`. Defaults render as before.
  [USAGE](USAGE.md#toasts-in-a-host).

## [2.8.0] - 2026-10-23

### Added

- **Confirm in the kit dialog** (re-audit OVR-03 from Symfony Beacon): the `confirm-submit` peer gains a `dialog` mode
  (`data-confirm-submit-mode-value="dialog"` or `createConfirmSubmitController({ mode: 'dialog' })`) that asks in a
  native `<dialog>` instead of `window.confirm()` — focus on Cancel, Escape / backdrop cancel, `danger` value for a
  destructive Confirm — and replays the held submit with its submitter (or the click) on Confirm. New module
  `stimulus-peers/ask_confirm.ts`: `askConfirm()` (Promise), `pageConfirmLabels()` (`<html data-confirm-ok /
  data-confirm-cancel>`), `KIT_CONFIRM_CLASSES`; host classes through the factory's `classes`. `native` stays the
  default. See [STIMULUS](STIMULUS.md#confirm-submit-stimulus-peer-only).
- **The locale switcher keeps the page `#fragment`** (`nowo-ui-shell.js`, `keepLocaleHash()`): a link or a form inside
  `[data-nowo-ui-locale-switcher]` (partials/_locale_switcher.html.twig) gets the current fragment, so a language
  change reopens the same section (e.g. a manual chapter anchor).

## [2.7.0] - 2026-10-23

"Back to …" control for page headers. See [UPGRADING](UPGRADING.md#to-270).

### Added

- `View\BackLink` and `PageHeader::$back` (last constructor argument, kept by `withActions()` / `withTabs()`): a compact
  "Back to …" link with the `prev` icon above the title.
- Theme partial `back_link` (`partials/_back_link.html.twig`: `href`, `label`, `icon`, `class`, `testid`) for pages that
  do not build a `PageHeader`, and theme slot `back_link` (`.nowo-ui-back-link`, framework defaults for Bootstrap,
  Tailwind and Foundation).

## [2.6.1] - 2026-10-21

Burger keeps the menu glyph in the icons rail and on phones before morph-icon loads, compact pagination without a stray per_page, nowo-ui-confirm-dialog--plain modifier. See [UPGRADING](UPGRADING.md#to-261).

### Fixed

- **App shell burger before morph-icon loads:** the static X was chosen from `aria-expanded`, which is also `true` in the
  icons rail and on the (initially closed) phone drawer, so the menu glyph disappeared there; the layered `!important`
  could not be undone from host CSS. The burger now renders `data-nowo-ui-burger-glyph="close|open"` server side (close
  only for a fully expanded aside), the X shows only on desktop (≥ 901px) and phones start with the menu glyph.
- **`pagination_compact`:** links no longer append `per_page=<n>` when no per-page select is shown; it is kept when the
  select is shown or the request already chose a page size.
- Static burger glyphs and the burger `<morph-icon>` use `stroke-width="2"` (Tabler's), was 1.75.

### Added

- `nowo-ui-confirm-dialog--plain` modifier (pass it as `dialog_modifier`): drops the kit dialog box (background, border,
  radius, shadow, padding, size, overflow) for hosts whose `<dialog>` is a transparent frame around their own panel.

[2.6.1]: https://github.com/nowo-tech/UiKitBundle/compare/v2.6.0...v2.6.1

## [2.6.0] - 2026-10-21

Kit error pages, confirm dialog partial, app shell scaffold and compact pagination (hosts drop their copies); responsive table measures with the detail buttons shown. See [UPGRADING](UPGRADING.md#to-260).

Kit templates that replace the apps' near-identical copies: branded HTTP error pages, the confirm dialog wrapper, the
signed-in app shell and a compact pagination variant; the responsive table no longer ends one button too wide.
[UPGRADING](UPGRADING.md#to-260).

### Added

- **Error pages** (`@NowoUiKit/error/layout.html.twig` + `@NowoUiKit/error/status.html.twig`, REQ-ERROR-001 item 10):
  one template for every status code — the host keeps a one-line `templates/bundles/TwigBundle/Exception/error.html.twig`
  (`{% extends '@NowoUiKit/error/status.html.twig' %}`). Code, title, lead, hint, illustration (`<picture>` with a
  WebP `<source>` and a PNG fallback, intrinsic width / height), "Back to home", "Try again" on 408 / 5xx GET, "Go back"
  for a same-site referer (404), the 429 `Retry-After` wait and the 10-minute self-reload of a 5xx on GET (never on
  POST; no live region on the ticking counter). Self-sufficient document: skip link to `#main-content` (REQ-A11Y-002),
  pre-paint theme boot and the light / dark toggle, UiKit CSS + tokens, every `<script>` / `<style>` with the request
  `csp_nonce`, no inline handlers. Blocks `title`, `error_illustration`, `error_title`, `error_lead`, `error_hint`,
  `error_actions`, `error_extra_actions`, `error_extra`; layout blocks `nowo_ui_error_head`, `nowo_ui_error_styles`,
  `nowo_ui_error_skip_link`, `nowo_ui_error_before`, `nowo_ui_error_top`, `nowo_ui_error_content`,
  `nowo_ui_error_body_end`, `nowo_ui_error_scripts`. Twig: `nowo_ui_error_page(status_code, exception)`
  (`View\ErrorPage`, `View\ErrorIllustration`), `nowo_ui_error_text(field, code, params)` (host domain / key prefix,
  falling back to UiKit's `error.*` texts), global `nowo_ui_error_pages`.
- **`nowo_ui_kit.error_pages`** config: `layout_template` (host chrome: a template extending the kit layout),
  `translation_domain` / `translation_prefix` (`<prefix>.<code>.title|lead|hint|image_alt`), `illustrations`
  (`{404: 'illustrations/error-404'}` or `{path, width, height, webp, extension}`, plus `default`),
  `illustration_width` / `illustration_height`, `webp`, `home_path`, `retry_statuses`, `back_link_statuses`,
  `auto_retry_seconds` (600), `theme_storage`, `theme_toggle`, `html_attributes`.
- **Error texts** in `NowoUiKitBundle` (en, es, fr, de, it, nl, pt): `error.skip_to_content|home|retry|back|retry_after|auto_retry`,
  `error.generic.*` and title + lead for 400, 401, 403, 404, 405, 408, 410, 413, 422, 429, 500, 502, 503, 504.
- **`nowo-ui-error-retry.js`** runtime (`[data-nowo-ui-error-retry]`, loaded by the error layout) and the Stimulus peer
  **`error_retry_countdown`** (`error-retry-countdown`, the apps' controller), both on `nowo-ui-error-retry-core.ts`.
- **`confirm_dialog` partial** (`partials/_confirm_dialog.html.twig`): the apps' `shared/_confirm_dialog.html.twig`
  (Stimulus `confirm-dialog` wrapper, blocks `trigger` / `form`, options `only_dialog`, `wrapper`, `dialog_modifier`,
  `open_on_connect`, `expected_value`, `dialog_id`, `dialog_testid`, `aria_labelledby`, `trigger_*`, `attr`,
  `dialog_attr`). With a `dialog_id` it also opens without Stimulus through `nowo-ui-confirm.js`. Slots
  `confirm_dialog_root`, `confirm_dialog`, `confirm_dialog_trigger`; `.nowo-ui-confirm-dialog` (+ `--sm|--lg|--xl`)
  paints a native dialog box.
- **Signed-in app shell** (`@NowoUiKit/shell/_open.html.twig`, `_close.html.twig`, `_shell.html.twig`,
  `_burger.html.twig`; partials `app_shell_open`, `app_shell_close`, `app_shell`, `app_shell_burger`): the apps'
  `layouts/shell/*` — halves that keep the page `{% block body %}` uncaptured, or one template with the blocks
  `nowo_ui_shell_brand`, `nowo_ui_shell_header_actions`, `nowo_ui_shell_aside`, `nowo_ui_shell_main`,
  `nowo_ui_shell_footer`. Brand, header actions (search, toggles, user menu), aside HTML or items, the aside state
  rendered server-side from a cookie (`collapsed` / `rail`), two- or three-mode burger with next-action labels
  (`label_attr_names` for host scripts), `svg` or `morph` glyphs (`<morph-icon data-sidebar-morph>` + static menu / X).
  Slots `app_shell`, `app_header`, `app_header_start`, `app_header_end`, `app_brand`, `app_burger`, `app_burger_icon`,
  `app_burger_morph`, `app_aside`, `app_aside_inner`, `app_aside_label`, `app_aside_nav`, `app_main`, `app_backdrop`.
- **`nowo_ui_kit.shell`** config (Twig global `nowo_ui_kit_shell`): `kit_styles` (true: the kit shell classes and
  `nowo-ui-shell.js` hooks; false: host shell CSS / JS only), `sidebar_cookie`, `sidebar_hidden_value`,
  `sidebar_rail_value`, `sidebar_storage`.
- **Compact pagination**: `View\Pagination::$variant` (`full` | `compact`; `withVariant()`, `isCompact()`,
  `fromTotal()` / `fromRequest()` / `fromArray()` take it) and the `pagination_compact` partial — previous /
  "Page n of m" / next and a per-page `<select>` in a GET form that keeps the filters and goes back to page 1. The
  `pagination` partial (and the list scaffold) switch to it for a compact model or `variant: 'compact'`. Slots
  `pagination_compact`, `pagination_page`, `pagination_per_page`, `pagination_select`; texts `pagination.page`,
  `pagination.apply`.
- **`nowo-ui-autosubmit.js`** runtime (in the `scripts` partial): a control with `data-nowo-ui-autosubmit` submits its
  form on change (delegated listener, CSP-safe; a `<noscript>` button without JavaScript).
- **`skip_link` slot** (`nowo-ui-skip-link`): off-screen until focused.
- Demo: `/kit/shell` (app shell, confirm dialog, compact pagination), `/kit/errors/{code}` previews, the one-line
  `templates/bundles/TwigBundle/Exception/error.html.twig`, WebP screenshots `kit-error-404`, `kit-error-500`,
  `kit-app-shell`, `kit-confirm-dialog`.

### Fixed

- **Responsive table one button too wide** (`responsive_table` Stimulus peer): phase 2 of `fit()` measured the row
  detail column while its buttons were still `hidden` (layered `display: none !important`), then `markRows()` showed
  them, so the table ended one button wider than its scroller (19px at 390px in WebKit / Firefox). The buttons are now
  shown before the phase-2 measurement (their final layout); hosts can drop stand-in CSS such as a 2rem
  `::before` box during `data-rt-measuring`.

[2.6.0]: https://github.com/nowo-tech/UiKitBundle/compare/v2.5.3...v2.6.0

## [2.5.3] - 2026-10-20

Locale tab strip without the page tabs margin (new theme slot locale_tabs_nav), kebab button items keep the item font size and hover background, php-cs-fixer ParallelConfig(2). See [UPGRADING](UPGRADING.md#to-253).

### Fixed

- **Space under the locale tab strip**: the `locale_tabs` partial printed its tab list with the `tabs` slot, so the
  page-level tabs margin (`mb-3` by default, `mb-6` and similar in host themes; Bootstrap's `mb-3` is `!important`)
  added to `--nowo-ui-locale-tabs-gap`. The list now uses the new slot **`locale_tabs_nav`**
  (`nowo-ui-tabs nowo-ui-locale-tabs__nav`; Bootstrap `nav nav-tabs`, Tailwind `flex flex-wrap gap-2 border-b`,
  Foundation `tabs`): the `tabs` look without the margin, spaced by the gap token only.
- **Kebab `<button>` items**: a POST action rendered as `button.nowo-ui-kebab__item` lost the item font size (the
  popover rule's `font: inherit`, Tailwind preflight and the UA button font) and, in popover menus, its hover
  background. `button.nowo-ui-kebab__item` now sets `font: inherit` then `font-size: 0.875rem` in the `nowo-ui` layer
  (above Tailwind `base`), plus the hover / current background, in both menu modes.

### Changed

- `.php-cs-fixer.dist.php`: `new ParallelConfig(2)` (REQ-CS-001).

[2.5.3]: https://github.com/nowo-tech/UiKitBundle/compare/v2.5.2...v2.5.3

## [2.5.2] - 2026-10-19

Language names with polyfill-intl-icu (no ext-intl) and locale tabs legends hidden by the tabs runtime itself. See [UPGRADING](UPGRADING.md#to-252).

### Fixed

- **`nowo_ui_locale_name()` / `locale_tabs` partial with `symfony/polyfill-intl-icu`**: `LocaleNames` now checks
  `extension_loaded('intl')` instead of `class_exists(\Locale::class)` (true with the polyfill, whose
  `Locale::getDisplayName()` throws) and falls back to the upper-cased code when the display-name lookup throws.
  Hosts without ext-intl but with the polyfill no longer crash. The constructor takes an optional display-name
  resolver (tests, custom names).
- **Locale tabs legends without `nowo-ui.css`**: `nowo-ui-tabs.js` and the Stimulus `tabs` peer make the panel legends
  (`legend.nowo-ui-locale-tabs__legend`, new `[data-nowo-ui-tabs-legend]`) visually hidden themselves — class
  `visually-hidden`, `data-nowo-ui-visually-hidden` and CSSOM properties (allowed by strict CSP; no style attribute in
  the markup) — so hosts that load the tabs runtime without the UiKit CSS no longer show large "English EN★" legends.
  They stay in the accessibility tree (no `hidden` / `aria-hidden`). Non-progressive partials render the legend with
  `visually-hidden` server-side.

[2.5.2]: https://github.com/nowo-tech/UiKitBundle/compare/v2.5.1...v2.5.2

## [2.5.1] - 2026-10-19

Locale tabs partial without the twig 3.15 ?? precedence deprecation. See [UPGRADING](UPGRADING.md#to-251).

### Fixed

- `locale_tabs` partial: no twig/twig 3.15 deprecation ("`??` infix operator will change its precedence"); the first
  invalid panel is still found the same way.

[2.5.1]: https://github.com/nowo-tech/UiKitBundle/compare/v2.5.0...v2.5.1

## [2.5.0] - 2026-10-19

Locale tabs partial and accessible tabs runtime, one gap for form rows with form spacing tokens. See [UPGRADING](UPGRADING.md#to-250).

### Added

- **`locale_tabs` partial** (`partials/_locale_tabs.html.twig`): one in-page panel per locale behind a WAI-ARIA tab
  list — the shared building block for per-locale CRUD fields (FormKit 2.13 renders its `locale_tabs` option and
  `TranslatableMapType` through it). `panels: [{locale, content, label?, name?, invalid?, required?, dir?, attr?}]`,
  `id`, `label`, `default_locale` (★, listed first), `required_locales` (*), `active_locale` (default: the request
  locale), `activate_invalid`, markers, `legend`, `progressive`, `stimulus`, `attr`, `bundle`. Without JavaScript every
  panel is a visible stacked `<fieldset><legend>`; `lang` / `dir` per panel; errors as `!` plus screen-reader text in
  the tab name; no inline script / style. Translations `locale_tabs.*` in every shipped locale.
- Theme slot **`tab_panel`** (`nowo-ui-tabs__panel`); tokens `--nowo-ui-locale-tabs-gap`,
  `--nowo-ui-locale-tabs-default`.
- Twig functions **`nowo_ui_locale_name(locale, display_locale = null)`** (ext-intl display name in the request
  locale, else the upper-cased code) and **`nowo_ui_locale_dir(locale)`** (`rtl` / `ltr`); `Twig\LocaleNames`.
- **`nowo-ui-tabs.js` / Stimulus `tabs` peer**: WAI-ARIA keyboard support for `role="tab"` triggers (roving
  `tabindex`, `ArrowLeft` / `ArrowRight` mirrored in RTL, `ArrowUp` / `ArrowDown` for vertical lists, `Home` /
  `End`); an `invalid` control in a hidden panel opens it (and its parent panels) so browser validation can focus it;
  the bubbling **`nowo-ui:tabs:change`** event (`detail: {tabId, previousTabId, trigger, panel, reason}`) for editors
  that mount on a visible panel; progressive roots (`data-nowo-ui-tabs-upgrade`, `data-nowo-ui-tabs-list`,
  `data-nowo-ui-tabs-ready`); trigger class swap (`data-nowo-ui-tabs-tab-class` / `-tab-active-class`); re-sync after
  DOM morphs (Live Component re-render, Turbo morph, inserted content) that keeps the tab the user chose. The peer
  gains the `list` target and the same behaviour standalone, and delegates to the script when both are present.
- Kitchen sink demo: a locale tabs form (server error on one locale, required locales, an RTL panel).
- **Form spacing tokens**: `--nowo-ui-form-actions-gap` (last row → actions row), `--nowo-ui-form-label-gap`
  (`.form-label` / `.nowo-ui-form__label` → control), `--nowo-ui-form-column-gap` / `--nowo-ui-form-column-min` and the
  new **`form_columns`** slot (`nowo-ui-form__columns`: side-by-side fields on an auto-fit grid).

### Changed

- **Form rows use one gap**: `form.nowo-ui-form` (and forms in dialog bodies) is a flex column with
  `gap: var(--nowo-ui-form-row-gap)` instead of a `margin-top` between sibling rows, so a gap the host puts on the
  `form` slot replaces the kit spacing instead of adding to it (Beacon login: 32px between fields but 16px before the
  button). Bare buttons / links directly in the form keep their width (`align-self: flex-start`); rows of the
  Bootstrap form theme (`mb-3`) do not add to the gap; the last descendants' bottom margins that used to collapse
  into the row margin are trimmed, so the scaffolds keep the 2.4 look at default tokens. Inside `@layer nowo-ui` and in
  `nowo-ui.unlayered.css`.
- The `form_actions` slot dropped its `mt-3` (Bootstrap) / `mt-4` (Tailwind) default: the space above the actions row is
  `--nowo-ui-form-actions-gap` (default `1rem`), also for an actions row rendered after `</form>`.

### Fixed

- `nowo-ui-tabs.js` drove every trigger / panel under a root, including those of a nested tab set: each root now only
  drives its own (the nearest `[data-nowo-ui-tabs]`).

[2.5.0]: https://github.com/nowo-tech/UiKitBundle/compare/v2.4.0...v2.5.0

## [2.4.0] - 2026-10-18

Pagination::fromTotal(), popover row / overflow menus, segmented partial. See [UPGRADING](UPGRADING.md#to-240).

### Added

- **`Pagination::fromTotal()` / `fromRequest()`**: a clamped pagination from a row count and the requested page /
  per-page — page clamped to 1..totalPages (an empty list has one page), per-page restricted to `$allowedPerPage`
  (default `[10, 25, 50, 100]`; an unknown value falls back to `$defaultPerPage`, default 25, or the first allowed
  value) — plus `offset()` / `limit()` for the query (`$pagination['offset']` / `['limit']` too) and
  `allowedPerPage`. Same results as the `PagePagination::fromTotal()` helper the apps copy, so they can switch. The
  constructor and the other factories are unchanged (new optional last argument `allowedPerPage`).
- **Per-page links** in the `pagination` partial: `per_page_choices: [...]`, or `per_page_selector: true` with a
  `fromTotal()` pagination (`pagination.per_page` translated in every locale). Off by default.
- **Popover menus**: `popover: true` on the `menu` partial and `_kebab`, `menu: true` (+ `menu_label`, `popover`) on
  `row_actions`, or `theme.popover_menus: true` (default `false`): the panel is a native `[popover]` in the browser top
  layer, so table scrollers and cards never clip it. New runtime `nowo-ui-popover.js` (ported from symfony-beacon's
  `popover_menu` controller): places the panel under the toggle (flips above without room, stays in the viewport),
  `aria-expanded`, closes on scroll / resize / item choice, Escape closes the menu before a surrounding dialog.
  `Theme::popoverMenus()`; `menu` passes `confirm_external` to its actions.
- **`segmented` partial** (slots `segmented`, `segmented_option`): a two-option radio group backed by one checkbox
  (FormView or plain input; Live Component `data-model` friendly). New runtime `nowo-ui-segmented.js` (ported from
  symfony-beacon's `checkbox_segment` controller): click, arrow keys, Home / End select and sync the checkbox with a
  bubbling `change`.
- The `scripts` partial (`ThemeSlots::SCRIPTS`) also loads `popover` and `segmented` (small, delegated, idle until
  their markup is on the page). The kitchen sink demo shows a popover row menu, a popover kebab, the segmented control
  and per-page links.

### Changed

- Dev dependencies `symfony/dom-crawler` and `symfony/css-selector` (tests only).

[2.4.0]: https://github.com/nowo-tech/UiKitBundle/compare/v2.3.1...v2.4.0

## [2.3.1] - 2026-10-18

State-hide rules win over unlayered host CSS; nowo_ui_kit.breadcrumbs.enabled drops the page-header trail. See [UPGRADING](UPGRADING.md#to-231).

### Fixed

- **State-hide rules win over host CSS**: `nowo-ui.css` ships inside `@layer nowo-ui`, so a hiding rule such as the
  folded filters (`form:has(> .nowo-ui-filters-collapse.is-collapsed) > :not(.nowo-ui-filters-collapse)`) lost to any
  unlayered host rule or utility class (`.d-flex`, `.grid`…) on the hidden element, which stayed visible. Every
  state-dependent hide is now `display: none !important` — folded filters, `[hidden]` filters summary and row-detail
  button, `.nowo-ui-dialog:not([open])`, closed aside groups, rail-mode aside labels / chevrons, theme and width toggle
  icons, morph / disclosure / fold icons — and the state rules that show the paired element are `!important` too, so
  the kit's own state switches keep their order. `nowo-ui.unlayered.css` and the generated `nowo-ui.css` carry the
  same rules. `StateHideCssTest` checks each rule in both files and fails on any new state-hide rule without
  `!important`.

### Added

- `nowo_ui_kit.breadcrumbs.enabled` (default `true`): `false` drops the breadcrumb trail (BreadcrumbKit and
  `PageHeader::breadcrumbs`) from every page header — hosts no longer need an empty `breadcrumbs` partial. Exposed in
  the `nowo_ui_breadcrumbs` global. Purely additive (default unchanged), hence a patch release.

[2.3.1]: https://github.com/nowo-tech/UiKitBundle/compare/v2.3.0...v2.3.1

## [2.3.0] - 2026-10-18

Filters translate each text once, opt-in strict missing-message contract test, auth scaffold form themes/attributes/root errors/body blocks, form error slots, menu partial, public page-header include, content padding and link/code token fixes. See [UPGRADING](UPGRADING.md#to-230).

UiKit 2.3: the backlog of the phase-2 migrations (Pwa, ChatKit, SearchKit, AuthKit).
[UPGRADING](UPGRADING.md#template-contract-23).

### Added

- `|nowo_ui_translatable(params = {})` and `Twig\TranslatableText`: a `Label` (or literal) handed to a form theme that
  pipes it through `|trans` (`attr.placeholder`, choice `placeholder`) is translated exactly once in its own domain.
- `PageContractTestCase::ignoredMissingTranslations()` (accepted missing messages: `domain:id`, `id`, `/regex/`) and
  `strictMissingTranslations()` (opt-in strict rule: every missing message fails, catching double translations;
  default false = the 2.2 dotted-id rule; strict becomes the default in 3.0).
- `AuthPage::$formThemes`, `$formAttributes`, `$documentTitle`; `FormPage::$formAttributes` (extra `<form>`
  attributes, `class` appended to the `form` slot).
- Auth scaffold: root form errors in the new `form_errors` slot (skippable: `AuthPage::$rootErrors = false` or
  `nowo_ui_auth_root_errors = false` in the extending template); data blocks `nowo_ui_auth_body` and
  `nowo_ui_auth_after_form`.
- Slots `form_error`, `form_errors`, `input_invalid`; the UiKit form theme marks invalid widgets and renders field
  errors in `form_error`; PasswordToggle bridge (`input` slot on `toggle_password_widget`'s input).
- Token `--nowo-ui-auth-panel-width`.
- `nowo_ui_page_header(header, bundle, extra_actions, header_actions)` and the public include
  `page/_page_header.html.twig` (`ThemeExtension::PAGE_HEADER_TEMPLATE`): the scaffolds' page header for unique pages.
- Token `--nowo-ui-content-padding-block`; `--nowo-ui-link` declared next to the primary.
- Floating widgets: `menu` partial (native `<details>` disclosure, CSP-safe; items `Link` / `Action` / hashes, or
  free `content` in a `popover` panel), slots `menu`, `menu_toggle`, `menu_panel`, `menu_item`, `popover`, tokens
  `--nowo-ui-menu-z-index`, `--nowo-ui-menu-min-width`, `--nowo-ui-menu-max-width`; light dismiss (outside click,
  Escape) in `nowo-ui-dialog.js`.
- `nowo_ui_class(slot, bundle, defaults: false)` / `Theme::classFor(…, defaults: false)`: host-only mode (semantic +
  host / bundle classes, never the UiKit framework defaults).

### Changed

- Demo (REQ-DEMO-013): export menu on the dashboard (host `menu_toggle` class), sign-in with root form errors
  (`?failed=1`), document title and form attributes; e2e for 2.3; screenshots `page-contract-menu`,
  `page-contract-auth-errors`, re-captured `page-contract-dashboard` and `page-contract-default-list` (no band above
  the navbar).
- `PageContractTestCase` collects **all** missing messages through the `DataCollectorTranslator` and fails on any.

### Fixed

- 1.x `page_header` partial: the title uses the full `page_title` resolution (Bootstrap `h3 mb-1`), not only the host
  classes, so Bootstrap hosts do not get a full-size `<h1>`.
- No padding band above host navbars: the vertical padding moved from `<body class="nowo-ui-body">` to the content
  region.
- Inline `code` pink under Bootstrap (`--bs-code-color` follows the code text token; Bootstrap 4 `text-body`).
- `page/auth` called `form_start()` (symfony/form) even without a form: the form functions moved to
  `page/_auth_form.html.twig`, included only with `page.form`.
- Auth panel: centred `min(28rem, 100%)` in host guest layouts, full-width fields, footer link list reset hardened
  against an unlayered Bootstrap reboot.
- List filters: `FilterField::$placeholder` labels and the "Any" option (`filters.any`) were translated twice (by
  `nowo_ui_trans` / `|trans`, then by the form theme in the field's domain).

[2.3.0]: https://github.com/nowo-tech/UiKitBundle/compare/v2.2.0...v2.3.0

## [2.2.0] - 2026-10-18

Default-theme polish (confirm dialog, tables, filters grid, badges, tabs levels, one primary colour) and the page-contract backlog from the phase-1/2 migrations (scripts partial, table partial, status layout, remote dialogs, progress, form theme, breadcrumbs modes, section actions). See [UPGRADING](UPGRADING.md#to-220).

UiKit 2.2: default-theme polish and the backlog found after phase 1 of the page-contract migration (REQ-UI-003).

### Added

- **Confirm dialogs**: close ✕ in the header of 2.0 confirms (slot `confirm_close`, `dismissible`, `close_label`),
  `Confirm::$size` (`sm` | `md` | `lg`) and the `size` partial input, `Confirm::delete($message, $title)` to name the
  item in the title; slot `btn_danger_solid` (solid destructive button).
- **Dialogs**: `dialog` partial `title_html` (rich title), `title_attr` / `body_attr`; `Action::$dialogId` (opener
  button with `aria-haspopup="dialog"`; with an `href`, remote content fetched into the dialog body through
  `data-nowo-ui-dialog-src`, same origin, `nowo-ui:dialog-loaded` event, href fallback); `data-nowo-ui-dialog-replace`
  (swap dialogs, focus-return target handed over).
- **Tables**: `View\Table` + `table` partial (the list scaffold's table, reusable; blocks `nowo_ui_table_head` /
  `nowo_ui_table_row` through embed), `ListPage::$table`, `ListPage::$actionsPosition` (`start` | `end`),
  `ListPage::$captionVisible`, slot `table_caption`.
- **Tabs**: slot `tabs_secondary` and `tabs` partial `level: 'secondary'` (section tabs under an area nav).
- **Settings**: `SettingsSection::$actions` (inline after the section submit button).
- **Breadcrumbs**: `PageHeader::$breadcrumbsMode` (`auto` | `kit` | `own`).
- **Filters**: "Any" placeholder (`filters.any`, 7 locales) for optional single selects without one; text widgets get
  the `input` slot classes.
- **Badges**: slot `badge_primary`; `DetailItem::$badge` (show values such as a status printed as a badge).
- **Forms / wizards / progress**: `FormPage` body-only mode (`form: null` / `formTag: false`), `WizardPage::$guest`,
  `progress` partial + slots `progress` / `progress_meter` (`progress.label`, 7 locales).
- **Forms**: UiKit form theme `@NowoUiKit/form/nowo_ui_layout.html.twig` (form_div_layout + `input` slot on widgets,
  checkboxes / radios inside a `<label>` with the new `check` / `check_input` slots) for bundles on
  css_framework none / custom / tailwind, so bundles stop shipping their own checkbox theme.
- **Tables**: accessible name — the caption, else `aria-label` from `Table::$label` (the list scaffold passes the page
  title).
- **Actions**: `Action::$title` (translatable tooltip, kept on disabled actions through `nowo-ui-action__tip`).
- **Scripts**: `scripts` partial + `nowo_ui_script_names()` / `ThemeSlots::SCRIPTS` (hosts with their own script
  list include the partial); `AuthPage::$scripts` / `nowo_ui_scripts_enabled` for JS-free pages (no runtime script,
  no theme boot).
- **Layouts**: `layout/status.html.twig`, a self-contained status document (inline critical CSS with the CSP nonce).
- **Flashes**: `flash_messages` input of the `flashes` partial.
- **CSS**: `css/nowo-ui-tom-select.css` (Tom Select chips / focus from the primary token, optional); tokens listed in
  docs/THEMING.md "Default-theme polish tokens (2.2)".
- **Contract test**: the stub `page_header` override renders `header.tabs`; `inlineTemplates()` can replace stub
  templates.
- Docs: PAGE_CONTRACT "UiKit 2.2 additions" (scripts, JS-free pages, status layout, remote / swapped dialogs, Tom Select
  inside a modal `<dialog>`), MIGRATING_BUNDLES (name the form of a POST action), THEME_SLOTS "Badges".

### Changed

- **Default theme**: confirm dialog with a fixed width (centred with long messages), body text in the text colour,
  solid destructive confirm button (dialog and full-page confirm); table header row hierarchy (small uppercase
  semibold muted labels, stronger bottom border), numeric / end-aligned header cells follow `Column::align`, zebra rows
  painted on the cells (also under Bootstrap), styled caption, spacing around the pagination; list filters on a
  responsive grid with the actions bottom-aligned after the last field; pagination ellipsis like the pills; optional KPI
  top accent drawn as an inset shadow that follows the radius (`--nowo-ui-kpi-accent*`); form help text muted with top spacing and regular spacing
  between stacked fields (also in dialogs); plain links, `info` / `primary` badges and the second tab level derive
  from the primary token; wizard step links without underline.
- **Slot defaults** (template contract): badges are one subtle set without margin utilities (Bootstrap
  `bg-*-subtle text-*-emphasis border border-*-subtle`; `badge_info` follows the primary colour); `table` adds
  `table-striped` on Bootstrap; `filters` is a grid (`d-grid gap-3 mb-3` / `grid gap-3 mb-4`; Foundation: semantic
  only).
- The row-actions column header is visible by default (`ListPage::$actionsLabelVisible` defaults to true).
- The `section_form` partial prints `extra_actions` (documented but not rendered before).
- `_breadcrumbs`: BreadcrumbKit's output is wrapped without the `breadcrumbs` slot host classes / attributes (the
  kit's own `<nav>` carries them); an empty kit trail falls back to `PageHeader::$breadcrumbs`.
- The UiKit document layout prints its scripts through the `scripts` partial (same tags).

### Fixed

- `_action_form_view` always prints `value` on hidden fields (empty values included).
- `flashes` partial: a 1.x `flashes` page variable no longer replaces the session flashes inside page scaffolds.
- The auth scaffold prints its `<footer>` only when it has content.
- With `icon_set: none`, `icon_text` actions (toolbar, row, filter submit) printed their label twice; icon-only actions
  printed the label as the "icon": every action is text-only without an icon set.
- `.nowo-ui-cell--end` / `--center` lost to `.nowo-ui-table th, td { text-align: left }` (header and numeric cells).
- Row actions stacked in narrow cells: the actions column is `width: 1%; white-space: nowrap` and its row actions
  no longer wrap.
- With css_framework none, inline `code` had the surface colour: own tint (`--nowo-ui-code-bg` default
  `color-mix(text 7%, surface)`) plus a 1px inset border (`--nowo-ui-code-border`).

[2.2.0]: https://github.com/nowo-tech/UiKitBundle/compare/v2.1.0...v2.2.0

## [2.1.0] - 2026-10-18

Page-contract follow-ups from migrating HttpLog, Workflow, CookieConsent and RoutingKit (REQ-UI-003 phase 1). Additive; see [UPGRADING](UPGRADING.md#to-210).

### Fixed

- **`PageContractTestCase` resets collection prototypes between renders**: `vars.prototype` FormViews
  (`CollectionType` with `prototype: true`) are marked not rendered too, so the second render of a fixture keeps its
  `data-prototype` (it rendered empty or threw "already rendered" with some form themes).
- **`PageContractTestCase` no longer flags the `modal_shell` structure**: `modal`, `fade`, `modal-dialog`,
  `modal-content`, `modal-header`, `modal-title`, `btn-close`, `modal-body`, `modal-footer` are a documented structural
  exception (`FrameworkClasses::MODAL_SHELL`, like the pagination list), allowed for every `css_framework`; the partial
  keeps its 1.x output, so bundles drop them from `allowedClasses()`. Page-contract bundles should prefer the new
  framework-free `dialog` partial.
- **Header actions backed by a `FormView` keep their CSRF token** when a host `page_header` partial override renders
  `actions` itself (REQ-UI-003): the scaffolds pre-render the 1.x `toolbar`, which marked the form's fields rendered,
  so the override's `form_end` printed no `_token`. The `FormView` branch of the action partial now prints the hidden
  leaf fields of the form on every render (other children still render once through `form_end`); this also covers one
  CSRF `FormView` shared by every row.

### Added

- **docs/MIGRATING_BUNDLES.md**: FormKit placeholder / help convention vs the contract test's raw-key check
  (translate every field, `convention_requires_translation: true` or explicit `help: false`), collection pages need
  2.1, header `FormView` actions, form themes, area navigation, `dialog` vs `modal_shell`, new slot mappings.
- **Wide-form and muted-dialog slots**: `input_wide` / `input_full` (complete input class lists with the semantic
  modifiers `nowo-ui-input--wide` — max width 36rem — and `nowo-ui-input--full`; Tailwind defaults `max-w-xl` / no
  max width), `dialog_body_muted` (`nowo-ui-dialog__body--muted`) and the `nowo-ui-confirm__body--muted` modifier:
  muted text and wide inputs that do not depend on Bootstrap CSS.
- **Generic native dialog**: partial `dialog` (`partials/_dialog.html.twig`; header / title / close button, body,
  footer; `size`, `body_muted`, `dismissible`, `backdrop_close`, `attr`), slots `dialog`, `dialog_header`,
  `dialog_title`, `dialog_body`, `dialog_footer`, and `js/nowo-ui-dialog.js` (CSP-safe opener
  `data-nowo-ui-dialog-open="<id>"`, `data-nowo-ui-dialog-close`, backdrop close, focus return;
  `window.nowoUiOpenDialog` / `nowoUiCloseDialog`; loaded by the UiKit document layout). The framework-free
  alternative to `modal_shell` (kept for BC) for page-contract bundles. Demo: restock dialog on the dashboard.
- **No-JS fallback for confirm actions**: `Action::$fallbackHref` (last constructor argument, kept by
  `withConfirmScope()`, `fallback_href` in `toArray()`) prints a `<noscript>` link (class `nowo-ui-action__fallback`)
  to e.g. a `page/confirm` page next to the dialog toggle, in toolbars and row actions.
- **`theme.bundles.<Bundle>.pages.<type>`** (`classes`, `attributes`, `framework_defaults`): per-bundle variation by
  page type. Precedence: bundle page slot > bundle slot > bundle page > bundle > page-type slot > page type > host
  slot > host; attributes merge host → page type → bundle → bundle page type. Validated by the configuration and by
  `Theme`.
- **Per-page form themes**: `FormPage::$formThemes` and `SettingsSection::$formThemes` (lists of template names) are
  applied with `form_theme` inside the scaffold before the form renders (settings: before the
  `nowo_ui_settings_section` block), so bundles keep their form theme without overriding `nowo_ui_content`.
- **Area navigation** (`PageHeader::$tabs`, `View\AreaNav` / `View\AreaNavItem`, `PageHeader::withTabs()`): a tab bar
  between the sections of a bundle area, rendered by the `page_header` partial through the `tabs` partial (region
  `area-nav`, row `nowo-ui-page-header__nav`). **`Navigation\AreaNavProviderInterface`** (autoconfigured tag
  `nowo_ui_kit.area_nav_provider`), **`Navigation\AreaNavRegistry`** (service `nowo_ui_kit.area_nav_registry`) and the
  Twig function `nowo_ui_area_nav(area, context)` let other bundles (DashboardMenu) consume an area's navigation.
- **`_tabs` root `attr`**: attributes of the `<nav>` (e.g. `{'data-turbo': 'false'}` kept from a bundle's 1.x tab
  bar), merged over the `tabs` slot attributes (call site wins), also without the ThemeExtension; 1.x output unchanged.
- **Theme slots `code` and `code_block`** (REQ-UI-003): inline `<code>` (identifiers, keys) and a `<pre>` block for
  payloads / JSON / logs. Semantic classes `nowo-ui-code` / `nowo-ui-code-block` (monospace, muted surface; the block
  has a border, scrolls both ways above `--nowo-ui-code-block-max-height`, `nowo-ui-code-block--wrap` wraps lines);
  framework defaults Bootstrap `border p-3` (block), Tailwind `font-mono text-sm` (+ `p-3 border` on the block). New
  optional tokens `--nowo-ui-font-mono`, `--nowo-ui-code-bg`, `--nowo-ui-code-text`, `--nowo-ui-code-border`,
  `--nowo-ui-code-radius`, `--nowo-ui-code-block-max-height` (docs/THEME_SLOTS.md, docs/THEMING.md). Demo: webhook
  payload on the page contract show page.
- **`PageContractTestCase`**: the stub host's `page_header` override renders the header `actions` itself (after the
  scaffold's pre-rendered `toolbar`), and a seventh test per fixture, `testPageActionFormsKeepTheirHiddenFields`
  (helper `assertActionFormsKeepHiddenFields()`, `RenderedPage::$actionForms` / `hiddenFieldValues()`), fails when a
  rendered form of a `FormView`-backed `Action` of the fixture lacks (or duplicates) a hidden field of that form.
- Demo: the page contract show page has a `FormView`-backed header action (`Reopen`); the Playwright e2e checks its
  CSRF token through the host override and the default partial.

[2.1.0]: https://github.com/nowo-tech/UiKitBundle/compare/v2.0.1...v2.1.0

## [2.0.1] - 2026-10-18

Port of the 1.17.5 fix to 2.x.

### Fixed

- Responsive tables never hid a column on narrow screens (also in 2.0.0): under 30rem the cells and their descendants had `overflow-wrap: anywhere`, so the table could always shrink by breaking words at any character; the `responsive-table` peer's fit (`scrollWidth <= clientWidth`) never saw an overflow, every column stayed and words split letter by letter. The peer now measures under `data-rt-measuring` (CSS: `overflow-wrap: normal !important; word-break: normal !important` on cells and descendants, `white-space: normal` kept), decides the hidden columns, then removes the state; `overflow-wrap: anywhere` only applies after the fit as a last resort, under `[data-rt-overflow]:not([data-rt-measuring])` (set when the required columns still overflow), keeping 320px free of horizontal scroll. Source edited in `nowo-ui.unlayered.css`, `nowo-ui.css` regenerated (`pnpm run build:css`).
- Regression tests ported: Vitest with mocked layout widths (fails on 2.0.0), PHPUnit CSS assertions (measuring rule, `anywhere` only under `data-rt-overflow`, row detail column rule).
- Demo: `demo/symfony8-tailwind/config/reference.php` regenerated for the 2.0 configuration (layouts, breadcrumbs, theme).

[2.0.1]: https://github.com/nowo-tech/UiKitBundle/compare/v2.0.0...v2.0.1

## [2.0.0] - 2026-10-17

**Standard page contract (REQ-UI-003).** Canonical layouts, page scaffolds (list, show, form, settings, dashboard, confirm, wizard, auth), view models, one global theme (classes, attributes, partials, tokens, per-page-type and per-bundle exceptions) and `PageContractTestCase` for UI bundles — validated in a real host (symfony-beacon). 1.x partials and macros keep their inputs and output; `nowo-ui.css` now ships inside `@layer nowo-ui` (use `nowo-ui.unlayered.css` for the 1.x cascade). See [UPGRADING](UPGRADING.md#to-200) and [PAGE_CONTRACT.md](PAGE_CONTRACT.md).

### Added

- **Standard page contract (REQ-UI-003, phase 0 core)** — opt-in; nothing changes for hosts that do not use it. Summary of the API in [`PAGE_CONTRACT.md`](PAGE_CONTRACT.md).
  - Configuration: `nowo_ui_kit.layouts.{admin,guest}` (defaults `@NowoUiKit/layout/admin.html.twig` / `guest`), `nowo_ui_kit.breadcrumbs.{breadcrumb_kit,collection}` and the global theme `nowo_ui_kit.theme.{classes,attributes,partials,tokens,tokens_dark,bundles}` (unknown slot / partial, `on*` attributes, unsafe token values and bad bundle keys are rejected with explicit messages).
  - Theme: `Theme\ThemeSlots` (slot vocabulary + framework defaults per `css_framework`, identical to the `ui.*` macros) and `Theme\Theme` (semantic + framework + host classes, per-bundle exceptions, attributes, partial overrides, token CSS).
  - Twig: `nowo_ui_class()`, `nowo_ui_attrs()`, `nowo_ui_partial()`, `nowo_ui_theme_tokens()` (CSP nonce from the `csp_nonce` request attribute), `nowo_ui_theme_css()`, `nowo_ui_breadcrumb_kit()` / `nowo_ui_breadcrumb_kit_available()` (BreadcrumbKit bridge), filter `|nowo_ui_trans`; globals `nowo_ui_layout`, `nowo_ui_theme`, `nowo_ui_breadcrumbs`.
  - View models (`Nowo\UiKitBundle\View\`): `Label`, `PageHeader`, `Action`, `Confirm`, `Crumb`, `Link`, `Pagination` (`fromArray` / `fromPagerfanta` / `fromKnp`, duck typed), `Column`, `EmptyState`, `DetailItem`, `DetailSection`, `KpiTile`, `SettingsSection`, `WizardStep`, `ListPage`, `ShowPage`, `FormPage`, `SettingsPage`, `DashboardPage`, `ConfirmPage`, `WizardPage`, `AuthPage`.
  - Layouts `layout/{document,admin,guest}.html.twig` (canonical `nowo_ui_*` blocks, UiKit asset package only) and scaffolds `page/{list,show,form,settings,dashboard,confirm,wizard,auth}.html.twig` with the REQ-UI-003 data blocks.
  - New partials `_action` (one view-model action: link, POST form, confirm `<dialog>`, modal), `_action_post`, `_breadcrumbs`.
  - Upgraded partials accept view models and theme slot hooks: `_pagination` (`Pagination` object, page / per-page parameter names), `_page_header` (`header`), `_row_actions` (`Action` objects), `_confirm` (`confirm` + `action`), `_empty` (`empty`), `_toasts` / `_flashes` (`trans_domain`, slot attributes), `_shell` / `_burger` (`root_class`, `label_attr_names`, `attr`, theme partial for the burger). 1.x inputs render as in 1.17.4 (fixture-based BC tests).
  - CSS: the base palette drops to zero specificity when `<html data-nowo-ui-host-tokens>` is set (UiKit layout + `theme.tokens`), so host tokens win without `!important`; semantic styles for breadcrumbs, detail lists, KPI tiles, cards grid, wizard steps, auth panel, danger zone.
  - Translations `action.{confirm,back,next,submit,import}`, `confirm.delete_{title,message}`, `breadcrumbs.nav`, `table.actions`, `wizard.{steps,step_of}`, `form.danger_zone` (7 locales).
  - Contract test for UI bundles: `Nowo\UiKitBundle\Test\PageContractTestCase` (dev dependency — bundles add `phpunit/phpunit`, and `symfony/form` for form pages, to `require-dev`; listed in `suggest`). Bundles return `PageFixture`s (template + context); each page is rendered with a real Twig environment against a stub host layout and a stub theme (`StubHost`) and checked for: scaffold or unique page declared in `docs/TEMPLATES.md`, canonical blocks rendered and filled, no `<html>` / CDN assets / inline `on*=` / `confirm(` / `javascript:`, no framework utility classes outside theme slots (`FrameworkClasses` allow-lists per `css_framework` derived from `ThemeSlots`), stub theme classes / attributes / `page_header` partial reflected, no raw or missing translation keys. Hooks for template paths, catalogues, form themes, Twig extensions and allowed classes; assertion helpers reusable. Self-tested on UiKit's scaffolds for every framework, with one negative fixture per assertion.
  - Host-theme demo (`demo/symfony8`, `/page-contract`): an "Acme Shop" back office using every scaffold with a non-default host theme (host layout bridges, tokens, class map, table attribute, `page_header` partial override) and a default-theme view (`/page-contract/default/…`); the demo templates run the contract test; Playwright e2e (`make test-e2e`) and WebP screenshots of every scaffold (`make demo-screenshots`, `docs/images/demo/page-contract-*.webp`).
  - Theme `framework_defaults`: hosts can drop UiKit's framework defaults (e.g. Bootstrap `badge text-bg-success`, `btn btn-primary`, `card`) globally (`theme.framework_defaults: false`), per bundle (`theme.bundles.<B>.framework_defaults`) or per slot (`theme.classes.<slot>: {value: '…', framework_defaults: false}`, same in `theme.bundles.<B>.classes`); most specific wins, the semantic `nowo-ui-*` class always stays. `nowo_ui_class()` and the 1.x partials honour it (`Theme::macroClasses()`, `Theme::frameworkDefaults()`); the plain string / list form is unchanged.
  - `_card` reads the theme slots `card`, `card_header`, `card_body`, `card_footer` (new slot) and `cards`, and accepts `Label` titles / intros, `actions` (`View\Action` list), `id`, `attr`, `cards` (grid of cards through the `card` partial) and `bundle`; 1.x inputs render as in 1.17.4 (added to the legacy fixtures).
  - Docs: [`PAGE_CONTRACT.md`](PAGE_CONTRACT.md) (full guide), [`THEME_SLOTS.md`](THEME_SLOTS.md) (slot vocabulary with defaults per framework, partials, tokens, per-bundle exception semantics), [`MIGRATING_BUNDLES.md`](MIGRATING_BUNDLES.md) (bundle recipe).

- **Per-page-type theme variation** `theme.pages.<list|show|form|settings|dashboard|confirm|wizard|auth>.{classes,attributes,framework_defaults}` (validated; precedence bundle slot > bundle > page-type slot > page type > host slot > host). Scaffolds set `nowo_ui_page_type` and pass it to their partials; `nowo_ui_class()` / `nowo_ui_attrs()` gain an optional `page` argument (default: the context's `nowo_ui_page_type`); new `nowo_ui_html_attrs(map)` and `Theme::renderAttributeMap()`; `ThemeSlots::PAGE_TYPES`.

- **Confirm dialogs:** `_confirm` cancel / confirm buttons read the `btn_secondary` / `btn_<variant>` slots (and `framework_defaults`) instead of the bare `ui.btn()` macro (1.x output unchanged without host classes). Type-to-confirm `View\Confirm::expectedValue` (+ `expectedLabel`, `expectedPattern()`): input with `required` + `pattern` joined to the POST form, confirm button disabled until the value matches (`nowo-ui-confirm.js`: `syncExpected()`, `resetExpected()`, `syncAllExpected()`; CSP-safe), also on the full-page `ConfirmPage`. Translation `confirm.type_to_confirm` (7 locales); `_action_post` / `_action_form_view` accept `form_id`.
- **Row-action variant slots** `action_primary`, `action_secondary`, `action_danger`: host classes per resolved variant in row context (objects and 1.x hashes), e.g. a red delete on Tailwind.

- **Template contract — partial resolution, 1.x shapes, regions:** every scaffold / partial include resolves through the theme (`_page_header` → `breadcrumbs` / `action`; `_empty`, `_card`, `_row_actions` → `action`; settings tabs through the `tabs` partial, which now reads the `tabs` / `tab` / `tab_active` slots and `Label` labels); new partial names `list_filters`, `detail_list`, `section_form`, `wizard_form`. Scaffolds pass the 1.x shapes next to the view models (`page_header`: `title` / `intro` / pre-rendered `toolbar`; `pagination`: `Pagination::toArray()` + `pagination_model`; `row_actions`: 1.x hashes + `view`, row confirm dialogs rendered once after the table); `Pagination` and `Action` implement read-only `ArrayAccess` with the 1.x keys. `data-nowo-ui-region` on the standard regions and `attributes` on every page model (scaffold root). Legacy BC fixture for `_tabs`.

- **List filters:** data block `nowo_ui_list_filters`; `View\FilterField` (placeholder, width, widget / row classes and attributes) via `ListPage::filterFields`; `filtersSubmit` (label / icon / variant of the apply button, icon through the icon partial), `filtersClear` and `filterActions` as `Action`s; slot `filters_field`.
- **New slots** `table_head_row`, `table_head_cell`, `table_actions_head` (+ `ListPage::actionsLabel` / `actionsLabelVisible`), `kpi_label`, `kpi_value`, `kpi_hint` (+ `KpiTile::linkTile`), `form_panel` (form scaffold wrapper), `danger_zone_title`, `danger_zone_intro` (+ `FormPage::dangerZoneTitle` / `dangerZoneIntro`).
- **Responsive list tables (CSS only):** `ListPage::responsive` (`cards` default, `scroll`) — the table wrap is a size container, `Column::priority` 2 / 3 hide below 48rem / 60rem, below 40rem rows become labelled cards (`td[data-label]`).
- **Form secondary actions in the page header:** `FormPage::secondaryActionsInHeader` (default `true`; `false` keeps them below the form).

- **Action display modes everywhere** (validation round 3): `Action::display` (`icon` | `text` | `icon_text`, `Action::DISPLAYS`) is honoured in toolbar / header / card / filter context too (icon-only: visually-hidden label + `aria-label` / `title`, kind icon fallback), the `action` partial takes a `display` context option, `ListPage::filtersDisplay` sets it for the apply / clear / extra filter buttons, and the new slot `btn_icon` (`nowo-ui-btn--icon`) marks icon-only toolbar buttons.
- **List primary actions in the filter row:** `ListPage::headerActionsInFilters` (null = the new theme option `theme.pages.list.header_actions_in_filters`, default `false`) renders the page-header actions at the end of the filter row (`nowo-ui-filters__header-actions`, region `header-actions`) instead of the page header; `Theme::listHeaderActionsInFilters()`, `PageHeader::withActions()`, `list_filters` partial input `header_actions`, scaffold macro `page_header(…, header_actions)` (the page header then receives a `header` without actions).
- **Internal slots** (validation round 3): `card_title`, `card_intro` (`_card`, show / settings section cards); `detail_item`, `detail_term`, `detail_value` (+ `nowo-ui-detail-list--stacked` modifier, label over value); `confirm_panel`, `confirm_header`, `confirm_title`, `confirm_body`, `confirm_message`, `confirm_expect_label`, `confirm_footer` (dialog and full-page confirm); `auth_footer`, `auth_links`; `kpi_link` (whole-tile KPI link only).
- **Actions column, neutral variant, card mode** (validation round 3): `ListPage::actionsAlign` (`start` | `center` | `end`, default `end`) + slot `table_actions_cell` replace the hard-coded `nowo-ui-cell--end` (the action cluster follows the alignment); variant `neutral` (`Action::resolvedVariant()` default for kinds other than delete / create / save) + slot `action_neutral`, so an explicit `secondary` is distinguishable; card-mode CSS keeps inline cell content (badges) at its own width and `nowo-ui-table-wrap--flush` (via the `table_wrap` slot) drops the per-card border inside a bordered panel.
- **Demo (round 3):** the host-theme list puts its primary actions in the filter row with an icon-only export and clear button, show pages use stacked detail lists, the KPI link tile and the confirm title use the new slots; e2e covers per-row confirm dialogs, filters kept by pagination links, the actions column alignment and card-mode badges; list / show / dashboard / confirm / default-list screenshots regenerated.
- **Token precedence** `nowo_ui_tokens(nonce)`: theme tokens (host defaults) then the appearance SPI style (user choice); the document layout prints it after `nowo-ui.css`.
- **Confirm and show hooks** (final Beacon validation): slot `confirm_expect` on the type-to-confirm wrapper (`nowo-ui-confirm__expect`, dialog and page); slot `detail_list_meta` on the show scaffold's meta list (`nowo-ui-detail-list--meta`, added to `detail_list`); a 1.x `body` passed to `_confirm` is wrapped in a `<div>` with the `confirm_message` slot when the theme sets classes / attributes for it (1.x markup unchanged with an empty theme); `Confirm::messageInHeader` (null = the new `theme.confirm_message_in_header`, default `false`; `Theme::confirmMessageInHeader()`) renders the message under the title inside the header (dialog and page); `confirm_message` / `confirm_expect` slot attributes are now rendered.
- **Minor slots for kit class maps** (final Beacon validation): `btn_link` (toolbar `Action` variant `link`, defaults = `ui.btn('link')`), `muted` (defaults = `ui.muted()`; on the `—` placeholder of empty detail-list values), `modal_panel` / `modal_header` / `modal_body` / `modal_footer` (+ the `modal` slot, host classes and attributes in `_modal_shell`, which also accepts `bundle`; 1.x markup unchanged with an empty theme, legacy fixture added), `breadcrumb_link` / `breadcrumb_separator` (plain trail; the separator is now an `aria-hidden` element, the CSS `::before` stays for overrides without it), `table_cell_muted` (default list cells without a value print a muted `—`), `row_action_disabled` (disabled row actions; objects and 1.x hashes), `sortable_header` / `sort_link` (list sortable headers).
- **Demo (final validation):** the host theme hides closed dialogs through the `confirm` slot (`.acme-dialog:not([open]) { display: none }`) while the full-page confirm uses `confirm_page`, styles the show meta list (`detail_list_meta`) and puts a Tailwind child variant in `sort_link`; e2e covers the confirm page staying visible, the dialogs opening, the escaped arbitrary variant and the header actions right after the filter actions. Screenshots refreshed (list, show, settings, confirm).

### Changed

- **Template contract — theme dark tokens** are emitted on `[data-theme="dark"]` (was `:root[data-theme="dark"]`): same specificity as the appearance SPI, so the appearance printed after them wins.
- **Template contract — CSS cascade layer:** `nowo-ui.css` ships inside `@layer nowo-ui` with the order statement `@layer theme, base, nowo-ui, components, utilities;` so Tailwind v4 utilities placed in theme slots beat the kit while the kit stays above Tailwind's preflight (dialogs). `nowo-ui.unlayered.css` keeps the 1.x unlayered stylesheet for hosts that relied on the kit beating unlayered framework CSS. `nowo-ui.css` is generated from it (`pnpm run build:css`, checked by `LayeredCssTest`).
- **Template contract — theme class lists accept any printable character** (final Beacon validation): `"`, `'`, `<`, `>` (and `&`) are no longer rejected in `theme.classes`, `theme.pages.<type>.classes` and `theme.bundles.<B>.classes`, so Tailwind arbitrary and child variants (`[&>li]:mt-1`, `content-['·']`, `data-[state=open]:…`) can live in the theme. Class lists are always printed HTML-escaped inside their quoted `class` attribute (`ClassEscapingTest` renders every scaffold and partial with a break-out payload in every slot, on the host, per page type and per bundle: no attribute / element injection, no double escaping). Control characters (other than whitespace) and invalid UTF-8 are still refused (`class lists must be valid UTF-8 without control characters.`).
- **Template contract — full-page confirm root slot** (final Beacon validation): `page/confirm.html.twig` printed the dialog root slot `confirm` (classes + attributes, and UiKit's own `.nowo-ui-confirm` `<dialog>` box rules) on its `<section>`, so host dialog CSS such as `.confirm-dialog:not([open]) { display: none }` hid the page. The page now prints the new slot **`confirm_page`** (`nowo-ui-confirm-page`) next to `card`; `confirm` stays on the `<dialog>` only.
- **Template contract — list header actions in the filter row** sit right after the filter actions (same `filters_actions` group): the group no longer grows (`flex: 1 1 auto` dropped) and `nowo-ui-filters__header-actions` no longer pushes itself to the row end (`margin-inline-start: auto` dropped). PAGE_CONTRACT documents the filter row layout and `flex-none` on `filters_actions` for themes whose fields grow.

### Fixed

- **Confirm dialog ids of row actions** (REQ-UI-003 validation round 3): `Action::confirmId()` hashed only kind / href / route / params, so two row actions with the same target but a different `Confirm` (or the same static action on every row) printed duplicate dialog ids and every toggle opened the first dialog. The derived id now covers the whole `Confirm` content, the CSRF token and a scope (`Action::$confirmScope`, `withConfirmScope()`, `confirmKey()`); `ListPage::rowActions()` scopes actions by row key and the list scaffold renders one dialog per id (`ListPage::confirmDialogs()`; an explicit `Confirm::$id` shared by different content throws).
- **List pagination keeps filters in 1.x overrides** (validation round 3): the list scaffold passed only the `pagination` array, so an untouched 1.x `_pagination` override (which reads the top-level `route`, `route_params`, `query`) lost the filters and sort. It now also passes `route`, `route_params` and `query` (current request query without the page parameters, merged with `Pagination::query`) plus `page_param` / `per_page_param`; the default partial accepts `page_param` / `per_page_param` as variables and, through the scaffold, now keeps the request's filters across pages too.
- Show scaffold: the meta detail list (`nowo-ui-detail-list--meta`) gets a bottom margin too, so content of `nowo_ui_show_after` no longer touches it.
- Badge contrast on Bootstrap 5 / Tabler: the `ui.badge()` macro and the `badge*` slot defaults used `bg-success` / `bg-danger` (background with `!important`) without a text utility, so the semantic `nowo-ui-badge--*` text colour (dark green / red) landed on the solid Bootstrap fill. They now use `text-bg-{success,warning,danger,info,light}` (Bootstrap 5.2+; text and background set together); on 5.0 / 5.1 the semantic palette paints the badge. `nowo-ui.css` also clears the tinted border on solid badges and gives 1.x `bg-*` badges without a text utility Bootstrap's badge text colour.

[2.0.0]: https://github.com/nowo-tech/UiKitBundle/compare/v1.17.4...v2.0.0

## [1.17.5] - 2026-10-17

Released from the `1.x` branch (`main` is 2.x).

### Fixed

- Responsive tables never hid a column on narrow screens (1.17.2–1.17.4): under 30rem the cells and their descendants had `overflow-wrap: anywhere`, so the table could always shrink by breaking words at any character; the peer's fit (`scrollWidth <= clientWidth`) never saw an overflow, every column stayed and words split letter by letter (e.g. at 390px). Root-cause fix:
  - the `responsive-table` peer measures under a `data-rt-measuring` state (CSS: `overflow-wrap: normal !important; word-break: normal !important` on cells and descendants, `white-space: normal` kept), so a cell's min-content is its longest word; it decides the hidden columns, then removes the state;
  - `overflow-wrap: anywhere` is no longer tied to the viewport width: it only applies AFTER the fit, as a last resort, when the required columns still overflow — the peer sets `data-rt-overflow` on the root and the visible cells may then break words (long URLs / ids), keeping 320px free of horizontal scroll with the required columns and the row detail button.
- Regression tests: Vitest with mocked layout widths where the table "fits" by breaking words outside the measuring state (fails on 1.17.4); CSS assertions that `anywhere` only exists under `[data-rt-overflow]:not([data-rt-measuring])` and that the row detail column shows under `[data-rt-has-hidden]`.

[1.17.5]: https://github.com/nowo-tech/UiKitBundle/compare/v1.17.4...v1.17.5

## [1.17.4] - 2026-10-16

Supersedes 1.17.3: same runtime code and CSS, release gate hardened so the tagged commit is exactly what was checked.

### Changed

- `make release-check` is check-only: it starts and ends with the new `check-clean-tree` target (fails on any `git status --porcelain` output), runs `cs-check` instead of `cs-fix` + `cs-check`, and `validate-phpdoc` no longer writes files.
- `.scripts/complete-public-phpdoc.php` (`make validate-phpdoc`) is a read-only gate: it fails when a documented public method returning `array` / `iterable` lacks `@return`, and no longer adds redundant `@return` tags that php-cs-fixer removes (the two tools used to fight and leave the tree dirty).
- Tests: php-cs-fixer quote style in `HostChromePartialsTest` (no behaviour change).

[1.17.4]: https://github.com/nowo-tech/UiKitBundle/compare/v1.17.3...v1.17.4

## [1.17.3] - 2026-10-16

### Fixed

- Responsive table mode (regression in 1.17.2): `overflow-wrap: anywhere` on cells and descendants at every width broke words mid-word ("Symf ony") instead of hiding columns — mid-word breaks lower the min-content width, so the table always "fit" and the row detail button never appeared (e.g. at 600px). Above 30rem cells now use `overflow-wrap: break-word` (no effect on min-content: the two-phase column fit hides columns before any word splits); `overflow-wrap: anywhere` (cells + descendants) only applies under 30rem, as in 1.17.1. `white-space: normal !important` on descendants (the 1.17.2 nowrap fix) is kept.

[1.17.3]: https://github.com/nowo-tech/UiKitBundle/compare/v1.17.2...v1.17.3

## [1.17.2] - 2026-10-16

### Fixed

- `.nowo-ui-confirm` dialogs (confirm, row detail) opened at the top-left under a `<dialog>` margin reset such as Tailwind's preflight: they now set `margin: auto` and `max-height: calc(100dvh - 2rem)` (next to the existing `max-width`), so they centre whatever the host reset.
- Responsive table mode: descendants of cells with `white-space: nowrap` (Tailwind `.whitespace-nowrap`, Bootstrap `.text-nowrap`) kept the table wider than its scroller (horizontal scroll on phones). In `[data-table-mode='responsive']` cells and their descendants now wrap (`white-space: normal !important`, `overflow-wrap: anywhere`) — part of the "no horizontal scroll at 320px and above" contract.

[1.17.2]: https://github.com/nowo-tech/UiKitBundle/compare/v1.17.1...v1.17.2

## [1.17.1] - 2026-10-16

### Added

- `partials/_responsive_table.html.twig`: `attr` — extra attributes on the root element (hash, attribute names escaped); `labels.save_error` (default: the existing `table_mode.save_error` translation) rendered as `messages.saveError`.
- `responsive-table` peer: `messages.saveError`; the `responsive-table:save-failed` event detail now carries `message` (the save error text, or empty) next to `mode` / `previous`, so hosts show their toast from a listener. `saveFailed(mode, previous)` stays protected and overridable.

### Changed

- `NowoUiKitExtension` accepts an optional `\Closure(): bool` (whether `symfony/http-client` is installed) so the "release check needs symfony/http-client" error path is tested; PHP line coverage back to 100 %. No behaviour change.

[1.17.1]: https://github.com/nowo-tech/UiKitBundle/compare/v1.17.0...v1.17.1

## [1.17.0] - 2026-10-16

### Added

- **Responsive table** (opt-in; Symfony Beacon spec 148, kit spec 005): `partials/_responsive_table.html.twig` (embed, block `table`), `_row_detail_head.html.twig`, `_row_detail_cell.html.twig` and the Stimulus peer `responsive-table` — Scroll ↔ Responsive toggle (corner tab or bar, static icons before JS), Responsive mode hides the last non-required columns until the table fits (two-phase, on resize; `data-required="1"` never hides), no horizontal scroll at 320px and above, row detail `<dialog>` (confirm chrome) that moves the cell contents in and back (forms and listeners intact), row title from the first two columns, tap-on-row on coarse pointers, default responsive on phones. Persistence is host-owned (`save_url`, `save_token`, `save_token_url`, `save_method`; JSON `{"mode"}` + `X-CSRF-TOKEN`, one token refresh on 403); a failed save reverts and dispatches `responsive-table:save-failed`.
- **Foldable filter card**: `partials/_filters_collapse.html.twig` + peer `filters-collapse` — corner tab under the fields, "N active filters" line (FormView count or `active_count`), state in a cookie read server-side (no flash), values kept while folded. `partials/_filters.html.twig`: `collapsible` / `collapse` options.
- **Card corner tab** `.nowo-ui-corner-tab` (`--under`, `.nowo-ui-corner-host`, `partials/_corner_tab.html.twig`) and tokens `--nowo-ui-corner-tab-{width,height,icon,accent}`.
- **Disclosure chevron** `partials/_disclosure_icon.html.twig` + peer `disclosure-icon` (follows `aria-expanded` or `<details open>`).
- **Page-edge tab** `partials/_edge_tab.html.twig` (slots, inline variant) and the Twig function `nowo_ui_route_link()` fed by the new `nowo_ui_kit.route_links` config (`base_url`, `default_testid`, `routes`; longest prefix wins).
- **Thin scrollbars**: `.nowo-ui-thin-scroll`, `html[data-nowo-ui-thin-scrollbars]` (page + kit scrollers), tokens `--nowo-ui-scrollbar-{size,thumb,thumb-hover}`; SCSS mixin `assets/styles/_thin-scrollbars.scss` for host selector lists.
- **Morphicons module** `assets/morphicons/index.ts` (optional peer dependencies `morphicons` ^1.7 and `lucide` ^1.0): `prepareMorphHost`, `asMorphIcon`, `syncMorphIcon` and sync helpers for theme, content width, sidebar, password, listing customizer, table mode, filters collapse, disclosure, search (magnifier ↔ X ↔ loader) and support (lifebuoy ↔ X); honours `data-motion="reduce"`. Icon state bridge `stimulus-peers/icon_state.ts` + `installMorphiconPeers()`.
- Canonical icon kinds `filter_off`, `scroll_horizontal`, `rows`, `chevron_up`, `chevron_down`, `chevron_right`, `book` in every icon set; recommended icon-only Filter / Clear pair (`tabler:filter` / `tabler:filter-off`, or `filter` / `filter_off`) documented.
- Translations `table_mode.*`, `filters_collapse.*`, `edge_tab.manual` (7 locales). Kitchen sink: *Host chrome* section; demos enable the thin scrollbars.
- Vitest suites for the new peers, the bridge, the morphicons module and the SCSS mixin (gated); PHPUnit for the partials, icons, CSS hooks, translations, configuration and Twig function.

[1.17.0]: https://github.com/nowo-tech/UiKitBundle/compare/v1.16.0...v1.17.0

## [1.16.0] - 2026-10-13

### Added

- **Appearance SPI** (opt-in `nowo_ui_kit.appearance`; Symfony Beacon spec 138 FR-005, kit spec 004): `Appearance` value object (brand name / eyebrow, light and dark `AppearancePalette`, theme ids, corner style, border strength, fixed footer; `with*()`, `toArray()` / `fromArray()`), `AppearanceProviderInterface` (host storage; default `ConfigAppearanceProvider` from `appearance.defaults`), `AppearancePresetRegistry` (config `presets`, tagged `AppearancePresetProviderInterface` services, built-ins `ocean`, `slate`, `sandstone`, `midnight`, `obsidian`, `aurora`, `ember`; `apply()`, `matchLightId()` / `matchDarkId()`), `CornerStyle` / `BorderStrength` enums (radius / border maps).
- `AppearanceCssEmitter`: `:root` + light + dark blocks of `--nowo-ui-*` tokens (radius, card radius, border width, primary / deep / hover / contrast, danger, warning, paper, text, surface, border, accent-soft, surface-muted, paper-accent, paper-ink, muted, brand-mark, shadow-rgb), colour sanitising, configurable `selectors`, `token_aliases` (extra property names with the same literal value) and `kit_tokens: false` (aliases only) — enough to reproduce a host emitter's legacy variable names exactly.
- Twig functions `nowo_ui_appearance()`, `nowo_ui_appearance_css()`, `nowo_ui_appearance_style(nonce)` (CSP nonce from the `csp_nonce` request attribute by default), `nowo_ui_appearance_presets(mode)`.
- Optional forms `AppearanceType` / `AppearancePaletteType` when `symfony/form` is installed (colour validation with `symfony/validator`); translations (7 locales). `symfony/form` and `symfony/validator` are only suggested (dev requirements for the test suite).
- Docs: THEMING.md — Appearance SPI (token table, storage / presets, legacy aliases); CONFIGURATION.md — Appearance.

[1.16.0]: https://github.com/nowo-tech/UiKitBundle/compare/v1.15.0...v1.16.0

## [1.15.0] - 2026-10-13

### Added

- **Icon filter actions** (`partials/_filter_actions.html.twig`): `submit_icon` / `clear_icon` (rendered through `components/_icon.html.twig` and `icon_set`) and `icon_only` (visually-hidden label + `title` / `aria-label`, square `.nowo-ui-filter-bar__action--icon-only`). Defaults unchanged.
- **Pre-paint theme boot**: `partials/_theme_boot.html.twig` (inline script with the CSP nonce, or `inline: false` → `js/nowo-ui-theme-boot.js`). Reads `data-nowo-ui-pref-{theme,density,motion,font-scale,contrast,sidebar}` (alias `data-user-*`) on `<html>`, falls back to the theme cookie / localStorage / OS and sets `data-theme`, `data-ui-density`, `data-motion`, `data-font-scale`, `data-contrast` before first paint; `window.nowoUiPrefs`, `window.nowoUiThemeBoot()`.
- Theme storage keys shared by the boot and the toggle: `data-nowo-ui-theme-storage` is also read from `<html>`, new optional `data-nowo-ui-theme-cookie` (`assets/src/nowo-ui-theme-core.ts`).
- **Sidebar rail** (opt-in `data-nowo-ui-sidebar-rail` on the shell, `_shell.html.twig` `sidebar_rail` / `sidebar_mode`): expanded / icons-only rail / hidden, burger ping-pong through the rail, phones keep the drawer, localStorage + optional cookie sync with configurable keys (`data-nowo-ui-sidebar-storage`, `-cookie`, `-hidden-value`, `-default`, `-rail-labels`), rail tooltips and initials, `nowo-ui:sidebar-mode` event, `window.nowoUiSetSidebarMode()`. CSS: `.nowo-ui-shell.is-aside-rail` (desktop only), `--nowo-ui-aside-rail-width`. Side-effect-free helpers for host shells: `assets/src/nowo-ui-sidebar-core.ts`. `_burger.html.twig` `rail: true` prints the next-action labels (`nav.sidebar_expand`, `nav.sidebar_rail`, `nav.sidebar_hide`; 7 locales).
- **Stimulus peers** `temporary-reveal` (masked secret, timed reveal, clear-on-hide purge), `collapse-panel` (persistent panels; storage key and server default as values) and `datatable` (responsive DataTables with server-side paging / sorting; `datatables.net-dt` and `datatables.net-responsive-dt` are optional peer dependencies). Ported from Symfony Beacon with neutral copy.
- Vitest suites for the new modules and peers (coverage-gated); PHPUnit for the new partial options.

### Changed

- Dev: Rector `RemoveConcatAutocastRector` applied to `Configuration::findInvalidRewrite()` (drops a redundant `(string)` cast; behaviour-neutral).

### Fixed

- `_burger.html.twig`: `expanded: false` (e.g. `_shell.html.twig` with `collapsed: true`) rendered `aria-expanded="true"` because of `|default(true)`.

[1.15.0]: https://github.com/nowo-tech/UiKitBundle/compare/v1.14.0...v1.15.0

## [1.14.0] - 2026-10-13

### Changed

- **Symfony floor raised to `^7.4 || ^8.0`** for every `symfony/*` requirement, matching the CI matrix (7.4, 8.0, 8.1). README badge and INSTALLATION requirements updated (PHP minimum documented as 8.2, as in `composer.json`).
- The extension no longer prepends `framework.translator` (`paths` and `fallbacks: [en]`): the bundle catalogue is auto-discovered, and the host's translator enablement and fallback order are left untouched. The bundle still boots with the translator disabled.
- Dev: vitest and `@vitest/coverage-v8` upgraded to ^4.1.11 (stimulus peer tests stub `window.confirm`, no longer provided by happy-dom under vitest 4).

### Fixed

- Release check: a failed GitHub fetch threw inside the cache callback, so failures were never cached and every status request triggered outbound GitHub calls. Failures are now negatively cached for 5 minutes (`ReleaseUpdateChecker::ERROR_CACHE_TTL`, capped by `cache_ttl`).

### Security

- Documented that `GET /_nowo-ui/release/status` is anonymous by default and discloses the installed version, and how to protect it (route prefix + `access_control`).

[1.14.0]: https://github.com/nowo-tech/UiKitBundle/compare/v1.13.2...v1.14.0

## [1.13.2] - 2026-10-13

### Security

- Row actions: the `confirm_message` `onsubmit` handler is now HTML-attribute escaped. Messages containing double quotes previously broke the attribute (the destructive POST was sent without confirmation) and allowed attribute injection / XSS.
- `panel_path_rewrites`: a root target (`'/admin': '/'`) no longer produces protocol-relative `Location: //host` redirects; redirect targets always start with a single `/`. Config validation now rejects prefixes starting with `//` or containing backslashes.

[1.13.2]: https://github.com/nowo-tech/UiKitBundle/compare/v1.13.1...v1.13.2

## [1.13.1] - 2026-10-13

### Changed

- Repository: `.twig-cs-fixer.cache` is now git-ignored.
- Assets: the six `src/Resources/public/js/nowo-ui-*.js` builds were re-minified by Vite 8.3.4 (equivalent output; no behaviour change).

### Dependencies

- `vite` 8.3.2 → 8.3.4 (frontend tooling; #21).
- `happy-dom` 20.14.5 → 20.14.6 (frontend tooling; #22).

[1.13.1]: https://github.com/nowo-tech/UiKitBundle/compare/v1.13.0...v1.13.1

## [1.13.0] - 2026-10-13

### Added

- **Complete `--nowo-ui-*` theming tokens** (Symfony Beacon spec 134 FR-002): every colour, radius, font, focus ring, overlay and shadow used by `nowo-ui.css`, the `ui.*` macros and the partials reads a documented token. New base tokens with light + dark defaults: `--nowo-ui-warning-{bg,border,text}`, `--nowo-ui-info-{bg,border,text}` (were fixed hex). New optional component tokens, resolved at the use site through `var()` fallbacks to the base tokens (so they also work on a scope such as `.kit-admin` and follow dark mode): typography (`--nowo-ui-font-family`, `--nowo-ui-font-display`, `--nowo-ui-heading-weight`), focus (`--nowo-ui-focus-ring-color`, `--nowo-ui-focus-ring`), links (`--nowo-ui-link`, `--nowo-ui-link-hover`, `--nowo-ui-primary-hover`, `--nowo-ui-accent`), radii / overlays / shadows (`--nowo-ui-badge-radius`, `--nowo-ui-modal-radius`, `--nowo-ui-card-radius`, `--nowo-ui-overlay`, `--nowo-ui-shadow-{popover,toast,dialog}`), buttons (`--nowo-ui-btn-*`: base, hover, primary, danger, outline), inputs (`--nowo-ui-input-{bg,text,border,radius,placeholder,focus-border}`), tables (`--nowo-ui-table-{border,head-bg,head-text,stripe-bg,hover-bg}`), tabs (`--nowo-ui-tabs-{border,gap}`, `--nowo-ui-tab-*` incl. active / hover), pagination (`--nowo-ui-pagination-*` incl. hover / active), lists (`--nowo-ui-list-*`), cards, aside current link (`--nowo-ui-nav-active-{bg,text}`), progress.
- **Theming guide** [docs/THEMING.md](THEMING.md): every token with its default, framework notes, a generic host theme and the Symfony Beacon (moss / sand) mapping.
- `.nowo-ui-btn--outline` variant (`ui.btn('outline')`; Bootstrap: `btn-outline-primary`), `.nowo-ui-link` (`ui.link()`), `.nowo-ui-check` checkbox / radio label (`ui.check()`), `accent-color` on checkboxes / radios inside kit surfaces.
- `:focus-visible` rings (token-driven) on buttons, links, tabs, pagination links, toggles, menus, modal close, aside links; focused `.nowo-ui-input` gets the primary border + ring.
- Hover states for the kit-painted stacks (`custom` / `none` / `tailwind`): buttons (replacing the removed Tailwind `hover:bg-*` utilities, same default colours), pagination links, inactive tabs, plain `.nowo-ui-table` rows (matching the `table-hover` the Bootstrap branch already emits).
- **Opt-in Bootstrap token bridge** `.nowo-ui-bs-tokens`: on an ancestor, paints Bootstrap 5.3 buttons, forms, tables, list groups, pagination, nav tabs, cards, modals, progress, alerts, `text-muted` and kit badges from the same tokens. No effect without the class.
- Twig tests guarding the contract: no palette / radius / divide utilities in any macro output (tailwind, custom, none, foundation), no hex in partials / components / macros or outside the two token blocks of `nowo-ui.css`, base tokens present in light + dark, component tokens never declared, bridge rules scoped, every token documented.

### Changed

- **Tailwind macro output no longer carries palette, radius or divide utilities** (`bg-blue-600`, `hover:bg-blue-500`, `text-white`, `border-red-500`, `text-red-600`, `hover:bg-red-50`, `text-blue-600`, `hover:underline`, `border-slate-*`, `text-slate-*`, `hover:bg-slate-50`, `bg-emerald/amber/sky/red-*`, `divide-y`, `divide-slate-200`, `rounded-md`, `rounded-full`, `bg-white`, `bg-slate-200`, `border-blue-600`, `text-blue-700`, `border-t-blue-600`, `animate-spin`). The semantic `nowo-ui-*` classes (unchanged) paint the same default colours from tokens; layout / spacing / type-scale utilities stay. `ui.muted()` in Tailwind no longer appends `text-slate-500` (`.nowo-ui-muted` has the same `#64748b`).
- `.nowo-ui-input` (non-Bootstrap) now paints `--nowo-ui-input-bg` / `--nowo-ui-input-text` (white / text in light — same as the browser default; dark mode now gets the dark surface instead of a white field).
- Warning / info flashes and badges have dark-mode defaults (they kept the light hex before).
- `_pagination.html.twig`'s `<ul class="pagination">` lays out as a wrapping row with a 0.25rem gap on every stack (zero-specificity rule; it stacked vertically on `custom` / `tailwind` unless the host fixed it).
- Modal hex fallbacks (`var(--nowo-ui-surface, #ffffff)` …) removed — base tokens are always declared.

[1.13.0]: https://github.com/nowo-tech/UiKitBundle/compare/v1.12.0...v1.13.0

## [1.12.0] - 2026-10-12

### Added

- **Open modal on load (deep link):** `partials/_open_modal_on_load.html.twig` emits a CSP-safe JSON island `script#nowo-ui-open-modal-on-load` (`modal`, optional `trigger`, `param` default `new` — rendered only when `?new=1`; hex-escaped JSON; request `csp_nonce`). IIFE `js/nowo-ui-open-modal.js` (`window.nowoUiOpenModalOnLoad`) clicks the trigger / opens the modal directly, retries while kit scripts boot, then drops the parameter from the URL. Side-effect-free helpers for bundled hosts in `assets/src/nowo-ui-open-modal-core.ts` (`openModalOnLoad`, `readOpenModalConfig`, `tryOpenModal`, `isModalOpen`, `clearQueryParam`, `OPEN_MODAL_ISLAND_ID`). Ported from Symfony Beacon.
- **Stimulus peer `auto-refresh`** (`stimulus-peers/auto_refresh_controller.ts`): periodic same-origin re-render of `[data-auto-refresh-region]` elements by id; `interval` / `url` values, `toggle` / `status` targets, pauses on hidden tabs, `auto-refresh:refreshed` event. Ported from Symfony Beacon.
- **Opt-in filter bar / data table CSS:** `.nowo-ui-filter-bar` (explicit 38px control height, compact 34px via `--compact` or `[data-ui-density="compact"]`, actions on the field baseline, `__actions--pager` keeps pager + Filter + Clear on one row, `__help` visually hidden) and `table.nowo-ui-data-table` (`--compact`, `--nowo-ui-table-*` tokens). Partial `partials/_filter_actions.html.twig` (pre-rendered `pager`, `clear_href`, label / class overrides). Existing selectors unchanged.
- Vitest coverage for the new modules and the `auto-refresh` peer (gated at 100%); Twig tests for both partials.

[1.12.0]: https://github.com/nowo-tech/UiKitBundle/compare/v1.11.0...v1.12.0

## [1.11.0] - 2026-10-09

### Added

- **Page loader minimal visuals:** `_page_loader.html.twig` `visual: bar | bar_loop | bar_spinner | corner_spinner | dots | glow | corner_mark` (`mark_src` / `mark_alt`). No veil, no pointer capture, delayed fade-in (fast loads show nothing), keyframe-only children. CSS variables `--nowo-ui-page-loader-color`, `--nowo-ui-page-loader-corner-bottom`, `--nowo-ui-page-loader-corner-left`.
- `_page_loader.html.twig` `stimulus: true`: attaches the `page-loader` peer with timing that matches the visual (`min_visible_ms` / `leave_ms` overrides).
- **Page transitions:** `partials/_page_transition.html.twig` — cross-document View Transitions opt-in in one nonce-aware `<style>` (`style: fade_slide | fade | slide | zoom | blur | wipe | none`, optional `persist` selector → name map). No JS; off under `prefers-reduced-motion: reduce`.
- CSS: `.nowo-ui-page-loader.is-leaving` fade for the veil when driven by the Stimulus peer.

[1.11.0]: https://github.com/nowo-tech/UiKitBundle/compare/v1.10.1...v1.11.0

## [1.10.1] - 2026-10-09

### Fixed

- `page-loader` peer: the leave only ends on the overlay's own `opacity` `transitionend`. The event bubbles, so a child transition (logo, label…) finishing first used to hide the veil mid-fade (visible cut).
- `page-loader` peer: the leave fallback timer no longer hides an overlay that was shown again before it fired (e.g. quick back-to-back navigations).

### Added

- Vitest coverage for the `page-loader` peer (`stimulus-peers/page_loader_controller.test.ts`).

[1.10.1]: https://github.com/nowo-tech/UiKitBundle/compare/v1.10.0...v1.10.1

## [1.10.0] - 2026-10-09

### Added

- **Release check (optional, off by default):** `nowo_ui_kit.release_check` (`enabled`, `github_repo`, `current_version`, `cache_ttl`, `default_branch`, `user_agent`). `ReleaseUpdateChecker` compares the installed clean semver with GitHub `releases/latest` (cached, soft-fail, counts newer non-prerelease releases); `ReleaseStatusController` + opt-in route file `@NowoUiKitBundle/Resources/config/routes/release_check.yaml` (`GET /_nowo-ui/release/status`, 404 while disabled); partial `partials/_release_version.html.twig`; IIFE `js/nowo-ui-release.js` (`window.nowoUiLoadReleaseStatus`); Stimulus peer `release_status_controller.ts`; `release.*` translations (7 locales); `.nowo-ui-release*` CSS. Ported from the podologiapriego-web footer.
- Stimulus peers are now type-checked (`tsconfig.json`) and tested with Vitest (`stimulus-peers/peers.test.ts`; dev dependency `@hotwired/stimulus`).
- Dev dependency `symfony/http-client` (tests / PHPStan for the release check).

### Changed

- `confirm-submit` peer: documented single-button usage (`click->confirm-submit#confirm`) next to form `submit`, plus `blocked` / empty-message behaviour (no API change).

### Fixed

- `tabs` peer: `activeTabValue` was declared `readonly`, so `open()` failed type-checking when the peer was compiled by a strict host TypeScript build.

## [1.9.2] - 2026-10-09

### Dependencies

- Bundle lockfile: Symfony 8.1.8, `twig/twig` 3.30.0; dev `phpstan/phpstan` 2.3.1, `phpstan/phpstan-symfony` 2.1.0, `nowo-tech/phpstan-frankenphp` 1.2.3, `rector/rector` 2.7.0.
- Demos (`demo/symfony8`, `demo/symfony8-tailwind`): Symfony 8.1.8, `twig/twig` 3.30.0; regenerated `config/reference.php`.

[1.9.2]: https://github.com/nowo-tech/UiKitBundle/compare/v1.9.1...v1.9.2

## [1.9.1] - 2026-10-07

### Fixed

- `LegacyPanelPathRedirectSubscriber` now listens at `kernel.request` priority **64** (above `RouterListener` at 32) so legacy `/admin/…` paths 301 instead of 404 when the rewritten route is not matched first.

[1.9.1]: https://github.com/nowo-tech/UiKitBundle/compare/v1.9.0...v1.9.1

## [1.9.0] - 2026-10-07

### Added

- **`nowo_ui_kit.panel_path_rewrites`** (default `{}`): map of legacy path prefix → new prefix.
- **`PanelPathRewriter`** and **`PanelPathRewritingLoader`**: when the map is non-empty, `routing.loader` is decorated and route paths are rewritten (longest prefix first, segment-boundary matching).
- **`LegacyPanelPathRedirectSubscriber`**: permanent redirect (301 for GET/HEAD, 308 otherwise) from legacy prefixes to the new ones, preserving sub-path and query string.
- Parameter `%nowo_ui_kit.panel_path_rewrites%`; config validation rejects non-absolute prefixes and targets nested under their source (redirect loops).

### Changed

- None for existing setups: an empty map registers no routing services (BC).

[1.9.0]: https://github.com/nowo-tech/UiKitBundle/releases/tag/v1.9.0

## [1.8.5] - 2026-09-27

### Added

- **REQ-CS-008:** `igor-php/igor-php` (require-dev only), root `igor.json`, Composer/`Makefile` `igor` target, and `release-check` wiring for FrankenPHP worker-state audit.

### Changed

- **Worker safety (Igor):** justified `// @igor-ignore` annotations and/or `ResetInterface` / request-scoped fixes so `make igor` passes on package `src/`.

[1.8.5]: https://github.com/nowo-tech/UiKitBundle/releases/tag/v1.8.5

## [1.8.4] - 2026-09-25

### Added

- **Docs:** [FRANKENPHP-WORKER-AUDIT.md](FRANKENPHP-WORKER-AUDIT.md) — full audit confirming **100%** compatibility with FrankenPHP worker mode when the Symfony kernel is **not** reset between requests (no runtime PHP services / no per-request mutable state).
- Spec baseline: `FR-FRANKENPHP-001` / `FR-FRANKENPHP-002` + user story for worker / `reset_kernel=false`.

### Changed

- README, [DEMO-FRANKENPHP.md](DEMO-FRANKENPHP.md), and [SECURITY.md](SECURITY.md) link the worker audit; README states worker friendliness including no kernel reset.
- Rector: `NowoUiKitExtension` translations path uses `__DIR__.'/../Resources/translations'`.

## [1.8.3] - 2026-08-24

### Changed

- Raise minimum PHP to **8.2** and sync README badge (REQ-SF-001).
- **QA:** add `phpstan-frankenphp` extension (REQ-CS-005).
- **Assets:** English JSDoc on TypeScript sources (REQ-ASSETS-002).
- **Docs:** PHP-FIG PSR evaluation (REQ-CS-007).

### Notes

- **No API or configuration changes** for integrators unless noted above.

[1.8.3]: https://github.com/nowo-tech/UiKitBundle/releases/tag/v1.8.3

## [1.8.2] - 2026-08-19

### Security

- **CI:** run `composer audit --locked` after dependency install (REQ-SEC / P3).

### Changed

- **Maintainer:** PR template checklist; keep `tests/Integration` for REQ-TEST-002.

## [1.8.1] - 2026-08-18

### Changed

- **Demos:** pin `nowo-tech/hot-reload-bundle` to `^1.4` with FrankenPHP Mercure/`hot_reload` (`dev`/`test` only).

[1.8.1]: https://github.com/nowo-tech/UiKitBundle/releases/tag/v1.8.1

## [1.8.0] - 2026-08-15

### Added

- **Clipboard IIFE:** `nowo-ui-clipboard.js` (`data-nowo-ui-clipboard*`) → `nowoUiCopyText`.
- **In-page tabs IIFE:** `nowo-ui-tabs.js` (`data-nowo-ui-tabs*`) → `nowoUiActivateTab`. Twig `_tabs` remains link-based navigation.
- **Stimulus peer sources** under `src/Resources/assets/stimulus-peers/`: `clipboard_copy`, `confirm_dialog`, `confirm_submit`, `page_loader`, `toast_stack`, `tabs` (optional; hosts import via AssetMapper/Vite). Docs: [STIMULUS.md](STIMULUS.md).

### Changed

- Vite/`pnpm run build` emits **nine** IIFEs (adds `clipboard`, `tabs`).
- [STIMULUS.md](STIMULUS.md): peer import examples + Beacon attribute migration notes.

[1.8.0]: https://github.com/nowo-tech/UiKitBundle/releases/tag/v1.8.0

## [1.7.0] - 2026-08-05

### Changed

- **`_pagination`:** previous/next use `«` / `»` with translated `aria-label`s; wrap links in `ul.pagination` / `li.page-item` / `a.page-link` for Bootstrap-friendly markup. Optional `trans_domain` / `nav_trans_domain`; `route` defaults to the current request route when omitted.

[1.7.0]: https://github.com/nowo-tech/UiKitBundle/releases/tag/v1.7.0

## [1.6.0] - 2026-08-04

### Added
- **`row_actions_display`** (`icon` \| `text` \| `icon_text`): kit config + Twig global `nowo_ui_kit_row_actions_display`; `_row_actions` emits glyph-only, label-only, or both (REQ-UI-001). Per-include `display` override. CSS modifiers `--icon` / `--text` / `--icon-text` + `nowo-ui-action__label`. Kitchen sink shows all three modes.
- **Canonical row-action API:** `_row_actions` supports `tag` (`a`/`button`/`form`/`auto`), `method` POST + CSRF, `confirm_id` / `modal_id`, `confirm_message` (transitional), `variant` / `icon` / `label` overrides. Expanded kinds: `create`, `save`, `cancel`, `restore`, `share`, `config`, `export`, `filter`. Docs: [ROW_ACTIONS.md](ROW_ACTIONS.md).

### Changed
- `ui.action(kind)` default variant: `edit` / most kinds → **secondary**; `delete` → danger; `create`/`save` → primary (was: edit primary). Third macro arg `variant` overrides.

[1.6.0]: https://github.com/nowo-tech/UiKitBundle/releases/tag/v1.6.0

## [1.5.1] - 2026-08-04

### Fixed
- **Vite / TypeScript CI:** orb remount test used removed state `"idle"`; use a valid `OrbState` (`listening`).

[1.5.1]: https://github.com/nowo-tech/UiKitBundle/releases/tag/v1.5.1

## [1.5.0] - 2026-08-04

### Added
- **REQ-TWIG-004:** require `twig/extra-bundle` + `twig/string-extra`; `make check-twig-extra` in `release-check`; demos register `TwigExtraBundle`.
- **Twig-CS-Fixer:** `vincentlanglet/twig-cs-fixer`, `.twig-cs-fixer.php`, `composer twig:lint` / `twig:fix`.

[1.5.0]: https://github.com/nowo-tech/UiKitBundle/releases/tag/v1.5.0

## [1.4.0] - 2026-08-04

### Added

- **Phase A — feedback:** `_toasts`, `_confirm`, `_page_loader` partials; CSS; TypeScript IIFEs `nowo-ui-toast.js`, `nowo-ui-confirm.js`, `nowo-ui-page-loader.js`.
- **Phase B — layout:** `_card`, `_filters`, `_brand`; nested aside `children` + shell nav-group toggle; card/filters macros.
- **Phase C — host chrome:** `_theme_toggle`, `_locale_switcher`, `_kebab`; `progress` / `progress_bar` / `spinner` macros; `nowo-ui-theme.js`; dark `[data-theme="dark"]` token defaults.
- **Thinking Orbs:** `_thinking_orb.html.twig`, `nowo-ui-orb.js` (local MIT canvas engine from [thinking-orbs](https://orbs.jakubantalik.com)); page loader `visual: orb|spinner` (default `spinner`); [THIRD_PARTY.md](THIRD_PARTY.md).
- **Shell UX:** smoother aside transitions; `_width_toggle.html.twig` (full ↔ content main width) + `nowoUiSetMainWidth` / `nowoUiToggleMainWidth`.
- Badge variants (`success`, `warning`, `danger`, `info`, `neutral`) with BC for `ui.badge('tailwind')`.
- Confirm Twig helpers: `confirm_toggle_attrs`, `confirm_target_attr`, `confirm_dismiss_attrs`.
- Docs: [ADOPTION.md](ADOPTION.md), [STIMULUS.md](STIMULUS.md); kitchen sink covers new surfaces (orbs section).
- i18n keys for toast/loader/filters/theme/locale/layout/orb/cancel/more (`en`, `es`, `it`, `fr`, `pt`, `de`, `nl`).

### Changed

- [ROADMAP.md](ROADMAP.md): phases A–D marked complete on the kit side (consumer migration tracked in ADOPTION).
- Vite/`pnpm run build` emits seven IIFE entrypoints (adds `orb`).
- `_icon.html.twig`: `ux_icon` call deferred to `_icon_ux.html.twig` so hosts without `symfony/ux-icons` can compile templates.

### Fixed

- Demo `config/routes.yaml`: controller path `../src/Controller/` (was `../../…`).
- Demo `web_profiler.yaml`: removed deprecated `framework.profiler.collect_serializer_data` (Symfony 8.1).
- TypeScript coverage gate: Vitest include limited to top-level IIFE sources; `ts-coverage-percent.sh` enforces branches ≥85% (aligned with Vitest / COVERAGE.md).

## [1.3.0] - 2026-08-03

### Added

- **FrankenPHP demos**: `demo/symfony8` (port **8092**, Bootstrap) and `demo/symfony8-tailwind` (port **8093**) with `FRANKENPHP_MODE` (default `worker`), DNS, path repo sync, WebProfiler / Debug / Twig Inspector.
- Root Docker (`Dockerfile`, `docker-compose.yml`) and full Makefile (`ensure-up`, `release-check`, `coverage-check`, `setup-hooks`, `validate-translations`, …).
- Flex recipe `.symfony/recipe/nowo-tech/ui-kit-bundle/1.0/`.
- GitHub automation: `release.yml`, `sync-releases.yml`, Dependabot, PR lint, stale, CodeRabbit, demo-smoke, Scrutinizer, Copilot instructions, CODEOWNERS.
- Spec Kit baseline (`specs/001-baseline/`) + `.specify/` + Cursor rules/skills (REQ-SPECKIT / REQ-IDE).
- Docs: INSTALLATION, CONTRIBUTING, SECURITY, COVERAGE, DEMO-FRANKENPHP, GITHUB_CI, RECIPE, SPEC-KIT, SPEC-DRIVEN-DEVELOPMENT, ENGRAM.
- GIT-001 hooks (`.githooks/commit-msg`) and coverage scripts (PHP ≥99%, TS summary).

### Changed

- README follows canonical section order (REQ-DOCS-019) with FrankenPHP banner.
- CI: PHP × Symfony matrix (7.4 / 8.0 / 8.1), git-hygiene, coverage gate, assets/Vitest coverage job.

## [1.2.1] - 2026-08-03

### Fixed

- CI: `pnpm/action-setup@v4` no longer sets `version: 9` alongside `package.json` `packageManager` (`pnpm@9.15.0`), which caused `ERR_PNPM_BAD_PM_VERSION` / multiple-version install failures on GitHub Actions.

## [1.2.0] - 2026-08-03

### Changed

- Frontend assets: **TypeScript + Vite (pnpm)** — sources under `src/Resources/assets/src/`; built IIFEs in `src/Resources/public/js/` (`nowo-ui-modal.js`, `nowo-ui-shell.js`). Twig `asset(..., 'nowo_ui_kit')` paths unchanged.

### Added

- Vitest coverage for modal/shell helpers; CI job for `pnpm` typecheck / test / build.
- [docs/ROADMAP.md](ROADMAP.md): gap analysis vs Nowo Twig bundles and symfony-beacon admin; phased plan (toasts, confirm, cards, filters, nested nav, theme/locale helpers, consolidation).

## [1.1.0] - 2026-08-03

### Added

- **App chrome**: left aside, burger toggle, avatar, user dropdown (with logout), and footer.
- Partials: `_aside`, `_burger`, `_avatar`, `_user_menu`, `_footer`, composed `_shell`.
- Macros: `shell`, `header`, `aside`, `avatar`, `user_menu`, `burger`, `footer`.
- Asset `js/nowo-ui-shell.js` (desktop collapse + mobile drawer).
- Kitchen sink demo renders inside the shell chrome.

## [1.0.0] - 2026-08-03

### Added

- Initial public release of **UiKit Bundle** (`nowo-tech/ui-kit-bundle`).
- **Twig macros** (`@NowoUiKitBundle/macros/ui.html.twig`): buttons, toolbar, page header, search/input, list, table wrap/table, row actions, badge, muted/empty, flash, modal data attributes, pagination wrap, tabs — multi-framework class helpers (`bootstrap5`, `bootstrap4`, `tabler`, `tailwind`, `foundation`, `custom`, `none`) with optional per-call `framework` override.
- **Partials**: pagination, empty state, flashes, row actions, page header, tabs, modal shell; **icon** component by `icon_set`.
- **Assets** (named package `nowo_ui_kit`): `css/nowo-ui.css` (semantic `nowo-ui-*` + CSS variables) and `js/nowo-ui-modal.js` (custom/none/tailwind stacks).
- **Configuration** (`nowo_ui_kit`): `css_framework`, `icon_set`; Twig globals `nowo_ui_kit_css_framework` / `nowo_ui_kit_icon_set`.
- **i18n** domain `NowoUiKitBundle` with key parity for `en`, `es`, `it`, `fr`, `pt`, `de`, `nl`.
- **Twig namespace** `NowoUiKitBundle` with application override path support (REQ-TWIG-001/002).
- Kitchen sink demo template and minimal Symfony 8 demo under `demo/symfony8`.

[Unreleased]: https://github.com/nowo-tech/UiKitBundle/compare/v2.97.1...HEAD
[1.10.0]: https://github.com/nowo-tech/UiKitBundle/compare/v1.8.4...v1.10.0
[1.8.4]: https://github.com/nowo-tech/UiKitBundle/compare/v1.8.3...v1.8.4
[1.4.0]: https://github.com/nowo-tech/UiKitBundle/compare/v1.3.0...v1.4.0
[1.3.0]: https://github.com/nowo-tech/UiKitBundle/compare/v1.2.1...v1.3.0
[1.2.1]: https://github.com/nowo-tech/UiKitBundle/compare/v1.2.0...v1.2.1
[1.2.0]: https://github.com/nowo-tech/UiKitBundle/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/nowo-tech/UiKitBundle/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/nowo-tech/UiKitBundle/releases/tag/v1.0.0
