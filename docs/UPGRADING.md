# Upgrading

## Table of contents

- [To 2.97.2](#to-2972)
- [To 2.97.1](#to-2971)
- [To 2.97.0](#to-2970)
- [To 2.96.2](#to-2962)
- [To 2.96.1](#to-2961)
- [To 2.96.0](#to-2960)
- [To 2.95.0](#to-2950)
- [To 2.94.0](#to-2940)
- [To 2.93.0](#to-2930)
- [To 2.92.0](#to-2920)
- [To 2.91.0](#to-2910)
- [To 2.90.0](#to-2900)
- [To 2.89.0](#to-2890)
- [To 2.88.0](#to-2880)
- [To 2.87.1](#to-2871)
- [To 2.87.0](#to-2870)
- [To 2.86.1](#to-2861)
- [To 2.86.0](#to-2860)
- [To 2.85.0](#to-2850)
- [To 2.84.1](#to-2841)
- [To 2.84.0](#to-2840)
- [To 2.83.0](#to-2830)
- [To 2.82.0](#to-2820)
- [To 2.81.0](#to-2810)
- [To 2.80.0](#to-2800)
  - [To 2.80.0 (tab overflow buttons, opt-in)](#to-2800-tab-overflow-buttons-opt-in)
- [To 2.79.0](#to-2790)
- [To 2.78.0](#to-2780)
- [To 2.77.0](#to-2770)
- [To 2.76.0](#to-2760)
- [To 2.75.0](#to-2750)
- [To 2.74.1](#to-2741)
- [To 2.74.0](#to-2740)
- [To 2.73.0](#to-2730)
- [To 2.72.0](#to-2720)
- [To 2.71.0](#to-2710)
- [To 2.70.0](#to-2700)
  - [Shared confirm outside the table (`table_confirm: shared`)](#shared-confirm-outside-the-table-table_confirm-shared)
  - [Stimulus runtime](#stimulus-runtime)
- [To 2.69.0](#to-2690)
- [To 2.68.0](#to-2680)
- [To 2.67.0](#to-2670)
- [To 2.66.1](#to-2661)
- [To 2.66.0](#to-2660)
- [To 2.65.0](#to-2650)
- [To 2.64.0](#to-2640)
- [To 2.63.2](#to-2632)
- [To 2.63.1](#to-2631)
- [To 2.63.0](#to-2630)
- [To 2.62.0](#to-2620)
- [To 2.61.0](#to-2610)
- [To 2.60.0](#to-2600)
- [To 2.59.0](#to-2590)
- [To 2.58.1](#to-2581)
- [To 2.58.0](#to-2580)
- [To 2.57.0](#to-2570)
- [To 2.56.0](#to-2560)
- [To 2.55.1](#to-2551)
- [To 2.55.0](#to-2550)
- [To 2.54.0](#to-2540)
- [To 2.53.0](#to-2530)
- [To 2.52.2](#to-2522)
- [To 2.52.1](#to-2521)
- [To 2.52.0](#to-2520)
  - [Adopting the inset sidebar style](#adopting-the-inset-sidebar-style)
- [To 2.51.0](#to-2510)
  - [UiKit's default theme is available, and off (`base_stylesheet`)](#uikits-default-theme-is-available-and-off-base_stylesheet)
  - [`.nowo-ui-header` navigation](#nowo-ui-header-navigation)
- [To 2.50.0](#to-2500)
- [To 2.49.1](#to-2491)
  - [To 2.49.1](#to-2491-1)
- [To 2.49.0](#to-2490)
- [To 2.48.1](#to-2481)
- [To 2.48.0](#to-2480)
- [To 2.47.0](#to-2470)
- [To 2.46.0](#to-2460)
- [To 2.45.0](#to-2450)
- [To 2.44.0](#to-2440)
  - [To 2.44.0 (auth panel brand)](#to-2440-auth-panel-brand)
- [To 2.43.1](#to-2431)
- [To 2.43.0](#to-2430)
- [To 2.42.1](#to-2421)
- [To 2.42.0](#to-2420)
- [To 2.41.1](#to-2411)
- [To 2.41.0](#to-2410)
- [To 2.40.0](#to-2400)
  - [To 2.40.0 (brand contract, logos)](#to-2400-brand-contract-logos)
- [To 2.39.0](#to-2390)
- [To 2.38.0](#to-2380)
- [To 2.37.0](#to-2370)
- [To 2.36.1](#to-2361)
- [To 2.36.0](#to-2360)
- [To 2.35.0](#to-2350)
- [To 2.34.0](#to-2340)
  - [Template contract](#template-contract)
  - [Output that changes, for unsafe values only](#output-that-changes-for-unsafe-values-only)
- [To 2.33.1](#to-2331)
- [To 2.33.0](#to-2330)
- [To 2.32.0](#to-2320)
- [To 2.31.0](#to-2310)
- [To 2.30.0](#to-2300)
- [To 2.29.1](#to-2291)
- [To 2.29.0](#to-2290)
- [To 2.28.0](#to-2280)
- [To 2.27.2](#to-2272)
- [To 2.27.1](#to-2271)
- [To 2.27.0](#to-2270)
- [To 2.26.0](#to-2260)
- [To 2.25.0](#to-2250)
- [To 2.24.0](#to-2240)
- [To 2.23.1](#to-2231)
- [To 2.23.0](#to-2230)
- [To 2.22.0](#to-2220)
- [To 2.21.0](#to-2210)
- [To 2.20.0](#to-2200)
- [To 2.19.0](#to-2190)
- [To 2.18.0](#to-2180)
- [To 2.17.5](#to-2175)
- [To 2.17.4](#to-2174)
- [To 2.17.3](#to-2173)
- [To 2.17.2](#to-2172)
- [To 2.17.1](#to-2171)
- [To 2.17.0](#to-2170)
- [To 2.16.1](#to-2161)
- [To 2.16.0](#to-2160)
- [To 2.15.4](#to-2154)
- [To 2.15.3](#to-2153)
- [To 2.15.2](#to-2152)
- [To 2.15.1](#to-2151)
- [To 2.15.0](#to-2150)
- [To 2.14.0](#to-2140)
- [To 2.13.2](#to-2132)
- [To 2.13.1](#to-2131)
- [To 2.13.0](#to-2130)
- [To 2.12.1](#to-2121)
- [To 2.12.0](#to-2120)
- [To 2.11.0](#to-2110)
- [To 2.10.1](#to-2101)
- [To 2.10.0](#to-2100)
- [To 2.9.0](#to-290)
- [To 2.8.0](#to-280)
- [To 2.7.0](#to-270)
- [To 2.6.1](#to-261)
- [To 2.6.0](#to-260)
  - [Error pages](#error-pages)
  - [Confirm dialog](#confirm-dialog)
  - [App shell](#app-shell)
  - [Pagination](#pagination)
  - [Responsive table](#responsive-table)
- [To 2.5.3](#to-253)
- [To 2.5.2](#to-252)
- [To 2.5.1](#to-251)
- [To 2.5.0](#to-250)
- [To 2.4.0](#to-240)
- [To 2.3.1](#to-231)
- [To 2.3.0](#to-230)
  - [Template contract (2.3)](#template-contract-23)
- [To 2.2.0](#to-220)
  - [Template contract (2.2)](#template-contract-22)
- [To 2.1.0](#to-210)
- [To 2.0.1](#to-201)
- [To 2.0.0](#to-200)
  - [Template contract](#template-contract-1)
- [To 1.17.5](#to-1175)
- [To 1.17.4](#to-1174)
- [To 1.17.3](#to-1173)
- [To 1.17.2](#to-1172)
- [To 1.17.1](#to-1171)
- [To 1.17.0](#to-1170)
- [To 1.16.0](#to-1160)
- [To 1.15.0](#to-1150)
- [To 1.14.0](#to-1140)
- [To 1.13.2](#to-1132)
- [To 1.13.1](#to-1131)
- [To 1.13.0](#to-1130)
- [To 1.12.0](#to-1120)
- [To 1.11.0](#to-1110)
- [To 1.10.1](#to-1101)
- [To 1.10.0](#to-1100)
- [To 1.9.2](#to-192)
- [To 1.9.1](#to-191)
- [To 1.9.0](#to-190)
- [To 1.8.5](#to-185)
- [From 1.8.3 to 1.8.4](#from-183-to-184)
- [From 1.8.2 to 1.8.3](#from-182-to-183)
- [To 1.8.2](#to-182)
- [To 1.8.1](#to-181)
- [To 1.8.0](#to-180)
  - [New optional scripts](#new-optional-scripts)
  - [Stimulus peers (optional)](#stimulus-peers-optional)
  - [Beacon hosts](#beacon-hosts)
- [To 1.6.0](#to-160)
  - [Row actions display (REQ-UI-001)](#row-actions-display-req-ui-001)
  - [Default `ui.action` variants](#default-uiaction-variants)
- [To 1.5.1](#to-151)
- [To 1.5.0](#to-150)
  - [Twig Extra Bundle (REQ-TWIG-004)](#twig-extra-bundle-req-twig-004)
  - [Twig-CS-Fixer (maintainers)](#twig-cs-fixer-maintainers)
- [From 1.3.x to 1.4.0](#from-13x-to-140)
- [From 1.2.x to 1.3.0](#from-12x-to-130)
- [From 1.2.0 to 1.2.1](#from-120-to-121)
- [From 1.1.x to 1.2.0](#from-11x-to-120)
- [From 1.0.x to 1.1.0](#from-10x-to-110)
- [From nothing to 1.0.0](#from-nothing-to-100)
  - [Install](#install)

## To 2.97.2

From **2.97.1**. Patch, no breaking change and no default change. Run `assets:install` (or your deploy's equivalent):
the stylesheet changed. The `_corner_tab` partial gains the option `shape`.

- **Nothing to do** if you keep the kit's corner tab: with no token set it renders as in 2.97.0.
- **You restyled `.nowo-ui-corner-tab` with your own CSS** (colours, radius, shadow, offset): set the
  `--nowo-ui-corner-tab-*` tokens instead ([THEMING](THEMING.md#corner-tabs-edge-tabs-scrollbars-117)) and delete the
  rules. Rules you keep still win: the kit's rules stay in the `nowo-ui` layer and weigh as one class.
- **You drew a round button on the card's edge with your own CSS** (a `border-radius: 999px` tab moved with
  `transform: translateX(50%)`): put `data-nowo-ui-corner-tabs="round"` on the `<html>` (or on the page or card
  wrapper), or pass `shape: 'round'` to `_corner_tab`, then delete your `.nowo-ui-corner-tab` and
  `.nowo-ui-corner-tab--under` rules and your `overflow: visible` on cards that hold it. Set the size and offset with
  `--nowo-ui-corner-tab-round-size` (1.75rem), `-round-size-touch` (2rem), `-round-offset` (0.75rem) and
  `-round-outset` (half the size; 0.75rem on touch screens). The kit's version is logical: right to left it sits on the
  left edge (a `translateX(50%)` one did not flip). Keep a page gutter at least as wide as the outset beside the card,
  and no `overflow: hidden` on a container between the card and the page.
- **Kit cards that hold a round button** no longer clip their content (`overflow: visible`); a card whose header or
  footer has its own background shows its square corners there. Give those a radius, or keep the square tab.

## To 2.97.1

From **2.97.0**. Patch, no change in the public PHP or Twig API. Update the package, then run `assets:install` (or
your deploy's equivalent): `js/nowo-ui-toast.js` changed. If you re-export the peer `toast_stack_controller.ts` in your
own build (AssetMapper importmap, Vite, Webpack Encore), rebuild your JavaScript too; if you copied it, take the new
version.

- **You load the peer and `js/nowo-ui-toast.js` together** (needed for `theme.toasts.in_dialogs`): keep both. The script
  now owns the timers of its toasts and the peer keeps none, so a toast leaves once, and never while the focus is
  inside it.
- **Turbo hosts**: a toast restored from the snapshot cache is timed again on `turbo:render`; nothing to do.

## To 2.97.0

From **2.96.x**. Minor, no breaking change. Run `assets:install` (or your deploy's equivalent): the stylesheet and
`js/nowo-ui-toast.js` changed; load both from the same version. No default changes.

- **You moved the toast stack with your own CSS**: use `theme.toasts.placement` and the `--nowo-ui-toast-*` tokens, then
  delete your rules for `.nowo-ui-toast-stack` (`position`, `right`, `bottom`, `left`, `width`, `transform`). Rules you
  keep still win over the default place; with a `placement` or in a dialog the kit's selectors have one attribute more.
- **You moved it into dialogs with your own script**: set `theme.toasts.in_dialogs: true` and delete the script. Never
  run both: each would move the stack. Notices of your own markup that waited for the dialog can use
  `window.nowoUiAfterModals(callback)`.
- **An override of the `toasts` partial** that extends the kit's gets both options. A copied one has to print
  `data-nowo-ui-toast-placement` and `data-nowo-ui-toast-in-dialogs` itself.
- **You copied the peer `filters_collapse_controller.ts`**: take the new version before you use
  `data-nowo-ui-filter-uncounted`, or the server and the browser count differently.
- **You copied the peer `toast_stack_controller.ts`**: take the new version before you turn `in_dialogs` on, or each toast
  starts its time again when the stack moves.
- **Kits with their own form fragment** may use `@NowoUiKit/layout/form_fragment.html.twig`
  ([USAGE](USAGE.md#a-small-form-in-the-dialog-297)) and require `"nowo-tech/ui-kit-bundle": "^2.97"`. Its Cancel comes
  first, the rule of every dialog; if yours followed `theme.form_actions_order`, pass
  `actions_order: nowo_ui_theme.formActionsOrder()`. Fragments that extend `layout/fragment.html.twig` need no change.
- **Filters that only sort or show** may leave the number of active filters: add
  `'attr' => ['data-nowo-ui-filter-uncounted' => true]` to the field in the form type.
- **A fixed stack now has `margin-block: 0`** (weight of two classes); move it with the `--nowo-ui-toast-*` tokens, not
  with margins.

## To 2.96.2

From **2.96.1**. Patch, no change in the public PHP or Twig API. Run `assets:install` (or your deploy's equivalent): the
stylesheet changed.

- **Filter fields with the names inside and `attr_translation_parameters`** render now instead of failing. Their
  placeholder and title are translated once by the kit; if your own partial renders such a field through
  `nowo_ui_filter_field()`, pass `attr_translation_parameters: []` to its `form_widget` as the kit's partials do.
- **Fold tab of a filter card**: it keeps the corner-tab size with an icon, and grows with a text label up to the width
  of the card, with a row as tall as the tab above the fields. If your CSS widened `.nowo-ui-filters-collapse__toggle`
  to fit a text label, or pushed the fields down to clear it, you can remove that. With an icon tab the
  "N active filters" line has a padding at its end as wide as the tab; with a text label it sits under the tab instead.
  Right to left, the tab moves to the top-left corner. The new fold-tab rule weighs as `.nowo-ui-corner-tab` alone, so
  a host rule on `.nowo-ui-corner-tab` loaded after the kit (position, size, shape) still applies to the fold tab, in
  both directions.
- **Image input**: the rule that hides the native input once enhanced also matches `[data-nowo-ui-image-input-file]`
  and a root with `[data-nowo-ui-image-input]`; its weight (three classes) and its declarations are unchanged.

## To 2.96.1

From **2.96.0**. Patch, no change in PHP. Run `assets:install` (or your deploy's equivalent): the stylesheet changed.

- **List filters with labels above and a `pager` field**: the pager, Filter and Clear, with text or icon buttons, take
  two columns of the grid from 48rem and wrap when they do not fit. If you gave the pager field the row class
  `nowo-ui-filters__header-actions` to get those two columns, you can remove it; keeping it does no harm.
- The group can move to a new row where one column was enough before, mostly with icon buttons and a narrow pager. To
  keep one column, set `--nowo-ui-filters-actions-span: 1` on the form or `:root`; the group then takes two lines where
  the column is too narrow. Icon buttons without a pager keep one column. The same value undoes two more effects of the
  second column: where everything fits on one row the fields are narrower (4 filters in 1280 px: about 200 px each
  instead of 243 px), and in a track list of your own such as `2fr 1fr 1fr auto` the group moves to a new row.
- That token now also wins with header actions in the filter row, where the kit used to force 2. The two columns follow
  the width of the window, not of the form: a form in a narrow container or with a one-column `grid` sets the token to
  `1` ([USAGE](USAGE.md#list-filters-standard-272)).
- If your own CSS set `flex-wrap` on `.nowo-ui-filter-bar__actions--pager` or on its buttons to work around the cut
  texts, remove it.

## To 2.96.0

From **2.95.x**. Minor, no breaking change in PHP or Twig. Run `assets:install` (or your deploy's equivalent): the
stylesheet changed and there is a new script, `js/nowo-ui-filter-choices.js`.

- **Nothing changes on screen until you opt in.** `theme.pages.list.filters.names` is `above` by default: list filters
  and `filter_bar` print the same HTML as in 2.95. Bars a host or a kit draws by itself do not change either: every new
  CSS rule needs the class `nowo-ui-filter-fields` or `nowo-ui-filter-field…`.
- **What changes on screen with `names: inside`**, for every list scaffold and `filter_bar` of the host (a page keeps
  its own choice with `filtersNames` / `filter_names`):
  - labels above the fields disappear; dates and selects that always have a value show the name inside the border;
  - an optional select whose empty option is only "Any" shows its name before it. Give it "Any status" (its
    `placeholder`, or the `FilterField` placeholder) to show only that;
  - the grid (`grid`, `filtersGrid`) is not used: fields have a base width and grow until the row is full.
    `FilterField::width` sets that base width, and `full` a whole line;
  - an `expanded` choice becomes a one-line field that opens a list;
  - Filter, Clear and the pager move from the end of the form to the line of the last field. They are wrapped with it in
    `.nowo-ui-filter-last`, so host CSS that selects `form > .nowo-ui-filters__actions` needs the descendant form. When
    the bar ends with a period, the last single field is drawn after it, next to the actions;
  - "More filters" takes its own line below them; the help of a field is read by assistive technology only;
  - the error of a field prints under it in `.nowo-ui-filter-field__errors`, whatever the order your form theme uses, and
    the `<details>` of a one-line field gets `.nowo-ui-filter-choices--invalid`. A check box keeps the row of your form
    theme, with its error where that row prints it;
  - the row blocks of your form theme (`form_row`, `<type>_row`, `_<field>_row`) are used for check boxes only. The label,
    widget, errors and help blocks still apply to every field.
- **Kits: leave `filtersNames` (and `filter_names`) unset**, so your lists follow the host: a host that does not opt in
  sees no change, and one that does gets them all in one look. Require `"nowo-tech/ui-kit-bundle": "^2.96"` and write the
  fields once for both modes: a real label in the form type, a placeholder that says what the field filters ("Any
  status", never "Any" or "All"), `several` for an `expanded` choice and pager options that read "25 per page".
  `FilterField::several` and `label` do nothing with labels above. Then return true from `filterNamesChecked()` in your
  `PageContractTestCase`: it renders your pages as such a host would. Pass `'inside'` or `'above'` only on a page that
  needs one look whatever the host says.
- **Hosts with their own label inside a field**: `new FilterBarNames(insideClasses: ['your-class'])` tells the test
  helper about it.

## To 2.95.0

From **2.94.x**. Minor, no breaking change in PHP or Twig; rebuild nothing on the host side (the kit's own assets changed).

- **Current-tab mark (opt-in).** Nothing changes until you opt in: `theme.tabs.current_mark` is unset by default, the
  kit layouts then print no `data-nowo-ui-tab-mark` and every page renders as in 2.94, byte for byte. Set
  `nowo_ui_kit.theme.tabs.current_mark: button` (filled and bordered) or `underline` to have the kit layouts print
  `<html data-nowo-ui-tab-mark="…">`; a host layout with its own `<html>` prints `{{ nowo_ui_theme.tabMarkAttribute()|raw }}`
  or its own value (e.g. a per-person preference), on `<html>` or any ancestor. Inside a mark every tab row marks its
  current tab the same way: host CSS that drew its own current-tab mark per level can go (the secondary level differs
  only by size, `--nowo-ui-tabs-secondary-scale`, `0.875`); tab padding comes from `--nowo-ui-tab-py` /
  `--nowo-ui-tab-px` on every level (scaled on the secondary level and in `tab_panels` strips), the button radius from
  `--nowo-ui-tab-pill-radius` (else `--nowo-ui-tab-radius`, else the kit radius) and the button border falls back to
  `--nowo-ui-tab-active-border`, then the primary colour; in button mode the row has no hairline (in forced colours the
  overflow / More rows keep their `CanvasText` hairline).
- **Tailwind and Bootstrap hosts with a mark.** Inside a mark the tab's padding, border, radius and secondary font
  size and the current tab's colours are `!important`, so framework utilities (`px-3 py-2 text-sm`, `border-b-2`) and
  Bootstrap's `.nav-tabs .nav-link.active` no longer change them; restyle the mark through the `--nowo-ui-tab-*`
  tokens, not with utilities in the `tab` / `tab_active` slots. With `theme.tabs.current_mark` set, the Tailwind
  current tab no longer prints `border-b-2`. A host that prints `data-nowo-ui-tab-mark` itself should also set
  `theme.tabs.current_mark` (any value; its own attribute still wins on `<html>` or a nearer ancestor) to drop that
  utility; without it the `!important` box already neutralises it.
- **Popover menus re-place themselves when they grow.** Nothing to change. A host script that re-positioned an open
  `popover: true` menu after a submenu unfolded can drop that code. Open popover menus now close on
  `turbo:before-cache` (a restored snapshot never shows a stale open menu).

## To 2.94.0

From **2.93.x**. Minor, no breaking change; rebuild nothing on the host side (the kit's own assets changed).

- **`<details>` menus open in the top layer.** The panel of an open `menu` (without `popover`) or `<details>` `kebab`
  becomes a `popover="auto"` while open, anchored to its toggle and flipped when there is no room. Nothing to change in
  markup. A host stylesheet that positioned that panel itself (`top`, `inset-inline-end`, `z-index` on
  `.nowo-ui-popover` / `.nowo-ui-menu__panel` inside the menu) no longer applies while it is open; `min-width`,
  `max-height`, padding and colours still do. A host that relied on the panel being clipped by its card has nothing to
  do either. Tests that measured the panel's position relative to the `<details>` must measure it against the toggle.
  While open the promoted panel's rules are not `:where()` and set `margin-block` with `!important`, so a host
  override of its `max-height` or margin does not apply then; RTL kebabs and host `<details>` menus without a
  `nowo-ui-menu--start` / `--end` modifier are now aligned to the toggle's inline end.
- **Remote form openers with `data-nowo-ui-dialog-replace`** inside an open dialog now close that dialog once the new
  one has loaded (no stacking; a failed load or a submit in flight keeps it). Drop the attribute where stacking was
  wanted.
- **Empty-state media names** are `empty_media_template` / `empty_media_vars` / `empty_media_html`. Include the
  `empty` partial with `with_context = false` (`include(nowo_ui_partial('empty'), {...}, false)`), so variables of
  the calling template (a `media` of the page, for instance) never reach it.
- **Empty-state media** (`empty_media_template` / `empty_media_vars` / `empty_media_html`) and the **copied state** of copy buttons
  (`data-copied`, `data-copy-failed`, `data-copied-label`, `.nowo-ui-copy__icon--done`) are opt-in: without them the
  markup is unchanged. A failed copy now says "Could not copy" (translation `clipboard.copy_failed`; override
  per button with `data-nowo-ui-clipboard-failed-label`) on the button for the flash time; a host that prints the
  `clipboard` <script> itself, not through the `scripts` partial, adds that attribute with the translated text to the
  <script> tag. The `clipboard` <script> printed by the `scripts` partial gains that attribute. `empty_media_html` is printed raw: pass only markup you built, never user input. Icon-only copy buttons opt
  in to the done icon and the tooltip by wrapping their icon in `<span class="nowo-ui-copy__icon">`.

## To 2.93.0

From **2.92.0**. Minor, no breaking change.

- **Card primary action switch.** `nowo_ui_kit.theme.pages.list.card_primary_action` is now `off` (default) | `on` |
  `never`. `true` / `false` keep working as `on` / `off` (no deprecation), so existing YAML needs no change. The
  processed config holds the string: code reading `%nowo_ui_kit.theme%` directly gets `'on'` / `'off'` instead of
  `true` / `false`. `Theme::listCardPrimaryAction()` keeps its signature and is true for `on` only.
- **`never`** turns every card copy off, whatever `ListPage` / `DashboardPage::$cardPrimaryAction` or a kit sets: no
  `<testid>-card` anywhere. The page-header action and empty-state buttons stay. Tests that expect `*-card` test ids
  under `never` must expect none. New: `Theme::CARD_PRIMARY_ACTION_MODES`, `Theme::listCardPrimaryActionMode()`,
  `Theme::listCardPrimaryActionNever()`.

```yaml
nowo_ui_kit:
    theme:
        pages:
            list:
                card_primary_action: never
```

## To 2.92.0

From **2.91.0**. Minor, no breaking change.

- **Lazy tree attributes.** `link_attr` of lazy nodes (`children_url` JSON) now also takes `aria-*` (not the ones the
  tree owns, not `aria-hidden`, `aria-live`, `aria-activedescendant`, `aria-modal`), and `item_attr` / `link_attr` take
  URL-like `data-*` (`data-task-url`…) when the value is same-origin, with the value as sent. Before, both were
  dropped. `data-nowo-*` names other than `data-nowo-ui-*` (e.g. `data-nowo-modal-open`) are now refused on lazy
  nodes: render such hooks server-side. Check that your JSON sends no such
  attribute you did not mean to print. Names that are not valid attribute names are refused before anything else.
- **Tree context menu.** Shift+F10, the ContextMenu key and a right-click on a node row emit the cancelable
  `nowo-ui:tree:menu` (`{id, nodeId, element, via, clientX, clientY}`). Nothing changes unless a listener cancels it
  (docs/USAGE.md "Node context menu (2.92)"). A host that handled `contextmenu` on tree rows itself can listen to this
  event instead. If the kit `context-menu` runtime also covers the same rows, the first handler that cancels wins.
- Rebuilding is not needed: `js/nowo-ui-tree.js` ships the changes.

## To 2.91.0

From **2.90.0**. Minor, no breaking change.

- **Tree hooks.** Tree labels and badges carry `data-nowo-ui-tree-label` / `data-nowo-ui-tree-badge`. Update strict
  HTML snapshots of the `tree` partial. Replace host rules on `.nowo-ui-tree__label` / `.nowo-ui-tree__badge` with
  the tokens (`--nowo-ui-tree-gap`, `--nowo-ui-tree-label-text`, `--nowo-ui-tree-label-size`,
  `--nowo-ui-tree-badge-text`, `--nowo-ui-tree-badge-bg`, `--nowo-ui-tree-badge-size`, `--nowo-ui-tree-badge-padding`,
  `--nowo-ui-tree-badge-radius`) or the hooks (docs/THEMING.md "Public styling hooks").
- **App header anchor.** A host header marks itself with `data-nowo-ui-header-anchor` (2.90). Instead of overriding
  `--nowo-ui-edge-tab-top` on `.nowo-ui-edge-tab__link` / `.nowo-ui-edge-tabs-launcher`, set it on `:root` (it is
  inherited), and position host elements under the header with the new read-only token `--nowo-ui-app-header-bottom`
  (inset properties only).
- **Tree debug markers.** `data-nowo-ui-tree-debug` / `data-nowo-ui-tree-current-ignored` follow `kernel.debug`
  (Twig function `nowo_ui_debug()`), no longer `app.debug`; in a Symfony app both are the same. Tests that build
  `ThemeExtension` themselves and expected the markers pass `debug: true` (named argument) instead of an `app` global.
  Rendering the tree with an `AppVariable` without `setDebug()` no longer throws.
- Rebuilding is not needed: `js/nowo-ui-tree.js` and the stylesheets ship the changes.

## To 2.90.0

From **2.89.0**. Minor, no breaking change; pages that use none of the new options render as before, except popover
menus with free `content` (below).

- **Popover menus with free `content`.** The toggle no longer has `aria-haspopup="menu"`; it gets
  `aria-controls="<panel id>"` and the root `data-nowo-ui-menu-semantics="disclosure"` (an accessibility fix, Q-UH-6).
  Update HTML snapshots or selectors that expected `aria-haspopup` on such toggles. Menus with `items` are unchanged.
- **Crowded headers.** Move the header controls from `header_end` to `header_end_items` and flag the secondary ones
  `overflow: true` (with a `label` for icon-only controls) — see docs/USAGE.md "Header priority «more» menu". Each
  control is rendered once: drop any duplicate mobile copies you kept. Give icon-only controls an accessible name that
  contains the label (the label is `aria-hidden`). The toggle needs the `popover` runtime (loaded by default).
- **Dynamic items.** For state-dependent controls (a running timer), use `overflow: 'dynamic'` and flip
  `data-nowo-ui-overflow` on the item (`[data-nowo-ui-header-item="<key>"]`). Without `moveBefore()` (Safari) a move
  disconnects and reconnects the Stimulus controllers inside: keep timer state in data attributes or a store, not in
  the controller instance.
- **Edge tabs.** They follow the header's real bottom edge. A host `--nowo-ui-edge-tab-top` still wins; remove it if you
  only set it to clear a taller header. A host header outside the kit shell, or the kit shell with
  `shell.kit_styles: false`, needs `data-nowo-ui-header-anchor` (else the 2.89 `--nowo-ui-header-height` formula applies).
- **Badges on menu toggles.** `toggle_badge` / `toggle_badge_label` on the `menu` partial; mark live counts inside a
  menu with `data-nowo-ui-badge="<n>"` and use `toggle_badge: 'auto'` (attribute changes and Turbo Stream replacements
  are both followed). An icon-only toggle with a badge has no `aria-label` and no `title`: its name is its visually
  hidden label plus the badge label. `panel_attr` cannot override the kit's own panel attributes (`id`, `popover`,
  `role`, `aria-labelledby`, `aria-controls`, `data-nowo-ui-popover-panel` are dropped).
- New translation key `menu.has_updates` (7 locales): override it in your own catalogue if needed.
- Rebuilding is not needed: `js/nowo-ui-popover.js`, `js/nowo-ui-edge-tabs.js` and the stylesheets ship the changes.

## To 2.89.0

From **2.88.1**. Minor; trees without lazy nodes and without the new keys render as before (a `movable` tree included).

- **Lazy children.** Check what your `children_url` endpoints return: a body that is not a JSON array is now a load
  error (it was an empty list), and a failed load shows a "Couldn't load · Retry" row (cancel
  `nowo-ui:tree:load-error` to draw your own). Lazy `href` and `children_url` values must be same-origin or relative;
  others become `#` or are not requested. Rows can now carry the server keys (`icon`, `current`, `badge_label`,
  `item_attr`, `link_attr`, `actions`, `draggable`, `drop`, `drag_kind`), in snake_case or camelCase. Authorise every
  `children_url` on the server like the page itself.
- **Markup of lazy trees.** The tree root gains four `data-nowo-ui-tree-label-*` attributes (the script's translated
  texts) when the tree has lazy nodes or uses the new drag keys; refresh HTML snapshots of such trees once.
- **Group ids.** Group ids encode the node id injectively: ids made of letters, digits and `-` keep their ids; ids with
  any other character (`_`, `:`, `/`, spaces…) get new ones (`a_b` → `a_5Fb`). Update CSS, tests or scripts that
  hard-code such ids (prefer `aria-owns` of the treeitem). Lazy group ids now start with the tree id.
- **Drag and drop.** `movable` keeps working. To restrict moves, give nodes `draggable`, `drag_kind` and `drop` (see
  docs/USAGE.md); the move and drop events carry `targetId`, `position`, `parentId`, `index`, `kind` and `via` in
  addition to the old keys. Keep moving nodes on the server and re-rendering: the kit never moves the DOM. Use
  `focusTreeNode()` to put focus back on the moved node and `reloadTreeChildren()` to refresh a lazy group.
- **Lazy actions.** Pass `lazy_actions` (a template, or a map key => template) to give lazy nodes actions; the template
  sees only `node.id`, `node.href`, `node.label` and `node.lazy`. Give action controls `tabindex="-1"`.
- **Current node.** Send `current` on one node; when several carry it, only the first is marked.
- Rebuilding is not needed: `js/nowo-ui-tree.js` ships the changes. Load the `tree` runtime as before.

## To 2.88.0

From **2.87.1**. Additive minor: nothing changes until you opt in.

- **Tab-by-tab chevrons.** `theme.tabs_overflow_step: tab` (or `overflow_step: 'tab'` on one `tabs` include) makes the
  chevrons of a `scroll_buttons` row reveal one tab per click, with press-and-hold to keep stepping. Default `page`
  keeps the 2.83 paging. `tab` rows no longer scroll on hover. Rebuilding is not needed: the `tabs-overflow` runtime
  ships the new mode.
- **Per-request overflow mode.** To let each person choose between the chevrons and the More menu, implement
  `Nowo\UiKitBundle\Theme\TabsOverflowResolverInterface` (return `scroll_buttons`, `more`, `none`, or null for the
  theme default) and alias the interface to your service (autowiring does it when you have a single implementation).
  Read the answer per call, never from a property: the resolver runs in FrankenPHP worker mode. With a resolver the
  `scripts` partial loads the `tabs-overflow` runtime on every page; a host layout with its own script list must load
  it too (`script_names: nowo_ui_script_names()|merge(['tabs-overflow'])`). An explicit `overflow` on an include still
  wins over the resolver.
- **Markup.** `scroll_buttons` rows now print an `id` on the `<nav>` and `aria-controls` on both chevrons. The id is
  `attr.id` (or an id set on the `tabs` / `tabs_secondary` slot), else `nowo-ui-tabs-1`, `-2`… numbered in render order
  for each request, so the same page always renders the same ids. Refresh HTML snapshots of these rows once; they stay
  stable afterwards. Pass `attr.id` when a row needs an id that does not depend on the rows rendered before it. Rows
  without overflow are unchanged.
- **More menu.** Tab / Shift+Tab in an open More menu (`overflow: 'more'`) now close it at once and move on from its
  button, as the WAI menu button pattern expects (before, it closed only once the focus landed elsewhere).

## To 2.87.1

From **2.87.0**. A patch release for WCAG 2.2 SC 2.5.8 (target size): no markup, config or PHP API changes. Kit
buttons (icon-only row actions included), the corner tab and the toast dismiss button are now at least 24×24 CSS px;
icon-only row actions grow from about 21px to 24px tall and the corner tab from 22px to 24px, around the same glyph.
`--nowo-ui-corner-tab-height` defaults to `1.5rem` (was `1.375rem`). A host that set `--nowo-ui-control-height`,
`--nowo-ui-btn-sm-size`, `--nowo-ui-row-action-size` or `--nowo-ui-corner-tab-*` below 24px gets 24px instead. Hosts
with pixel snapshots of tables with row actions must refresh them.

## To 2.87.0

From **2.86.1**. Visual change: the KPI row (`.nowo-ui-kpis`) now uses `auto-fit` instead of `auto-fill`, so with few
tiles the row fills the full width instead of leaving empty tracks. The minimum tile width (`12rem`) is unchanged. To
keep the previous layout on a given row, add the `nowo-ui-kpis--fill` class (for example through the `kpis` slot
classes). No markup, config or PHP API changes. Hosts with pixel snapshots of dashboards with few KPI tiles must
refresh them.

## To 2.86.1

From **2.86.0**. A patch release: no action is needed. The default empty-list markup is byte-identical to 2.85 again
(whitespace only); nothing else changes.

## To 2.86.0

`composer update nowo-tech/ui-kit-bundle`. No breaking change: every new behaviour is off by default and the default
markup is byte-identical.

**Card primary action (CARD-PRIMARY).** A kit marks its list's create / add action once, in the page header:

```php
$create = new Action('create', 'New workspace', $this->generateUrl('workspace_new'),
    dialogId: 'workspace-new-dialog',            // optional: the dialog both copies open
    visible: $this->isGranted('WORKSPACE_CREATE'), // asked once: both copies read it
    attributes: ['data-testid' => 'workspace-new'],
    cardPrimary: true,                            // or ->withCardPrimary()
);
$page = new ListPage(new PageHeader('Workspaces', actions: [$create]), $columns, $rows);           // list card
$page = new DashboardPage(new PageHeader('API Studio', actions: [$create]), primaryCard: 'workspaces'); // dashboard
```

The list scaffold draws the copy itself. A dashboard (or any page drawing its own cards) passes it to the `card` partial:

```twig
{{ include(nowo_ui_partial('card', page.bundle), {
    title: 'Workspaces',
    body: _body,
    primary_actions: nowo_ui_card_primary_actions(page, 'workspaces'),
}, false) }}
```

The host turns the copies on for every kit list (`ListPage` / `DashboardPage::$cardPrimaryAction` wins per page):

```yaml
nowo_ui_kit:
  theme:
    pages:
      list:
        card_primary_action: true
        empty_embedded: true   # the list empty state is flat inside the list card
```

The copy carries `data-testid="<testid>-card"` (and `id="<id>-card"`), `data-nowo-ui-card-primary`, the same label,
icon, `aria-controls` and `href`. Without `cardPrimary` on any action (or with the option off) nothing changes.
Host overrides of the `card` / `empty` / `action` partials keep working; to support the new options they read
`primary_actions` (`card`), `embedded` (`empty`) and `card_copy` (`action`, attributes from `action.cardCopyAttributes()`).

**Empty state inside a card.** Pass `embedded: true` to the `empty` partial when it sits in a card or panel: its root
takes the slot `empty_embedded` (not `empty`), so host classes that make the standalone empty state a panel are not
applied. A host can style the flat one through `theme.classes.empty_embedded`.

**Where the copy sits.** On a `ListPage` the copy is the first child of the table card (`table_wrap`, so a host that
paints that slot as a panel gets the button inside it); an empty list is wrapped in the same slot (`data-nowo-ui-list-card`)
when the copy or `empty_embedded` is on. A host that overrides the `table` partial and wants the row prints
`card_header_html` as the first child of its wrap. A header override that skips `page.header.actions` no longer leaves a
card copy with a missing Confirm dialog: the copy renders it. `card` takes `actions_header: true` for a titleless header.

## To 2.85.0

From **2.84.1**: `composer update nowo-tech/ui-kit-bundle`, then re-run `assets:install` so `nowo-ui.css` and
`nowo-ui-tabs-overflow.js` are current. No breaking change: the default `tabs_overflow` stays `none`.

- New `overflow: 'more'` (and `theme.tabs_overflow: more`) for the `tabs` partial: priority+ rows with a More menu. See
  [USAGE](USAGE.md#tab-overflow-buttons-280). Opt-in; nothing changes without it.
- Tab hover (underline and pill rows) now applies under `(hover: hover)` only: touch screens no longer keep a hovered tab
  after a tap. New tokens `--nowo-ui-tab-pointer-hover-text` / `-bg` (`transparent` = text-only hover on every level).
  A host that styled hover for touch screens sets its own `:hover` rule.
- **Beacon**: once on 2.85, drop `assets/lib/tab_more.ts`, the `.beacon-tabs--more` block and the `more` branch of
  `shared/_tabs.html.twig` in favour of `overflow: 'more'`.

## To 2.84.1

From **2.84.0**: `composer update nowo-tech/ui-kit-bundle`, then re-run `assets:install` (or your deploy step) so
`nowo-ui.css` and `nowo-ui-tabs-overflow.js` are current. No breaking change.

- Tab overflow rows (`overflow: 'scroll_buttons'`) no longer keep an empty tail wider than the row's own overflow: a
  row a few px too wide rests at its end with its first tab cut instead of the start chevron and the current tab alone.
- The chevrons are named "Scroll tabs left" / "Scroll tabs right" (`aria-label` and `title`; keys
  `tabs.overflow.scroll_left` / `.scroll_right`). A host that overrode `tabs.overflow.previous` / `.next` in its own
  catalogue moves the override to the new keys (the old keys stay, unused). Tests that looked the buttons up by
  "Previous tabs" / "More tabs" use the new names or `[data-nowo-ui-tabs-overflow-button="start|end"]`.

## To 2.84.0

From **2.83.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

From **2.83.0**: `composer update nowo-tech/ui-kit-bundle`. No breaking change. New: the host header actions slot
(`HeaderActionsProviderInterface`, `header_slot` partial, `docs/HEADER_SLOT.md`); a host that does not use it changes
nothing. `symfony/security-core` (and `symfony/security-bundle` for the token storage) is not required (suggested): without
them the slot's viewer is `null`. Include `header_slot` with `false` (or `only`); its options are `slot_actions` and
`slot_attr`.

## To 2.83.0

From **2.82.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

No breaking change; three visible behaviours, each with an opt-out:

- **Reopened dialogs get a title from `remote-form-dialog` openers.** A page opener link of the peer
  (`<a href="/…" data-action="remote-form-dialog#open" data-remote-form-dialog-title="…">`) now titles the dialog a direct
  GET reopens and receives the focus back on close. A host that patched the title before the peer reopens (Beacon's
  `reopen_title.ts` and its controller wrapper) can delete the patch for routes that have an opener on the owning page;
  keep a fallback for routes without one (the dialog then keeps the title of its `title` target, empty if the page has
  none). A title already set is replaced by the opener's.
- **Touch targets.** On `pointer: coarse` screens kebab and popover menu items are 44px tall, the kebab toggle gets a 44px
  invisible hit area (its box does not change), and the breadcrumb `…` (the header crumbs' button and BreadcrumbKit's
  collapse toggle) becomes a 44px box, so its row may grow a few pixels. Opt out of the sizes and hit areas (kebab items stay flex rows with centred text, which looks the same as before):
  `--nowo-ui-control-size-touch: 0px`.
- **Tab overflow rows (`overflow: 'scroll_buttons'`).** The row snaps to whole tabs (`scroll-snap-type: inline proximity`), the
  current tab is nudged to a tab boundary on load, and the chevrons page by whole tabs. Opt out of the snap with
  `--nowo-ui-tabs-overflow-snap: none`; the nudge and the whole-tab paging have no opt-out. The runtime may set `--nowo-ui-tabs-overflow-tail` on the strip (an empty room
  after the last tab); do not set it yourself.

Assets: re-run `assets:install` (or your deploy step) so `nowo-ui.css`, `nowo-ui-dialog.js`, `nowo-ui-tabs-overflow.js`
and the `remote-form-dialog` peer are current.

## To 2.82.0

From **2.81.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

No breaking change: `remote_dialog.direct_get` entries with `page` work as before. A dialog route whose owning page
depends on the record can now be marked with `pages` + `page_resolver` (USAGE "Owning page chosen by record"):

```yaml
nowo_ui_kit:
    remote_dialog:
        direct_get:
            routes:
                wiki_documentation_link:
                    pages: [issue_show, uptime_monitor_show]   # instead of page; the resolver picks one of them
                    dialog: wiki-documentation-dialog
                    page_resolver: App\Wiki\UI\Http\Dialog\DocumentationOwnerResolver
```

- Render the dialog with the same id on every listed page; run `bin/console cache:warmup` in CI (each listed page is
  checked against your routes).
- A direct GET with a list query value (`?tags[]=a&tags[]=b`) of a marked route used to keep the route's own page; it is
  now redirected to the owning page and the dialog reopens with the list.

## To 2.81.0

From **2.80.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

Forms with errors on the root form (`$form->addError()`, CSRF, `error_bubbling` children) now show them above the fields
in `FormPage`, settings section and wizard step forms (`role="alert"` box, the `<form>` gets `aria-describedby`). Forms
without root errors render as in 2.80. Check only if your bundle already prints `form_errors(form)` **and** keeps
`{{ parent() }}` in `nowo_ui_form_body` (or does not override the `section_form` / `wizard_form` partial): the message
would show twice, so pass `rootErrors: false` to `FormPage` / `SettingsSection` / `WizardPage`. Hosts that override the
block or the partial entirely print their own errors, but `FormPage` still points the `<form>`'s `aria-describedby`
at the default box id (`{form id}_root_errors`), which then does not exist: such hosts also set `rootErrors: false`
(or pass their own `formAttributes['aria-describedby']`, which wins).

## To 2.80.0

From **2.79.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

### To 2.80.0 (tab overflow buttons, opt-in)

Nothing to change: without the new option every `tabs` partial renders the 2.79 markup byte for byte. To keep long
tab rows on one scrolling line with chevron buttons:

1. Every tab row: `nowo_ui_kit.theme.tabs_overflow: scroll_buttons` (the `scripts` partial then loads
   `js/nowo-ui-tabs-overflow.js` by itself).
2. Or one row: pass `overflow: 'scroll_buttons'` to the `tabs` partial and add the runtime yourself:
   `script_names: nowo_ui_script_names()|merge(['tabs-overflow'])`. `overflow: 'none'` turns one row off again.
3. Host CSS that targeted `.nowo-ui-page-header__nav > .nowo-ui-tabs` or the tab `<nav>` as a direct child sees the
   `<nav>` one level deeper, inside `.nowo-ui-tabs-overflow` (with the option on, the `<nav>`'s `mb-*` classes move to the wrapper).
4. A host that overrides the `tabs` partial keeps its own markup: copy the 2.80 `overflow` branch (wrapper, the two
   `partials/_tabs_overflow_button.html.twig` includes, `data-nowo-ui-tabs-overflow-strip` on the `<nav>`) to opt in.

## To 2.79.0

From **2.78.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

- `Nowo\UiKitBundle\Test\StubHost::NAMESPACE` is now `StubHost::TWIG_NAMESPACE` (PHP 8.6 deprecates `namespace` as a
  class constant name). Rename it in your page contract tests if you used it.

## To 2.78.0

From **2.77.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

## To 2.77.0

From **2.76.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

## To 2.76.0

From **2.75.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

## To 2.75.0

From **2.74.1**:

```bash
composer update nowo-tech/ui-kit-bundle
```

From **2.74.1**:

```bash
composer update nowo-tech/ui-kit-bundle
```

No action needed, and no breaking change. The release adds `Nowo\UiKitBundle\Date\DateFormatterInterface` (default
`IsoDateFormatter`, the same ISO-style text as before) and the Twig filters `nowo_date` and `nowo_time_tag`. To show
your people's own date order, clock and time zone on kit pages, alias the interface to your own formatter (see
[USAGE.md](USAGE.md#dates-for-people-275)). A host Twig filter already named `nowo_date` or `nowo_time_tag` would
clash with the new ones; rename it.

## To 2.74.1

From **2.74.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

## To 2.74.0

From **2.73.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

No breaking change. `remote_dialog.direct_get` entries keep working as in 2.73.0. When a dialog route's parameters
do not match its owning page's by name, use the new options (USAGE "Owning page parameters: map, defaults, resolver"):

```yaml
nowo_ui_kit:
    remote_dialog:
        direct_get:
            routes:
                project_access_member_edit:
                    page: project_settings_section
                    dialog: project-settings-dialog
                    page_parameters: { id: projectId }   # map: page parameter <- dialog parameter
                    page_defaults: { section: access }   # fixed page parameters
                working_time_correction_contest:
                    page: working_time_day
                    dialog: working-time-day-dialog
                    page_resolver: App\WorkingTime\CorrectionDayResolver   # implements RemoteDialogPageResolverInterface
```

- Entries that use these options are checked against your routes when the container is built: a wrong parameter
  name or a missing required page parameter fails the first boot and `cache:warmup` / `cache:clear`. Run
  `bin/console cache:warmup` in CI / deploy, it is the real gate (a later boot on the same cache is not re-checked; at
  runtime a wrong mapping just makes no redirect).
- A resolver must **check access to the record itself** (e.g. `isGranted('VIEW', $record)`) and return `null`
  otherwise: it runs on a `200` answer whose controller ran, which is not proof of access. It must be read-only and
  stateless between requests; returning `null` keeps the route's own page.
- A host that builds `RemoteDialogReopen` itself can pass the resolvers as a PSR-11 locator (4th argument).

## To 2.73.0

From **2.72.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

No breaking change. To send direct visits of remote dialog URLs to their owning page, list those routes under
`nowo_ui_kit.remote_dialog.direct_get.routes` (USAGE "Remote dialog content opened directly"):

```yaml
nowo_ui_kit:
    remote_dialog:
        direct_get:
            routes:
                project_member_edit: { page: project_members, dialog: member-dialog, page_parameters: [project] }
```

- The owning page must render the dialog with the `remote_form_dialog` partial and that `id`; nothing else changes.
- The redirect needs fetch metadata (`Sec-Fetch-Mode`), which browsers send only to HTTPS origins and `localhost`.
- Marked routes must be safe GETs (no state change, no flash read in the fragment): a direct GET runs the controller
  twice. Never ESI-include one. A kit's marked route is unmarked with `routes.<route>: false`.
- A link of your own pages followed without JavaScript (or in a new tab) still gets the route's own page; set
  `redirect_same_origin: true` on a route that has no page of its own.
- A page whose dialogs run on the delegated Stimulus runtime must load the `remote-form-dialog` peer to reopen them.
- A host that overrides `partials/_remote_form_dialog.html.twig` merges `nowo_ui_remote_dialog_reopen_attrs(id)` into
  the dialog attributes, as the kit's partial does.
- Rebuilt assets: `js/nowo-ui-dialog.js` (run `assets:install`), and the `remote-form-dialog` peer for hosts that
  bundle the peers.

## To 2.72.0

From **2.71.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

Target 2.72.0 (Beacon filter standard). No API removal; new constructor arguments are appended (named arguments).

- **Labels**: the list filters (`page/_list_filters.html.twig`) default to "Filter" / "Clear filters" (keys
  `filters.filter` / `filters.clear_filters`). To keep "Apply" / "Clear", pass `filtersSubmit: new Action('filter',
  new Label('filters.apply', 'NowoUiKitBundle'))` / a `filtersClear` Action, or override the two new keys in your
  translations. `filters.apply` / `filters.clear` stay for the `_filter_actions` partial.
- **Icon-only buttons**: they carry `nowo-ui-filter-bar__action--icon-only` (a square as tall as the fields,
  `--nowo-ui-filter-control-height` / `--nowo-ui-control-height`) instead of your `btn_icon` slot classes. A host that
  styled them through `btn_icon` adds its rule to that class (or uses `submit_class` / `clear_class`).
- **Selects**: with host `input` slot classes, a collapsed choice no longer gets `nowo-ui-input` (your form theme's
  select class and padding win). Without host classes nothing changes.
- **Sheet**: the close button is an icon; tests that read its text find it in a visually hidden span. The dialog has
  `closedby="any"`.
- **Opt in** to the new placement with `FilterField(more: true)`, `ListPage(filtersMore: [...], filtersMoreOpen: ...)`
  and `FilterField(pager: true, rowClass: 'your-pager')`.

## To 2.71.0

From **2.70.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

## To 2.70.0

From **2.69.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

To **2.70.0**, from **2.69.0**. With the defaults (`nowo_ui_kit.dialogs.runtime: iife`,
`nowo_ui_kit.table_confirm: per_row`) the output is the 2.69 one: nothing to change. **Hosts with
`table_confirm: shared` must read "Shared confirm outside the table" below.**

### Shared confirm outside the table (`table_confirm: shared`)

Until 2.69, `table_confirm: shared` only changed the `table` partial. From 2.70 it is also the default of `row_actions`,
`menu` and `action` whenever they are not told the dialogs live elsewhere (`confirm_external`):

- **Page-header actions** (`header_actions`, the page header "more" menu, a toolbar Delete through `action`): the
  Delete with a `Confirm` now opens the group dialog `nowo-ui-menu-confirm`, printed once after the first such action;
  its toggle carries the content as `data-nowo-confirm-*` and a hidden POST form keeps the target and CSRF token. Tests
  or CSS that looked for the action's own `<dialog id="nowo-ui-confirm-…">` must look for `#nowo-ui-menu-confirm`
  (or pass `confirm_shared: false`).
- **`row_actions` in a host loop** (outside `table`): one dialog for every row instead of one per row. Pass
  `confirm_row: loop.index` (or the row key) so two rows with identical actions never share a hidden form id, and
  `confirm_group: '<id>'` to give a list its own dialog.
- **`menu`** (kebab, popover or `<details>`): the dialog is printed after the menu root, never inside the panel.
- **`action`** alone: the dialog is printed after the action.

Where the dialog ends up: both runtimes move a group dialog (`data-nowo-confirm-portal`) to the end of `<body>` — when
`js/nowo-ui-confirm.js` binds and when it opens, or when the `confirm-shared` peer connects — and keep one per id, so
removing the first row (Turbo Stream), a `display: none` responsive copy or a fragment that brings a second copy (fetch,
Turbo frame, hinclude / ESI, infinite scroll) no longer breaks it. Still to do by hand:

- A row action rendered into a variable that is then thrown away (`{% set x %}…{% endset %}` never printed, a header
  override that re-renders the actions) uses up the "once per request" render: print the dialog yourself, e.g.
  `{{ include(nowo_ui_partial('confirm_shared'), {id: 'nowo-ui-menu-confirm', portal: true}) }}`, and pass
  `confirm_shared: {id: 'nowo-ui-menu-confirm', render: false}` to the partials.
- Rendering outside HTTP (no request: CLI, mail, a worker job) prints the dialog with every menu: use the same pair.
- A theme override of `action` / `menu` / `row_actions` must pass `confirm_shared`, `confirm_group`, `confirm_row` and
  `runtime` through to the partials it includes (and handle the normalized `{id, row, render}` hash in `action`).
- **Scoped styles**: a group dialog moved to `<body>` is no longer inside its original wrappers, so CSS scoped to an
  ancestor (`.app .nowo-ui-confirm …`, a region with `[data-bs-theme="dark"]`, a themed container) stops applying to
  it. Target the dialog itself (`#nowo-ui-menu-confirm`, `dialog[data-nowo-confirm-portal]`) or set the theme
  attribute on `<html>` / `<body>` (audit ZAF-R-I2).
- To keep the 2.69 output, pass `confirm_shared: false` to those partials (or keep `table_confirm: per_row` and opt the
  table in with its own `confirm_shared: true`).

### Stimulus runtime

- **Pages without `js/nowo-ui-dialog.js` / `js/nowo-ui-confirm.js`** (Stimulus-only product pages): set
  `nowo_ui_kit.dialogs.runtime: stimulus` (or `runtime: 'stimulus'` per partial, `stimulus: true` on `confirm_dialog`)
  and register the peers `remote-form-dialog` and `confirm-shared` (plus `confirm-submit` if used). The openers keep
  their markup; the shells gain `data-controller`. Loading the IIFE runtimes as well is safe: the peers claim their
  dialogs, and an IIFE session opened before the peers connected stands aside afterwards (one POST).
- **Listeners**: in delegated mode the `remote-form-dialog` peer dispatches both `remote-form-dialog:*` and
  `nowo-ui:remote-form:*`; preventing either cancelable event counts. A submit event a host handler already prevented
  is no longer posted by the remote form dialog (either runtime).
- **`remote-form-dialog` (ancestor mode, 2.28)**: the peer now closes the dialog on `[data-nowo-ui-dialog-close]`
  (inside it, or anywhere with `="<dialog id>"`) itself and marks its dialog `data-nowo-ui-runtime-owner="stimulus"`;
  with `js/nowo-ui-dialog.js` loaded too, that runtime no longer closes the dialog for it (same result). CSS or tests
  matching the whole `<dialog>` attribute list at runtime see the new attribute.
- **`confirm-submit`**: hosts that concatenated a title into `data-confirm-submit-message-value` can move it to
  `data-confirm-title` and the button label to `data-confirm-label`.

## To 2.69.0

From **2.68.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

**Kits showing a secret once** (ApiToken "new token", webhook signing secrets, recovery codes): nothing changes for
`temporary-reveal` (BC), but it keeps the secret in a `data-temporary-reveal-secret-value` attribute until it is
cleared. To have it in the HTML only once, replace the markup with the `secret_once` partial and load the `secret-once`
runtime:

```twig
{{ include(nowo_ui_partial('secret_once'), {secret: plain_token, label: 'API token', hint: 'Copy it now: it is shown only once.', clear_on_hide: true}, false) }}
{# with the page's other runtimes #}
{{ include(nowo_ui_partial('scripts'), {script_names: nowo_ui_script_names()|merge(['secret-once'])}) }}
```

Remove any `data-*-secret-value`, `data-clipboard-copy-text-value` or `data-nowo-ui-clipboard-text` that carried the
secret. **Required:** send the page and every fragment that carries the secret (remote dialog answer, Turbo frame)
with `Cache-Control: no-store, private`, and on Turbo Drive pages print
`<meta name="turbo-cache-control" content="no-cache">`. Fragments inserted later are upgraded by the runtime itself. The text is wiped on dialog close and `pagehide` by
default (and on `turbo:before-cache`); pass `wipe_on_leave: false` only when the page must keep it (it then can come back from the back/forward cache).

## To 2.68.0

From **2.67.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

- **Deprecated: one confirm dialog per table row.** Row actions with a `Confirm` in the `table` partial (the list
  scaffold included) still print one `<dialog>` per row by default; opt in to one shared dialog per table now:

  ```yaml
  nowo_ui_kit:
      table_confirm: shared   # per_row (default, deprecated) | shared
  ```

  or per table: `{{ include(nowo_ui_partial('table'), {table: t, confirm_shared: true}) }}`. Check host tests and
  themes that rely on the per-row markup: a row toggle's `data-nowo-confirm-target` is the shared id
  (`nowo-ui-table-confirm`, option `confirm_shared_id`) instead of `confirmId()`, the region `confirms` holds one
  `dialog[data-nowo-confirm-shared]` filled on open, and the row's POST form (`#<confirmId>-form-<content key>-<row>`) sits hidden
  in the actions cell; a theme override of the `action` partial must handle `confirm_shared`, and host overrides of the `action`, `row_actions` or `menu` partials must forward `confirm_shared` to the partial they include, or their toggles open nothing. A deep link that opens a
  row confirm by id (`_open_modal_on_load`) needs the per-row mode. `shared` becomes the default in 3.0.

## To 2.67.0

From **2.66.1**:

```bash
composer update nowo-tech/ui-kit-bundle
```

## To 2.66.1

From **2.66.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

From **2.66.0** (`composer update nowo-tech/ui-kit-bundle`):

- **Form actions order: the 2.65 default is back** (owner decision 2026-11-22). Page forms put the primary first, then
  Cancel, again; the form scaffold prints the 2.65 row byte for byte. Hosts that want Cancel first in their page forms
  (the 2.66.0 default) set:

  ```yaml
  nowo_ui_kit:
      theme:
          form_actions_order: cancel_first
  ```

  Hosts that set `form_actions_order: primary_first` for 2.66.0 can drop it. Dialogs, dialog form fragments (Cancel
  closes the dialog), the full-page confirm and the wizard keep Cancel / Back first in either case.
- **Contract tests.** A bundle that opted in with `formActionsOrderChecked(): true` now gets
  `testPageFormActionsFollowTheConfiguredOrder` (was `testPageFormActionsPutCancelFirst`): page form rows must follow
  the stub theme's order (default `primary_first`), dialog / confirm / wizard rows Cancel first. Use
  `assertFormActionsOrder($page)` (or compare with `configuredFormActionsOrder()`) instead of hard-coding Cancel first
  for page forms; return `cancel_first` from `formActionsOrder()` to test a cancel-first host.

## To 2.66.0

From **2.65.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

- **Form actions order (UX-017).** The form scaffold (`page/form.html.twig`) now puts **Cancel first, then the primary
  on the right**, like the dialogs and the full-page confirm. Nothing to do for the house order. To keep the 2.65
  order (primary first, Cancel last) for a while, set:

  ```yaml
  nowo_ui_kit:
      theme:
          form_actions_order: primary_first
  ```

  Tests that match the exact Cancel markup now see `data-nowo-ui-form-cancel` on the link and
  `data-nowo-ui-form-actions="cancel_first"` on the row. Bundle forms that write their own actions row (dialog
  fragments) should include the `form_actions` partial instead
  (`{{ include(nowo_ui_partial('form_actions', bundle), {submit_label: …, cancel_dialog: true, bundle: bundle}, false) }}`)
  and may opt their page contract test into the rule (`formActionsOrderChecked(): true`). Do not reverse the row with
  CSS `order` / `row-reverse`: the focus order must follow the DOM order.

## To 2.65.0

From **2.64.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

## To 2.64.0

From **2.63.2**:

```bash
composer update nowo-tech/ui-kit-bundle
```

## To 2.63.2

From **2.63.1**:

```bash
composer update nowo-tech/ui-kit-bundle
```

## To 2.63.1

From **2.63.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

## To 2.63.0

From **2.62.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

From **2.62.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

Nothing changes unless you use the new options of the `confirm_dialog` anatomy (`anatomy: true`), all optional:
`phone: 'sheet'` (full-screen sheet at 40rem and below), `header_steps` / `header_steps_label` (or the `header_steps`
block: steps in the header) and `<section class="nowo-ui-section">` blocks in the body (divider between them). Adopting
them is deleting your own CSS for the same: a full-screen phone rule, a steps row at the top of the body, a divider
between sections. See [PAGE_CONTRACT](PAGE_CONTRACT.md#dialog-sizes-and-anatomy-229). If your own stylesheet already
styles `.nowo-ui-section` inside a dialog body it keeps working; with the layered stylesheet (`nowo-ui.css`) it wins over the kit's rules.

## To 2.62.0

From **2.61.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

## To 2.61.0

From **2.60.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

Additive: new theme partials (`filter_bar`, `bulk_bar`, `bulk_toggle`, `table_view`, `tab_panels`, `error_summary`,
`form_fieldset`, `dropzone`, `timeline`, `skeleton`, `avatar_group`, `chip`, `code_block`, `tooltip`, `steps`) and
opt-in runtimes (`tooltip`, `dropzone`, `bulk-select`, `table-view`, `filter-sheet`, `form-busy`): add the runtimes a
page uses to `script_names` (they are not in the default list). Existing partials print the same markup.
Behaviour changes, no action needed: toasts pause while hovered or focused and skip the leave animation with reduced
motion; a destructive confirm dialog opens on its Cancel button; `.nowo-ui-table-wrap` is `position: relative`
(a host that positioned something absolutely against an ancestor of the scroller should check it). See
[USAGE.md — Admin components (2.61)](USAGE.md#admin-components-261).

## To 2.60.0

From **2.59.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

## To 2.59.0

From **2.58.1**:

```bash
composer update nowo-tech/ui-kit-bundle
```

Scrollbars (additive): `--nowo-ui-scrollbar-size`, `--nowo-ui-scrollbar-thumb`, `--nowo-ui-scrollbar-thumb-hover` and
`--nowo-ui-scrollbar-track` are public (`size` and `track` are now declared on `:root`; the thumb tokens keep their
fallback default). A host that set the first three keeps its values. Own scrollers should use
`.nowo-ui-scrollbar` / `.nowo-ui-scrollbar-none` or the SCSS mixins `scrollbar()` / `scrollbar-none()` instead of
setting `scrollbar-width` / `scrollbar-color` themselves (Chromium 121+ then ignores `::-webkit-scrollbar`). See
[THEMING.md — Scrollbars](THEMING.md#scrollbars).

## To 2.58.1

From **2.58.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

## To 2.58.0

From **2.57.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

## To 2.57.0

From **2.56.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

## To 2.56.0

From **2.55.1**:

```bash
composer update nowo-tech/ui-kit-bundle
```

## To 2.55.1

From **2.55.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

## To 2.55.0

From **2.54.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

Nothing to change: the shell focus mode is off by default (`nowo_ui_kit.theme.focus_mode.enabled: false`), and while it
is off the shell, the `scripts` partial and the new `focus_mode_toggle` / `focus_mode_bar` partials render the 2.54
markup. To adopt it ([USAGE "Shell focus mode"](USAGE.md#shell-focus-mode-255)):

1. Enable it in the host config, with the regions your shell has and what to keep:

   ```yaml
   nowo_ui_kit:
       theme:
           focus_mode:
               enabled: true
               keep: [breadcrumb_min, search, timer_chip]
   ```

2. Mark host parts: `data-nowo-ui-focus-region="dock"` on a messages dock or chat launcher (also outside the shell),
   `data-nowo-ui-focus-keep="search"` on the global search field (so Ctrl+K still finds it), `data-nowo-ui-focus-keep="timer_chip"`
   on a timer chip. Pass `focus_crumbs` (or `focus_header`) to `app_shell_open` for the one-line breadcrumb.
3. A host with its own `scripts` list loads `focus-mode` automatically once enabled; a host shell of its own (not
   `app_shell_open`) prints the root attributes and includes the `focus_mode_bar` partial itself (USAGE).
4. Bundles add `{{ include(nowo_ui_partial('focus_mode_toggle'), {area: 'wiki'}) }}` to their toolbar; nothing shows
   until the host enables focus mode.

Check for clashes: a host `focus_mode_toggle` / `focus_mode_bar` partial override, translation keys `focus_mode.*` in the
`NowoUiKitBundle` domain, a `theme.focus_mode` key in a custom config loader, or host CSS / JS using `data-focus-mode` on
the shell root or the `F` key on the same pages.

## To 2.54.0

From **2.53.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

Nothing to change. Context menus are opt-in and off by default: without `theme.context_menus`, the `context_menu` partial option
or a `data-nowo-ui-context-menu` attribute, the markup of the `kebab`, `row_actions`, `menu` and `scripts` partials is unchanged and
no runtime is loaded. To adopt them, see [USAGE.md "Context menus"](USAGE.md#context-menus):

1. Load the runtime: `script_names: nowo_ui_script_names()|merge(['context-menu'])`, or set `theme.context_menus: true` (the
   `scripts` partial then adds it).
2. Opt in: `theme.context_menus: true` for every kebab / row-action menu, or `context_menu: true` on one partial, or
   `data-nowo-ui-context-menu` on your own row / card (and `data-nowo-ui-context-menu-scope` on a host element that is not a
   `tr`, `[role="row"]` or UiKit card). Make the row / card focusable for the keyboard.
3. A host that overrides the `kebab`, `row_actions` or `menu` partial keeps its markup: print
   `data-nowo-ui-context-menu-source` on the root yourself, or put `data-nowo-ui-context-menu` on the row.
4. A host that already handles `contextmenu` on rows keeps it: the runtime listens on `document` (bubble phase) and leaves a
   right-click whose `contextmenu` event your handler already prevented, provided your handler runs before it (a listener on
   the element or an ancestor, or on `document` added before the runtime loaded; not a `window` listener, nor a `document`
   listener added later); or cancel `nowo-ui:context-menu:open`, or use `data-nowo-ui-context-menu="off"`.
5. Bundles that render user HTML through a sanitizer keeping `data-*` must strip `data-nowo-ui-context-menu*` from it.

A host translation key `context_menu.label` in the `NowoUiKitBundle` domain overrides the menu's name ("Actions").

## To 2.53.0

From **2.52.2**:

```bash
composer update nowo-tech/ui-kit-bundle
```

Nothing to change. The new combobox (`ComboboxType`, partial `combobox`, runtime `combobox`) is opt-in: see
[USAGE.md "Combobox"](USAGE.md#combobox). A host with its own `combobox` partial override, block `nowo_ui_combobox_widget`, or
translation keys `combobox.*` in the `NowoUiKitBundle` domain should check that they do not clash.

## To 2.52.2

From **2.52.1**:

```bash
composer update nowo-tech/ui-kit-bundle
```

## To 2.52.1

From **2.52.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

From **2.52.0** (patch 2.52.1):

```bash
composer update nowo-tech/ui-kit-bundle
```

**Nothing to do; two visible changes, both for WCAG AA contrast.** No token, class, option or template changes.

- The current aside item's text is a shade darker in light mode (the primary mixed 85 % with the text colour, 5.28:1
  instead of 4.37:1). To keep the old colour, set `--nowo-ui-nav-active-text: var(--nowo-ui-primary)` (it fails AA
  with the default palette).
- Focus outlines are stronger: an 80 % primary instead of 35 % (3:1 or more). To keep the old ring, set
  `--nowo-ui-focus-ring-color: color-mix(in srgb, var(--nowo-ui-primary) 35%, transparent)` (about 1.65:1). Hosts that
  already set `--nowo-ui-focus-ring-color` see no change; check that their colour reaches 3:1 on their surfaces.
- Visual regression baselines of host apps that show a current aside item or a focused control need refreshing.

## To 2.52.0

From **2.51.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

**Nothing to do.** The inset sidebar style is opt-in: a host that upgrades and changes no configuration renders
byte-identical HTML (`nowo_ui_kit.shell.sidebar_style` defaults to `classic`). The stylesheet gains the four
`--nowo-ui-shell-inset-*` tokens and rules keyed on `[data-nowo-ui-sidebar-style='inset']` only.

### Adopting the inset sidebar style

- For everyone: `nowo_ui_kit.shell.sidebar_style: inset`.
- Per user (e.g. an Account → Interface choice next to the sidebar layout): store `classic` | `inset` and set the
  request attribute `_nowo_ui_sidebar_style` (`Nowo\UiKitBundle\Shell\SidebarStyle::ATTRIBUTE`) from a
  `kernel.request` listener, exactly like `_nowo_ui_sidebar_layout` — see
  [USAGE](USAGE.md#inset-sidebar-style-252). Do not keep the value in a service (FrankenPHP worker, kernel reset false).
- Host CSS that paints the shell itself: the panel is `.nowo-ui-main`; check host rules on `.nowo-ui-main` margin,
  width, background or radius, and on header / aside / footer borders, under `[data-nowo-ui-sidebar-style='inset']`.
- Host `tokens` for `shell-inset-surface` / `shell-inset-panel-surface` apply in light mode only (they have dark
  defaults); use `tokens_dark` for dark mode. Check the contrast of your own palette on both surfaces
  ([THEMING](THEMING.md#inset-sidebar-style-252)).
- Host template-file overrides of the shell (`templates/bundles/NowoUiKitBundle/shell/_open.html.twig` and the like)
  stay classic: the inset hooks (`is-sidebar-inset` and `data-nowo-ui-sidebar-style="inset"` on the shell root, from
  `nowo_ui_sidebar_style()`) are printed by the kit's `shell/_open.html.twig`, so an override copied from 2.51 or earlier
  never gets them. Copy those lines into the override to adopt the style.
- A palette override scoped to the shell (`.nowo-ui-shell { --nowo-ui-surface: … }`) does not reach the inset surfaces,
  which resolve on `:root`; set `--nowo-ui-shell-inset-surface` / `--nowo-ui-shell-inset-panel-surface` there too.

## To 2.51.0

From **2.50.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

**Nothing to do.** Both changes below are additive; a host that upgrades and changes no configuration renders
byte-identical HTML and keeps the same CSS.

### UiKit's default theme is available, and off (`base_stylesheet`)

`nowo-ui.css` paints UiKit's components but not the document around them — no body font, no page gutter, no
masthead height. Hosts with a CSS framework (Bootstrap in the `base` layer, Tailwind) or their own theme file get
those from there and need nothing. Hosts with **neither** (`css_framework: custom` / `none` and no stylesheet of
their own) were falling back to the browser defaults: a serif body font, edge-to-edge content and a one-line
masthead. If that is you:

```yaml
nowo_ui_kit:
    base_stylesheet: true
```

`@NowoUiKit/layout/document.html.twig` and the error layout then link `css/nowo-ui-base.css` before `nowo-ui.css`
(run `assets:install` after upgrading, as for any new shipped asset). Its rules live in
`@layer theme.nowo-ui-base`, a nested sub-layer of the first layer of UiKit's order, so a framework in `base`, the
kit, host utilities and all unlayered host CSS still beat it — it cannot override a theme you already have.
Details: [THEMING.md — The default theme](THEMING.md#the-default-theme-251).

A host layout that overrides `nowo_ui_styles` without `{{ parent() }}` links the stylesheets itself; add
`css/nowo-ui-base.css` before `css/nowo-ui.css` there if you want it.

### `.nowo-ui-header` navigation

A `<nav>` placed directly inside a masthead `.nowo-ui-header` (the page contract's `nowo_ui_navigation` region)
now renders as a wrapping flex row with a gap, and the `[aria-current]` item in the active colour and weight;
`.nowo-ui-header__nav` is the explicit class for it. Before, such links ran together with no spacing. If your own
CSS already lays that `<nav>` out, it keeps winning (your rules are unlayered or in a higher layer).

`.nowo-ui-header` also sets `padding-block: 0; padding-inline: var(--nowo-ui-header-padding-inline, 1rem)` instead
of the `padding: 0 1rem` shorthand. Same rendering; the token is what lets a theme line the masthead up with the
page gutter from a lower cascade layer.

## To 2.50.0

From **2.49.1**:

```bash
composer update nowo-tech/ui-kit-bundle
```

## To 2.49.1

From **2.49.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

### To 2.49.1

From **2.49.0**: `composer update nowo-tech/ui-kit-bundle`. Tests and docs only (REQ-RUNTIME-002 worker test with two
users and brands); no configuration, template or API change.

## To 2.49.0

From **2.48.1**:

```bash
composer update nowo-tech/ui-kit-bundle
```

Target **2.49.0** (minor, REQ-ARCH-001 rule 3). **Nothing to change**: no markup, CSS, JS or template variable changes,
and every existing port keeps working. Two framework-typed signatures are deprecated and removed in **3.0**:

| Deprecated (2.49) | Replacement | Removed |
|---|---|---|
| `Listing\ListingPreferenceStoreInterface::load(string $listingKey, Request $request)` | `Listing\ListingPreferenceReaderInterface::load(string $listingKey, ListingContext $context)` | 3.0 |
| `Dialog\RemoteDialogRedirectEvent::getRequest()` | `getRequestPath()`, `getRequestRoute()`, `getRouteParameters()` | 3.0 |
| `Dialog\RemoteDialogRedirectEvent::getResponse()` | `getRedirectTargetUrl()`, `getRedirectStatusCode()` | 3.0 |

**Host listing store (only if you aliased `ListingPreferenceStoreInterface`).** It still works: the builder passes it
the request as before and triggers one `E_USER_DEPRECATED` notice when the builder is built. To migrate, implement the
new port and alias it instead (it wins over the legacy alias):

```php
use Nowo\UiKitBundle\Listing\ListingContext;
use Nowo\UiKitBundle\Listing\ListingPreferenceReaderInterface;

final readonly class DoctrineListingPreferenceStore implements ListingPreferenceReaderInterface
{
    public function load(string $listingKey, ListingContext $context): ?array
    {
        // was: $request->cookies / the token / $request->attributes->get('project')
        // now: $context->cookie($name), $context->viewerId, $context->routeParameters['project'] ?? null
    }

    public function cookieName(string $listingKey): ?string
    {
        return null;
    }
}
```

```yaml
# config/services.yaml
Nowo\UiKitBundle\Listing\ListingPreferenceReaderInterface: '@App\Listing\DoctrineListingPreferenceStore'
# optional: fills ListingContext::$viewerId (the kit ships no implementation)
Nowo\UiKitBundle\Listing\ListingViewerResolverInterface: '@App\Listing\CurrentUserViewer'
```

A store that resolved the user from the security token inside `load()` can keep doing so through its own injected
service; `viewerId` is a convenience. **Fail closed:** a per-viewer reader returns null when it has no viewer (null
`viewerId` and no identity of its own), never a shared row. In debug, the builder logs a warning when a server-side
reader runs without a viewer resolver. `$context->cookies` holds only the `nowo_ui_listing_*` cookies; a store that
needs another cookie reads it through its own request-aware service. Without a request (a presenter, a console preview) call
`ListingCustomizerViewBuilder::buildForContext($key, $context)`.

**`RemoteDialogRedirectEvent` listeners.** Replace `$event->getRequest()->attributes->get('_route')` with
`$event->getRequestRoute()`, `->get('_route_params')[…]` / route attributes with `$event->getRouteParameters()[…]`, and
`$event->getResponse()->getTargetUrl()` with `$event->getRedirectTargetUrl()`. `getPath()`, `setPath()`,
`getAnswer()` and `setAnswer()` are unchanged. The two deprecated getters trigger an `E_USER_DEPRECATED` notice on
each call (visible in the profiler / deprecation log, never an exception).

**Named arguments.** `CookieListingPreferenceStore::load()`'s second parameter is now `$context`
(`ListingContext|Request`); positional calls are unchanged.

## To 2.48.1

From **2.48.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

Target **2.48.1** (patch). Nothing to change. If you worked around the `page-loader` peer showing its overlay on
cancelled link clicks (e.g. by adding `data-no-page-loader` to toggle links), you can drop the workaround: a click
any handler cancels with `preventDefault()` no longer shows the overlay. `data-no-page-loader` now also works as a bare
attribute.

**Turbo Drive hosts (visible change):** Turbo cancels the link clicks it handles, so the peer no longer shows the
overlay on Turbo visits. Turbo's progress bar already covers them. To keep the kit overlay there, load the kit IIFE
`nowo-ui-page-loader.js` (it defines the helpers) and add:

```js
document.addEventListener('turbo:visit', () => window.nowoUiShowPageLoader?.());
document.addEventListener('turbo:load', () => window.nowoUiHidePageLoader?.());
```

## To 2.48.0

From **2.47.x**:

```bash
composer update nowo-tech/ui-kit-bundle
php bin/console assets:install   # new js/nowo-ui-rail.js and js/nowo-ui-layout-state.js; rebuilt side-panel / scroll-region
```

Nothing to change: every 2.48 option is opt-in, and without them the side panel, its container and the page header
render byte-identical to 2.47.0 (`tests/Fixtures/bc-2.47`). Two CSS additions apply to markup that already uses the
attributes, at zero specificity (host rules win):

- `[data-nowo-ui-scroll-region]` now gets `max-inline-size: 100%; overflow-x: auto` from the kit CSS (it was a
  JavaScript-only hook). A host that styled these regions itself keeps its rules.
- `js/nowo-ui-scroll-region.js` no longer makes regions inside a `contenteditable` area focusable (and removes the
  attributes it set there). Editors that relied on it should mark their own scroll containers.

Optional — what to adopt:

- A three-column page (tree + content + panel): `drawer_below: 'lg'` on `side_panel` and `side_panel_container`. A
  panel the server renders `open` starts closed at or under that breakpoint (never a modal drawer on load); the host
  store keeps `open` for wide screens.
- No per-user store for the panel: `persist: '<key>'`, and `js/nowo-ui-layout-state.js` blocking in `<head>` to avoid
  a flash. Keep the server-rendered `open` when you have a store.
- A collapsible column: the `rail_toggle` partial, `data-nowo-ui-rail-host` / `data-nowo-ui-rail-body` on your markup,
  `script_names: nowo_ui_script_names()|merge(['rail'])`.
- Show pages with tabs: `nowo_ui_page_header(header, {tabs_inline: true})`.
- Reading pages: `.nowo-ui-readable`, `class="nowo-ui-rendered-content"` on rendered bodies, `.nowo-ui-grid-fit` on a
  grid whose items widen it.

Host `page_header` overrides receive `tabs_inline`; host `side_panel` overrides receive `drawer_below` and `persist`.
The `rail_toggle` `attr` option is checked by `nowo_ui_safe_attrs()`: a `style` key throws (as `on*` does).
Hosts with a custom `scripts` list: no change (the new scripts are opt-in). See
[USAGE.md](USAGE.md#drawer-breakpoint-and-remembered-state-248).

## To 2.47.0

From **2.46.x**:

```bash
composer update nowo-tech/ui-kit-bundle
```

Nothing to change: without `error_pages.illustration_provider` the error pages are byte-identical, and a FileType
renders exactly as before unless it sets the new option `nowo_ui_image_input`.

Optional — per-brand error illustrations: implement `Nowo\UiKitBundle\View\ErrorIllustrationProviderInterface`
(return `ErrorIllustration::fromUrl(...)` or null) and set

```yaml
nowo_ui_kit:
    error_pages:
        illustration_provider: App\Ui\BrandErrorIllustrations
        illustration_provider_budget_ms: 20   # optional: a slower call skips the provider for the rest of the request
```

The provider must be fast and must not need the database (error pages render while it is down); any exception falls
back to `error_pages.illustrations`. Allow the image host in your CSP `img-src` when it is not `'self'`. A host that
overrides the `error_illustration` block keeps its markup; read `error.illustration.isUrl()` / `.src` / `.srcset` /
`.sizes` / `.webpSrcset` to support provided illustrations. See
[USAGE.md](USAGE.md#error-illustration-provider-247).

Optional — image input box (stored image or default, instant local preview, Replace / Remove / Undo):

```php
$builder
    ->add('logo', FileType::class, [
        'required' => false,
        ImageInputTypeExtension::OPTION => ['current_url' => $logoUrl, 'default_url' => $defaultUrl, 'remove_field' => 'removeLogo'],
    ])
    ->add('removeLogo', CheckboxType::class, ['required' => false, 'mapped' => false]);
```

and add `image-input` to the scripts: `script_names: nowo_ui_script_names()|merge(['image-input'])`. Hosts with their own
remove checkbox markup: pass its field name as `remove_field` (it is then rendered inside the box, only when an image is
stored). CSP: `img-src` needs `blob:` (already required by `image-crop`). A host form theme that is not the kit's must keep
UiKit's prepended `form_themes` (default) or `{% use '@NowoUiKit/form/nowo_ui_image_input.html.twig' %}`. See
[USAGE.md](USAGE.md#image-input-247).

## To 2.46.0

From **2.45.x**:

```bash
composer update nowo-tech/ui-kit-bundle
```

Visible changes, no code to change:

- The launcher's tabs unfold more softly by default: 260ms, `cubic-bezier(0.22, 1, 0.36, 1)`, and a scale from 0.96.
  To restore the 2.45 timing exactly:

  ```css
  :root {
    --nowo-ui-edge-tabs-motion-duration: var(--nowo-ui-motion-medium, 200ms);
    --nowo-ui-edge-tabs-motion-easing: var(--nowo-ui-motion-ease-out, ease-out);
    --nowo-ui-edge-tabs-motion-scale: 1;
  }
  ```

  e2e tests that waited a fixed time for the fold should allow about 260ms + 30ms per tab (or wait for
  `toBeHidden()` / `el.getAnimations()`).
- `icon: 'chevron'` prints a kit inline SVG (`svg.nowo-ui-edge-tabs-chevron`) that morphs instead of the icon set's
  `chevron_left` glyph that turned. A host that mapped `nowo_ui_kit.action_icons.chevron_left` for the launcher, or
  styled `.nowo-ui-edge-tabs-launcher--chevron .bi-chevron-left` / `i` / `svg[data-icon]`, should style
  `.nowo-ui-edge-tabs-chevron` instead (stroke `currentColor`, width 2). Tune the morph with
  `--nowo-ui-edge-tabs-icon-duration` / `--nowo-ui-edge-tabs-icon-easing`; `--nowo-ui-edge-tabs-icon-duration: 0s`
  turns it off.
- Turbo hosts: nothing to do; the fold now ends on `turbo:before-cache`.

## To 2.45.0

From **2.44.x**:

```bash
composer update nowo-tech/ui-kit-bundle
```

Nothing to do for the defaults: every new edge tab token defaults to the 2.44 value (2.25rem × 2.75rem, hover 2.6rem,
icon 1.15rem, step 3.25rem = height 2.75rem + gap 0.5rem). Visible changes: the launcher's tabs now unfold / fold with
a short animation (none under reduced motion), and the launcher widens on hover like the tabs.

- A host that resized the edge tabs or the launcher with CSS overrides on `.nowo-ui-edge-tab__link` /
  `.nowo-ui-edge-tabs-launcher` should set `--nowo-ui-edge-tab-width`, `--nowo-ui-edge-tab-height`,
  `--nowo-ui-edge-tab-hover-width` and `--nowo-ui-edge-tab-icon` instead and drop the overrides; with a custom height,
  set the height (and `--nowo-ui-edge-tab-gap`, or the step) so the first tab keeps the gap under the launcher.
- Host CSS or tests that expected the tabs to hide the moment the launcher closes: they stay painted, `inert` and
  `aria-hidden`, for about 200ms + 30ms per tab while `<html>` has `data-nowo-ui-edge-tabs-closing`; e2e tests should
  wait for the tab to be hidden (Playwright's `toBeHidden()` does) or for `el.getAnimations()` to finish before
  measuring positions.
- Hosts without a global `box-sizing: border-box` reset: link edge tabs (`<a>`) lose the extra 1px width / 2px height
  they had over button tabs and the launcher (`.nowo-ui-edge-tab__link` is now border-box).
- Optional: `icon: 'chevron'` on the `edge_tabs_launcher` partial for the chevron that turns down while open.

## To 2.44.0

From **2.43.1**:

```bash
composer update nowo-tech/ui-kit-bundle
```

### To 2.44.0 (auth panel brand)

Target 2.44.0. From **2.43.x**:

```bash
composer update nowo-tech/ui-kit-bundle
```

Nothing to do: the default `nowo_ui_kit.auth_panel.brand: auto` renders the auth panel as 2.43. A host whose guest
layout prints its own brand above the panel (a double logo on the AuthKit pages) sets:

```yaml
# config/packages/nowo_ui_kit.yaml
nowo_ui_kit:
    auth_panel:
        brand: none
```

or, for one page or one layout only, `{% set nowo_ui_auth_brand = 'none' %}` (in the template extending
`@NowoUiKit/page/auth.html.twig`, or in the guest layout before `nowo_ui_content`) or `nowo_ui_auth_brand: 'none'` in
the `render()` variables. Then drop any CSS that hid `.nowo-ui-auth-panel__brand--logo`. `none` also drops the
`AuthPage::brand` text. A template overriding `page/auth.html.twig` wholesale keeps working; the new block
`nowo_ui_auth_brand` is the narrower override point.

## To 2.43.1

From **2.43.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

Target 2.43.1. From **2.43.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

Nothing to do. The `visible-when` peer now chains rules: a row whose controlling field is inside a hidden row is hidden
too. A form that relied on such a row staying visible (a dependent of a hidden provider row) should give the row its
own rule or move the controlling field out of the dependent row. The server side (InstanceSettings / FormKit) decides
what is saved; hidden inputs are still submitted.

## To 2.43.0

From **2.42.1**:

```bash
composer update nowo-tech/ui-kit-bundle
```

Target 2.43.0. From **2.42.1**:

```bash
composer update nowo-tech/ui-kit-bundle
```

Nothing to do; the default markup is unchanged. New and opt-in: the image crop step for file inputs
(`js/nowo-ui-image-crop.js`, the FileType option `nowo_ui_image_crop`, the Twig function `nowo_ui_image_crop_attrs()`,
`ImageCrop::attributes()`; `format: auto` by default, optional `max_bytes`), see [USAGE](USAGE.md#image-crop). Accept
`image/webp`, `image/png` and `image/jpeg` where a cropped input is validated: `auto` picks among them per engine.
Cancel (Escape, close) puts back the input's previous file list and dispatches `input` / `change` only if it then
differs, so it fires nothing on an empty input. Set `max_bytes` about 5 % under the server limit, and keep the server's
size and pixel limits. New CSS rules match only `.nowo-ui-image-crop*`; new
translation keys `image_crop.*`. A page that opts in and sends a CSP needs `img-src blob:` for the `preview` image, and
for the `<img>` fallback of browsers whose `createImageBitmap` does not take the orientation option.

## To 2.42.1

From **2.42.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

Target 2.42.1. From **2.42.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

Nothing to do when you never pass `class` inside an attribute map; that markup is unchanged.

- **`class` in `attr` (and the other attribute maps) now applies:** a `class` key in a partial's `attr`, `toggle_attr`,
  `dialog_attr`, `title_attr`, `body_attr`, item / option / panel `attr`, or in the `attributes` of a View model
  (`Action`, `Stat`, `DetailItem`, `PageStatus`, `Table`, the scaffold pages) used to print a second `class` attribute
  that browsers ignore; it is now appended to the element's own classes (full list in the CHANGELOG). A host that
  worked around it — styling another selector (a wrapper, a `data-*` attribute, the slot class), or adding the class
  through the theme slots instead — now also gets that class on the element: check that its rules do not now apply
  twice or clash, and drop the workaround if you like. A class that was never meant to apply (dead code in an `attr`
  hash) now does: remove it.

## To 2.42.0

From **2.41.1**:

```bash
composer update nowo-tech/ui-kit-bundle
```

Target 2.42.0. From **2.41.1**:

```bash
composer update nowo-tech/ui-kit-bundle
```

Nothing to do; the default markup is unchanged.

- **Edge tabs launcher:** a tab with `aria-expanded="true"` or `data-nowo-ui-edge-tab-pinned` (partial option
  `pinned: true`) is no longer folded: it stays at its own `top` while the launcher is folded. A host that relied on the
  fold hiding an expanded tab must set `aria-expanded="false"` on it (or close its panel) first. Drop any host override
  that forced such a tab visible.
- **Listings:** `ListingField` takes `phone: 'primary'|'meta'|'hide'` (like `Column`); `listing_head` / `listing_cells`
  then print `data-nowo-ui-phone`. Host head / cell templates that print their own cells can use `column.phone` /
  `lead.phone`.

## To 2.41.1

From **2.41.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

Target 2.41.1. Nothing to do. With the opt-in edge tabs launcher: focus returns to the launcher after a dialog opened
from a folded tab closes; the launcher gets `aria-controls` (tabs without an id get `nowo-ui-edge-tab-<n>` when the
fold opens); a launcher with the `hidden` attribute no longer folds the tabs. Do not hide the launcher with CSS where
its `when` applies (the tabs would be folded behind an invisible button).

## To 2.41.0

From **2.40.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

Target 2.41.0 (phone mode, Beacon mobile UX audit 2026-11-09). From **2.40.0**: `composer update nowo-tech/ui-kit-bundle`.

**Markup:** unchanged for pages that use none of the new options. New, opt-in: `data-nowo-ui-phone` on list and
`table` cells only for a `Column` with `phone`; `data-responsive-table-phone-layout-value` / `data-rt-overflow-mode` on
the `responsive_table` root only with `phone_layout: 'cards'` / `overflow: 'break'`; the `edge_tabs_launcher` and
`guest_header` partials only where you include them (the guest layout's new block `nowo_ui_guest_header` is empty
unless `nowo_ui_guest_header` is set). A host override of `layout/guest.html.twig` keeps working without the block.

**Visual changes without any option (CSS only):**

- **Kit selects** (`select.nowo-ui-input`, the pagination per-page select): `appearance: none`, line-height 1.25,
  2rem on the end side for a chevron drawn with two gradients in `currentColor`. If your unlayered CSS sets the
  `background` shorthand on those selects the chevron disappears: use `background-color`. Bootstrap `.form-select`
  keeps its own chevron. To give your own selects the same geometry (MUX-40, WebKit cut the text of fixed-height
  selects), add the class `nowo-ui-select` — with FormKit, `field_types.choice.attr.class` — and drop your own
  `height` / block padding / `appearance` rules for them: unlayered host rules win over the kit's layer.
- **Responsive table** (`responsive_table`): when the required columns do not fit, the table scrolls sideways instead
  of breaking words anywhere. Pass `overflow: 'break'` to keep the 2.40 behaviour.
- **Touch screens** (`pointer: coarse`): icon buttons, tabs, pagination links, sort headers, row detail buttons and
  the burger are at least 44px tall (`--nowo-ui-control-size-touch`; `0px` opts out). Rows with sort headers are
  taller there.
- **Phones and touch screens**: badges and the kit's small meta labels are at least `--nowo-ui-font-size-min` (12px).
- **iOS**: kit fields (`.nowo-ui-input`, `.nowo-ui-select`, the pagination select) are at least 16px.

**Adopting the phone mode (Beacon):**

1. Edge tabs (MUX-01): add `edge-tabs` to `script_names` and render `{{ include(nowo_ui_partial('edge_tabs_launcher'), {gutter: true}) }}`
   once in the layout. Your own edge tabs that are not `partials/_edge_tab` need the class `nowo-ui-edge-tab__link`
   (and `data-nowo-ui-edge-tab-slot` on a `.nowo-ui-edge-tab` wrapper) to fold with them. Beacon can then drop
   `assets/lib/edge_tabs.ts`, the `edge-tabs-handle` button and its styles.
2. Listings (MUX-20 / 22): pass `phone_layout: 'cards'` to the `responsive_table` embed (Beacon:
   `shared/_listing_table.html.twig`) and print `data-nowo-ui-phone` on the header cells of the columns that lead
   (`primary`), sit under the title (`meta`) or stay out on phones (`hide`).
3. Selects (MUX-40): see above.
4. Public pages (MUX-150): set `nowo_ui_guest_header` (e.g. `{home_href: path('app_home'), sign_in_href:
   path('app_login'), show_sign_in: not app.user}`) in the guest layout bridge, or include the `guest_header` partial
   in your own public layout.

## To 2.40.0

From **2.39.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

### To 2.40.0 (brand contract, logos)

Nothing to do: without a `BrandProviderInterface` service and without logos in your `Appearance`, every page renders
the 2.39 markup and the container is the 2.39 one.

- **You have a `nowo-tech/brand-contracts` brand provider** (your own, or InstanceSettings' brand section) and
  `appearance.enabled: true` with `provider: null`: the brand now drives the appearance name, eyebrow, colours and
  logos. Set `appearance.brand: off` to keep the `defaults`. A host `appearance.provider` always wins.
- **To show logos from your own provider** (Beacon B1): pass `logos: new AppearanceLogos(lightSrc, darkSrc, markSrc,
  faviconSrc, appleTouchSrc, wordmark)` to the `Appearance` you return. Unsafe URLs are dropped. Check host CSS that
  styles `.nowo-ui-aside-brand__name` or the auth panel brand: they now hold `<img>`s when there is a lockup.
- **Favicon and theme-color from the appearance**: replace your `<link rel="icon">` / `meta theme-color` lines with
  `{{ nowo_ui_appearance_head() }}` in your layout, or set `appearance.head_links: true` for the kit layouts (then
  remove your own, or the page has two).
- A provider that throws no longer fails the page: `nowo_ui_appearance()`, the token style and `nowo_ui_tokens()` log a warning and use `appearance.defaults`. Watch the log if you relied on the exception.
- A bridge that takes the provider over reads `%nowo_ui_kit.appearance.provider_is_default%` and re-aliases
  `nowo_ui_kit.appearance.provider` only when it is `true`.
- A host override of `shell/_brand_parts.html.twig`, `page/auth.html.twig`, `layout/guest.html.twig` or
  `error/layout.html.twig` keeps working but does not show logos; new blocks: `nowo_ui_guest_brand`,
  `nowo_ui_error_brand`.

## To 2.39.0

Nothing to do: the default presentation (`standard`) and `compact` render the same markup. To drop a host stylesheet
that hid the intro or the title of UiKit page headers from a preference, set the request attribute
`_nowo_ui_header_presentation` to `inline`, `no_intro`, `no_title` or `no_header` instead (keep `compact` when the
compact header is on). A host `page_header` override now also receives these values in `presentation`, and
`title_hidden: true` for `no_title` / `no_header` — check overrides that treat any `title_hidden` as compact.

## To 2.38.0

From **2.37.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

**Visible change: opening and closing now animate.** Markup is unchanged. The kit's own closes now wait for the fade: `dialog.open` turns false, focus returns and the `close` event fires up to 150 ms later (80 ms under reduced motion). A test reading those right after a click should wait for them, as Playwright's `expect` does, or set the four duration tokens to `0ms`, which also turns the effect off for users and makes it all happen at once ([THEMING](THEMING.md#motion)). Sizes read during the first 200 ms of opening a dialog include its `0.98` scale.

During a dialog's fade, up to 150 ms, the page is still inert behind it: a click on the page is lost, and a host's `.focus()` right after a kit close is lost too, because focus then returns to the opener. Move focus in a `close` listener instead. The closing modal dialog takes no keys. It is also `inert`, so Enter right after Escape submits nothing. Turbo: fades end on `turbo:before-cache`, so a snapshot holds no half-closed surface.

## To 2.37.0

From **2.36.1**:

```bash
composer update nowo-tech/ui-kit-bundle
```

**Template contract:** additive. New partials `emoji_picker` and `show_more`, ten new slots, new opt-in scripts `js/nowo-ui-emoji-picker.js` and `js/nowo-ui-show-more.js`, new CSS rules that match only the new classes and attributes, and one more form theme in `twig.form_themes`, which defines only `nowo_ui_emoji_picker_*` blocks. Pages that do not use them print the same markup. A fragment's `[data-nowo-ui-dialog-back]` only moves if a fragment has the attribute.

## To 2.36.1

From **2.36.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

**`list-pagination` and `auto-refresh`, and fetched dialogs in Safari:** on a page whose CSP forbids `style` attributes, a `style=` in a fetched row or region is now
blocked in those browsers too, as it always was in Firefox and for the first page. If such a row looked right only because of this,
move the style to a class. Pages without such a policy see no change.

**Fetched dialogs:** content now enters the page's document just before insertion. An image starts loading at that point, and a custom element in the fragment upgrades there: its constructor runs before it is connected and without its `style` attribute, which arrives afterwards. Code in `connectedCallback` sees no change.

## To 2.36.0

From **2.35.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

**Template contract:** additive. New opt-in script `js/nowo-ui-sortable.js` and new CSS rules that match only
`data-nowo-ui-sortable*` attributes and `nowo-ui-sortable*` classes. Pages that do not use them print the same markup,
and `nowo_ui_script_names()` is unchanged. To use it, see [USAGE](USAGE.md#sortable). A page that uses it must offer a
way to move that does not need dragging (WCAG 2.5.7), and should be checked on real phones with the checklist there.

**Not run on a real device.** Touch was tested only by emulation in Chromium, and this release is opt-in on that basis. On touch screens, use handles and keep a route that needs no drag until the checklist in USAGE has been run on your devices.

## To 2.35.0

From **2.34.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

Nothing to do unless you opt in. To set one icon per action, add `nowo_ui_kit.action_icons` (and `action_variants` if your
standard differs from the kit defaults): see [ROW_ACTIONS.md](ROW_ACTIONS.md#one-icon-per-action).

- Setting a kind in `action_icons` also draws its icon on toolbar `Action`s without one and in menu items: check those
  places. Hosts that use `row_actions_display: icon_text` should set it together with `action_icons`, not before, or kit
  kinds draw their default (`bi:*` under `ux_icon`) until then.
- Copy and Show / Hide buttons with an icon now keep it. Hosts that re-add the icon by hand after these controllers run can
  drop that code. Mark a host label with `data-nowo-ui-label` if the button has several text nodes. With `clearOnHide`, a
  `temporary-reveal` toggle keeps only its icon and label after the clear.
- Under `icon_set: ux_icon`, import the icons you name: `bin/console ux:icons:import tabler:trash …`. `ux:icons:lock` does
  **not** see names written only in `action_icons`. A wrong or missing name throws `IconNotFoundException` (a 500 on every
  page with that kind, chrome included) unless `ux_icons.ignore_not_found` is on, which prints nothing and logs a warning;
  with `on_demand` on, it also calls Iconify on every render. Render each mapped kind in one smoke test.
- A free `_icon` name that equals a new kind (`refresh`, `archive`, `pause`, `resume`, `download`, `import`, `send`, `reset`,
  `move`, `hide`, `run`, `stop`, ...) now draws that kind's default. Hosts that replace `components/_icon.html.twig` keep
  their template and should add the new kinds and read `nowo_ui_kit_action_icons`.

## To 2.34.0

From **2.33.1**:

```bash
composer update nowo-tech/ui-kit-bundle
```

No markup or configuration change by default (the BC fixtures still match); every addition is opt-in. Details in
[USAGE](USAGE.md#small-element-options-234).

### Template contract

- New options of the partials: `table` (`foot_html`, `foot_attr`, block `nowo_ui_table_foot`), `tree` (`node.link_attr`,
  `node.item_attr`, `leading_template`), `dialog` (`footer_attr`, `header_attr`, `back_href`, `back_label`),
  `remote_form_dialog` (`placement`), `progress` (`value`, `max`, `label_visible`, `meter_attr`). New list scaffold block
  `nowo_ui_list_foot`. New slots `table_foot` and `dialog_back`.
- **A host that replaced one of these partials** keeps working and ignores the new options until it adds them. A replaced
  `table` partial does not print `Table::$rowAttributes` or the foot.
- **A partial included without `only` inherits its context.** `value` and `max` are both needed, and `percent` wins, so a
  lone `value` in scope changes nothing. A page that has **both** `value` and `max` in scope and includes `progress` with no
  `percent` and without `only` now gets a determinate meter: pass `indeterminate: true`, or include with `only`. Besides
  `value` + `max`, the new names `back_href`, `back_label`, `header_attr`, `footer_attr`, `foot_html`, `foot_attr`,
  `meter_attr`, `label_visible` and `leading_template`, and `placement` on `remote_form_dialog`, are picked up from the
  including page. If a page already uses one of them for something else, include with `only`.

The new `*_attr` options are stricter than `attr`: `on*`, `style` and `srcdoc` throw, and a value that runs script is dropped. See
[SECURITY](SECURITY.md).

### Output that changes, for unsafe values only

- **`tree`:** a `node.href` with the scheme `javascript:`, `vbscript:`, `data:` or `blob:` now prints `href="#"`.
- **`back_link` and `View\BackLink`:** the same schemes now print no link at all.

Every other value prints exactly as before: paths, `http`, `https`, `mailto`, `tel`, `sms`, `ftp`, app schemes, `//host`, an
empty value. These two places check less than `nowo_ui_safe_href()`, so that no working link disappears. Neither checks the
origin: validate a value taken from the request (`?back=`, the referer).

## To 2.33.1

From **2.33.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

Security fixes, no markup or configuration change. Three behaviours change, only for hosts in these cases:

- **`auto-refresh` peer:**
  - A `url` value on another origin, or a polled URL that redirects there, stops working: the view stays as it was. Serve
    it from the same origin. There is no option to allow another origin.
  - Refreshed regions go through the fragment filter, so after the first refresh they lose inline `on*` handlers,
    `<script>` (also `type="application/json"` data blocks), `<object>`, `<embed>`, `<base>`, `meta[http-equiv]`,
    `iframe[srcdoc]`, non-http(s) iframes and `javascript:` URLs. Move handlers to Stimulus actions, and data blocks to
    `data-*` attributes or outside the region.
- **`list-pagination` peer:** appended rows, confirm dialogs and pager links also lose `<object>`, `<embed>`, `<base>`,
  `meta[http-equiv]`, non-http(s) iframes and SVG animations of `href`, and `on*` and `<script>` inside `<template>`
  content. Kit rows have none of them. `sanitizeImported()` now returns a boolean; code that ignores it still works unless
  the root element itself is dropped.
- **Remote form dialogs:** a hand-written form with a control named `action`, `method`, `enctype`,
  `hasAttribute` or `getAttribute` now posts through the dialog like any other form, instead of a full-page native POST.
  If the host relied on that, add `data-nowo-ui-remote-form-native` to the form. Symfony named forms (`form[action]`) are
  not affected.

Hosts that copied a peer file alone must also copy `src/nowo-ui-fragment-filter.ts`; see
[STIMULUS.md](STIMULUS.md#auto-refresh-stimulus-peer-only). Re-exporting from `vendor/` needs nothing.

## To 2.33.0

From **2.32.x**: `composer update nowo-tech/ui-kit-bundle`. No markup change by default (the BC fixtures still
match); every addition is opt-in:

- **Multi-step remote form dialogs:** answer a step with `RemoteDialogResponder::step()` / `stepToRoute()`
  (`204` + `X-Nowo-Dialog-Location`), or list redirect-only routes in `nowo_ui_kit.remote_dialog.step_routes`; tune
  per redirect with a `RemoteDialogRedirectEvent` listener. See [USAGE](USAGE.md#multi-step-flows-233).
- **Own header names:** `nowo_ui_kit.remote_dialog.request_header` / `redirect_header` / `location_header`. A host
  with its own copy of the dialog (e.g. Symfony Beacon's `remote_form_dialog_controller.ts` with `X-Beacon-*`) sets
  the three names, re-exports the kit peer (`export { default } from '…/vendor/nowo-tech/ui-kit-bundle/src/Resources/assets/stimulus-peers/remote_form_dialog_controller'`)
  and deletes its copy; its redirect → `204` listener reduces to `step_routes` plus, if needed, a
  `RemoteDialogRedirectEvent` listener for route-specific answers.
- **Native `<dialog>` modals** in `nowo-ui-modal.js`: a host bridge that called `showModal()` / `close()` on
  `.nowo-ui-modal-open` changes, re-bound triggers or portaled the dialogs can go.
- **Listing customizer scopes:** `scopes` / `scope` on the partial (or the peer values) replace a host controller that
  switched between personal and shared layouts. The request body of a scoped save gains `scope` and the scope
  `params`.
- **Tokens:** `--nowo-ui-row-actions-gap`, `--nowo-ui-row-action-size`, `--nowo-ui-pagination-gap`, and the
  `nowo-ui-morph-swap` classes replace host `!important` rules for row action / pagination density and morph swaps.
- **`release_check.enabled: '%env(bool:…)%'`** (or a parameter) now works: a host that redefined
  `nowo_ui_kit.release_update_checker` to pass its own `enabled` flag can drop the redefinition.
- **Behaviour note:** the peer and the IIFE driver now ignore header names that are not header tokens (letters,
  digits, `-`) and use the defaults instead.

**Security hardening (audit Appendix GT).** Normal server fragments are unaffected. These cases change:

- **Plain `data-nowo-ui-dialog-src`:** the answer must be a `text/html` fragment (or empty). A whole document
  (`<!doctype` / `<html` in the first 1024 characters), `text/plain`, JSON or `application/xhtml+xml` is no longer
  inserted: the dialog closes and the opener's link is followed, or, without a link, the body stays as it was. Answer
  with a fragment, as the remote form dialog already requires. Inline `on*` handlers, `<script>`, `<base>`, `<object>`,
  `<embed>`, `iframe[srcdoc]` and `meta[http-equiv]` in that answer are now removed: use delegated listeners or Stimulus.
  A `src` that redirects to another origin, or a `blob:` `src`, now fails the same way.
- **Both dialog paths:** an `<iframe>` with `about:blank`, `data:` or `blob:` as `src` is removed; one without `src` stays.
  `javascript:` links and form actions lose the attribute. `mailto:`, `tel:` and `data:` image links stay.
- **`remote_dialog.*_header`:** a standard HTTP name now fails at compile time; pick a name of your own (`X-Acme-Dialog`).
- **Listing customizer:** a `save_url`, `reset_url` or `token_url` on another origin, or one that redirects to another
  origin, now reports the save error. Such a setup never sent cookies (`credentials: 'same-origin'`). Serve those
  endpoints from the page's origin. **Authorise each scope key on the server** (USAGE "Scopes").
- **CSP:** the filter is defence in depth, and `script-src-attr 'none'` alone does not stop `javascript:` URLs. Set
  `script-src` without `'unsafe-inline'`, plus the directives listed in [USAGE](USAGE.md#remote-form-dialog-228)
  "Fragment trust".

## To 2.32.0

**2.32.0** (minor), from **2.31.x**: `composer update nowo-tech/ui-kit-bundle`. No markup change by default: the app
shell renders byte-identical to 2.31 (`below-header`; the 2.26 shell fixtures still match). New, opt-in:

- **Full-height sidebar layout:** `nowo_ui_kit.shell.sidebar_layout: full-height`, or per request the option
  `sidebar_layout` / the request attribute `_nowo_ui_sidebar_layout` (e.g. from a user preference). See
  [USAGE](USAGE.md#full-height-sidebar-layout-232).
- **Brand from config:** `nowo_ui_kit.shell.brand.{name, href, icon_src}` (validated at compile time: `href`
  relative / http / https / mailto, `icon_src` relative / http / https), or the options `aside_brand_html`,
  `brand_icon_html` / `brand_icon_src`, `brand_name`, `brand_href`. The `*_html` options — like the existing
  `brand_html` / `aside_html` — are trusted HTML printed raw: never pass user or tenant input (uploaded logos go to
  `brand_icon_src`, names to `brand_name`).
- **Hover-expanded rail:** `nowo_ui_kit.shell.hover_expand: true` (or the option `hover_expand`) with `rail_mode`.

Hosts that built this layout themselves (e.g. Symfony Beacon's `_sidebar-layout.scss` and the brand + second burger
inside `aside_html`) can drop the extra markup: pass `sidebar_layout` (or set the request attribute) and the brand as
`aside_brand_html` / `brand_*`; the kit prints the aside head with the burger. With `kit_styles: true` the kit CSS does
the geometry (header / footer offset, burger spot, brand rows, name hidden in the rail, peek over the header); with
`kit_styles: false` the host keeps only its geometry rules, keyed on `[data-nowo-ui-sidebar-layout='full-height']` and
the `app_aside_head` / `app_aside_brand` slot classes, and no longer needs a `position: fixed` burger. A fixed footer
follows the aside with `inset-inline-start: var(--nowo-ui-shell-inset-start)`.

Template overrides of `shell/_open.html.twig` must add the aside head to support the new layout; overrides of
`shell/_burger.html.twig` are rendered twice in `full-height` (header and aside head).

## To 2.31.0

**2.31.0** (minor), from **2.30.x**: `composer update nowo-tech/ui-kit-bundle`. No markup change (2.27 – 2.30
fixtures byte-identical), but a **visual default change** (dialog rule v2, owner decision D-20261105-54):

- **Dialogs are as tall as their content**, capped at `min(--nowo-dialog-height-md | -wide, 100dvh - 2rem)`; only the
  body scrolls, header and footer stay. 2.29 / 2.30 gave a dialog with a field, list, table or fold the size's
  height (36rem / 52rem) even when its content was shorter. Applies to the `dialog` partial (centred), the
  `confirm_dialog` anatomy, the `remote_form_dialog` (also on phones: the 16 px gutter / `--nowo-ui-remote-dialog-phone-inset`
  is kept, the height follows the content) and the row detail dialog. To keep the 2.29 / 2.30 height:

  ```yaml
  nowo_ui_kit:
      theme:
          dialog:
              height: size   # default: content
  ```

  (or `:root { --nowo-ui-dialog-fill: 1; }` in a host stylesheet when the layout does not print the theme tokens).
- **Host overrides that only made the kit dialogs content-height can go** — e.g. `height: fit-content` /
  `height: auto` + `max-height: var(--nowo-dialog-height-*)` on `.nowo-ui-dialog`, `.nowo-ui-confirm-dialog--anatomy`
  or `.nowo-ui-row-detail__panel`.
- **Confirmations (`View\Confirm`, partial `confirm`) and dialogs have tinted chrome**: header (title, ×) with a
  divider, body (message, type-to-confirm) that alone scrolls, tinted footer (Cancel, one primary). CSS only — the
  `nowo-ui-confirm__panel` / `__header` / `__title` / `__body` / `__message` / `__expect` / `__footer` / `__close`
  classes, ids, `data-nowo-confirm-*` hooks and CSRF forms are unchanged, so host rules on them keep matching. If you
  styled `.nowo-ui-confirm__header` / `__footer` (or `.nowo-ui-dialog__header` / `__footer`) yourself, check the new
  `background` / `border-bottom`: set `--nowo-ui-dialog-chrome-bg` (e.g. `transparent` for the 2.30 look) instead of
  overriding them. A bundle override of the `confirm` partial that only rebuilt this anatomy (WikiBundle
  `manage/_confirm_dialog.html.twig`) can go.
- **The JS confirm (`askConfirm`, `confirm-submit` in dialog mode) has a close button (×)** after the title, which
  cancels. Print its accessible name once on `<html data-confirm-close="{{ 'action.close'|trans({}, 'NowoUiKitBundle') }}">`
  (English "Close" otherwise); turn it off with `dismissible: false` or `<html data-confirm-dismissible="false">` (only `"false"` or `"0"`; any other
  value keeps it). A
  host class map (`classes`) can add `close: '…'` (otherwise the × has the kit class `nowo-ui-confirm__close`).

## To 2.30.0

**2.30.0** (minor), from **2.29.x**: `composer update nowo-tech/ui-kit-bundle`. No breaking change: without
`theme.pages.list.filters` (and the new `ListPage` arguments) list pages render byte-identical to 2.29.

**Drop a `list_filters` partial override** that only copied the kit field loop to add a fold toggle, icon buttons or
a grid: configure them instead ([USAGE](USAGE.md#list-scaffold-filter-options-230)), e.g.

```yaml
nowo_ui_kit:
    theme:
        pages:
            list:
                filters:
                    display: icon
                    submit_icon: 'tabler:filter'
                    clear_icon: 'tabler:filter-off'
                    submit_class: 'btn-primary btn-icon issue-filters__submit'
                    clear_class: 'btn-ghost btn-icon issue-filters__clear'
                    grid: 'repeat(auto-fill, minmax(min(100%, 13rem), 1fr))'
                    fold: { enabled: true, cookie: beacon_filters_collapsed, testids: true }
```

Then remove `theme.partials.list_filters`. Notes:

- The fold toggle needs the `filters-collapse` Stimulus peer (already registered by hosts that use
  `partials/_filters_collapse.html.twig`). Keep the cookie name of hand-written cards so folded pages stay folded.
- With `display` set, the plain clear link (`ListPage::filtersClearHref`) follows it (2.29: always text).
- The custom `grid` track list is a token: the host layout must print `nowo_ui_tokens()` (the kit layouts do).
- Override `@NowoUiKitBundle/partials/_action.html.twig`? It now reads the optional `toolbar_class`.
- `theme.tokens` / `tokens_dark` values (host and bundle) may no longer contain `/*` or `*/` (they opened a CSS comment
  in the token stylesheet); such a value fails at container compile time.
- The `filters-collapse` fold cookie keeps the 50 most recently folded pages.

## To 2.29.1

From **2.29.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

No configuration or template contract change.

- `.nowo-ui-input--wide` / `.nowo-ui-input--full` are now `box-sizing: border-box`. Hosts with a global border-box
  reset (Bootstrap, Tailwind) see no change; others get full-width fields that no longer overflow their container by
  their padding and border.
- A remote-form fragment form that is re-identified keeps its original id in `data-nowo-ui-form-id`: use
  `[data-nowo-ui-form-id="…"]` instead of `#…` for host CSS / scripts / tests that must match it inside the dialog.
- `js/nowo-ui-scroll-region.js` syncs only the regions a mutation or resize concerns. A host that relied on any DOM
  mutation re-syncing every region can call `schedule()` (no argument) for a full pass.
- Nest an anatomy `confirm_dialog` inside another with `only` (or `anatomy: false`), see
  [USAGE](USAGE.md#confirm-dialog-26).

## To 2.29.0

From **2.28.0**:

```bash
composer update nowo-tech/ui-kit-bundle
php bin/console assets:install   # nowo-ui.css, nowo-ui.unlayered.css and nowo-ui-dialog.js changed
```

Every existing option and block keeps working and renders the same markup (the 2.27 fixtures still match). The
change is **visual**: dialogs now have one of two sizes ([PAGE_CONTRACT](PAGE_CONTRACT.md#dialog-sizes-and-anatomy-229)).

| Dialog | 2.28 | Now |
|--------|------|-----|
| `dialog` (default / `sm`) | `min(32rem, …)` / `min(22rem, …)` wide, content height | medium: `min(40rem, 100vw − 2rem)` × `min(36rem, 100dvh − 2rem)` |
| `dialog` `lg` / `xl` | `48rem` / `64rem` wide, content height | wide: `min(56rem, 100vw − 2rem)` × `min(52rem, 100dvh − 2rem)` |
| `remote_form_dialog` (`lg`) | `48rem`, full screen on phones | wide; on phones the screen width with a 16 px gutter |
| `confirm_dialog` (default / `--sm`, `--lg` / `--xl`) | `32rem` / `22rem`, `48rem` / `64rem` | medium width / wide width; with a field, list, table or fold at least the size's height |
| `confirm` (View\Confirm, `sm` / default / `lg`) | `22rem` / `28rem` / `40rem` | medium width, natural height |
| row detail dialog | `40rem`, content height | medium width and height |

- **Height.** A centred `dialog` (not a side panel) is a flex column of the size's height: header and footer stay,
  only `.nowo-ui-dialog__body` scrolls. A plain yes / no (no `input` other than hidden, `select`, `textarea`, `table`,
  `ul`, `ol` or `details`) keeps its natural height. If you styled `.nowo-ui-dialog` as `display: block` or scrolled
  the whole dialog, drop that.
- **Old widths.** To keep a size of your own, set the tokens (all dialogs) or `--nowo-ui-dialog-w` /
  `--nowo-ui-dialog-h` on one dialog; `--nowo-ui-confirm-width` still sets the `confirm` width.
- **Remote form dialog.** The fragment's `.nowo-ui-form__actions` (or `[data-nowo-ui-dialog-actions]`) move into the
  dialog footer and get `form="<form id>"` (an id is generated for an anonymous form, and for a form whose id another
  element of the page already holds). A fragment script that looked up its buttons inside the form should use
  `form.elements`. The moved row also **leaves the scope of anything attached to the form element**: a Stimulus
  controller on the `<form>` (its targets and `data-action` on the buttons) and listeners delegated from the form no
  longer see the buttons (`submit` still fires on the form). Put `data-nowo-ui-dialog-keep-actions` on such a form to
  keep its actions in place, or move the controller to an element that contains the whole dialog. Full screen on
  phones again: `--nowo-ui-remote-dialog-phone-inset: 0`.
- **`confirm_dialog` is unchanged** unless you pass `anatomy: true`: a `title`, `status` or `size` in the context
  (an embed without `only` sees the whole parent context) changes nothing, and no `aria-labelledby` is added.
- **`status` of the `dialog` partial.** Only a `View\PageStatus` or a hash with a `label` draws a badge; any other
  value (e.g. a `status` string of the page, inherited by an `include` / `embed` with context) is ignored. A hash
  tone outside `success | danger | warning | neutral | info` renders `neutral`.

Optional: move free `confirm_dialog` panels to the anatomy (`anatomy: true`, `title`, `body` / `footer` blocks — the
`body` block defaults to your `form` block) so the footer stays outside the scrolling body, and use `size: 'wide'`
for tables, two-column forms and guides.

## To 2.28.0

From **2.27.2**:

```bash
composer update nowo-tech/ui-kit-bundle
php bin/console assets:install   # new js/nowo-ui-overlay.js; nowo-ui-dialog.js, nowo-ui-side-panel.js, nowo-ui-popover.js and nowo-ui.css changed
```

Additive in the markup: without the new options the `menu`, `dialog` and side panel partials and the `_scripts`
output render as in 2.27.2, byte for byte. Two runtime behaviour changes:

- **Side panel drawers are modal for the whole shell.** While a panel is a drawer (overlay layout, or ≤ 767 px), the
  shell header (`[data-nowo-ui-shell] > header`) and aside (`[data-nowo-ui-aside]`) are `inert` as well as the main
  column. Host chrome outside the kit shell can opt in with
  `data-nowo-ui-overlay-region`. Tests that click the header or sidebar while a drawer is open must close the drawer
  first. A backdrop click still closes the drawer; `backdrop_close: false` keeps it open.
- **Overlay events.** Every dialog opened by `nowo-ui-dialog.js` and every side panel drawer dispatches
  `nowo:overlay-open` / `nowo:overlay-close` on `document` and sets `<html data-nowo-overlay="<depth>">`. ChatKitBundle
  1.17+ hides its dock on them. If you hid fixed footers or launchers with `:has()` rules on drawer classes, you can
  switch to `html[data-nowo-overlay] …`.

Optional:

- **Remote form dialog** ([USAGE](USAGE.md#remote-form-dialog-228)): replace a host copy (e.g. a `remote-form-dialog`
  Stimulus controller) with UiKit's peer or the IIFE mode, use the `remote_form_dialog` partial, answer dialog requests
  with `RemoteDialogResponder` (`X-Nowo-Dialog` / `X-Nowo-Redirect`), or set
  `nowo_ui_kit.remote_dialog.convert_redirects: true`.
- **Host drawers**: call `window.NowoUiOverlay.acquire(drawer, {kind: 'drawer'})` / `handle.release()` instead of
  toggling `inert` on your shell yourself.
- **Layers**: map your z-index scale once with `--nowo-ui-z-overlay`, `--nowo-ui-z-modal`, `--nowo-ui-z-popover`,
  `--nowo-ui-z-toast`, `--nowo-ui-z-loader` ([THEMING](THEMING.md#layers-public-api-228)).
- **Menus**: `nowo_ui_kit.theme.menu_semantics: menu` for action menus (APG menu button), `disclosure` for link lists.

## To 2.27.2

From **2.27.1**:

```bash
composer update nowo-tech/ui-kit-bundle
```

## To 2.27.1

From **2.27.0**:

```bash
composer update nowo-tech/ui-kit-bundle
php bin/console assets:install   # nowo-ui.css changed
```

- **Side panel drawer height:** the overlay panel and the phone drawer now use `height: 100dvh` (fallback `100vh`)
  instead of `100%`, and the body's bottom padding becomes `calc(1rem + env(safe-area-inset-bottom, 0px))`. Host CSS
  that set the drawer's `height` / `bottom` itself should check the result; for the safe-area padding to count, the
  viewport meta needs `viewport-fit=cover`. Hide fixed footers and floating launchers while a drawer is open (see
  [USAGE](USAGE.md#side-panel-and-drawer-225)).
- **`_menu` link items** no longer print `href`, `style` or `ping` from `attr` (any case). Put the link target in the
  item's `href`, styles in CSS.

## To 2.27.0

From **2.26.0**:

```bash
composer update nowo-tech/ui-kit-bundle
php bin/console assets:install   # new js/nowo-ui-header-crumbs.js, new rules in nowo-ui.css
```

Additive and opt-in (the compact header). Pages that pass none of the new options render as in 2.26.0, byte for byte:
the shells without `header_context`, the page header without `presentation` (and with config and request attribute
left at `standard`), the split header actions, `_menu` hash items that have an `href`, and the `_scripts` output.

To offer a compact header (see [USAGE](USAGE.md#compact-header-227)):

- set the request attribute `_nowo_ui_header_presentation` (`HeaderPresentation::ATTRIBUTE`) per request, for example
  from the user's preference in a `kernel.request` listener, or `nowo_ui_kit.header.presentation: compact` for every
  page;
- fill the shell's `header_context` with the `header_context` partial when `nowo_ui_header_presentation() == 'compact'`,
  and stop printing your own breadcrumb above the page then, so the page keeps exactly one breadcrumb `nav`;
- add `header-crumbs` to `script_names` (`nowo_ui_script_names()|merge(['header-crumbs'])`) for the "…" collapse.

Points to check:

- **Host `page_header` overrides** must honour `title_hidden` (visually hide the `h1`, keep it in the DOM) to support the
  compact presentation; an override written before 2.27 ignores it and keeps showing its title. They also receive
  `presentation`, and 1.x overrides get `intro: null` in compact.
- **Spacing utilities on the `page_header` slot** (for example `mb-6`) beat the kit's reset of an empty compact header
  (`[data-nowo-ui-page-header-empty]`, in `@layer nowo-ui`). Add one rule of your own:
  `[data-nowo-ui-page-header-empty] { margin-block-end: 0; }`.
- **`nowo_ui_kit.header.compact_actions: bar`** removes `header.actions` from the page header in the compact
  presentation only (`extra_actions`, e.g. FormPage secondary buttons, stay); pass them to the bar
  (`header_context` → `actions`). Pages whose actions sit in the list filter row
  (`ListPage::headerActionsInFilters`) should pass no `actions` to the bar.
- **`_menu` hash items without `href`** used to print `<a href="">` (or fail under `strict_variables`); they now print
  `<button type="button" class="nowo-ui-menu__item" data-nowo-ui-menu-button>`. Give real links an `href`.
- `nowo_ui_page_header()` gained a `presentation` argument and accepts an options hash as its second argument; the
  positional `bundle` string keeps working.
- `ThemeExtension` takes a new optional `$header` constructor argument; hosts that build it by hand need no change.
- New Twig names (avoid clashes with host globals / functions of the same name): the global **`nowo_ui_header`** (the
  stateless `HeaderPresentationResolver`: `resolve()`, `isCompact()`, `compactActions()`) and the functions
  `nowo_ui_header_presentation()`, `nowo_ui_breadcrumb_kit_trail()` and **`nowo_ui_header_crumbs()`** (the compact
  trail model: `items`, `panel`, `up`, `isEmpty()`, `isCollapsible()`), and `nowo_ui_safe_href()`. Host `page_header`
  overrides that decide on their own whether to hide the title can call `nowo_ui_header.isCompact(presentation ?? null)`
  (it ignores any value that is not `standard` / `compact`) or test `title_hidden is same as(true)`; see
  [USAGE](USAGE.md#compact-header-227).
- New option names read from an inherited include context: `presentation` and `title_hidden` (the `page_header`
  partial), `header_context` (the shells). The partial ignores a `presentation` that is not `standard` / `compact` and a
  `title_hidden` that is not `true`, so an unrelated host variable with that name changes nothing; a `header_context`
  variable, however, is printed in the top bar like `header_end` — rename such a variable or include with
  `with_context = false`.
- **Popover menus with `align: 'start'`** (`_menu`, 2.4 – 2.26) now open from the toggle's start edge (the right edge in
  RTL) instead of being aligned to its end edge. Pass `align: 'end'` (the default) to keep the old placement.
- **Hash items without `href`** keep only `data-*` / `aria-*` attributes (other `attr` entries are dropped); link items
  are unchanged. Unsafe link targets (`javascript:`, `data:`, any scheme but http / https / mailto) are dropped in the
  compact header's crumbs, home link and `page_actions` items.
- The popover menu panel `id` is now escaped: only ids with characters that need escaping render differently.

## To 2.26.0

From **2.25.0** (or 2.24.x: apply [To 2.25.0](#to-2250) too, it is additive):

```bash
composer update nowo-tech/ui-kit-bundle
```

Then `php bin/console assets:install` (new `js/nowo-ui-avatar.js`, new CSS rules in `nowo-ui.css`).

Behaviour changes of `partials/_avatar.html.twig` (and the user menu / shell `avatar_src`):

- **`http:` and `data:` avatars now show the initials.** `src` goes through `AvatarUrlPolicy`: only `https://` URLs
  without userinfo and same-origin paths starting with a single `/` are rendered. `http:`, `data:` (including
  `data:image/…`), `javascript:`, `blob:`, `//host`, backslashes, quotes, `<`, `>`, backtick and control characters
  give the initials. This is a deliberate security tightening (avatar contract Q-12): serve inline or local pictures
  from a same-origin URL instead. These cases now silently show the initials too:
  - relative paths without a leading `/` (`avatars/1.png`, `./a.png`): make them root-relative;
  - URLs from an asset package with a protocol-relative or `http:` `base_urls` (`asset()` returns `//cdn…/a.png` or
    `http://cdn…/a.png`): configure the package with `https://` base URLs;
  - IPv6-literal hosts (`https://[::1]/a.png`): use a host name; port `0`, ports with a leading zero (`:0443`) and
    ports above 65535: write the port without leading zeros (or drop the default `:443`);
  - strings that are not valid UTF-8: percent-encode the path.
- **The initials are always in the markup**, under the picture, and the picture is `alt=""`. With `src` and `alt` the
  accessible name moves from the `<img alt>` to the wrapper (`role="img"` + `aria-label`), so screen readers read the
  same text and keep it when the picture fails. An avatar with `alt` (or the new `name`) and no picture is labelled
  too; pass `decorative: true` when the name is printed next to it.
- `js/nowo-ui-avatar.js` joins the default `scripts` list: layouts that print `{{ include(nowo_ui_partial('scripts')) }}`
  load it automatically; a host with a hand-written script list adds `js/nowo-ui-avatar.js` (asset package
  `nowo_ui_kit`). Without it the partial still degrades to the initials.
- The partial applies the policy with core Twig only (`constant('…AvatarUrlPolicy::PATTERN')` and `matches`), so it
  keeps working in a hand-built Twig `Environment`. The `nowo_ui_avatar_url` filter is registered by the bundle (and
  by `PageContractTestCase`) for hosts that draw their own picture.
- Overrides of `_avatar.html.twig` / `_user_menu.html.twig` keep working; compare them with the new markup.

## To 2.25.0

From **2.24.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

Additive and opt-in: the new side panel / drawer (partials `side_panel`, `side_panel_toggle`, `side_panel_container`,
slots `side_panel*`, tokens `--nowo-ui-side-panel-*`) changes no existing partial, slot default or the default
`scripts` list. To use it, load `js/nowo-ui-side-panel.js` on the page yourself (run `assets:install` after the update
so the new script is published) and see [USAGE](USAGE.md#side-panel-and-drawer-225). Hosts that already render their
own side panel with these classes (for example an interim WikiBundle partial) can switch to the partials without
markup changes.

## To 2.24.0

From **2.23.1**:

```bash
composer update nowo-tech/ui-kit-bundle
```

## To 2.23.1

From **2.23.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

## To 2.23.0

From **2.22.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

From **2.22.0** (target 2.23.0):

```bash
composer update nowo-tech/ui-kit-bundle
```

No action needed: every feature is opt-in and pages that use none of them render byte-identical to 2.22
(`OptInFeatures223BcTest`). Opt-ins: `attributes` / `valueAttributes` on `Stat`, `PageStatus` and `DetailItem`
([USAGE](USAGE.md#live-item-attributes-223)); `Pagination::withMode('infinite' | 'responsive')` with the new
`list-pagination` peer ([USAGE](USAGE.md#pagination-modes-223)); the `visible-when` peer and `Form\VisibleWhen`
([USAGE](USAGE.md#provider-dependent-fields-223)). New translation keys `pagination.load_more`, `pagination.loaded`,
`pagination.load_error` (a host override of the `NowoUiKitBundle` domain may add them).

Behaviour changes (security hardening, audit CK):

- Row actions in `native` / `dialog` confirm mode **fail closed** without the `confirm-submit` peer (not registered,
  host bundle not loaded, or a submit before Stimulus connected): `js/nowo-ui-confirm.js` now asks with
  `window.confirm(message)` and cancels the submit when declined, instead of submitting unconfirmed (the
  `console.warn` stays). Pages with the peer connected see no change.
- The `confirm-submit` peer in `dialog` mode clears its approval right after replaying the submit, so a replay that
  never reached it (another listener stopped it) no longer lets the next submit skip the dialog.
- The error page "Try again" link and auto-retry use a path-only URI: a request-target starting with `//` or `/\`
  collapses to one `/` (`ErrorPageExtension::pathOnly()`), the absolute form keeps its path and query. Ordinary
  request URIs are unchanged.

## To 2.22.0

From **2.21.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

No action needed. Optional: tune `nowo_ui_kit.release_check.timeout` / `releases_timeout` (defaults 5 s / 8 s, as before). Keep importing `@NowoUiKitBundle/Resources/config/routes/release_check.yaml`; it now loads the `#[Route]` of `ReleaseStatusController` with the same name and path. Only code that read the route's `_controller` default (`nowo_ui_kit.release_status_controller`) sees the class name `Nowo\UiKitBundle\Release\ReleaseStatusController` instead; both resolve to the same service.

Row actions: 1.x row-action POST hashes with `confirm_message` render exactly as in 2.21. To drop the inline
`onsubmit` handler (strict CSP), register the `confirm-submit` Stimulus peer and set `nowo_ui_kit.row_actions_confirm:
native` (or `dialog`), or pass `confirm_mode` to a single `_row_actions` include. See
[ROW_ACTIONS.md](ROW_ACTIONS.md#confirm-contract-for-post-hashes-222).

If you opt in to `native` / `dialog` ([CONFIGURATION](CONFIGURATION.md#row-actions-confirm-222)):

- Register the `confirm-submit` peer on every page with row actions first: without it the forms **submit with no
  confirmation**. `js/nowo-ui-confirm.js` logs a `console.warn` the first time such a form submits with no peer. (2.23: it also falls back to `window.confirm()`.)
- A host `attr.onsubmit` on a POST hash is **no longer dropped** in these modes (with `inline` the kit's handler wins
  and drops it): it is rendered and runs before the peer, so remove a host `return confirm(…)` (double prompt) or a
  handler returning `false`.
- `inline` (the default) stays byte-identical to 2.21 (`RowActionsConfirmBcTest`).

iOS: a native `input[type=date]` in kit filters / forms now fills its field (CSS only, `@supports
(-webkit-touch-callout: none)`); a host rule that relied on its intrinsic iOS width can set `min-width` again.

## To 2.21.0

From **2.20.0**: `composer update nowo-tech/ui-kit-bundle`. Nothing to change: pages that use none of the new options
render the same markup. Opt in per page ([USAGE](USAGE.md#detail-pages-221)):

- **Status badge**: `new PageHeader($title, $intro, $actions, status: new PageStatus(new Label('monitor.status.up'),
  'success'))` (or `$header->withStatus(...)`). A host `page_header` override prints `{{ status_badge|raw }}` or
  includes `nowo_ui_partial('page_status')` with `header.status`.
- **Split header actions**: mark the frequent actions icon-only (`Action::edit($url)->asIcon()`,
  `$action->withDisplay('icon', 'pause')`) and set `actionsLayout: 'split'` (or `->withSplitActions()`): icon buttons,
  one primary button, the square "more" menu with the rest (destructive last). Host `page_header` overrides that loop
  `actions` keep their own layout; print `toolbar|raw` (it holds the split markup) or include
  `nowo_ui_partial('header_actions')` to follow the split. Pages outside the scaffolds include the `header_actions`
  partial with `actions` (or a `View\HeaderActions`), plus `extra` for host buttons. `icon_set: ux_icon`: commit
  `bi:three-dots-vertical` (icon `more`).
- **Key figures and details grid**: `new ShowPage($header, $sections, stats: [new Stat('Uptime', '99.9 %', tone:
  'success')])` and `new DetailSection('Details', $items, layout: 'facts')`; elsewhere include the `stat_row` partial or
  `detail_list` with `modifier: 'facts'`.
- **Font preload**: replace an app Twig extension that prints `<link rel="preload" as="font">` with
  `nowo_ui_kit.font_preload` ([CONFIGURATION](CONFIGURATION.md#font-preload-221)); host layouts that do not extend
  the UiKit document / error layouts print `{{ nowo_ui_font_preload() }}` in `<head>`.
- Exact-markup tests of the `menu` / `action` partials, the page header and the layouts keep passing; a template
  override of `show.html.twig` should keep the new `nowo_ui_show_stats` block if it uses `ShowPage::stats`.

## To 2.20.0

From **2.19.0**: `composer update nowo-tech/ui-kit-bundle`. Nothing to change: tables without sort information render
the same markup. Opt in to sortable headers ([USAGE](USAGE.md#sortable-column-headers-220)):

- **Server-side lists** (paginated): mark the columns (`new Column('name', 'Name', sortable: true)`, `sortKey:` for
  another key, `sortFirst: 'desc'` for dates / counts), read the sort in the controller and pass it to the view:

  ```php
  $sort = SortRequest::fromRequest($request, SortRequest::fieldsOf($columns), 'created');
  $rows = $repository->search($filters, $sort->field, $sort->direction, $page); // stable tie-breaker in the query
  new ListPage($header, $columns, $rows, pagination: $pagination, sorting: $sort);
  ```

  Keep the order in GET filter forms with hidden `sort` / `dir` fields (`$sort->query()`); the scaffold's pagination
  already keeps the request query. A `Table` rendered by the `table` partial takes the same `sorting:`.
- **Client-side tables** (rendered whole, no pagination): `clientSort: true` on the `Table` / `ListPage`
  (`Column::$sortType`, `$sortValueKey` for formatted values) and register the Stimulus peer `table-sort`
  ([STIMULUS](STIMULUS.md#table-sort-220)).
- **Host tables / customizable listings**: include the `sort_header` partial in your `<th>`; `ListingField` takes
  `sortKey` / `sortFirst` and `listing_head` `sorting` / `client_sort`.
- **`icon_set: ux_icon`**: commit `bi:arrow-down-up`, `bi:arrow-up`, `bi:arrow-down` (or pass `icons` to the partial).
- **1.x sortable columns** (`sortable: true` + `sort:` / `direction:`): the link markup changed (label span, arrow icon
  span, visually hidden hint; the `::after` arrow is gone) and the link drops the `page` parameter. Update exact-markup
  assertions; the `sort` / `direction` parameters are unchanged. Host CSS on `.nowo-ui-sort--asc::after` can go.

## To 2.19.0

From **2.18.0**: `composer update nowo-tech/ui-kit-bundle`. The last raw `<form>` / `<input>` / `<select>` of the kit
views are Form Types now (REQ-TWIG-005): `row_actions` 1.x POST hashes, the `user_menu` logout, `locale_switcher`
form entries, `filters`, the per-page select of `pagination_compact` and the plain checkbox of `segmented`.
Controllers need no change: same URLs, methods, field names (`_token`, `_csrf_token`, `redirect`, `q`, `per_page`…),
values and field order. Check:

- **Exact-markup assertions** (tests, e2e): attributes come in `form_start` / `form_div_layout` order (`<form
  method="post" action="…" class="…">`), boolean attributes print a value (`data-nowo-ui-filters=""`,
  `data-nowo-ui-autosubmit=""`, `selected="selected"`, `checked="checked"`) and void inputs end in ` />`. Assert on
  names / values / selectors.
- **Segmented plain checkbox without `id`**: the input now has the generated id (`prefs_involved` for
  `prefs[involved]`); pass `id` to choose it.
- **Host overrides** of these partials: keep `form_start` / `form_end` (the dispatcher `partials/_ui_form.html.twig`
  passes the `FormView` as `ui_form`); do not reintroduce raw markup — add `make check-no-raw-html-form` style checks
  to your own CI.
- **Without symfony/form** (or with a field name that is not a form field name, e.g. `csrf_field: 'token[x]'`, a query
  key `filter.status`, `name: 'tags[]'`): the 2.18 raw markup still renders, with a deprecation
  (`Since nowo-tech/ui-kit-bundle 2.19 …`); it will be removed in 3.0. A bare Twig environment without UiKit's
  `ThemeExtension` (bundle tests) keeps rendering the raw markup without a deprecation.
- **Kitchen sink view** (`@NowoUiKitBundle/demo/kitchen_sink.html.twig`): pass `kitchen_forms` (see the symfony8 demo
  `KitchenSinkController`) to show the form samples; they are skipped otherwise.

## To 2.18.0

From **2.17.5**: `composer update nowo-tech/ui-kit-bundle`. A POST `Action` with a `csrfToken` (and no `form`) now
renders through `form_start` / `form_end` with a CSRF-only Form Type (REQ-TWIG-005) instead of a hand-written `<form>`.
Controllers need no change: the form posts to the same URL with the same `_token` (or `csrfField`) name and value and
the same `_method`, so `isCsrfTokenValid('delete'.$id, $request->request->get('_token'))` keeps working. Check:

- **Exact-markup assertions** (tests, e2e): the token now follows the button, and `_method` is printed by
  `form_start` as `<input type="hidden" name="_method" value="DELETE" />`. Assert on names / values, not on the order.
- **Form theme**: the action form goes through the host's form theme `form_start` block (as `form` actions already
  did). A theme that adds markup or attributes to every `<form>` now adds it to these actions too.
- **Without symfony/form** (or with the Twig form extension off): the 2.17 raw form still renders, with a deprecation
  (`Since nowo-tech/ui-kit-bundle 2.18 …`); it will be removed in 3.0. Require `symfony/form`, or build a CSRF-only
  `FormView` and pass it as `Action::$form`. Same for a `csrfField` that is not a valid form field name (for example
  `token[x]`): use a plain name such as `_token`.
- **A bare Twig environment** (tests without UiKit's `ThemeExtension`) that renders `_confirm` with an `action` needs
  the `nowo_ui_action_form` function (register the `ThemeExtension`, or a stub returning `null`).

## To 2.17.5

From **2.17.4**: `composer update nowo-tech/ui-kit-bundle`. The `tour` partial now renders its root `hidden` and the
`product-tour` peer shows it on connect (no layout shift before the stylesheet applies). Two cases need a look:

- A host that **overrides** `_tour.html.twig` keeps working as before; add `hidden` to its root element to get the
  fix.
- A host that registers its **own** `product-tour` controller (a subclass whose `connect()` does not call
  `super.connect()`, or a copy of the peer) must remove the root's `hidden` attribute itself
  (`this.element.removeAttribute('hidden')`), or the tab stays hidden.

## To 2.17.4

From **2.17.3**: `composer update nowo-tech/ui-kit-bundle`. No code change. A bundle that kept
`ignoreIndirectDeprecations="true"` in `phpunit.xml.dist` only because of the page contract's Twig deprecations can
drop it.

## To 2.17.3

From **2.17.2**: `composer update nowo-tech/ui-kit-bundle`, then `php bin/console assets:install`. A host rule that
forced a width on the burger in a phone header can go; one that sets a smaller `min-width` still wins (unlayered CSS).

## To 2.17.2

From **2.17.1**: no change needed (development dependencies updated).

## To 2.17.1

From **2.17.0**: no change needed.

## To 2.17.0

From **2.16.1**: no change needed. Bundles can pass `icon:` (named argument) to `AreaNavItem` and `SettingsSection` so
their tabs show icons when the host's tab style asks for them.

## To 2.16.1

From **2.16.0**: no change needed.

## To 2.16.0

From **2.15.4**: no change needed. To offer icon tabs, pass `icon` on the items of `partials/_tabs.html.twig` and set
`data-tab-style="icon-text"` or `"icon"` on `<html>` (for example from a user preference); without the attribute the
tabs look as before.

## To 2.15.4

From **2.15.3**:

```bash
composer update nowo-tech/ui-kit-bundle
```

From **2.15.3**:

```bash
composer update nowo-tech/ui-kit-bundle
```

Visible changes (all fixes; no configuration is required):

- **Light palette tokens no longer apply in dark mode.** A `theme.tokens` (or `bundles.<Bundle>.tokens`) entry for a
  palette token with a UiKit dark default (`Nowo\UiKitBundle\Theme\Theme::LIGHT_ONLY_TOKENS`: `primary`,
  `primary-contrast`, `surface`, `surface-muted`, `border`, `border-strong`, `text`, `muted`, `link` and the
  `danger-*` / `success-*` / `warning-*` / `info-*` colours) is printed for light mode only. Dark mode uses the UiKit
  dark defaults for it unless `tokens_dark` sets it. To keep a value in both modes (e.g. a brand `primary`), repeat
  it in `tokens_dark`. Other tokens (radii, fonts, metrics, component tokens such as `btn-*` / `input-*`) are
  unchanged and still apply in both modes. Tests that compare `nowo_ui_tokens()` output see the new
  `:root:where(:not([data-theme=dark]))` block.
- **`data-bs-theme` on `<html>`.** The theme boot and the toggle set `data-bs-theme` (same value as `data-theme`),
  and the toggle follows OS colour-scheme changes while no theme is stored or server-preferred. Remove any host script
  that mirrored `data-theme` to `data-bs-theme`. If the host manages `data-bs-theme` itself, add
  `data-nowo-ui-bs-theme="off"` to `<html>`.
- **Bootstrap form rows get `mb-3`** (`form_row`, `form_row_check` slots) and file inputs get the `input` slot
  (`form-control`). Host CSS that added row spacing or styled file inputs to work around this can go; to keep rows
  without a margin, set `theme.classes.form_row: {value: '', framework_defaults: false}` (same for `form_row_check`).
- **`back_link` with `icon_set: none`** prints no icon span (the label once).

## To 2.15.3

From **2.15.2**:

```bash
composer update nowo-tech/ui-kit-bundle
```

## To 2.15.2

From **2.15.1**:

```bash
composer update nowo-tech/ui-kit-bundle
```

## To 2.15.1

From **2.15.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

No change needed (bug fixes).

- **Date range in a nameless GET form**: a URL that carries only a range's parameters (`?min_receipt_issue_date=…`)
  now submits the filter form, so the field shows the range that filters the list. The bundle decorates the
  FrameworkBundle request handler (`form.type_extension.form.request_handler`) with
  `Form\DateRangeRequestHandler`; a host that pre-filled the range from the query as initial data (because the form
  was not submitted) can drop that workaround. A host that builds its form factory by hand (`Forms::
  createFormFactoryBuilder()`) registers the handler itself: `->addTypeExtension(new
  FormTypeHttpFoundationExtension(new DateRangeRequestHandler(new HttpFoundationRequestHandler())))`.
- A nameless form whose request carries only a range parameter now reports `isSubmitted() === true` (as with any other
  present field); a controller that treated "not submitted" as "no filters" must read the form's data instead.

## To 2.15.0

From **2.14.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

No change needed. New, opt-in: the [date-range filter field](USAGE.md#date-range-filter-215).

- **Form**: replace a from / to pair of date filters by one `DateRangeType` field, passing the old query names as
  `from_name` / `to_name` (the URL and the reader do not change).
- **Listing customizer**: declare the pair as one filter (`new ListingField('collection_date', …, queryKeys:
  ['min_collection_date', 'max_collection_date'])`) instead of two; a layout stored with the two old keys falls back to
  the definition's defaults for the new key (unknown keys are dropped).
- **JavaScript**: add `cally` (^0.9) to the host's `package.json` and register the peer
  `stimulus-peers/date_range_controller.ts` as `date-range` (lazily: Cally is a separate chunk, imported when a panel
  first opens).
- **CSS**: nothing to load: the field's styles are in `nowo-ui.css`.
- **Form themes**: the bundle prepends `@NowoUiKit/form/nowo_ui_date_range.html.twig` to `twig.form_themes` (it only
  defines `nowo_ui_date_range_*` blocks). A host that sets its form themes elsewhere keeps working through
  `form/nowo_ui_layout.html.twig`, which uses it.
- `filters-collapse`: fields inside a `[data-nowo-ui-filter-group]` element count once.

## To 2.14.0

From **2.13.2**:

```bash
composer update nowo-tech/ui-kit-bundle
```

No change needed. New, opt-in: the [multi-select filter field](USAGE.md#multi-select-filter-214).

- **Form**: add `'nowo_ui_multi_select' => true` (`MultiSelectTypeExtension::OPTION`) to a `ChoiceType` with
  `multiple: true` (no other change to the form, the query or the reader: GET `name[]=…` as before).
- **JavaScript**: add `tom-select` (^2.3) to the host's `package.json` and register the peer
  `stimulus-peers/multi_select_controller.ts` as `multi-select` (lazily, it is a separate chunk with Tom Select).
- **CSS**: load `{{ asset('css/nowo-ui-multi-select.css', 'nowo_ui_kit') }}` after `nowo-ui.css` (and after Tom
  Select's stylesheet if the host already loads it, e.g. Symfony UX Autocomplete's autoimport).
- A host that styled `.ts-wrapper` itself can scope its rules out with `:not(.nowo-ui-multi-select)`.
- `filters_collapse`'s server-side count (`filter_form`) now includes multiple choices; a page that passed
  `active_count` to work around it can drop it.

## To 2.13.2

From **2.13.1**:

```bash
composer update nowo-tech/ui-kit-bundle
```

No change needed. Edge tabs accept slots 0–7; hosts that added CSS for slots 4+ can drop it.

## To 2.13.1

From **2.13.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

- **driver.js**: the `product-tour` peer works with every driver.js 1.x from the peer range `^1.3.0` (checked
  against 1.8 and 1.10, latest 1.10.2). Hosts that pinned `driver.js` 1.8.0 because closed tours were not marked
  seen can move to `^1.10`; a tour closed during its opening animation is now marked seen too. No markup or API
  change; `product-tour:ended` now also fires for a tour closed during that animation.
- **Strict host tsconfig**: the Stimulus peers now compile with `noUncheckedIndexedAccess`,
  `exactOptionalPropertyTypes`, `noImplicitOverride` (and `verbatimModuleSyntax`, `isolatedModules`). A host that
  pointed `tsc` at a declaration file instead of the peers' sources (a `paths` alias) can type-check them directly.
  `ConfirmOptions` properties accept `undefined` explicitly (source-compatible).

## To 2.13.0

From **2.12.1**:

```bash
composer update nowo-tech/ui-kit-bundle
```

No change needed. New, opt-in: the [listing customizer](USAGE.md#listing-customizer) (`Nowo\UiKitBundle\Listing\*`,
partials `listing_customizer`, `listing_head`, `listing_cells`, `listing_filter_fields`, Stimulus peer
`listing-customizer`). Its preferences live in a browser cookie per listing (`nowo_ui_listing_<key>`); hosts that
keep listing preferences in a database alias `Nowo\UiKitBundle\Listing\ListingPreferenceStoreInterface` to their store
and pass `save_url` to the partial. The bundle now autoconfigures `ListingDefinitionInterface` services (tag
`nowo_ui_kit.listing_definition`) and registers `nowo_ui_kit.listing.*` services.

Porting an app customizer (symfony-beacon spec 135 style): the definition loses `isProjectScoped()` (scopes are the
store's business: a server store reads the project / user from the request), `ListingDefinition::TAG` becomes
`ListingDefinitionInterface::TAG`, labels are `View\Label`s or plain strings (printed as is), `forRequest()` returns
`['view' => …, 'filteredRequest' => …]`, and stacked header / cell parts carry `data-cell-part` (the responsive table
default `part_selector`) instead of `.listing-cell__part`. The responsive table accepts `save_cookie` to keep its mode in
the same cookie; hosts that pass `save_url` keep their endpoint.

No BC break. The guided tour is opt-in: build a `Nowo\UiKitBundle\Tour\Tour` (`TourBuilder`), include
`nowo_ui_partial('tour')`, register the `product-tour` Stimulus peer and install `driver.js` (+ its stylesheet) in the
host; see [USAGE](USAGE.md#guided-tour). Hosts migrating a server-side "tour seen" flag keep it by passing
`auto_start` and `seen_url` / `seen_token` (the peer posts `{"key": "<tour key>"}`). A host override of
`partials/_edge_tab.html.twig` keeps working; it only lacks the new `button` mode the `tour` partial uses (replace
the `tour` partial too, or add it).

## To 2.12.1

From **2.12.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

No change needed: new optional `attr` on the edge tab partial.

## To 2.12.0

From **2.11.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

No change needed. New optional `placement` (`end` / `start`) on the `dialog` partial for side panels; existing dialogs stay centred. Hosts that restyle `.nowo-ui-dialog` with fixed widths should check the new `.nowo-ui-dialog--end` / `--start` rules.

## To 2.11.0

If you set `--nowo-ui-control-height` (it fed the filter rows), buttons and inputs now take that minimum height too;
unset it or set the new per-component tokens. Responsive card tables position the cell label: a host rule that relied
on the label | value grid of a labelled cell may need a look. Everything else is opt-in (bridge blocks, `host_page` /
`page_width` slots, density tokens, `nowo-ui-tabs--pill`).

## To 2.10.1

If you set the `form_row` slot for checkbox rows too, copy the classes they need to the new `form_row_check` slot.

## To 2.10.0

No change needed: the new `form_row` / `form_label` slots are empty and `theme.form_errors_after_widget` is off. A host
form theme that only set row / label / error classes on top of this theme can become theme configuration
(PAGE_CONTRACT, *Form theme*).

## To 2.9.0

No change needed. A host copy of `_toasts.html.twig` can become a template that extends the kit one (USAGE, *Toasts in
a host*).

## To 2.8.0

No change needed: `confirm-submit` keeps `window.confirm()` by default. An app with its own dialog-based
`confirm-submit` can switch to the kit one: `export default createConfirmSubmitController({ mode: 'dialog', classes })`
and print `data-confirm-ok` / `data-confirm-cancel` on `<html>` (STIMULUS.md).

## To 2.7.0

From **2.6.1**: `composer update nowo-tech/ui-kit-bundle`. Optional: replace a host "back" partial with
`PageHeader(..., back: new BackLink($href, $label))` or `{{ include(nowo_ui_partial('back_link'), {href: …, label: …}) }}`;
put the host's classes in `nowo_ui_kit.theme.classes.back_link`. Overrides of `partials/_page_header.html.twig` that
should show the control render `header.back` through the `back_link` partial.

## To 2.6.1

From **2.6.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

## To 2.6.0

From **2.5.x** (from **2.5.3** it is the same, no extra step):

```bash
composer update nowo-tech/ui-kit-bundle
php bin/console assets:install   # new js/nowo-ui-error-retry.js, js/nowo-ui-autosubmit.js, nowo-ui.css
```

Minor release, everything is opt-in: no existing template, slot, partial or config key changes. The `scripts` partial
(`nowo_ui_script_names()`) now also prints `js/nowo-ui-autosubmit.js`. What follows is the migration that lets a host
**delete** its copies of the error pages, the confirm dialog wrapper, the shell halves and the pagination partials
(symfony-beacon, sms-bridge; the same applies to any app that copied them).

<a id="error-pages-26"></a>
### Error pages

**Delete** `templates/bundles/TwigBundle/Exception/error400.html.twig` … `error503.html.twig` (every per-code file),
`assets/controllers/error_retry_countdown_controller.ts` and its `.test.ts` (the kit layout loads
`js/nowo-ui-error-retry.js`; a host that keeps its own Stimulus markup registers the kit peer
`stimulus-peers/error_retry_countdown_controller.ts` instead). **Replace** `templates/bundles/TwigBundle/Exception/error.html.twig` with:

```twig
{% extends '@NowoUiKit/error/status.html.twig' %}
```

Beacon keeps its "Report this problem" action there:

```twig
{% extends '@NowoUiKit/error/status.html.twig' %}
{% block error_extra_actions %}
    {% if app.user %}
        <a class="{{ nowo_ui_class('error_action') }}" href="#" data-testid="error-report-problem" data-nowo-chat-open="support"
           data-nowo-chat-context-url="{{ app.request.requestUri }}"
           data-nowo-chat-context-label="{{ error.statusCode ? error.statusCode ~ ' · ' }}{{ app.request.pathInfo|u.truncate(80, '…') }}">{{ 'support_inbox.report'|trans }}</a>
    {% endif %}
{% endblock %}
```

**Replace** `templates/error/layout.html.twig` (the host chrome: icons, app CSS / JS, theme boot / toggle, loader, chat
dock) with a template extending the kit layout:

```twig
{% extends '@NowoUiKit/error/layout.html.twig' %}
{% block nowo_ui_error_theme_boot %}{% include '_theme_boot.html.twig' %}{% endblock %}
{% block nowo_ui_error_head %}
    <link rel="icon" href="{{ asset('favicon.ico') }}" sizes="any">
    <link rel="icon" href="{{ asset('brand/mark.svg') }}" type="image/svg+xml">  {# Beacon: brand/beacon-mark.svg + beacon_font_preload_tags() #}
    {{ vite_entry_link_tags('app') }}
    {{ vite_entry_script_tags('app') }}
{% endblock %}
{% block nowo_ui_error_styles %}{{ nowo_ui_tokens() }}{% endblock %}   {# the app CSS only (drop the block to add nowo-ui.css) #}
{% block nowo_ui_error_before %}{% include '_page_loader.html.twig' %}{% endblock %}
{% block nowo_ui_error_top %}<div class="top-controls">{% include '_theme_toggle.html.twig' %}</div>{% endblock %}
{# Beacon only: {% block nowo_ui_error_body_end %}{% if app.user %}{% include '@NowoChatKitBundle/dock.html.twig' %}{% endif %}{% endblock %} #}
{# sms-bridge only: {% block nowo_ui_error_scripts %}{{ parent() }}<script src="{{ asset('js/nowo-ui-orb.js', 'nowo_ui_kit') }}" nonce="{{ csp_nonce() }}" defer></script>{% endblock %} #}
```

**Add** to `config/packages/nowo_ui_kit.yaml` (texts stay in `translations/messages.*.yaml` under `error.*`: the same
keys — `error.<code>.title|lead|hint|image_alt`, `error.generic.*`, `error.home|retry|back|retry_after|auto_retry` —
anything missing there falls back to UiKit's neutral texts):

```yaml
nowo_ui_kit:
    error_pages:
        layout_template: 'error/layout.html.twig'
        translation_domain: messages
        translation_prefix: error
        theme_storage: beacon-theme                 # sms-bridge: sms-bridge-theme
        html_attributes: { data-csp-strict-nonce: true }
        illustration_width: 896                     # sms-bridge: 1024
        illustration_height: 597                    # sms-bridge: 682
        webp: true                                  # sms-bridge: false (PNG only)
        illustrations:
            400: 'illustrations/error-400'
            401: 'illustrations/error-401'
            403: 'illustrations/error-403'
            404: 'illustrations/error-404'
            408: 'illustrations/error-408'
            429: 'illustrations/error-429'
            500: 'illustrations/error-500'
            502: 'illustrations/error-502'
            503: 'illustrations/error-503'          # sms-bridge: { path: 'illustrations/error-503', width: 1536, height: 1024 }
    theme:
        classes:                                    # keep the app's error CSS (assets/styles/_errors.scss …)
            error_page: 'page-shell error-page'
            error_main: 'error-page__main'
            error_card: 'error-page__card'
            error_figure: 'error-page__figure'
            error_image: 'error-page__img'
            error_code: 'error-page__code'
            error_title: 'error-page__title'
            error_lead: 'error-page__lead'
            error_hint: 'error-page__hint'
            error_actions: { value: 'error-page__actions', framework_defaults: false }
            error_home: { value: 'btn btn-primary', framework_defaults: false }     # sms-bridge: 'btn-primary'
            error_action: { value: 'btn btn-ghost', framework_defaults: false }     # sms-bridge: 'btn-ghost'
            skip_link: 'skip-link'
```

Markup differences to update in the apps' tests (`tests/Integration/HttpErrorPagesTest.php`): render
`@Twig/Exception/error.html.twig` with `status_code` (the per-code files are gone); the self-reload paragraph carries
`data-nowo-ui-error-retry`, `data-nowo-ui-error-retry-url`, `data-nowo-ui-error-retry-seconds` and
`<span data-nowo-ui-error-retry-remaining>` instead of the `error-retry-countdown` Stimulus attributes (same
`data-testid`s: `error-auto-retry`, `error-retry`, `error-back`, `error-retry-after`, new `error-home`); the card
carries `data-nowo-ui-region="error"`; the skip link text is `error.skip_to_content` (UiKit: "Skip to main content";
add the key to `messages` to keep `common.skip_to_content`'s text). The `/admin/ui-kit/public/errors` gallery pages
render `@NowoUiKit/error/status.html.twig` with a `status_code`.

<a id="confirm-dialog-26"></a>
### Confirm dialog

**Delete** `templates/shared/_confirm_dialog.html.twig`; **replace** every
`{% embed 'shared/_confirm_dialog.html.twig' with {…} %}` with `{% embed nowo_ui_partial('confirm_dialog') with {…} %}`
(same options and `trigger` / `form` blocks; `assets/controllers/confirm_dialog_controller.ts` keeps re-exporting the
kit peer). Keep the app's dialog CSS with:

```yaml
nowo_ui_kit:
    theme:
        classes:
            confirm_dialog: 'confirm-dialog'
            confirm_dialog_trigger: { value: 'btn-ghost', framework_defaults: false }
```

The wrapper now has the class `nowo-ui-confirm-dialog-root`; with a `dialog_id` the dialog also gets
`data-nowo-ui-confirm` and the trigger `data-nowo-confirm-open` (kit runtime, no Stimulus needed).
`.nowo-ui-confirm-dialog` paints a dialog box in the `nowo-ui` layer (width, padding, border, radius, shadow); an
unlayered host `.confirm-dialog` rule wins property by property.

<a id="app-shell-26"></a>
### App shell

**Delete** `templates/layouts/shell/_open.html.twig`, `_close.html.twig`, `_shell.html.twig`, `_burger.html.twig` and
the `theme.partials.shell` / `theme.partials.burger` entries pointing at them (or point them at
`@NowoUiKitBundle/shell/_shell.html.twig` / `@NowoUiKitBundle/shell/_burger.html.twig`). In `templates/base.html.twig`:

```twig
{{ include(nowo_ui_partial('app_shell_open'), {
    brand_html: brand_html, header_end: header_end, aside_html: aside_html,
    aside_label: app_section.current.labelKey|trans, aside_id: 'app-sidebar', show_user_menu: false,
    burger_icon: 'morph',
    burger_label_expand: 'nav.sidebar_expand'|trans, burger_label_hide: 'nav.sidebar_collapse'|trans,
    {# Beacon: rail_mode: true, collapsed: sidebar_mode == 'collapsed', rail: sidebar_mode == 'rail',
       burger_static_icons: ['open'], burger_label_rail: 'nav.sidebar_rail'|trans,
       burger_label_attr_names: {hide: 'data-label-collapse'}, content_width: app.user.preferredContentWidth,
       shell_attr: {…the data-*-sync attributes…} #}
}) }}
    <main id="main-content" tabindex="-1" class="app-main__inner">{% block body %}{% endblock %}</main>
{{ include(nowo_ui_partial('app_shell_close'), {footer_html: footer_html}) }}
```

sms-bridge drops the `collapsed:` line: the cookie is read by the kit.

```yaml
nowo_ui_kit:
    shell:
        kit_styles: false                         # the app's app-shell CSS and assets/lib/sidebar.ts drive the shell
        sidebar_cookie: sms_bridge_sidebar        # Beacon: beacon_sidebar (or keep passing collapsed / rail)
    theme:
        classes:
            app_shell: 'app-shell'
            app_header: 'app-header'
            app_header_start: 'app-header__start'
            app_header_end: 'app-header__end'
            app_brand: 'app-header__brand'
            app_burger: 'app-sidebar-toggle'
            app_aside: 'app-sidebar'
            app_aside_inner: 'app-sidebar__inner'
            app_aside_label: 'app-sidebar__label'
            app_aside_nav: 'app-sidebar__nav'
            app_main: 'app-main'
            app_backdrop: 'app-sidebar-backdrop'
        attributes:
            app_shell: { data-app-shell: true }
            app_aside: { data-app-sidebar: true, data-tour: sidebar }
            app_burger: { data-sidebar-toggle: true }       # Beacon: + data-tour: sidebar-toggle
            app_backdrop: { data-sidebar-backdrop: true }
```

CSS renames: the burger glyphs are `.nowo-ui-burger__icon--open` / `--close` (sms-bridge
`.app-sidebar-toggle__icon--open|--close`, Beacon `.nowo-ui-burger__icon--static`) and the morph icon
`.nowo-ui-burger__morph` (sms-bridge `.app-sidebar-toggle__morph`); UiKit hides the static glyph of the other state
and swaps glyph / morph icon on `.is-morph-ready`, so the app's rules for that can go. Root state classes are the
apps' own (`is-sidebar-collapsed`, `is-sidebar-rail`, `is-full-width` / `is-content-width`).

<a id="pagination-26"></a>
### Pagination

- `templates/shared/_pagination.html.twig` (« / Page n of m / ») — **delete**; render the compact variant:
  `{{ include(nowo_ui_partial('pagination_compact'), {pagination: {page: page.page, per_page: page.pageSize, total: page.total, total_pages: page.totalPages}, route: route, route_params: route_params|default({})}) }}`,
  or build `View\Pagination::fromRequest($request, $total, variant: Pagination::VARIANT_COMPACT)` in the controller
  (adds the per-page select). Text: `pagination.page` ("Page %page% of %total%", NowoUiKitBundle).
- `templates/layouts/partials/_pagination.html.twig` — the kit `pagination` partial plus `table-pagination*` classes:
  **delete** it and `theme.partials.pagination`, set `theme.classes: {pagination: 'table-pagination',
  pagination_link: 'table-pagination__link', pagination_active: 'table-pagination__link', pagination_info:
  'table-pagination__info'}` and point the CSS for the nav / ellipsis at `.nowo-ui-pagination__nav` /
  `.nowo-ui-pagination__ellipsis`. `shared/_table_pagination.html.twig` then includes `nowo_ui_partial('pagination')`
  with `nav_trans_domain: 'messages'` (Beacon: `trans_domain: 'messages'`).

<a id="responsive-table-26"></a>
### Responsive table

The `responsive_table` peer measures the detail column with its buttons shown: drop host stand-ins such as
sms-bridge's `.nowo-ui-responsive-table[data-rt-measuring][data-rt-has-hidden] .nowo-ui-row-detail-cell:has(> .nowo-ui-row-detail-btn[hidden])::before`
rule in `assets/styles/ui-chrome.css` (rebuild the app assets that import the peer).

## To 2.5.3

From **2.5.2**:

```bash
composer update nowo-tech/ui-kit-bundle
```

Patch release. Run `php bin/console assets:install` (or your asset pipeline) for the new `nowo-ui.css` /
`nowo-ui.unlayered.css`.

- The `locale_tabs` tab list now uses the theme slot **`locale_tabs_nav`** instead of `tabs`. A host override of
  `tabs` (classes or attributes) no longer reaches the locale tab list; set `locale_tabs_nav` for it if you styled the
  locale tabs through `tabs`. Drop host CSS that cancelled the `tabs` margin under the locale tabs
  (`.nowo-ui-locale-tabs__nav { margin-bottom: 0 !important }` and similar); tune the space with
  `--nowo-ui-locale-tabs-gap` (default `0.75rem`).
- `button.nowo-ui-kebab__item` gets the item font size and hover background without host CSS; drop host fixes such
  as `button.nowo-ui-kebab__item { font-size: … }`.

## To 2.5.2

From **2.5.1**:

```bash
composer update nowo-tech/ui-kit-bundle
```

Patch release. Run `php bin/console assets:install` (or your asset pipeline) for the new `nowo-ui-tabs.js`; hosts
that registered the Stimulus `tabs` peer from the bundle get the legend fix on their next asset build. Nothing else
changes; ext-intl is still recommended for language names (without it the tabs show the locale code).

## To 2.5.1

From **2.5.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

Patch release; nothing to change.

## To 2.5.0

From **2.4.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

Additive (minor release); run `php bin/console assets:install` for the new `nowo-ui-tabs.js` and `nowo-ui.css`.
Notes:

- `nowo-ui-tabs.js` now only drives the triggers / panels of the nearest `[data-nowo-ui-tabs]` root. Markup that relied
  on an outer root switching the panels of a nested root must give the nested set its own root (or drop the inner
  `data-nowo-ui-tabs`).
- Triggers with `role="tab"` get a roving `tabindex` (only the selected tab is in the Tab order) and arrow keys, per
  the WAI-ARIA tabs pattern. Triggers without `role="tab"` behave as before.
- **Form spacing**: `form.nowo-ui-form` is now a flex column with `gap: var(--nowo-ui-form-row-gap)` (no sibling
  `margin-top`), and the `form_actions` slot lost its `mt-3` / `mt-4`. Hosts that relied on the margin, or that put
  their own gap / margin utilities on the `form` slot (e.g. `flex flex-col gap-4`) to compensate, should drop those
  and set the tokens instead: `--nowo-ui-form-row-gap`, `--nowo-ui-form-actions-gap`, `--nowo-ui-form-label-gap`,
  `--nowo-ui-form-column-gap`. At default tokens the scaffolds look the same as in 2.4 (checked pixel for pixel on
  the page-contract demo: form, settings, wizard, auth, confirm): rows of the Symfony Bootstrap form theme keep their
  `mb-3` and the gap gives that rem back, and the bottom margin of a row's last descendants is trimmed where it used
  to collapse into the row margin. Template overrides that render actions with `mt-3` in the class keep working.
- Optional: replace per-bundle locale tab markup (own `_locale_tabs` templates, Bootstrap `nav-tabs` + CDN JS, radio
  hacks, `locale-tabs:changed` hooks) with the `locale_tabs` partial and `nowo-ui:tabs:change` — see
  [USAGE](USAGE.md#migrating-your-locale-ui). A host layout listing UiKit scripts by hand keeps `js/nowo-ui-tabs.js`.

## To 2.4.0

From **2.3.1**:

```bash
composer update nowo-tech/ui-kit-bundle
```

Additive (minor release); nothing to change. Optional:

- Replace a copied `PagePagination::fromTotal($total, $page, $perPage)` with
  `Pagination::fromTotal($total, $page, $perPage)` (same page, per_page, total, total_pages; `offset()` instead of
  `['offset']`, which still works through `ArrayAccess`) and pass the object straight to the pagination partial.
- Row / overflow menus inside table scrollers: `popover: true` on `menu` / `_kebab`, `menu: true, popover: true` on
  `row_actions`, or `nowo_ui_kit.theme.popover_menus: true`; drop a local popover-menu Stimulus controller.
- A host layout that lists UiKit scripts by hand (instead of `{{ include(nowo_ui_partial('scripts')) }}`) adds
  `js/nowo-ui-popover.js` and `js/nowo-ui-segmented.js` when it uses these partials.

## To 2.3.1

From **2.3.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

- **State-hide rules are `!important`** (see [PAGE_CONTRACT — Cascade layers](PAGE_CONTRACT.md#cascade-layers)): if
  your CSS deliberately showed an element the kit hides in a state (e.g. a field of folded filters, a closed
  `.nowo-ui-dialog`), that rule now needs `!important` as well. Nothing to do otherwise.
- **Optional**: replace an empty `templates/bundles/NowoUiKitBundle/partials/_breadcrumbs.html.twig` (or a
  `theme.partials.breadcrumbs` pointing at an empty template) with

  ```yaml
  nowo_ui_kit:
      breadcrumbs:
          enabled: false
  ```

## To 2.3.0

From **2.2.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

Target **2.3.0** (`composer require nowo-tech/ui-kit-bundle:^2.3`). No PHP API is removed; new constructor arguments
are trailing and optional. Changes hosts and bundles may notice:

### Template contract (2.3)

- **List filters translate each text once**: a `FilterField::$placeholder` `Label` and the default "Any" option
  (`filters.any`) are handed to the form theme untranslated (`|nowo_ui_translatable`), so the theme's `|trans`
  translates them exactly once in their own domain (2.2 translated them and then the form theme translated the result
  again in the field's domain: a missing message per render). A **string** placeholder is now printed as given (2.2
  translated it in the field's domain); pass a `Label` to translate it. Fields rendered with
  `translation_domain: false` (or with `attr_translation_parameters`) get the pre-translated text as before.
- **Contract test, missing messages (opt-in)**: the default is unchanged (dotted ids only). Return true from the new
  `PageContractTestCase::strictMissingTranslations()` and `testPageHasNoRawTranslationKeys` fails on **every** message
  the translator could not find, which catches double translations and literals piped through `|trans` (e.g.
  humanized form labels of a form without `translation_domain`). **Strict becomes the default in 3.0: opt in now.**
  Accepted exceptions go in `ignoredMissingTranslations()` (`domain:id`, `id` or a `/regex/` on `domain:id`).
- **Auth scaffold**: the root form errors (`form_errors(form)`: CSRF, global errors) now render right after `<form>`
  in the new `form_errors` slot. A bundle that prints `form_errors(form)` itself shows them twice until it either drops
  its call or skips the scaffold's: `AuthPage(rootErrors: false)`, or `{% set nowo_ui_auth_root_errors = false %}` in
  the template extending `page/auth` (no view-model change). The form functions moved to `page/_auth_form.html.twig` (the scaffold compiles
  without symfony/form); the default `nowo_ui_auth_fields` content is the same child loop. The panel is centred at
  `min(28rem, 100%)` (`--nowo-ui-auth-panel-width`) in any guest layout and its fields are full width (Tailwind's
  `max-w-xs` from the `input` slot still caps them: set the slot per page type, `theme.pages.auth`). The footer link
  list reset uses `!important` (wins over an unlayered Bootstrap reboot).
- **1.x `page_header` partial**: with the ThemeExtension the title gets the full `page_title` slot resolution (semantic
  + framework defaults + host classes, e.g. Bootstrap `h3 mb-1`) instead of the semantic + host classes only — Bootstrap
  hosts no longer get a full-size `<h1>`. A host that relied on the bare title sets `framework_defaults: false` on the
  `page_title` slot. Rendered without the ThemeExtension the partial is unchanged.
- **Content padding**: `.nowo-ui-body { padding: 1rem 0 }` no longer applies to `<body>` (it drew a band above host
  navbars); the content region (slot `content`, `<main class="nowo-ui-content">`) gets
  `padding-block: var(--nowo-ui-content-padding-block, 1rem)` (zero specificity; 0 inside the 1.x shell's
  `.nowo-ui-main`). Non-body `.nowo-ui-body` wrappers (1.x) keep their padding.
- **`--nowo-ui-link`** is now declared next to the primary (`var(--nowo-ui-primary)`, light and dark palettes), so CSS
  can read it without a fallback. A host that remaps `--nowo-ui-primary` on a **scope** (not `:root`) remaps
  `--nowo-ui-link` there too.
- **Code**: inline `code` no longer turns pink under Bootstrap 5 (`--bs-code-color` follows `--nowo-ui-code-text`);
  the Bootstrap 4 `code` slot default is `text-body`.
- **Unique pages**: `nowo_ui_page_header(header)` (or `page/_page_header.html.twig`) renders the scaffolds' page
  header; the private scaffold macro now delegates to it (same output).
- **Menus**: new `menu` partial and slots `menu`, `menu_toggle`, `menu_panel`, `menu_item`, `popover`;
  `nowo-ui-dialog.js` now also closes open `<details data-nowo-ui-menu>` on an outside click / Escape (no effect on
  other `<details>`). `nowo_ui_class()` / `Theme::classFor()` take a trailing `defaults` argument (host-only mode).
- **UiKit form theme**: fields with errors get the `input_invalid` slot (Bootstrap `is-invalid`) and their messages
  the `form_error` slot (Bootstrap `invalid-feedback d-block`) instead of a bare `<ul>`; PasswordToggle inputs get the
  `input` slot.

## To 2.2.0

From **2.1.0**:

```bash
composer update nowo-tech/ui-kit-bundle
```

Target **2.2.0**. From **2.1.x**: `composer require nowo-tech/ui-kit-bundle:^2.2`. No PHP API is removed; new
constructor arguments are trailing and optional. Visual changes of the default theme are listed below so hosts can
review their screenshots.

### Template contract (2.2)

- **Confirm** (`_confirm` with a `View\Confirm`, and `page/confirm`): the confirm button of a **danger** `Confirm` now
  reads the slot **`btn_danger_solid`** (Bootstrap `btn btn-danger`) instead of `btn_danger`; a host that styled the
  confirm button through `btn_danger` sets `btn_danger_solid` too. 2.0 confirms get a **close button** in the header
  (`<button class="nowo-ui-confirm__close" data-nowo-confirm-close aria-label>`; `dismissible: false` removes it) and the
  class `nowo-ui-confirm--<size>` for `sm` / `lg`. 1.x inputs (`id` / `title` / `body`) render as before.
- **Badges**: the badge slot defaults changed to one subtle set and lost `ms-2` / `ml-2` (`badge` →
  `badge bg-body-tertiary text-body-emphasis border`, `badge_success` → `badge bg-success-subtle text-success-emphasis
  border border-success-subtle`, …, `badge_info` → primary subtle). Hosts that relied on the solid look or on the
  margin set the slots (THEME_SLOTS "Badges"). The `ui.badge()` macro is unchanged.
- **Tables**: the `table` slot adds `table-striped` on Bootstrap. The list scaffold renders its table through the new
  **`table` partial** (same markup; the `nowo_ui_list_head` / `nowo_ui_list_row` blocks still override the cells). The
  actions column header is **visible** by default — pass `actionsLabelVisible: false` to keep the 2.1 visually-hidden
  label. Header cells keep their `nowo-ui-cell--<align>` class and now honour it (CSS specificity fix).
- **Filters**: the `filters` slot defaults are a grid (`d-grid gap-3 mb-3` / `grid gap-3 mb-4`; Foundation lost
  `grid-x grid-margin-x mb-3`); text widgets get the `input` slot classes, choice widgets `nowo-ui-input` + host
  `input` classes; optional single selects without a placeholder show "Any" (`filters.any`). A host `filters` class map
  written for the flex row may need a review.
- **Settings**: with an area nav in the header (`PageHeader::tabs`), the section tabs use **`tabs_secondary`**
  (Bootstrap `nav nav-pills mb-3`). Sections with `actions` print the actions row right after `</form>` (submit button
  with `form="<id>"`, the form gets an `id`); without actions the markup is unchanged.
- **Breadcrumbs**: with BreadcrumbKit, the wrapper is `<div class="nowo-ui-breadcrumbs" data-nowo-ui-breadcrumbs="kit">`
  without the `breadcrumbs` slot host classes / attributes (they were printed twice with BreadcrumbKit ≥ its UiKit
  migration).
- **Scripts**: the document layout prints its scripts through the new `scripts` partial (same tags). Host layouts with
  their own script list should replace it by `{{ include(nowo_ui_partial('scripts')) }}`.
- **Flashes**: the `flashes` input of the `flashes` partial is deprecated in favour of `flash_messages` and is ignored
  inside page scaffolds (`nowo_ui_page_type` set).
- **Auth**: no empty `<footer>` without links / footer content.
- **Hidden fields** of FormView-backed actions always carry `value=""`.
- **Contract test**: the stub `page_header` renders `header.tabs` (pages with an `AreaNav` now render the stub theme's
  `tabs` slots); a bundle's `inlineTemplates()` entry with a stub template name replaces the stub template.
- **Tables** without a caption get `aria-label` (list scaffold: the page title). The row-actions column is
  `width: 1%; white-space: nowrap` (row actions no longer wrap).
- **`icon_set: none`**: actions render text-only (no icon-only / icon + text variants without icons).
- **Code**: `--nowo-ui-code-bg` defaults to a text-tinted surface and inline code gets a 1px inset border; set the
  token to restore the 2.1 look (`var(--nowo-ui-surface-muted)`).
- New slots: `check`, `check_input` (UiKit form theme `@NowoUiKit/form/nowo_ui_layout.html.twig`), `btn_danger_solid`, `table_caption`, `tabs_secondary`, `confirm_close`, `badge_primary`, `progress`,
  `progress_meter`; new partials: `scripts`, `table`, `progress`. Host class maps keep working; contract-test
  allow-lists need no change (slot defaults are allowed automatically).

## To 2.1.0

From **2.0.x**:

```bash
composer require nowo-tech/ui-kit-bundle:^2.1
```

No breaking change; everything below is opt-in except where noted.

- **Host layouts** that print their own script list (instead of the UiKit document layout's `nowo_ui_scripts`) add
  `js/nowo-ui-dialog.js` to use the new `dialog` partial. The UiKit document layout loads it (one more `<script defer>`).
- **Host `page_header` overrides** should render `header.tabs` (`AreaNav`) through `nowo_ui_partial('tabs')` when
  bundles start using area navigation (see PAGE_CONTRACT "Area navigation"); without it the tab bar is simply absent.
- **Action forms**: a `FormView`-backed action prints the hidden leaf fields of its form on every render (fix);
  overrides of `_action_form_view` are not a public partial and need no change.
- **Contract test (`PageContractTestCase`)**: one more test per fixture (`testPageActionFormsKeepTheirHiddenFields`),
  the stub `page_header` override renders `actions`, and the `modal_shell` structure classes no longer need to be in
  `allowedClasses()` (they can stay).
- **`Action` / `PageHeader` / `FormPage` / `SettingsSection` constructors** gained trailing optional arguments
  (`fallbackHref`, `tabs`, `formThemes`): positional calls keep working.

## To 2.0.1

From **2.0.0** — bug fix, nothing to change (same fix as 1.17.5 on the 1.x line). Responsive tables hide columns again
on narrow screens. New root attributes: `data-rt-overflow` (required columns still too wide: words may break) and
`data-rt-measuring` (set only during a fit). Host CSS must not force word breaking on responsive table cells while
`data-rt-measuring` is present; scope host `!important` rules with `:not([data-rt-measuring])`.

## To 2.0.0

From **1.17.x**:

```bash
composer require nowo-tech/ui-kit-bundle:^2.0
```

**Page contract (REQ-UI-003, new).** Everything below is additive; existing partials and macros keep their 1.x
inputs and output. Changes a host may notice are listed under [Template contract](#template-contract).

- New layouts: `@NowoUiKit/layout/document.html.twig`, `layout/admin.html.twig`, `layout/guest.html.twig`
  (blocks `nowo_ui_document_title`, `nowo_ui_head`, `nowo_ui_styles`, `nowo_ui_scripts`, `nowo_ui_body`,
  `nowo_ui_navigation` (admin), `nowo_ui_page_header`, `nowo_ui_flashes`, `nowo_ui_content`, `nowo_ui_modals`).
  Point `nowo_ui_kit.layouts.admin` / `guest` at your layout or a one-file bridge that renders these blocks.
- New scaffolds `@NowoUiKit/page/{list,show,form,settings,dashboard,confirm,wizard,auth}.html.twig` (variable
  `page`, data blocks `nowo_ui_list_head`, `nowo_ui_list_row`, `nowo_ui_list_after`, `nowo_ui_show_sections`,
  `nowo_ui_show_after`, `nowo_ui_form_body`, `nowo_ui_form_aside`, `nowo_ui_settings_section`,
  `nowo_ui_dashboard_cards`, `nowo_ui_wizard_step`, `nowo_ui_auth_fields`, `nowo_ui_auth_actions`,
  `nowo_ui_auth_footer`).
- New view models under `Nowo\UiKitBundle\View\` and theme config `nowo_ui_kit.theme` (classes, attributes,
  partials, tokens, tokens_dark, bundles) with the Twig functions `nowo_ui_class()`, `nowo_ui_attrs()`,
  `nowo_ui_partial()`, `nowo_ui_theme_tokens()`. See [`PAGE_CONTRACT.md`](PAGE_CONTRACT.md).
- Hosts that set `theme.tokens` and render the UiKit document layout get `data-nowo-ui-host-tokens` on `<html>`:
  the kit palette then never beats a host declaration, so `!important` remaps of `--nowo-ui-*` can be removed.
  Hosts with their own layout add the attribute themselves and print `{{ nowo_ui_theme_tokens() }}` after
  `nowo-ui.css`.
- UI bundles get a shared contract test, `Nowo\UiKitBundle\Test\PageContractTestCase` (add `phpunit/phpunit` to
  the bundle's `require-dev`); migration recipe in [`MIGRATING_BUNDLES.md`](MIGRATING_BUNDLES.md), slot vocabulary in
  [`THEME_SLOTS.md`](THEME_SLOTS.md).
- **Badge classes (Bootstrap 5 / Tabler).** `ui.badge()` and the `badge*` slots now print `text-bg-<variant>`
  instead of `bg-<variant>` (+ `text-dark`): contrast fix, text and background come from the same utility. Hosts that
  recoloured badges through `--bs-<variant>-rgb` and a plain `color` rule now see Bootstrap's `!important` text colour;
  move those badges to `theme.classes.badge_*: {value: '…', framework_defaults: false}` (no framework classes) or
  style `.text-bg-*`. Bootstrap < 5.2 has no `text-bg-*`: the semantic palette paints the badge.
- **`theme.framework_defaults`** (new, default `true`) and the class entry map `{value, framework_defaults}` (also
  under `theme.bundles.<B>`) drop UiKit's framework defaults globally, per bundle or per slot
  ([`THEME_SLOTS.md`](THEME_SLOTS.md#dropping-the-framework-defaults)). The processed config of a map entry is
  `{value: string, framework_defaults: bool}`; string / list entries stay strings.
- New slot `card_footer`; `_card` reads the `card*` slots and accepts view-model inputs (1.x inputs unchanged).
- Hosts that override `_pagination`, `_toasts`, `_flashes`, `_page_header`, `_row_actions`, `_confirm`, `_empty`,
  `_card`, `_shell` or `_burger` keep working; to pick up view-model inputs, re-sync from the bundle (or replace the fork with
  `theme.classes` / `theme.attributes` / `theme.partials`).

### Template contract

Changes to markup, inputs and cascade a host or a bundle may depend on (REQ-UI-003 validation in Symfony Beacon).
1.x partial inputs keep rendering as in 1.17.4 unless a bullet says otherwise.

- **CSS cascade layer.** `nowo-ui.css` is now wrapped in `@layer nowo-ui` and declares the order
  `theme, base, nowo-ui, components, utilities`. Tailwind v4 hosts: utilities in theme slots now beat the kit; keep
  `nowo-ui` above `base` (load `nowo-ui.css` first or put the statement at the top of your stylesheet —
  [`PAGE_CONTRACT.md#cascade-layers`](PAGE_CONTRACT.md#cascade-layers)). Hosts without layers: your unlayered CSS
  (and an unlayered framework such as Bootstrap from a CDN) now always beats the kit; to keep the 1.x cascade, link
  `css/nowo-ui.unlayered.css` (identical rules, no layer) instead of `css/nowo-ui.css`, or import the framework into
  the `base` layer (`@import url(…) layer(base)` after the order statement). Tailwind v3 / play CDN output is
  unlayered: use `nowo-ui.unlayered.css`. The kitchen sink links the unlayered file.
- **`_confirm` buttons** read the theme slots `btn_secondary` / `btn_<variant>` when the ThemeExtension is loaded
  (output identical to 1.17.4 with an empty theme; host classes and `framework_defaults: false` now apply). Hosts that
  styled `.nowo-ui-confirm .btn` to compensate can move that to `theme.classes`.
- **Type-to-confirm:** `Confirm::expectedValue` / `expectedLabel`; `_action_post` accepts `form_id`. Hosts that
  override `_confirm` render the expected input themselves (see the default partial) — the JS contract is
  `input[data-nowo-confirm-expected]` + `[data-nowo-confirm-submit]` inside the dialog or a `[data-nowo-confirm-scope]`.
- **Row-action variant slots** `action_primary`, `action_secondary`, `action_danger` (host classes added in row
  context by resolved variant; new slots = minor).
- **Every include goes through `nowo_ui_partial()`**: `_page_header` resolves `breadcrumbs` / `action`, `_empty`,
  `_card` and `_row_actions` resolve `action`, the settings scaffold renders its tabs through the `tabs` partial
  (which now reads the `tabs` / `tab` / `tab_active` slots; 1.x output unchanged with an empty theme). New partial
  names `list_filters`, `detail_list`, `section_form`, `wizard_form`. A `theme.partials.action` override now also
  applies inside page headers, empty states, cards and row actions.
- **1.x shapes for host overrides** ([`PAGE_CONTRACT.md#template-contract`](PAGE_CONTRACT.md#template-contract)):
  the list scaffold passes `pagination` as the 1.x array (+ `pagination_model`), row actions as 1.x hashes (+ the
  `Action` as `view`, `confirm_external: true`) and renders the row confirm dialogs once after the table; every
  scaffold passes `title` / `intro` / `toolbar` to `page_header` next to `header`. `Pagination` and `Action`
  implement read-only `ArrayAccess` with the 1.x keys. Overrides written for the 2.0 inputs: `header.actions` are
  still there, but render `actions` (or `toolbar`) to include FormPage secondary actions.
- **Regions and page attributes:** standard regions carry `data-nowo-ui-region="…"`; every page model takes
  `attributes` (rendered on the scaffold root, validated: no `on*`). `_page_header`, `_pagination`, `_empty` and
  `_tabs` accept `region`.
- **List scaffold:** new data block `nowo_ui_list_filters`; the filters render through the `list_filters` partial
  with per-field options (`View\FilterField`), every filter row gets the `filters_field` slot class, the apply button
  gets `nowo-ui-filters__submit` (and `filtersSubmit` label / icon / variant), `filtersClear` / `filterActions`
  render through the `action` partial. Header cells get the `table_head_cell` slot, the head row `table_head_row`,
  the actions header `table_actions_head` (`actionsLabel`, `actionsLabelVisible`). **Responsive by default:**
  `ListPage::responsive = 'cards'` adds `data-nowo-ui-responsive="cards"` to the table wrap, `nowo-ui-table--cards`
  to the table and `data-label` to the default cells — below 40rem of table width rows become cards; pass
  `responsive: 'scroll'` for the 1.x horizontal scroll. `Column::priority` (2 / 3) hides columns on mid widths.
- **Form scaffold:** the form is wrapped in the `form_panel` slot; **secondary actions move to the page-header
  toolbar by default** (`FormPage::secondaryActionsInHeader`, set `false` for the previous placement below the
  form); the danger zone title / intro use the `danger_zone_title` / `danger_zone_intro` slots
  (`dangerZoneTitle`, `dangerZoneIntro`).
- **Dashboard:** KPI label / value / hint read the `kpi_label` / `kpi_value` / `kpi_hint` slots;
  `KpiTile::linkTile` renders the whole tile as the link.
- New slots (minor): `table_head_row`, `table_head_cell`, `table_actions_head`, `filters_field`, `kpi_label`,
  `kpi_value`, `kpi_hint`, `form_panel`, `danger_zone_title`, `danger_zone_intro`.
- **Token precedence:** `theme.tokens_dark` is emitted on `[data-theme="dark"]` (was `:root[data-theme="dark"]`),
  the same specificity as the appearance SPI, and the new `nowo_ui_tokens()` prints the theme tokens then the
  appearance style; the document layout uses it, so a user-chosen appearance now overrides `theme.tokens` (before,
  the theme's dark tokens won by specificity and the light ones by order only when the host printed them last).
  Host layouts: replace `nowo_ui_theme_tokens()` + `nowo_ui_appearance_style()` with `{{ nowo_ui_tokens() }}`.
- **Toolbar display modes:** `Action::display` and the `action` partial's `display` option now apply outside rows
  (`ListPage::filtersDisplay` for filter buttons); icon-only toolbar buttons add the `btn_icon` slot class
  (`nowo-ui-btn--icon`) and `title` / `aria-label`. Without `display` the toolbar markup is unchanged. `theme.partials.action`
  overrides: read `action.display` (and the `display` variable) to support icon-only buttons. New slot `btn_icon` (minor).
- **List header actions in the filter row** (opt-in: `ListPage::headerActionsInFilters` or
  `theme.pages.list.header_actions_in_filters: true`): the page header then gets no toolbar (1.x `page_header`
  overrides receive `toolbar: null`; 2.0 overrides receive `actions: []` and a `header` without actions —
  `PageHeader::withActions([])` — so `actions|default(header.actions)` prints nothing) and the `list_filters` partial receives the actions as `header_actions`; a bundle
  that overrides `nowo_ui_list_filters` renders `page.header.actions` itself when `nowo_ui_header_actions_in_filters`
  is true. `theme.pages.<type>.header_actions_in_filters` is rejected on page types other than `list`.
- **Internal slots** `card_title`, `card_intro`, `detail_item`, `detail_term`, `detail_value`, `confirm_panel`,
  `confirm_header`, `confirm_title`, `confirm_body`, `confirm_message`, `confirm_expect_label`, `confirm_footer`,
  `auth_footer`, `auth_links`, `kpi_link` (minor; markup unchanged with an empty theme). CSS: `a.nowo-ui-kpi--link` and
  `.nowo-ui-detail-list__item { display: contents }` now have zero specificity (`:where()`), so host link colours on KPI
  tiles and host classes on detail items win. Full-page confirm: the title sits in a
  `<header class="nowo-ui-confirm-page__header">` and the message in `<div class="nowo-ui-confirm-page__body">`.
- **Neutral variant:** `Action::resolvedVariant()` returns `neutral` (was `secondary`) for kinds other than delete /
  create / save without an explicit variant. Rendering is unchanged (toolbar `btn_secondary`, row `ui.action`
  secondary classes), but row actions now read the new `action_neutral` slot instead of `action_secondary`: move
  `theme.classes.action_secondary` to `action_neutral` (or set both) to keep styling every plain row action;
  `action_secondary` now targets explicit `variant: 'secondary'` only. Code comparing `resolvedVariant()` with
  `'secondary'` checks `'neutral'` too.
- **Actions column:** header and cells use `nowo-ui-cell--<ListPage::actionsAlign>` (default `end`, as before) and
  the body cell gets the `table_actions_cell` slot (`nowo-ui-table__actions`, same class as before; class order in
  the cell changed). The row-action cluster is now aligned with the column (`justify-content: flex-end` by default:
  in table mode the buttons sit at the cell end, under the header).
- **Card-mode CSS:** direct children of card cells get `justify-self: start` (badges no longer stretch);
  `nowo-ui-table-wrap--flush` is new.
- **List pagination variables:** the list scaffold passes `route`, `route_params`, `query`, `page_param` and
  `per_page_param` to the `pagination` partial. `query` is the current request query (minus the page / per-page
  parameters) merged with `Pagination::query` (which wins per key), so page links now keep the active filters and
  sort by default; a list that must not carry them overrides the `pagination` partial (`theme.bundles.<B>.partials`).
- **Row confirm dialog ids** are derived from the target, the CSRF token, the whole `Confirm` content and the row
  key (`ListPage::rowActions()` returns `Action::withConfirmScope(key)` copies), so the `confirm_id` / dialog ids of
  list rows change value (still `nowo-ui-confirm-<12 hex>`). Tests or scripts that computed
  `Action::delete(…)->confirmId()` for a list row use `->withConfirmScope($rowKey)->confirmId()`, or set an explicit
  `Confirm::$id`. An explicit id shared by row actions with different content now throws a `LogicException`.
- **Page types.** Scaffolds set `nowo_ui_page_type` (`list`, `show`, `form`, `settings`, `dashboard`, `confirm`,
  `wizard`, `auth`) and pass it to the partials they include; `theme.pages.<type>.{classes,attributes,framework_defaults}`
  varies a slot per page type (bundle slot > bundle > page-type slot > page type > host slot > host).
  `nowo_ui_class()` / `nowo_ui_attrs()` take an optional `page` argument and read `nowo_ui_page_type` from the
  context; `Theme::classFor()`, `extraClasses()`, `frameworkDefaults()`, `macroClasses()`, `attributesFor()` and
  `renderAttributes()` take an optional trailing `page`. Host overrides of UiKit partials receive
  `nowo_ui_page_type` and should forward it to `nowo_ui_theme.macroClasses(…, bundle, nowo_ui_page_type)`.
- **Theme class validation relaxed:** class lists may contain `"`, `'`, `<`, `>` and `&` (Tailwind arbitrary / child
  variants); only control characters and invalid UTF-8 are rejected. Host overrides of UiKit partials must keep
  printing slot classes through Twig's escaping (`class="{{ nowo_ui_class(…) }}"`, never `|raw`).
- **Full-page confirm root:** the `<section>` of `page/confirm.html.twig` now carries `nowo-ui-confirm-page` + the new
  `confirm_page` slot (classes / attributes) and the `card` slot; it no longer carries `nowo-ui-confirm` nor the
  `confirm` slot classes / attributes (those are the `<dialog>`'s). Move page-only classes from `theme.classes.confirm`
  to `confirm_page`; UiKit's `.nowo-ui-confirm` dialog box rules (transparent background, no padding / border) no
  longer apply to the page, so it paints as a regular card.
- **Confirm hooks (minor):** new slots `confirm_page`, `confirm_expect`, `detail_list_meta`; `Confirm::messageInHeader`
  (last constructor argument) and `theme.confirm_message_in_header` move the message under the title. With a theme
  that sets `confirm_message` classes or attributes, a 1.x `body` passed to `_confirm` is wrapped in
  `<div class="nowo-ui-confirm__message …">`; `_confirm` overrides read `confirm.messageInHeader ??
  nowo_ui_theme.confirmMessageInHeader()` to support it.
- **Filter row with header actions:** the page-header actions moved into the filter row now follow the apply / clear
  / extra filter buttons directly instead of sitting alone at the far end of the row. To keep the previous split,
  add `ms-auto` / `ml-auto` (or `margin-inline-start: auto`) to `.nowo-ui-filters__header-actions` and let
  `filters_actions` grow (`flex-grow-1` / `grow`). Themes whose filter fields grow add `flex-none` to `filters_actions`.
- **Minor slots** `btn_link`, `muted`, `modal_panel`, `modal_header`, `modal_body`, `modal_footer`, `breadcrumb_link`,
  `breadcrumb_separator`, `table_cell_muted`, `row_action_disabled`, `sortable_header`, `sort_link`. Markup notes:
  toolbar link-variant actions read `btn_link` instead of `btn` (same default classes; move `theme.classes.btn` hacks
  for link buttons to `btn_link`); empty detail-list values wrap their `—` in `<span class="nowo-ui-muted …">`;
  default list cells with `null` / `''` / `false` print `—` (was empty) with `nowo-ui-table__cell--muted`; sortable
  header cells get `nowo-ui-table__head-cell--sortable`; disabled `Action` row actions get `nowo-ui-action--disabled`;
  the plain breadcrumb trail prints `<span class="nowo-ui-breadcrumbs__separator" aria-hidden="true">/</span>` (the
  CSS separator only applies to items without it); `_modal_shell` appends the `modal*` host classes / attributes
  (unchanged with an empty theme).

## To 1.17.5

From **1.17.4** — bug fix, nothing to change. Responsive tables hide columns again on narrow screens (1.17.2–1.17.4
broke words instead). New root attributes: `data-rt-overflow` (required columns still too wide: words may break) and
`data-rt-measuring` (set only during a fit). Host CSS must not force word breaking (`overflow-wrap: anywhere`,
`word-break: break-all`) on responsive table cells while `data-rt-measuring` is present — the kit rule wins with
`!important`; scope host `!important` rules with `:not([data-rt-measuring])`.

## To 1.17.4

From **1.17.3** — nothing to change for hosts: same runtime code and CSS (maintainer release gate only). Prefer 1.17.4
over 1.17.3.

## To 1.17.3

From **1.17.2** — CSS fix only, nothing to change. Responsive tables hide columns again before splitting words: above
30rem cell text wraps at spaces only (`overflow-wrap: break-word`), mid-word breaks (`anywhere`) are back to narrow
screens (≤ 30rem). Host workarounds for "Symf ony"-style breaks in responsive tables can be removed.

## To 1.17.2

From **1.17.1** — CSS fixes only, nothing to change. Kit dialogs (`.nowo-ui-confirm`, row detail) centre under
Tailwind preflight; in Responsive table mode `nowrap` content inside cells wraps. Hosts that worked around either
(their own `dialog { margin: auto }`, `.whitespace-nowrap` overrides in responsive tables) can drop the workaround.
Cell content that must never wrap in Responsive mode needs a host rule with higher specificity and `!important`.

## To 1.17.1

From **1.17.0** — patch, nothing to change. Optional: pass `attr` to `_responsive_table.html.twig` for extra root
attributes, and show your error toast from `responsive-table:save-failed` using `event.detail.message` (the
`labels.save_error` text, default `table_mode.save_error`) instead of subclassing the peer:

```ts
document.addEventListener('responsive-table:save-failed', (event) => {
  showToast({ title: (event as CustomEvent<{ message: string }>).detail.message, tone: 'error' });
});
```

## To 1.17.0

From **1.16.0** — host chrome: responsive tables, foldable filter cards, corner / edge tabs, thin scrollbars,
optional morphicons. Everything is opt-in (new partials, classes, peers, config key).

```bash
composer update nowo-tech/ui-kit-bundle
php bin/console assets:install
```

- No breaking changes; no new Composer dependency. New optional **JS** peer dependencies `morphicons` (^1.7) and
  `lucide` (^1.0), only for hosts that import `assets/morphicons`.
- Responsive tables: embed `partials/_responsive_table.html.twig`, add `data-column` (+ `data-required="1"`) to the
  header cells, `data-column` to the row cells, `_row_detail_head` / `_row_detail_cell` at the end of each row, and
  register the `responsive-table` peer. Persisting the mode needs a host endpoint (JSON `{"mode"}`, `X-CSRF-TOKEN`).
- Foldable filters: `partials/_filters_collapse.html.twig` as the first child of the filter form (or
  `collapsible: true` on `_filters.html.twig`) + the `filters-collapse` peer.
- Animated icons: call `installMorphiconPeers()` from `assets/morphicons` once in the Stimulus bootstrap and pass
  `morph: true` to the partials.
- Thin scrollbars: `data-nowo-ui-thin-scrollbars` on `<html>` (or `.nowo-ui-thin-scroll`, or the SCSS mixin).
- Route links: `nowo_ui_kit.route_links` + `nowo_ui_route_link()` with `partials/_edge_tab.html.twig`.
- Hosts that override `components/_icon.html.twig` should add the new canonical kinds (`filter_off`,
  `scroll_horizontal`, `rows`, `chevron_up`, `chevron_down`, `chevron_right`, `book`) or pass `icons` to the new
  partials.

## To 1.16.0

From **1.15.0** — optional appearance SPI. Nothing changes unless `nowo_ui_kit.appearance.enabled` is set.

```bash
composer update nowo-tech/ui-kit-bundle
```

- No breaking changes; no new required dependency (`symfony/form` / `symfony/validator` are only suggested for the optional form types).
- To adopt: enable `appearance`, point `appearance.provider` at a service implementing `AppearanceProviderInterface` (map your stored settings to an `Appearance`), register your own presets in `appearance.presets` (or a tagged `AppearancePresetProviderInterface`), and print `{{ nowo_ui_appearance_style() }}` after `nowo-ui.css`. Hosts that already emit their own variables can keep the names with `token_aliases` (+ `kit_tokens: false` for an identical stylesheet) — see THEMING.md — Appearance SPI.

## To 1.15.0

From **1.14.0** — icon filter actions, pre-paint theme boot, sidebar rail, three Stimulus peers. Everything is opt-in.

```bash
composer update nowo-tech/ui-kit-bundle
php bin/console assets:install
```

- No breaking changes. New options render nothing until used.
- `_burger.html.twig` now honours `expanded: false` (`aria-expanded="false"`); shells rendered with `collapsed: true` get the correct state.
- `nowo-ui-theme.js` also reads `data-nowo-ui-theme-storage` from `<html>` (the toggle attribute still wins) and writes the optional `data-nowo-ui-theme-cookie`.
- To use the theme boot, print your preference attributes on `<html>` and include `@NowoUiKitBundle/partials/_theme_boot.html.twig` first in `<head>` (see USAGE.md — Pre-paint theme boot). Hosts with their own boot script can keep it: the output attributes are the same (`data-theme`, `data-ui-density`, `data-motion`, `data-font-scale`, `data-contrast`).
- The `datatable` peer needs `datatables.net-dt` (^2.3) and `datatables.net-responsive-dt` (^3.0) in the host, plus their stylesheets; the other peers have no extra dependency.
- Moving from a host sidebar that stores `collapsed`: set `data-nowo-ui-sidebar-hidden-value="collapsed"` and keep your storage / cookie names through the `data-nowo-ui-sidebar-*` attributes, so stored state and server rendering keep working.

## To 1.14.0

From **1.13.2** — Symfony >=7.4, host translator settings respected, release-check failures cached, vitest 4.

```bash
composer update nowo-tech/ui-kit-bundle
```

- **Symfony floor raised to `^7.4 || ^8.0`** (was `^6.0 || ^7.0 || ^8.0`; only 7.4 / 8.x were ever tested in CI). Apps on Symfony 6.x or 7.0–7.3 stay on 1.13.x until they upgrade Symfony; Composer will not install this version for them.
- The bundle no longer prepends `framework.translator` (`paths` + `fallbacks: [en]`). Its `NowoUiKitBundle` catalogue is still auto-discovered by FrameworkBundle; your own `fallbacks` order is now respected (`en` is no longer forced first). If you relied on the bundle to turn the translator on (rare: only setups where FrameworkBundle does not enable it by default), set `framework.translator.enabled: true` yourself.
- Release check: failed GitHub fetches are now cached for 5 minutes (`status: error`) instead of being retried on every request. The `/_nowo-ui/release/status` endpoint is still anonymous by default and reveals the installed version — import it behind your admin firewall (see CONFIGURATION.md — Release check).

## To 1.13.2

From **1.13.1** — security: attribute-safe row-action confirm handler, panel path rewrite hardening.

```bash
composer update nowo-tech/ui-kit-bundle
```

- Hosts that override `_row_actions.html.twig` should apply the same `|e('html_attr')` fix to the `confirm()` handler.
- `panel_path_rewrites` entries starting with `//` or containing a backslash now fail config validation.

## To 1.13.1

From **1.13.0** — dependency refresh and repository maintenance.

```bash
composer update nowo-tech/ui-kit-bundle
```

- No breaking changes. No application upgrade steps.

## To 1.13.0

From **1.12.0** — theming tokens; no removed `nowo-ui-*` classes, macro arguments or partial variables.

```bash
composer update nowo-tech/ui-kit-bundle
php bin/console assets:install
php bin/console cache:clear
```

- **Default look is unchanged** in light mode for every stack (same base token values). Visible differences are limited to new interaction states (`:focus-visible` rings, hover on kit-painted buttons / pagination / inactive tabs / plain table rows), dark-mode defaults for warning / info and for `.nowo-ui-input`, and the pagination list laid out as a row.
- **Tailwind hosts:** macros no longer emit palette / radius / divide utilities (`bg-blue-600`, `border-slate-300`, `rounded-md`, `divide-y`, …). If your CSS targeted those classes inside kit output (e.g. `.nowo-ui-btn--primary.bg-blue-600`, `.text-slate-500`, `.hover\:bg-blue-500:hover`, `.divide-slate-200 > * + *`), replace the rules with tokens — see [THEMING.md](THEMING.md). If you relied on them being present in markup (tests, JS selectors), select the `nowo-ui-*` class instead.
- **Theme with tokens instead of selector remaps:** move `--nowo-ui-*` remaps to one `html:root { … }` block (beats the kit's `:root` and `[data-theme="dark"]` regardless of load order) and delete colour overrides of `.nowo-ui-btn*`, `.nowo-ui-input`, `.nowo-ui-table*`, `.nowo-ui-tabs__item*`, `.nowo-ui-pagination__link*`, `.nowo-ui-list*`, `.nowo-ui-badge*`. Remaining host CSS should only be product layout (heights, paddings, spacing).
- **Bootstrap hosts:** nothing changes unless you add `class="nowo-ui-bs-tokens"` on an ancestor; then Bootstrap's components follow the `--nowo-ui-*` tokens.
- `ui.btn('outline')` now maps to `btn-outline-primary` on Bootstrap stacks (was the generic `btn-outline-secondary`) and to the new `.nowo-ui-btn--outline` elsewhere.

## To 1.12.0

From **1.11.0** — new optional features only; no breaking changes.

```bash
composer update nowo-tech/ui-kit-bundle
php bin/console assets:install
php bin/console cache:clear
```

- **No action required.** The new CSS classes (`.nowo-ui-filter-bar*`, `.nowo-ui-data-table*`), partials and script only apply when used.
- `?new=1` create-in-modal deep links: include `_open_modal_on_load.html.twig` (`modal`, `trigger`) and load `js/nowo-ui-open-modal.js` (or call `openModalOnLoad()` from `assets/src/nowo-ui-open-modal-core.ts`). Hosts with their own island (e.g. Beacon `#beacon-open-modal-on-load`) switch to the kit id `nowo-ui-open-modal-on-load`. See [USAGE.md](USAGE.md#open-a-modal-on-load-deep-link).
- Hosts with a local `auto-refresh` Stimulus controller can register the kit peer instead (same identifier, values, targets and region attribute). See [STIMULUS.md](STIMULUS.md#auto-refresh-stimulus-peer-only).
- Filter bars / list tables: add `.nowo-ui-filter-bar` / `.nowo-ui-data-table` and `_filter_actions.html.twig`. See [USAGE.md](USAGE.md#filter-bar-and-data-table-opt-in).

## To 1.11.0

From **1.10.1** — new optional page loader visuals and page transitions; no breaking changes.

```bash
composer update nowo-tech/ui-kit-bundle
php bin/console assets:install
php bin/console cache:clear
```

- **No action required.** `visual: spinner` / `orb` render exactly as before.
- Veil loaders driven by the `page-loader` peer now fade out (`.nowo-ui-page-loader.is-leaving`) instead of disappearing at once; override that rule if you relied on the instant hide.
- Hosts with their own minimal loader / View Transitions CSS can switch to `visual: …` + `_page_transition.html.twig` ([USAGE.md](USAGE.md#page-loader-and-page-transitions)).

## To 1.10.1

From **1.10.0** — `page-loader` Stimulus peer fixes only; no breaking changes.

```bash
composer update nowo-tech/ui-kit-bundle
```

- Rebuild host assets that import the peer (`page_loader_controller.ts`).
- Hosts that worked around the early dismissal (children animated with keyframes only, never transitions) can keep it or go back to transitions.

## To 1.10.0

From **1.9.2** — new optional features only; no breaking changes.

```bash
composer update nowo-tech/ui-kit-bundle
php bin/console assets:install
php bin/console cache:clear
```

- **No action required.** `release_check` is disabled by default and registers only an inert controller.
- To show the installed version + GitHub “newer release?” dialog: `composer require symfony/http-client` (if missing), set `nowo_ui_kit.release_check` (`enabled: true`, `github_repo`, `current_version`), import `@NowoUiKitBundle/Resources/config/routes/release_check.yaml`, include `@NowoUiKitBundle/partials/_release_version.html.twig` and load `js/nowo-ui-confirm.js` + `js/nowo-ui-release.js` (or render with `stimulus: true` and register the `confirm-dialog` + `release-status` peers). See [CONFIGURATION.md](CONFIGURATION.md#release-check).
- Apps keeping copies of `confirm_submit`, `confirm_dialog`, `tabs`, `toast_stack`, `clipboard_copy`, `page_loader` (or a `release_status`) controllers can re-export the vendor peers instead ([STIMULUS.md](STIMULUS.md#stimulus-peers--import-examples)). The peers are supersets of the Beacon/podologiapriego copies: legacy `data-confirm-dialog-close`, `data-tab-id` and `data-toast-stack-target="toast"` keep working.
- Migrating an app-level release checker: map `app.version` → `current_version`, `app.release_github_repo` → `github_repo`, `app.update_check` → `enabled`. The JSON payload keys are unchanged; the route becomes `nowo_ui_kit_release_status` and translations move to the `NowoUiKitBundle` domain (`release.*`). The compare target when up to date is `default_branch` (default `main`).

## To 1.9.2

From **1.9.1** — dependency updates only.

```bash
composer update nowo-tech/ui-kit-bundle
```

No breaking changes. **No application upgrade steps.**

## To 1.9.1

From **1.9.0** — legacy panel redirect runs before the router (priority 64).

```bash
composer update nowo-tech/ui-kit-bundle
php bin/console cache:clear
```

- Remove any host workaround that re-tagged `LegacyPanelPathRedirectSubscriber` above priority 32; the kit now listens at 64.

## To 1.9.0

From **1.8.5** — optional `panel_path_rewrites` (route path rewriting + legacy 301 redirects).

```bash
composer update nowo-tech/ui-kit-bundle
php bin/console cache:clear
```

- **No action required.** The default (`panel_path_rewrites: {}`) registers nothing and behaves exactly like 1.8.5.
- To adopt it, add a prefix map (see [CONFIGURATION.md](CONFIGURATION.md#panel-path-rewrites)). If you already have a host-side routing loader decorator and redirect subscriber doing the same, remove them to avoid rewriting twice.

## To 1.8.5

From **1.8.4** — REQ-CS-008 Igor FrankenPHP worker audit (igor-php require-dev, igor.json, make igor).

```bash
composer update nowo-tech/ui-kit-bundle
php bin/console cache:clear
```

- No application upgrade steps for require-dev Igor tooling (REQ-CS-008). Consumers do not pull `igor-php/igor-php` transitively.

## From 1.8.3 to 1.8.4

**Documentation / QA only** — no Twig/CSS/JS API changes.

```bash
composer update nowo-tech/ui-kit-bundle
```

Optional reading: [FRANKENPHP-WORKER-AUDIT.md](FRANKENPHP-WORKER-AUDIT.md) if you run FrankenPHP worker without kernel reset.

## From 1.8.2 to 1.8.3

Review the [CHANGELOG](CHANGELOG.md) entry. PHP **8.2+** may now be required.

```bash
composer update nowo-tech/ui-kit-bundle
```

## To 1.8.2

From **1.8.1** — No application upgrade steps.

```bash
composer update nowo-tech/ui-kit-bundle
```

## To 1.8.1

From **1.8.0** — No application upgrade steps. **Demos only:** Hot Reload Bundle `^1.4` (FrankenPHP Mercure/`hot_reload`, `dev`/`test`).

```bash
composer update nowo-tech/ui-kit-bundle
```

## To 1.8.0

From **1.7.x** — **Additive** clipboard/tabs IIFEs and optional Stimulus peer TypeScript sources. No breaking Twig/CSS API changes. Contributors: `pnpm run build` emits **nine** IIFEs (adds `clipboard`, `tabs`). Optional Stimulus peers under `src/Resources/assets/stimulus-peers/`. See [STIMULUS.md](STIMULUS.md).

```bash
composer update nowo-tech/ui-kit-bundle
php bin/console assets:install
```

### New optional scripts

```twig
<script src="{{ asset('js/nowo-ui-clipboard.js', 'nowo_ui_kit') }}" defer></script>
<script src="{{ asset('js/nowo-ui-tabs.js', 'nowo_ui_kit') }}" defer></script>
```

### Stimulus peers (optional)

If the host uses Symfony UX Stimulus, you may import peers from:

`vendor/nowo-tech/ui-kit-bundle/src/Resources/assets/stimulus-peers/`

and **omit** the matching IIFE for that behaviour. See [STIMULUS.md](STIMULUS.md).

### Beacon hosts

Prefer `data-nowo-ui-*` contracts. Legacy Beacon attrs (`data-confirm-dialog-close`, `data-tab-id`, Stimulus value attrs) remain documented for migration; delete duplicated host controllers once re-exported from the vendor peers.

## To 1.6.0

From **1.5.x** — **Row action display** (`icon` / `text` / `icon_text`) and the expanded canonical `_row_actions` API. Default display remains **icon-only** (same as 1.4/1.5).

```bash
composer update nowo-tech/ui-kit-bundle
php bin/console cache:clear
php bin/console assets:install
```

### Row actions display (REQ-UI-001)

Optional additive config:

```yaml
nowo_ui_kit:
    row_actions_display: text   # or icon | icon_text
```

`_row_actions.html.twig` also accepts a per-include `display` argument and the full action hash (`tag`, `method`, `confirm_id`, …). See [ROW_ACTIONS.md](ROW_ACTIONS.md) and [USAGE.md](USAGE.md).

### Default `ui.action` variants

`ui.action(kind)` defaults: `edit` / most kinds → **secondary**; `delete` → danger; `create`/`save` → primary. Pass a third macro arg `variant` to override.

## To 1.5.1

From **1.5.0** — CI/test-only fix for Thinking Orb TypeScript types. No host migration.

```bash
composer update nowo-tech/ui-kit-bundle
```

## To 1.5.0

From **1.4.0** — Adds required Twig Extra (REQ-TWIG-004) and Twig-CS-Fixer. Register TwigExtraBundle if Flex did not.

```bash
composer update nowo-tech/ui-kit-bundle
php bin/console cache:clear
```

### Twig Extra Bundle (REQ-TWIG-004)

Hosts that render this bundle's Twig templates must install:

```bash
composer require twig/extra-bundle twig/string-extra
```

and enable `Twig\Extra\TwigExtraBundle\TwigExtraBundle`. Flex recipes usually register it automatically.

### Twig-CS-Fixer (maintainers)

Package maintainers: `composer twig:lint` / `composer twig:fix` use `.twig-cs-fixer.php` over `src/` (and `templates/` when present).

## From 1.3.x to 1.4.0

**Additive** Twig/CSS/JS API — no breaking changes for existing macros/partials.

```bash
composer update nowo-tech/ui-kit-bundle
php bin/console assets:install
```

Optional:

- Include new scripts (`nowo-ui-toast.js`, `nowo-ui-confirm.js`, `nowo-ui-page-loader.js`, `nowo-ui-theme.js`, `nowo-ui-orb.js`) where you adopt those partials.
- Page loader: pass `visual: 'orb'` to use Thinking Orbs instead of the CSS spinner (default remains `spinner`).
- Shell: include `_width_toggle.html.twig` for full ↔ content main width (persisted in `localStorage`).
- Migrate host/feature UI toward kit partials ([ADOPTION.md](ADOPTION.md), [STIMULUS.md](STIMULUS.md)).
- Contributors: `pnpm run build` now emits **seven** IIFEs (adds `orb`). See [THIRD_PARTY.md](THIRD_PARTY.md) for the Thinking Orbs MIT notice.

`ui.badge('success')` sets a variant; `ui.badge('tailwind')` remains a framework override (unchanged BC).

If `icon_set: ux_icon`, install `symfony/ux-icons` — the Twig call lives in `_icon_ux.html.twig` so other icon sets compile without that package.

## From 1.2.x to 1.3.0

**No breaking Twig/CSS/JS API changes** for application consumers.

```bash
composer update nowo-tech/ui-kit-bundle
php bin/console assets:install
```

Optional:

- Adopt Flex recipe defaults in `config/packages/nowo_ui_kit.yaml` if you previously copied config by hand ([RECIPE.md](RECIPE.md)).
- Contributors: use `make setup-hooks`, Docker `make test` / `make coverage-check`, and FrankenPHP demos (`make -C demo up-symfony8`).

## From 1.2.0 to 1.2.1

No consumer-facing changes. CI-only fix for `pnpm/action-setup` vs `packageManager`.

```bash
composer update nowo-tech/ui-kit-bundle
```

## From 1.1.x to 1.2.0

Additive for consumers of published `js/*.js` paths (same asset URLs).

Maintainers / contributors building from source:

```bash
pnpm install
pnpm run build
```

Hand-edited `src/Resources/public/js/*.js` is no longer the source of truth — edit TypeScript under `src/Resources/assets/src/` and rebuild.

## From 1.0.x to 1.1.0

Additive release — no breaking Twig/CSS API changes.

1. `composer update nowo-tech/ui-kit-bundle`
2. `php bin/console assets:install` (rebuild assets with `pnpm run build` if developing from git)
3. Optionally adopt chrome partials:

```twig
<script src="{{ asset('js/nowo-ui-shell.js', 'nowo_ui_kit') }}" defer></script>
{% include '@NowoUiKitBundle/partials/_shell.html.twig' with { … } %}
```

## From nothing to 1.0.0

Initial release — no upgrade path.

### Install

```bash
composer require nowo-tech/ui-kit-bundle:^1.0
php bin/console assets:install
```

```yaml
# config/packages/nowo_ui_kit.yaml
nowo_ui_kit:
    css_framework: bootstrap5   # or: tailwind | foundation | custom | …
    icon_set: bootstrap-icons
```

Twig namespace: `@NowoUiKitBundle/…`  
Overrides: `templates/bundles/NowoUiKitBundle/<subpath>`  
Asset package: `nowo_ui_kit` (`asset('css/nowo-ui.css', 'nowo_ui_kit')`).

See [USAGE.md](USAGE.md) and [CONFIGURATION.md](CONFIGURATION.md).
