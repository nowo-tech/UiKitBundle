# Usage — Nowo UiKit Bundle

## Table of contents

- [Import macros](#import-macros)
- [Partials](#partials)
  - [Form actions order (2.66)](#form-actions-order-266)
  - [Forms in the partials (REQ-TWIG-005)](#forms-in-the-partials-req-twig-005)
- [Assets](#assets)
- [Locale tabs (2.5)](#locale-tabs-25)
  - [Migrating your locale UI](#migrating-your-locale-ui)
- [Page loader and page transitions](#page-loader-and-page-transitions)
- [Native `<dialog>` modals in `nowo-ui-modal.js` (2.33)](#native-dialog-modals-in-nowo-ui-modaljs-233)
- [Open a modal on load (deep link)](#open-a-modal-on-load-deep-link)
- [Filter bar and data table (opt-in)](#filter-bar-and-data-table-opt-in)
- [List scaffold filter options (2.30)](#list-scaffold-filter-options-230)
  - [Phone sheet (2.65)](#phone-sheet-265)
- [List filters standard (2.72)](#list-filters-standard-272)
- [Names inside the filter fields (2.96)](#names-inside-the-filter-fields-296)
  - [A bar of your own](#a-bar-of-your-own)
  - [Test it](#test-it)
- [Sortable column headers (2.20)](#sortable-column-headers-220)
  - [Server-side lists](#server-side-lists)
  - [Client-side tables](#client-side-tables)
  - [Host tables and customizable listings](#host-tables-and-customizable-listings)
- [Detail pages (2.21)](#detail-pages-221)
- [Live item attributes (2.23)](#live-item-attributes-223)
- [Pagination modes (2.23)](#pagination-modes-223)
  - [Keyset cursors with infinite scroll (2.77)](#keyset-cursors-with-infinite-scroll-277)
- [Provider-dependent fields (2.23)](#provider-dependent-fields-223)
- [Host chrome (1.17, opt-in)](#host-chrome-117-opt-in)
  - [Responsive table](#responsive-table)
  - [Foldable filter card](#foldable-filter-card)
  - [Card corner tab](#card-corner-tab)
  - [Disclosure chevron](#disclosure-chevron)
  - [Back link](#back-link)
  - [Page-edge tab and route links](#page-edge-tab-and-route-links)
  - [Edge tabs under the header (2.90)](#edge-tabs-under-the-header-290)
  - [Page-edge tabs on phones (2.41)](#page-edge-tabs-on-phones-241)
  - [Thin scrollbars](#thin-scrollbars)
  - [Morphicons (animated icons)](#morphicons-animated-icons)
- [Listing customizer](#listing-customizer)
  - [Host example](#host-example)
  - [Server-side store](#server-side-store)
  - [Scopes (2.33)](#scopes-233)
  - [Multi-select filter (2.14)](#multi-select-filter-214)
  - [Date-range filter (2.15)](#date-range-filter-215)
- [Guided tour](#guided-tour)
- [Kit templates (2.6)](#kit-templates-26)
  - [Error pages](#error-pages)
  - [Confirm dialog](#confirm-dialog)
  - [App shell](#app-shell)
  - [Full-height sidebar layout (2.32)](#full-height-sidebar-layout-232)
  - [Inset sidebar style (2.52)](#inset-sidebar-style-252)
  - [Compact pagination](#compact-pagination)
  - [Keyset pager (2.56)](#keyset-pager-256)
  - [Auth panel brand (2.44)](#auth-panel-brand-244)
- [Pre-paint theme boot](#pre-paint-theme-boot)
- [App chrome (aside, avatar, user menu, footer)](#app-chrome-aside-avatar-user-menu-footer)
  - [Avatars (2.26)](#avatars-226)
- [Sidebar rail (opt-in)](#sidebar-rail-opt-in)
- [Side panel and drawer (2.25)](#side-panel-and-drawer-225)
  - [Drawer breakpoint and remembered state (2.48)](#drawer-breakpoint-and-remembered-state-248)
- [Collapsible column rail (2.48)](#collapsible-column-rail-248)
- [Shell focus mode (2.55)](#shell-focus-mode-255)
  - [How a bundle adds its toggle](#how-a-bundle-adds-its-toggle)
  - [Regions and the keep list](#regions-and-the-keep-list)
  - [Offset tokens (2.57)](#offset-tokens-257)
  - [Keyboard](#keyboard)
  - [Memory, fullscreen, accessibility](#memory-fullscreen-accessibility)
  - [Events and API](#events-and-api)
- [Reading column and wide content (2.48)](#reading-column-and-wide-content-248)
- [Empty-state media (2.94)](#empty-state-media-294)
- [Copied state of copy buttons (2.94)](#copied-state-of-copy-buttons-294)
- [Remote form dialog (2.28)](#remote-form-dialog-228)
  - [Replacing the open dialog (2.94)](#replacing-the-open-dialog-294)
  - [A small form in the dialog (2.97)](#a-small-form-in-the-dialog-297)
  - [Multi-step flows (2.33)](#multi-step-flows-233)
  - [Header names (2.33)](#header-names-233)
  - [Stimulus runtime (2.70)](#stimulus-runtime-270)
  - [Remote dialog content opened directly (2.73)](#remote-dialog-content-opened-directly-273)
  - [Owning page parameters: map, defaults, resolver (2.74)](#owning-page-parameters-map-defaults-resolver-274)
  - [Owning page chosen by record: `pages` (2.82)](#owning-page-chosen-by-record-pages-282)
- [Small element options (2.34)](#small-element-options-234)
- [Tree: lazy children, drop rules and load errors (2.89)](#tree-lazy-children-drop-rules-and-load-errors-289)
  - [Styling hooks (2.91)](#styling-hooks-291)
  - [Lazy children](#lazy-children)
  - [Load errors](#load-errors)
  - [Drag and drop rules](#drag-and-drop-rules)
  - [Node context menu (2.92)](#node-context-menu-292)
  - [Actions of lazy nodes](#actions-of-lazy-nodes)
  - [DOM ids and repeated nodes](#dom-ids-and-repeated-nodes)
- [Focusable scroll regions (2.28)](#focusable-scroll-regions-228)
- [Dialog back button](#dialog-back-button)
- [Emoji picker](#emoji-picker)
- [Combobox](#combobox)
- [Context menus](#context-menus)
  - [Opt in](#opt-in)
  - [Attribute and event contract](#attribute-and-event-contract)
  - [What the context menu mirrors](#what-the-context-menu-mirrors)
  - [When the browser's menu stays](#when-the-browsers-menu-stays)
  - [Keyboard, pointer and touch (WAI-ARIA menu)](#keyboard-pointer-and-touch-wai-aria-menu)
  - [Rows, separators and the phone bottom sheet (2.58)](#rows-separators-and-the-phone-bottom-sheet-258)
  - [Placement, CSP and theming](#placement-csp-and-theming)
  - [For bundles (TaskBoard, ChatKit, Wiki…)](#for-bundles-taskboard-chatkit-wiki)
- [Show more](#show-more)
- [Image crop](#image-crop)
  - [Image crop attribute contract](#image-crop-attribute-contract)
  - [How the crop is made (decisions)](#how-the-crop-is-made-decisions)
  - [Image crop accessibility contract](#image-crop-accessibility-contract)
  - [Host recipe: InstanceSettings image fields](#host-recipe-instancesettings-image-fields)
  - [Host recipe: avatars](#host-recipe-avatars)
- [Image input (2.47)](#image-input-247)
- [Sortable](#sortable)
  - [Markup](#markup)
  - [Events: the host does the write](#events-the-host-does-the-write)
  - [Keyboard](#keyboard-1)
  - [Touch](#touch)
  - [Sortable accessibility contract](#sortable-accessibility-contract)
  - [Theming and hooks](#theming-and-hooks)
  - [Testing on a real device](#testing-on-a-real-device)
- [Overlays and the shell (2.28)](#overlays-and-the-shell-228)
- [Menus in the top layer (2.94)](#menus-in-the-top-layer-294)
- [Menu semantics (2.28)](#menu-semantics-228)
  - [Menu toggle badge (2.90)](#menu-toggle-badge-290)
- [Header priority «more» menu (2.90)](#header-priority-more-menu-290)
- [Compact header (2.27)](#compact-header-227)
  - [Page header variants (2.39)](#page-header-variants-239)
  - [Tabs and actions on one row (2.48)](#tabs-and-actions-on-one-row-248)
- [Form-level errors in the form scaffolds (2.81)](#form-level-errors-in-the-form-scaffolds-281)
- [Tab overflow buttons (2.80)](#tab-overflow-buttons-280)
  - [Priority+ rows: `overflow: 'more'` (2.85)](#priority-rows-overflow-more-285)
  - [Tab by tab: `overflow_step` (2.88)](#tab-by-tab-overflow_step-288)
  - [Per-request overflow mode (2.88)](#per-request-overflow-mode-288)
- [Overriding templates (REQ-TWIG-001)](#overriding-templates-req-twig-001)
  - [Override vs upgrade](#override-vs-upgrade)
  - [Overridable `<subpath>` values](#overridable-subpath-values)
  - [Freeze rule](#freeze-rule)
  - [Procedure](#procedure)
- [Remap CSS tokens](#remap-css-tokens)
- [Using it from a DDD / hexagonal application](#using-it-from-a-ddd--hexagonal-application)
  - [Standard host](#standard-host)
  - [DDD host](#ddd-host)
- [Admin components (2.61)](#admin-components-261)
  - [Data tables](#data-tables)
  - [Data display](#data-display)
  - [Form patterns](#form-patterns)
  - [Feedback and overlays](#feedback-and-overlays)
  - [Navigation patterns](#navigation-patterns)
- [One-time secrets (2.69)](#one-time-secrets-269)
- [Dates for people (2.75)](#dates-for-people-275)
  - [Host formatter](#host-formatter)
  - [Twig filters](#twig-filters)
- [Feature bundles](#feature-bundles)
- [Demo platform shell (2.60)](#demo-platform-shell-260)
- [Kitchen sink](#kitchen-sink)
- [Related docs](#related-docs)
- [Toasts in a host](#toasts-in-a-host)
  - [Where the toasts stand (2.97)](#where-the-toasts-stand-297)
  - [Toasts and dialogs (2.97)](#toasts-and-dialogs-297)
  - [Toasts that your script appends (2.97)](#toasts-that-your-script-appends-297)
  - [After the dialogs (2.97)](#after-the-dialogs-297)
- [Browser console](#browser-console)

## Import macros

```twig
{% import '@NowoUiKitBundle/macros/ui.html.twig' as ui %}

<button class="{{ ui.btn('primary') }}">Primary</button>
<button class="{{ ui.btn('danger', 'sm') }}">Delete</button>
{# Pass a framework override (feature bundle’s own css_framework): #}
<button class="{{ ui.btn('primary', null, 'tailwind') }}">Tailwind</button>

<div class="{{ ui.toolbar() }}">…</div>
<div class="{{ ui.table_wrap() }}"><table class="{{ ui.table() }}">…</table></div>
<span class="{{ ui.badge('success') }}">OK</span>
<div class="{{ ui.card() }}">…</div>
<div class="{{ ui.progress() }}"><div class="{{ ui.progress_bar() }}" style="width:40%"></div></div>
<span class="{{ ui.spinner('sm') }}"></span>
```

Macros always emit semantic `nowo-ui-*` classes. Named stacks also emit Bootstrap / Tailwind / Foundation classes. With `custom` or `none`, only `nowo-ui-*` remain.

`ui.badge()` keeps BC: `ui.badge('tailwind')` is still a framework override; `ui.badge('success')` / `ui.badge('danger', 'bootstrap5')` set variants.

Twig globals (from config):

- `nowo_ui_kit_css_framework`
- `nowo_ui_kit_icon_set`
- `nowo_ui_kit_row_actions_display`

## Partials

| Subpath | Purpose |
|---------|---------|
| `partials/_pagination.html.twig` | Server-side pagination |
| `partials/_empty.html.twig` | Empty state |
| `partials/_flashes.html.twig` | Inline Symfony flashes |
| `partials/_toasts.html.twig` | Fixed toast stack from flashes (string or `{title, message}`). 2.9: `toast_roles`, `timeouts`, `toast_classes`, `toast_type_classes` and the blocks `toast_attributes` / `toast_text` / `toast_dismiss_attributes` — see [Toasts in a host](#toasts-in-a-host) |
| `partials/_row_actions.html.twig` | Edit / delete / view / copy cluster (`display`: `icon` \| `text` \| `icon_text`) |
| `partials/_header_slot.html.twig` | 2.84: host header actions slot (providers tagged `nowo_ui_kit.header_actions_provider`) — see [HEADER_SLOT.md](HEADER_SLOT.md) |
| `partials/_page_header.html.twig` | Title + intro + toolbar HTML |
| `partials/_tabs.html.twig` | Tab **link** nav (no JS). In-page panels: `nowo-ui-tabs.js` / Stimulus `tabs` peer. 2.16: `icon` per item; the host's `data-tab-style` (`text`, `icon-text`, `icon`) on `<html>` picks what shows. 2.80: `overflow: 'scroll_buttons'` (or `theme.tabs_overflow`) keeps the tabs on one scrolling row with chevron buttons — see [Tab overflow buttons](#tab-overflow-buttons-280); 2.88: `overflow_step: 'tab'` (one tab per click, hold to repeat) and a per-request mode resolver |
| `partials/_filters.html.twig` | Search + apply/clear + actions slot |
| `partials/_filter_actions.html.twig` | Opt-in filter bar actions: optional pager row + Filter + Clear on one row. See [Filter bar and data table](#filter-bar-and-data-table-opt-in) |
| `partials/_form_actions.html.twig` | Form actions row (2.66, theme partial `form_actions`): page forms follow `theme.form_actions_order` (default `primary_first` since 2.66.1, opt-in `cancel_first`); dialog rows keep Cancel first. See [Form actions order](#form-actions-order-266) |
| `partials/_open_modal_on_load.html.twig` | CSP-safe JSON island that opens a modal on load (`?new=1` deep link). See [Open a modal on load](#open-a-modal-on-load-deep-link) |
| `partials/_card.html.twig` | Card / panel (header/body/footer) |
| `partials/_modal_shell.html.twig` | Modal shell (Bootstrap-JS structure, kept for BC) |
| `partials/_dialog.html.twig` | Generic native `<dialog>` (2.1, framework-free; `data-nowo-ui-dialog-open="<id>"`, `js/nowo-ui-dialog.js`) — preferred in page-contract bundles. `placement: 'end'` / `'start'` (2.12) turns it into a full-height **side panel** sliding in from that edge; with `data-nowo-ui-dialog-src="<url>"` on the opener it loads the panel content on demand (help, manuals, customizers) while the opener's `href` stays the no-JS fallback |
| `partials/_confirm.html.twig` | Confirm `<dialog>` (host owns POST+CSRF) |
| `partials/_page_loader.html.twig` | Page loader: veil (`visual: spinner\|orb`) or minimal indicator (`bar`, `bar_loop`, `bar_spinner`, `corner_spinner`, `dots`, `glow`, `corner_mark`). See [Page loader and page transitions](#page-loader-and-page-transitions) |
| `partials/_page_transition.html.twig` | Cross-document page transitions (View Transitions, `<head>`, no JS) |
| `partials/_thinking_orb.html.twig` | Thinking orb canvas (`data-nowo-ui-orb`) |
| `partials/_release_version.html.twig` | Installed-version button + lazy GitHub release dialog (optional `release_check`; renders nothing while disabled). See [CONFIGURATION.md](CONFIGURATION.md#release-check) |
| `partials/_brand.html.twig` | Brand mark (text / img / SVG) |
| `partials/_theme_toggle.html.twig` | Light/dark toggle |
| `partials/_width_toggle.html.twig` | Main full width ↔ content toggle |
| `partials/_locale_switcher.html.twig` | Locale menu (host supplies URLs/forms) |
| `partials/_kebab.html.twig` | Overflow / kebab menu |
| `partials/_burger.html.twig` | Burger / aside toggle |
| `partials/_avatar.html.twig` | Avatar initials or image |
| `partials/_aside.html.twig` | Left sidebar (flat or nested `children`) |
| `partials/_aside_nav_items.html.twig` | Recursive nav items (internal) |
| `partials/_user_menu.html.twig` | Avatar dropdown + links + logout |
| `partials/_footer.html.twig` | Site footer |
| `partials/_shell.html.twig` | Composed chrome |
| `partials/_tour.html.twig` | Guided page tour (2.13): edge tab + Stimulus peer `product-tour` (driver.js). See [Guided tour](#guided-tour) |
| `components/_icon.html.twig` | Icon by `icon_set` |
| `macros/ui.html.twig` | Class macros |
| `demo/kitchen_sink.html.twig` | Full component showcase |

Example:

```twig
{% include '@NowoUiKitBundle/partials/_pagination.html.twig' with {
    pagination: { page: 1, per_page: 20, total: 100, total_pages: 5 },
    item_count: 20,
    route: 'app_items',
    route_params: {},
    query: { q: app.request.query.get('q') }
} %}
```

Row actions (inherits `nowo_ui_kit_row_actions_display`; override with `display`). Full contract: [ROW_ACTIONS.md](ROW_ACTIONS.md).

```twig
{% include '@NowoUiKitBundle/partials/_row_actions.html.twig' with {
    actions: [
        { kind: 'view', href: path('app_item_show', { id: item.id }) },
        { kind: 'edit', href: path('app_item_edit', { id: item.id }) },
        { kind: 'delete', tag: 'button', confirm_id: 'delete-' ~ item.id }
    ]
} %}

{# Visible labels instead of icon-only #}
{% include '@NowoUiKitBundle/partials/_row_actions.html.twig' with {
    display: 'text',
    actions: [
        { kind: 'edit', href: path('app_item_edit', { id: item.id }) },
        {
            kind: 'delete',
            method: 'POST',
            href: path('app_item_delete', { id: item.id }),
            csrf_token: csrf_token('delete' ~ item.id)
        }
    ]
} %}
```

Confirm trigger:

```twig
<button type="button" class="{{ ui.btn('danger') }}"
    {{ ui.confirm_toggle_attrs() }} {{ ui.confirm_target_attr('delete-item') }}>
    Delete
</button>
{% include '@NowoUiKitBundle/partials/_confirm.html.twig' with {
    id: 'delete-item',
    title: 'Delete?',
    body: '<p>Irreversible.</p>',
    footer: confirm_footer_html
} %}
```

### Form actions order (2.66)

Page forms follow `nowo_ui_kit.theme.form_actions_order`:

- **`primary_first`** — the default (2.66.1 restores the 2.65 default, owner decision 2026-11-22): the primary first,
  then the secondary actions, then Cancel. The form scaffold (`page/form.html.twig`) prints the 2.65 row byte for byte.
- **`cancel_first`** — opt-in: Cancel (secondary) first, then the primary on the right, like the dialog footers. Hosts
  that want it set:

  ```yaml
  nowo_ui_kit:
      theme:
          form_actions_order: cancel_first
  ```

Dialogs keep **Cancel first** whatever the option says: the `dialog` / `confirm_dialog` footers, a dialog form
fragment (Cancel closes the dialog: `cancel_dialog`, or `data-nowo-ui-dialog-close` in `cancel_attrs`), the full-page
confirm and the wizard (*Back*, *Next*). A bundle form that writes its own row (a dialog fragment, a setup step)
includes the `form_actions` partial instead of hand-written buttons:

```twig
{{ form_start(form, {attr: {class: nowo_ui_class('form', bundle)}}) }}
    {% for child in form %}{% if not child.rendered %}{{ form_row(child) }}{% endif %}{% endfor %}
    {# dialog fragment: Cancel closes the UiKit dialog; on a page pass cancel_href instead #}
    {{ include(nowo_ui_partial('form_actions', bundle), {submit_label: 'import.submit'|trans({}, 'NowoXBundle'), cancel_dialog: true, bundle: bundle}, false) }}
{{ form_end(form) }}
```

```html
<div class="nowo-ui-form__actions" data-nowo-ui-form-actions="cancel_first">
    <button type="button" class="nowo-ui-btn nowo-ui-btn--secondary" data-nowo-ui-dialog-close data-nowo-ui-form-cancel>Cancel</button>
    <button type="submit" class="nowo-ui-btn nowo-ui-btn--primary">Import</button>
</div>
```

- The DOM order is the visual and the focus order: the kit never reverses it with CSS `order` / `row-reverse`, and a
  host theme must not either (WCAG 2.4.3). Cancel is a link or a `type="button"` button, so Enter in a field still
  submits the primary.
- On a phone the row wraps in the same order: the primary stays last, at the end of the row (or on its own line below
  Cancel when the labels do not fit), nearest the thumb.
- The partial option `order` (`cancel_first` / `primary_first`) wins per row, over the theme and the dialog rule.
- Bundles opt their page contract test into the rule with `formActionsOrderChecked(): true`: it follows the configured
  order (`assertFormActionsOrder()`), so a bundle test never hard-codes Cancel first for page forms
  ([PAGE_CONTRACT](PAGE_CONTRACT.md#form-actions-order-266)).

### Forms in the partials (REQ-TWIG-005)

UiKit views never print a hand-written `<form>` / `<input>` / `<select>` / `<textarea>`: every form renders through a
Symfony Form Type with `form_start`, the child loop (`{% for child in form %}{% if not child.rendered %}{{ form_row(child)
}}{% endif %}{% endfor %}`) and `form_end`. When a partial takes plain values instead of a `FormView`, UiKit builds the
Form Type itself (Twig `nowo_ui_form(kind, options)`, `Form\UiFormViews`, standalone factory with core types and the
`form_div_layout` + `form/nowo_ui_kit_fields.html.twig` themes only, so host themes do not change the markup):

| Partial | Form Type (2.19 unless noted) | Request (unchanged) |
| --- | --- | --- |
| `action` / `confirm` (POST `View\Action` with `csrfToken`) | `ActionCsrfType` (2.18) | POST, `csrfField` (`_token`), `_method` |
| `row_actions` (1.x hash, `method: POST`) | `HiddenFieldsType` | POST `href`, `csrf_field` = `csrf_token` |
| `user_menu` (`logout_path` + `logout_csrf`) | `HiddenFieldsType` | POST, `_csrf_token` |
| `locale_switcher` (entry with `form_action`) | `HiddenFieldsType` | POST, `csrf_field`, `redirect` |
| `filters` | `SearchFilterType` | GET (or `method`), `?q=` (`q_name`) |
| `pagination_compact` (per page) | `PerPageType` | GET, other query parameters + `per_page` |
| `segmented` (plain `name`) | `CheckboxType` view named `name` (`a` / `a[b]`) | same name and value |

Controllers keep validating with `isCsrfTokenValid()` on the same field. Without symfony/form (or its Twig extension),
or with a field name that is not a form field name (`token[x]`, `filter.status`, `tags[]`), the partials print their
2.x raw markup with a deprecation (removed in 3.0). Host overrides and demos must not reintroduce raw form markup:
`make check-no-raw-html-form` (part of `release-check`) fails on it outside the form themes, the deprecated
`*_legacy` fallbacks and `{# twig-005-ignore: … #}` controls that are never submitted (the nameless type-to-confirm
input).

## Assets

Named package **`nowo_ui_kit`** (REQ-ASSETS-004), `base_path` `/bundles/nowouikit`.

Sources are **TypeScript** under `src/Resources/assets/src/`, built with **Vite + pnpm** to `src/Resources/public/js/*.js` (REQ-ASSETS-001):

```bash
pnpm install
pnpm run build
```

```twig
<link rel="stylesheet" href="{{ asset('css/nowo-ui.css', 'nowo_ui_kit') }}">
<script src="{{ asset('js/nowo-ui-modal.js', 'nowo_ui_kit') }}" defer></script>
<script src="{{ asset('js/nowo-ui-shell.js', 'nowo_ui_kit') }}" defer></script>
<script src="{{ asset('js/nowo-ui-toast.js', 'nowo_ui_kit') }}" defer></script>
<script src="{{ asset('js/nowo-ui-confirm.js', 'nowo_ui_kit') }}" defer></script>
<script src="{{ asset('js/nowo-ui-page-loader.js', 'nowo_ui_kit') }}" defer></script>
<script src="{{ asset('js/nowo-ui-clipboard.js', 'nowo_ui_kit') }}" defer></script>
<script src="{{ asset('js/nowo-ui-tabs.js', 'nowo_ui_kit') }}" defer></script>
<script src="{{ asset('js/nowo-ui-theme.js', 'nowo_ui_kit') }}" defer></script>
{# nowo-ui-theme-boot.js: blocking, in <head> — prefer partials/_theme_boot.html.twig (inline + nonce) #}
<script src="{{ asset('js/nowo-ui-orb.js', 'nowo_ui_kit') }}" defer></script>
<script src="{{ asset('js/nowo-ui-release.js', 'nowo_ui_kit') }}" defer></script>{# only with release_check #}
<script src="{{ asset('js/nowo-ui-open-modal.js', 'nowo_ui_kit') }}" defer></script>{# only with _open_modal_on_load #}
```

Strict CSP: kit scripts are external files (no inline JS, no `on*=` handlers). When your CSP uses nonces, pass the per-request nonce your app stores in the request attribute `csp_nonce`: `nonce="{{ app.request.attributes.get('csp_nonce') }}"`.

Run `php bin/console assets:install` after install/update.

`nowo-ui-modal.js` handles `data-nowo-modal-open` / `data-nowo-modal-close` for `custom` / `none` / `tailwind`. Bootstrap stacks use `data-bs-*` and do not require this script for open/close.

`nowo-ui-shell.js` toggles the left aside via `data-nowo-ui-burger`, nested groups via `data-nowo-ui-nav-group-toggle`, and main width via `data-nowo-ui-width-toggle`.

`nowo-ui-clipboard.js` copies via `data-nowo-ui-clipboard*` (text or same-origin URL). `nowo-ui-tabs.js` switches in-page panels via `data-nowo-ui-tabs*` (Twig `_tabs` remains link navigation); 2.5: keyboard, `invalid`, `nowo-ui:tabs:change`, nesting and morph re-sync — see [Locale tabs](#locale-tabs-25).

`nowo-ui-release.js` lazily fetches the release-status JSON the first time a `dialog[data-nowo-ui-release]` opens (`_release_version.html.twig`).

Optional Stimulus peers: `src/Resources/assets/stimulus-peers/` — see [STIMULUS.md](STIMULUS.md).

`nowo-ui-orb.js` mounts Thinking Orbs on `canvas[data-nowo-ui-orb]` (local MIT canvas engine; no CDN). Use `_thinking_orb.html.twig` or `_page_loader.html.twig` with `visual: 'orb'`.

## Locale tabs (2.5)

One panel per locale behind a WAI-ARIA tab list: the shared building block for every per-locale CRUD field (title /
body / slug / SEO text per language). FormKit 2.13+ renders its `locale_tabs` option and `TranslatableMapType` through
this partial when UiKit is installed; hosts and bundles with their own markup call it directly.

```twig
{% set panels = [] %}
{% for locale in ['es', 'en', 'fr'] %}
    {% set html %}
        {{ form_row(form['name_' ~ locale]) }}
        {{ form_row(form['description_' ~ locale]) }}
    {% endset %}
    {% set panels = panels|merge([{
        locale: locale,
        content: html,
        invalid: not form['name_' ~ locale].vars.valid or not form['description_' ~ locale].vars.valid,
    }]) %}
{% endfor %}
{{ include(nowo_ui_partial('locale_tabs'), {
    id: 'permission-i18n',
    panels: panels,
    default_locale: 'es',
    required_locales: ['es'],
}, false) }}
```

Load `js/nowo-ui-tabs.js` (the `scripts` partial and the UiKit layouts already do) and `css/nowo-ui.css`.

| Parameter | Default | Notes |
|---|---|---|
| `panels` | — (required) | list of `{locale, content, label?, name?, invalid?, required?, dir?, attr?}`. `content` is the panel HTML: a Twig `Markup` (a `{% set %}…{% endset %}` capture) prints as is, a plain string is escaped. `label` = tab text (default `ES`), `name` = language name for the legend and screen readers (default `nowo_ui_locale_name(locale)`), `dir` default `nowo_ui_locale_dir(locale)` |
| `id` | random | DOM prefix: tab ids `<id>-<locale>`, buttons `tab-<id>-<locale>`, panels `tab-<id>-<locale>-panel` |
| `label` | `locale_tabs.label` ("Languages") | `aria-label` of the tab list (`Label` or string) |
| `default_locale` | first panel | ★ marker + "default language" for screen readers; listed first (`default_first: false` keeps the given order) |
| `required_locales` | `[]` | `*` marker + "required" (a panel's own `required` wins) |
| `active_locale` | request locale when listed, else `default_locale` | initially open panel |
| `activate_invalid` | `true` | open the first invalid panel when the active one has no errors |
| `mark_default`, `default_marker`, `required_marker`, `error_marker` | `true`, `★`, `*`, `!` | visible markers (always `aria-hidden`, the meaning is in the screen-reader text) |
| `legend` | `true` | `<legend>` per panel (the heading of the no-JS view, visually hidden once tabs are active) |
| `progressive` | `true` | `false`: tab list visible and inactive panels `hidden` server-side (needs JS to switch, like the 1.x tabs) |
| `stimulus` | `false` | Stimulus identifier (e.g. `'tabs'`) to also emit the peer attributes (`data-controller`, targets `trigger` / `tab` / `list`, `click->tabs#open`) |
| `attr`, `bundle` | | root attributes (no `on*`); per-bundle theme exceptions |

Behaviour:

- **No JavaScript**: every panel is visible as a stacked `<fieldset>` with its `<legend>` ("Spanish ES ★ *"); the
  tab list is `hidden`. `nowo-ui-tabs.js` upgrades the root (`data-nowo-ui-tabs-upgrade` → `data-nowo-ui-tabs-ready`):
  shows the tab list, gives the panels `role="tabpanel"` / `aria-labelledby`, hides the inactive ones.
- **Keyboard** (role `tab` triggers): `ArrowRight` / `ArrowLeft` next / previous with wrap-around (mirrored when the
  tab list is right-to-left), `Home` / `End`, roving `tabindex` (only the selected tab is in the Tab order).
- **Errors**: `invalid: true` marks the tab (`data-invalid`, `!`, "contains errors" in the accessible name) and the
  panel (`data-invalid`). Put `aria-invalid="true"` on the invalid controls themselves (FormKit does it).
- **Browser validation**: when a submit finds an invalid control in a hidden panel, the runtime opens that panel (and
  its parent panels) inside the `invalid` event, so the browser can focus the control and show its message.
- **`nowo-ui:tabs:change`** (bubbling `CustomEvent` on the root): `detail = {tabId, previousTabId, trigger, panel,
  reason}` with `reason` `click` | `keyboard` | `invalid` | `api`. Mount editors that need a visible container there:

  ```js
  document.addEventListener('nowo-ui:tabs:change', (event) => {
    event.detail.panel?.querySelectorAll('[data-editor]:not([data-mounted])').forEach(mountEditor);
  });
  ```

- **Nesting**: each root drives only its own triggers and panels (the nearest `[data-nowo-ui-tabs]`).
- **Live Component / Turbo morph**: a re-render that writes the server attributes back keeps the tab the user chose
  (and re-upgrades the root); new roots inserted later (remote dialogs) are upgraded too.
- **Strict CSP**: no inline script / style / `on*`. `lang` and `dir` are set on each panel (Arabic, Hebrew, Persian,
  Urdu… panels get `dir="rtl"`).
- Theme slots `locale_tabs_nav` (list: the `tabs` look without its bottom margin, 2.5.3), `tab` / `tab_active` (buttons; the runtime swaps both class sets, passed as
  `data-nowo-ui-tabs-tab-class` / `data-nowo-ui-tabs-tab-active-class`), `tab_panel` (panels); tokens
  `--nowo-ui-locale-tabs-gap`, `--nowo-ui-locale-tabs-default`.

`window.nowoUiActivateTab(root | id | selector, tabId)` selects a tab from code (reason `api`).

### Migrating your locale UI

Per-bundle tab markup (own `_locale_tabs.html.twig`, Bootstrap `nav-tabs` + CDN JS, `.as-locale-tab` scripts, radio
hacks, stacked fieldsets) becomes one include. Before:

```twig
<ul class="nav nav-tabs" role="tablist">
  {% for locale in locales %}
    <li class="nav-item"><button class="nav-link{{ loop.first ? ' active' }}" data-bs-toggle="tab"
        data-bs-target="#t-{{ locale }}" type="button">{{ locale|upper }}</button></li>
  {% endfor %}
</ul>
<div class="tab-content">
  {% for locale in locales %}
    <div class="tab-pane{{ loop.first ? ' active' }}" id="t-{{ locale }}">{{ form_row(form['title_' ~ locale]) }}</div>
  {% endfor %}
</div>
```

After (no Bootstrap JS, works without JS, keyboard and error states included):

```twig
{% set panels = [] %}
{% for locale in locales %}
    {% set html %}{{ form_row(form['title_' ~ locale]) }}{% endset %}
    {% set panels = panels|merge([{locale: locale, content: html, invalid: not form['title_' ~ locale].vars.valid}]) %}
{% endfor %}
{{ include(nowo_ui_partial('locale_tabs', 'NowoBlogKitBundle'), {id: 'article-title', panels: panels, default_locale: default_locale, bundle: 'NowoBlogKitBundle'}, false) }}
```

With FormKit installed, prefer its `locale_tabs` option / `TranslatableMapType` (they build the panels for the three
usual shapes: a list of translation entities, `field_<locale>` groups and a JSON `{locale: text}` map) — see
FormKit's [USAGE](https://github.com/nowo-tech/FormKitBundle/blob/main/docs/USAGE.md#locale-tabs). Replace a
`locale-tabs:changed` editor hook with `nowo-ui:tabs:change`.

## Page loader and page transitions

The veil (`visual: spinner` / `orb`) suits slow admin screens. Public sites usually want a **minimal** indicator that never
blocks the page and stays invisible on fast loads:

```twig
{% include '@NowoUiKitBundle/partials/_page_loader.html.twig' with {
    visual: 'bar_spinner',   {# bar | bar_loop | bar_spinner | corner_spinner | dots | glow | corner_mark #}
    active: true,            {# visible from first paint; hidden on window load #}
    stimulus: true,          {# page-loader peer: link interception + leave animation, timing per visual #}
    mark_src: asset('brand/mark.png'), {# corner_mark only #}
} %}
```

Tune colour and corner position with CSS variables on `.nowo-ui-page-loader--minimal`:
`--nowo-ui-page-loader-color` (default `--nowo-ui-primary`), `--nowo-ui-page-loader-corner-bottom`,
`--nowo-ui-page-loader-corner-left` (e.g. add a fixed footer height).

Cross-page fades: include once in `<head>` on every page that should take part (both pages must opt in):

```twig
{% include '@NowoUiKitBundle/partials/_page_transition.html.twig' with {
    style: 'fade_slide',                     {# fade_slide | fade | slide | zoom | blur | wipe | none #}
    persist: {'.site-header': 'site-header'}, {# optional: chrome that stays put (developer values only) #}
} %}
```

It renders a single `<style>` with the request `csp_nonce` (or `nonce:`), so it works under a strict CSP. Browsers
without cross-document View Transitions (e.g. Firefox today) navigate as usual; `prefers-reduced-motion: reduce`
disables it.

## Native `<dialog>` modals in `nowo-ui-modal.js` (2.33)

`js/nowo-ui-modal.js` (the `modal_shell` stacks without Bootstrap) also drives a modal whose root is a native
`<dialog class="nowo-ui-modal">`: opening adds `nowo-ui-modal-open` **and** calls `showModal()` (top layer, `::backdrop`,
native Escape — no portal to `<body>` needed), closing calls `close()`, a native close (Escape, `method="dialog"`)
removes the class, and focus returns to the trigger. A trigger names its modal with `data-nowo-modal-target="<id>"` or,
without it, `data-nowo-modal-open="<id>"` (a leading `#` is ignored; a trigger whose modal is missing keeps its
default action). The document listeners are bound once per page even when the script is loaded twice (IIFE + a host
bundle). `<div>` roots behave as before.

## Open a modal on load (deep link)

Links such as `/admin/items?new=1` can land on the list with the create form already open, without inline JS.
Render the island (only emitted when the request carries the parameter) and load the script after the kit modal scripts:

```twig
{% include '@NowoUiKitBundle/partials/_open_modal_on_load.html.twig' with {
    modal: 'modal-item-form',          {# id of the <dialog> / .nowo-ui-modal root #}
    trigger: 'button.js-new-item',     {# optional: clicked first so kit JS can load the form body #}
    param: 'new',                      {# default; false = always render, keep the URL #}
} %}
<script src="{{ asset('js/nowo-ui-open-modal.js', 'nowo_ui_kit') }}" defer></script>
```

Output: `<script type="application/json" id="nowo-ui-open-modal-on-load">{"modal":…,"trigger":…,"clearParam":"new"}</script>`
(JSON with `<`, `>`, `&`, quotes hex-escaped; request `csp_nonce` or `nonce:` added — the island never executes).
The script clicks the trigger (when given), falls back to opening the modal directly (`<dialog>.showModal()` or the
`nowo-ui-modal-open` class, plus a `show.bs.modal` event with `relatedTarget`), retries every 50 ms for up to 2 s while
kit scripts boot, then removes `?new` from the URL (`history.replaceState`). `window.nowoUiOpenModalOnLoad()` re-runs it.

Vite / Encore hosts can import the side-effect-free helpers instead of loading the IIFE:

```ts
import { openModalOnLoad } from '../vendor/nowo-tech/ui-kit-bundle/src/Resources/assets/src/nowo-ui-open-modal-core';

document.readyState === 'loading'
  ? document.addEventListener('DOMContentLoaded', () => openModalOnLoad())
  : openModalOnLoad();
```

Exports: `OPEN_MODAL_ISLAND_ID`, `readOpenModalConfig(doc, islandId?)`, `isModalOpen(el)`, `tryOpenModal(doc, config)`,
`clearQueryParam(win, param)`, `openModalOnLoad(doc?, win?, maxTries = 40, intervalMs = 50)`.

## Filter bar and data table (opt-in)

New classes only — nothing changes for markup that does not use them.

- **`.nowo-ui-filter-bar`** on the filter `<form>`: flex row, fields and actions aligned on the bottom edge, every
  single-line input / select and the Filter / Clear buttons get one explicit height (`--nowo-ui-control-height`,
  default 38px — WebKit selects are otherwise taller). Compact (34px, `--nowo-ui-control-height-compact`):
  `.nowo-ui-filter-bar--compact` or `[data-ui-density="compact"]` on an ancestor.
  Helpers: `__field` (`--search` wider), `__help` (visually hidden help kept for `aria-describedby`), `__actions`,
  `__actions--pager` (pager + Filter + Clear, one line while they fit), `__pager`, `__submit`, `__clear`.
  The buttons of the `_filter_actions` partial keep a fixed height and one line of text. For a label wider than a phone,
  add this to your own stylesheet, after the kit's:

  ```css
  .nowo-ui-filter-bar .nowo-ui-filter-bar__submit,
  .nowo-ui-filter-bar .nowo-ui-filter-bar__clear {
    box-sizing: border-box;
    height: auto;
    max-width: 100%;
    white-space: normal;
    overflow-wrap: anywhere;
  }
  ```

- **`table.nowo-ui-data-table`**: one header / cell contract for list tables (uppercase muted headers, row hover,
  no border on the last row; works next to `.nowo-ui-table` / Bootstrap `.table`). Tokens
  `--nowo-ui-table-head-py`, `--nowo-ui-table-cell-py`, `--nowo-ui-table-cell-px`, `--nowo-ui-table-font-size`,
  `--nowo-ui-table-head-font-size`; compact via `.nowo-ui-data-table--compact` or `[data-ui-density="compact"]`.

```twig
<form method="get" class="nowo-ui-filter-bar">
    <div class="nowo-ui-filter-bar__field nowo-ui-filter-bar__field--search">{{ form_widget(form.q) }}</div>
    <div class="nowo-ui-filter-bar__field">{{ form_widget(form.status) }}</div>
    {% include '@NowoUiKitBundle/partials/_filter_actions.html.twig' with {
        pager: form.per_page is defined ? form_row(form.per_page, {row_attr: {class: 'nowo-ui-filter-bar__pager'}}) : null,
        clear_href: path('app_items'),
    } %}
</form>

<table class="nowo-ui-data-table">…</table>
```

`_filter_actions` options: `pager` (pre-rendered trusted HTML — no Symfony Form dependency in the kit), `clear_href`,
`submit_label` / `clear_label` (default `filters.apply` / `filters.clear`), `submit_class` / `clear_class`
(default `ui.btn('primary')` / `ui.btn('secondary')`), `framework`.

Icon actions (1.15): `submit_icon` / `clear_icon` render an icon through `components/_icon.html.twig`
(`nowo_ui_kit.icon_set`; canonical kinds such as `filter` / `close`, or any icon name of the set) before the label.
`icon_only: true` hides the visible label of the buttons that have an icon: the label stays as a visually-hidden
text, `title` and `aria-label`, and the button becomes square (`.nowo-ui-filter-bar__action--icon-only`). Without
any icon option the output is unchanged.

```twig
{% include '@NowoUiKitBundle/partials/_filter_actions.html.twig' with {
    clear_href: path('app_items'),
    submit_icon: 'filter',
    clear_icon: 'close',
    icon_only: true,
} %}
```

Recommended icon-only pair (1.17): **Filter** = funnel, **Clear filters** = funnel with a slash. With
`icon_set: ux_icon` pass the Tabler names directly; with the other sets use the canonical kinds `filter` /
`filter_off` (1.17: `ti ti-filter-off`, Bootstrap Icons `bi-x-circle`, inline SVG funnel with a slash):

```twig
{% include '@NowoUiKitBundle/partials/_filter_actions.html.twig' with {
    clear_href: path('app_items'),
    submit_icon: 'tabler:filter',      {# or 'filter' #}
    clear_icon: 'tabler:filter-off',   {# or 'filter_off' #}
    icon_only: true,
} %}
```

## List scaffold filter options (2.30)

The list scaffold's filter card (`page/_list_filters.html.twig`, partial `list_filters`) takes host options from
`nowo_ui_kit.theme.pages.list.filters` and per-call options from `ListPage`, so a host gets its filter card (fold
toggle, icon-only buttons, grid) **without overriding the `list_filters` partial**. Unset, the output is byte-identical
to 2.29 (`tests/Unit/PageContract/ListFilters230BcTest.php`, fixtures `tests/Fixtures/bc-2.29`).

```yaml
# config/packages/nowo_ui_kit.yaml — e.g. Symfony Beacon's filter card
nowo_ui_kit:
    theme:
        pages:
            list:
                filters:
                    display: icon                                   # text | icon | icon_text (null = 2.29)
                    submit_icon: 'tabler:filter'                    # default filter
                    clear_icon: 'tabler:filter-off'                 # default filter_off (plain clear link)
                    submit_class: 'btn-primary btn-icon issue-filters__submit'
                    clear_class: 'btn-ghost btn-icon issue-filters__clear'
                    grid: 'repeat(auto-fill, minmax(min(100%, 13rem), 1fr))'   # or auto-fit (default) / auto-fill
                    fold:
                        enabled: true
                        cookie: beacon_filters_collapsed            # default nowo_ui_filters_collapsed
                        cookie_path: /                              # default /
                        icons: { expanded: 'tabler:chevron-up', collapsed: 'tabler:chevron-down' }
                        testids: true                               # filters-collapse-toggle / -summary
                        morph: true                                 # <morph-icon> (assets/morphicons)
```

| Option | Effect |
| --- | --- |
| `display` | default of `ListPage::filtersDisplay` for the apply / clear / extra filter buttons (`ListPage::filtersDisplay` and `Action::display` win). Set, the plain clear link (`filtersClearHref`) follows it too (2.29: text only). Icon-only buttons keep a visually hidden label plus `aria-label` / `title` from the translations (`filters.apply`, `filters.clear`, or the Action label) and get the `btn_icon` slot; `icon_set: none` keeps text |
| `submit_icon` / `clear_icon` | icons (names for `components/_icon.html.twig`) of the apply button and the plain clear link; `filtersSubmit->icon` wins |
| `submit_class` / `clear_class` | host classes **replacing** the `btn_<variant>` slot classes of the apply button and of the clear button (plain link or `filtersClear` Action); the hooks `nowo-ui-filters__submit` / `nowo-ui-action--<kind>` and, icon-only, the `btn_icon` slot stay |
| `grid` | `auto-fit` (default: a lone filter stretches across the card), `auto-fill` (modifier class `nowo-ui-filters--grid-auto-fill`: empty tracks keep their width) or a `grid-template-columns` track list, printed as the token `--nowo-ui-filters-grid-columns` by `nowo_ui_tokens()` (no inline style; validated: letters, digits, spaces and `. , % ( ) + * / -`, balanced parentheses, no `url()`, no `/*` or `*/`, at most 200 characters). An explicit `theme.tokens.filters-grid-columns` wins |
| `fold` | the fold toggle of `partials/_filters_collapse.html.twig` as the first child of the form: a `<button aria-expanded aria-controls="<form id>">` (the form gets `id="nowo-ui-filters-<form name>"` unless the `filters` slot attributes give one), the "N active filters" line while folded, the state in a cookie of page keys (`SameSite=Lax`, one year, no secrets; the 50 most recently folded pages) read on render so a folded card renders folded |

Per call (`ListPage`, win over the host): `filtersFold` (`true` / `false`; null = `fold.enabled`), `filtersFoldKey`
(the page key remembered in the cookie; default the current route; letters, digits, `_ . : -`), `filtersGrid`
(`auto-fit` | `auto-fill`; a track list is host-only), `filtersDisplay`.

```php
new ListPage($header, $columns, $rows, $filters->createView(), filtersClearHref: $this->generateUrl('orders'),
    filtersFold: true, filtersFoldKey: 'orders', filtersGrid: 'auto-fill');
```

The fold toggle needs the **`filters-collapse` Stimulus peer** registered in the host app
(`app.register('filters-collapse', FiltersCollapseController)`, [STIMULUS.md](STIMULUS.md)). Without JavaScript the
card renders open (the cookie is only ever written by the peer) and the button does nothing; the fields always submit.

### Phone sheet (2.65)

`sheet: true` gives the list filter card the **same phone sheet as the `filter_bar` partial**: below 48rem the card
folds behind a "Filters (n)" button (`n` = the filled fields; hidden fields, `_token`, `page`, `per_page`, `sort` and
`dir` excluded) that opens it in a native modal `<dialog>` bottom sheet. Off by default (the 2.64 output, byte for byte).

```yaml
nowo_ui_kit:
    theme:
        pages:
            list:
                filters:
                    sheet: true      # default false
```

- Markup: the form is wrapped in `<div id="nowo-ui-list-filters-<form id>" class="nowo-ui-filter-sheet
  nowo-ui-filter-sheet--list" data-nowo-ui-filter-sheet>` with the toggle (`data-nowo-ui-filter-sheet-open`,
  `aria-haspopup="dialog"`, `aria-controls="<root>-dialog"`, `aria-expanded`), the panel holding the unchanged form
  (`role="search"`, `data-nowo-ui-filters`, `data-nowo-ui-region="filters"`) and the `<dialog id="<root>-dialog"
  aria-labelledby="<root>-title">` with an `<h2>` and a Close button. The button, count and dialog come from
  `macros/filter_sheet.html.twig`, shared with `filter_bar`.
- Runtime: `filter-sheet`. The `scripts` partial appends it by itself when `sheet` is true (no `script_names` change).
  The runtime moves the same form node into the dialog and back, so values, names and the GET submit never change.
- Native modal only (Chrome Modern Web Guidance, `dialog`): opened with `showModal()` (never the `open` attribute;
  without `showModal()` the card simply stays inline); Escape, the Android back gesture and the Close button close it;
  the browser makes the page inert, keeps the focus inside and returns it to the button. **No** `role="dialog"`,
  `aria-modal`, focus trap, `inert` toggling, Escape handler or `overflow: hidden` on `html` / `body`: a host that had
  its own sheet drops all of those. Scroll stays in the sheet through `overscroll-behavior: contain` on
  `.nowo-ui-filter-sheet__dialog:modal` and on its `::backdrop` (`overflow: hidden`).
- With `fold.enabled`, the fold toggle stays in the card on wide screens; inside the sheet it is hidden and a folded
  card shows its fields (the folded state is kept for the wide card).
- With `header_actions_in_filters`, the page-header actions sit in the card, so on phones they move into the sheet too.

## List filters standard (2.72)

Beacon's filter standard (UI-PATTERNS §8) through the list scaffold, with no template override:

```php
new ListPage(
    $header, $columns, $rows, $filterForm->createView(),
    filtersClearHref: $this->generateUrl('contact_index'),
    filterFields: [
        new FilterField('q', 'Search contacts…'),                                   // one grid column
        new FilterField('role', more: true),                                        // under "More filters"
        new FilterField('created_from', more: true),
        new FilterField('per_page', rowClass: 'issue-filters__pager', pager: true), // compact, before the actions
    ],
    filtersDisplay: 'icon',
    // or: filtersMore: ['role', 'created_from'], filtersMoreOpen: null (open while one is set)
);
```

- **More filters**: the folded rows render in `<details class="nowo-ui-filters-more filters-more"
  data-nowo-ui-filters-more>` after the actions (summary `filters-more__summary`, chevron `filters-more__chevron`,
  fields `filters-more__fields`, so a host's Beacon-style `.filters-more` rules apply as they are). The summary shows the
  number of set hidden filters (`data-nowo-ui-filters-more-count`), and the disclosure is open while one is set.
- **Pager**: the field renders at its natural width as the first item of the actions group (`nowo-ui-filters__pager`
  + its `rowClass`); the group also gets `nowo-ui-filter-bar__actions nowo-ui-filter-bar__actions--pager`. Give the
  select an `aria-label` ("Results per page") and short option labels ("25 per page"). The group
  takes two columns of the grid when the **window** is 48rem or wider (2.96.1), and wraps where it does not fit. In a
  form with room for one column only (a narrow container, `grid: '1fr'`) set `--nowo-ui-filters-actions-span: 1` on the
  form or a parent; otherwise the grid gets a second column and the fields shrink. The same value keeps the group in one
  column where your pager and buttons fit in it, and keeps the fields as wide as in 2.96.0: with the second column a
  row that holds everything has narrower fields (4 filters in 1280 px: about 200 px each instead of 243 px), and in a
  track list of your own such as `grid: '2fr 1fr 1fr auto'` the group moves to a new row.
- **Expanded choices, labels above** (2.96.1): with Symfony's plain form theme the kit puts space between the boxes and
  their texts only when the `<div>` around them has no class. With a `FilterField` class of your own, set the space too.
- **Actions**: default labels "Filter" / "Clear filters"; icon-only buttons are squares as tall as the fields
  (`nowo-ui-filter-bar__action--icon-only`).
- **Selects** keep the host's padding and height: with host `input` slot classes a collapsed choice gets only those.
- **Phone sheet** (`theme.pages.list.filters.sheet: true`): icon close button (X) with `aria-label`, a dimmed backdrop
  that closes it on click (`closedby="any"` + fallback), Filter / Clear sticky at the bottom, no card inside, the pager
  compact with the actions.

![List filters standard, desktop](images/demo/kit-list-filters-standard-desktop.webp)
![List filters standard, phone sheet](images/demo/kit-list-filters-standard-phone.webp)

## Names inside the filter fields (2.96)

A filter bar without labels above its fields: every field says inside what it filters, and the accessible name stays.
Opt-in, for the whole host, for one list or for one bar:

```yaml
nowo_ui_kit:
    theme:
        pages:
            list: { filters: { names: inside } }   # default: above
```

```php
new ListPage($header, $columns, $rows, $form->createView(),
    filtersClearHref: $this->generateUrl('order_index'),
    filterFields: [
        new FilterField('q', 'Number or customer'),
        new FilterField('type', 'Any type'),
        new FilterField('status', 'Any status', several: '%count% statuses'),
        new FilterField('per_page', pager: true),
    ],
);
```

The list follows the host's option. The same fields serve both modes: with labels above, `several` and `label` do
nothing. A page that needs one look whatever the host says passes `filtersNames: 'inside'` or `'above'`; a kit leaves it
unset, so the host decides. `filter_names` of the `filter_bar` partial works the same way.

What each kind of field shows:

| Field | In the form type | Shows |
|---|---|---|
| Text | `SearchType`, `label: 'Search'` + `FilterField('q', 'Number or customer')` | its placeholder; without one, its label |
| Optional select | `ChoiceType`, `required: false`, `placeholder: 'Any type'` (or the `FilterField` placeholder) | its first option, "Any type"; when that is only "Any", the name before it: "Type Any" |
| Select that always has a value | `ChoiceType`, `label: 'Sort by'` | the name inside the border: "Sort by Newest first" |
| Rows per page | `ChoiceType` with options "25 per page" + `FilterField('per_page', pager: true)` | its value, next to the buttons |
| Date | `DateType`, `widget: 'single_text'`, `label: 'From'` | the name inside the border: "From dd/mm/yyyy" |
| Period | two of them named `from` / `to`, `since` / `until`, `start` / `end`, `after` / `before`, or ending so (`issued_from` / `issued_to`) | both days, always together |
| Several values | `ChoiceType`, `expanded: true`, `multiple: true` + `FilterField('status', 'Any status', several: '%count% statuses')` | one line: "Any status", "Paid" or "3 statuses"; it opens the list |
| Check box | `CheckboxType`, `label: 'Archived too'` | the box and its text, framed like a field |

- `FilterField::label` draws a shorter name than the form's label. `width` (`xs`, `sm`, `md`, `lg`, `full`) is the base
  width; every field grows to fill its row.
- The fields wrap when the next one does not fit. The pager, Filter and Clear share the last line with the last field; if
  the bar ends with a period, the last single field goes after it to be the one next to them. At widths where not even
  one field and the actions fit (320 px), the actions go under it.
- A name that does not fit beside the value takes its own line inside the border; it is never cut. A placeholder and the
  first option of a select are drawn by the browser on one line, so keep those short.
- The placeholder of a text field comes from the form type (`attr.placeholder`: a literal, a catalogue key of the field's
  domain, a `TranslatableMessage`) or from `FilterField`, under a named form (`filters[q]`) or a nameless one (`q`).
  2.96.2: a field with `attr_translation_parameters` renders too (it failed with the names inside before): its
  placeholder and title are translated once by the kit, and the widget renders with `attr_translation_parameters: []`.
- The error of a field prints under it in `.nowo-ui-filter-field__errors`, with the border in the danger colour, and
  describes the control (its summary, for a one-line field, open or closed). The `<details>` of a one-line field with an
  error has the class `nowo-ui-filter-choices--invalid`.
- A check box keeps the row of the form theme, and its error prints where that row puts it. The other kinds do not use the
  theme's row blocks (`form_row`, `<type>_row`, `_<field>_row`), only its label, widget, errors and help blocks.
- Tokens: `--nowo-ui-filters-field-min` (base width, `11.5rem`), `--nowo-ui-filters-gap`, `--nowo-ui-filter-name-color`,
  `--nowo-ui-filter-choices-max` (height of an open list), `--nowo-ui-filter-choices-z`.

The `filter_bar` partial takes the same options:

```twig
{{ include(nowo_ui_partial('filter_bar'), {
    form: form,
    filter_pager: 'per_page',
    filter_fields: {
        q: {placeholder: 'Number or customer'},
        status: {placeholder: 'Any status', several: '%count% statuses'},
        from: {label: 'From'},
    },
    reset_href: path('order_index'),
}, false) }}
```

### A bar of your own

A page that draws its own `<form>` uses the rows, or one field at a time. The class `nowo-ui-filter-fields` on the form
or on any container lays them out:

```twig
{{ form_start(form, {attr: {class: 'nowo-ui-filter-fields'}}) }}
    {{ include('@NowoUiKitBundle/partials/_filter_rows.html.twig', {
        form: form,
        fields: {q: {placeholder: 'Number or customer'}},
        actions: include('@NowoUiKitBundle/partials/_filter_actions.html.twig', {clear_href: path('order_index')}, false),
    }, false) }}
{{ form_end(form) }}

{{ include('@NowoUiKitBundle/partials/_filter_field.html.twig', {field: form.from, options: {label: 'From'}}, false) }}
{{ include('@NowoUiKitBundle/partials/_filter_choices.html.twig', {field: form.status, any: 'Any status', several: '%count% statuses'}, false) }}
```

The one-line field is a `<details>`: it opens, closes and submits without JavaScript. `js/nowo-ui-filter-choices.js`
updates its text and closes it with Escape (the focus returns to it), a click outside or the focus leaving. The
`list_filters` and `filter_bar` partials print that script when they need it; a bar of your own adds `filter-choices` to
`script_names`. So does a page that replaces its bar with fetched HTML: a script inside `innerHTML` does not run.

### Test it

`Test\FilterBarNames` reads the rendered HTML and lists what is wrong: a label above a field, a field without a name,
generic words alone ("Any", "Todos", "Choose…"), the same text on two fields, a raw translation key (also inside an
accessible name), or an accessible name that does not contain the visible one. A bar is any element with the class
`nowo-ui-filter-fields`, form or container, and the kit's own filter forms; other forms of the same page are not read. In a host or a kit, with the trait:

```php
use Nowo\UiKitBundle\Test\FilterBarNamesAssertions;

final class OrderFiltersTest extends WebTestCase
{
    use FilterBarNamesAssertions;

    public function testEveryFilterSaysWhatItFilters(): void
    {
        $client = self::createClient();
        $this->assertFilterFieldNamesInEveryLocale(static function (string $locale) use ($client): string {
            $client->request('GET', '/'.$locale.'/orders');

            return (string) $client->getResponse()->getContent();
        });
    }
}
```

`assertFilterFieldNamesInEveryLocale($render, ['en', 'es'])` limits the languages (default: the seven of the kit);
`assertFilterFieldNames($html)` checks one page. In a kit, `PageContractTestCase` does it for every page with a filter
bar, rendered as on a host with `names: inside`, once `filterNamesChecked()` returns true. The helper reads HTML and class names, not CSS: a label that your own
stylesheet hides counts as visible unless its class is in `new FilterBarNames(hiddenClasses: […])`, and a name of your
own inside a field needs `insideClasses` (override `filterBarNames()`).

## Sortable column headers (2.20)

Click-to-sort headers for the list scaffold (`View\ListPage`), the `table` partial (`View\Table`), `listing_head` and
host-written tables. Opt-in: a table without sort information renders exactly as before.

- **Server side** (paginated lists, the default): the header is a link to the same route with `sort` / `dir`, the
  current filters and rows per page kept, the page parameter dropped (a new order starts on page 1).
- **Client side** (tables rendered whole — never a paginated one): the header is a `<button>` and the Stimulus peer
  `table-sort` reorders the rows without a request.

Both render through the theme partial `sort_header`: the column label, a direction arrow (canonical icons `sort` /
`sort_asc` / `sort_desc` of `nowo_ui_kit.icon_set`; neutral arrows while the column is not the sorted one) and a
visually hidden hint ("Sort ascending" / "Sort descending", `table.sort.hint_asc` / `hint_desc` in the 7 locales). The
sorted `<th>` carries `aria-sort`. No inline styles or scripts (CSP); light / dark through the `--nowo-ui-*` tokens
(`--nowo-ui-sort-hover`, `--nowo-ui-sort-icon-opacity`); slots `sortable_header`, `sort_link`, `sort_button`.

Columns declare what sorts: `new Column('name', 'Name', sortable: true)` sorts by the column key;
`sortKey: 'created'` sends another whitelisted key, `sortFirst: 'desc'` makes the first click descending (dates,
counts). With `icon_set: ux_icon`, commit `bi:arrow-down-up`, `bi:arrow-up` and `bi:arrow-down`
(`bin/console ux:icons:import bi:arrow-down-up bi:arrow-up bi:arrow-down`) or pass `tabler:` names through the
partial's `icons` option.

### Server-side lists

`Listing\SortRequest` validates the query against a whitelist (key => first-click direction): an unknown key falls back
to the default sort (never a 400), an unknown direction to the key's first-click one. Order the query by
`$sort->field` / `$sort->direction` with a stable tie-breaker:

```php
use Nowo\UiKitBundle\Listing\SortRequest;

$columns = [
    new Column('name', 'Name', sortable: true),
    new Column('created', 'Created', sortable: true, sortFirst: 'desc'),
    new Column('notes', 'Notes'),
];
$sort = SortRequest::fromRequest($request, SortRequest::fieldsOf($columns), 'created');
// e.g. ->orderBy(['name' => 'i.name', 'created' => 'i.createdAt'][$sort->field], $sort->direction)->addOrderBy('i.id', $sort->direction)
$items = $repository->search($filters, $sort->field, $sort->direction, $page);

return $this->render('@NowoUiKit/page/list.html.twig', ['page' => new ListPage(
    new PageHeader('Items'), $columns, $items,
    pagination: new Pagination($page, 25, $total, route: 'app_items'),
    sorting: $sort,
)]);
```

- `fromRequest($request, $fields, $defaultField = null, $defaultDirection = null, $sortParam = 'sort',
  $directionParam = 'dir', $pageParam = 'page')`; `fromQuery()` takes raw values; `fieldsOf()` reads the whitelist
  from `Column`s, `ListingField`s or a `ListingDefinitionInterface`.
- `query()` (`['sort' => …, 'dir' => …]`) keeps the order elsewhere: the list scaffold's pagination already keeps the
  request query; a GET filter form keeps it with two hidden fields (e.g. `HiddenType` children `sort` / `dir` filled
  from `$sort->query()`, or `Form\HiddenFieldsType`).
- `sortRows($rows, $extractors)` sorts rows built in PHP (before paging): empty values last, stable, natural
  case-insensitive strings; an extractor is a key / property name or a callable.
- `ListPage` uses the pagination's `pageParam`; a plain `Table` drops `SortRequest::$pageParam` (`null` keeps it).
  The `table` partial links to `route` (default the current route).
- 1.x `sort:` / `direction:` arguments still work (links to `sort` / `direction`, now also back to page 1).

### Client-side tables

```php
new Table($columns, $allRows, clientSort: true);                 // or ListPage(..., clientSort: true) without pages
new Column('size', 'Size', sortable: true, sortType: 'number', sortValueKey: 'bytes', sortFirst: 'desc');
```

The `<table>` gets `data-controller="table-sort"` (merged with a `data-controller` in `attributes`); sortable headers
get `data-sortable` (+ `data-sort-type`, `data-sort-first`) and a `<button data-action="table-sort#sort">`; default cells
print `data-sort-value` from `sortValueKey` (a timestamp behind a formatted date, bytes behind "2.4 MB"). Overridden
cells add `data-sort-value` themselves. A `sort` / `sorting` marks the initial order (rows already in that order).
`ListPage` rejects `clientSort` with more than one page. Register the peer (see [STIMULUS.md](STIMULUS.md#table-sort-220)):

```js
import TableSortController from '../vendor/nowo-tech/ui-kit-bundle/src/Resources/assets/stimulus-peers/table_sort_controller';
app.register('table-sort', TableSortController);
```

### Host tables and customizable listings

Hand-written `<th>` (e.g. inside `_responsive_table`): include the partial and set `aria-sort` yourself:

```twig
<th scope="col"{% if sort.isActive('name') %} aria-sort="{{ sort.direction == 'asc' ? 'ascending' : 'descending' }}"{% endif %}>
    {{ include(nowo_ui_partial('sort_header'), {
        label: 'Name',
        href: path('app_items', sort.linkQuery('name', app.request.query.all)),
        active: sort.isActive('name'),
        direction: sort.direction,
        next_direction: sort.nextDirection('name'),
    }, false) }}
</th>
{# client side: <th data-sortable> + include(nowo_ui_partial('sort_header'), {label: 'Name'}) on a table-sort <table> #}
```

Customizable listings: `new ListingField('total', 'Total', sortKey: 'total', sortFirst: 'desc')`, then
`listing_head` with `sorting: sort` (server links; a `head_<key>` block still wins) or `client_sort: true` (buttons on
single-column headers).

## Detail pages (2.21)

The pattern Symfony Beacon standardised for the page of one record (a monitor, an order, a project): one header row
with the title, a **status badge** next to it and the **actions** on the right — square icon buttons for the frequent
ones, at most one primary button, everything else in a square **"more"** menu with the destructive actions last —,
then a compact **row of key figures** and a **details grid**. Every piece is opt-in; pages that use none of them keep
their 2.20 markup.

```php
use Nowo\UiKitBundle\View\{Action, Confirm, DetailItem, DetailSection, Label, PageHeader, PageStatus, ShowPage, Stat};

$t = static fn (string $key): Label => new Label($key, 'AcmeMonitorBundle');
$header = new PageHeader($monitor->name, $monitor->url, [
    Action::edit($editUrl, $t('action.edit'))->asIcon(),                         // icon button (aria-label + title)
    (new Action('custom', $t('action.pause'), $pauseUrl, method: 'POST', csrfToken: $token))->asIcon('pause'),
    (new Action('share', $t('action.share'), dialogId: 'share-monitor'))->asIcon(),
    Action::create($checkUrl, $t('action.check_now')),                           // the one primary button
    new Action('export', $t('action.export'), $exportUrl),                        // "more" menu
    Action::delete($deleteUrl, $token, Confirm::delete($t('confirm.delete'))),    // "more" menu, last, red, confirm dialog
], status: new PageStatus($t('status.up'), 'success', $t('status.checked_ago')), actionsLayout: 'split');

return $this->render('@NowoUiKit/page/show.html.twig', ['page' => new ShowPage(
    $header,
    [new DetailSection($t('section.details'), [new DetailItem($t('field.interval'), '1 min'), new DetailItem($t('field.type'), 'HTTP')], layout: 'facts')],
    stats: [new Stat($t('stat.uptime'), '99.98 %', tone: 'success'), new Stat($t('stat.response'), '182 ms', $t('stat.p95'))],
)]);
```

- **Status** (`PageStatus`): label (translated by the host: `Label` or string), tone `success` / `danger` / `warning` /
  `neutral` / `info` (badge slots), optional `title` tooltip. The `page_status` partial renders it next to the title.
- **Split actions** (`actionsLayout: 'split'`, `HeaderActions::split()`): actions with `display: icon`
  (`asIcon()`, `withDisplay('icon', $icon)`) become icon buttons in their order; the first other `primary` action
  (Create, Save…) is the filled button; the rest goes to the menu (GET actions as links, POST / confirm / dialog
  actions as items), destructive ones (variant `danger`, e.g. `Action::delete()`) last and in red. Their confirm
  dialogs render after the menu, outside the popover panel. The toggle is a square icon button (`menu` partial
  `square: true`) of the same size as the icon buttons. Hidden actions are dropped.
- **Outside the scaffolds**, include the partial with the actions (or a prebuilt `HeaderActions`) and, for host buttons
  that are not `Action`s (a share dialog with a count, a watch toggle), `extra` markup placed after the icon buttons:

  ```twig
  {% set extra %}{{ include('monitor/_watch_toggle.html.twig') }}{% endset %}
  {{ include(nowo_ui_partial('header_actions'), {actions: header.actions, extra: extra, more_label: 'monitor.more'|trans}, false) }}
  ```

- **Key figures** (`Stat`: label, value, hint, tone, href): `ShowPage::$stats` or the `stat_row` partial
  (`{items: stats, label: 'Key figures'}`) — a `<dl>` of compact tiles that auto-fit the row.
- **Details grid**: `DetailSection(..., layout: 'facts')` or `{{ include(nowo_ui_partial('detail_list'), {items: items,
  modifier: 'facts'}, false) }}` — label over value, several per row (framed outside a card with
  `--nowo-ui-detail-facts-padding` / `--nowo-ui-detail-facts-border-width`).
- Theme slots `page_title_row`, `page_status`, `header_actions`, `menu_toggle_square`, `stat_row`, `stat`,
  `stat_label`, `stat_value`, `stat_hint`, `detail_list_facts` ([THEME_SLOTS](THEME_SLOTS.md)); tokens in
  [THEMING](THEMING.md#detail-pages-221). With `icon_set: ux_icon`, commit `bi:three-dots-vertical` (icon `more`).

## Live item attributes (2.23)

`View\Stat`, `View\PageStatus` and `View\DetailItem` (the `facts` cells and list items) take optional host attributes,
so a page that updates its figures live (polling, Mercure) finds them without extra wrappers:

```php
$header = $header->withStatus(new PageStatus('Up', 'success', attributes: ['data-detail-status' => 'up']));
new Stat('Uptime 24h', '99.98 %', attributes: ['data-stat' => 'uptime'], valueAttributes: ['data-uptime-24h' => '99.98']);
new DetailItem('Last check', '10:41', attributes: ['data-fact' => 'last-check'], valueAttributes: ['data-last-check' => $iso]);
```

- `Stat::attributes` go on the tile `<div>`, `Stat::valueAttributes` on the value `<dd>`;
  `PageStatus::attributes` on the badge `<span>`; `DetailItem::attributes` on the item `<div>` (any layout) and
  `DetailItem::valueAttributes` on its `<dd>`.
- Validated like `Action` attributes (`Action::assertAttributes()`: valid names, no `on*` handlers, scalar / bool /
  null values; `false` / `null` drop the attribute, `true` prints it bare) and printed escaped with
  `nowo_ui_html_attrs`.
- Empty (the default): the markup is byte-identical to 2.22.

## Pagination modes (2.23)

`View\Pagination` has a `mode`: `pager` (default, unchanged markup), `infinite` or `responsive`:

```php
$pagination = Pagination::fromRequest($request, $total)->withMode('infinite');
// phones scroll, desktops page: infinite below the breakpoint, pager above
$pagination = Pagination::fromRequest($request, $total)->withMode('responsive', narrow: 'infinite', wide: 'pager', breakpoint: '(max-width: 900px)');
```

`withMode(mode, narrow, wide, breakpoint, autoLoads)`; constructor / `fromArray()` keys `mode`, `mode_narrow`,
`mode_wide`, `breakpoint`, `auto_loads`; a 1.x `_pagination` include takes `pagination_mode`, `mode_narrow`,
`mode_wide`, `breakpoint`, `auto_loads` variables.

- The `pagination` / `pagination_compact` partials **always** render the pager links: they are the no-JS fallback. A
  mode other than `pager` adds the `list-pagination` peer contract (`partials/_pagination_mode.html.twig`): root
  attributes `data-controller="list-pagination"`, `data-nowo-ui-pagination-mode|-narrow|-wide|-query|-auto|-next`, a
  hidden "Load more" region and a polite live region. The list scaffold marks its `<tbody>` with
  `data-nowo-ui-list-rows`; a host list marks its own row container.
- Register the peer (`stimulus-peers/list_pagination_controller.ts`, identifier `list-pagination`). In `infinite` it
  hides the links, shows "Load more" (always there for keyboard users and browsers without IntersectionObserver),
  loads the next page when the end of the list scrolls into view (`autoLoads` times, default 3; then the button only),
  and appends **only** the rows of `[data-nowo-ui-list-rows]` from the next page's full HTML (the same URL as the
  "next" link: same filters, sort and per_page). Hosts change no query and add no endpoint: each fetch is one normal
  page request (no N+1). The row confirm dialogs of the new rows come along; `?page=` is updated with
  `history.replaceState`; "N more rows loaded" is announced; focus stays on the button (on the last page it moves to
  the first new row); the event `nowo-ui:rows-appended` (bubbles, detail `{rows, page, url}`) lets other scripts set up
  the new rows (Stimulus connects controllers by itself).
- `responsive` switches live on `matchMedia` change; going back to `pager` stops loading and keeps the rows already
  appended. Phone "cards" mode applies to the appended rows like to the first ones.
- The fetch carries `X-Nowo-Ui-Pagination: 1` and `Accept: text/html`; only same-origin next URLs load, redirects
  are refused (`redirect: 'error'`) and a non-`basic` / off-origin response is rejected. Imported rows, dialogs and
  links go through the fragment filter ("Fragment trust" below), nested `<template>` content included, and also lose
  `srcdoc` and script URLs of `src`, `data` and `poster`.

### Keyset cursors with infinite scroll (2.77)

By default each "Load more" fetch is the next page by number: the query reads `OFFSET (page - 1) * perPage` and counts
the whole filtered set again for the "Showing x–y of N" line, which the peer throws away. For large lists, give the
next request a **cursor** (the sort key and id of the last row) and skip the count on the follow-up fetches:

```php
use Nowo\UiKitBundle\View\Pagination;
use Nowo\UiKitBundle\View\PaginationRequest;

$perPage = 25;
$page = max(1, $request->query->getInt('page', 1));
// The cursor comes from the client: verify it (signature, shape, row still there) and fall back to the offset
$cursor = $this->cursors->decode($request->query->get('after'));
$rows = null !== $cursor
    ? $repository->after($filters, $cursor, $perPage + 1)                 // WHERE (sort, id) < (:sort, :id) … LIMIT 26
    : $repository->page($filters, ($page - 1) * $perPage, $perPage + 1);  // OFFSET fallback (first page, reload)
$hasNext = \count($rows) > $perPage;
$rows = \array_slice($rows, 0, $perPage);

$pagination = PaginationRequest::isLoadMore($request)
    // "Load more" fetch: no COUNT(*), no "of N" line, the next URL while a next page exists
    ? Pagination::progressiveFetch($page, $perPage, $hasNext, query: $filters)
    : Pagination::fromRequest($request, $repository->count($filters), $perPage)->withMode('infinite');

// Always declare the cursor name, also on the last page, so no other link keeps a stale cursor
$pagination = $pagination->withNextQuery($hasNext ? ['after' => $this->cursors->encode(end($rows))] : [], ['after']);

return PaginationRequest::vary($this->render('orders/index.html.twig', ['pagination' => $pagination]));
```

- `withNextQuery(array $query, ?array $cursorParams = null)` merges `$query` **only** into the next URL: the peer's
  `data-nowo-ui-pagination-next` and the pager's Next link. The page numbers, Previous and the per-page links are
  unchanged, and the page parameter still moves to `page + 1`, so the next URL is
  `/orders?q=x&per_page=25&page=3&after=…`. The URL is built server-side from the current route (or `route`) with the
  router, which escapes the cursor; the peer only follows that URL and never builds one from attributes.
- Values are scalars cast to strings (null drops the key, up to 2048 bytes each); arrays, objects and the page /
  per-page parameter names are refused. The kit treats the cursor as an **opaque string**: it never reads, signs or
  validates it. Hosts must sign it (or validate its shape) and treat a malformed, tampered or stale cursor as "no
  cursor" (fall back to the offset of `page`), and the query must still apply the user's access rules.
- `cursorParams` (default: the keys of `$query`) are the query parameters the peer **removes from the address bar**
  when it rewrites `?page=` with `history.replaceState`, printed as `data-nowo-ui-pagination-cursor-params="after"`.
  A reload or a shared link then lands on `?page=N` (offset), never in the middle of a cursor walk.
- The next-query and cursor names are also removed from every other link (Previous, page numbers, per page, the
  compact per-page form), so after a full-page Next (`?page=2&after=X`, no JavaScript or the `pager` side of
  `responsive`) `fromRequest()`'s query does not leave the stale `after=X` on them. Pass the cursor names on the last
  page too (`withNextQuery([], ['after'])`). Never reuse a filter name as a cursor name: it would be dropped from
  those links and from the address bar.
- `PaginationRequest::isLoadMore($request)` is true when the request carries `X-Nowo-Ui-Pagination: 1`, the header the
  peer sends with every fetch. It is a hint to skip work, not an authorisation: anyone can send it. A response whose
  body depends on it must send `Vary: X-Nowo-Ui-Pagination` (`PaginationRequest::vary($response)` adds it once),
  otherwise an HTTP cache can serve the "Load more" variant to a normal navigation of the same URL, or the reverse.
- `Pagination::progressiveFetch(page, perPage, hasNext, route, query, routeParams, pageParam, perPageParam, mode)` (mode
  `infinite` by default) and `$pagination->withoutTotal(bool $hasNext)` build a pagination without a row count
  (`totalKnown` false, `total` 0). The partials then print "Showing x–y" without "of N" (nothing on an empty page),
  Previous / Next without page numbers or the per-page selector (the compact variant: no "Page n of m"), and the next
  URL only while `hasNext`. A direct include of the partial should pass `item_count` (the rows actually rendered):
  without a total the default is a full page, so a short last page would read "Showing 51–75" for 60 rows (the list
  scaffold passes it). The page is clamped so `offset()` and `page + 1` stay integers. The peer hides the stale "of N" line of the first page when a response has no info line,
  and shows "Load more" while a next URL exists.
- Partial variables for 1.x includes: `next_query` and `cursor_params` on `pagination` / `pagination_compact`.
- Order by a unique, stable key (`ORDER BY sort DESC, id DESC`) so equal sort values never repeat or vanish between
  fetches.

## Provider-dependent fields (2.23)

Fields that only apply to one value of another field (SMTP host for `smtp`, API key for `ses`) are hidden — never
disabled — by the `visible-when` peer (`stimulus-peers/visible_when_controller.ts`). It is a distinct mode from a
disabling "field visibility": hidden inputs are still submitted and their stored values survive a switch; a secret
field keeps "blank = keep". Without JavaScript every field is visible.

```php
use Nowo\UiKitBundle\Form\VisibleWhen;

$builder = $factory->createNamedBuilder('settings', FormType::class, $data, ['attr' => VisibleWhen::containerAttributes()])
    ->add('provider', ChoiceType::class, ['choices' => ['SMTP' => 'smtp', 'SES' => 'ses']])
    ->add('smtp_host', TextType::class, ['row_attr' => VisibleWhen::attributes('settings[provider]', ['smtp'])])
    ->add('api_key', PasswordType::class, ['row_attr' => VisibleWhen::fromOption(['field' => 'settings[provider]', 'in' => ['ses']])]);
```

- Row contract: `data-nowo-ui-visible-when-field="<name or id of the controlling input>"` and
  `data-nowo-ui-visible-when-in='["smtp"]'` (JSON list; a comma list works too). The container (the form) carries
  `data-controller="visible-when"`. The id fallback only looks inside the form. A `required` input in a hidden row
  has `required` lifted while hidden (marked `data-nowo-ui-visible-when-required`) and restored when shown, so it never
  blocks the submit; its value is untouched. Both are plain attributes: `row_attr` (rendered by the UiKit form theme and by
  Symfony's form layouts), or `{{ nowo_ui_html_attrs(nowo_ui_visible_when('settings[provider]', ['smtp'])) }}` on hand
  written rows.
- The peer sets `hidden`, `inert` and `aria-hidden="true"` on non-matching rows, re-syncs on connect and on every
  `change` / `input`, and dispatches `visible-when:synced` (detail `{hidden}`).
- Rules chain (2.43.1): a row whose controlling input sits inside a hidden row is hidden too, whatever that input's
  value (provider R2 hides the region row, so the "custom region" row that depends on region "Other" hides with it).
  The order of the rows does not matter; a controlling field with inputs both inside and outside hidden rows still
  counts as visible.
- `VisibleWhen::fromOption(['field' => …, 'in' => […]])` maps a bundle's `visible_when` option (InstanceSettings).

## Host chrome (1.17, opt-in)

Generic chrome extracted from Symfony Beacon (kit spec 005). Every piece is opt-in: new partials, new classes and
three optional Stimulus peers — nothing changes for markup that does not use them. Static icons render through
`components/_icon.html.twig` (`nowo_ui_kit.icon_set`), so every partial works without JS; the peers add the
behaviour and the optional [morphicons module](#morphicons-animated-icons) animates the icons.

Canonical kinds of `components/_icon.html.twig` (REQ-UI-001): `edit`, `delete`, `view`, `copy`, `create`, `save`, `cancel`,
`restore`, `share`, `config`, `export`, `filter`, `prev`, `next`, `close`, `filter_off`, `scroll_horizontal`, `rows`,
`chevron_up`, `chevron_down`, `chevron_right`, `chevron_left`, `book`, `sliders`, `grip`, `stack`, `tour`, `sort`, `sort_asc`,
`sort_desc`, `more`, `home`, `grid`, `extend`, `revoke`, `refresh`, `archive`, `pause`, `resume`, `download`, `import`,
`send`, `sign_in`, `sign_out`, `reset`, `mark_done`, `mark_all_done`, `move`, `enable`, `disable`, `hide`, `run`, `retry`,
`stop`. **For actions, bundles pass a kind, never an icon name**; the host sets the icons once with
`nowo_ui_kit.action_icons`. The recommended table is in [ROW_ACTIONS.md](ROW_ACTIONS.md#one-icon-per-action).

New canonical icon kinds (all icon sets): `filter_off`, `scroll_horizontal`, `rows`, `chevron_up`, `chevron_down`,
`chevron_right`, `book`. Every partial below accepts an `icons` hash to use set-specific names instead (e.g.
`tabler:arrows-horizontal` with `icon_set: ux_icon`).

### Responsive table

`partials/_responsive_table.html.twig` (embed) + `_row_detail_head.html.twig` / `_row_detail_cell.html.twig` +
Stimulus peer `responsive-table` ([STIMULUS.md](STIMULUS.md#responsive-table-stimulus-peer-only)).

- **Scroll** mode: every column, horizontal scroll (thin scrollbar with `data-nowo-ui-thin-scrollbars`).
- **Responsive** mode: no horizontal scroll at 320px and above. The peer shows every column, then hides the last
  non-required ones (document order; `data-required="1"` never hides) until the table fits — measured first without
  the detail column, then with it — and recomputes on resize. Cell text wraps — including descendants with
  `white-space: nowrap` (Tailwind `.whitespace-nowrap`, Bootstrap `.text-nowrap`; 1.17.2) — at spaces only. The
  fit measures with words unbreakable (`data-rt-measuring`, 1.17.5), so columns hide before any word splits; only
  when the required columns still overflow (e.g. a long URL at 320px) does the root get `data-rt-overflow`: since
  2.41 the table then scrolls sideways and words stay whole; with `overflow: 'break'` the visible cells may break
  words anywhere instead (the 2.40 last resort, no horizontal scroll at 320px). Padding tightens under 30rem.
- **Phone cards** (2.41, `phone_layout: 'cards'`): in Responsive mode while `phone_query` matches, no column hides —
  each row becomes a card of `label | value` lines (labels from the header cells). Mark header cells with
  `data-nowo-ui-phone`: `primary` (the card title: first, bold, no label), `meta` (a small muted line without a
  label), `hide` (left out on phones). In the desktop column fit `hide` columns go first and `primary` ones never
  hide. Scroll mode stays a plain table. Listings (2.42): `new ListingField('name', 'User', phone: 'primary')` —
  `listing_head` / `listing_cells` print the attribute (a stacked group follows its lead column, whatever the stacked columns say: when users may stack columns, give `phone` to every column that can lead a group, and do not mark a column that can lead `hide` if a required column may be stacked under it, audit JF-L1); a host head template
  prints `{% if column.phone %} data-nowo-ui-phone="{{ column.phone }}"{% endif %}`.
- Each row ends with an eye button (shown only while a column is hidden, named "Row details: <row title>", row
  title = text of the first two columns). It opens a native `<dialog>` (confirm dialog chrome, centred with `margin: auto` even under Tailwind preflight — 1.17.2) with **every** column
  as label / value pairs; the cell contents are **moved** into the dialog and back on close, so forms, links, ids and
  listeners keep working. Esc, ✕ or a backdrop click closes it; focus returns to the button. On coarse pointers a
  tap on the row (outside links / buttons / fields) opens it too.
- Default mode without a stored choice: responsive on phones (`phone_query`, default `(max-width: 767px)`), scroll
  elsewhere. The toggle switches at once; persistence is **host-owned**: with `save_url` the peer sends
  `{"mode": "scroll"|"responsive"}` as JSON with an `X-CSRF-TOKEN` header (`save_method`, default `PUT`) and
  refreshes a stale token once from `save_token_url` (`{"token": "…"}`); a failed save switches back and dispatches
  `responsive-table:save-failed` (1.17.1: `detail.message` = the `labels.save_error` text, for the host's toast). Without `save_url` the choice stays on the page.

```twig
<div class="nowo-ui-card">
    {% embed '@NowoUiKitBundle/partials/_responsive_table.html.twig' with {
        table_mode: user_table_mode,                          {# '', 'scroll' or 'responsive' #}
        save_url: path('app_table_mode', {listing: 'items'}),
        save_token: csrf_token('table_mode'),
        save_token_url: path('app_table_mode_token'),
        morph: true,                                          {# with the morphicons module #}
    } %}
        {% block table %}
            <table class="nowo-ui-data-table" data-responsive-table-target="table">
                <thead><tr>
                    <th data-column="name" data-required="1">Name</th>
                    <th data-column="owner">Owner</th>
                    <th data-column="notes">Notes</th>
                    {% include '@NowoUiKitBundle/partials/_row_detail_head.html.twig' only %}
                </tr></thead>
                <tbody>
                {% for item in items %}
                    <tr>
                        <td data-column="name">{{ item.name }}</td>
                        <td data-column="owner">{{ item.owner }}</td>
                        <td data-column="notes">{{ item.notes }}</td>
                        {% include '@NowoUiKitBundle/partials/_row_detail_cell.html.twig' only %}
                    </tr>
                {% endfor %}
                </tbody>
            </table>
        {% endblock %}
    {% endembed %}
</div>
```

Options of `_responsive_table`: `table_mode`, `save_url`, `save_token`, `save_token_url`, `save_method`, `save_cookie`
(without `save_url`: keep the mode in that [listing cookie](#listing-customizer)),
`phone_query`, `part_selector` (stacked header parts joined with " · " in the dialog labels, default
`[data-cell-part]`), `mode_toggle` (default true), `corner` (default true: the toggle is a [corner tab](#card-corner-tab)
of the nearest `.nowo-ui-corner-host` / `.nowo-ui-card`; false: a small bar above the table), `morph`, `icons`
(`scroll`, `responsive`, `close`), `labels` (`to_responsive`, `to_scroll`, `details`, `close`, `save_error` — 1.17.1), `attr` (1.17.1: extra root
attributes, hash), `dialog_id`,
`root_class`, `scroller_class`, `dialog_class`, `testids` (adds `data-testid` `responsive-table`,
`table-mode-toggle`, `row-detail-dialog`). `_row_detail_head`: `label`, `th_class`. `_row_detail_cell`: `label`,
`icon` (default `view`), `td_class`, `testids` (`row-detail`). Include the two cell partials with `only`.

Root attributes for CSS / tests: `data-table-mode` (`scroll` | `responsive`; rendered server-side when `table_mode`
is set, so `.nowo-ui-responsive-table:not([data-table-mode])` targets the no-JS state), `data-rt-has-hidden`,
`data-rt-overflow` (1.17.5), `data-rt-measuring` (only during a fit — host CSS must not break words under it),
`data-rt-cards` (2.41, phone cards), `data-rt-overflow-mode="break"` (2.41, `overflow: 'break'`); hidden header /
cells get `data-rt-hidden`; in phone cards every row cell gets `data-rt-label`. 2.41 options: `phone_layout`
(`cards`), `overflow` (`break`).

### Foldable filter card

`partials/_filters_collapse.html.twig` + Stimulus peer `filters-collapse`. Include it as the **first child** of the
filter `<form>` (works with `.nowo-ui-filter-bar`), or pass `collapsible: true` to `partials/_filters.html.twig`.
A corner tab (top-right, stacked **under** the fields) folds the card to an "N active filters" line; the fields stay
in the form with their values. The state is a cookie of page keys the partial reads, so a folded card renders
folded (no flash).

```twig
<form method="get" class="nowo-ui-filter-bar nowo-ui-card">
    {% include '@NowoUiKitBundle/partials/_filters_collapse.html.twig' with {filter_form: form} only %}
    {# …fields… #}
    {% include '@NowoUiKitBundle/partials/_filter_actions.html.twig' with {
        clear_href: path('app_items'), submit_icon: 'filter', clear_icon: 'filter_off', icon_only: true,
    } only %}
</form>

{% include '@NowoUiKitBundle/partials/_filters.html.twig' with {q: q, collapsible: true, collapse: {fold_key: 'items'}} %}
```

Options: `fold_key` (default the current route; empty = not remembered), `fold_cookie` (default
`nowo_ui_filters_collapsed`), `fold_cookie_path` (2.30, default `/`), `controls` (2.30: id for `aria-controls`),
`folded` (force the state), `filter_form` (FormView: counts non-empty / checked fields,
skipping `page`, `per_page`, `_token`, `sort`, `dir`, hidden fields and, 2.97, every field whose form type sets the
attr `data-nowo-ui-filter-uncounted`, for a choice that sorts or shows and does not filter), `active_count` (count without a FormView),
`morph`, `icons` (`expanded`, `collapsed`), `labels` (`collapse`, `expand`, `none`, `one`, `many` with `%count%`),
`testids` (`filters-collapse-toggle`, `filters-collapse-summary`).

2.96.2: the tab and the "N active filters" line stay inside the card at any width. The tab is as wide as its icon (the
corner-tab tokens, at least 24px) and grows with a text label (icon set `none` prints the `labels` text; a long
translation) up to the width of the card, where the label ends with an ellipsis; the full text stays its `aria-label`
and `title`. With a text label a row as tall as the tab opens above the fields and the line, so the tab covers neither;
with an icon the line keeps clear of the tab by its end padding and wraps long words. The tab sits in the inline-end
corner (top-left right to left).

### Card corner tab

`.nowo-ui-corner-tab` (partial `_corner_tab.html.twig`): a small icon button or link stuck to the top-right corner
of the nearest positioned ancestor — add `.nowo-ui-corner-host` to the card (`.nowo-ui-card` works as is). One size
for every corner control (table mode toggle, filter fold, host tabs): tokens `--nowo-ui-corner-tab-width`
(1.5rem), `--nowo-ui-corner-tab-height` (1.5rem; at least 24px), `--nowo-ui-corner-tab-icon` (0.875rem), accent
`--nowo-ui-corner-tab-accent` (default `--nowo-ui-primary`). `.nowo-ui-corner-tab--under` stacks it under the host's
content (z-index -1; the host gets `isolation: isolate`). 2.97.2: offset, radius, colours and shadow have tokens too
([THEMING](THEMING.md#corner-tabs-edge-tabs-scrollbars-117)); unset, the tab looks as in 2.97.0.

**Round corner button (2.97.2).** `shape: 'round'` (class `.nowo-ui-corner-tab--round`) draws a circle on the host's
inline-end edge (the right edge, the left one right to left), `--nowo-ui-corner-tab-round-offset` (0.75rem) below the
top corner, half inside the card and half in the page gutter, so it covers neither the card's content nor what sits
above it. It is `--nowo-ui-corner-tab-round-size` wide (1.75rem, never under 24px; `max(2rem, …)` on touch screens),
has a shadow, the kit's focus ring and a system-coloured border in forced colours. For the corner tabs the kit renders
itself (table mode toggle, filter fold), put `data-nowo-ui-corner-tabs="round"` on any ancestor: the `<html>`, a page
wrapper or one card. A kit card holding a round button stops clipping its content (`overflow: visible`) so the half
outside stays visible; a host container that clips (`overflow: hidden`) or has no gutter as wide as
`--nowo-ui-corner-tab-round-outset` beside the card cuts it. With `under: true` the round button stays above the
host's content (it sits on the edge, not over the fields).

```twig
{# one tab #}
{% include '@NowoUiKitBundle/partials/_corner_tab.html.twig' with {label: 'Card settings', icon: 'config', shape: 'round'} only %}

{# every corner tab of the app (table mode toggles, filter folds, host tabs) #}
<html data-nowo-ui-corner-tabs="round">
```

```twig
<div class="nowo-ui-card nowo-ui-corner-host">
    {% include '@NowoUiKitBundle/partials/_corner_tab.html.twig' with {
        label: 'Customize columns', icon: 'config', attr: {'data-action': 'drawer#open'},
    } only %}
    …
</div>
```

### Disclosure chevron

`partials/_disclosure_icon.html.twig` inside a toggle: static chevrons (down = open, right = closed) chosen by CSS
from the toggle's `aria-expanded` or the `<details open>` around its `<summary>`. Add
`data-controller="disclosure-icon"` on the toggle (and `morph: true`) for the animated icon. Options: `class`,
`morph`, `icons` (`open`, `closed`).

```twig
<details>
    <summary data-controller="disclosure-icon">{% include '@NowoUiKitBundle/partials/_disclosure_icon.html.twig' with {morph: true} only %} Stack frame</summary>
    …
</details>
```

### Back link

A "Back to <list or parent>" control above the page title: `new PageHeader('Project', back: new BackLink(path('app_projects'),
new Label('project.back')))`, or `{{ include(nowo_ui_partial('back_link'), {href: path('app_projects'), label:
'project.back'|trans, testid: 'project-back'}) }}` on pages without a `PageHeader`. The icon defaults to `prev` (any name
of the configured icon set, e.g. `tabler:arrow-left` with `ux_icon`); classes come from the theme slot `back_link`.
Form footers keep "Cancel" for abandoning a form.

### Page-edge tab and route links

`partials/_edge_tab.html.twig`: a fixed tab on the right edge of the viewport under the header (e.g. "Read this
chapter in the manual"), so page help never pushes the content down. Options: `href` (required), `label` (default
`edge_tab.manual`), `icon` (default `book`), `new_tab` (default true), `slot` (0–7: one tab lower per slot when the
page has other edge tabs; or set `--nowo-ui-edge-tab-top` / `--nowo-ui-edge-tab-step`), `inline` (a text link in the
flow instead), `class`, `testid`; 2.12.1: `attr` (extra attributes: `true` bare, `false` / `null` omitted, `on*` dropped);
2.13: `button` (a `<button type="button">` instead of the link, `href` not needed — the [guided tour](#guided-tour)
tab; `attr` then wires it, e.g. `{'data-action': …}`).

2.76: on the `button` variant, `content` replaces the icon span and `wrap: false` prints the button alone (no positioned
`.nowo-ui-edge-tab` slot), e.g. for a tab that hangs off a sliding drawer; `class` and `testid` then go on the button.
The inner markup is the `content` block, so use `embed` to fill it with your own markup (an `include` can pass the
`content` variable instead, trusted markup printed raw). Classes, `title` / `aria-label`, `pinned` and `attr` are kept;
with no override the output is unchanged.

```twig
{% embed '@NowoUiKitBundle/partials/_edge_tab.html.twig' with {button: true, label: 'Details', wrap: false, attr: {'aria-expanded': 'false'}} only %}
    {% block content %}
        <span class="nowo-ui-edge-tab__icon" aria-hidden="true">{{ include('@NowoUiKitBundle/components/_icon.html.twig', {name: 'view'}, false) }}</span>
        <span class="sr-only">Details</span>
    {% endblock %}
{% endembed %}
```

`nowo_ui_route_link(route = current route)` returns `{url, path, testid, prefix}` (or `null`) from the
`nowo_ui_kit.route_links` map ([CONFIGURATION.md](CONFIGURATION.md#route-links)): a key matches the route itself or
any route starting with `<key>_`; the longest key wins.

```twig
{% set manual = nowo_ui_route_link() %}
{% if manual %}
    {% include '@NowoUiKitBundle/partials/_edge_tab.html.twig' with {href: manual.url, testid: manual.testid} only %}
{% endif %}
```

### Edge tabs under the header (2.90)

The shell header carries `anchor-name: --nowo-ui-app-header`; edge tabs and the launcher sit just under its real bottom
edge (`max(0.75rem, anchor(--nowo-ui-app-header bottom) + 0.75rem)` plus their slot), so a header that wraps or grows
never hides the avatar or other header controls behind them, and they never go above the viewport when the header
scrolls away. A host `--nowo-ui-edge-tab-top` still wins. A host header outside the kit shell opts in with
`data-nowo-ui-header-anchor`. The anchor name comes with the kit shell classes, so with `nowo_ui_kit.shell.kit_styles:
false` put `data-nowo-ui-header-anchor` on your header (the `app_header` slot attributes); without it the tabs keep the
fallback below. Where CSS anchor positioning is missing, the opt-in `edge-tabs` runtime sets
`--nowo-ui-header-block-end` on `<html>` from a `ResizeObserver` on the header; without the runtime the 2.89 formula
(`--nowo-ui-header-height` + 0.75rem) applies.

**Your own header as the anchor (2.91).** Mark it with `data-nowo-ui-header-anchor` and drop any host rule that
targets kit classes (`.nowo-ui-edge-tab__link`, `.nowo-ui-edge-tabs-launcher`) to move the tabs: set
`--nowo-ui-edge-tab-top` on `:root` instead (it is inherited), and position host elements under the header (a drawer
tab, a toolbar) with `top: calc(var(--nowo-ui-app-header-bottom) + …)`. `--nowo-ui-app-header-bottom` is a public,
read-only token (inset properties only); the hooks and tokens are listed in
[THEMING — App header anchor](THEMING.md#app-header-anchor).

### Page-edge tabs on phones (2.41)

Up to five page-edge tabs (manual, notes, routes, listing customizer, preferences, tour) cover the right 30 px of the
content on a 390 px phone. Render the launcher once per page and load its runtime (`script_names:
nowo_ui_script_names()|merge(['edge-tabs'])`):

```twig
{{ include(nowo_ui_partial('edge_tabs_launcher'), {gutter: true}) }}
```

Where `when` applies — `phone` (default: viewports up to 40rem, and touch screens up to 64rem) or `always` — every
`.nowo-ui-edge-tab__link` of the page folds behind the launcher (a labelled `<button aria-expanded>` at the first
slot); a tap shows the tabs under it. It folds again on Escape (focus back on the launcher), a click elsewhere, using
a tab, or the focus leaving the launcher and the tabs. Opened from the keyboard, the focus moves to the first tab and
ArrowUp / ArrowDown walk the launcher and the tabs; Tab is never captured. The fold is animated since 2.45 (below). Without the
runtime (`data-nowo-ui-edge-tabs-ready` on `<html>`) the launcher stays hidden and the tabs keep their places; desktop
(fine pointer, wider than 40rem) is unchanged with `when: phone`.

Options: `when` (`phone` | `always`; anything else: never), `gutter` (while folded, `.nowo-ui-main` keeps
`--nowo-ui-edge-tabs-gutter` = 2.25rem free on its right; host containers can read the same token), `label` (default
`edge_tab.launcher`), `icon` (default `more`; `chevron` since 2.45, below; or any kit icon name), `class`, `testid`,
`attr`. Event: `nowo-ui:edge-tabs:toggle` (`detail.open`).

2.45: one size for every right-edge tab, a smoother unfold and a chevron.

- **Size tokens.** The tabs and the launcher read `--nowo-ui-edge-tab-width` (2.25rem), `--nowo-ui-edge-tab-height`
  (2.75rem), `--nowo-ui-edge-tab-hover-width` (2.6rem; the launcher now widens on hover like the tabs) and
  `--nowo-ui-edge-tab-icon` (1.15rem). `--nowo-ui-edge-tab-step` defaults to height + `--nowo-ui-edge-tab-gap`
  (0.5rem), i.e. 3.25rem as before. Open, tab `slot` sits at top + (slot + 1) × step under a launcher of the same
  height, so the first tab keeps the same gap (step − height) as the others. To match another edge control (e.g.
  ChatKit's chat tab), set the tokens instead of overriding the classes:

  ```css
  :root {
    --nowo-ui-edge-tab-width: 1.85rem;
    --nowo-ui-edge-tab-height: 2.3rem;
    --nowo-ui-edge-tab-hover-width: 2.15rem;
    --nowo-ui-edge-tab-icon: 0.95rem;
    --nowo-ui-edge-tab-step: 2.6rem; /* or --nowo-ui-edge-tab-gap: 0.3rem */
  }
  ```

- **Unfold / fold.** Opening, the tabs slide down from the launcher (opacity and `translateY(-step × (slot + 1))` to
  their place, `--nowo-ui-motion-medium` 200ms, ease-out), each one `--nowo-ui-edge-tabs-stagger` (30ms) after the
  previous. Closing runs the reverse, the last tab first: the state changes at once (`aria-expanded="false"`, the
  event), `<html>` carries `data-nowo-ui-edge-tabs-closing` while the tabs fold, and each folding tab is `inert` and
  `aria-hidden="true"` (no focus, no pointer, out of the accessibility tree) until it is hidden again. Pinned or
  expanded tabs do not move. No animation under `prefers-reduced-motion: reduce` or `data-motion="reduce"` (unless
  `data-motion="full"`). The no-JS fallback is unchanged.
- **Chevron.** `icon: 'chevron'` draws the kit's `chevron_left` icon (so `nowo_ui_kit.action_icons.chevron_left` and
  every icon set, `ux_icon` included as `bi:chevron-left`, apply) and adds `nowo-ui-edge-tabs-launcher--chevron`: it
  points left while folded and turns −90° (pointing down) on `aria-expanded="true"` in 200ms; no turn animation under
  reduced motion.

  ```twig
  {{ include(nowo_ui_partial('edge_tabs_launcher'), {gutter: true, icon: 'chevron'}) }}
  ```

2.46: the chevron morphs and the unfold is softer, with launcher-only tokens.

- **Morphing chevron.** `icon: 'chevron'` now prints the kit's own inline SVG (`svg.nowo-ui-edge-tabs-chevron`,
  `aria-hidden`, `focusable="false"`; the button keeps its `aria-label`) under every icon set, `ux_icon` included (no
  `ux_icon()` call, so nothing to resolve; `nowo_ui_kit.action_icons.chevron_left` no longer applies to the launcher).
  Its two stroke arms move their end points from the left chevron (`M15 6L9 12`, `M9 12L15 18`) to the down chevron
  (`M6 9L12 15`, `M12 15L18 9`) through a CSS `d` transition on `aria-expanded="true"`, and back on close. A browser
  without the CSS `d` property (WebKit today) turns the icon −90° instead. Tokens: `--nowo-ui-edge-tabs-icon-duration`
  (240ms) and `--nowo-ui-edge-tabs-icon-easing` (`cubic-bezier(0.34, 1.56, 0.64, 1)`, a slight overshoot). Nothing
  moves under reduced motion. CSS only: no extra JavaScript, no `morphicons` / `lucide` dependency.
- **Softer unfold, launcher tokens.** The tabs now fade, slide and scale up from 0.96, decelerating, in 260ms. Tune the
  launcher alone (other kit animations keep `--nowo-ui-motion-*`):

  | Token | Default | |
  |-------|---------|-|
  | `--nowo-ui-edge-tabs-motion-duration` | `260ms` | unfold and fold, per tab |
  | `--nowo-ui-edge-tabs-motion-easing` | `cubic-bezier(0.22, 1, 0.36, 1)` | unfold |
  | `--nowo-ui-edge-tabs-motion-close-easing` | `var(--nowo-ui-motion-ease-in)` | fold |
  | `--nowo-ui-edge-tabs-motion-scale` | `0.96` | start scale of a tab (1 = no scale) |
  | `--nowo-ui-edge-tabs-motion-stagger` | `var(--nowo-ui-edge-tabs-stagger, 30ms)` | delay per tab |
  | `--nowo-ui-edge-tabs-icon-duration` | `240ms` | chevron morph |
  | `--nowo-ui-edge-tabs-icon-easing` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | chevron morph |
  | `--nowo-ui-edge-tabs-launcher-gap` | `0` | extra gap between the launcher and the first unfolded tab, e.g. `:root { --nowo-ui-edge-tabs-launcher-gap: 0.5rem; }` |

- Turbo: `turbo:before-cache` ends a running fold, so a cached page never keeps half-folded (inert) tabs. A tab that
  has the focus when the fold closes gives it to the launcher first.

2.41.1: the launcher's `aria-controls` lists the tabs (ids are generated where missing); after opening with a pointer,
Tab follows the document order, so use ArrowUp / ArrowDown to reach the tabs. A dialog opened from a folded tab gives
the focus back to the launcher when it closes. The fold applies only to a launcher without `hidden`; never hide it with
CSS where its `when` applies.

2.42: a tab whose panel is open never folds. While the launcher is folded, a `.nowo-ui-edge-tab__link` with
`aria-expanded="true"` (set it while its drawer / panel is open) or `data-nowo-ui-edge-tab-pinned` (partial option
`pinned: true`, or the attribute in `attr`) stays visible at its own `top`; the others stay hidden. Open, the launcher
stacks every tab under it as before. When the tab folds while focused (aria-expanded back to false), the focus goes to
the launcher. The `top` of a tab is
`calc(var(--nowo-ui-edge-tab-top, header height + 0.75rem) + var(--nowo-ui-edge-tab-slot, 0) * var(--nowo-ui-edge-tab-step, height + gap = 3.25rem))`
(open launcher: `slot + 1`). It resolves against the tab's containing block: the viewport for a plain tab, but a tab
inside a transformed (or `filter` / `will-change: transform`) ancestor, `position: fixed` or `absolute`, is placed
from that ancestor's top. For a tab riding on a drawer, set `--nowo-ui-edge-tab-top` on the drawer (e.g. `0px`) and the
slot per tab. A viewport-level expanded or pinned tab must not use slot 0: the folded launcher sits at slot 0 and takes the
tap (audit JF-L2). `pinned` is a boolean (`pinned: true`); do not also put `data-nowo-ui-edge-tab-pinned` in `attr`.
Closing the drawer with Escape, and setting `aria-expanded` back to `false`, is the host's job (the kit never writes
`aria-expanded` on tabs). A drawer above the launcher needs a higher `z-index` than `--nowo-ui-edge-tab-z` only if it
should cover the launcher.

### Thin scrollbars

One thin bar everywhere (6px, rounded thumb from `--nowo-ui-text`, no arrow buttons; light / dark follow the
tokens): `.nowo-ui-thin-scroll` on any scroller, or `data-nowo-ui-thin-scrollbars` on `<html>` for the page and every
kit scroller (`body`, `.nowo-ui-aside`, `.nowo-ui-main`, modals, the row detail dialog, `.nowo-ui-table-wrap`,
responsive table scrollers). Tokens: `--nowo-ui-scrollbar-size`, `--nowo-ui-scrollbar-thumb`,
`--nowo-ui-scrollbar-thumb-hover`, `--nowo-ui-scrollbar-track`; `.nowo-ui-scrollbar` is the preferred class name
(`.nowo-ui-thin-scroll` stays an alias). Full reference, mixins and a standalone snippet:
[THEMING.md — Scrollbars](THEMING.md#scrollbars). Firefox gets `scrollbar-width: thin` (only where `::-webkit-scrollbar` is not
supported: Chromium 121+ would otherwise draw its wide bar).

Hosts with their own selector lists (Sass via Vite / Encore) use the mixin:

```scss
@use '../../vendor/nowo-tech/ui-kit-bundle/src/Resources/assets/styles/thin-scrollbars' as thin;

@include thin.thin-scrollbars('html, body, .app-sidebar, .modal-body, .overflow-x-auto', $ink: var(--color-ink));
@include thin.thin-scrollbars('.app-sidebar__inner', $size: 3px, $thumb: 22%, $thumb-hover: 40%);
```

### Morphicons (animated icons)

`src/Resources/assets/morphicons/index.ts` — optional module for bundled hosts. Requires the **optional** packages
`morphicons` (^1.7) and `lucide` (^1.0) (peer dependencies of the kit assets). Contract: Twig paints a static icon
of the current state next to an empty `<morph-icon data-…-morph>`; CSS shows the static icon until the host element
gets `is-morph-ready`; the sync helper hydrates the morph-icon (no animation on the first paint) and morphs between
states afterwards. `<html data-motion="reduce">` makes every morph an instant swap.

```ts
// assets/stimulus_bootstrap.ts (host)
import { installMorphiconPeers } from '../vendor/nowo-tech/ui-kit-bundle/src/Resources/assets/morphicons';

installMorphiconPeers(); // responsive-table, filters-collapse, disclosure-icon icons now morph
```

Exports: `prepareMorphHost`, `asMorphIcon`, `resolveReducedMotion`, generic `syncMorphIcon(host, selector, icon,
animate, size)`, icon sets (`themeIcons`, `passwordIcons`, `contentWidthIcons`, `sidebarIcons`,
`listingCustomizerIcons`, `tableModeIcons`, `filtersCollapseIcons`, `disclosureIcons`, `searchIcons`,
`supportIcons`) and helpers `syncThemeMorphIcon`, `syncContentWidthMorphIcon`, `syncSidebarMorphIcon`,
`syncPasswordMorphIcon`, `syncListingCustomizerMorphIcon`, `syncTableModeMorphIcon`, `syncFiltersCollapseMorphIcon`,
`syncDisclosureMorphIcon`, `syncSearchMorphIcon` (magnifier ↔ X ↔ loader + `is-loading`), `syncSupportMorphIcon`
(lifebuoy ↔ X). Each helper takes `{selector, size}` options (defaults `[data-theme-morph]`,
`[data-content-width-morph]`, `[data-sidebar-morph]`, `[data-password-morph]`, `[data-listing-morph]`,
`[data-table-mode-morph]`, `[data-filters-collapse-morph]`, `[data-disclosure-morph]`, `[data-search-morph]`,
`[data-support-morph]`). `morphiconsIconStateHandler` / `installMorphiconPeers()` plug it into
`stimulus-peers/icon_state.ts`.

## Listing customizer

Lets the viewer choose, reorder, hide and stack the columns of a listing table and show / hide / reorder its
filters, with a reset to the defaults. The preferences live **in the browser** (one cookie per listing, no database
table in the host); the server reads the cookie, so the chosen columns render on first paint. A host that wants
server-side preferences plugs its own store (see [Server-side store](#server-side-store)).

Pieces:

| Piece | What |
| --- | --- |
| `Nowo\UiKitBundle\Listing\ListingDefinitionInterface` | One service per listing: `key()`, `columns()`, `filters()` (lists of `ListingField`). Autoconfigured with the tag `nowo_ui_kit.listing_definition`. |
| `ListingField` | `key`, `label` (`View\Label` or string), `required` (always shown), `defaultVisible`, `priority` (`data-priority`), `headClass`, `cellClass` (columns); 2.42: `phone` (`primary` \| `meta` \| `hide`, columns: `data-nowo-ui-phone` on the head and row cells for `phone_layout: 'cards'`). |
| `ListingCustomizerViewBuilder` | `forRequest(key, Request)` → `['view' => ListingCustomizerView, 'filteredRequest' => Request]`; `build(key, Request)`; 2.49: `buildForContext(key, ListingContext)` (no `Request`). |
| `ListingCustomizerView` | `layout` (`ListingLayout`), `tableMode`, `tableOptions()`, `ignoredFilters`, `cookieName`, `dialogId()`, `clientState()`, `withLayout()`. |
| `ListingLayout` | `visibleColumnGroups()` (stacked columns share a cell), `visibleColumnKeys()`, `visibleFilterKeys()`, `hiddenFilterKeys()`, `isColumnVisible()`, `filterRequest()`, `ignoredFilters()`, `withoutColumns()`, `stored`. |
| `ListingLayoutMerger` | `merge()` (lenient: stored layouts survive added / removed fields), `normalize()` / `normalizeLayout()` (strict, for a host save endpoint). |
| `ListingPreferenceReaderInterface` | 2.49 port: `load(key, ListingContext)`, `cookieName(key)`. Default `CookieListingPreferenceStore`. |
| `ListingContext` | 2.49 framework-free VO: `cookies` (only `nowo_ui_listing_*`), `viewerId`, `route`, `routeParameters`, `locale`. |
| `ListingViewerResolverInterface` | 2.49 optional SPI: `viewerId(): ?string`, copied into the context (no default). |
| `ListingPreferenceStoreInterface` | Deprecated port (2.49, removed in 3.0): `load(key, Request)`, `cookieName(key)`. Still honoured. |
| `ListingRegistry`, `ListingTableMode` | Definitions by key; `scroll` / `responsive`. |
| Partials | `listing_customizer`, `listing_head`, `listing_cells`, `listing_filter_fields` ([THEME_SLOTS](THEME_SLOTS.md#partials)). |
| Stimulus peer | `listing-customizer` (`stimulus-peers/listing_customizer_controller.ts`), with `responsive-table` for the table mode. |

**Behaviour.** The customizer is a page-edge tab (`sliders` icon) that opens a side panel (the `dialog` partial with
`placement: 'end'`) with *Columns* and *Filters* tabs: a checkbox per field (required ones checked and disabled), a
drag handle, up / down buttons (keyboard: Tab to a button, Enter; or Alt+ArrowUp / Alt+ArrowDown on a row — focus
stays on the moved row and the move is announced), and on columns a *Stack under the previous column* toggle (the
column renders inside the previous visible column's cell, one line each). *Apply* (enabled once something changed)
writes the cookie and reloads; *Reset to default* (enabled when a layout is stored) asks first, then removes it.
Hidden filters are not applied: `filteredRequest` drops them (and a sort on a hidden column), and the customizer shows
a notice ("Hidden filters are not applied: …") with a shortcut to the Filters tab when the URL still carries one.

**Cookie.** `nowo_ui_listing_<key>` (every character outside `[A-Za-z0-9_-]` becomes `_`), URI-encoded JSON
`{"v":1,"columns":[{"key":"total","visible":true,"merged":true}],"filters":[{"key":"q","visible":false}],"mode":"responsive"}`,
path `/`, SameSite=Lax, one year, `Secure` on https. The responsive table stores its mode in the same cookie
(`save_cookie`). Writes over 4000 encoded bytes are refused (the panel shows "too large"); the server ignores values
over 4096 bytes and anything malformed (definition defaults apply).

### Host example

Definition:

```php
namespace App\Invoice\Listing;

use Nowo\UiKitBundle\Listing\ListingDefinitionInterface;
use Nowo\UiKitBundle\Listing\ListingField;
use Nowo\UiKitBundle\View\Label;

final class InvoiceIndexListing implements ListingDefinitionInterface
{
    public const KEY = 'invoices.index';

    public function key(): string
    {
        return self::KEY;
    }

    public function columns(): array
    {
        return [
            new ListingField('number', new Label('invoice.col.number'), required: true, priority: 1),
            new ListingField('customer', new Label('invoice.col.customer'), priority: 2),
            new ListingField('total', new Label('invoice.col.total'), priority: 3, headClass: 'is-numeric', cellClass: 'is-numeric'),
            new ListingField('due_at', new Label('invoice.col.due_at'), priority: 4),
            new ListingField('notes', new Label('invoice.col.notes'), defaultVisible: false),
        ];
    }

    public function filters(): array
    {
        return [
            new ListingField('q', new Label('invoice.filter.q')),
            new ListingField('status', new Label('invoice.filter.status')),
            new ListingField('customer', new Label('invoice.filter.customer'), defaultVisible: false),
        ];
    }
}
```

With `autoconfigure: true` nothing else is needed (the interface carries the tag). Controller:

```php
use Nowo\UiKitBundle\Listing\ListingCustomizerViewBuilder;

#[Route('/invoices', name: 'invoice_index')]
public function index(Request $request, ListingCustomizerViewBuilder $listings, InvoiceRepository $invoices): Response
{
    ['view' => $listing, 'filteredRequest' => $filtered] = $listings->forRequest(InvoiceIndexListing::KEY, $request);

    // Filter with $filtered: hidden filters and a sort on a hidden column are gone.
    $form = $this->createForm(InvoiceFilterType::class, null, ['method' => 'GET'])->handleRequest($filtered);

    return $this->render('invoice/index.html.twig', [
        'listing' => $listing,
        'filters' => $form->createView(),
        'invoices' => $invoices->search($form->getData() ?? [], $filtered->query->getString('sort'), $filtered->query->getString('dir')),
    ]);
}
```

Template (`invoice/index.html.twig`):

```twig
{# Edge tab + side panel (drawer); hidden-filters notice when the URL still carries one. #}
{% include nowo_ui_partial('listing_customizer') with {listing: listing} only %}

{{ form_start(filters) }}
    {# The viewer's visible filters, in their order; hidden ones are never painted. #}
    {% include nowo_ui_partial('listing_filter_fields') with {form: filters, listing: listing} only %}
    <button type="submit">{{ 'action.filter'|trans({}, 'NowoUiKitBundle') }}</button>
{{ form_end(filters) }}

<div class="nowo-ui-card">
    {# tableOptions = {table_mode, save_cookie}: the mode toggle keeps its choice in the listing cookie. #}
    {% embed '@NowoUiKitBundle/partials/_responsive_table.html.twig' with listing.tableOptions|merge({dialog_id: 'rt-invoices'}) %}
        {% block table %}
            <table class="nowo-ui-data-table" data-responsive-table-target="table">
                <thead><tr>
                    {% include nowo_ui_partial('listing_head') with {listing: listing, heads_template: 'invoice/_heads.html.twig'} only %}
                </tr></thead>
                <tbody>
                {% for invoice in invoices %}
                    {# WITH context: the cell blocks see `invoice`. #}
                    <tr>{% include nowo_ui_partial('listing_cells') with {listing: listing, cells_template: 'invoice/_cells.html.twig'} %}</tr>
                {% endfor %}
                </tbody>
            </table>
        {% endblock %}
    {% endembed %}
</div>
```

Cells (`invoice/_cells.html.twig`, one `cell_<key>` block per column key) and optional header blocks
(`invoice/_heads.html.twig`, `head_<key>`, e.g. sort links; columns without a block print their label):

```twig
{% block cell_number %}<a href="{{ path('invoice_show', {id: invoice.id}) }}">{{ invoice.number }}</a>{% endblock %}
{% block cell_customer %}{{ invoice.customer.name }}{% endblock %}
{% block cell_total %}{{ invoice.total|format_currency('EUR') }}{% endblock %}
{% block cell_due_at %}{{ invoice.dueAt|date('Y-m-d') }}{% endblock %}
{% block cell_notes %}{{ invoice.notes }}{% endblock %}
```

```twig
{% block head_total %}<a href="?{{ app.request.query.all|merge({sort: 'total'})|url_encode }}">{{ column.label|nowo_ui_trans }}</a>{% endblock %}
```

Assets: register the Stimulus peers `listing-customizer` and `responsive-table` (see [STIMULUS.md](STIMULUS.md));
`js/nowo-ui-dialog.js` (loaded by the UiKit document layout, or the `scripts` partial) opens the side panel. Without
the dialog script the peer opens it itself (`showModal()`).

Options of `listing_customizer`: `toggle` (`edge` default, `button` — a button in the flow — or `none`: put
`data-nowo-ui-dialog-open="{{ listing.dialogId }}"` on your own opener), `slot` (edge tab stack 0–7, when the page
has other [edge tabs](#page-edge-tab-and-route-links)), `size` (`sm` default), `dialog_id`, `labels`, `icons`
(`open`, `grip`, `up`, `down`, `stack`; canonical icon kinds `sliders`, `grip`, `stack` are new), `attr`, `testids`,
`bundle`, and the server-store options below. `listing_head`: `th_class`, `heads_template`, `detail` (default true:
the row detail header of the responsive table), `detail_label`. `listing_cells`: `td_class`, `detail`, `detail_icon`,
`detail_label`, `testids`. `listing_filter_fields`: `row_options` (field ⇒ `form_row` options). Each accepts
`listing` (the view) or `listing_layout` (a `ListingLayout`, e.g. `listing.layout.withoutColumns(['total'])`).
Stacked cells: the lead `<td data-column>` holds one `<div class="nowo-ui-listing-cell__part" data-cell-part="<key>">`
per column; the header joins the labels (`[data-cell-part]`), which the row detail dialog shows as "Total · Customer".

Events: `listing-customizer:saved` (`detail.layout`, cancelable — `preventDefault()` skips the reload, e.g. to
re-render with Turbo), `listing-customizer:save-failed` (`detail.message`). The root carries `data-listing-dirty`
while edits are unapplied.

### Server-side store

The bundle keeps one personal layout per listing and browser. To store layouts per user, per project or per tenant,
implement the port and alias it:

```yaml
# config/services.yaml
Nowo\UiKitBundle\Listing\ListingPreferenceReaderInterface: '@App\Listing\DoctrineListingPreferenceStore'
# optional: the viewer id copied into ListingContext::$viewerId
Nowo\UiKitBundle\Listing\ListingViewerResolverInterface: '@App\Listing\CurrentUserViewer'
```

`load(string $listingKey, ListingContext $context): ?array` returns `{columns, filters, mode}` (raw lists, merged
leniently) for whatever scope the context implies (`$context->viewerId`, the project in `$context->routeParameters`…);
`cookieName()` returns null. A host reader wins over the default cookie store.

**Fail closed.** A per-viewer reader returns null when `$context->viewerId` is null (the definition defaults apply);
it never serves a shared or "anonymous" row. Only scopes that do not depend on the viewer (a project default keyed by
`routeParameters`) may answer without one. With `kernel.debug` on, the builder logs a warning when a server-side reader
runs without a `ListingViewerResolverInterface`. `$context->cookies` holds only the `nowo_ui_listing_*` cookies: the
kit never passes session or remember-me cookies to a reader.

Before 2.49 the port was `ListingPreferenceStoreInterface::load(string $listingKey, Request $request)`. A host store
that still implements (and aliases) only that interface keeps working unchanged: the builder passes it the request and
triggers a deprecation notice. It is removed in 3.0 ([UPGRADING](UPGRADING.md#to-2490)).

Then pass the save endpoint to the partials:

```twig
{% include nowo_ui_partial('listing_customizer') with {
    listing: listing,
    save_url: path('app_listing_preferences', {key: listing.listingKey}),   {# PUT {columns, filters}; DELETE = reset #}
    save_token: csrf_token('listing_preferences'),
    save_token_url: path('app_listing_preferences_token'),                   {# optional: {"token": "…"} on a 403 #}
} only %}
```

The endpoint validates the body with `ListingLayoutMerger::normalizeLayout($registry->get($key), $payload)` (null =
400) and stores the result; the responsive table takes its own `save_url` for the mode as before.

### Scopes (2.33)

One panel can edit several layouts of the same listing — e.g. *My layout* and *Project default* — with a scope
selector on top. Pass the scopes (each with its own lists, from `clientState()` of a view built for that scope) and
the initial one:

```twig
{% include nowo_ui_partial('listing_customizer') with {
    listing: listing,
    save_url: path('app_listing_preferences', {key: listing.listingKey}),
    save_token: csrf_token('listing_preferences'),
    scope: 'personal',
    scopes: [
        {key: 'personal', label: 'listing.scope.personal', stored: personal.layout.stored,
         columns: personal.clientState.columns, filters: personal.clientState.filters, params: {project: project.id}},
        {key: 'project', label: 'listing.scope.project', stored: shared.layout.stored,
         columns: shared.clientState.columns, filters: shared.clientState.filters, params: {project: project.id},
         save_url: path('app_listing_project_default', {key: listing.listingKey}),
         save_confirm: 'listing.scope.project_save_confirm', reset_confirm: 'listing.scope.project_reset_confirm'},
    ],
} only %}
```

- Apply sends `{...params, "scope": key, "columns": […], "filters": […]}` to the scope's `save_url` (else `save_url`);
  Reset sends `{...params, "scope": key}` to `reset_url` (else the save URL) with `reset_method`. A scope URL on another
  origin is refused (the request carries the CSRF token), and so are a listing `url` or `token_url` on another origin;
  all of them use `mode: 'same-origin'`, so a redirect to another origin fails. The token and the scope key are the same
  for every scope and the key in the body is client-set, so **the server must authorise each key for the current user**
  (who may save the "Project default").
- `save_confirm` / `reset_confirm` (labels) ask first; switching scope with unapplied changes asks
  `listing.scope_discard_confirm`. The state line shows `listing.scope_stored` / `listing.scope_inherited`.
- Peer values `scopes` / `scope`, targets `scope` / `scopeState`, action `listing-customizer#changeScope`, event
  `listing-customizer:scope-changed`; `listing-customizer:saved` also carries `detail.scope`. `#toggle` opens or closes
  the panel (an edge tab that also closes it).
- Presentation: the edge tab (`toggle: edge`) and the end-placed side panel are the kit's drawer; a host drawer of its
  own is not needed for scopes.
- Without `scopes` the markup and the peer behave exactly as before.
### Multi-select filter (2.14)

A filter that takes several values (policy status, policy type…) as **chips** with a remove button and a search
inside the control, keyboard accessible (Tab into it, type to search, ArrowUp / ArrowDown + Enter to add, Escape to
close; ArrowLeft / ArrowRight then Backspace / Delete remove a chip). It is a plain Symfony `ChoiceType` with
`multiple: true` progressively enhanced by the `multi-select` Stimulus peer (Tom Select, imported on demand): without
JavaScript, or when Tom Select fails to load, the native `<select multiple>` stays and submits the same GET query
(`status[]=active&status[]=pending`).

```php
use Nowo\UiKitBundle\Form\MultiSelectTypeExtension;

$builder->add('status', ChoiceType::class, [
    'choices' => $statusChoices,
    'multiple' => true,
    'required' => false,
    'attr' => ['placeholder' => 'policy.filter.status_placeholder'],     // text of the empty control (translated)
    MultiSelectTypeExtension::OPTION => true,                             // 'nowo_ui_multi_select'
]);
```

`nowo_ui_multi_select` (a ChoiceType extension registered when symfony/form is installed; EntityType / EnumType
inherit it): `false` (default) | `true` | `['controller' => 'multi-select', 'options' => [...Tom Select settings, e.g.
'maxItems' => 3], 'labels' => ['remove' => …, 'noResults' => …], 'dropdown_parent' => 'auto' | 'body' | 'inline']`.
It adds the class `nowo-ui-multi-select`, the controller to `data-controller` (merged with the field's own) and the
peer's values: the *Remove* / *No results* labels translated from `multi_select.*` (NowoUiKitBundle domain). Expanded
choices (checkbox lists) are left alone; a single collapsed choice becomes a searchable select. Without the form
extension, write the same attributes by hand (`data-controller="multi-select"` + `data-multi-select-labels-value`).

Rendering needs nothing new: `listing_filter_fields`, `list_filters` (the `page/list` scaffold) and `form_row()` render
the field as any other (keep the attributes: pass `row_attr` in `row_options`, not `attr`, which replaces them). The
listing customizer shows / hides it like any filter (a hidden one is not rendered nor applied, also with several
values) and `filters_collapse` counts it once when anything is chosen.

Host side (once):

```ts
// Stimulus app (tom-select ^2.3 in package.json; the peer imports it the first time a multi-select connects)
import MultiSelectController from '…/vendor/nowo-tech/ui-kit-bundle/src/Resources/assets/stimulus-peers/multi_select_controller';
app.register('multi-select', MultiSelectController);
// or lazily (vite-plugin-symfony): app.register('multi-select', createLazyController(() => import('…/multi_select_controller')));
```

```twig
<link rel="stylesheet" href="{{ asset('css/nowo-ui-multi-select.css', 'nowo_ui_kit') }}">
```

`css/nowo-ui-multi-select.css` is a standalone skin (Tom Select's own stylesheet is not needed; load it after Tom
Select's if a host has both). Collapsed, the control is as tall as the other inputs (`--nowo-ui-filter-control-height`
in a `.nowo-ui-filter-bar`, else `--nowo-ui-control-height`), chips wrap onto more lines, colours follow the kit
tokens (light / dark), and it fills its grid cell down to 390 px. The dropdown is attached to `<body>` and positioned
under the control, so a filter card with `overflow: hidden` does not clip it (inside a `<dialog>` it stays inline).
Tokens: `--nowo-ui-multi-select-max-height`, `--nowo-ui-multi-select-z`, `--nowo-ui-multi-select-shadow`,
`--nowo-ui-chip-*`. Peer reference: [STIMULUS](STIMULUS.md#multi-select-stimulus-peer-only).

### Date-range filter (2.15)

One labelled filter field for a from / to pair of days ("Collection date"), in one cell of the filter grid and as
tall as the other controls. It opens a range calendar, shows the chosen range in the viewer's locale
(`01/02/2026 – 15/02/2026`, `From 01/02/2026`) and has a clear button. Without JavaScript it is two native
`<input type="date">` with visible short labels ("From" / "To"). Either way it submits **two plain query parameters
whose names the host chooses**, so the URLs and readers that already use them keep working.

```php
use Nowo\UiKitBundle\Form\DateRangeType;

$builder->add('collection_date', DateRangeType::class, [
    'from_name' => 'min_collection_date',          // default: collection_date_from
    'to_name' => 'max_collection_date',            // default: collection_date_to
    'placeholder' => 'receipt.filter.collection_date', // empty-control text + accessible name (translated in the field's domain)
]);
// GET /receipts?min_collection_date=2026-02-01&max_collection_date=2026-02-15
// $form->get('collection_date')->getData() === ['from' => '2026-02-01', 'to' => '2026-02-15']
```

`DateRangeType` (block prefix `nowo_ui_date_range`, registered with symfony/form) is a compound of two `DateType`
fields (`single_text`, `input: 'string'`, `Y-m-d`). Its two days are named as siblings of the field (rootless GET
filter form: `min_collection_date`; under a `filter` root: `filter[min_collection_date]`); `DateRangeSubmitExtension`
puts them back on the field when the parent is submitted (a nested `collection_date[from]` works too, a flat value
wins). An invalid day is an error of the range field. In a form without a root name, a range's parameters count as a
present field (2.15.1, `DateRangeRequestHandler` decorating the request handler): `?min_collection_date=2026-02-01`
alone submits the form and the field shows the range.

| Option | Default | |
|--------|---------|---|
| `from_name` / `to_name` | `<name>_from` / `<name>_to` | Submitted names (letters, digits, `_ - . :`; different) |
| `placeholder` | `attr.placeholder`, else the label, else the humanized name | Text of the empty control and the group's accessible name (translated with `translation_domain`) |
| `from_label` / `to_label` | `date_range.from` / `date_range.to` (NowoUiKitBundle) | Visible short labels (already translated) |
| `from_options` / `to_options` | `[]` | Extra `DateType` options of each day (`attr`, `constraints`…) |
| `picker` | `true` | `false`: two native inputs only (no peer markup); or `['controller' => 'date-range', 'months' => 0 (auto) \| 1–3, 'first_day_of_week' => 1, 'locale' => null (request locale), 'labels' => ['clear' => …, 'previous' => …, 'next' => …, 'done' => …]]` |

Rendering needs nothing new: the bundle prepends `@NowoUiKit/form/nowo_ui_date_range.html.twig` (only the
`nowo_ui_date_range_*` blocks) to `twig.form_themes` and `form/nowo_ui_layout.html.twig` uses it, so `form_row()`,
`listing_filter_fields` and `list_filters` render the field in any theme. Markup: `<div role="group"
aria-label="Collection date" data-nowo-ui-filter-group class="nowo-ui-date-range" data-controller="date-range" …>`
with two `<label>` (visible "From" / "To") around the inputs, whose accessible names are "Collection date: From" /
"…: To". `filters_collapse` counts a range once (server side: its array value; the peer: `[data-nowo-ui-filter-group]`).

**Listing customizer:** declare the pair as **one** filter, with its two query keys, so hiding it drops both
parameters (`ListingLayout::filterRequest()`) and the hidden-filters notice sees them (`ignoredFilters()`):

```php
new ListingField('collection_date', new Label('receipt.filter.collection_date'), queryKeys: ['min_collection_date', 'max_collection_date']),
```

Host side (once):

```ts
// Stimulus app (cally ^0.10 in package.json; the peer imports it the first time a panel opens)
import DateRangeController from '…/vendor/nowo-tech/ui-kit-bundle/src/Resources/assets/stimulus-peers/date_range_controller';
app.register('date-range', DateRangeController);
// or lazily (vite-plugin-symfony): app.register('date-range', createLazyController(() => import('…/date_range_controller')));
```

No extra stylesheet: the field, the panel and the calendar parts (`calendar-month::part(…)`) are styled in
`nowo-ui.css` from the kit tokens (light / dark), the panel fits a 390 px viewport (one month below 40rem, two above
with `months: 0`). The panel is a `popover="auto"` element positioned by the peer (top layer: a card with
`overflow: hidden` does not clip it); without the Popover API it opens inline. Tokens: `--nowo-ui-date-range-z`,
`--nowo-ui-date-range-shadow`, `--nowo-ui-date-range-day-size`, `--nowo-ui-date-range-range-bg`. Peer reference:
[STIMULUS](STIMULUS.md#date-range-stimulus-peer-only).

**Why Cally:** a small (≈ 9 kB min+gzip), maintained, MIT set of web components (`<calendar-range>`,
`<calendar-month>`) built for keyboard and screen-reader use (a labelled grid, arrow / Page / Home / End keys, live
month heading), localised by `Intl` (no locale files) and styled through CSS parts, so it inherits the kit's tokens.

## Guided tour

A per-screen product tour (2.13, opt-in, ported from Symfony Beacon): a right-edge "Tour this page" tab and
[driver.js](https://driverjs.com) popovers over `data-tour` anchors. It starts once on a viewer's first visit and the
tab replays it. The host builds the steps (which steps a viewer gets — roles, feature flags — is the host's call);
UiKit renders them and runs them. A step whose anchor is not on the page is skipped, so markup hidden by a
permission check needs no matching rule in the step list.

**1. Anchors** in the host templates:

```twig
<aside data-tour="sidebar">…</aside>
<a href="{{ path('app_project_new') }}" data-tour="new-project">New project</a>
```

**2. Steps** in the controller — `Nowo\UiKitBundle\Tour\TourBuilder` turns a step key `k` into the labels
`<prefix>k.title` / `<prefix>k.description` (`View\Label`, translated by the partial); `welcome()` is a centred step:

```php
use Nowo\UiKitBundle\Tour\TourBuilder;
use Nowo\UiKitBundle\Tour\TourStep;

$tour = TourBuilder::create('dashboard', prefix: 'tour.steps.dashboard.')
    ->welcome('welcome', ['%name%' => $user->getName()])
    ->step(TourStep::anchor('sidebar'), 'sidebar', 'right', 'start');
if ($this->isGranted('ROLE_PROJECT_CREATE')) {
    $tour = $tour->step(TourStep::anchor('new-project'), 'new_project', 'bottom', 'end');
}

return $this->render('dashboard/index.html.twig', ['tour' => $tour->build()]);
```

`TourStep(selector, title, description, side, align)` takes own labels or plain strings (`->add(new TourStep(…))`);
`side` is `top` | `right` | `bottom` | `left`, `align` `start` | `center` | `end`. The builder is immutable (worker
safe). `TourBuilder::create($key, $domain = 'messages', $prefix = '', $autoStart = true)`. A Twig hash works too:
`{key: 'dashboard', steps: [{selector: null, title: …, description: …}], auto_start: true}`.

**3. Partial** once per page (replaceable: `theme.partials.tour`):

```twig
{{ include(nowo_ui_partial('tour'), {tour: tour, force: app.request.query.getBoolean('tour'), force_param: 'tour'}) }}
```

It renders nothing without steps. Options (see the partial's docblock): `auto_start`, `force` / `force_param`,
`storage_key`, `seen_url` / `seen_token` / `seen_token_url` / `seen_method`, `labels` (`tab`, `next`, `previous`,
`done`, `close`, `progress` — default the `tour.*` translations), `html_content` (trusted HTML in titles /
descriptions; default: shown as text), `popover_class` (default `nowo-ui-tour-popover`), `show_tab`, `tab_slot`
(edge tab stack position, like the manual tab's `slot`), `tab_inline`, `tab_icon` (default `tour`), `tab_class`,
`attr`, `testids`. The tab is the page-edge tab in its 2.13 `button: true` mode. No inline script or style: the steps
travel as a Stimulus value (JSON in an escaped attribute), so CSP needs no nonce.

**4. Stimulus + driver.js** (host build: AssetMapper / Vite / Encore):

```bash
pnpm add driver.js   # or: php bin/console importmap:require driver.js driver.js/dist/driver.css
```

```ts
import 'driver.js/dist/driver.css';
import ProductTourController from '…/vendor/nowo-tech/ui-kit-bundle/src/Resources/assets/stimulus-peers/product_tour_controller';

app.register('product-tour', ProductTourController);
```

driver.js is imported on demand (dynamic `import('driver.js')`) the first time a tour starts; pages without a tour
never load it. Reduced motion (`prefers-reduced-motion` or `[data-motion="reduce"]`) disables its animation. A step
inside a closed `<details>` (a user menu) opens it during the highlight. Start the tour from elsewhere (a "Replay
tour" menu item) with `window.dispatchEvent(new Event('nowo-ui-tour:start'))`.

**Storage.** The "seen" state lives in the browser: localStorage `nowo-ui-tour-seen` (`storage_key`) holds
`{"<tour key>": <timestamp>}`. Finishing or closing a tour adds its key; it then only runs from the tab (or with
`force`). Storage errors are ignored (the tour auto-starts again next visit). The peer exports `seenTours()` and
`markTourSeen(key, seen = true)` for a "reset tours" preference.

**Optional server persistence.** With `seen_url` the peer also sends `{"key": "dashboard"}` once per page (JSON,
`X-CSRF-TOKEN: <seen_token>`, `seen_method` default POST, `keepalive`; a 403 refreshes the token once from
`seen_token_url`, which answers `{"token": "…"}`) — for hosts that keep the state per user and decide `auto_start`
themselves:

```twig
{{ include(nowo_ui_partial('tour'), {tour: tour, auto_start: not app.user.hasSeenTour(tour.key),
    seen_url: path('app_account_tour_seen'), seen_token: csrf_token('tour_seen')}) }}
```

Events on the root: `product-tour:started` (`detail.key`, `detail.steps`), `product-tour:ended` (`detail.key`,
`detail.completed`), `product-tour:save-failed`, `product-tour:unavailable` (driver.js could not be loaded). See
[STIMULUS.md](STIMULUS.md#product-tour-stimulus-peer-only).

## Kit templates (2.6)

Templates that replace the copies apps kept of the same chrome. Host migration (files to delete, lines to add):
[UPGRADING.md](UPGRADING.md#to-260). Live demo: `demo/symfony8` → `/kit/shell`, `/kit/errors/404`, `/kit/errors/500`.

| Error page (404, demo illustration) | App shell + compact pagination |
| --- | --- |
| ![Kit 404 error page](images/demo/kit-error-404.webp) | ![Kit app shell with the compact pagination](images/demo/kit-app-shell.webp) |

More: [500 with the self-reload countdown](images/demo/kit-error-500.webp) ·
[confirm dialog wrapper open](images/demo/kit-confirm-dialog.webp).

<a id="error-pages-26"></a>
### Error pages

`templates/bundles/TwigBundle/Exception/error.html.twig` — the only error template the host keeps:

```twig
{% extends '@NowoUiKit/error/status.html.twig' %}
```

One template for every status: the code (`aria-hidden`), title, lead, optional hint, the illustration of
`error_pages.illustrations` (`<picture>`: WebP `<source>` + PNG `<img>` with `width` / `height`), "Back to home",
"Try again" (408 and 5xx on GET: the same URL), "Go back" (404 with a same-site `Referer`), the 429 `Retry-After` wait
("Try again in 30 seconds.", numeric header only) and, for a 5xx on GET, a self-reload after 10 minutes
(`js/nowo-ui-error-retry.js`; never on POST — no resubmission; the ticking `m:ss` is no live region). The page model is
`nowo_ui_error_page(status_code, exception)` (`View\ErrorPage`: `statusCode`, `illustration`, `retryAfter`, `retryHref`,
`backHref`, `autoRetrySeconds`, `homeHref`), available as `error` in the blocks.

**Layout** (`@NowoUiKit/error/layout.html.twig`): a complete document that needs no session nor host layout — skip
link to `#main-content` (REQ-A11Y-002), inline pre-paint theme boot, top controls with the light / dark toggle,
`<main id="main-content" tabindex="-1">`, `nowo-ui.css` + `nowo_ui_tokens()`, `js/nowo-ui-theme.js` and
`js/nowo-ui-error-retry.js`; every `<script>` / `<style>` carries the request `csp_nonce`, no inline handler. Host
chrome: `error_pages.layout_template` → a template that `{% extends '@NowoUiKit/error/layout.html.twig' %}` and fills
`nowo_ui_error_head` (icons, Vite tags), `nowo_ui_error_styles`, `nowo_ui_error_theme_boot`, `nowo_ui_error_skip_link`,
`nowo_ui_error_before` (page loader), `nowo_ui_error_top`, `nowo_ui_error_body_end` (chat dock), `nowo_ui_error_scripts`.

**Status blocks**: `title`, `error_illustration`, `error_title`, `error_lead`, `error_hint`, `error_actions` (the whole
row; `{{ parent() }}` keeps home / retry / back), `error_extra_actions` (more buttons at the end of the row) and
`error_extra` (after the row). Per-code tweaks: an `error404.html.twig` extending the status template.

**Texts** (`nowo_ui_error_text(field, code, params)`): `<prefix>.<code>.title|lead|hint|image_alt`,
`<prefix>.generic.*`, `<prefix>.home|retry|back|retry_after|auto_retry|skip_to_content` in
`error_pages.translation_domain`; each key missing there falls back to UiKit's neutral `error.*` (7 locales; title +
lead for 400, 401, 403, 404, 405, 408, 410, 413, 422, 429, 500, 502, 503, 504). A host keeps its branded copy in
`messages` with `translation_domain: messages`.

**Slots**: `document` (`<html>`), `error_page` (`<body>`), `skip_link`, `error_top`, `error_main`, `error_card`,
`error_figure`, `error_image`, `error_code`, `error_title`, `error_lead`, `error_hint`, `error_actions`, `error_home`,
`error_action`. Test hooks: `data-testid` `error-home`, `error-retry`, `error-back`, `error-retry-after`,
`error-auto-retry`; `data-nowo-ui-region="error"` on the card.

Preview a code in development without throwing: render `@NowoUiKit/error/status.html.twig` with `status_code` (and
`exception: {'Retry-After': '30'}` for 429), as the demo's `/kit/errors/{code}` does.

<a id="error-illustration-provider-247"></a>
#### Error illustration provider (2.47)

Optional. When the art depends on the brand or the tenant (a CDN URL, settings already in memory), implement
`Nowo\UiKitBundle\View\ErrorIllustrationProviderInterface` and point `error_pages.illustration_provider` at the
service:

```php
use Nowo\UiKitBundle\View\ErrorIllustration;
use Nowo\UiKitBundle\View\ErrorIllustrationProviderInterface;

final class BrandErrorIllustrations implements ErrorIllustrationProviderInterface
{
    public function __construct(private readonly string $cdn) {} // config only: no repository, no HTTP client

    public function getIllustration(int $statusCode): ?ErrorIllustration
    {
        if (!\in_array($statusCode, [403, 404, 500, 503], true)) {
            return null; // the error_pages.illustrations map (code, then default), then none
        }

        return ErrorIllustration::fromUrl(
            $this->cdn.'/errors/'.$statusCode.'.png',
            1024,
            683,
            webpSrcset: $this->cdn.'/errors/'.$statusCode.'.webp 1x, '.$this->cdn.'/errors/'.$statusCode.'@2x.webp 2x',
            srcset: $this->cdn.'/errors/'.$statusCode.'.png 1x, '.$this->cdn.'/errors/'.$statusCode.'@2x.png 2x',
        );
    }
}
```

```yaml
nowo_ui_kit:
    error_pages:
        illustration_provider: App\Ui\BrandErrorIllustrations
        illustration_provider_budget_ms: 20   # optional guard, see below
```

- **It never breaks the page.** A null answer, any `Throwable` (an exception, a `TypeError`, an invalid
  `ErrorIllustration`) falls back to `error_pages.illustrations` (code, then `default`), then to no illustration. The
  provider reaches UiKit as a service closure that is resolved inside that guard, only when an error page asks for an
  illustration: a provider whose constructor or dependency throws (settings read from a database that is down) falls
  back the same way and never breaks Twig or any other page. Each failed or slow call logs one warning when a `logger`
  service exists (so one per error page during an outage), nothing more; the context carries the exception.
- **Fast, and no database.** An error page often renders *because* the database, the cache or the network is down.
  Read config, a precomputed map or values already in memory; never run a query or an HTTP call. UiKit itself has no
  database dependency here.
- **Budget guard.** With `illustration_provider_budget_ms` > 0, UiKit measures each call; one call over budget logs a
  warning and the rest of the **same request** skips the provider (a flag on the current `Request`'s attributes, never
  on a service). The slow answer is still used (PHP cannot interrupt the call), and the next request asks again. Symfony
  renders an error page in its own sub-request and asks for the illustration once per page, so in the standard flow the
  budget acts as a "slow provider" warning; the skip matters for templates that render several illustrations.
- **Worker mode** (FrankenPHP, kernel kept alive, no reset): keep no request, user or tenant data in properties or
  statics; resolve per call.
- **Markup.** Without a provider, or when it falls back, the page is byte-identical to 2.46. A provided illustration
  renders `<picture>`, an optional `<source type="image/webp" srcset sizes>` and `<img src srcset sizes width height>`
  with the same classes, slots, `alt` and `decoding` / `fetchpriority` as the map. URLs are used as given (no
  `asset()`), HTML-escaped, and validated by `ErrorIllustration::fromUrl()`: `http(s)://`, `//host/…`, `/path` or a
  relative path; no other scheme (`javascript:`, `data:`), no whitespace or control characters; `srcset`
  descriptors are `640w` / `2x`. CSP: no inline style or handler; allow the image host in `img-src`.

<a id="confirm-dialog-26"></a>
### Confirm dialog

`nowo_ui_partial('confirm_dialog')` — a Stimulus `confirm-dialog` wrapper (`stimulus-peers/confirm_dialog_controller.ts`:
open / close, type-to-confirm, body portal, open on connect) with an optional trigger and a native `<dialog>` whose body
is the `form` block:

```twig
{% embed nowo_ui_partial('confirm_dialog') with {
    trigger_label: 'Revoke'|trans, trigger_testid: 'revoke-key', dialog_modifier: 'nowo-ui-confirm-dialog--lg',
    aria_labelledby: 'revoke-title', expected_value: key.name,
} %}
    {% block form %}
        {{ form_start(form) }}
            <h2 id="revoke-title">{{ 'Revoke this key?'|trans }}</h2>
            {{ form_row(form.confirm, {attr: {'data-confirm-dialog-target': 'confirmInput'}}) }}
            <button type="button" data-confirm-dialog-close>{{ 'Cancel'|trans }}</button>
            <button type="submit" data-confirm-dialog-target="submit">{{ 'Revoke'|trans }}</button>
        {{ form_end(form) }}
    {% endblock %}
{% endembed %}
```

Options: `only_dialog` (dialog only; controller and trigger in the parent), `wrapper: false` (same), `trigger_label`,
`trigger_class`, `trigger_title`, `trigger_aria_label`, `trigger_testid`, `trigger_disabled`, `expected_value`,
`open_on_connect` (explicit `true` only), `dialog_id` (a deep-link target for `_open_modal_on_load`; with an id the
dialog also opens **without Stimulus** through `nowo-ui-confirm.js` — `[data-nowo-confirm-close]` closes it),
`dialog_testid`, `aria_labelledby`, `dialog_modifier`, `attr` / `dialog_attr`, `bundle`. Blocks `trigger`, `form`.
Slots `confirm_dialog_root`, `confirm_dialog`, `confirm_dialog_trigger`. For an `Action` with a `View\Confirm` keep the
`confirm` contract (`partials/_confirm.html.twig`); this wrapper is for dialogs whose body is a whole form.

**Anatomy (2.29).** With **`anatomy: true`** the partial renders the kit dialog sections: header (`title` or
`title_html` — trusted HTML, escape what you interpolate —, optional `status` badge, close ×), the `body` block (the
only part that scrolls; it defaults to the `form` block) and the `footer` block (outside the body, always visible;
Cancel then the one primary). Bind the form in the body to the submit in the footer with `form="…"`. `size: 'wide'`
for tables, two-column forms and guides (medium by default); `close_label`, `dismissible`, `title_id` (the header
`<h2>` id, default `<dialog_id>-title`, which `aria-labelledby` points to unless `aria_labelledby` is given). These
options are read only with `anatomy: true` (an explicit `true`): without it the markup is the 2.28 one, whatever
`title`, `status` or `size` an embed without `only` inherits from the page. Markup, classes and the sizes:
[PAGE_CONTRACT](PAGE_CONTRACT.md#dialog-sizes-and-anatomy-229).

**Nesting an anatomy dialog.** `anatomy` is an ordinary context variable: a `confirm_dialog` embedded **without
`only`** inside the `body` / `footer` block of an anatomy `confirm_dialog` inherits `anatomy: true`, `title`,
`status` and `size` from the outer `with` hash and renders as an anatomy with the outer title. Embed the inner dialog
with `only` (passing what it needs), or pass `anatomy: false` (and its own `title`):

```twig
{% embed nowo_ui_partial('confirm_dialog') with {anatomy: true, title: 'Edit monitor', dialog_id: 'edit'} %}
    {% block body %}
        …
        {% embed nowo_ui_partial('confirm_dialog') with {trigger_label: 'Delete', dialog_id: 'delete', bundle: bundle} only %}
            {% block form %}…{% endblock %}
        {% endembed %}
    {% endblock %}
{% endembed %}
```

**On demand (2.68, `dialog_src`).** A page never renders the body or the form of a dialog it has not opened: a hidden
edit form per listing row builds the whole form tree on every page view (one host page reached 474 MB and its
FrankenPHP workers ran out of memory). Pass **`dialog_src`**, the URL of the dialog's own page, and the partial renders
only the opener, a real link `<a href="<dialog_src>">` (it works without JavaScript and as a deep link), and an empty
[remote form dialog](#remote-form-dialog-228) shell. On open, `js/nowo-ui-dialog.js` fetches that page with
`X-Nowo-Dialog: 1` (`aria-busy` on the body while it loads), posts the form inside the dialog, re-renders a `422` in
place with focus on the first invalid field, and follows `204` + `X-Nowo-Redirect` once saved. A failed load follows
the link (the full page); with `follow_on_load_error: false` it shows the load error (`labels.load_error`) in the
dialog instead, as a `role="alert"` line. On close the body is emptied again and focus returns to the opener. The server side is the one of the remote
form dialog: `RemoteDialogResponder` and `RemoteDialog::vary()`. A bare yes / no confirmation can stay
attribute-built (`data-nowo-confirm`, [PAGE_CONTRACT](PAGE_CONTRACT.md#confirm)).

Migration, inline embed → `dialog_src`:

```twig
{# Before: the form of every row is in the page, hidden #}
{% embed nowo_ui_partial('confirm_dialog') with {anatomy: true, trigger_label: 'Edit', title: 'Edit member', dialog_id: 'edit-member-' ~ member.id, size: 'wide'} %}
    {% block body %}{{ form_start(forms[member.id], {attr: {id: 'edit-member-form-' ~ member.id}}) }}…{{ form_end(forms[member.id]) }}{% endblock %}
    {% block footer %}
        <button type="button" class="{{ nowo_ui_class('btn_secondary') }}" data-confirm-dialog-close>Cancel</button>
        <button type="submit" form="edit-member-form-{{ member.id }}" class="{{ nowo_ui_class('btn_primary') }}">Save</button>
    {% endblock %}
{% endembed %}

{# After: only the link and an empty shell; the form is the member_edit page (its fragment in the dialog) #}
{% embed nowo_ui_partial('confirm_dialog') with {dialog_src: path('member_edit', {id: member.id}), trigger_label: 'Edit', title: 'Edit member', dialog_id: 'edit-member-' ~ member.id, size: 'wide'} %}{% endembed %}
```

The form, its Cancel / Save and its heading move to the `member_edit` page, whose action renders the fragment template
for the dialog request (`$dialog->template('member/edit.html.twig', 'member/_edit_form.html.twig')`); the controller no
longer builds one form per row for the listing. The fragment's `.nowo-ui-form__actions` (or
`[data-nowo-ui-dialog-actions]`) move into the dialog footer.

- `dialog_src` is read only when it is a non-empty string: missing, `null`, `''`, `false`, a number or an object keeps
  the inline markup byte for byte (tests/Fixtures/bc-2.67). It is named after `dialog_id`, not `src`, so an `src` an embed without `only`
  inherits from the page (an image, an iframe) never switches the mode.
- Not rendered with it: the `form`, `body`, `footer` and `header_steps` blocks and the Stimulus `confirm-dialog` root;
  `anatomy`, `phone`, `status`, `expected_value` and `open_on_connect` do not apply (the fragment carries its own
  heading, actions and type-to-confirm).
- Passed to the shell: `dialog_id` (generated when missing), `title` (else the opener's text), `size` (`md` default,
  `wide`; a `dialog_modifier` with `--lg` / `--xl` → wide), `placement`, `labels`, `follow_on_load_error`, `backdrop_close`,
  `dialog_testid`, `dialog_attr`.
- Many rows, one shell: `dialog_shell: false` (with a `dialog_id`: a generated id matches no shell) renders only the
  opener; render the shell once with `only_dialog: true, dialog_shell: true` and the same `dialog_id` (no
  `dialog_src` needed). Each opener loads its own `dialog_src`, and its `title` becomes the dialog title:

  ```twig
  {% for member in members %}
      {% embed nowo_ui_partial('confirm_dialog') with {dialog_src: path('member_edit', {id: member.id}), dialog_id: 'edit-member', dialog_shell: false, trigger_label: 'Edit', title: 'Edit ' ~ member.name} %}{% endembed %}
  {% endfor %}
  {% embed nowo_ui_partial('confirm_dialog') with {only_dialog: true, dialog_shell: true, dialog_id: 'edit-member', title: 'Edit member', size: 'wide'} %}{% endembed %}
  ```
- A `javascript:`, `vbscript:`, `data:` or `blob:` `dialog_src` (SafeHref, as `back_link` and `tree`) keeps the
  on-demand markup but prints a disabled opener without the opener attributes.
- A custom `trigger` block prints the opener attributes itself:
  `<a href="{{ dialog_opener_href }}"{{ nowo_ui_html_attrs(dialog_opener_attr) }}>…</a>` (both empty for a script URL). `trigger_disabled` renders a
  disabled `<button>` (no link).
- Worker mode (`kernel.reset: false`): the option is plain per-render Twig; nothing is memoised between requests.

<a id="app-shell-26"></a>
### App shell

The signed-in shell — header (burger, brand, header actions), aside navigation, main region, footer, mobile backdrop —
in two halves, so a base layout keeps its page `{% block body %}` uncaptured:

```twig
{# templates/base.html.twig #}
{% set header_end %}{{ include('@NowoSearchKitBundle/search.html.twig') }}{% include '_theme_toggle.html.twig' %}{% endset %}
{{ include(nowo_ui_partial('app_shell_open'), {brand_html: brand_html, header_end: header_end, aside_html: aside_html,
    aside_label: 'Admin', aside_id: 'app-sidebar', show_user_menu: false, burger_icon: 'morph'}) }}
    <main id="main-content" tabindex="-1">{% block body %}{% endblock %}</main>
{{ include(nowo_ui_partial('app_shell_close'), {footer_html: footer_html}) }}
```

or `{% embed nowo_ui_partial('app_shell') %}` with the blocks `nowo_ui_shell_brand`, `nowo_ui_shell_header_actions`,
`nowo_ui_shell_header_context` (2.27), `nowo_ui_shell_aside`, `nowo_ui_shell_main`, `nowo_ui_shell_footer`.

Options of the opening half: `brand_html` / `brand`, `header_end`, `show_user_menu` + `name`, `email`, `initials`,
`avatar_src`, `user_links`, `logout_*` (UiKit user menu), `aside_html` or `aside_items` + `aside_label`, `aside_id`,
`collapsed` / `rail` (server-rendered state; default from the `nowo_ui_kit.shell.sidebar_cookie` cookie),
`rail_mode` (three-mode expanded / rail / hidden), `content_width` (`full` → `is-full-width`), `attr` / `shell_attr`,
`kit_styles`, `burger_*` (forwarded to the burger), `header_context` (2.27, the compact header slot between start and
end — see [Compact header](#compact-header-227)). Closing half: `footer_html` (`false` = none) or `footer_brand`,
`footer_links`, `footer_copyright`.

The burger (`app_shell_burger`) names the next action (`aria-label` + `title`) and prints the next-action labels as
`data-label-expand` / `data-label-rail` / `data-label-hide` (rename them with `label_attr_names`, e.g. `{hide:
'data-label-collapse'}`); `icon: 'morph'` paints the static menu / X glyph of the state before JavaScript and an empty
`<morph-icon data-sidebar-morph>` for morphicons' `syncSidebarMorph()`; UiKit CSS swaps them on `.is-morph-ready`.

With `nowo_ui_kit.shell.kit_styles: true` (default) the templates add the kit shell classes, so `nowo-ui.css` paints
the shell and `nowo-ui-shell.js` drives it (load it next to the `scripts` partial). A host with its own shell CSS and
script sets `kit_styles: false` and maps its classes / hooks on the slots `app_shell`, `app_header`,
`app_header_start`, `app_header_context`, `app_header_end`, `app_brand`, `app_burger`, `app_burger_icon`, `app_burger_morph`, `app_aside`,
`app_aside_inner`, `app_aside_label`, `app_aside_nav`, `app_main`, `app_backdrop` (classes and attributes, e.g.
`attributes.app_burger: {data-sidebar-toggle: true}`). Root state classes: `is-sidebar-collapsed`, `is-sidebar-rail`,
`is-full-width` / `is-content-width` (+ `is-aside-collapsed` / `is-aside-rail` with kit styles); 2.32:
`is-sidebar-full-height` and the slots `app_aside_head`, `app_aside_brand`, `app_aside_brand_icon`,
`app_aside_brand_name` — see [Full-height sidebar layout](#full-height-sidebar-layout-232).

<a id="full-height-sidebar-layout-232"></a>
### Full-height sidebar layout (2.32)

The app shell has two desktop layouts: `below-header` (default; the header across the top, the aside under it, the
footer under both — the 2.31 markup, byte for byte) and `full-height` (the aside from the top edge to the bottom, with
the burger and the brand in its head; the header and the footer start at the aside's right edge). Below 901 px both are
the same phone layout: off-canvas aside, burger and brand in the header.

Pick it, first match wins: the `sidebar_layout` option of `app_shell_open` / `app_shell`, the request attribute
`_nowo_ui_sidebar_layout` (`SidebarLayout::ATTRIBUTE`), then `nowo_ui_kit.shell.sidebar_layout`. A per-user preference
is a `kernel.request` listener (request scope, safe in FrankenPHP workers) or the option. Set the attribute from a
listener, not as a route placeholder or route default (the router copies those into the request attributes, so the URL
would choose the layout):

```php
use Nowo\UiKitBundle\Shell\SidebarLayout;

$request->attributes->set(SidebarLayout::ATTRIBUTE, $user->prefersFullHeightSidebar() ? 'full-height' : 'below-header');
```

```twig
{{ include(nowo_ui_partial('app_shell_open'), {
    sidebar_layout: app.user.sidebarLayout,          {# or leave it to the request attribute / config #}
    brand_html: brand_html,                          {# header brand (phones, hidden aside) #}
    brand_icon_html: ux_icon('tabler:radar'),        {# aside brand: icon (every mode) … #}
    brand_name: 'Beacon',                            {# … and name (hidden in the icons-only rail) #}
    brand_href: path('dashboard'),
    rail_mode: true,
    hover_expand: true,
    aside_html: aside_html,
}) }}
```

`nowo_ui_sidebar_layout(layout = null)` returns the resolved layout (e.g. to add a class to `<html>`).

**Markup in `full-height`.** The root gets `is-sidebar-full-height` and `data-nowo-ui-sidebar-layout="full-height"`.
The aside starts with an aside head (slot `app_aside_head`, `nowo-ui-aside-head` with kit styles, hook
`data-nowo-ui-aside-head`): a second burger — the same `app_shell_burger` partial with the same `burger_*` options,
labels and morph glyphs; `nowo-ui-shell.js` keeps every `[data-nowo-ui-burger]` of the shell in sync and moves the focus
to the burger that is shown after a click hides the clicked one — and the aside brand (slot `app_aside_brand`, hook
`data-nowo-ui-aside-brand`). The header keeps its burger and brand; the kit CSS hides the header start on desktop while
the aside shows (expanded or rail) and shows it again when the aside is hidden.

> **Trusted HTML.** `brand_html`, `aside_html`, `aside_brand_html`, `brand_icon_html` and the `nowo_ui_shell_brand` /
> `nowo_ui_shell_aside` / `nowo_ui_shell_aside_brand` blocks are printed raw (`|raw`). Pass only markup your own
> templates build — never user, tenant or other stored input. A logo someone uploads goes to `brand_icon_src` (an
> `<img src>`, where scripts inside an SVG do not run; relative, http or https only) and a name to `brand_name` /
> `brand` (always escaped). Never paste uploaded SVG markup into `brand_icon_html`.

**The aside brand**, first match: `aside_brand_html` (or the `nowo_ui_shell_aside_brand` block of `app_shell`; mark the
part the rail hides with the class `nowo-ui-aside-brand__name`), then the parts `brand_icon_html` (HTML) or
`brand_icon_src` (image URL) + `brand_name` + `brand_href` (defaults: `nowo_ui_kit.shell.brand.icon_src` / `name` /
`href`; without an icon the name's initial; slots `app_aside_brand_icon` / `app_aside_brand_name`), then `brand_html`,
then `brand` (its initial as the icon). With no `brand_html` / `brand`, the parts also fill the header brand, so
`nowo_ui_kit.shell.brand` alone brands every page without a template override.

**Geometry (kit styles, 901 px and up).** Grid areas `"aside header" "aside main" "aside footer"`, so the header and the
footer follow the aside's slide and rail width. Expanded: the burger (centred on the rail's icon column) and the brand
icon + name on one row the height of the header. Icons-only rail: the burger's row, then the icon under it; the name is
visually hidden (it stays the link's accessible name). Hidden: the header starts at 0 with its burger and brand. The
aside head is sticky, so the burger stays reachable on long pages. A host's fixed footer or fixed bar follows the aside
with `inset-inline-start: var(--nowo-ui-shell-inset-start)` (the aside width in this layout on desktop, else 0).

**Hover-expanded rail** (`hover_expand: true` or `nowo_ui_kit.shell.hover_expand`, with `rail_mode` and kit styles):
pointer (after 120 ms) or keyboard focus on the rail adds `is-aside-peek`: the panel widens to
`--nowo-ui-aside-peek-width` over the page (the grid column keeps the rail width, so nothing moves) and over the header
in the full-height layout (z-index 45 > the header's 40), carrying its own burger; the brand icon stays where the rail
had it and the name shows. Leaving it (220 ms), Escape or any mode change ends it; touch never peeks. It works in both
layouts.

Demo: `/demo/sidebar-layout` (`?layout=`, `?mode=expanded|rail|hidden`, `?hover=1`, `?footer=fixed`,
`?header=compact`).

| Full height, expanded | Icons-only rail | Hover-expanded rail |
|---|---|---|
| ![Full-height layout, expanded](images/demo/kit-sidebar-full-height-expanded-light.webp) | ![Full-height layout, icons-only rail (dark)](images/demo/kit-sidebar-full-height-rail-dark.webp) | ![Full-height layout, hover-expanded rail over the header](images/demo/kit-sidebar-full-height-hover-light.webp) |

**Host shells (`kit_styles: false`).** The template prints the same markup with the slot classes and hooks; the
geometry is the host's CSS (the kit CSS keys on the kit classes). Map `app_aside_head`, `app_aside_brand`,
`app_aside_brand_icon` / `app_aside_brand_name` like the other `app_*` slots and key the layout on
`[data-nowo-ui-sidebar-layout='full-height']` (or `.is-sidebar-full-height`) instead of a host attribute.

<a id="inset-sidebar-style-252"></a>
### Inset sidebar style (2.52)

The app shell has two desktop styles: `classic` (default: the header, the aside and the footer on the surface with
borders between them, the content on the muted surface — the 2.51 markup, byte for byte) and `inset`, modelled on
GitLab: the header, the aside and the footer share one shell surface with no border or separator between them, and the
content area is an inset panel with rounded corners (`0.75rem`), its own surface and a small gap (`0.5rem`) from the
aside, the header, the viewport edges and the footer. Below 901 px both styles are the same phone shell, with no inset.
The style is independent of the [sidebar layout](#full-height-sidebar-layout-232): both layouts, every aside mode
(expanded, icons-only rail, hover-expanded rail, hidden) and both content widths work.

Pick it, first match wins: the `sidebar_style` option of `app_shell_open` / `app_shell`, the request attribute
`_nowo_ui_sidebar_style` (`SidebarStyle::ATTRIBUTE`), then `nowo_ui_kit.shell.sidebar_style`. **A per-user preference**
follows the same pattern as the sidebar layout: store the value (`classic` | `inset`) with the user's interface
settings and set the attribute from a `kernel.request` listener — request scope, so one FrankenPHP worker serves users
with different preferences (kernel reset false) and nothing is kept in a service. Set it from a listener, not as a
route placeholder or default (the router would let the URL choose the style):

```php
use Nowo\UiKitBundle\Shell\SidebarLayout;
use Nowo\UiKitBundle\Shell\SidebarStyle;
use Symfony\Bundle\SecurityBundle\Security;
use Symfony\Component\EventDispatcher\Attribute\AsEventListener;
use Symfony\Component\HttpKernel\Event\RequestEvent;

#[AsEventListener(priority: 0)]
final class ShellPreferenceListener
{
    public function __construct(private readonly Security $security) {}

    public function __invoke(RequestEvent $event): void
    {
        $user = $event->isMainRequest() ? $this->security->getUser() : null;
        if (!$user instanceof AppUser) {
            return; // the config default applies
        }
        $request = $event->getRequest();
        $request->attributes->set(SidebarLayout::ATTRIBUTE, $user->getSidebarLayout()); // existing option
        $request->attributes->set(SidebarStyle::ATTRIBUTE, $user->getSidebarStyle());   // 'classic' | 'inset'
    }
}
```

An invalid or missing value falls back to the next source, so a stale stored value never breaks a page.
`SidebarStyle::values()` lists the valid values for the preference form (a `ChoiceType` / FormKit choice).
`nowo_ui_sidebar_style(style = null)` returns the resolved style (e.g. to mark the preference as selected).

**Markup.** Only the shell root changes: it gets `is-sidebar-inset` and `data-nowo-ui-sidebar-style="inset"`. The
landmarks (`header`, `aside` with its label, the main region, `footer role="contentinfo"`), their order and so the focus
order are the same as in the classic style; there is no inline style or script (the CSP stays the same) and the kit CSS
never hides or shows anything for this style, so no visibility depends on a stylesheet override.

**What the kit CSS does** (desktop, `kit_styles: true`): the shell root, header, aside (and the full-height aside head)
and footer take `--nowo-ui-shell-inset-surface`; their borders turn transparent, so every box keeps the classic
geometry; `.nowo-ui-main` (the panel) takes `--nowo-ui-shell-inset-panel-surface`, `--nowo-ui-shell-inset-radius`, a 1 px
ring and a `--nowo-ui-shell-inset-gap` margin. Tokens and their light / dark defaults, and the contrast of both surfaces
in both themes: [THEMING](THEMING.md#inset-sidebar-style-252).

- **No layout shift.** The panel's margins never change: showing, railing or hiding the aside slides the panel's start
  edge with the aside (the same grid transition as the classic style); its top, its end edge and the header stay put.
- **Content width.** With `is-main-content` the panel keeps the full width and its padding centres the content at
  `--nowo-ui-content-max-width` (same content width as the classic style); `is-full-width` fills the panel.
- **Sticky content and drawers.** The panel never clips (`overflow` stays visible) and the page still scrolls the
  document, so `position: sticky` content (side panel columns, table headers, toolbars) sticks as before, and fixed
  side panels, drawers and docks (a chat dock, a wiki side panel, `side_panel` with `layout: 'overlay'`) cover the
  viewport above the panel. A host's fixed footer keeps following the aside through `--nowo-ui-shell-inset-start`.
- **Host shells (`kit_styles: false`)** get the root hooks and paint the style themselves.

Demo: `/demo/sidebar-layout?style=inset` (with `?layout=`, `?mode=`, `?width=content`, `?panel=column|drawer`).

<table>
  <tr>
    <td align="center" width="50%">
      <img src="images/demo/kit-sidebar-inset-below-header-expanded-light.webp" alt="Inset sidebar style, below-header layout, aside expanded, light mode: one surface for the header, aside and footer, content in a rounded inset panel" />
      <br /><sub>Below-header layout, aside expanded (light)</sub>
    </td>
    <td align="center" width="50%">
      <img src="images/demo/kit-sidebar-inset-below-header-expanded-dark.webp" alt="Inset sidebar style, below-header layout, aside expanded, dark mode: one surface for the header, aside and footer, content in a rounded inset panel" />
      <br /><sub>Below-header layout, aside expanded (dark)</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="images/demo/kit-sidebar-inset-below-header-rail-light.webp" alt="Inset sidebar style, below-header layout, icons-only rail, light mode: one surface for the header, aside and footer, content in a rounded inset panel" />
      <br /><sub>Below-header layout, icons-only rail (light)</sub>
    </td>
    <td align="center" width="50%">
      <img src="images/demo/kit-sidebar-inset-below-header-rail-dark.webp" alt="Inset sidebar style, below-header layout, icons-only rail, dark mode: one surface for the header, aside and footer, content in a rounded inset panel" />
      <br /><sub>Below-header layout, icons-only rail (dark)</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="images/demo/kit-sidebar-inset-full-height-expanded-light.webp" alt="Inset sidebar style, full-height layout, aside expanded, light mode: one surface for the header, aside and footer, content in a rounded inset panel" />
      <br /><sub>Full-height layout, aside expanded (light)</sub>
    </td>
    <td align="center" width="50%">
      <img src="images/demo/kit-sidebar-inset-full-height-expanded-dark.webp" alt="Inset sidebar style, full-height layout, aside expanded, dark mode: one surface for the header, aside and footer, content in a rounded inset panel" />
      <br /><sub>Full-height layout, aside expanded (dark)</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="images/demo/kit-sidebar-inset-full-height-rail-light.webp" alt="Inset sidebar style, full-height layout, icons-only rail, light mode: one surface for the header, aside and footer, content in a rounded inset panel" />
      <br /><sub>Full-height layout, icons-only rail (light)</sub>
    </td>
    <td align="center" width="50%">
      <img src="images/demo/kit-sidebar-inset-full-height-rail-dark.webp" alt="Inset sidebar style, full-height layout, icons-only rail, dark mode: one surface for the header, aside and footer, content in a rounded inset panel" />
      <br /><sub>Full-height layout, icons-only rail (dark)</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="images/demo/kit-sidebar-inset-phone-light.webp" alt="Inset sidebar style on a phone, light mode: the classic phone shell with no inset panel" />
      <br /><sub>Phone: the classic phone shell, no inset (light)</sub>
    </td>
    <td align="center" width="50%">
      <img src="images/demo/kit-sidebar-inset-phone-dark.webp" alt="Inset sidebar style on a phone, dark mode: the classic phone shell with no inset panel" />
      <br /><sub>Phone: the classic phone shell, no inset (dark)</sub>
    </td>
  </tr>
</table>

<a id="compact-pagination-26"></a>
### Compact pagination

```php
$pagination = Pagination::fromRequest($request, $total, 25, [10, 25, 50], variant: Pagination::VARIANT_COMPACT);
// or $pagination->withVariant('compact')
```

The `pagination` partial (and the list scaffold) render the `pagination_compact` partial for a compact model, or with
`variant: 'compact'` on the include: « previous · "Page 2 of 7" · next » and, when the model has `allowedPerPage`
(`fromTotal()` / `fromRequest()`) or `per_page_choices` is given, a per-page `<select>` in a GET form. The form keeps
the other query parameters (filters, sort; nested arrays as `name[key]`) as hidden fields and drops the page, so a new
per-page value starts at page 1. The select carries `data-nowo-ui-autosubmit`: `js/nowo-ui-autosubmit.js` (in the
`scripts` partial) submits the form on change — no inline handler; without JavaScript a `<noscript>` "Apply" button
does. `per_page_selector: false` hides the select, `id` prefixes its id. Slots `pagination_compact`, `pagination_link`,
`pagination_page`, `pagination_per_page`, `pagination_info` (label), `pagination_select`.

```twig
{{ include(nowo_ui_partial('pagination_compact'), {pagination: {page: 2, per_page: 25, total: 160, total_pages: 7}, route: 'device_index'}) }}
```


<a id="keyset-pager-256"></a>
### Keyset pager (2.56)

`keyset_pager` is the pager of a list read by **cursor** (newest first, N rows a page, no total): a `<nav>` with an
aria-label and "Newer" / "Older" links (`rel="prev"` / `rel="next"`, each with a decorative icon of the UiKit icon
partial). A page carries the cursors of its neighbours, so the partial takes them directly instead of a `Pagination`.

| Parameter | Meaning |
| --- | --- |
| `next_cursor` | cursor of the next (older) page; `null` / `''` hides the Older link |
| `prev_cursor` | cursor of the previous (newer) page; `null` (default) hides the Newer link |
| `route`, `route_params`, `query` | route and parameters (default: the current ones); `query` (filters) is merged into every link |
| `cursor_param` | name of the cursor query parameter (default `cursor`; the same key inside `query` is replaced) |
| `next_label`, `prev_label`, `nav_label` | translation keys (`keyset_pager.older` / `.newer` / `.nav`, domain `trans_domain`, default `NowoUiKitBundle`); a plain text prints as it is |
| `next_icon`, `prev_icon` | icon kinds (default `next` / `prev`; `icon_set: none` prints none) |
| `per_page_options`, `per_page`, `per_page_param` | page sizes (none = no selector), the current one, its query parameter (default `per_page`). The selector is a list of links back to the first page; the current one has `aria-current="true"`; `per_page` travels on Newer / Older |
| `testid` | `data-testid` of the nav; links `<testid>-newer` / `<testid>-older`, selector `<testid>-per-page` |
| `bundle` | per-bundle theme exceptions |

Every URL is `path(route, params)`: the cursor and the other values are query parameters (url-encoded, attribute
escaped); a raw query string is never printed. Nothing renders without a cursor and without per-page options. Slots
`keyset_pager`, `keyset_pager_link`, `keyset_pager_per_page`, `keyset_pager_option` (Bootstrap 4/5, Tailwind and
Foundation defaults).

Replace a hand-written pager such as Beacon's API-usage calls table (`api_usage/_calls.html.twig`):

```twig
{# before #}
{% if page.nextCursor %}
    <p class="mt-3"><a class="btn-ghost no-underline" href="{{ path(route, route_params|merge(query)|merge({cursor: page.nextCursor})) }}" data-testid="{{ testid }}-older">{{ ux_icon('tabler:chevron-right', {'aria-hidden': 'true'}) }} {{ 'api_usage.calls.older'|trans }}</a></p>
{% endif %}

{# after #}
{{ include(nowo_ui_partial('keyset_pager'), {
    next_cursor: page.nextCursor,
    route: route,
    route_params: route_params,
    query: query,
    next_label: 'api_usage.calls.older',
    trans_domain: 'messages',
    testid: testid,
}, false) }}
```

Fifty per page with a selector and a Newer link (when the controller returns the previous cursor):

```twig
{{ include(nowo_ui_partial('keyset_pager'), {
    next_cursor: page.nextCursor,
    prev_cursor: page.prevCursor,
    route: route, route_params: route_params, query: query,
    per_page_options: [25, 50, 100], per_page: 50,
    testid: testid,
}, false) }}
```

The testid of the older link stays `<testid>-older`, so a host test that clicks it keeps working.

<a id="auth-panel-brand-244"></a>
### Auth panel brand (2.44)

The auth scaffold (`@NowoUiKit/page/auth.html.twig`, AuthKit's login, reset password, e-mail link, QR and two-factor
pages) prints a brand region at the top of its panel: the appearance logo lockup when Settings → Brand has a logo, else
`AuthPage::brand` as text. A guest layout that prints its own brand above the panel turns it off:

```yaml
# config/packages/nowo_ui_kit.yaml — every auth page
nowo_ui_kit:
    auth_panel:
        brand: none
```

Or for one layout, one page or one render (the variable `nowo_ui_auth_brand`, `auto` | `none`, wins over the config):

```twig
{# templates/layout/guest.html.twig — the host guest layout (nowo_ui_kit.layouts.guest or AuthPage layout) #}
{% extends '@NowoUiKit/layout/guest.html.twig' %}
{% set nowo_ui_auth_brand = 'none' %}

{# templates/security/login.html.twig — one page #}
{% extends '@NowoUiKit/page/auth.html.twig' %}
{% set nowo_ui_auth_brand = 'none' %}
```

```php
return $this->render('@NowoUiKit/page/auth.html.twig', ['page' => $page, 'nowo_ui_auth_brand' => 'none']);
```

`auto` in the variable brings the region back on a page when the config says `none`. The block `nowo_ui_auth_brand`
replaces the region with your own markup (`page`, `_ap_logos` in context). `none` keeps the guest layout's
`nowo_ui_guest_brand` region emptied, as the auth scaffold always does.

## Pre-paint theme boot

`partials/_theme_boot.html.twig` (1.15) prints a small blocking script in `<head>` (inline with the request CSP
nonce by default, or `inline: false` for `<script src>` of `js/nowo-ui-theme-boot.js`). It runs before the first
paint and sets the attributes the kit and host CSS read on `<html>`:

| Input on `<html>` (optional) | Output on `<html>` |
|------------------------------|--------------------|
| `data-nowo-ui-pref-theme` = `light` / `dark` (anything else: stored theme → OS) | `data-theme` and `data-bs-theme` (2.15.4) |
| `data-nowo-ui-pref-density` = `compact` | `data-ui-density` (`comfortable` / `compact`) |
| `data-nowo-ui-pref-motion` = `reduce` / `full` | `data-motion` (`system` / `reduce` / `full`) |
| `data-nowo-ui-pref-font-scale` = `sm` / `lg` | `data-font-scale` (`sm` / `md` / `lg`) |
| `data-nowo-ui-pref-contrast` = `more` (else `prefers-contrast`) | `data-contrast` (`system` / `more`) |
| `data-nowo-ui-pref-sidebar` = `expanded` / `rail` / `hidden` | seeds the [sidebar rail](#sidebar-rail-opt-in) storage |

`data-user-*` with the same suffixes is accepted as an alias. Storage keys, shared with `nowo-ui-theme.js` (the
toggle), so the toggle and the boot never disagree:

- `data-nowo-ui-theme-storage` — localStorage key (default `nowo-ui-theme`);
- `data-nowo-ui-theme-cookie` — optional cookie read before localStorage and written with the theme (lets the
  server render `data-theme` itself);
- `data-nowo-ui-sidebar-storage` / `data-nowo-ui-sidebar-cookie` / `data-nowo-ui-sidebar-hidden-value` — opt-in
  sidebar sync (a valid cookie wins over localStorage, the server default seeds an empty localStorage, then
  localStorage is mirrored into the cookie).

The resolved values are mirrored to `window.nowoUiPrefs` (`theme`, `density`, `motion`, `fontScale`, `contrast`,
`sidebar`); `window.nowoUiThemeBoot()` re-runs the boot.

**Bootstrap colour modes (2.15.4).** Wherever the kit applies the theme (this boot, the `nowo-ui-theme.js` toggle and,
while the page follows the OS, `prefers-color-scheme` changes) it sets `data-bs-theme` to the same value as
`data-theme`, so Bootstrap 5.3 components (`.form-control`, `.table`, `.dropdown-menu`, …) follow the kit theme. It is
set on every `css_framework`: Bootstrap 5.3+ is the only stack that reads it, so elsewhere it is inert, and it never
disagrees with `data-theme`. A host that manages `data-bs-theme` itself opts out with
`<html data-nowo-ui-bs-theme="off">`. The toggle follows OS changes only while no theme is stored (cookie /
localStorage) and no `data-nowo-ui-pref-theme` is set; a click stores the choice and stops following the OS.

```twig
<html lang="{{ app.request.locale }}"
      data-nowo-ui-pref-theme="{{ user_theme }}" data-nowo-ui-pref-density="{{ user_density }}"
      data-nowo-ui-theme-storage="app-theme">
<head>
    {% include '@NowoUiKitBundle/partials/_theme_boot.html.twig' %}
    <link rel="stylesheet" href="{{ asset('css/nowo-ui.css', 'nowo_ui_kit') }}">
```

## App chrome (aside, avatar, user menu, footer)

```twig
{% include '@NowoUiKitBundle/partials/_shell.html.twig' with {
    brand: 'My App',
    aside_items: [
        { label: 'Dashboard', href: path('app_home'), current: true },
        {
            label: 'Settings',
            open: true,
            children: [
                { label: 'General', href: path('app_settings') }
            ]
        }
    ],
    name: app.user.userIdentifier,
    initials: 'AB',
    user_links: [
        { label: 'Profile', href: path('app_profile') }
    ],
    logout_href: path('app_logout'),
    footer_links: [
        { label: 'Privacy', href: path('legal_privacy') }
    ],
    footer_copyright: '© 2026',
    main: page_html
} %}
```

Or include `_burger`, `_aside`, `_avatar`, `_user_menu`, and `_footer` individually. Pass `header_end` for theme/locale toggles.

### Avatars (2.26)

`partials/_avatar.html.twig` is the one avatar markup of the kit and of the bundles that show a person (WikiBundle,
AuthKit; AuditKit keeps a copy with the same classes). The initials are always printed; a picture goes over them and
hides them once it has loaded.

```twig
{# A name is printed next to it: decorative #}
{{ include('@NowoUiKitBundle/partials/_avatar.html.twig', {
    name: author.displayName,
    src: author_avatar_url,          {# https://… or a same-origin /path; anything else shows the initials #}
    size: 'xs',                      {# xs 20 px | sm 24 | (default) 32 | lg 44 #}
    decorative: true,
    attr: {'data-testid': 'author-avatar'},
}, with_context = false) }}

{# No name next to it: the wrapper is role="img" with aria-label #}
{{ include('@NowoUiKitBundle/partials/_avatar.html.twig', {name: 'Ada Lovelace', src: '/files/0b9b…/s64'}, with_context = false) }}
```

```html
<span class="nowo-ui-avatar has-image" role="img" aria-label="Ada Lovelace" data-nowo-ui-avatar>AL<img
      class="nowo-ui-avatar__image" src="/files/0b9b…/s64" alt="" width="32" height="32"
      loading="lazy" decoding="async" referrerpolicy="same-origin"></span>
```

- **URL policy** (`Nowo\UiKitBundle\Avatar\AvatarUrlPolicy::sanitize()`, Twig filter `nowo_ui_avatar_url`): `https://`
  without userinfo, or a same-origin path starting with a single `/`. Rejected: `http:`, `javascript:`, `data:` (also
  `data:image/…`), `blob:`, `//host`, IPv6-literal hosts, ports outside 1–65535 or with a leading zero (`:0`, `:0443`),
  backslashes, quotes, `<`, `>`, backtick, control characters and whitespace (also a trailing line feed), strings that
  are not valid UTF-8, more than 2048 bytes. `nowo-ui-avatar.js` applies the
  same rules in the browser. Call the
  class in PHP when you build payloads; the partial applies the filter itself.
- **The URL is the host's.** It should be stable for the page's lifetime and access-checked when the browser fetches it
  (no bearer secret in it), e.g. a `/files/<uuid>/s64` route that redirects to a short-lived signed link with a short
  `Cache-Control: private, max-age=…`.
- **Never pass a user-entered URL.** Avatar URLs must be generated by the host (e.g. from an uploaded file's id). The
  policy only blocks dangerous schemes and markup: any accepted same-origin path is a credentialed `GET` from every
  viewer's browser (a GET route with side effects would run), and any accepted `https:` host, including private
  addresses, is fetched by every viewer (tracking, intranet probing).
- **Fallback:** `js/nowo-ui-avatar.js` (in the default `scripts`) listens to `load` / `error` in the capture phase on
  the document: `load` adds `is-loaded`; `error` removes the picture and `has-image`, and the URL is not requested again
  while the page is open. Without the script a broken picture leaves the initials visible. Bundles that cannot require
  UiKit put `data-nowo-avatar-image` on their `<img>` to get the same fallback when UiKit's script is on the page.
- The user menu and the shell take `avatar_src` (same policy) and `name`; their avatars are decorative.
- Demo: `/kit/avatars` (a picture, a broken URL, rejected URLs, the four sizes).

## Sidebar rail (opt-in)

Since 1.15 the shell can run a three-mode desktop sidebar: **expanded**, **icons-only rail** and **hidden**. The
burger walks hidden → rail → expanded → rail → hidden (the direction is kept per tab in sessionStorage); phones keep
the drawer (open / hidden, never persisted). Enable it on `_shell.html.twig`:

```twig
{% include '@NowoUiKitBundle/partials/_shell.html.twig' with {
    sidebar_rail: {storage: 'app-sidebar', cookie: 'app_sidebar', default: user_sidebar_default},
    sidebar_mode: app.request.cookies.get('app_sidebar'),
    aside_items: items,
    main: page_html,
} %}
```

or by hand: `data-nowo-ui-sidebar-rail` on `[data-nowo-ui-shell]`, plus optional `data-nowo-ui-sidebar-storage`
(localStorage key, default `nowo-ui-sidebar`), `data-nowo-ui-sidebar-cookie` (cookie name; empty = no cookie),
`data-nowo-ui-sidebar-hidden-value` (value stored for hidden, default `hidden`; `collapsed` is always read as
hidden), `data-nowo-ui-sidebar-default` (server / account default), `data-nowo-ui-sidebar-rail-labels` (selector of
the items that get rail tooltips). The burger reads `data-label-expand` / `data-label-rail` / `data-label-hide`
(`_burger.html.twig` `rail: true` prints them from `nav.sidebar_*`).

`nowo-ui-shell.js` sets `is-aside-rail` / `is-aside-collapsed` / `is-aside-open-mobile` and
`data-nowo-ui-sidebar-mode` on the shell, `aria-expanded` + next-action `aria-label` / `title` +
`data-nowo-ui-sidebar-state` (`closed` / `rail` / `open`) on the burger, `data-nowo-ui-rail-label` (CSS tooltip) and
`data-nowo-ui-rail-initial` (first letter for items without an icon) on aside links, dispatches
`nowo-ui:sidebar-mode`, and exposes `window.nowoUiSetSidebarMode(mode, shell?)`. Rail width:
`--nowo-ui-aside-rail-width` (default `3.75rem`). To render the right mode on the first byte, read the cookie on the
server (`sidebar_mode`) and put the theme boot in `<head>` with the same keys.

Bundled hosts with their own shell markup import the side-effect-free helpers from
`src/Resources/assets/src/nowo-ui-sidebar-core.ts` (`advanceSidebarMode`, `resolveSidebarMode`,
`persistSidebarMode`, `syncSidebarStorageFromCookie`, `syncSidebarToggle`, `applySidebarShellState` with their own
classes / attribute prefix / label lookup, …).

## Side panel and drawer (2.25)

A complementary panel beside the page — comments, details, an outline. On wide screens it is a column next to the
content (no focus trap, the page stays usable); at ≤ 767 px, or always with `layout: 'overlay'`, it is a full-height
drawer with a backdrop, the content behind made `inert` and Tab kept inside. Load `js/nowo-ui-side-panel.js` on the
page (it is not in the default `scripts` list).

```twig
{{ include('@NowoUiKitBundle/partials/_side_panel_toggle.html.twig', {
    target: 'comments', label: 'Comments', open: open,
    href: path('page', {comments: open ? 0 : 1}),   {# no-JavaScript fallback: the URL of the other state #}
    icon: 'tabler:message-circle', count: 3, count_suffix: 'open',
}) }}
{% embed '@NowoUiKitBundle/partials/_side_panel_container.html.twig' %}
    {% block nowo_ui_side_panel_main %}…page content…{% endblock %}
    {% block nowo_ui_side_panel_panel %}
        {{ include('@NowoUiKitBundle/partials/_side_panel.html.twig', {
            id: 'comments', title: 'Comments', open: open, close_href: path('page', {comments: 0}),
            content_template: 'comments/_list.html.twig',   {# or the embed block nowo_ui_side_panel_body; content: is trusted HTML only #}
        }) }}
    {% endblock %}
{% endembed %}
<script src="{{ asset('js/nowo-ui-side-panel.js', 'nowo_ui_kit') }}" defer></script>
```

- **State:** the server renders `open`; persist the user's choice from the bubbling `nowo-ui:side-panel:open` /
  `nowo-ui:side-panel:close` events (`detail: { id, source }`, source `toggle | close | escape | backdrop | shortcut |
  api`).
- **Focus:** opening moves focus to the heading (`<id>-title`, `tabindex="-1"`, also the panel's name) or to
  `NowoUiSidePanel.open(id, { focus: element | selector })`; closing returns it to the toggle that opened the panel.
  Escape closes when focus is inside (a dialog or popover open inside closes first).
- **Count:** `NowoUiSidePanel.setCount(id, n, suffix?)` updates the badge of every toggle of the panel, without an
  announcement; 0 hides it and the name is the bare label.
- **Shortcut:** none by default; `shortcut: 'Alt+Shift+C'` sets `aria-keyshortcuts` and toggles the panel (ignored
  while typing unless it has Ctrl, Alt or Meta).
- **Body content:** `content` is **trusted HTML only** (printed with `|raw`). Never pass user or tenant input to it;
  render user content with `content_template` + `content_context` or the embed block `nowo_ui_side_panel_body`, where
  Twig autoescaping applies.
- **URLs:** the toggle's `href` and the panel's `close_href` must be URLs the host generates (`path()` / `url()`),
  never user input.
- **User HTML:** the script acts on `data-nowo-ui-side-panel*` attributes anywhere in the document (delegated
  listeners). Host sanitizers for user or tenant HTML (comments, wiki pages) must strip `data-nowo-ui-*` attributes, or
  that content could drive the panels.
- **Heading level:** `heading_level` accepts only the integers 2 to 6; anything else (a string, out of range) renders
  the default `h2`.
- **Drawers and `inert`:** while any overlay drawer of a container is open, its main column is `inert`. The script
  removes only an `inert` it added, and keeps it when the host wrote the attribute itself (before or while a drawer
  was open).
- **Icon toggle:** a toggle that draws its icon carries the modifier class `nowo-ui-side-panel-toggle--icon` (the
  label is then visually hidden). It is a stable, public class: hosts may select it in CSS and tests. A toggle without
  an icon, or whose icon the icon set cannot draw, does not have it.
- **Theming:** slots `side_panel*` ([THEME_SLOTS](THEME_SLOTS.md)) and the `--nowo-ui-side-panel-*` tokens
  ([THEMING](THEMING.md)); no inline styles or handlers (strict CSP).
- **Overlay (2.28):** while a drawer, the panel registers with the overlay registry
  ([Overlays and the shell](#overlays-and-the-shell-228)): besides the main column, the shell header and aside (and
  regions marked `data-nowo-ui-overlay-region`) are `inert` (the `aside` keeps its landmark role: `role="dialog"` is
  not allowed on `<aside>`), `<html data-nowo-overlay>` is set and `nowo:overlay-open` / `nowo:overlay-close` are dispatched. A backdrop click
  closes it; `backdrop_close: false` keeps it open (Escape and the close control still close).
- **Phones (2.27.1):** the drawer is `100dvh` high (`100vh` where `dvh` is unknown), so iOS Safari's toolbars no longer
  cover its last controls, and the body adds `env(safe-area-inset-bottom)` to its bottom padding (non-zero only with
  `<meta name="viewport" content="…, viewport-fit=cover">`). **Hide your own fixed footers, cookie bars and floating
  launchers (chat bubbles, "back to top") while a drawer is open** — they sit above the page and would cover the
  panel. React to the bubbling `nowo-ui:side-panel:open` / `nowo-ui:side-panel:close` events, or use CSS such as
  `body:has(.nowo-ui-side-panel[data-drawer]:not([hidden])) .app-launcher { display: none; }`.

Demo: `/kit/side-panel` in `demo/symfony8`.

<a id="drawer-breakpoint-and-remembered-state-248"></a>

### Drawer breakpoint and remembered state (2.48)

**Breakpoint.** A page with another column (a tree, a filter column) squeezes the content long before 767 px.
`drawer_below: 'lg'` docks the panel only from 1200 px (a drawer at ≤ 1199 px), `'xl'` from 1440 px (≤ 1439 px); `md`
(the default) and any other value keep the 2.25 markup. Pass the same value to the container so the columns stack at
the same width (browsers with `:has()` follow the panel without it). The script reads the panel's
`data-drawer-below` and switches between column and drawer when that media query changes (inert, backdrop, overlay
registration and the Tab cycle follow).

**A server-open `lg` / `xl` panel starts closed under its breakpoint.** The host store remembers the inline column, so
it renders `open` on every page; at 768–1199 px (`lg`) or 768–1439 px (`xl`), ordinary laptops and tablets, that panel
would otherwise start as a modal drawer (backdrop, inert content and shell) on every load. Like a remembered `open`
from `persist` (below), it starts closed instead: on the panel's first start, `nowo-ui-side-panel.js` (or
`js/nowo-ui-layout-state.js` in `<head>`, before the first paint) sets `hidden` and the toggles' `aria-expanded`; no
`open` / `close` event is dispatched and nothing is stored, so the host store keeps `open` for wider screens. The toggle
opens it as a drawer as before. `md` (the 2.25 default) and `layout: 'overlay'` keep the server state, so a no-JavaScript
"open" link still opens the drawer on a phone. A host that must open the panel as a drawer on load at those widths
calls `window.NowoUiSidePanel.open(id)` after the script starts.

```twig
{% embed '@NowoUiKitBundle/partials/_side_panel_container.html.twig' with {drawer_below: 'lg'} %}
    {% block nowo_ui_side_panel_main %}…{% endblock %}
    {% block nowo_ui_side_panel_panel %}
        {{ include('@NowoUiKitBundle/partials/_side_panel.html.twig', {id: 'comments', title: 'Comments', open: open, drawer_below: 'lg',
            persist: has_store ? null : 'wiki-comments'}) }}
    {% endblock %}
{% endembed %}
```

**Remembered state.** The host store stays primary: keep the open state per user on the server (from the
`nowo-ui:side-panel:open` / `close` events) and render `open` from it — no JavaScript, no flash. Only when there is no
store (no session, a stateless firewall) pass `persist: '<key>'` (1–64 of `A-Z a-z 0-9 _ . : -`): the script then keeps
the state in `localStorage` (`nowo-ui-panel:<key>` = `open` | `closed`) and applies it on start. Rules:

- Only the inline (column) state is written; opening or closing the drawer on a phone never changes it, and a stored
  `open` never opens a drawer on load.
- Storage errors (private mode, blocked site data, quota) are ignored: the server state stays.
- `<html data-nowo-ui-panel-<key>="open|closed">` mirrors the applied state for host CSS (key lower-cased, other
  characters as `-`).

**No flash before the first paint (CSP-safe, no inline script).** The deferred `nowo-ui-side-panel.js` applies the
remembered state when it starts, which can show the server state for one frame. To avoid it, load the small
`js/nowo-ui-layout-state.js` (~2 KB) as a blocking external script in `<head>`:

```twig
<script src="{{ asset('js/nowo-ui-layout-state.js', 'nowo_ui_kit') }}"></script>  {# add your nonce when script-src uses nonces #}
```

It watches the parser (one `MutationObserver`, disconnected at `DOMContentLoaded`) and sets each persisted panel's
`hidden` (and each persisted rail's state) as soon as the element is parsed: a mutation callback runs at the end of the
parser task, before the browser can paint it. Trade-offs:

| Strategy | Flash | Cost |
| --- | --- | --- |
| Host store, server-rendered `open` (recommended) | none | a request to save the state |
| `persist` + `nowo-ui-layout-state.js` blocking in `<head>` | none | one small blocking request (cacheable), a parser observer until `DOMContentLoaded` |
| `persist` + only the deferred scripts (or the layout-state script with `defer`) | possible, one frame | none |

The script holds no state beyond the page (worker-safe on the server side: nothing is stored per request). It is not in
the `scripts` list because that list is printed `defer`.

## Collapsible column rail (2.48)

Collapse an in-page column — a page tree, a filter column — to a thin rail with an expand button. The column is the
host element (your markup); the `rail_toggle` partial is its button; what disappears carries `data-nowo-ui-rail-body`.

```twig
<aside id="tree" data-nowo-ui-rail-host data-nowo-ui-rail="{{ collapsed ? 'collapsed' : 'expanded' }}">
    <div class="tree-header">
        <h2 data-nowo-ui-rail-body>Pages</h2>
        {{ include(nowo_ui_partial('rail_toggle'), {
            target: 'tree-body', title: 'Pages', collapsed: collapsed,
            href: path('page', {tree: collapsed ? 'full' : 'rail'}),    {# no-JavaScript path #}
            state_url: path('panel_state'), state_token: csrf_token('panel'), state_panel: 'tree_rail',  {# host store #}
        }) }}
    </div>
    <nav id="tree-body" data-nowo-ui-rail-body>…</nav>
</aside>
```

and `script_names: nowo_ui_script_names()|merge(['rail'])`.

- **Markup:** a `<button aria-controls aria-expanded>` (a `role="button"` link with `href`), its name "Collapse Pages" /
  "Expand Pages" (`rail.collapse` / `rail.expand`, 7 locales; `labels: {collapse, expand}` to override) in a visually
  hidden span, a chevron icon, and in the rail the title written vertically (`aria-hidden`; `show_title: false` hides
  it). `side: 'end'` for a column at the end (the chevron points the other way; RTL is handled).
- **Collapsed:** `[data-nowo-ui-rail-host][data-nowo-ui-rail="collapsed"]` is `--nowo-ui-rail-width` wide (2.75rem) and
  its `[data-nowo-ui-rail-body]` parts are `display: none` — out of the tab order and the accessibility tree, not just
  clipped. Set the column's grid track yourself when the host is a grid item (e.g.
  `.layout:has([data-nowo-ui-rail='collapsed']) { grid-template-columns: var(--nowo-ui-rail-width, 2.75rem) minmax(0, 1fr) }`).
- **Keyboard:** Enter / Space (also on the link form); focus inside the hidden part moves to the toggle when the column
  collapses. Optional `shortcut: 'Alt+Shift+P'` (`aria-keyshortcuts`; ignored while typing unless it has Ctrl, Alt or
  Meta).
- **Persistence:** with `state_url` the script POSTs `{"panel": state_panel ?? persist ?? host id, "open": collapsed}`
  as JSON with `X-CSRF-Token: state_token` (only to a URL on the page's own origin: another origin, or an invalid URL,
  is never fetched, so the token never leaves the site; failures are ignored) and the server renders `collapsed` from
  the same store — the host store is primary and localStorage is then never used. Without a store, `persist: '<key>'`
  keeps the state in `localStorage` (`nowo-ui-rail:<key>` = `collapsed` | `expanded`), applied on start (before the first
  paint with `js/nowo-ui-layout-state.js`, see [above](#drawer-breakpoint-and-remembered-state-248)).
- **Events / API:** `nowo-ui:rail:change` (bubbling, on the host) `{ id, collapsed, source }`;
  `window.NowoUiRail.collapse(id)` / `expand` / `toggle` / `isCollapsed` (by host id).
- **Motion:** the width changes with a short transition, none under `prefers-reduced-motion: reduce` or
  `<html data-motion="reduce">`.
- **Link form:** Ctrl / Cmd / Shift / Alt-clicks and middle clicks on the `href` toggle keep the browser's behaviour
  (open the other state in a new tab or window); a plain click toggles in place.
- **Checked input:** `href` and `state_url` go through `nowo_ui_safe_href()` (relative, `http`, `https`, `mailto`): a
  `javascript:` or `data:` `href` renders the button, a refused `state_url` renders no store attributes. `attr` goes
  through `nowo_ui_safe_attrs()`: `on*`, `style` and `srcdoc` throw, script-running URLs in URL attributes are dropped,
  and the attributes the partial owns (`href`, `role`, `type`, `aria-controls`, `aria-expanded`, `aria-keyshortcuts`,
  `data-nowo-ui-rail-*`) are dropped from it, so they are never printed twice or changed.
- **CSP:** delegated listeners, no inline handlers or styles.

## Shell focus mode (2.55)

A focus mode for the kit shell: the page's work area goes full width and the chrome around it leaves. Two levels:

1. **Focus mode** — the shell root gets `data-focus-mode="on"`; the configured regions (sidebar, top bar, footer, side
   panels, edge tabs, a messages dock…) are hidden and a small focus bar with an "Exit focus" button shows.
2. **Fullscreen** (optional) — from inside focus mode, the browser's real fullscreen (Fullscreen API) on the shell:
   `data-focus-mode="fullscreen"`.

Turn it on once in the config ([CONFIGURATION](CONFIGURATION.md#shell-focus-mode-255)):

```yaml
nowo_ui_kit:
    theme:
        focus_mode:
            enabled: true
            keep: [breadcrumb_min, search, timer_chip]
```

With the kit shell (`app_shell_open` / `app_shell`) that is all the host does: the shell root gets the attributes, its
main region starts with the focus bar, and the `scripts` partial loads `js/nowo-ui-focus-mode.js`. Pages without a toggle
are unchanged (the bar is hidden, `F` does nothing there).

### How a bundle adds its toggle

WikiBundle, TaskBoard or any page puts the `focus_mode_toggle` partial in its own toolbar, unconditionally: it renders
nothing while the host has not enabled focus mode.

```twig
{{ include(nowo_ui_partial('focus_mode_toggle'), {area: 'wiki'}) }}
{# optional: straight to fullscreen #}
{{ include(nowo_ui_partial('focus_mode_toggle'), {area: 'wiki', level: 'fullscreen'}) }}
```

Options: `area` (the key the state is remembered under), `level` (`toggle` | `fullscreen`), `label` (`Label` or string;
default "Focus mode" / "Full screen", `focus_mode.*` keys in 7 locales), `show_label` (show the name next to the icon),
`attr` (checked by `nowo_ui_safe_attrs()`; the attributes the partial owns are dropped), `bundle`. The button is a toggle
button (`aria-pressed`), with `aria-keyshortcuts` and a title naming the shortcut. Any element works as a toggle too:

| Attribute | Effect |
| --- | --- |
| `data-nowo-ui-focus-mode` (or `="toggle"`) | Level 1 on / off; `aria-pressed` follows |
| `data-nowo-ui-focus-mode="fullscreen"` | Fullscreen (entering level 1 first) / back to level 1; hidden where the browser or the config has no fullscreen |
| `data-nowo-ui-focus-mode="exit"` | Leaves focus mode (and fullscreen) — the focus bar's button |
| `data-nowo-ui-focus-area="<key>"` | On the toggle, an ancestor or anywhere on the page: the state is remembered per area (`wiki`, `tasks`) |
| `data-nowo-ui-focus-region="<name>"` | Host element hidden with the region `<name>` (e.g. `dock` on a messages dock, even outside the shell) |
| `data-nowo-ui-focus-keep="<name>"` | Host element kept visible inside a hidden region when `<name>` is in `keep` (e.g. `search`) |

### Regions and the keep list

| Region | Hidden elements |
| --- | --- |
| `sidebar` | The aside (`[data-nowo-ui-aside]`) and its phone backdrop; the aside column collapses |
| `header` | The shell's top bar (its `<header>`), except kept elements |
| `footer` | The shell's `<footer>` |
| `side_panels` | Side panels (2.25), their toggles and backdrops |
| `edge_tabs` | The page-edge tabs launcher (2.41) and, since 2.57, the tabs printed by the `_edge_tab` partial (not its `inline` link). While the launcher is hidden the edge-tabs gutter (`--nowo-ui-edge-tabs-gutter`) is dropped too |
| `dock` | Only marked elements (`data-nowo-ui-focus-region="dock"`): a messages dock, a chat launcher |

Every region, built-in or not, also takes the elements marked `data-nowo-ui-focus-region="<name>"`. Hidden elements get
`data-nowo-ui-focus-hidden` and `inert` (the kit CSS adds `display: none`), so they leave the tab order and the
accessibility tree; an element that was already `inert` stays inert after focus mode. A region that holds a kept element is
hidden branch by branch around it: with `keep: [search]` the top bar shrinks to the search field. `breadcrumb_min` is
built in: the focus bar shows a one-line breadcrumb (the `header_crumbs` partial) with the exit button at its end;
`app_shell_open` takes its source in `focus_crumbs` (crumbs), `focus_header` (a `PageHeader`) or `focus_home_href`, else
BreadcrumbKit's trail.

`app_shell_open` options: `focus_mode: false` leaves a page out, `focus_area` prints the area on the shell root,
`focus_crumbs` / `focus_header` / `focus_home_href` feed the bar's breadcrumb. A host shell of its own prints the root
attributes itself (`data-nowo-ui-shell data-nowo-ui-focus-regions="sidebar header footer" data-nowo-ui-focus-keep-list="search"
data-nowo-ui-focus-shortcut="F"`; `data-nowo-ui-focus-fullscreen="false"` without level 2) and includes the
`focus_mode_bar` partial inside the shell, outside the hidden regions.

### Offset tokens (2.57)

A host drawer or sticky bar that must sit below the focus bar reads CSS custom properties, no JS of its own:

- `--nowo-ui-focus-bar-height`: `0px` unless focus mode is on with the sticky crumbs bar (`breadcrumb_min`); then
  `nowo-ui-focus-mode.js` sets the bar's measured height on `<html>` with `style.setProperty` (allowed under a strict
  CSP, it is DOM, not inline markup), follows a bar that wraps with a `ResizeObserver` and removes it on exit. With
  focus mode off nothing is written.
- `--nowo-ui-focus-bar-z`: the bar's z-index (default `45`).
- `--nowo-ui-top-offset`: `--nowo-ui-host-top-height` (the host sets its top bar's height) plus the focus bar's height.

```css
.my-drawer {
  position: fixed;
  inset-block-start: var(--nowo-ui-top-offset);
  inset-block-end: 0;
  z-index: calc(var(--nowo-ui-focus-bar-z) - 1);
}
```

Token list: [THEMING.md](THEMING.md#focus-bar-offset-tokens-257).

### Keyboard

- **`F`** (config `shortcut`; `null` disables it) toggles level 1 on pages with a toggle, never while an input,
  textarea, select or contenteditable is focused, while a link, button or other interactive control (`summary`, tabs,
  checkboxes, menu items, options…) has the focus, with a modifier pressed, on key repeat, or while a dialog, menu,
  listbox, popover or open popup owns the keys. A shortcut with Ctrl / Alt / Meta (`Alt+Shift+F`) also works while typing.
- **WCAG 2.1.4 (Character Key Shortcuts):** `F` is a single-character shortcut, the default the owner asked for. It only
  fires where it cannot be typed by mistake (see above), but WCAG asks that users can turn such a shortcut off or remap
  it: a host whose users need that sets `shortcut: 'Alt+Shift+F'` (a modifier) or `shortcut: null`, or exposes the
  choice in its user settings and passes it per page through `data-nowo-ui-focus-shortcut` on the shell root.
- **`Escape`** leaves fullscreen first, then focus mode — only when nothing else handles it: an open dialog, menu,
  popover, combobox list or phone drawer keeps its Escape, an event already handled (`defaultPrevented`) is ignored, and
  a focused text field (input, textarea, contenteditable editor) keeps its Escape (clearing a search, leaving an editor's
  mode): move the focus out of it, or use the exit button. In fullscreen the browser usually takes Escape itself; the
  state follows it back to level 1.
- **Ctrl+K** (and every Ctrl / Cmd combination) is never handled: keep the global search with `keep: [search]` and mark it
  `data-nowo-ui-focus-keep="search"`, so a host shortcut that focuses it still finds it (an inert field cannot be focused).

### Memory, fullscreen, accessibility

- **Per area:** `localStorage` `nowo-ui-focus:<area>` = `on` while focus mode is on, removed when it is left; restored on
  load and after `turbo:load` (level 1: browsers only allow fullscreen from a user gesture). Every access is in try /
  catch: without storage (private mode, blocked site data) it still works, nothing is remembered. Without an area nothing
  is remembered either. A host that stores the state per user can render `data-focus-mode="on"` on the shell root; the
  script then hides the regions when it starts.
- **Fullscreen:** `requestFullscreen` on the shell root after feature detection (`document.fullscreenEnabled`). Unsupported,
  refused or throwing: level 1 stays, without an error, and the live region says so. Leaving fullscreen through the
  browser (Escape, F11, the API) goes back to level 1. Only the shell and the top layer (native dialogs, popovers) are
  visible in fullscreen: toasts or a dock outside the shell are not.
- **Focus:** stays where it was; when focus mode hides the focused element (the toggle in the top bar), the exit button
  gets it, and leaving from the focus bar returns it to the toggle that entered.
- **Announcements:** each change is read from a polite live region (`[data-nowo-ui-focus-status]`, printed by the focus
  bar with the translated `focus_mode.announce_*` texts; created by the script when a host shell has none).
- **Host `inert`:** focus mode removes on exit only the `inert` it added. An element that was inert before stays inert;
  `inert` the host writes on a hidden element during focus mode (a modal library making the page inert) becomes the
  host's and stays after exit; `inert` the host removes from a hidden element stays until exit (the element is hidden),
  then is gone.
- **Loaded twice:** a second copy of the script (a Turbo body script, two bundles printing it) only assigns the API;
  the listeners and the state belong to the first copy (`Symbol.for('nowo-ui.focus-mode.bound')` on `window`, which
  re-applies the state on `turbo:load`), the `inert` watcher is one per page, and a click another handler already took
  (`defaultPrevented`) toggles nothing.
- **Motion / CSP:** no animation of its own; delegated listeners, no inline handlers, styles or scripts; kit tokens only.

### Events and API

- `nowo-ui:focus-mode:change` (bubbling, on the shell) `{ level: 'off' | 'on' | 'fullscreen', previous, area, source }`,
  `source` = `toggle` | `shortcut` | `escape` | `fullscreenchange` | `restore` | `api`.
- `window.NowoUiFocusMode.enter()` / `exit()` / `toggle()` / `fullscreen()` / `level()`.
- State hooks for CSS: `[data-focus-mode]` on the shell root (`on` | `fullscreen`), mirrored as
  `<html data-nowo-ui-focus-state="on|fullscreen">` for host parts outside the shell.

Slots: `focus_mode_toggle`, `focus_bar`, `focus_bar_exit`, `focus_bar_fullscreen`. Demo: `/kit/focus-mode` in
`demo/symfony8`.

## Reading column and wide content (2.48)

- **Reading width:** `.nowo-ui-readable` centres a column at most `--nowo-ui-reading-width` wide (default `75ch`), full
  width below it. Set the token on `:root` or on a scope to change the measure.
- **Wide code and tables:** mark rendered content (Markdown / HTML bodies) with `class="nowo-ui-rendered-content"` or
  `data-nowo-ui-rendered-content`: its `pre` scroll sideways and its `table` become a horizontally scrolling block
  (`display: block; inline-size: max-content; max-inline-size: 100%`), so they never widen the page. Any element with
  `data-nowo-ui-scroll-region` gets `max-inline-size: 100%; overflow-x: auto` from CSS too. With
  `js/nowo-ui-scroll-region.js` (opt-in `scroll-region`) they also become keyboard reachable while they overflow
  ([Focusable scroll regions](#focusable-scroll-regions-228)); a `table` gets only `tabindex="0"` and keeps its table
  role. `data-nowo-ui-scroll-role="group"` makes the script set `role="group"` instead of `region`.
- **Editors:** nothing inside an editable area (`[contenteditable]` other than `"false"`) gets these rules or the
  script's attributes (attributes set before the area became editable are removed): the editor owns its layout.
- **Cards that widen:** a grid item keeps `min-width: auto`, so one long line sizes its track to the content.
  `.nowo-ui-grid-fit` is a one-column grid (`minmax(0, 1fr)`) whose children have `min-inline-size: 0`; set your own
  `grid-template-columns` on it for more columns.

All of these are zero-specificity (`:where`) rules: host CSS wins whatever the order. See
[THEMING](THEMING.md#reading-column-rail-and-wide-content-248).

## Empty-state media (2.94)

The `empty` partial takes a media block (an illustration, a picture, any custom block) above the text, in both forms
(`empty: View\EmptyState` and the 1.x `message`):

| Option | Type | |
| --- | --- | --- |
| `empty_media_template` | `string\|null` | a template, rendered with `include(empty_media_template, empty_media_vars, with_context = false)` (Twig escapes its output as usual) |
| `empty_media_vars` | `array` (default `{}`) | the variables of `empty_media_template` — the only ones it sees |
| `empty_media_html` | `string\|null` | pre-rendered markup, printed `\|raw`. **Caller-trusted only: never pass user input, or anything built from it.** Use `empty_media_template` for anything dynamic |

`empty_media_template` wins when both are given. The media is the **first child** of the root, in
`<div class="nowo-ui-empty__media">`, and the root gets `nowo-ui-empty--with-media`. The wrapper has no `aria-hidden`:
a decorative picture sets it itself (`alt=""` / `aria-hidden="true"`). With `embedded: true` the media stays inside the
flat root. In the `message` form the root becomes `<div class="nowo-ui-empty nowo-ui-empty--with-media">` with the
media and then `<p class="nowo-ui-empty__message">`; without media that form is the 1.x `<p>` root, byte for byte.
Spacing: `--nowo-ui-empty-media-gap` ([THEMING](THEMING.md#empty-state-media-and-copied-state-294)). There is no
`EmptyState::withMedia()`: the media belongs to the page, not to the view model.

The names carry the `empty_` prefix because a plain `include()` hands the partial every variable of the calling
template: include it with `with_context = false` (the 4th argument `false`, as below), so a `media` or
`empty_media_html` of the page never reaches it by accident.

```twig
{{ include(nowo_ui_partial('empty'), {empty: page.empty, empty_media_template: 'empty/_no_projects.svg.twig', empty_media_vars: {size: 96}}, false) }}
```

## Copied state of copy buttons (2.94)

`js/nowo-ui-clipboard.js` (and the `secret_once` runtime) mark the button while the "copied" notice lasts, with the
same timer, then remove the marks; a new click restarts the timer:

- success: `data-copied` and `data-copied-label` (the button's done label, `data-nowo-ui-clipboard-done-label`; the
  secret's `copied` text);
- failure: `data-copy-failed` instead, for the same time, with the failed text as `data-copied-label`. The
  `secret_once` runtime uses its translated `copy_failed` text (and its live region). `js/nowo-ui-clipboard.js` uses,
  in this order: the button's `data-nowo-ui-clipboard-failed-label`; the translated `clipboard.copy_failed`
  ("Could not copy") that the `scripts` partial prints on the `clipboard` <script> as the same attribute; English
  "Could not copy". Like "Copied", the text is also the button's label (and `aria-label`) for the flash time. A host
  that prints the clipboard <script> itself adds
  `data-nowo-ui-clipboard-failed-label="{{ 'clipboard.copy_failed'|trans({}, 'NowoUiKitBundle') }}"` to it to
  get the translation; the `code_block` copy button carries it already.

The labels and the `secret_once` live region are unchanged. An **icon-only** copy button shows the state when it holds
`<span class="nowo-ui-copy__icon">` (its icon) and, optionally, a done icon
`<span class="nowo-ui-copy__icon nowo-ui-copy__icon--done" aria-hidden="true">` (a check): while `[data-copied]` is set
the default icon hides and the done icon shows (no transition under `prefers-reduced-motion`), and a small tooltip
(`::after`, `content: attr(data-copied-label)`) shows the text. Without the done slot the button still shows the colour
and the tooltip. Colours: `--nowo-ui-copy-done-color` / `--nowo-ui-copy-done-bg` / `--nowo-ui-copy-failed-color`
([THEMING](THEMING.md#empty-state-media-and-copied-state-294)); every selector is `:where()`. UiKit's own copy buttons
(`code_block`, `secret_once`) are text buttons, so they print no icon slot.

When the flash ends the button gets back exactly the nodes, texts, `title` and `aria-label` it had before the first
flash (an absent `aria-label` stays absent), so changes a host makes to the button during the 1.6 s flash are reverted
when it ends.

```html
<button type="button" class="nowo-ui-btn nowo-ui-btn--icon" aria-label="Copy link" data-nowo-ui-clipboard
        data-nowo-ui-clipboard-text="https://example.test/t/42" data-nowo-ui-clipboard-label="Copy link"
        data-nowo-ui-clipboard-done-label="Link copied">
  <span class="nowo-ui-copy__icon" aria-hidden="true">…clipboard icon…</span>
  <span class="nowo-ui-copy__icon nowo-ui-copy__icon--done" aria-hidden="true">…check icon…</span>
</button>
```

## Remote form dialog (2.28)

A form page opened in a native `<dialog>` and posted back with `fetch`: the opener is a plain link to the full page
(the no-JavaScript path and the deep link), the dialog loads that page as a fragment, re-renders it on `422`, and
follows the server once saved. Two drivers share one core (`nowo-ui-remote-form-core.ts`): the IIFE
`js/nowo-ui-dialog.js` (in the default `scripts` list) and the `remote-form-dialog` Stimulus peer
([STIMULUS](STIMULUS.md#remote-form-dialog-228)).

2.78: fragments in the dialog use `data-confirm` (the `confirm` runtime), so a `scripts` list that holds `dialog`
gets `confirm` appended by itself: `{script_names: ['dialog', 'toast']}` prints `dialog`, `toast` and `confirm`.

```twig
{# IIFE driver #}
<a href="{{ path('monitor_edit', {id: monitor.id}) }}"
   {{- nowo_ui_html_attrs(nowo_ui_remote_form_opener('monitor-dialog', 'Edit monitor', false, path('monitor_edit', {id: monitor.id}))) }}>Edit</a>
{{ include(nowo_ui_partial('remote_form_dialog'), {id: 'monitor-dialog', attr: {'data-testid': 'monitor-dialog'}}) }}
```

Server side (one URL, two modes):

```php
use Nowo\UiKitBundle\Dialog\RemoteDialog;
use Nowo\UiKitBundle\Dialog\RemoteDialogResponder;

public function edit(Request $request, Monitor $monitor, RemoteDialogResponder $dialog): Response
{
    $form = $this->createForm(MonitorType::class, $monitor)->handleRequest($request);
    if ($form->isSubmitted() && $form->isValid()) {
        // …save, add the flash…
        return $dialog->redirectToRoute('monitor_show', ['id' => $monitor->getId()]);   // 204 + X-Nowo-Redirect in the dialog
    }

    return RemoteDialog::vary($this->render($dialog->template('monitor/edit.html.twig', 'monitor/_edit_form.html.twig'), [
        'form' => $form,
    ]));   // render() answers 422 for an invalid submitted form, in both modes
}
```

| Step | Contract |
| --- | --- |
| Load | `GET <href>` with `X-Nowo-Dialog: 1`, `X-Requested-With: XMLHttpRequest`, `Accept: text/html`; `mode: 'same-origin'`, `credentials: 'same-origin'`, `redirect: 'manual'`. A `200` HTML **fragment** fills the body (a whole document, another status, a redirect or a network error closes the dialog and follows the link) |
| Submit | Only `method="post"` forms with a same-origin action (others, and forms with `data-nowo-ui-remote-form-native`, submit normally), like a native submit: `new FormData(form, submitter)` (2.78: built before the buttons are disabled; a manual append of the submitter's `name=value` where the second argument is unsupported), and the submitter's `formaction` / `formmethod` / `formenctype` win (a `formaction` must be same-origin too; `formmethod="get"` or `formenctype="text/plain"` submit normally). A form without `action` posts to the URL loaded in the dialog, not to the host page |
| Saved | `204`, or a **2xx** answer with a **valid** `X-Nowo-Redirect` (the header is ignored on other statuses): the cancelable `saved` event, then close and go there (reload without a valid target). 2.78: a target that is the current page with another hash only (same origin, path and query, e.g. `/x/access#browser-keys` on `/x/access`) reloads the page at that hash instead, since `location.assign()` would only scroll. A 3xx answer counts as saved without a target (the flash is still in the session, the reloaded page shows it) |
| Invalid | `422` or a `200` fragment: re-rendered; focus on the first `[aria-invalid="true"]` (then `invalid_selector`), else the title |
| Error | `401` / `403` / `5xx` / network: the typed form stays, with one `role="alert"` line on top |
| Close | Escape (a Tom Select dropdown, popover or nested dialog inside closes first), the close button, `[data-nowo-ui-dialog-close]`, the backdrop only with `backdrop_close: true` (default `false`: a stray click never loses a typed form). The request is aborted, the body emptied (Stimulus controllers of the fragment disconnect) and focus returns to the opener |

- **Redirect targets** are path-absolute same-origin URLs only: one leading `/`, no `//`, no backslash, no control
  character, **no `.` / `..` segment and no `%2e` at all** (either case: browsers would normalise `/.//evil.example`
  to `//evil.example`, another origin), nothing that decodes to `//…`, ≤ 2048 characters. `RemoteDialogResponder` reduces an absolute URL on the request's own origin to its
  path and throws on anything else; the client ignores an invalid header (and reloads).
- **Fragment trust:** the dialog injects the server's own answer, with the same trust as the page. Before insertion it
  drops `<script>`, `iframe[srcdoc]`, an `<iframe>` whose `src` is not http(s), `meta[http-equiv]`, `<base>`, `<object>`
  / `<embed>`, every inline `on*` attribute, `javascript:` / `vbscript:` values of `href`, `xlink:href`, `action` and
  `formaction`, and SVG `<animate>` / `<set>` of `href`, also inside nested `<template>` content and on a form with a
  control named like a DOM property (`attributes`…). The plain
  `data-nowo-ui-dialog-src` path applies the same filter since 2.33. It is not a sanitizer: never render user HTML
  unescaped in a fragment. Other-origin frames, forms, images and stylesheets stay, because hosts embed maps and
  payment forms, so limit them with your CSP. `script-src` without `'unsafe-inline'` is the one that stops script;
  `script-src-attr 'none'` alone is not enough. Then `frame-src`, `form-action`, `img-src`, `style-src`, `connect-src`,
  `object-src 'none'` and `base-uri 'none'`. Markup a host script builds later from a `data-prototype` attribute is not
  covered: the filter sees it as text. The `auto-refresh` and `list-pagination` peers use the same filter.
- **`X-Nowo-Dialog` is not a security signal**: any page can send it. Never skip CSRF, authorization or validation
  because of it; it only selects the template and the success answer. Keep `Vary: X-Nowo-Dialog` on both modes
  (`RemoteDialog::vary()`; `RemoteDialogResponder` adds it to its answers).
- **Fragment template:** either a separate template (`RemoteDialogResponder::template()`), or one template with
  `{% extends nowo_ui_dialog_request() ? '@NowoUiKit/layout/fragment.html.twig' : 'base.html.twig' %}` (the fragment
  layout prints only the `body` block). The fragment brings its own actions row (Save / Cancel with
  `data-nowo-ui-dialog-close`); since 2.29 that row (`[data-nowo-ui-dialog-actions]`, else the form's
  `.nowo-ui-form__actions`) moves into the dialog footer, each control bound to the form with `form="…"` (a form whose
  id another element of the page already holds gets a generated id; since 2.29.1 its original id stays in
  `data-nowo-ui-form-id`, so target `[data-nowo-ui-form-id="edit-form"]` rather than `#edit-form` in host CSS, scripts
  and tests), so it stays
  visible while the body scrolls (`data-nowo-ui-dialog-keep-actions` on the form keeps it in place).
- **Controllers that `redirectToRoute()`:** set `nowo_ui_kit.remote_dialog.convert_redirects: true` and a redirect
  answered to a main dialog request becomes `204` + `X-Nowo-Redirect` ([CONFIGURATION](CONFIGURATION.md#remote-dialog-228)).
- **Events** (bubbling, on the dialog): `nowo-ui:remote-form:loaded` `{url}`, `:invalid` `{status}`, `:saved`
  `{redirect, status}` (**cancelable**: `preventDefault()` to handle success yourself, e.g. refresh a dashboard in
  place; the dialog still closes), `:failed` `{stage: 'load' | 'submit', status}`, `:closed`.
- **Script:** `window.nowoUiOpenRemoteForm(dialogId, url, opener?)` opens one from code (a button whose URL is
  computed).
- **Size:** the wide dialog size; on phones (≤ 40 rem) the screen width with a 16 px gutter
  (`--nowo-ui-remote-dialog-phone-inset`, `0` = full screen; [THEMING](THEMING.md#remote-form-dialog-228)).
- **Partial options:** `id`, `stimulus`, `title`, `size` (default `lg` = wide; `md` for a short form), `labels: {loading, error, load_error}`,
  `invalid_selector`, `follow_on_load_error` (default true), `backdrop_close` (default false), `attr`, `bundle`.

### Replacing the open dialog (2.94)

`data-nowo-ui-dialog-replace` on a remote form opener (`data-nowo-ui-dialog-form`) **inside an open dialog** now
replaces that dialog instead of stacking a second one, as plain and `data-nowo-ui-dialog-src` link openers have done
since 2.2 ([PAGE_CONTRACT](PAGE_CONTRACT.md#uikit-22-additions)): once the next dialog has **loaded its form**, the
enclosing one closes and hands its focus-return target over, so closing the second dialog returns focus to whatever opened the first. Both
runtimes (`js/nowo-ui-dialog.js` and the `remote-form-dialog` peer, delegated mode and the `open` action) honour it.
Without the attribute the second dialog stacks as before; an opener inside the dialog it targets (a next step in the
same shell) simply loads there; a failed open (another origin, no body) or a failed load leaves the first dialog open,
and so does a submit in flight in the first dialog (its answer would land in a closed dialog).

```twig
<a href="{{ path('vault_share', {id: item.id}) }}"
   {{- nowo_ui_html_attrs(nowo_ui_remote_form_opener('share-dialog', 'Share', false, path('vault_share', {id: item.id}))) }} data-nowo-ui-dialog-replace>Share</a>
```

### A small form in the dialog (2.97)

`@NowoUiKit/layout/form_fragment.html.twig` is the whole dialog side of a small form. Give it the `View\FormPage` of the
page, so one controller action and one view model answer both:

```php
public function new(Request $request, RemoteDialogResponder $dialog): Response
{
    $form = $this->createForm(LinkType::class)->handleRequest($request);   // no `action`: it posts to the URL it came from
    $status = Response::HTTP_OK;
    if ($form->isSubmitted()) {
        $status = Response::HTTP_UNPROCESSABLE_ENTITY;
        if ($form->isValid()) {
            try {
                // …save, add the flash…
                return $dialog->redirectToRoute('link_index');              // 204 + X-Nowo-Redirect in the dialog, else 303
            } catch (NameTaken) {
                $form->addError(new FormError('This name was taken meanwhile.'));
                $status = $dialog->conflictStatus($request);                // 422 in the dialog, 409 on the page
            }
        }
    }
    $page = new FormPage(new PageHeader('New link'), $form->createView(), 'Create link', $this->generateUrl('link_index'));
    $template = $dialog->template('@NowoUiKit/page/form.html.twig', '@NowoUiKit/layout/form_fragment.html.twig', $request);

    return $dialog->fragment($this->render($template, ['page' => $page], new Response(status: $status)));
}
```

- **It prints** the header's intro, the page attributes, the form with its themes and attributes, the errors of the whole
  form above the fields (`<form id>_root_errors`, which describes the form), the fields and the actions row. **It does
  not print** the title, which the dialog has, nor `secondaryActions` and `deleteAction`: a form with those is a page.
- **Actions.** The row moves into the dialog footer and Cancel closes the dialog (`cancelHref` is for the page). Cancel
  comes first, as in every dialog; `actions_order: nowo_ui_theme.formActionsOrder()` follows the pages of the host.
- **No form now** (a plan limit): pass `form: null` to `FormPage` and the reason as `blocked` (`Label` or string). The
  dialog shows it with the submit button disabled. `page/form.html.twig` has no `blocked`: a template that extends it
  prints the reason in the block `nowo_ui_form_body`, or the page of that URL is an empty panel.
- **Your own markup:** a template that extends it and overrides `nowo_ui_form_fragment_intro`, `_errors`, `_fields`,
  `_actions` or `_blocked` (each with the prefix `nowo_ui_form_fragment`). The errors are not part of the fields block,
  so `parent()` there never prints them twice. `layout/fragment.html.twig` did not change: templates that extend it stay
  as they are.
- **Prove, for each form:** a GET with the header answers the fragment and `Vary`; an invalid POST `422`, a valid one
  `204` + `X-Nowo-Redirect`; without the header the full page and `303`; the list never contains the form; and the
  access rules are the same with the header as without it.

### Multi-step flows (2.33)

A flow of several forms (connect a provider → pick a list → link) stays in **one** dialog: a step answers `204` +
`X-Nowo-Dialog-Location: <path>` and the dialog loads that path in place, keeping its title, opener and overlay; the
last step answers the usual `204` + `X-Nowo-Redirect` and the dialog closes. Without the dialog header the same
actions answer plain redirects, so the full-page flow is unchanged.

```php
// step 1: the token is saved, go on to the list choice inside the dialog
return $dialog->stepToRoute('connection_lists', ['board' => $board->getId()]);   // 204 + X-Nowo-Dialog-Location
// last step
return $dialog->redirectToRoute('board_show', ['id' => $board->getId()]);       // 204 + X-Nowo-Redirect
```

| | Contract |
| --- | --- |
| Step answer | A **2xx** answer to a submit with a **valid** `X-Nowo-Dialog-Location` (same rule as `X-Nowo-Redirect`: path-absolute, same origin, no `//`, backslash, control character, dot segment or `%2e`, ≤ 2048 characters). It wins over `X-Nowo-Redirect`. First the cancelable `step` event `{url, status}`; then the loading line and a `GET` of the path with the dialog headers (`mode: 'same-origin'`, `redirect: 'manual'`), handled as a load (a failed load follows the path as a full page). An action-less form of the step posts to the step URL |
| Invalid location | Ignored with a console warning: the answer is handled as without it (a `204` reloads the page). Never fetched, never navigated to |
| Step on load | A load (`GET`) answered with a step follows it too, at most 5 times in a row (`MAX_STEPS`, then a console warning and the opener's link is followed as a page), so a step that answers itself cannot loop |
| Events | `nowo-ui:remote-form:step` (IIFE) / `remote-form-dialog:step` (peer), cancelable: `preventDefault()` keeps the dialog as it is |

**Redirect-only controllers (other bundles).** List their routes in `remote_dialog.step_routes` (route names, `*` =
any characters) and their redirects answered to a dialog request become steps; every answer of those routes varies on
the request header. `convert_redirects` keeps turning the other redirects into the closing answer. Per redirect, a
listener of `Nowo\UiKitBundle\Dialog\RemoteDialogRedirectEvent` reads the request, the redirect and the proposed answer
(`step`, `redirect` or null = left as a redirect) and can change it or its path (re-validated: same origin only):

```yaml
nowo_ui_kit:
    remote_dialog:
        step_routes: ['*_board_connection', '*_board_connection_containers', '*_task_provider_token']
```

```php
#[AsEventListener]
public function __invoke(RemoteDialogRedirectEvent $event): void
{
    // The link step closes the dialog on the board instead of loading the next step.
    if (str_ends_with((string) $event->getRequestRoute(), '_board_connection_link')) {
        $event->setAnswer(RemoteDialogRedirectEvent::ANSWER_REDIRECT);
        $event->setPath($this->urls->generate('board_show', ['id' => $event->getRouteParameters()['boardId'] ?? null]));
    }
}
```

The event exposes the request and the redirect as scalars (2.49): `getRequestPath()`, `getRequestRoute()`,
`getRouteParameters()`, `getRedirectTargetUrl()`, `getRedirectStatusCode()`, plus `getPath()` / `getAnswer()`.
`getRequest()` and `getResponse()` still work but are deprecated: each call triggers an `E_USER_DEPRECATED` notice
(removed in 3.0).

### Header names (2.33)

A host that already speaks its own names sets them once; the responder, the redirect listener,
`nowo_ui_dialog_request()`, `RemoteDialog::isRequest()` (given the `RemoteDialogHeaders` service) and both drivers use
them (the partial prints `data-nowo-ui-remote-form-{request,redirect,location}-header` on the `<dialog>` for the names
that differ from the defaults, so the default markup is unchanged; a peer value such as
`data-remote-form-dialog-request-header-value` still wins):

```yaml
nowo_ui_kit:
    remote_dialog:
        request_header: X-Acme-Dialog            # default X-Nowo-Dialog
        redirect_header: X-Acme-Redirect         # default X-Nowo-Redirect
        location_header: X-Acme-Dialog-Location  # default X-Nowo-Dialog-Location
```

Names are header tokens (letters, digits, `-`, starting with a letter, ≤ 64 characters), three different names; the
client falls back to the default for anything else.

### Stimulus runtime (2.70)

Product pages that load only the Stimulus peers (no `js/nowo-ui-dialog.js` / `js/nowo-ui-confirm.js`) switch the
on-demand dialogs to the peers with **`nowo_ui_kit.dialogs.runtime: stimulus`**, or per partial with
`runtime: 'stimulus'` (`stimulus: true` on `confirm_dialog`). **Choice:** the openers, toggles and row forms keep one
markup for both runtimes; only the shells gain the peer attributes, and the shells keep the IIFE settings. So one page
works with the peers only, the IIFE runtimes only, or both (the peers win: each claims its `<dialog>` with
`data-nowo-ui-runtime-owner="stimulus"` when it connects, and the IIFE runtimes leave a claimed dialog alone — no
second request, no second POST). Both runtimes run the same code (`nowo-ui-remote-form-core.ts`,
`nowo-ui-confirm-core.ts`), so the protocol is identical: `X-Nowo-Dialog: 1` GET fragment, `422` re-rendered in place,
`204` + `X-Nowo-Redirect` (same-origin path), `204` + `X-Nowo-Dialog-Location` steps, the shared confirm bound to the
row's own hidden POST form (its target and CSRF token).

| Shell | `runtime: stimulus` adds | Peer |
|-------|--------------------------|------|
| `remote_form_dialog` (and `confirm_dialog` with `dialog_src`) | `data-controller="remote-form-dialog"`, the `dialog` / `title` / `body` targets, `data-remote-form-dialog-delegate-value="true"` | `remote-form-dialog`, delegated mode: opens from every `data-nowo-ui-dialog-open="<id>"` + `-src` + `-form` opener of the page; dispatches `remote-form-dialog:*` and `nowo-ui:remote-form:*` |
| `confirm_shared` (`table_confirm: shared`, `confirm_group`) | `data-controller="confirm-shared"` | `confirm-shared`: fills from the row toggle, binds Confirm to the row form |

```twig
{# Many rows, one shell: the openers are the same for both runtimes #}
{% for member in members %}
    {% embed nowo_ui_partial('confirm_dialog') with {dialog_src: path('member_edit', {id: member.id}), dialog_id: 'member-edit', dialog_shell: false, trigger_label: 'Edit', title: 'Edit member'} %}{% endembed %}
    {{ include(nowo_ui_partial('row_actions'), {actions: member.actions, menu: true, confirm_group: 'members-confirm', confirm_row: loop.index}) }}
{% endfor %}
{% embed nowo_ui_partial('confirm_dialog') with {only_dialog: true, dialog_shell: true, dialog_id: 'member-edit', title: 'Edit member', stimulus: true} %}{% endembed %}
```

```ts
// the host's Stimulus app
app.register('remote-form-dialog', RemoteFormDialogController); // stimulus-peers/remote_form_dialog_controller.ts
app.register('confirm-shared', ConfirmSharedController);         // stimulus-peers/confirm_shared_controller.ts
```

The 2.28 ancestor mode (`remote_form_dialog` with `stimulus: true`, openers with `data-action="remote-form-dialog#open"`)
is unchanged. Dialog accessibility is the native modal `<dialog>` in every mode (`showModal()`: inert page, Escape,
focus kept inside, `aria-labelledby` title) with focus back to the opener — or the menu item / menu toggle when the
opener is hidden.

### Remote dialog content opened directly (2.73)

A remote dialog loads a URL that is also reachable on its own: a step of an import wizard, a "connect" form. Opened
from the address bar, a bookmark or a link opened in a new tab, that URL used to render a bare fragment page. With
**`nowo_ui_kit.remote_dialog.direct_get`** a route marked as dialog content sends a top-level navigation to its owning
page instead, and the owning page opens the dialog on that route. Off by default; opt-in per route.

```yaml
nowo_ui_kit:
    remote_dialog:
        direct_get:
            query_parameter: _dialog          # the reopen query parameter on the owning page
            routes:
                # dialog content route => owning page route + the id of its remote_form_dialog
                crm_import_upload:   { page: crm_import, dialog: crm-import-dialog }
                crm_import_mapping:  { page: crm_import, dialog: crm-import-dialog }
                # page_parameters: route parameters of the dialog route the page route needs
                project_member_edit: { page: project_members, dialog: member-dialog, page_parameters: [project] }
                # a bare fragment without a no-JS page: also redirect links followed from this origin
                project_invite: { page: project_members, dialog: member-dialog, page_parameters: [project], redirect_same_origin: true }
```

A kit marks its own routes with `prependExtensionConfig('nowo_ui_kit', ['remote_dialog' => ['direct_get' => ['routes'
=> […]]]])` (behind an option of its own, so the host decides); the host adds routes or overrides an entry. A host entry
**replaces** the kit's entry for that route whole (no merged `page_parameters`), and `routes.<route>: false` (or
`{enabled: false}`) unmarks a route a kit marked. An owning page cannot itself be a marked route (`a → b → a` would
loop, `a → b → c` would drop the first dialog): the container build fails. The owning page needs nothing new: the
`remote_form_dialog` partial with that `id` prints the reopen contract.

**Rules for a marked route** (it is fetched by the owning page from a link, so treat it as any GET):

- **A safe GET, with no state change.** The reopen query of a link from anywhere (another site, an e-mail) makes the
  owning page fetch that route from script: a same-origin request with the dialog header and every cookie, including
  `SameSite=Strict` ones the cross-site navigation would not have sent. Never change state, consume a one-time token
  or pre-fill a form the user may submit unread from a marked route's GET.
- **The controller runs twice on a direct GET:** once for the navigation (its answer is replaced by the redirect),
  then for the dialog fetch. A flash message read by the fragment is consumed by the first run and lost in the
  dialog; counters, "mark as read" and one-time tokens fire twice. Keep the GET idempotent and read flashes on the
  owning page.
- **Never ESI-include a marked route** (`render_esi()`, Varnish ESI): an ESI sub-request is a main request that
  inherits the page's `Sec-Fetch-*` headers, so the fragment would be answered with the `302` and the include fails.
- **After a login hop**, the last redirect back to the route is same-origin (`Sec-Fetch-Site: same-origin`): a route
  with the default `redirect_same_origin: false` then shows its own page, not the owning page with the dialog. Set
  `redirect_same_origin: true` when the dialog must open after login too.
- The `302` carries every route parameter and scalar query value whole (2.82: and list query values such as
  `tags[]=a&tags[]=b`, one level of scalars, each item counting as a value); when one cannot be carried (a map or a
  deeper nesting, one over 512 characters, more than 32 values) the route keeps its own answer rather than reopening
  another state.

**Server** (`Nowo\UiKitBundle\Dialog\RemoteDialogDirectGetListener`, `kernel.response`, priority -5, registered only
when `routes` is not empty). It converts an answer to a `302` only when all of these hold:

- main request, `GET` or `HEAD`, of a marked route;
- the controller answered `200` with an HTML (or untyped) body;
- it is a top-level navigation: no dialog request header (`X-Nowo-Dialog: 1`, or the configured name), no
  `X-Requested-With: XMLHttpRequest`, no `Turbo-Frame`, and `Sec-Fetch-Mode: navigate` with `Sec-Fetch-Dest: document`
  (or no destination). **Without `Sec-Fetch-Mode` the answer is left as is** (an old browser, a script, or a plain-HTTP
  origin other than `localhost`, where browsers send no fetch metadata): nothing proves a navigation;
- it was not started from a page of this origin: `Sec-Fetch-Site: same-origin` (a link of the app followed without
  JavaScript, or opened in a new tab) keeps the route's own page, the no-JavaScript fallback of the dialog. The address
  bar and bookmarks (`none`) and links from other sites or e-mails (`cross-site`, `same-site`) are redirected. A route
  with no page of its own (a bare fragment) sets **`redirect_same_origin: true`** to redirect those too.

The `302` goes to the owning page, generated by the router with the `page_parameters`, plus the reopen query
`_dialog[route]=<dialog route>&_dialog[params][<name>]=<value>…` (the dialog route's parameters and its scalar query
values). Its cookies are kept, it is `Cache-Control: no-store, private`, and every answer of a marked route has
`Vary: X-Nowo-Dialog, Sec-Fetch-Mode, Sec-Fetch-Dest, Sec-Fetch-Site`. When the owning page cannot be generated (a missing page
parameter, an unknown route) the answer is left as is.

**Choice: a response listener, not a request listener or a controller helper.** It runs after the security firewall
and after the controller, so the controller's own access check has already decided: a denied request is a `401`,
`403`, `404` or a login redirect, never a `200`, and is never turned into the redirect (no route or resource oracle,
and a hidden import stays a `404`). POSTs, `422` re-renders, dialog fetches, non-HTML answers and unmarked routes are
untouched, and controllers need no change. The cost is that the controller renders the fragment once before it is
replaced by the redirect.

**Owning page.** `nowo_ui_remote_dialog_reopen_attrs(id)` (called by the partial) prints, on a dialog that has marked
routes for the current route:

| Attribute | Value |
|---|---|
| `data-nowo-ui-remote-form-reopen-param` | the query parameter name |
| `data-nowo-ui-remote-form-reopen-routes` | the safe list: the routes marked for this page and this dialog id |
| `data-nowo-ui-remote-form-reopen-route` / `-reopen-url` | only for a reopen query naming a safe-listed route: that route and its URL, **generated again by the router** from the route name and the parameters |

The query never supplies a URL: a route outside the safe list, an unknown route, parameters the route rejects (a
requirement, a missing one, a nested value, more than 32) or a result that is not a same-origin path print no target.

**Client** (both runtimes: `js/nowo-ui-dialog.js` once the document is parsed, the `remote-form-dialog` peer on
connect): the dialog opens when the page query names a route that is in the safe list **and** equals the server's
`-reopen-route`, and the server's `-reopen-url` passes the same-origin path check of the dialog (no other origin, no
`//`, no backslash, no dot segment, no `javascript:`). The dialog is titled from a page opener of that dialog and URL
when there is one (it also gets the focus back on close), else keeps its title. Openers are the IIFE kind
(`data-nowo-ui-dialog-open` + `data-nowo-ui-dialog-src`, same URL) and, since 2.83, the peer's own links in the
controller's scope (`a[href][data-action~="remote-form-dialog#open"]`, title from `data-remote-form-dialog-title`): the
one whose `href` equals the reopen URL (path and query), else the first with the same path. Once it opens, the reopen parameter
(`_dialog` and every `_dialog[…]` key) is removed from the history entry with `history.replaceState` (state kept), so
the URL is clean while the dialog is open and after it closes, and a reload does not reopen it. A failed load shows the
dialog's alert instead of following the dialog URL (that would bounce back to the page). A dialog that a Stimulus peer
drives (`data-remote-form-dialog-target`) is reopened by the peer only, so a page of the delegated runtime must load
the peers.

### Owning page parameters: map, defaults, resolver (2.74)

In 2.73 `page_parameters` copies route parameters from the dialog route to the owning page **by identical name**. When
the names differ, when the page needs a fixed value, or when the page parameter comes from the record, an entry takes:

- **`page_parameters` as a map** `{pageParam: dialogParam}`: the page parameter `pageParam` gets the value of the
  dialog route parameter `dialogParam`. The list form stays (a list item `name` is `{name: name}`), and both can be
  mixed. A dialog route parameter that is not mapped is **not** copied to the page (it still travels in the reopen
  query, so the dialog reopens on the same URL).
- **`page_defaults`** `{pageParam: value}`: fixed page route parameters (strings or integers, ≤ 512 characters). A
  parameter is either mapped or defaulted, not both.
- **`page_resolver: <service id>`**: a service implementing `Nowo\UiKitBundle\Dialog\RemoteDialogPageResolverInterface`
  for page parameters that come from the record:

  ```php
  public function resolve(string $route, array $params): ?array; // ['route' => <page>, 'params' => [...]] or null
  ```

  It receives the dialog route name and its route parameters (strings) and returns the owning page route (it must be the
  entry's `page`, anything else makes no redirect) with its parameters, which are merged over the mapped ones and the
  defaults. It runs only for a direct GET the listener converts: a `200` HTML answer, not streamed, of a request whose
  controller ran without an exception (a `200` from an authentication entry point or an interstitial before the
  controller never reaches it). **That is not an access check: the resolver must check access to the record itself**
  (e.g. `isGranted('VIEW', $record)`) and return `null` when the user may not see it, because a host can answer `200`
  to a denial or check access lazily, and the resolved page id ends up in the `Location`. Returning `null`, throwing,
  or returning another route, a reserved parameter (the reopen `query_parameter`, `_fragment`) or a value that cannot be
  carried (nested, over 512 characters, more than 32 values) makes **no redirect**: the route keeps its own answer, exactly as
  when the page link cannot be generated, so the answer never tells whether a record exists. An exception is logged as
  a warning with the route name and the exception class only (no parameter, no message). The resolver must be read-only
  and keep no request, user or record in properties (FrankenPHP worker mode without kernel reset).

The four shapes Beacon uses:

```yaml
nowo_ui_kit:
    remote_dialog:
        direct_get:
            routes:
                # /projects/{projectId}/access/members/{memberId} → project_settings_section /projects/{id}/settings/{section}
                project_access_member_edit:
                    page: project_settings_section
                    dialog: project-settings-dialog
                    page_parameters: { id: projectId }
                    page_defaults: { section: access }
                # /projects/{projectId}/notifications/destinations/{id}: the content {id} is a destination, never the page's {id}
                notification_destination_edit:
                    page: project_settings_section
                    dialog: project-settings-dialog
                    page_parameters: { id: projectId }
                    page_defaults: { section: notifications }
                # /admin/projects/{projectId}/edit → admin_project_show /admin/projects/{id}
                admin_project_edit:
                    page: admin_project_show
                    dialog: admin-project-dialog
                    page_parameters: { id: projectId }
                # /working-time/corrections/{uuid}/contest → working_time_day /working-time/days/{uuid of the day}
                working_time_correction_contest:
                    page: working_time_day
                    dialog: working-time-day-dialog
                    page_resolver: App\WorkingTime\CorrectionDayResolver
```

```php
final readonly class CorrectionDayResolver implements RemoteDialogPageResolverInterface
{
    public function __construct(private CorrectionReader $corrections, private AuthorizationCheckerInterface $auth) {}

    public function resolve(string $route, array $params): ?array
    {
        // Check access here too (a 200 is not proof of access); stay read-only and fail closed.
        $correction = $this->corrections->find($params['uuid'] ?? '');
        if (null === $correction || !$this->auth->isGranted('VIEW', $correction)) {
            return null;
        }

        return ['route' => 'working_time_day', 'params' => ['uuid' => $correction->dayUuid()]];
    }
}
```

**Checked when the container is built.** The map, the defaults and the resolver id are validated with the
configuration (parameter names, value types, a parameter both mapped and defaulted, a page parameter named like the
reopen `query_parameter`). The resolver service must exist and implement the interface (compiler pass). Entries that
use any of the three options are then checked against the route collection by a non-optional cache warmer, which the
kernel runs right after it builds a new container and on `cache:warmup`: the dialog and page routes exist (a localized
route through its `.<locale>` variants), every mapped page parameter and default is a variable of the page route,
every mapped dialog parameter is a variable or a default of the dialog route, a default matches the page route's
requirement, and, without a resolver, every required page variable is mapped or defaulted. Any error fails that boot
or `cache:warmup` / `cache:clear` with a message naming the entry. **Run `bin/console cache:warmup` in CI / deploy: it
is the real gate.** A later boot on the same cache directory does not run the warmer again (the container is already
dumped), and a route change in dev that does not rebuild the container is not re-checked; at runtime a wrong mapping
fails closed (no redirect). 2.73 entries (a plain list, no defaults, no resolver) are not checked and get no new
service, so they behave exactly as before.

### Owning page chosen by record: `pages` (2.82)

Some dialog routes have no single owning page: a "link documentation" dialog `{type}/{id}` belongs to an issue page,
a task page or an uptime monitor page depending on the record. Such an entry lists the owning pages in **`pages`**
(instead of `page`) and names a **`page_resolver`** (required) that chooses one of them per record:

```yaml
nowo_ui_kit:
    remote_dialog:
        direct_get:
            routes:
                wiki_documentation_link:
                    pages: [issue_show, board_task_show, uptime_monitor_show]   # closed list
                    dialog: wiki-documentation-dialog                              # the same dialog id on every page
                    page_resolver: App\Wiki\UI\Http\Dialog\DocumentationOwnerResolver
                working_time_correction_request:                                  # ?date (optional)
                    pages: [working_time_day, working_time_index]
                    dialog: working-time-correction-dialog
                    page_resolver: App\WorkingTime\CorrectionRequestResolver
```

```php
final readonly class DocumentationOwnerResolver implements RemoteDialogPageResolverInterface
{
    public function __construct(private OwnerReader $owners, private AuthorizationCheckerInterface $auth) {}

    public function resolve(string $route, array $params): ?array
    {
        // Read-only, per call, fail closed: check access to the record itself.
        $owner = $this->owners->find($params['type'] ?? '', $params['id'] ?? '');
        if (null === $owner || !$this->auth->isGranted('VIEW', $owner)) {
            return null;
        }

        return match ($owner->kind()) {
            'issue' => ['route' => 'issue_show', 'params' => ['id' => $owner->id()]],
            'task' => ['route' => 'board_task_show', 'params' => ['board' => $owner->boardId(), 'id' => $owner->id()]],
            'monitor' => ['route' => 'uptime_monitor_show', 'params' => ['id' => $owner->id()]],
            default => null,
        };
    }
}
```

- `page` and `pages` are exclusive; `pages` without `page_resolver` fails the build. At most 32 distinct route names,
  none the dialog route itself.
- The resolver's `route` **must be one of `pages`**: any other route (or `null`, an exception, a reserved or
  uncarriable parameter) makes no redirect, the route keeps its own answer, exactly as with `page` (no existence
  oracle). The resolver contract is unchanged (2.74): read-only, stateless, checks access to the record itself.
- The resolver receives the dialog route parameters only. A value that travels in the query (`?date=`) is read from
  the request being answered (`RequestStack::getMainRequest()`, per call, never kept in a property).
- `page_parameters` and `page_defaults` still apply and are merged under the resolver's parameters; the cache warmer
  checks them against **every** listed page (each page exists and has those variables), and the configuration refuses
  a listed page that is itself a marked route.
- **Owning pages:** the route is in the reopen safe list of each listed page for that `dialog` id, so the reopen query
  is accepted on whichever page the resolver chose. Render the dialog (`remote_form_dialog` with that `id`) on every
  listed page.

## Small element options (2.34)

Hooks for pages that move their own markup to kit partials and must keep their classes, `data-*` hooks and test ids. All
opt-in. Each `*_attr` is a map like `attr`: `true` = bare attribute, `false` and
`null` = omitted, and `class` is added to the slot classes. They are checked by `nowo_ui_safe_attrs()`: `on*`, `style`,
`srcdoc` throw; a value that runs script (`javascript:`, `vbscript:`, `data:`, `blob:`) is dropped; attributes the partial owns are dropped. See [SECURITY](SECURITY.md).

**Table rows and foot.** `rowAttributes` on `View\Table` or `ListPage`, per render like `rowActions`; the foot is a block
of `<tr>` rows, with no `<tfoot>` while it is empty:

```php
new ListPage($header, $columns, $tasks, rowAttributes: static fn (Task $task, int|string $key): array => [
    'class' => 'nowo-task-list__row',
    'data-task-id' => $task->getId(),
]);
```

```twig
{% embed nowo_ui_partial('table', bundle) with {table: lines, foot_attr: {'data-testid': 'totals'}} %}
    {% block nowo_ui_table_foot %}<tr><th scope="row">{{ 'total'|trans }}</th><td>{{ sum }}</td></tr>{% endblock %}
{% endembed %}
```

On the list scaffold the block is `nowo_ui_list_foot`; `foot_html` passes pre-rendered rows. In card mode the foot stacks
as one block under the cards.

**Tree nodes.** `node.link_attr` and `node.item_attr` reach the link and the `li`; the treeview's own attributes (`href`,
`role`, `tabindex`, `aria-level`…) stay. `leading_template` is included inside the link, before the label, with `{node}`:
markup such as a check icon, nothing interactive. Lazy children (`children_url`) are built by the script from JSON:
`leading_template` applies to server-rendered nodes only; 2.89 lazy nodes take `link_attr` / `item_attr` through a
stricter allow-list ([Tree: lazy children](#tree-lazy-children-drop-rules-and-load-errors-289)).

**Dialog.** `header_attr`, `footer_attr`, and `back_href` + `back_label` (default `action.back`): an arrow before the title,
slot `dialog_back`. It is a link to a URL and leaves the dialog: it does not load an earlier step of a remote form dialog
into the same dialog. An unsafe URL prints no arrow. It checks the scheme, not the origin (`//host` and `/\host` pass):
validate any value taken from the request (`?back=`, the referer). `remote_form_dialog` takes `placement: end | start`, a side panel: full
height at that edge, the whole screen on a phone. It does not forward the other options.

**Progress.** `value` + `max` next to `percent` (`percent` wins); `max` <= 0 or a missing one stays indeterminate. The text
shows the rounded percentage: pass `show_value: false` if a script updates the meter, because the text does not follow it.
`label_visible: false` hides the label visually and keeps it as the accessible name. `meter_attr` reaches the `<progress>`.

## Tree: lazy children, drop rules and load errors (2.89)

The `tree` partial and `js/nowo-ui-tree.js` (an opt-in runtime: add `tree` to `script_names`). Lazy nodes now have the
same keys as server-rendered ones, each node says whether it drags and what may be dropped on it, and a failed load
shows a Retry row. The script never moves the DOM: the host moves the node on the server and re-renders (or reloads
the group with `reloadTreeChildren()`).

### Styling hooks (2.91)

Every node label carries `data-nowo-ui-tree-label` and every badge `data-nowo-ui-tree-badge`, on server-rendered and
lazy rows alike. They are public, semver-covered hooks; the tokens `--nowo-ui-tree-gap`, `--nowo-ui-tree-label-*` and
`--nowo-ui-tree-badge-*` theme them without selectors ([THEMING — Tree label and badge](THEMING.md#tree-label-and-badge)).
Do not select `.nowo-ui-tree__label` / `.nowo-ui-tree__badge`: those classes are internal.

**Debug marker (2.91).** `data-nowo-ui-tree-debug` and `data-nowo-ui-tree-current-ignored` follow `kernel.debug`
(`nowo_ui_debug()`); the partial no longer reads `app.debug`, so it renders with a bare `AppVariable` (no `setDebug()`)
in bundle Twig tests. A test that builds `ThemeExtension` itself passes `debug: true` to get the markers.

### Lazy children

A node with `has_children: true`, no `children` and a `children_url` is filled on its first expand: one `GET` with
`Accept: application/json`, same-origin credentials and a 15 s timeout. The body is a JSON **array** of at most 500
rows (the rest is ignored). Keys are accepted in snake_case or camelCase; camelCase wins when both are present.

| Key | Required | Notes |
| --- | --- | --- |
| `id` | yes | 1–200 characters (a number is read as text). A row whose id is already in the tree is dropped. |
| `label` | yes | 1–500 characters, rendered as text (`textContent`): markup is shown, never parsed. |
| `href` | yes | Same-origin or relative; anything else (another origin, `javascript:`, `data:`, `mailto:`…) becomes `#`. |
| `has_children`, `children_url` | | `children_url` must be same-origin, else the node has no loader. One level per request (no nested `children`). |
| `icon`, `current` | | `icon` is text (an emoji). Only the first node of the tree that carries `current` gets `aria-current`. |
| `badge`, `badge_label` | | `badge_label` is the text alternative read instead of the badge (e.g. "3 open tasks"). |
| `item_attr`, `link_attr` | | Allow-list below. |
| `actions` | | A `lazy_actions` template key, or `false` for none; absent uses `default`. |
| `draggable`, `drop`, `drag_kind` | | [Drag and drop](#drag-and-drop-rules). |

**Attribute allow-list** (`item_attr` on the `li`, `link_attr` on the treeitem link). Each is a JSON object of
attribute name => value: a string or a number (set as text), `true` (a bare attribute), `false` or `null` (left out);
any other value is dropped, as are entries past the 32nd and values over 500 characters. Names are lower-cased, must be
valid attribute names (`[a-z_:][a-z0-9_:.-]*`, as `nowo_ui_safe_attrs()` checks them) and are set with
`setAttribute()`, never as markup:

| Name | `item_attr` (`li`) | `link_attr` (treeitem) |
| --- | --- | --- |
| `class` (word tokens, at most 10; added to the kit class) | yes | yes |
| `lang`, `dir`, `translate` (checked values) | yes | yes |
| `data-*` (2.92: a name that holds a URL — ending in `url`, `href`, `src`, `uri`, `link` or `path`, also glued as in `data-nexturl`, plus `data-redirect` and `data-location`, the rule of `nowo_ui_safe_attrs()` — passes when its value is same-origin and keeps the value as sent, e.g. `/tasks/7`; `data-transaction-id` is plain text; a name that only *contains* a URL word, such as `data-redirect-to` or `data-url-template`, is plain text too and its value is **not** checked, as in `nowo_ui_safe_attrs()`: never navigate with such a value without your own check) | yes | yes |
| `title`, `aria-description`, `hreflang`, `target` (`_blank` adds `rel="noopener"`), `aria-label` (start it with the visible label: WCAG 2.5.3) | no | yes |
| 2.92: every other `aria-*` (`aria-describedby`, `aria-roledescription`, `aria-disabled`…) | no | yes, except the ones the tree owns and `aria-live`, `aria-activedescendant`, `aria-modal` |

Refused on both: invalid names (spaces, quotes, `=`, `>`…), `on*` in any case (`onclick`, `ONCLICK`), `style`,
`srcdoc`, `id`, `href`, `src`, `role`, `tabindex`, the `aria-*` the tree owns (`aria-level`, `aria-setsize`,
`aria-posinset`, `aria-expanded`, `aria-owns`, `aria-current`, `aria-busy`, `aria-keyshortcuts`), `aria-hidden` (a
hidden treeitem would still take focus), `aria-live`, `aria-activedescendant` and `aria-modal`, every kit `data-nowo-*`
(`data-nowo-ui-*`, `data-nowo-modal-open`, `data-nowo-confirm-*`…: they start kit runtimes), Stimulus (`data-controller`, `data-action`, `…-target`,
`…-value`…), Turbo, htmx and Bootstrap `data-*`, and URL-like `data-*` whose value is another origin or a script
scheme. The `li` has role `none`, so it takes no name, description or `aria-*` (a global ARIA attribute would expose it
as a list item again). This is narrower than the Twig `nowo_ui_safe_attrs()` on purpose: the JSON is data read at run
time, so framework hooks that would wire behaviour to it stay server-rendered only.

`aria-labelledby` replaces the visible label as the accessible name: include the label's id in it so the name still
starts with what is shown (WCAG 2.5.3). A lazy label's id is `<tree id>-<encoded node id>-label` (see [DOM ids and
repeated nodes](#dom-ids-and-repeated-nodes)), e.g. `"link_attr": {"aria-labelledby": "task-tree-task-42-label task-42-due"}`
— or prefer `aria-describedby` for extra text.

```json
[
    {
        "id": "task-42", "label": "Write the spec", "href": "/tasks/42",
        "item_attr": {"class": "task is-done", "data-task-id": 42, "data-task-url": "/tasks/42"},
        "link_attr": {"aria-describedby": "task-42-due", "data-status": "done", "title": "Due tomorrow"}
    }
]
```

An empty array keeps the node a parent with an empty group. There is no success event: listen to
`nowo-ui:tree:toggle` if you need to know a group opened. While a request runs the group has `aria-busy="true"`; a
second expand of the same group waits for the request already running.

**The host authorises every `children_url`:** check the user may see the parent and every child, as for the page.

### Load errors

A failure emits the cancellable `nowo-ui:tree:load-error` on the tree root, with `detail` `{id, url, status, reason,
attempt}`: `reason` is `http` (`status` is the HTTP status, a 404 included), `network`, `timeout` (15 s) or `invalid`
(the body is not JSON or not an array, or the URL is not same-origin). Unless the event is cancelled, the group gets a
"Couldn't load · Retry" row — a treeitem, reached with the arrows — and the failure is announced in the tree's polite
live region; focus does not move. Enter, Space or a click on the row retries, and so does collapsing and expanding the
node. There is no automatic retry.

The texts come from `tree.load_error`, `tree.load_error_announce` (`%label%` is the node's label) and `action.retry`;
the partial prints them on the root of trees that have lazy nodes or use the 2.89 drag keys.

### Drag and drop rules

- `draggable` (bool): whether the node can be picked up; the default is the tree's `movable`. A tree that drags prints
  `draggable="true"` or `"false"` on every link (a link drags natively otherwise).
- `drag_kind`: the node's kind (letters, digits, `_`, `-`), matched by the drop rules of other nodes.
- `drop`: what may be dropped relative to this node — `inside` (becomes its last child), `between` (before or after it),
  `none`, a list of them, or a map keyed by the dragged node's `drag_kind` (`*`: any kind, and nodes without one). A
  kind missing from the map is refused. Absent: every zone (the 2.24 behaviour).

```twig
{{ include(nowo_ui_partial('tree'), {
    label: 'Spaces',
    attr: {id: 'task-tree'},
    nodes: [
        {id: 'space-1', label: 'Marketing', href: path('space', {id: 1}), drag_kind: 'space', draggable: false,
         drop: {board: 'inside', folder: 'inside'}, has_children: true, children_url: path('tree_children', {id: 1})},
    ],
    lazy_actions: {default: 'tasks/_tree_board_actions.html.twig', folder: 'tasks/_tree_folder_actions.html.twig'},
}) }}
```

With these rules a board drops into a folder or a space and between boards, never between spaces. A pointer drag
shows the zone under the pointer; a zone the target refuses falls back to the nearest allowed one (or to no drop),
and a collapsed parent opens after 600 ms only where `inside` is allowed. `nowo_ui_tree_drop(value)` gives the
normalised rules (kind => zones) the script uses.

**Keyboard (WCAG 2.5.7):** on a draggable treeitem, Alt+Up / Alt+Down move before the previous / after the next
sibling, Alt+Right inside the previous sibling, Alt+Left after the parent — resolved against the same rules. An
allowed move emits the cancellable `nowo-ui:tree:move`; a refused one emits nothing and announces "Can't move here."
(`tree.move_unavailable`).

| Event | `detail` |
| --- | --- |
| `nowo-ui:tree:move` (cancellable) | `{id, direction: up\|down\|in\|out, targetId, position: before\|after\|inside, parentId, index, kind, via: 'keyboard'}` |
| `nowo-ui:tree:drop` | `{id, targetId, position, parentId, index, kind, via: 'pointer'}` |

`parentId` is the new parent (`null` at the top level) and `index` the new position among its children, the moved node
not counted (`null` when the target's children are not loaded yet). Both are BC supersets of the 2.24 details. A 2.24
`movable` tree that uses none of these keys keeps its markup and behaviour: an Alt+arrow with no sibling or parent still
emits `nowo-ui:tree:move`, with `targetId: null`. As soon as one node of the tree uses a 2.89 drag key — a lazy row with
`draggable: false` is enough — the whole tree follows the 2.89 rules: such edge moves are refused and announced.

Helpers exported by the script module: `setTreeNodeBusy(tree, id, busy)` (`aria-busy` while the host saves),
`reloadTreeChildren(tree, id)` (empty a lazy group and load it again), `focusTreeNode(tree, id)` (focus a node after a
re-render, expanding its ancestors), `announceTree(tree, text)`.

### Node context menu (2.92)

Shift+F10 or the ContextMenu key on a focused treeitem, or a right-click (`contextmenu`) anywhere on a node's row,
emits the cancelable `nowo-ui:tree:menu` on the tree root (it bubbles). It works on server-rendered and lazy nodes
alike; the Retry row has none.

| Event | `detail` |
| --- | --- |
| `nowo-ui:tree:menu` (cancellable) | `{id, nodeId, element, via: 'keyboard'\|'pointer', clientX, clientY}` |

`id` and `nodeId` are the same node id (`id` as in the other tree events), `element` is the treeitem
(`[role=treeitem]`), `clientX` / `clientY` the pointer position, `null` from the keyboard (anchor the menu to
`element`).

- **Cancelled** (`preventDefault()`): the host shows its menu. A right-click no longer opens the browser's menu, and
  Shift+F10 / ContextMenu do not move focus into the row's actions. The browser's `contextmenu` that follows the same
  key press (within 800 ms, with no pointer pressed since) is suppressed wherever it lands — also on your menu if you
  moved focus into it before it came, as Chromium on Windows fires it on keyup — and emits no second event. A held key
  emits once.
- **Not cancelled:** nothing changes. The browser's menu stays, and Shift+F10 still enters the row's actions when it
  has some (2.89).
- Shift + right-click, a right-click inside an open popover or menu of the row itself, a right-click on a row with
  text selected in it and a `contextmenu` another script already cancelled keep the native behaviour and emit nothing.
  A tree that sits inside a popover still gets its menu.

```js
document.getElementById('task-tree').addEventListener('nowo-ui:tree:menu', (event) => {
    const {nodeId, element, clientX, clientY} = event.detail;
    event.preventDefault();               // our menu, not the browser's
    openTaskMenu(nodeId, clientX === null ? {anchor: element} : {x: clientX, y: clientY});
});
```

Keep a visible way to the same actions (a row action button, `lazy_actions`): touch and many keyboard users never
open a context menu. Return focus to `element` when the menu closes.

### Actions of lazy nodes

`lazy_actions` (a template, or a map key => template) is rendered once into `<template data-nowo-ui-tree-actions>`
inside the tree, with `node = {id: '{id}', href: '{href}', label: '{label}', lazy: true}`; use only those keys. The
script clones it for each lazy node (filtered like a server fragment: no scripts, no `on*`) and fills the placeholders
as text. In URL attributes they are URL-encoded (a leading `{href}` is the node's checked URL) and the result must be
same-origin, else it is dropped (`href` becomes `#`). In `id` and id-reference attributes (`aria-controls`,
`popovertarget`…) `{id}` becomes the tree id plus the encoded node id, so ids stay unique; an `id` without `{id}` is
removed. Controls keep `tabindex="-1"`: the tree keeps one tab stop. Shift+F10 or the ContextMenu key on a treeitem
moves focus into its actions (the treeitem gets `aria-keyshortcuts="Shift+F10"`), Escape brings focus back, and
type-ahead is suspended while focus is in the actions. Server-rendered nodes keep `actions_template`; `actions: false`
on a node leaves its actions out.

Template rules:

- Use only `{id}` in `id`, `name` and id-reference attributes (`for`, `aria-controls`, `aria-labelledby`, `popovertarget`…):
  `{label}` and `{href}` are text and would give ids with spaces or repeated values.
- In URL attributes (`href`, `src`, `action`, `formaction`, URL-like `data-*`, htmx `hx-get` / `hx-post`…, also with a
  `data-` prefix) a placeholder that fills in as a dot segment (`.`, `..`, `%2e`) makes the attribute unsafe: `href`
  becomes `#`, any other URL attribute is removed. Do not build URLs from labels; use `{id}`.
- The template is parsed by the browser before the script fills it: an `<img src="/x/{id}.png">` in it requests
  `/x/{id}.png` once, unfilled. Put images in CSS or use a placeholder-free `src`.

**Known limitation (axe `aria-required-children`):** row actions (`actions_template` since 2.33, `lazy_actions` since
2.89) sit in the row next to the treeitem, not inside it, so axe's `aria-required-children` rule reports any tree that
has row actions (static or lazy). Keyboard access works: Shift+F10 or the ContextMenu key on a treeitem enters its
actions and Escape returns, and the controls stay out of the Tab order. A structural fix is planned for a later minor.


### DOM ids and repeated nodes

Group (and lazy label) ids are the tree id plus an injective encoding of the node id: letters, digits and `-` stay,
every other byte becomes `_` and two hex digits. `fav:board:1`, `fav-board-1` and `fav_board_1` never collide, so a
Favourites section may repeat a board under its own id. Send `current` on the canonical node only: when several nodes
carry it, the first in document order is the current page and the rest are ignored (with a console warning when the
host runs in debug mode).

## Focusable scroll regions (2.28)

A table wrap (`[data-nowo-ui-region="table"]`, rendered by the `table` partial and the list scaffold) or any element
with `data-nowo-ui-scroll-region` whose content overflows horizontally must be reachable by keyboard (axe
`scrollable-region-focusable`). Load `js/nowo-ui-scroll-region.js` (opt-in:
`script_names: nowo_ui_script_names()|merge(['scroll-region'])`): while a region overflows it gets `tabindex="0"`
and, when it has a name, `role="region"` + `aria-label` (the `table` partial's `scroll_label` option →
`data-nowo-ui-scroll-label`, else the table's `aria-label` or caption). The attributes go away when it fits again;
attributes the host wrote are never touched. Regions inserted later (list pagination "load more", dialog fragments)
are covered by one `MutationObserver` and one `ResizeObserver`, throttled to an animation frame (no `resize`
listener). Since 2.29.1 a pass after a mutation or a resize syncs only the regions concerned (inserted regions, the
region whose content changed, the region that resized); the whole document is scanned once, at start-up. Regions
that leave the document are unobserved on the next pass, and an `aria-label` the script set follows the caption.

## Dialog back button

A fragment of the remote form dialog can bring its own back button, for a flow of several steps. Mark a `<button type="button">`
with `data-nowo-ui-dialog-back`: when the fragment loads, the button moves into the dialog's header, before the title, as the
form's actions move into the footer.

```twig
<button type="button" class="{{ nowo_ui_class('dialog_back') }}" data-nowo-ui-dialog-back aria-label="{{ 'action.back'|trans({}, 'NowoUiKitBundle') }}" data-my-step-url="{{ path('step_one') }}">←</button>
```

- **The element itself moves,** so a listener on it stays. A listener delegated on the fragment, or a Stimulus controller inside the
  fragment, does not see it any more: listen on the button, on the dialog or on the document.
- **It belongs to the fragment.** When the body is replaced, after a 422 or on the next step, the old button goes and the new fragment
  may bring another. It also goes on close, on loading and on a load error.
- **Only a `<button type="button">`.** Anything else stays where it is in the fragment: the button submits nothing and goes nowhere by
  itself, so your listener does the work.
- **Name it:** with an icon, give it an `aria-label`. It is one more stop in the header's tab order. The class `nowo-ui-dialog__back` is added; for
  another slot value, print `nowo_ui_class('dialog_back')` as above.
- **With `back_href`:** the header's arrow hides while a lifted button is there, and shows again after. An arrow you hid yourself stays hidden.
- **Only the first marked button is looked at:** if that one is not `type="button"`, a later one is not lifted. `autofocus` on it is ignored, as the title takes focus after a load.

## Emoji picker

A text input holding one emoji, with a toggle that opens a search box and a grid. Without JavaScript it is a plain text input and the
toggle stays hidden, so a browser's own emoji keyboard always works.

```php
$builder->add('icon', EmojiPickerType::class, ['label' => 'Board icon', 'required' => false]);
```

```twig
{{ include(nowo_ui_partial('scripts'), {script_names: nowo_ui_script_names()|merge(['emoji-picker'])}) }}
```

Options: `emojis` (a list of `[name, emoji]` replacing the table), `labels` (`open`, `search`, `results` with `%count%`, `none`), `max_bytes`, `bundle`. For a
field of yours, wrap it: `{{ include(nowo_ui_partial('emoji_picker'), {id: 'icon_picker', input: form_widget(form.icon)}) }}`; `input` is trusted HTML.

**One grapheme.** A flag, a family, a keycap and a skin tone count as one. Picking sets one, and the browser cuts typed or pasted text to its first on
`change`. `EmojiPickerType` checks on the server: empty, or exactly one user-perceived character that does not start with whitespace, a control or a format character, in at most `max_bytes` bytes (default 64). A letter
or a blank-looking character passes: use a constraint of yours to accept only emoji, and size your column for the limit. `trim` is off by default, because Symfony's trim would strip the tag characters of the England, Scotland and Wales flags, and only whitespace around the value is stripped. With the partial around your own field, the server check is yours.

**The table** is `nowo-ui-emoji-table.ts`, 40 emoji with English names, under 1 KB, the same list as MilkdownEditorBundle's `:` trigger (same author, MIT;
plain Unicode text, no third-party data set). It is bundled only into `js/nowo-ui-emoji-picker.js`, about 3 KB gzipped, which only pages that opt in load.
The search looks at the English names and the character. For more emoji or other languages, pass `emojis`.

**Event:** bubbling, cancelable `nowo-ui:emoji-picker:pick` `{emoji, name}` before the value is set, then native `input` and `change` on the field.

**Accessibility contract.** The kit does: an APG combobox with a grid popup, so the panel is one tab stop, with focus in the search box and `aria-activedescendant` on the active cell.
Up and Down move in the grid; once in it, Left, Right, Home and End do too, with Left and Right as they look in right-to-left text. Enter picks the active cell, or the first result, and never submits the form. Escape closes the panel, not a dialog around it. Tab closes.
Focus returns to the toggle in both cases. `aria-selected` marks the field's current value, with a border in forced colours. A polite status says how many results there are. You do: give the field a label, and pass translated `labels`. The grid's names are English.

**Position:** the panel is a `[popover]` in the top layer, so no ancestor's overflow clips it, the remote form dialog's body included. It is measured when it opens and on scroll or resize, opens above the field when there is no room below, and stays inside the viewport. Without the Popover API it is `position: fixed` under `--nowo-ui-emoji-picker-z`. There, an ancestor with `transform` moves it away from the field.

**Limits:** no recently used list, no categories, no skin tone choice. Nothing was run on a phone or with a real screen reader.

Tokens: `--nowo-ui-emoji-picker-width`, `--nowo-ui-emoji-picker-height`, `--nowo-ui-emoji-picker-z`. Slots `emoji_picker*`. Demo: `/kit/emoji-show-more`.

## Combobox

*(2.53)* A text input that searches a URL of yours as the user types and lists the answers in a grouped listbox, for example a page
picker with "This wiki" first and "Other wikis" after it. Without JavaScript it is a plain text input that submits what was typed, so
your server must accept free text (or resolve it) whatever the script does.

```php
$builder->add('page', ComboboxType::class, [
    'label' => 'Wiki page',
    'url' => $this->urlGenerator->generate('app_page_search'), // a path, or an absolute URL of this request's origin
    'min_length' => 2,   // default 2 (1 to 50)
    'debounce' => 250,   // ms, default 250 (0 to 2000)
    'param' => 'q',      // default q
]);
```

```twig
{{ include(nowo_ui_partial('scripts'), {script_names: nowo_ui_script_names()|merge(['combobox'])}) }}
```

For a field of yours, wrap it: `{{ include(nowo_ui_partial('combobox'), {id: 'page_picker', input: form_widget(form.page), url:
path('app_page_search')}) }}`; `input` is trusted HTML. With `value_input: form.page_id.vars.id` (a hidden input of the same form: both inside one `<form>`;
without a shared form no hidden input is written and the field takes the value), the
field shows the picked label and the hidden input takes its value; typing again empties the hidden input, so a stale id is never
submitted. `labels` overrides `list` (the listbox's name), `results` and `min_length` (with `%count%`), `none`, `error`.

**Your endpoint.** `GET <url>?q=<term>` on the page's origin, with the session cookie, `Accept: application/json` and
`X-Requested-With: XMLHttpRequest`. Answer `application/json` (or any `+json` type):

```json
{"groups": [
  {"label": "This wiki", "options": [{"value": "42", "label": "Getting started", "description": "/handbook/getting-started"}]},
  {"label": "Other wikis", "options": [{"value": "77", "label": "Start here", "description": "Ops · /start-here"}]}
]}
```

`{"options": [...]}` or a bare list is one group without a heading. `value` defaults to `label`; `description` is optional; an option
without a label is dropped; a number becomes a string; anything else is ignored. At most 20 groups, 100 options in all and 300
characters per text are shown: limit and order on the server. The endpoint is yours, so it checks access, limits the term's length and
rate, and returns only what this user may see. Make it stateless (no per-user data in services) for FrankenPHP worker mode.

**`url`.** `ComboboxType` accepts a path starting with one `/` (not `//` or `/\`), or an absolute http(s) URL whose scheme, host and
port are the current request's; anything else (another host, no current request for an absolute URL) is refused when the options
are resolved, by the same rules the script applies before it sends anything.

**Requests.** The first one starts `debounce` ms after the last keystroke, once the trimmed term has `min_length` characters; below that
the list closes and the status says how many characters are needed. Leaving the field drops a planned search and aborts the one in
flight, so the list never reopens behind the user. A newer term aborts the request in flight (`AbortController`), and
an answer for an older term is dropped. A URL on another origin, or not http(s), sends nothing and shows the error status; `mode:
'same-origin'` also makes a redirect to another origin fail. A non-2xx answer, another content type or broken JSON shows the error.

**Events** on the root, bubbling: `nowo-ui:combobox:pick` `{value, label, description, group}` (cancelable, before anything changes),
then native `input` and `change` on the field (and on the value input); `nowo-ui:combobox:results` `{term, count}`;
`nowo-ui:combobox:error` `{term}`.

**Accessibility contract.** The kit does: the WAI-ARIA 1.2 combobox pattern with list autocomplete and no automatic selection. The
script adds `role="combobox"`, `aria-autocomplete="list"`, `aria-expanded` and `aria-controls` to the field (the server markup has none,
so the no-JS field is a plain text box); focus stays in the field and `aria-activedescendant` names the active option, which has
`aria-selected="true"`. Groups are `role="group"` named by their heading. Down and Up move through all the options and wrap; with the
list closed they open it again (or search at once when the text changed). Alt+Down opens without moving, Alt+Up closes. Enter picks
the active option and never submits the form; with no active option Enter submits as usual. Escape closes the list, not a dialog around
it. Tab closes it and moves on. Left, Right, Home and End move the caret and leave the list. A polite status gives the number of
results, "no results", the minimum length or the failure. You do: give the field a label, and pass translated `labels` when the
kit's do not fit.

**Text only.** Labels, descriptions and headings are written with `textContent`; markup in an answer shows as text and is never parsed.
The settings and labels on the root are read as strings only.

**Position:** the listbox is a `[popover]` in the top layer, at least as wide as the field, below it or above it when there is no room
below, aligned with the field's start edge (the right one in right-to-left text) and kept inside the viewport; it is placed through the
CSSOM, so a CSP without `style-src-attr` holds. Without the Popover API it is `position: fixed` under `--nowo-ui-combobox-z`.

**Limits:** no free-text "create" option, no multiple selection, no caching of answers. Nothing was run with a real screen reader.

Tokens: `--nowo-ui-combobox-width`, `--nowo-ui-combobox-height`, `--nowo-ui-combobox-z`. Slots `combobox*`. Demo: `/kit/combobox`.
FormKit: `ComboboxType` is the integration point; mapping FormKit fields to it is a later FormKit change.

## Context menus

*(2.54)* A right-click on a row or a card, the ContextMenu key or Shift+F10 on a focused one, or a long press on a touch screen
opens **the same items** as the kebab / row-action menu that row or card already renders, at the pointer. The context menu is a
proxy: each of its items forwards a click to the kebab item it mirrors, so links, POST forms, confirm dialogs, remote dialogs and
your Stimulus actions behave exactly as from the kebab. It never adds an item and adds no authorization surface: what the
kebab shows (already filtered by your voters) is all it can show. Off by default.

### Opt in

Load the runtime (opt-in, not in `nowo_ui_script_names()`):

```twig
{{ include(nowo_ui_partial('scripts'), {script_names: nowo_ui_script_names()|merge(['context-menu'])}) }}
```

Then pick one of:

- **Every kebab** — `theme.context_menus: true`. The `kebab` and `row_actions` partials then mark their root, and the `scripts`
  partial appends the `context-menu` runtime by itself.

  ```yaml
  nowo_ui_kit:
      theme:
          context_menus: true
  ```

- **One partial** — the `context_menu` option (it wins over the theme flag; `false` opts one out):

  ```twig
  {{ include(nowo_ui_partial('row_actions'), {actions: actions, menu: true, context_menu: true}) }}
  {{ include('@NowoUiKitBundle/partials/_kebab.html.twig', {items: items, context_menu: true}) }}
  {{ include(nowo_ui_partial('menu'), {items: items, popover: true, context_menu: true}) }} {# the menu partial: option only #}
  ```

  A marked menu belongs to the nearest **scope** around it: a table row (`tr`), an ARIA row (`[role="row"]`), a UiKit card
  (`[data-nowo-ui-card]`, the `card` partial) or any element you mark `data-nowo-ui-context-menu-scope` (a board card, a list
  item). A menu with no scope around it gets no context menu.

- **Your own element** — `data-nowo-ui-context-menu` on the row / card:

  ```html
  <article class="board-card" tabindex="0" data-nowo-ui-context-menu="card-42-menu">…<details data-nowo-ui-menu id="card-42-menu">…</details></article>
  <li data-nowo-ui-context-menu>…{{ include(nowo_ui_partial('menu'), {items: items}) }}</li>
  ```

  An empty value takes the first kebab / menu / row actions inside the element; a value is the id of one (or of a panel inside
  one; `#` optional). Any other id (a plain element, a wrapper) gives no context menu: only a kebab, menu or row-actions root
  is ever a source. `data-nowo-ui-context-menu="off"` keeps the browser's menu on an element (and its content) under the theme flag.

Give the row or card `tabindex="0"` (or let your existing focus handling reach it) so the keyboard can open its menu; focus goes
back to it when the menu closes.

### Attribute and event contract

| Name | Where | Meaning |
|------|-------|---------|
| `data-nowo-ui-context-menu` | row / card (yours) | Explicit host: empty = first kebab inside, an id = that kebab, `off` = opt out |
| `data-nowo-ui-context-menu-source` | kebab / menu / row-actions root (the partials) | This menu is the context menu of its scope |
| `data-nowo-ui-context-menu-scope` | any element (yours) | Scope for a marked menu inside it, besides `tr`, `[role="row"]`, `[data-nowo-ui-card]` |
| `data-nowo-ui-context-menu-label` | host or source | Name of the menu (`aria-label`); the partials print `context_menu.label` ("Actions", 7 locales) |
| `data-nowo-ui-context-menu-open` | host (the runtime) | Present while its context menu is open (style the row) |
| `nowo-ui:context-menu:open` | host, bubbles, cancelable | `detail: {source, trigger}`, trigger `pointer` \| `keyboard` \| `touch`; `preventDefault()` keeps the browser's menu |
| `nowo-ui:context-menu:close` | host, bubbles | `detail: {source}` |

The panel is `<ul class="nowo-ui-menu__panel nowo-ui-context-menu" role="menu">` with `<button role="menuitem"
class="nowo-ui-menu__item nowo-ui-context-menu__item">` items (danger items keep `nowo-ui-menu__item--danger`, disabled items
`aria-disabled="true"`), so it takes your menu theme. Submenus add `nowo-ui-context-menu--sub`.

### What the context menu mirrors

Links, buttons and submit buttons of the kebab's panel (a row-actions cluster: its buttons), in order, with their visible text or
`aria-label`, their icon, their danger look and their disabled state; `<hr>` / `role="separator"` entries; never the toggle, nor
anything inside a `<dialog>` (confirm dialogs stay where they are and open from the forwarded click). A nested menu inside the panel
(`details[data-nowo-ui-menu]`, a popover menu, or an `li` holding a nested `ul`) becomes a submenu named by its toggle / first child.
Entries the kebab hides are skipped: `[hidden]`, `inert` and `aria-hidden="true"` subtrees, and entries that are not rendered
(`display: none` on the entry or a wrapper inside its panel, `visibility: hidden` on the entry; the closed panel itself does not
count). `:disabled` controls, controls in a `fieldset[disabled]`, `aria-disabled="true"` and `.is-disabled` are shown disabled and
never run. A kebab with no item gets no context menu (the browser's menu shows).

### When the browser's menu stays

- text is selected (copy must keep working);
- the target is an `input`, `textarea`, `select`, a `contenteditable` element or a link (`a[href]`): open in a new tab, copy link;
- **Shift** or **Ctrl** is held during the right-click (documented escape hatch; on macOS a Ctrl+click is the system's own
  right-click, so it shows the browser's menu: use a two-finger click there);
- the row has no kebab, or `data-nowo-ui-context-menu="off"`, or a listener cancelled `nowo-ui:context-menu:open`, or your own
  `contextmenu` handler already called `preventDefault()` (the runtime listens on `document`).

### Keyboard, pointer and touch (WAI-ARIA menu)

| Key | Action |
|-----|--------|
| ContextMenu, Shift+F10 | Open on the focused row / card, under it |
| Down / Up | Next / previous item (wraps) |
| Home / End | First / last item |
| A letter | Typeahead: the next item starting with it (type a word quickly to match more letters) |
| Enter, Space | Run the item (open a submenu) |
| Right / Left | Open / close a submenu (mirrored in RTL) |
| Escape | Close a submenu, else the menu; focus returns to the row / card (else its kebab toggle) |
| Tab | Close; focus returns to the row / card |

Only one context menu is open at a time; opening one also closes an open kebab popover or `<details>` menu, and another kit
popover opening closes it. It closes on an outside click, a scroll of the page or of a scroller around the row, a resize and the
window losing focus, and before Turbo caches the page. Rows added later (Turbo frames, live lists) work: everything is delegated.

**Long press** (touch or pen, `pointer: coarse`): about 500 ms without moving more than 10 px opens the menu at the finger; moving,
lifting the finger or scrolling first cancels it, and the click that ends the press (the one right after that finger's
pointerup) is swallowed, so the row is not followed. The
listeners are passive: a swipe that starts on a row still scrolls. On fingers the items are at least 44 px tall. Android's own
long-press `contextmenu` opens the same menu once. Check iOS Safari on a real device (its text-selection timing is not emulated).

### Rows, separators and the phone bottom sheet (2.58)

The `kebab` partial takes two more item shapes, and the context menu mirrors both:

```twig
{{ include('@NowoUiKitBundle/partials/_kebab.html.twig', {context_menu: true, sheet: true, label: 'Message actions', items: [
    {row: [
        {label: '👍', href: '#', attr: {'aria-label': 'React with 👍'}},
        {label: '❤️', href: '#', attr: {'aria-label': 'React with ❤️'}, current: true},
        {label: '+', href: '#', attr: {'aria-label': 'More reactions'}},
    ], label: 'Quick reactions'},
    {separator: true},
    {label: 'Reply', href: '#'},
    {separator: true},
    {label: 'Delete', href: '#', danger: true},
]}) }}
```

- **`{separator: true, attr?}`** prints `<hr class="nowo-ui-kebab__separator" role="separator">`. Like every separator, the
  context menu collapses doubles and drops a trailing one; `attr: {hidden: 'hidden'}` hides it with its group.
- **`{row: [items], label, attr?}`** prints `<div class="nowo-ui-kebab__row" role="group" data-nowo-ui-menu-row aria-label="…">`
  with the items on one line (quick reactions, a toolbar). Any element of your own with `data-nowo-ui-menu-row` inside a kebab
  panel works the same. In the context menu it is one `role="group"` row of `menuitem`s: **Left / Right** move inside it
  (wrapping, mirrored in RTL), **Down / Up** leave it, and a row is entered on its first item. Only items are taken from a row
  (no separator, submenu or nested row); a row whose items are all hidden is left out. `current: true` (`is-current`) shows a
  chosen item (a reaction you already gave); say it in the item's `aria-label` too.
- **`sheet: true`** (default false) marks the kebab root `data-nowo-ui-sheet`. Below **40rem** (`SHEET_QUERY`,
  `(max-width: 40rem)`):
  - the kebab's own menu opens as a **bottom sheet**: full width at the bottom of the screen, above a backdrop, at most 70 % of
    the height and scrolling inside, items at least 44 px tall;
  - its context menu (right-click, long press, Shift+F10, ContextMenu key) opens as a sheet too
    (`nowo-ui-context-menu--sheet`), above a `.nowo-ui-context-menu__backdrop`. A tap on the backdrop closes it, and its click
    never reaches the page under it. Submenus open as sheets over the sheet (Left / Escape go back). The sheet slides in unless
    `prefers-reduced-motion`.

  The attribute on your own host element (`data-nowo-ui-context-menu`) works as well. On wider screens nothing changes.

### Placement, CSP and theming

A `popover="manual"` panel in the browser top layer (never clipped by a table scroller or a card; inside an open modal `<dialog>`
when the row is in one), or a `position: fixed` panel where there is no Popover API. It opens at the pointer, flipped left / up
without room and kept inside the viewport; from the keyboard, under the focused element (above it without room). Coordinates are
set through the CSSOM like the kit's popover menus: no `style` attribute in markup, no inline script or handler, no `eval`, so a
strict CSP (`script-src 'self'; style-src-attr 'none'; script-src-attr 'none'`) holds; the demo page runs under exactly that.
Colours, radius, border and shadow come from the menu panel rules and the `--nowo-ui-*` tokens (light and dark).

### For bundles (TaskBoard, ChatKit, Wiki…)

Render your row / card actions with the kit's `kebab`, `row_actions` or `menu` partial as today and pass `context_menu: true`
(or leave it to the host's theme flag). Give a host element that is not a `tr`, `[role="row"]` or UiKit card the
`data-nowo-ui-context-menu-scope` attribute (or put `data-nowo-ui-context-menu` on it yourself), and make it focusable. Do not
build a second item list: whatever is in the kebab is the context menu. Hosts load the runtime (or set the theme flag). Server side
nothing changes: stateless markup, safe in FrankenPHP worker mode.

**User HTML.** The attributes are a contract between your templates and the kit. If your bundle renders user HTML (a wiki
page, a chat message) through a sanitizer that keeps `data-*`, strip `data-nowo-ui-context-menu*` (and
`data-nowo-ui-card`) from it, or a user could make their own content open another element's kebab items on right-click.

Demo: `/kit/context-menu` (`demo/symfony8`), e2e `context-menu.spec.ts` (Chromium, Firefox, WebKit) and
`context-menu-touch.spec.ts` (touch emulation), `make test-e2e-context-menu`.

## Show more

Text folded after a number of lines, with a real button. Without JavaScript the whole text shows and the button stays hidden.

```twig
{{ include(nowo_ui_partial('show_more'), {id: 'board-desc', lines: 3, content: board.description|nl2br}) }}
{{ include(nowo_ui_partial('scripts'), {script_names: nowo_ui_script_names()|merge(['show-more'])}) }}
```

Options: `lines` (1 to 6, default 3), `labels` (`more`, `less`), `attr`, `content_attr`, `bundle`, or override the block `nowo_ui_show_more_content`. `content` prints as trusted HTML: **escape user text
before you pass it**, as above.

The fold is CSS only (`line-clamp`), so there is no style attribute. The button appears only when the text overflows, and follows a change of width. It has `aria-expanded` and `aria-controls`, and keeps focus when it opens and folds.
Focus reaching something clipped, a link in the hidden lines, opens the fold, so nothing focusable is out of sight. Focus on a link that already shows leaves it folded, so a click on it does not shift the layout. In print the whole text shows. Event: bubbling `nowo-ui:show-more:toggle` `{expanded}`. Slots `show_more*`.

## Image crop

A crop step for image uploads. When an image is picked in an opted-in file input, a dialog shows it under a square or
round frame; the user moves and zooms it, and "Apply" puts the crop in the input **in place of the picked file**. The
form then uploads the crop as an ordinary file, so the server validates it exactly as before (type, size, dimensions).
"Cancel", the close button and Escape put back what the input held before the pick (nothing, or an earlier crop). Without the script, or in a browser that cannot crop, the input
uploads the picked file as it is.

```php
use Nowo\UiKitBundle\Form\ImageCropTypeExtension;

$builder->add('avatar', FileType::class, [
    'required' => false,
    'attr' => ['accept' => 'image/png,image/jpeg,image/webp'],
    ImageCropTypeExtension::OPTION => ['shape' => 'circle', 'max' => 512, 'max_bytes' => 190_000, 'preview' => 'avatar-preview'],
]);
```

```twig
{# a hand-written input: the same attributes #}
{{ form_widget(form.logo, {attr: nowo_ui_image_crop_attrs({aspect: '16/9', max: 1600})}) }}

{{ include(nowo_ui_partial('scripts'), {script_names: nowo_ui_script_names()|merge(['image-crop'])}) }}
```

`nowo_ui_image_crop: true` gives the defaults (a square, at most 1024 px, format `auto`, no byte limit). The FileType option is refused with
`multiple`; the field's own `attr` wins over the printed attributes, and `accept` stays as you set it. Demo:
`/kit/image-crop`.

### Image crop attribute contract

On an `<input type="file">`. Only `data-nowo-ui-image-crop` is required; every other attribute has a default, and a value
the runtime does not understand falls back to it. `ImageCrop::attributes()` validates the options (an unknown key or a bad
value throws `InvalidArgumentException`) and prints them all.

| Attribute | Option | Values | Default |
| --- | --- | --- | --- |
| `data-nowo-ui-image-crop` | — | present (any value) | — |
| `data-nowo-ui-image-crop-shape` | `shape` | `square`, `circle` | `square` |
| `data-nowo-ui-image-crop-aspect` | `aspect` | `1`, a number (`1.5`), a ratio (`16/9`, `16:9`), `free` | `1` (a circle is always 1) |
| `data-nowo-ui-image-crop-max` | `max` | longest output edge in px, 16 to 8192 | `1024` |
| `data-nowo-ui-image-crop-min` | `min` | shortest crop edge in image px: zooming in stops there | `1` |
| `data-nowo-ui-image-crop-format` | `format` | `auto`, `png`, `webp`, `jpeg` | `auto` |
| `data-nowo-ui-image-crop-max-bytes` | `max_bytes` | largest output file in bytes, digits only (quality, then size, step down to fit); any other value is ignored, with a console warning | none |
| `data-nowo-ui-image-crop-quality` | `quality` | 0 to 1, for WebP and JPEG | `0.92` |
| `data-nowo-ui-image-crop-bake-circle` | `bake_circle` | present and not `false` (circle, PNG or WebP only) | absent |
| `data-nowo-ui-image-crop-preview` | `preview` | id of an `<img>` that shows the crop once applied | absent |
| `data-nowo-ui-image-crop-labels` | `labels` | JSON: `title`, `instructions`, `stage`, `zoom`, `zoomStatus` (with `%percent%`), `apply`, `cancel`, `close`, `tooLarge` (with `%max%`), `optimizing` | English |

`ImageCrop::attributes()` fills `-labels` from the translations `image_crop.*` (domain `NowoUiKitBundle`, seven
locales); `labels` overrides single texts (snake_case keys in PHP: `zoom_status`, `too_large`, `optimizing`). A host that prints the attributes
itself and leaves `-labels` out gets English.

**For FormKit (and any bundle that renders file inputs):** a `crop: {shape, aspect, max, max_bytes}` option maps one
to one onto these options (`max_bytes` → `data-nowo-ui-image-crop-max-bytes`). With UiKit installed, merge `ImageCrop::attributes($crop, $translator)` into the file input's `attr`;
without it, print the attributes of the table yourself. That is all: the script finds the input by the attribute, also
in content inserted later (a remote form dialog, a Turbo frame), since it listens on `window`.

### How the crop is made (decisions)

- **The output is never enlarged.** It is the crop's own size, made smaller so its longest edge is at most `max`. A
  small image gives a small file: pair the server's minimum with `min` (the zoom stops before the crop gets smaller).
- **`format: auto` by default.** The script looks at the crop's alpha channel (a baked circle always has transparency;
  otherwise every pixel of the output canvas, at most `max` × `max`, is read once). With transparency: WebP if the engine
  really encodes WebP (`toBlob` answered `image/webp`), else PNG. Without: WebP, else JPEG. The file name and type follow
  what was really encoded, so accept `image/webp`, `image/png` and `image/jpeg` on the server. An explicit `png`, `webp`
  or `jpeg` is used alone (an engine without a WebP encoder answers PNG for `webp`). `jpeg` has no transparency: it is
  drawn on white, and `bake_circle` is refused with it.
- **`max_bytes`.** When the file is larger, a WebP or JPEG is encoded again at lower qualities (0.92, 0.85, 0.78, 0.7,
  0.6, 0.55, 0.5; never below 0.5), then, or straight away for PNG, the output's edges step down by 0.85 (never below
  `min`). At most 10 encodes, each an async `toBlob`, so the page stays responsive; while it encodes again a polite
  "Optimizing the image…" line (`optimizing`) shows, and Apply stays focusable (`aria-disabled`). If nothing fits, the
  dialog stays open with a message (`tooLarge`, an alert), focus stays in the dialog (on Apply if it had gone), and
  `nowo-ui:image-crop:error` `{reason: 'size', bytes, maxBytes}` fires: the user crops a smaller part, or cancels; the
  input keeps the picked file meanwhile. **Set `max_bytes` about 5 % under the server's limit** (the comparison is on
  the exact bytes, but leave room for a limit counted differently), and keep the server's own limit: the browser step is
  a convenience, not a control.
- **The server must cap decoded pixels.** The browser decodes the picked image at full size before cropping, and the
  script cannot stop a crafted upload (a "pixel bomb") from reaching the server: keep a pixel limit there (Symfony's
  `Image` constraint `maxPixels` / `maxWidth` / `maxHeight`, or a header check before GD or Imagick), as without the script.
- **A circle is a mask, the stored image stays square.** Avatars are shown round by CSS (`border-radius`, the `avatar`
  partial), so a square keeps every option open. `bake_circle` (circle, PNG or WebP) makes the pixels outside the circle
  transparent instead, for images shown without CSS (e-mails, exports).
- **`aspect: free`** gives the frame the image's own proportions (within 1:3 and 3:1); the user zooms and moves inside
  it. There are no handles to resize the frame.
- **Orientation.** The image is decoded upright (`createImageBitmap(file, {imageOrientation: 'from-image'})`, else an
  `<img>`, which applies EXIF orientation too); the output has no EXIF (canvas encoders write none), so a rotated phone
  photo arrives with its real width and height.
- **Events.** The picked file's own `input` and `change` are stopped on `window` in the capture phase, so no target,
  bubble or later capture listener sees it. After "Apply" the script dispatches `input` and `change` with the crop. When
  the crop is refused or falls back (no file, a crop already on screen, `open` cancelled, a decode or encode error), the
  picked file's `input` and `change` are dispatched again, so host listeners always run.
- **Cancel (and Escape, and the close button) puts the previous file list back**: what the input held before this pick
  (taken when the picker opens or a file is dropped on it, else the last crop; empty after a form reset), or nothing. It
  dispatches `input` and `change` only if the input then differs from that list, which it does not, as no listener saw
  the picked file: so Cancel on an empty input fires nothing, and `data-nowo-ui-autosubmit` never posts an empty file.
- **One crop at a time.** A newer pick while an image still decodes cancels the older pick (Cancel semantics on its
  input) and crops the latest file. A pick while a crop is on screen gets `error` `{reason: 'busy'}` and goes on as
  picked. A session whose dialog was removed (a swapped body) is dropped. The dialog has `data-turbo-temporary` and ids
  unique per build, and copies left by a restored page snapshot are removed when a crop starts.
- **On the input, bubbling:** `nowo-ui:image-crop:open` `{file}` (cancelable: the file then stays as picked),
  `nowo-ui:image-crop:cropped` `{file, original, width, height, quality, attempts}`, `nowo-ui:image-crop:cancel`
  `{original, restored}`, `nowo-ui:image-crop:error` `{reason: decode|encode|replace|size|busy, original}` (the file
  stays as picked; with `size` the dialog stays open). A host that dispatches `change` itself on an input holding a crop
  crops it again: dispatch your own event instead, or remove the attribute.
- **Left as picked, no error:** no DataTransfer, canvas `toBlob` or `<dialog>`; a `multiple` or disabled input; a file
  that is not a raster image (SVG, PDF); an image the browser cannot decode (HEIC outside Safari). The server's
  validation decides, as without the script.

### Image crop accessibility contract

The kit does: the dialog's anatomy and labelling (`aria-labelledby` on the title), focus on the crop area when it opens
and back on the input when it closes, the instructions as the crop area's description (`aria-describedby`, read when
it takes focus), a labelled zoom slider (`input type="range"`, with `aria-valuetext` "Zoom 150%"), a polite status for
zoom changes from the keyboard, labelled buttons, Escape to cancel. Keys on the crop area: arrows move the image (with
Shift, further), `+` / `-` and Page Up / Page Down zoom, Home resets, Enter applies. Touch: one finger moves, two pinch
(the crop area has `touch-action: none`). axe (WCAG 2.1 AA) passes on the open dialog in light and dark mode. You do: a
label on the file input, and the translated texts (the PHP helpers do that). Tested by emulation (Chromium and WebKit,
desktop and phone); not on a real phone or with a real screen reader.

**CSP:** no style attribute and no inline script; the canvas is sized through its attributes. The `preview` image and the
`<img>` decoding fallback use `blob:` URLs: add `img-src blob:` where you use them. Tokens:
`--nowo-ui-image-crop-mask` (the dimmed area), `--nowo-ui-image-crop-frame` (the frame line),
`--nowo-ui-image-crop-width` (the dialog, default 32rem). The dialog is built by the script with the kit's classes
(`nowo-ui-dialog*`, `nowo-ui-btn*`), so `css_framework` slot classes do not apply to it.

### Host recipe: InstanceSettings image fields

InstanceSettingsBundle's `SettingImageType` builds the file input itself (child `file`); a host type extension adds the
crop per field, from the field's limits:

```php
use Nowo\InstanceSettingsBundle\Form\SettingImageType;
use Nowo\UiKitBundle\Form\ImageCrop;

final class SettingImageCropExtension extends AbstractTypeExtension
{
    /** Crop per image field (its name in the section form). */
    private const CROPS = [
        // SettingField::image('app_icon', …, minWidth: 512, minHeight: 512, square: true)
        'app_icon' => ['aspect' => 1, 'min' => 512, 'max' => 1024],
        // SettingField::image('logo', …, maxWidth: 2400, maxHeight: 800): free proportions; auto keeps transparency
        // (WebP or PNG); max_bytes 5 % under the field's maxBytes default (1 MiB)
        'logo' => ['aspect' => 'free', 'max' => 2400, 'max_bytes' => 996_000],
    ];

    public function __construct(private readonly TranslatorInterface $translator)
    {
    }

    public static function getExtendedTypes(): iterable
    {
        return [SettingImageType::class];
    }

    public function finishView(FormView $view, FormInterface $form, array $options): void
    {
        $crop = self::CROPS[$form->getName()] ?? null;
        if (null !== $crop && isset($view->children[SettingImageType::FILE])) {
            $file = $view->children[SettingImageType::FILE];
            $file->vars['attr'] += ImageCrop::attributes($crop, $this->translator);
        }
    }
}
```

Match the field: `max` at most its `maxWidth` / `maxHeight`, `min` at least its `minWidth` / `minHeight` (the image must
be large enough: the crop is never enlarged), `aspect: 1` for `square: true` (the crop is exactly square), and a
`format` among its `types` (`auto` gives WebP, PNG or JPEG, which are the three it accepts by default; use `jpeg` for a
JPEG-only field), and `max_bytes` about 5 % under its `maxBytes` (default 1 MiB, so 996 000), so a crop that would be
refused is made smaller in the browser first. InstanceSettings still re-encodes and checks everything on the server.

### Host recipe: avatars

```php
$builder->add('avatar', FileType::class, [
    'required' => false,
    'attr' => ['accept' => 'image/png,image/jpeg,image/webp'],
    // The server's own limits stay: size, pixels and types.
    'constraints' => [new Image(maxSize: '200k', maxWidth: 512, maxHeight: 512, maxPixels: 262_144, mimeTypes: ['image/png', 'image/webp', 'image/jpeg'])],
    // format auto (the default): WebP, or JPEG where the engine cannot encode WebP; max_bytes 5 % under the 200 KB limit
    ImageCropTypeExtension::OPTION => ['shape' => 'circle', 'max' => 512, 'max_bytes' => 190_000, 'preview' => 'avatar-preview'],
]);
```

```twig
<img id="avatar-preview" class="my-avatar-preview" alt="{{ 'profile.avatar_preview'|trans }}" hidden>
```

The stored image is square (store it as before); show it through the `avatar` partial, which makes it round. The
preview `<img>` shows the crop as soon as it is applied (a `blob:` URL), before anything is saved.

<a id="image-input-247"></a>
## Image input (2.47)

An image field that shows the image in its own box: the **stored** image when editing (or the effective **default**, with a
"Default" badge), and, as soon as a file is picked or dropped, a **local preview** of it (an object URL; nothing is uploaded
until the form is submitted). Replace, Remove and Undo sit in the same box. Opt in per FileType; without the option a
FileType renders exactly as before.

```php
use Nowo\UiKitBundle\Form\ImageCropTypeExtension;
use Nowo\UiKitBundle\Form\ImageInputTypeExtension;

$builder
    ->add('logo', FileType::class, [
        'required' => false,
        'mapped' => false,
        'label' => 'brand.logo',
        'attr' => ['accept' => 'image/png,image/webp'],
        ImageInputTypeExtension::OPTION => [
            'current_url' => $settings->logoUrl(),          // null / '' = nothing stored
            'default_url' => '/img/brand/default-logo.svg', // optional
            'remove_field' => 'removeLogo',                 // a sibling field of the same form
            'backdrop' => 'checkerboard',                   // checkerboard (default) | light | dark
        ],
        // optional: crop before upload; the crop's preview then targets the box
        ImageCropTypeExtension::OPTION => ['aspect' => 'free', 'max' => 1600],
    ])
    ->add('removeLogo', CheckboxType::class, ['required' => false, 'mapped' => false, 'label' => 'brand.remove_logo']);
```

```twig
{{ form_row(form.logo) }} {# renders the box, and the removeLogo row inside it #}
{{ include(nowo_ui_partial('scripts'), {script_names: nowo_ui_script_names()|merge(['image-input', 'image-crop'])}) }}
```

**API for hosts** (InstanceSettings `SettingImageType`, Beacon's profile picture and organization logo): the option takes
three values, everything else is optional.

| Option key | Value | Notes |
|------------|-------|-------|
| `current_url` | URL of the stored image, or `Closure(FormInterface $field): ?string` | The closure runs when the view is built (e.g. `fn ($f) => $f->getParent()?->getData()?->avatarUrl()`). |
| `default_url` | URL of the image used when nothing is stored | Shown with the "Default" badge, and again after Remove. Null = an empty box ("No image"). |
| `remove_field` | Name of a sibling field (CheckboxType) of the same parent form | Rendered inside the box only when something is stored; otherwise marked rendered and never printed. A name that is not a sibling throws a `LogicException` when the view is built. |
| `backdrop` | `checkerboard` \| `light` \| `dark` | What shows through transparent art. |
| `labels` | `replace`, `choose`, `remove`, `undo`, `default`, `empty`, `selected` (`%name%`), `removed`, `restored`, `drop`, `not_image` | Already translated; defaults from `image_input.*` (7 locales). |

`true` is the same as `[]`. URLs: http(s), protocol-relative, root-relative or relative, or `data:image/…;base64,`; any
other scheme, whitespace or a control character is refused; the template escapes them. A static `current_url` /
`default_url` that breaks these rules throws an `InvalidOptionsException` when the field is built (a programming error).
A `current_url` **closure** reads stored data, so its bad result (a legacy `javascript:` value, an unencoded
`/uploads/my photo.png`) never fails the form: the field renders without a stored image and one warning is logged
(percent-encode stored paths to keep them). URLs only ever reach `<img src>` and a data attribute fed back into it. The
option is refused with `multiple`. The input gets `accept="image/*"` unless the field sets one, and loses `required` while an
image is stored (keeping it must not need a new upload). The preview's `alt` is the field label (translated); `label: false`
gives `alt=""`.

**Behaviour** (`js/nowo-ui-image-input.js`, opt-in `script_names` entry `image-input`):

- Pick or drop a file → the box shows it at once; the status (a polite live region) says "Selected: <name>"; Undo appears.
  With the crop step, the box shows the cropped result after Apply (the crop's `-preview` targets the box; its object URL
  is adopted, not duplicated); Cancel leaves the box as it was.
- Remove (only when something is stored) → ticks the remove checkbox; the box shows the default (badge) or "No image";
  Undo appears. Picking a file after Remove unticks it.
- Undo → no picked file, checkbox unticked, the box as the page rendered it; focus goes back to Replace.
- Keyboard: the file input leaves the tab order (it stays visible to assistive technology, with its label, help and
  errors); Replace (a real `<button>`) opens the picker; Remove and Undo are buttons too. Every button is described by
  the field name, its help and its errors (`aria-describedby`), so two image fields on a page are told apart and
  validation errors are announced. Drag and drop on the box (highlighted, with the "Drop an image here" hint, while a
  file is dragged over it).
- The input carries one `aria-describedby` (help, then errors), whether the field is rendered by `form_row()` or
  `form_widget()`; `attr.title` / `attr.placeholder` are translated as in Symfony's themes.
- A box removed from the page (Turbo swap, dialog close) gives its preview's object URL back.
- A form `reset` paints the rendered state again; a box inserted later (dialog, Turbo frame) is enhanced too.
- Event: `nowo-ui:image-input:change` {state: `stored|default|empty|picked|removed`, file} on the root (bubbling).

**Without JavaScript**: the current image above the plain file input and the remove checkbox; the buttons stay hidden and
the form submits as any upload (the host reads the file and the checkbox as before).

**CSP**: no inline script or style. The local preview is a `blob:` URL: add `blob:` to `img-src` (the image crop step needs
it already), plus the host of `current_url` / `default_url` when it is not `'self'` (and `data:` if you pass data URIs).

**Theming**: slots `image_input`, `image_input_frame`, `image_input_preview`, `image_input_empty`, `image_input_badge`,
`image_input_controls`, `image_input_button`, `image_input_remove_field`, `image_input_status` ([THEME_SLOTS.md](THEME_SLOTS.md));
tokens `--nowo-ui-image-input-size`, `-backdrop-light`, `-backdrop-dark`, `-checker` ([THEMING.md](THEMING.md)). The partial
`image_input` can wrap a hand-written file input (it needs `data-nowo-ui-image-input-file`). 2.96.2: once enhanced, the
stylesheet hides the native input visually by its class `nowo-ui-image-input__file` or by that data attribute (and finds
the root by `nowo-ui-image-input` or `data-nowo-ui-image-input`), so a hand-written input with the attribute alone is
hidden too. It stays in the accessibility tree with its label; it is never `display: none`.

**Worker mode**: the type extension keeps nothing between requests; every value lives in the form view.

## Sortable

Reorder by pointer, touch and keyboard, within a list and between lists, over markup you own: kanban cards and columns,
a settings list, table rows. There is no partial and no third-party library. Load the script on the page (opt-in, not
in `nowo_ui_script_names()`):

```twig
{{ include(nowo_ui_partial('scripts'), {script_names: nowo_ui_script_names()|merge(['sortable'])}) }}
{# or, in a page's nowo_ui_scripts block #}
<script src="{{ asset('js/nowo-ui-sortable.js', 'nowo_ui_kit') }}" defer></script>
```

### Markup

| Attribute | On | Meaning |
|-----------|-----|---------|
| `data-nowo-ui-sortable="<scope>"` | root | Lists move items with every list whose root has the same scope, also across roots. Scopes let cards and columns nest on one board |
| `data-nowo-ui-sortable-list="<id>"` | list | May be the same element as the root. Its items are the nearest ones: a nested list keeps its own |
| `data-nowo-ui-sortable-item="<id>"` | item | The item, or something in it, must be focusable for the keyboard (see [the contract](#sortable-accessibility-contract)) |
| `data-nowo-ui-sortable-handle` | inside an item | Optional. With a handle only the handle drags, and on touch it drags at once. Also the class `nowo-ui-sortable__handle` for the look alone |
| `data-nowo-ui-sortable-axis="x\|y"` | list or its root | Default `y`. Lists are one row or one column; a wrapping grid is not supported |
| `data-nowo-ui-sortable-zone` | around a list | A wider drop area standing for the list inside it, such as a kanban column around its card list |
| `data-nowo-ui-sortable-disabled` | root, list or item | Nothing drags from it or lands in it |
| `data-nowo-ui-sortable-move="up\|down\|first\|last\|prev-list\|next-list"` | a `<button>` you draw inside an item | Only on a real `<button>`. Moves its item without a drag, through the same refusal, events, focus and announcements (`source: 'button'`). The route for WCAG 2.5.7, below. `up` and `down` mean earlier and later in the list, also on an `x` list. The kit draws nothing |
| `data-nowo-ui-sortable-ignore` | inside an item | No drag starts here. Buttons, form fields, labels, `summary`, native `audio` and `video`, `[role="button"]` and editable content already behave so; links do not, so a card whose title is a link still drags |
| `data-nowo-ui-sortable-label`, `data-nowo-ui-sortable-list-label` | item, list | Names in announcements. Default: the item's text (first 80 characters), the list's id |
| `data-nowo-ui-sortable-labels` | root | JSON wording, below |

```twig
<div data-nowo-ui-sortable="columns" data-nowo-ui-sortable-list="board" data-nowo-ui-sortable-axis="x" class="board">
  <section data-nowo-ui-sortable-item="{{ column.id }}" data-nowo-ui-sortable-label="{{ column.title }}" data-nowo-ui-sortable-zone>
    <h2><button type="button" data-nowo-ui-sortable-handle aria-label="Move {{ column.title }}"
                aria-keyshortcuts="Alt+ArrowLeft Alt+ArrowRight">⠿</button> {{ column.title }}</h2>
    <ul data-nowo-ui-sortable="cards" data-nowo-ui-sortable-list="{{ column.id }}" data-nowo-ui-sortable-list-label="{{ column.title }}">
      <li tabindex="0" data-nowo-ui-sortable-item="{{ card.id }}">{{ card.title }}</li>
    </ul>
  </section>
</div>
```

Content in a list that is not an item stays where it is: after the last item, an item is placed right behind that item.
In a list with no items, an item is appended to the list, so keep "add" buttons and empty messages outside the list
(they can be inside the zone). An empty list needs a `min-height` of your own unless a zone surrounds it.

An item inside another item of the same list does not count as an item: it has no position, nothing lands next to it, and
pressing or focusing it acts on the outer item. A real nested list inside an item (a tree) keeps its own items.

**Table rows:** put the list on the `<tbody>`, not the `<table>`. `Table::$rowAttributes` (2.34) can set the item attributes on a
`<tr>`, but the `table` partial has no attribute for the `<tbody>`. With the list on the `<table>`, an item moved into an empty
body is appended after the `<tfoot>`. Use your own table markup for a sortable table until the partial has such an option.

**Trees:** do not combine this with a `movable` `tree`, even though `item_attr` (2.34) makes it possible. The tree has its own
Alt+arrow handling and `draggable`, and both would act.

### Events: the host does the write

Bubbling `CustomEvent`s on the root of the destination list. With roots per column, listen on a common ancestor.

| Event | Cancelable | `detail` |
|-------|------------|----------|
| `nowo-ui:sortable:start` | yes, stops the drag | `{scope, id, listId, index, source}` (pointer only) |
| `nowo-ui:sortable:move` | yes, refuses the move | `{scope, id, listId, fromListId, index, fromIndex, source: 'pointer'\|'keyboard'\|'button', item}`, before the DOM changes |
| `nowo-ui:sortable:moved` | no | the same, plus `revert()`, after the DOM changed |
| `nowo-ui:sortable:cancel` | no | `{scope, id, listId, index, source, reason: 'escape'\|'refused'\|'lost'\|'same-place'}`, on the source's root, or on `<html>` when that root has left the page, so listen on an ancestor or the document. A pointer `start` is always followed by `moved` or `cancel`; a refused keyboard or button move has neither |
| `nowo-ui:sortable:reverted` | no | the `move` detail, on the origin's root |

`index` is the place among the other items of the list, so it is the final position. Refuse a move on `move`, which is
synchronous, so it cannot wait for anything: to ask with `window.nowoUiAskConfirm` (2.34), let the move happen, confirm on
`moved`, and `revert()` on a no. Do the write on `moved`, and on failure put the item back:

```js
document.addEventListener('nowo-ui:sortable:moved', async ({ detail }) => {
  let ok = false;
  try {
    const res = await fetch(url, { method: 'POST', body: new URLSearchParams({ id: detail.id, list: detail.listId, position: detail.index, _token: token }) });
    ok = res.ok;
  } catch {
    // A network failure is a failed write.
  }
  if (!ok && !detail.revert()) {
    location.reload(); // The page moved on since: only the server knows the order now.
  }
});
```

`revert()` restores the place, keeps focus and announces. It returns `false`, doing nothing, when it was already used; when
the same item has moved again since, or is being pressed or dragged now; when something else moved the item from where this
move put it; when the item or its list left the page; when the origin list is now inside the item or is disabled. Each of
those means the page no longer matches what the server has: reload.

A Turbo page render or a removed item cancels a drag (`reason: 'lost'`). A morph that keeps the item, such as a Turbo Stream with `method="morph"` or a frame render, does not: the drag goes on and the drop commits. Pause such updates between `start` and `moved` or `cancel`.

**The server decides.** Every value in these events comes from attributes in the page, and any script can dispatch them. They say what the user seems to want, nothing more. For each write, your endpoint must check CSRF, check that the user may edit the item and both lists, check that the item is really in `fromListId`, and clamp `index` to the current list. Never treat `scope`, a list id or an item id as proof of access.

**A scope is a name, not a boundary.** Any list on the page with the same scope accepts items, including lists in another part of the page. Use a different scope, or separate pages, for anything that must not mix, such as data of different tenants. `move` is the place to refuse in the page, and the server is the place that counts.

**User content.** Strip `data-nowo-ui-sortable*`, `name` and `id` from any user HTML rendered on a page that loads this script, and do not render it inside an item unsanitized. A planted attribute can add a drop target, shift the positions you receive, or stop the component working. A sanitizer that allows `data-*` by default is not enough on its own. This includes `data-nowo-ui-sortable-move`: a planted one on a `<button>` moves the real item on one click.

### Keyboard

Alt+Up / Alt+Down move within the list; Alt+Left / Alt+Right go to the previous / next list of the scope, in document
order, keeping the position where it can. On an `x` list the two swap, and Left and Right follow `dir="rtl"`. There is
no "grab" mode, and each press is one move. Keys do nothing inside form fields and editable content.

Keys and move buttons skip a list the user cannot reach: not rendered (`hidden`, `display: none`, a closed `<dialog>` or
`<details>`, another tab panel, `visibility: hidden`), inside `inert`, or outside the modal `<dialog>` the item is in. When none
is left, the item stays and the edge message is announced. A list with `display: contents` has no box and counts as not rendered.

A list collapsed with `height: 0`, clipped, off-screen or only `aria-hidden` still counts as reachable: use `hidden` for a collapsed list, or refuse on `move`.

### Touch

- **Handle:** `touch-action: none`, so it drags at once and never scrolls the page. Make it at least 24 by 24 CSS px.
- **Whole item:** a long press (250 ms) starts the drag. If the finger moves first (more than 8 px), the browser scrolls
  as usual and no drag starts; once a drag runs, scrolling is refused.
- **Auto-scroll:** near the edge of any scrolling ancestor, then of the page, in both directions.
- Prefer a handle where items fill the screen. Text in a whole-item card cannot be selected, on a touch screen or with a
  mouse, because the press belongs to the drag.
- A gesture ends even if a component stops `pointerup`. If everything is stopped, the next press clears it. A component can
  still keep a drag from starting by stopping `pointerdown`.

### Sortable accessibility contract

**The kit does:**

- Alt+arrows on the focused item or anything focusable in it; focus stays on the same element across the move.
- A polite live region (`[data-nowo-ui-sortable-live]`, `role="status"`) next to each root announces the grab, each
  move, a cancel, a refusal, a revert and the end of the list. The regions of a scope are created when an item takes focus; one
  created later speaks a moment after. `window.nowoUiAnnounceSortable(root, text)` speaks in it.
- `data-nowo-ui-sortable-move` buttons you draw run a move with no drag.
- Escape cancels a drag and does not reach a dialog around it.
- The placeholder and the moving copy are `aria-hidden`; the copy is `inert`.

**You do:**

- Make something in each item focusable: `tabindex="0"` on the item or, better, a `<button>` handle with an
  `aria-label`.
- Tell people the shortcut: visible help or `aria-describedby`, plus `aria-keyshortcuts` on the focusable element.
- **Give a way to move that does not need dragging (WCAG 2.5.7):** `data-nowo-ui-sortable-move` buttons, or a status select or a
  move menu of your own. The component does not draw one. Alt keys do not exist for a pointer-only user on a phone. A page without a non-drag way to move does not meet WCAG 2.5.7, whatever this component does.
- Pass translated wording: `data-nowo-ui-sortable-labels` takes the keys `grabbed`, `moved`, `movedToList`, `cancelled`,
  `refused`, `reverted`, `edge`, with `%label%`, and for the two move messages `%position%`, `%count%`, `%list%`. Default
  wording is English. Text is written with `textContent`, never as HTML. The default name is the item's `textContent`, so text
  hidden in a card can be announced, and so can the text of move buttons: set `data-nowo-ui-sortable-label` where that matters.

### Theming and hooks

Tokens `--nowo-ui-sortable-drop-bg`, `--nowo-ui-sortable-drop-line`, `--nowo-ui-sortable-ghost-shadow`,
`--nowo-ui-sortable-z` ([THEMING](THEMING.md)). Classes: `.is-dragging` on the item (the kit takes it out of the flow, and
it stays rendered and focusable), `.is-drop-target` on the list under the pointer, `.nowo-ui-sortable__placeholder`,
`.nowo-ui-sortable__ghost`, `.nowo-ui-sortable__handle`; `html[data-nowo-ui-sortable-active]` during a drag. No framework
defaults, so every `css_framework` behaves alike.

**CSP:** no `style=` in markup and no inline script or handler. Size and position of the placeholder and the copy go
through the CSSOM, which `style-src-attr 'none'` allows. The copy is never a clone, because in Chromium and WebKit cloning an
element makes a `style` attribute your policy blocked apply, on the clone and on the original, until the page reloads. Any
other script that clones such an element has that effect, so do not rely on `style-src-attr` alone to neutralize user content:
strip `style` from it too.

**The copy** is built node by node in a document with no browsing context, so nothing in it fetches, plays or runs while it is
built. It costs more than a clone: on a card of 2,000 elements the drag started 36 to 86 ms after the threshold, depending on the browser, against under 3 ms for a clone (desktop, once per drag, not measured on a phone). A normal card does not notice. Custom elements become plain elements,
keeping their light children, and shadow trees are left out, so an element that draws itself shows blank during the drag. Scripts, frames, media, styles and templates are removed, and an item that is itself one becomes an empty box. Also
left out: `id`, `name`, `form`, `for`, `style`, `is`, `tabindex`, `on*`, `formaction`, `ping`, `command`, `commandfor`, `popover*`,
`x-*`, `hx-*`, `v-*`, `ng-*`, `wire:*`, `data-controller`, `data-action`, `data-turbo*`, `data-hx-*`, `data-x-*`, `data-bs-*`,
`data-live-*`, `data-*-target`, `data-*-outlet` and `data-nowo-*`. Images stay, so an image in a card is requested again unless
it is cached. The copy is inserted in the item's own parent, so `.list > .card` rules keep applying, and with
`position: fixed`, so an ancestor with `overflow` does not clip it. An ancestor with `transform` or `contain: paint`
does clip it. Rules on `:last-child` may see it during a drag.

**Limits:** light DOM only, not inside a shadow root. One row or column per list. A dragged table row's copy does not
keep the column widths.

**Worth knowing:**

- Focus moving to an unrelated `<iframe>` cancels a drag in Chromium and WebKit (`reason: 'lost'`). The item stays. Passing the pointer over an iframe does not.
- `@media (any-pointer: coarse)` turns off the text selection and callout on whole items, so that also applies with a mouse on a touch laptop.
- The script is about 6.7 KB gzipped, loaded only by pages that opt in.
- Not run: Alpine and htmx around the copy (their attributes are removed, but a library that watches for new nodes will see one), Live Component morphs, a real screen reader.

### Testing on a real device

The automated tests send real touch input in Chromium only (emulation of a Pixel 7, through its input pipeline), and
synthetic events in Firefox and WebKit, which prove the script's logic and nothing about those engines' gestures. Nothing
here has been run on a phone. The biggest open risk is iPhone and the scroll guard, which is attached when the press starts:
WebKit may decide too early whether a touch can be stopped. Before relying on drag on touch, check `/kit/sortable` in `demo/symfony8` on **iPhone
Safari**, **Android Chrome** and, if you support it, **Firefox for Android**:

1. Swipe vertically starting on a card: the list scrolls, no drag starts. Do it fast and slowly.
2. Swipe sideways starting on a card: the board scrolls, no drag starts.
3. Hold a card still for about a quarter of a second: the copy appears under the finger. No link preview, callout,
   text selection, magnifier or context menu appears, also when holding on the card's link.
4. Keep moving without lifting: the page does not scroll with the finger and the address bar does not move.
5. Drag to another column: the placeholder follows. Hold at the screen edge: the board brings the next column in. Hold at
   the bottom edge of a long column: it scrolls.
6. Drop: the card lands where the placeholder was, and the card's link does not open.
7. Drag a column by its handle, and a step by its handle: the drag starts at once, with no long press.
8. Tap a card's link: it opens. Tap a handle: nothing moves.
9. While dragging, put a second finger down, or lock the phone and come back: no copy or placeholder stays behind.
10. With VoiceOver and TalkBack: the announcements are heard, and the arrow buttons on a card, a column and a step move it, with focus staying on the button.
11. After each of steps 1 to 9, swipe the page: it still scrolls. A copy left on screen or a page that will not scroll is a failure.
12. Tap a card, then swipe at once. No copy appears after a quarter of a second.
13. On iPhone: a card with a text field in it (whole item, no handle). The field still takes focus and typing.
14. On iPhone: a card with audio or a video that plays. Nothing keeps playing after a drag.
15. On iPad, with and without a trackpad, and on a touch laptop: repeat steps 1, 3 and 4. A link or image in a card must not start the system's own drag.
16. Drag from near the screen edge on Android with gesture navigation, and rotate the phone mid-drag: no copy or placeholder stays behind.
17. With VoiceOver and TalkBack: activate a link in a card right after moving another card; it opens.

If 1, 3 or 4 fail on a device, use handles and keep the non-drag route as the main path there. On iPhone, the likely fix for 4 is in the kit, not in your page: report it. Steps 13, 14 and 15 use the "Rich card" on the same page: it has a text field, audio that loops, and an image.

Demo: `/kit/sortable` in `demo/symfony8`; `make -C demo/symfony8 test-e2e-sortable`.

## Overlays and the shell (2.28)

`js/nowo-ui-overlay.js` (also bundled into `nowo-ui-dialog.js` and `nowo-ui-side-panel.js`) keeps one count of the
modal overlays open on the page, shared by UiKit, host scripts and other bundles:

```js
const handle = window.NowoUiOverlay.acquire(drawerElement, { kind: 'drawer' });   // on open
handle.release();                                                                   // on close (idempotent)
```

| Option | Default | Meaning |
| --- | --- | --- |
| `kind` | `host` | `dialog` \| `side-panel` \| `drawer` \| `host` |
| `inertShell` | `true` | While the handle lives, every shell region (`[data-nowo-ui-shell] > header`, `[data-nowo-ui-aside]`, `[data-nowo-ui-overlay-region]`) that neither contains nor is inside an owner gets `inert` (+ `data-nowo-ui-overlay-inert`). `false` for top-layer dialogs (the browser already makes the page inert) |
| `closeOnBackdrop` | per kind: `dialog` / `host` `false`, `side-panel` / `drawer` `true` | Read back as `handle.closeOnBackdrop`; the owner closes on a backdrop click only when it is true |

- **Events** on `document` after each change: `nowo:overlay-open` / `nowo:overlay-close`, `detail: {depth, kind,
  owner}` (`depth` after the change; `close` with `depth: 0` = every overlay closed). The names are a DOM contract
  between nowo bundles (ChatKit's dock listens), not a `nowo-ui:` event.
- **Root marker:** `<html data-nowo-overlay="<depth>">` while depth > 0, for CSS such as
  `html[data-nowo-overlay] .site-footer { visibility: hidden; }`.
- **Owners in 2.28:** every dialog opened by `nowo-ui-dialog.js` (`kind: 'dialog'`), the remote form dialog, and the
  side panel while it is a drawer (`kind: 'side-panel'`).
- **Host regions:** mark your own header / sidebar / footer with `data-nowo-ui-overlay-region` to make them inert under
  drawers. Never mark toast stacks or live regions (an inert live region is not announced).
- **Safety:** only attributes the registry wrote are removed; an `inert` the host set before, or wrote while an overlay
  was open, stays. Handles of owners removed from the DOM are dropped on the next change, and `pagehide` releases all.
  Without `inert` support the same regions get `aria-hidden="true"`.
- **Layers:** see [THEMING — Layers](THEMING.md#layers-public-api-228).

## Menus in the top layer (2.94)

A `<details>` menu (the `menu` partial without `popover`, the default; the `kebab` partial without `popover`) used to
draw its panel `position: absolute` under the toggle, inside the page: a table scroller (`.nowo-ui-table-wrap` has
`overflow-x: auto`), a card with `overflow`, or any `contain` ancestor clipped it, and it never opened upward. Since 2.94
`js/nowo-ui-popover.js` (a default runtime) promotes the panel of an open `<details>` menu to the browser **top
layer** — no markup, option or API change:

- when the `<details>` opens, the panel gets `popover="auto"` and `data-nowo-ui-menu-layer` (`anchor` or `script`, by
  script) and is shown
  with `showPopover()`; no `overflow` / `contain` ancestor clips it, inside dialogs, tables and cards alike;
- it is anchored to its toggle: below it, **inline-end edges aligned** (`nowo-ui-menu--start`: inline-start edges);
  with CSS anchor positioning (`position-area` + `position-try-fallbacks: flip-block, flip-inline`) where the browser
  has it, else by script (flipped above without room below, clamped to the viewport, re-placed on scroll / resize and
  when the panel's size changes); as a last resort the panel is capped at `max-height: min(70vh, 32rem)` and scrolls,
  and when it still fits on neither side it goes to the side with more room, shrunk to it;
- the panel stays where it is in the DOM: Tab order, the dialog runtime's outside click / Escape (focus back on the
  `<summary>`), focus return after a dialog opened from an item, and the context menu that mirrors the kebab are
  unchanged. The popover's own light dismiss closes the `<details>` too; Escape inside a modal dialog closes the menu
  first, the dialog stays;
- items a host injects into the panel just before it opens (a shared `<template>` cloned on the first open, on
  `click` or on the `<details>` `toggle`) are measured: the placement is redone on the next frame and on any resize;
- closing the `<details>` hides the popover and removes the attribute and the inline styles;
- Turbo: on `turbo:before-cache` every promoted panel is closed and handed back, so the snapshot holds the plain
  markup; a restored panel that still carries `data-nowo-ui-menu-layer` is cleaned and promoted again; a menu removed
  without a toggle (a Turbo Stream, a Live re-render, a sortable move) drops its listeners, and one moved while open
  is promoted again;
- while open the panel's rules are not `:where()` (`margin-block` with `!important`): a host `max-height` or margin
  for it does not apply then. RTL kebabs and host `<details>` menus without a `--start` / `--end` modifier are aligned
  to the toggle's inline end.

Left as before: browsers without the Popover API (the 2.93 placement), a `sheet: true` kebab while its bottom sheet
applies (40rem and below), and `popover: true` menus (already in the top layer, `nowo-ui-popover.ts`). A host stylesheet
that positions the panel of a `<details>` menu itself (`top` / `inset-inline-end` on `.nowo-ui-popover` or
`.nowo-ui-menu__panel`) no longer applies while it is open: the top-layer placement wins.

## Menu semantics (2.28)

`menu_semantics` on the `menu` partial (or `nowo_ui_kit.theme.menu_semantics`) sets the ARIA of **popover** menus with
items (`<details>` menus are left alone; 2.90: a popover with free `content` is always `disclosure`, because free
content has no menu items):

| Value | Markup |
| --- | --- |
| `null` (default) | As 2.27: toggle `aria-haspopup="menu"`, a plain list |
| `menu` | APG menu button: toggle `aria-haspopup="menu"` + `aria-controls`, panel `role="menu"` labelled by the toggle, `li role="none"`, items `role="menuitem"` `tabindex="-1"` (2.78: Action entries too, and the `<form>` of a POST Action `role="none"`); `nowo-ui-popover.js` adds ArrowDown / ArrowUp on the toggle (open on the first / last item), ArrowDown / ArrowUp / Home / End roving focus, Tab closes |
| `disclosure` | No `aria-haspopup`; toggle `aria-controls` the panel (a list of links and buttons) |

Use `menu` for action menus (`page_actions`, the split header's "more"), `disclosure` for navigation lists. UiKit 3.0
will default to `disclosure`.

### Menu toggle badge (2.90)

A dot or a short badge on the toggle of the `menu` partial, with a text alternative:

```twig
{{ include(nowo_ui_partial('menu'), {label: 'Inbox', icon: 'more', display: 'icon', items: items,
    toggle_badge: unread, toggle_badge_label: unread ~ ' unread'}) }}
```

| `toggle_badge` | Drawn |
| --- | --- |
| `true` | a dot |
| int | the count, `99+` above 99; `0` or less draws nothing |
| string | digits count as an int; anything else as is, cut to 4 user-perceived characters (graphemes with `ext-intl`, so an emoji or an accented letter is never split; code points without it); blank draws nothing |
| `'auto'` | a dot shown by CSS while the menu holds a `[data-nowo-ui-badge]` other than `"0"` / `""` (counts the host updates live); the root gets `data-nowo-ui-menu-badge="auto"` and `nowo-ui-popover.js` mirrors the state into the hidden label |

The badge is `<span class="nowo-ui-menu__badge" aria-hidden="true">`; the meaning goes to the toggle's accessible name as
a visually hidden `, <toggle_badge_label>` (default `menu.has_updates`, "New items"), so it never rests on the colour alone
(WCAG 1.3.3 / 1.4.1). With a badge an icon-only toggle drops its `aria-label` and its `title`: its name is the
visually hidden label plus the badge label, announced once. Tokens `--nowo-ui-menu-badge-bg`, `--nowo-ui-menu-badge-fg`,
`--nowo-ui-menu-badge-size`; forced colours use `Mark` / `CanvasText`. `panel_attr` adds attributes to the panel (no `on*`; the kit's own `id`, `popover`, `role`, `aria-labelledby`,
`aria-controls` and `data-nowo-ui-popover-panel` are dropped).

## Header priority «more» menu (2.90)

A crowded header end row (search, theme, language, notifications, timer, user menu) folds its secondary controls into a
«more» disclosure on narrow screens. List the controls in `header_end_items` of `app_shell_open` / `app_shell`
(`header_end` stays, printed first and unchanged):

```twig
{{ include(nowo_ui_partial('app_shell_open'), {
    brand_html: brand_html,
    header_end_items: [
        {key: 'search', html: search_html},                                 {# always visible #}
        {key: 'theme', html: theme_html, overflow: true, label: 'Theme'},   {# folds below the breakpoint #}
        {key: 'locale', html: locale_html, overflow: true, label: 'Language'},
        {key: 'timer', html: timer_html, overflow: 'dynamic', overflowed: timer_running == false, label: 'Timer'},
        {key: 'user', html: user_html},
    ],
    header_overflow_at: 'narrow',
}) }}
```

| Option | Values |
| --- | --- |
| `header_end_items` | list of `{key, html, overflow?, overflowed?, label?}`. `key`: `^[a-z0-9-]{1,40}$`, unique, printed as `data-nowo-ui-header-item` (a malformed item throws). `html`: trusted pre-rendered HTML, printed raw like `header_end`. `overflow`: `false` (default) \| `true` \| `'dynamic'`. `overflowed`: initial state of a dynamic item (`true` = in the panel). `label`: escaped; shown next to the control in the open panel (`null` = none) |
| `header_overflow_at` | `phone` (default, up to 40rem) \| `narrow` (up to 48rem) \| `tablet` (up to 64rem) \| `never` (no folding: the items' HTML in the given order, the 2.88 header). Fixed presets: custom properties cannot drive `@media`, and a free length would need inline CSS |

**Order.** The row items (`overflow: false`, then the dynamic items that start in the row), the «more» toggle, then the
panel (the dynamic items that start in it, then the `overflow: true` items), each group in the given order. DOM order is
the visual order at every width, so the Tab order is too (WCAG 2.4.3); the folding items therefore sit at the end of the
row on desktop as well. The kit user menu (`show_user_menu`) stays after them.

**One instance of every control.** The panel is the popover (`<div popover data-nowo-ui-header-overflow>`) of a kit
`menu` (popover, disclosure: `aria-expanded` + `aria-controls`, no `aria-haspopup`; Escape and light dismiss from the
popover API; focus back on the toggle). Above the breakpoint the kit CSS gives the menu and its panel
`display: contents` and hides the toggle, so the controls sit in the row as normal children; below it the toggle shows
and the panel is a normal popover under it. Permissions, badges, Stimulus controllers and nested popovers (a language
menu inside the panel) stay single-source. The toggle is printed only when an item may fold, and hidden while the
panel holds no item. Each item is wrapped in `<div class="nowo-ui-header-item" data-nowo-ui-header-item="<key>">`; its
`label` is `<span class="nowo-ui-header-overflow__label" aria-hidden="true">` after the HTML (visually hidden in the
row), so give icon-only controls an accessible name that contains it.

**Badge roll-up.** While a folded item contains a `[data-nowo-ui-badge]` other than `"0"` / `""`, the toggle shows a dot
(and its hidden label says "New items"); only below the breakpoint, where the toggle shows.

**Dynamic items.** For a control whose place depends on state (Beacon's running timer), use `overflow: 'dynamic'` and
flip the item's attribute:

```js
document.querySelector('[data-nowo-ui-header-item="timer"]').setAttribute('data-nowo-ui-overflow', running ? '0' : '1');
```

`nowo-ui-popover.js` watches only `data-nowo-ui-overflow` on `[data-nowo-ui-header-item][data-nowo-ui-overflow-dynamic]`
and moves that same element — no re-render, no clone — between the end of the row (just before the toggle, `0`) and the
start of the panel (`1`), with `Element.moveBefore()` where supported (state and focus kept) and `insertBefore()`
otherwise (focus restored). If the panel is open and becomes empty, it closes and the focus goes to the moved item.
Without JavaScript the item stays where the server put it. Without `moveBefore()` a move disconnects and reconnects the
Stimulus controllers inside: keep timer state in data attributes or a store, not in the controller instance.

Demo: `/demo/header-more` (`?at=phone|narrow|tablet|never`).

## Compact header (2.27)

A per-request presentation of the page header: in **compact**, the breadcrumb and the page actions move into the top
bar (between the brand and the right-hand controls), the page header below keeps only a visually hidden `h1` (plus the
status badge, tabs and any toolbar left), and the content starts right under the bar. UiKit renders; the host decides
(for example from a user preference) and fills the bar. Nothing changes until you opt in.

**1. Choose the presentation per request** — the option, else the request attribute, else the config:

```php
use Nowo\UiKitBundle\Shell\HeaderPresentation;

// kernel.request listener (request scope: safe in FrankenPHP workers)
$request->attributes->set(HeaderPresentation::ATTRIBUTE, $user->prefersCompactHeader() ? 'compact' : 'standard');
```

```yaml
nowo_ui_kit:
    header:
        presentation: standard   # default for every request without the attribute
        compact_actions: bar     # page (default) | bar: in compact, header.actions leave the page header
```

**2. Fill the bar** in the signed-in layout, from the same source:

```twig
{% set _compact = nowo_ui_header_presentation() == 'compact' %}
{% set header_context = _compact ? include(nowo_ui_partial('header_context'), {
    actions: page.header.actions ?? [],          {# View\Action list; or action_items: [{label, href?, icon?, attr?}] #}
    actions_attr: {'data-controller': 'page-actions'},
    home_href: path('dashboard'),
    crumbs: nowo_ui_breadcrumb_kit_trail(),      {# or header: page.header, or a list of View\Crumb / {label, href?} #}
}) : '' %}
{{ include(nowo_ui_partial('app_shell_open'), {brand_html: brand_html, header_end: header_end, header_context: header_context}) }}
{# …and do not print your own breadcrumb above the page when _compact: one breadcrumb nav per page #}
```

`app_shell` takes the same `header_context` option or the block `nowo_ui_shell_header_context`; the legacy `shell`
partial takes the option. A blank value renders nothing (2.26 markup). The scaffolds and `nowo_ui_page_header()` follow
the request attribute; `nowo_ui_page_header(header, {presentation: 'compact'})` forces one page.

**3. Load the collapse script** (opt-in):

```twig
{{ include(nowo_ui_partial('scripts'), {script_names: nowo_ui_script_names()|merge(['header-crumbs'])}) }}
```

Behaviour and accessibility:

- **Order** (DOM = visual = Tab): burger, brand, page-actions trigger, home link, "‹" (phones), the breadcrumb links
  (first level, "…", the visible levels; the current level is not focusable), then `header_end`. The host skip link
  still targets `main`.
- **Breadcrumb:** one line at every width, each label truncated with an ellipsis and its full text in `title`; the
  current level shrinks last (`--nowo-ui-header-crumbs-current-min`). With more than `max_visible` levels (default 3;
  2 gives first, "…", current) the middle ones go behind "…", an APG disclosure (`aria-expanded`, `aria-controls`)
  whose panel is a native `[popover]` list of links: Escape closes it and returns focus, an outside click or a link
  closes it. Without the script (or the Popover API) the whole trail shows. On phones (≤ 30 rem) only "‹" (the nearest
  linked ancestor, named "Up to …") and the current level show — CSS only.
- **Data:** `crumbs` wins, then `header` (`own` / `kit` / `auto` like the page-header trail), then BreadcrumbKit's
  default trail. The first level is dropped when it is `home_href` (path compared, query ignored; never the only
  level; `crumbs_options: {drop_home_crumb: false}` keeps it). `nowo_ui_breadcrumb_kit_trail()` ignores
  `nowo_ui_kit.breadcrumbs.breadcrumb_kit`, so a host that turned BreadcrumbKit off in page headers can still feed the
  bar. Labels are escaped; BreadcrumbKit's icon HTML is not printed. Hrefs with an unsafe scheme are dropped (the
  level renders as text): only relative URLs, `#…`, `http`, `https` and `mailto` are kept — the same rule for
  `home_href` and the `page_actions` hash items (`nowo_ui_safe_href()`).
- **Page actions:** the `page_actions` partial is the split header's square "more" menu (`aria-haspopup="menu"`,
  popover panel, confirm dialogs after it) with the `grid` icon and the name "Page actions". Hash items without `href`
  are `<button type="button">`s that keep only their `data-*` / `aria-*` attributes (Stimulus actions; `on*` is refused,
  `style`, `type`, `formaction`… are dropped).
  The bar aligns the menu `start`, so the panel opens towards the content.
  2.52.2 (WCAG 2.4.3): an item that forwards its click to a dialog trigger the page keeps `hidden` (symfony-beacon's
  `opens:` items) gets the focus back when that dialog closes — any kit dialog: confirm (`nowo-ui-confirm.js`, the
  `confirm-dialog` peer), remote form (both drivers), `dialog`. The kit records the clicked menu item (capture phase);
  on close focus goes to the first of: the opener, the item, the toggles of the menus around it (innermost first) that
  is connected and focusable — never a hidden element. The item is in the closed menu by then, so in practice the
  page-actions toggle. A host script that opens a dialog some other way can name the invoker first:
  `window.nowoUiRecordOpener(item, fallback?)` (used by the next dialog that opens within one second). Visible
  triggers keep getting the focus back as before.
- **Page header in compact:** one `h1`, `visually-hidden`; no intro, breadcrumbs or back link; status badge, toolbar
  and tabs stay. `data-nowo-ui-page-header-empty` marks a header with nothing visible left; utilities on the
  `page_header` slot (`mb-6`) beat the kit's reset, so add `[data-nowo-ui-page-header-empty] { margin-block-end: 0; }`.
  Host `page_header` overrides receive `presentation` and `title_hidden`.
- **Width:** UiKit guarantees the slot's own floor (trigger + home + "‹" + the current level's minimum, about
  10.5 rem); the width of your `header_end` is yours — fold controls into the user menu on phones if needed.
- **RTL:** logical properties throughout; "‹" is mirrored; set `--nowo-ui-header-crumbs-separator-rtl` for a
  directional separator (`"«"`).
- **Theming / CSP:** slots `app_header_context`, `header_context*`, `header_crumbs*`, `page_actions`
  ([THEME_SLOTS](THEME_SLOTS.md)) and the `--nowo-ui-header-*` tokens ([THEMING](THEMING.md#compact-header-227)); no
  inline style, script or handler.

**Twig API** (all request-scoped and stateless, safe in FrankenPHP workers):

| Name | Kind | Returns / use |
| --- | --- | --- |
| `nowo_ui_header_presentation(presentation = null)` | function | `'standard'`, `'compact'` or (2.39) `'inline'`, `'no_intro'`, `'no_title'`, `'no_header'`: a valid option, else the request attribute `_nowo_ui_header_presentation` (the current request, then the main one, so `render(controller())` follows the page), else `nowo_ui_kit.header.presentation`; invalid values are ignored |
| `nowo_ui_header` | global | the `Nowo\UiKitBundle\Shell\HeaderPresentationResolver` behind that function: `nowo_ui_header.resolve(option)`, `nowo_ui_header.isCompact(option)`, `nowo_ui_header.compactActions()` (`'page'` \| `'bar'`). Partials read it with `nowo_ui_header\|default(null)`, so a Twig environment without UiKit's extension still renders them (standard, unless `presentation` / `title_hidden` is passed) |
| `nowo_ui_breadcrumb_kit_trail(collection = null, context_key = '')` | function | BreadcrumbKit's trail as `list<View\Crumb>` (a level with `linkEnabled: false` has no href); `[]` without BreadcrumbKit; ignores `nowo_ui_kit.breadcrumbs.breadcrumb_kit` |
| `nowo_ui_safe_href(href)` | function | the href when its scheme is safe (relative, `#…`, `http`, `https`, `mailto`, checked as a browser reads it), else `null` |
| `nowo_ui_header_crumbs(crumbs = null, header = null, options = {})` | function | the `Nowo\UiKitBundle\Shell\HeaderCrumbs` model the `header_crumbs` partial renders — `items` (`{label, href, middle, current}`, translated labels), `panel` (the levels behind "…"), `up` (`{label, href}` or null), `isEmpty()`, `isCollapsible()`; options `home_href`, `drop_home_crumb` (default true), `max_visible` (default 3, at least 2). Use it for a host-made trail with the same rules |

```twig
{% set trail = nowo_ui_header_crumbs(nowo_ui_breadcrumb_kit_trail(), null, {home_href: path('dashboard')}) %}
{% if nowo_ui_header.isCompact() and not trail.isEmpty() %}…{% endif %}
```

**Truncated labels stay complete for assistive technology:** every level's text in the DOM is the full label (only CSS
cuts it with `text-overflow: ellipsis`), so its accessible name is the full text, and each level also carries `title`
with the full label for pointer users.

Demo: `/demo/compact-header` in `demo/symfony8` (`?presentation=standard`, `?dir=rtl`).

<a id="page-header-variants-239"></a>

### Page header variants (2.39)

Four more presentations for a "page header" preference, through the same option, request attribute and config
(`HeaderPresentation::Inline`, `NoIntro`, `NoTitle`, `NoHeader`). Unlike `compact`, nothing moves to the top bar:
breadcrumbs, back link, status badge, toolbar and tabs stay in the page header.

| Presentation | Page header |
| --- | --- |
| `inline` | the intro on the title's row, on one baseline; it wraps under the title when the row is short |
| `no_intro` | no intro |
| `no_title` | the title stays the page's `h1`, `visually-hidden` (screen readers still get it) |
| `no_header` | both: no intro, `h1` visually hidden |

```php
// kernel.request listener: compact wins, else the person's page header preference
$request->attributes->set(HeaderPresentation::ATTRIBUTE, $compact ? 'compact' : $prefs->pageHeader()); // e.g. 'no_intro'
```

The root gets `nowo-ui-page-header--<value>` (underscores as hyphens: `--no-intro`) and
`data-nowo-ui-page-header="<value>"`; `standard` renders the 2.38 markup byte for byte. Host `page_header` overrides
receive `presentation` and `title_hidden` (`true` for `no_title` / `no_header`; `intro` is already `null` for
`no_intro` / `no_header`). Hooks for your own headers that should follow the same preference:
`[data-nowo-ui-page-header='inline']` and friends, or the request attribute itself. Tokens:
[THEMING](THEMING.md#compact-header-227).

<a id="tabs-and-actions-on-one-row-248"></a>

### Tabs and actions on one row (2.48)

A show page with tabs prints the title, then the toolbar, then the tabs on their own row. `tabs_inline: true` puts the
tabs (at the start) and the toolbar (at the end) on **one** row under the title; on a narrow screen the toolbar wraps
under the tabs.

```twig
{{ nowo_ui_page_header(header, {tabs_inline: true}) }}
{# or: include('@NowoUiKit/page/_page_header.html.twig', {header: header, tabs_inline: true}) / the page_header partial #}
```

It applies only when the header has tabs (`PageHeader::withTabs()`) and the value is exactly `true`; otherwise the
output is the 2.47 one byte for byte. The tabs keep the `tabs` partial (region `area-nav`, `aria-current` on the active
tab), `actionsLayout: split` keeps its icon buttons and "more" menu, and the root gets
`nowo-ui-page-header--tabs-inline`; the row is `.nowo-ui-page-header__bar`. Host `page_header` overrides receive
`tabs_inline`.

<a id="form-level-errors-in-the-form-scaffolds-281"></a>

## Form-level errors in the form scaffolds (2.81)

The errors of the **root** form (`form.vars.errors`: `$form->addError(new FormError(...))`, the CSRF error, errors
bubbled up from children with `error_bubbling`) used to be printed by no scaffold, because the child loop only renders
the fields. `page/form.html.twig` (`FormPage`), the settings section form (`SettingsSection`) and the wizard step form
(`WizardPage`) now print them above the fields, like the auth scaffold does:

```html
<form name="item" aria-describedby="item_root_errors" ...>
  <div id="item_root_errors" class="nowo-ui-form-errors" role="alert" data-nowo-ui-region="form-errors">
    <ul>...<li>Saving failed</li>...</ul>   <!-- form_errors(form): escaped; the UiKit form theme adds the ids -->
  </div>
  ...fields...
```

- The box is the `form_errors` slot (`nowo-ui-form-errors`), `role="alert"`, and the `<form>` gets
  `aria-describedby` pointing at it (a `formAttributes: ['aria-describedby' => ...]` of the host wins).
- Nothing changes for a form without root errors: no box, no attribute, the 2.80 markup.
- **No double rendering.** The box is part of the *default* body: in `page/form.html.twig` it sits inside the
  `nowo_ui_form_body` block, and the settings / wizard forms print it from the `section_form` / `wizard_form`
  partials. A host that overrides the block (or the partial) and prints `form_errors(form)` itself replaces the
  default, so the message shows once. A host that keeps `{{ parent() }}` **and** prints `form_errors(form)` should
  pass `rootErrors: false` (`new FormPage(..., rootErrors: false)`, `SettingsSection(..., rootErrors: false)`,
  `new WizardPage(..., rootErrors: false)`; default `true`).
- A host that overrides `nowo_ui_form_body` (or the partials) and prints `form_errors(form)` itself should also pass
  `rootErrors: false`: `FormPage` adds `aria-describedby="{form id}_root_errors"` to the `<form>` whenever it is on and
  the form has errors, so without the opt-out that reference would dangle.
- Messages go through `form_errors(form)`, so they are escaped and follow the form theme.

<a id="tab-overflow-buttons-280"></a>

## Tab overflow buttons (2.80)

By default a row of tabs that does not fit wraps onto a second line. Opt in to keep it on **one row** that scrolls
sideways, with a large chevron button on each side that still has hidden tabs:

```yaml
# config/packages/nowo_ui_kit.yaml — every `tabs` partial (both levels, the page header area nav included)
nowo_ui_kit:
    theme:
        tabs_overflow: scroll_buttons   # default: none (the 2.79 markup, byte for byte)
```

```twig
{# or one tab row only (the partial option wins over the config, `overflow: 'none'` turns it off again) #}
{{ include(nowo_ui_partial('tabs'), {items: items, level: 'secondary', overflow: 'scroll_buttons'}) }}
```

The runtime is `js/nowo-ui-tabs-overflow.js`. With `theme.tabs_overflow: scroll_buttons` the `scripts` partial loads it
by itself; a host that only passes the partial option adds it:
`script_names: nowo_ui_script_names()|merge(['tabs-overflow'])`. It is CSP-safe (external file, the `scripts` partial's
nonce, no inline handlers or styles) and binds by delegation. A `MutationObserver` adopts rows added later (Turbo
visits, Turbo morphs, Stimulus re-renders), re-measures a row whose tabs or labels change or whose buttons get their
`hidden` attribute written back by a morph, and releases rows removed from the page; a `ResizeObserver` follows the row
and its tabs (tabs added later included). Covered by unit tests on DOM mutations; Live Component morphs were not tested
in a real Live Component app.

| What | Behaviour |
| --- | --- |
| Row | One line (`flex-wrap: nowrap`), scrolls sideways; once the runtime runs the scrollbar is hidden (touch, trackpad and wheel-with-Shift still scroll it). Without the runtime the native scrollbar stays, so every tab stays reachable |
| Buttons | `<button type="button">` before and after the `<nav>` ("Scroll tabs left" / "Scroll tabs right" as `aria-label` and `title`, keys `tabs.overflow.scroll_left` / `.scroll_right`, 7 locales; 2.84.1, before: "Previous tabs" / "More tabs"; each draws its own chevron pointing to its side). Rendered `hidden` and absolutely positioned over the row's edges, so showing or hiding them never moves the tabs. One shift can remain: with classic (non-overlay) scrollbars, an overflowing row loses its scrollbar's height when the runtime starts and hides it (overlay scrollbars — macOS, phones — have no height, so no shift) |
| Visibility | A button shows only while tabs are hidden on its side, together with a fade on that edge (scroll-driven mask; without scroll-driven animations the runtime's `data-nowo-ui-tabs-overflow-start` / `-end` on the root drive it) |
| Hover | Hovering a button with a mouse scrolls continuously toward its side; it stops when the pointer leaves, at the end (where the button hides), when the window loses focus or when the page is hidden |
| Click / keyboard | Click, Enter or Space pages by whole tabs (2.83: the first tab cut or hidden on that side becomes the first / last visible one; about one visible width, 85 %, when no tab can be measured), smoothly; the buttons are in the Tab order |
| Whole tabs (2.83) | The row has `scroll-snap-type: inline proximity` and its tabs `scroll-snap-align: start`, so it settles with a tab right after the start chevron (a swipe still moves freely). On load the current tab is shown and the row nudged to a tab boundary; when the last tab is current and the row has no room left the runtime leaves an empty tail after it (`--nowo-ui-tabs-overflow-tail`, set through the CSSOM). 2.84.1: the tail is set (never added to a previous one) from the scroll range without it, is never wider than the tabs' own overflow (a row a few px too wide gets none: it rests at its end with only its first tab cut), and is dropped when the row fits or its overflow shrinks below it (resize), with the scroll position clamped. Opt out of the snap: `--nowo-ui-tabs-overflow-snap: none` |
| Focus | A focused tab is scrolled into view on the next frame, instantly (WebKit's own focus reveal cancels a smooth scroll), clear of the button or the edge fade, whichever is wider (`scroll-padding-inline` uses the same max); the current tab (`aria-current="page"`) is scrolled into view, without motion, on load. A focused button that hides at the end gives the focus to the edge tab |
| Reduced motion | `prefers-reduced-motion: reduce` (or `data-motion="reduce"` on `<html>` / `<body>`): no hover scroll, no smooth scroll — a click jumps |
| RTL | The sides are logical: the start chevron is on the right and the chevrons flip; the runtime swaps the names ("Scroll tabs right" on the start one) from `data-nowo-ui-tabs-overflow-label-rtl` |

It works for both levels (`level: primary` slot `tabs`, `level: secondary` slot `tabs_secondary`), with Bootstrap,
Tailwind and the semantic classes, and with every `data-tab-style` (`icon` mode: the label tooltip is anchored to the
tab with CSS anchor positioning where supported, so the scrolling row does not cut it). Markup:

```html
<div class="nowo-ui-tabs-overflow nowo-ui-tabs-overflow--primary mb-3" data-nowo-ui-tabs-overflow="scroll_buttons">
  <button type="button" class="nowo-ui-tabs-overflow__button nowo-ui-tabs-overflow__button--start" data-nowo-ui-tabs-overflow-button="start" aria-label="Scroll tabs left" title="Scroll tabs left" data-nowo-ui-tabs-overflow-label-ltr="Scroll tabs left" data-nowo-ui-tabs-overflow-label-rtl="Scroll tabs right" hidden>…</button>
  <nav class="nowo-ui-tabs nav nav-tabs" aria-label="Sections" data-nowo-ui-tabs-overflow-strip>…</nav>
  <button type="button" class="nowo-ui-tabs-overflow__button nowo-ui-tabs-overflow__button--end" data-nowo-ui-tabs-overflow-button="end" aria-label="Scroll tabs right" title="Scroll tabs right" data-nowo-ui-tabs-overflow-label-ltr="Scroll tabs right" data-nowo-ui-tabs-overflow-label-rtl="Scroll tabs left" hidden>…</button>
</div>
```

The row keeps its 2.79 spacing, but on the wrapper: the partial moves the `<nav>`'s bottom-margin classes (Bootstrap /
Tailwind `mb-3`, and any `mb-*` / `md:mb-*` / `mb-md-*` from `attr.class` or a theme slot) to the wrapper, so the
buttons span the row only, also when the wrapper is a flex or grid item. A row without such a class (semantic markup)
gets `nowo-ui-tabs-overflow--spaced`: `--nowo-ui-tabs-overflow-margin`, `1rem`, `0` inside the page header. The strip
itself never has a vertical margin. The buttons' corners use
`--nowo-ui-tabs-overflow-button-radius`, falling back to `--nowo-ui-radius` (`0.375rem`, the same as Bootstrap 5's
default `--bs-border-radius`); a host whose Bootstrap theme changes `--bs-border-radius` sets the token to match
(`--nowo-ui-tabs-overflow-button-radius: var(--bs-border-radius)`). Colours, sizes and the fade width are tokens:
[THEMING](THEMING.md#tabs).

### Priority+ rows: `overflow: 'more'` (2.85)

The tabs stay on one row; the ones that do not fit move into a trailing **More** menu button:

```twig
{{ include(nowo_ui_partial('tabs'), {items: items, overflow: 'more'}) }}            {# or theme.tabs_overflow: more #}
{{ include(nowo_ui_partial('tabs'), {items: items, overflow: 'more', more_label: 'More sections'|trans}) }}
```

Same runtime (`tabs-overflow`, loaded by the `scripts` partial with the theme default, or merged into `script_names` for
the partial option). Markup: `<div class="nowo-ui-tabs-more" data-nowo-ui-tabs-more>` around the `<nav data-nowo-ui-tabs-more-strip>`
and a `data-nowo-ui-tabs-more-menu` with a `<button aria-haspopup="menu">` (label, count, chevron; no ids, the runtime
wires it to its panel) and an empty `popover` `role="menu"` panel.

| What | Behaviour |
| --- | --- |
| Row | Tabs that do not fit are hidden with `visibility` (out of the focus order) and listed in the menu; the current tab never leaves the row (the tabs before it are displaced first); tabs are never reordered. The button shows only while a tab is hidden |
| Menu | Filled with links when it opens (`beforetoggle`), emptied when it closes: no link twice in the accessibility tree (hidden tabs stay in the DOM), one `aria-current`; closed and emptied on `turbo:before-cache`. An allow-list of the tab's attributes is copied (`href`, `target`, `rel`, `data-turbo*`, `aria-*`, `title`…); ids, host controllers and `hx-*` are not |
| Keyboard | ArrowDown / Enter / Space open on the first item, ArrowUp on the last; arrows wrap, Home / End; Escape closes and returns focus to the button; Tab and an outside click close it; hover focuses an item |
| Measuring | One read pass per frame for the rows that changed (no layout thrash); ResizeObserver, MutationObserver, fonts loaded, phone-query change |
| Phones | `(max-width: 40rem), (pointer: coarse)` or no Popover API: the row scrolls sideways with the current tab in view (no button) |

Tokens: `--nowo-ui-tabs-more-button-border` / `-bg` / `-hover-bg` / `-text` / `-radius` ([THEMING](THEMING.md#tabs)). Tab hover is
pointer-only (`(hover: hover)`) on every row; `--nowo-ui-tab-pointer-hover-text` / `-bg` override it (`transparent` background = text-only hover, pill rows included).

### Tab by tab: `overflow_step` (2.88)

By default a chevron pages by whole tabs. To reveal **one tab per click** instead:

```yaml
nowo_ui_kit:
    theme:
        tabs_overflow_step: tab   # default: page (the 2.83 paging)
```

```twig
{# or one row only (the partial option wins over the config) #}
{{ include(nowo_ui_partial('tabs'), {items: items, overflow: 'scroll_buttons', overflow_step: 'tab'}) }}
```

The wrapper gets `data-nowo-ui-tabs-overflow-step="tab"`; the same `tabs-overflow` runtime drives it. The option only
applies to `scroll_buttons` rows (any other value counts as `page`).

| What | Behaviour |
| --- | --- |
| Click / Enter / Space | Reveals only the next tab hidden or cut on that side, clear of the chevron; the row rests on a tab start (its snap points), so no half tab is left under the start chevron. Toward the start, the last tab hidden there starts right after the start chevron. A tab wider than the room between the chevrons shows its start |
| Motion | The browser's native smooth scroll (`scrollTo` with `behavior: 'smooth'`); under `prefers-reduced-motion: reduce` (or `data-motion="reduce"`) it jumps |
| Press and hold | Every press steps once at once, the same for a pointer (mouse, touch, pen), Enter and Space. Held, the chevron keeps stepping from 400 ms, every 250 ms, each step from where the previous one is going. It stops on release, cancel, focus loss, window blur, page hide, a Turbo snapshot or the end of the row (where the chevron hides). The click the release produces adds no extra step, and the key's own auto-repeat is ignored; a click with no press before it (assistive technology, `el.click()`) steps once |
| Hover | No hover scroll on these rows (holding replaces it) |
| RTL | Mirrored, like the paging mode |

Both chevrons of a `scroll_buttons` row (either step) name the strip they scroll with `aria-controls`. The `<nav>` gets
one id: `attr.id`, or an id set on the `tabs` / `tabs_secondary` slot, when not empty; else `nowo-ui-tabs-1`, `-2`…,
numbered in render order for each request (`nowo_ui_tabs_overflow.nextStripId()`, a counter on the main request: worker safe, the
same page renders the same ids, so snapshots, ETags and Turbo morphs stay stable). Since 2.88.1 a fragment fetched on
its own (a Turbo Frame, lazy `src` frames included, an XHR or `fetch()`, a remote dialog, an ESI / hinclude fragment)
gets salted ids, `nowo-ui-tabs-<salt>-1`, new for each request, so they never repeat ids of the page it lands in; a
Turbo Drive visit counts as a full page. Pass `attr.id` in fragments when you need a stable id.

### Per-request overflow mode (2.88)

To let each person choose between the chevrons and the More menu without passing `overflow` to every include,
implement the optional host port and alias the interface to it (autowiring does it when the app has a single
implementation):

```php
use Nowo\UiKitBundle\Theme\TabsOverflowResolverInterface;

final readonly class PreferenceTabsOverflowResolver implements TabsOverflowResolverInterface
{
    public function __construct(private CurrentPersonPreferences $preferences)
    {
    }

    public function tabsOverflow(): ?string
    {
        // 'scroll_buttons', 'more', 'none', or null for theme.tabs_overflow
        return $this->preferences->current()?->tabsOverflow();
    }
}
```

```yaml
# config/services.yaml (only needed when the app has several implementations)
services:
    Nowo\UiKitBundle\Theme\TabsOverflowResolverInterface: '@App\Ui\PreferenceTabsOverflowResolver'
```

| What | Behaviour |
| --- | --- |
| Precedence | The include option `overflow` wins, then the resolver's answer, then `theme.tabs_overflow`. A null, unknown or stale answer falls back to the theme |
| Runtime | With a resolver, the `scripts` partial loads `tabs-overflow` on every page (it drives both modes), whatever the theme default. A layout with its own script list merges it: `script_names: nowo_ui_script_names()|merge(['tabs-overflow'])` |
| Worker safety | The resolver is asked on every rendered `tabs` include without `overflow`; it must read the person per call (no answer kept in a property). The kit caches nothing between requests: the Twig global `nowo_ui_tabs_overflow` is an object (`current()`, `hasResolver()`, `needsRuntime()`), never a value fixed at the first request |

## Overriding templates (REQ-TWIG-001)

Place a file at:

`templates/bundles/NowoUiKitBundle/<subpath>`

Application overrides **always win**. Twig namespace: **`NowoUiKitBundle`**.

### Override vs upgrade

| Depth | How | On package bump |
|-------|-----|-----------------|
| Preferred | Remap `--nowo-ui-*` CSS tokens; keep macros | Vendor UI upgrades apply |
| Surgical | Override one partial (`_row_actions`, `_pagination`, …) | Only that file is frozen |
| Full fork | Copy a whole template under `templates/bundles/…` | That path stays frozen until you delete/merge it |

### Overridable `<subpath>` values

Every template the bundle renders by logical name `@NowoUiKitBundle/<subpath>` can be overridden at
`templates/bundles/NowoUiKitBundle/<subpath>`. The `<subpath>` is the path relative to `src/Resources/views/`.

| Folder | `<subpath>` values | Purpose / advice |
| --- | --- | --- |
| `layout/` | `layout/_bridge.html.twig`, `layout/admin.html.twig`, `layout/document.html.twig`, `layout/form_fragment.html.twig`, `layout/guest.html.twig`, `layout/status.html.twig` | Page layouts (`base`, `app`, `auth`, …) — prefer `layout_template` / blocks over forking |
| `page/` | `page/_auth_form.html.twig`, `page/_detail_list.html.twig`, `page/_list_filters.html.twig`, `page/_page_header.html.twig`, `page/_scaffold.html.twig`, `page/_section_form.html.twig`, `page/_wizard_form.html.twig`, `page/auth.html.twig`, `page/confirm.html.twig`, `page/dashboard.html.twig`, `page/form.html.twig`, `page/list.html.twig`, `page/settings.html.twig`, `page/show.html.twig`, `page/wizard.html.twig` | Page scaffolds of the page contract (REQ-UI-003) — extend and override blocks instead of copying |
| `shell/` | `shell/_burger.html.twig`, `shell/_close.html.twig`, `shell/_open.html.twig`, `shell/_shell.html.twig` | App shell chrome |
| `partials/` | `partials/_action.html.twig`, `partials/_action_form_view.html.twig`, `partials/_action_inner.html.twig`, `partials/_action_post.html.twig`, `partials/_action_post_legacy.html.twig`, `partials/_aside.html.twig`, `partials/_aside_nav_items.html.twig`, `partials/_avatar.html.twig`, `partials/_avatar_group.html.twig`, `partials/_back_link.html.twig`, `partials/_brand.html.twig`, `partials/_breadcrumbs.html.twig`, `partials/_bulk_bar.html.twig`, `partials/_bulk_toggle.html.twig`, `partials/_burger.html.twig`, `partials/_card.html.twig`, `partials/_chip.html.twig`, `partials/_code_block.html.twig`, `partials/_confirm.html.twig`, `partials/_confirm_dialog.html.twig`, `partials/_corner_tab.html.twig`, `partials/_dialog.html.twig`, `partials/_disclosure_icon.html.twig`, `partials/_dropzone.html.twig`, `partials/_edge_tab.html.twig`, `partials/_empty.html.twig`, `partials/_error_summary.html.twig`, `partials/_filter_actions.html.twig`, `partials/_filter_bar.html.twig`, `partials/_filters.html.twig`, `partials/_filters_collapse.html.twig`, `partials/_filters_form.html.twig`, `partials/_filters_legacy.html.twig`, `partials/_flashes.html.twig`, `partials/_footer.html.twig`, `partials/_form_actions.html.twig`, `partials/_form_fieldset.html.twig`, `partials/_form_root_errors.html.twig`, `partials/_header_actions.html.twig`, `partials/_kebab.html.twig`, `partials/_listing_cells.html.twig`, `partials/_listing_customizer.html.twig`, `partials/_listing_filter_fields.html.twig`, `partials/_listing_head.html.twig`, `partials/_locale_switcher.html.twig`, `partials/_locale_switcher_form.html.twig`, `partials/_locale_switcher_legacy.html.twig`, `partials/_locale_tabs.html.twig`, `partials/_menu.html.twig`, `partials/_modal_shell.html.twig`, `partials/_open_modal_on_load.html.twig`, `partials/_option_cards.html.twig`, `form/nowo_ui_option_card_input.html.twig`, `partials/_page_header.html.twig`, `partials/_page_loader.html.twig`, `partials/_page_status.html.twig`, `partials/_page_transition.html.twig`, `partials/_pagination.html.twig`, `partials/_pagination_compact.html.twig`, `partials/_pagination_per_page_form.html.twig`, `partials/_pagination_per_page_legacy.html.twig`, `partials/_progress.html.twig`, `partials/_release_version.html.twig`, `partials/_responsive_table.html.twig`, `partials/_row_actions.html.twig`, `partials/_row_actions_form.html.twig`, `partials/_row_actions_legacy.html.twig`, `partials/_row_detail_cell.html.twig`, `partials/_row_detail_head.html.twig`, `partials/_scripts.html.twig`, `partials/_segmented.html.twig`, `partials/_segmented_checkbox_form.html.twig`, `partials/_segmented_field.html.twig`, `partials/_segmented_legacy_checkbox.html.twig`, `partials/_shell.html.twig`, `partials/_skeleton.html.twig`, `partials/_sort_header.html.twig`, `partials/_stat_row.html.twig`, `partials/_steps.html.twig`, `partials/_tab_panels.html.twig`, `partials/_table.html.twig`, `partials/_table_view.html.twig`, `partials/_tabs.html.twig`, `partials/_tabs_overflow_button.html.twig`, `partials/_theme_boot.html.twig`, `partials/_theme_toggle.html.twig`, `partials/_thinking_orb.html.twig`, `partials/_timeline.html.twig`, `partials/_toasts.html.twig`, `partials/_tooltip.html.twig`, `partials/_tour.html.twig`, `partials/_ui_form.html.twig`, `partials/_user_menu.html.twig`, `partials/_user_menu_logout_form.html.twig`, `partials/_user_menu_logout_legacy.html.twig`, `partials/_width_toggle.html.twig` | Reusable partials (one concern each) — the usual surgical override target |
| `components/` | `components/_icon.html.twig`, `components/_icon_ux.html.twig` | Icon components |
| `error/` | `error/layout.html.twig`, `error/status.html.twig` | Error page templates |
| `form/` | `form/nowo_ui_date_range.html.twig`, `form/nowo_ui_kit_fields.html.twig`, `form/nowo_ui_layout.html.twig`, `form/nowo_ui_option_card_input.html.twig` | Form themes |
| `macros/` | `macros/ui.html.twig` | Macro library (`ui`) — do not fork; pass options or override a partial |
| `demo/` | `demo/_kitchen_sink_filter_bar.html.twig`, `demo/_kitchen_sink_locale_tabs.html.twig`, `demo/_kitchen_sink_swatch.html.twig`, `demo/kitchen_sink.html.twig` | Kitchen sink / demo templates (not for production overrides) |
| `inline/` | `inline/nowo-ui-theme-boot.js` | Inline assets printed by partials (generated copies — never override) |

Templates listed here are a published contract: renaming or removing a `<subpath>` or a stable `{% block %}` is a
breaking change (documented in [UPGRADING.md](UPGRADING.md), with a shim template for one major when feasible).

### Freeze rule

**An application file at the override path always wins and will not pick up vendor changes for that path until you remove or merge it.**
Every `composer update` of the bundle still updates all other templates, but the overridden `<subpath>` stays frozen at your copy.

Recovering upstream after a freeze: delete (or rename aside) the app override, clear the Twig cache
(`php bin/console cache:clear`), and re-apply only surgical customisations if still needed. Diff against the new vendor
file under `vendor/nowo-tech/ui-kit-bundle/src/Resources/views/` before re-copying.

### Procedure

1. Find the `<subpath>` in the table above (or with `php bin/console debug:twig @NowoUiKitBundle`).
2. Prefer config, `--nowo-ui-*` tokens, macro options or a block override in your own page template (extend the kit layout/page and override only the block, using `{{ parent() }}`) over copying the file.
3. If you must fork, create `templates/bundles/NowoUiKitBundle/<subpath>` with the same relative path and filename.
4. Clear the cache in dev if needed: `php bin/console cache:clear`.

## Remap CSS tokens

Every colour, radius, font, focus ring, overlay and shadow in kit output reads a `--nowo-ui-*` token
(1.13). Full token list, defaults, framework notes and a worked host example: **[THEMING.md](THEMING.md)**.

```css
/* html:root beats both :root and the kit's [data-theme="dark"] defaults, whatever the load order. */
html:root {
  --nowo-ui-primary: #1f6f54;
  --nowo-ui-danger: #c0392b;
  --nowo-ui-surface: #fff;
  --nowo-ui-text: #0c1210;
  --nowo-ui-font-display: "Montserrat", system-ui, sans-serif;
}

/* Dark: kit ships defaults under [data-theme="dark"]; remap as needed */
html:root[data-theme="dark"] {
  --nowo-ui-primary: #4aad7f;
}
```

Component tokens (`--nowo-ui-btn-*`, `--nowo-ui-input-*`, `--nowo-ui-table-*`, `--nowo-ui-tab-*`,
`--nowo-ui-pagination-*`, `--nowo-ui-list-*`) are optional and resolved where they are used, so they also
work on a scope (`.kit-admin`, a portalled dialog). Bootstrap stacks: add `nowo-ui-bs-tokens` to an
ancestor to paint Bootstrap's own components from the same tokens.

## Using it from a DDD / hexagonal application

### Standard host

Zero configuration: install the bundle, include the partials and macros, and build view models in controllers. The
listing customizer reads its cookie from the request (`ListingCustomizerViewBuilder::forRequest()`), the redirect
listener converts remote-dialog redirects, and every port has a default (cookie store, config appearance provider).
Nothing below is needed.

### DDD host

Opt-in. No public port, event accessor or VO of the kit needs a Symfony component type (REQ-ARCH-001 rule 3, 2.49):

- listings: implement `ListingPreferenceReaderInterface` (takes a `ListingContext` VO, not a `Request`) and, without
  an HTTP request (a presenter, a console preview), call `ListingCustomizerViewBuilder::buildForContext($key, new
  ListingContext(cookies: …, viewerId: …))`; a per-viewer reader returns null for a null `viewerId` (fail closed);
- remote-dialog redirects: read `RemoteDialogRedirectEvent::getRequestPath()`, `getRequestRoute()`,
  `getRouteParameters()`, `getRedirectTargetUrl()`, `getRedirectStatusCode()` (scalars) instead of the deprecated
  `getRequest()` / `getResponse()`.

The kernel test `tests/Integration/DddHostListingKernelTest.php` boots the bundle with a host reader, a viewer
resolver and a scalar-only redirect listener.

UiKit is a **presentation-layer** bundle: Twig templates and macros, CSS/JS assets, optional form types and readonly
view models (`Nowo\UiKitBundle\View\*`). It has no entities and no persistence, does not depend on Doctrine and needs
no `resolve_target_entities`.

**Keep the domain free of the kit.** Only your UI layer (controllers, Twig, form classes) imports `Nowo\UiKitBundle\*`.
Build the view models (`ListPage`, `Table`, `Column`, `Pagination`, `Action`, `ShowPage`…) in controllers or presenters
from your application's read models or arrays. `Table` rows may be arrays or objects (cells read `row[key]`, else
`attribute(row, key)`). Pass arrays or DTOs, not entities, so that templates never trigger lazy loading. The kit form
types (`AppearanceType`, `SearchFilterType`, `DateRangeType`, `HiddenFieldsType`, `ActionCsrfType`) are bound to arrays
(`data_class: null`). `Pagination::fromTotal()` / `fromArray()` take plain numbers, so your domain needs no paginator
library.

**Ports you implement (infrastructure adapters):**

| Interface | Wiring |
|---|---|
| `Appearance\AppearanceProviderInterface::getAppearance(): Appearance` | `nowo_ui_kit.appearance.provider: <service id>` |
| `Appearance\AppearancePresetProviderInterface::getPresets()` | autoconfigured (tag `nowo_ui_kit.appearance_preset_provider`) |
| `Navigation\AreaNavProviderInterface::areaNav(string $area, array $context): ?AreaNav` | autoconfigured (tag `nowo_ui_kit.area_nav_provider`) |
| `HeaderSlot\HeaderActionsProviderInterface::actions(string $subjectType, string $subjectId, ?UserInterface $viewer): iterable` | autoconfigured (tag `nowo_ui_kit.header_actions_provider`), see [HEADER_SLOT.md](HEADER_SLOT.md) |
| `Listing\ListingDefinitionInterface` (`key()`, `columns()`, `filters()`) | autoconfigured (tag `nowo_ui_kit.listing_definition`) |
| `Listing\ListingPreferenceReaderInterface` (`load(key, ListingContext)`, `cookieName()`) | alias the interface to your service (default: cookie store) |
| `Listing\ListingViewerResolverInterface::viewerId(): ?string` (optional) | alias the interface to your service |

Implementations must be stateless between requests (FrankenPHP worker); a provider that caches per request implements
`ResetInterface`.

Example appearance adapter over your own settings repository:

    final readonly class SettingsAppearanceProvider implements AppearanceProviderInterface
    {
        public function __construct(
            private SiteSettingsRepository $settings,      // your domain port
            private ConfigAppearanceProvider $defaults,    // the kit's config defaults
        ) {}

        public function getAppearance(): Appearance
        {
            return Appearance::fromArray(
                $this->settings->appearance(),             // array in the Appearance::toArray() shape
                $this->defaults->getAppearance(),
            );
        }
    }

To save, map the submitted `AppearanceType` data with `Appearance::fromArray($form->getData(), $current)` and persist
`toArray()` through your own repository: the kit has no write port.

**Event:** `Dialog\RemoteDialogRedirectEvent` (dispatched for redirects answered to a remote-dialog request) lets an
HTTP listener change the answer (`redirect` / `step` / null) or the same-origin path. It is a UI event, not a domain
event. Read it through the scalar accessors (2.49); `getRequest()` / `getResponse()` are deprecated.

**Known limitations**

- `ListingPreferenceStoreInterface` is read-only: a server-side store exposes its own `save_url` endpoint and validates
  the payload with `ListingLayoutMerger::normalizeLayout()`.
- `ListingCustomizerViewBuilder::forRequest()` / `build()` and `ListingLayout::filterRequest()` still take a `Request`:
  they are controller helpers (UI layer), not ports. `buildForContext()` is the request-free entry point.
- Nothing stops entities from being passed as `Table` rows; keep to arrays or read models by convention.

## Admin components (2.61)

Building blocks for admin screens, shown on the catalogue pages `/catalogue/admin/{data-tables, data-display,
form-patterns, overlays, navigation-patterns}` of the demo. Every one is a theme partial (`nowo_ui_partial('<name>')`,
replaceable through `theme.partials`), paints with `--nowo-ui-*` tokens only (light and dark), prints no inline style
or handler (CSP), works without JavaScript (the opt-in runtimes only enhance), and keeps no state in PHP: the same
input renders the same markup in a FrankenPHP worker with the kernel kept alive. Strings ship in the 7 locales.

**Trusted HTML options.** `tab_panels` items' `content`, `timeline` items' `meta` and `tooltip`'s `trigger` are printed
raw. Prefer the escaped forms: `content_template` + `content_context`, `meta_template` + `meta_context`, and the
`tooltip_trigger` embed block. Use the raw options only for markup the host built itself, never for user or tenant
data.

Option names are partial-scoped where an inherited variable would be dangerous: `filter_bar` takes `filter_id`,
`code_block` `code_id`, `tooltip` `tooltip_id`, `toasts` `toast_client` (only `true`); a page's own `id` or `client`
never reaches them. Link options (`chip` `remove_href`, `steps` `href`, `filter_bar` `reset_href`) go through
`nowo_ui_safe_href()`: an unsafe scheme renders no link.

Include the partials without the surrounding context when they sit inside another embed (a `_section` card has its
own `title`, `id`, `empty`…): `include(nowo_ui_partial('steps'), {…}, false)` or `{% embed … with {…} only %}`.

Opt-in runtimes (add them to `script_names` or print them after `nowo_ui_partial('scripts')`):

| Runtime | For |
|---|---|
| `filter-sheet` | `filter_bar`: the phone sheet; 2.65: also `list_filters` with `theme.pages.list.filters.sheet` (then appended by the `scripts` partial itself) |
| `filter-choices` | the one-line field for several values (2.96); `list_filters` and `filter_bar` print it by themselves |
| `bulk-select` | `bulk_bar` / `bulk_toggle` |
| `table-view` | `table_view`: density and columns |
| `tooltip` | `tooltip`: placement, Escape, touch |
| `dropzone` | `dropzone` |
| `form-busy` | loading button on submit, error summary focus |
| `clipboard` | `code_block` copy button (2.61: `data-nowo-ui-clipboard-target`, `data-nowo-ui-clipboard-reveal`) |
| `secret-once` | `secret_once` (2.69): mask, reveal, copy and wipe a one-time secret ([One-time secrets](#one-time-secrets-269)) |

`tabs` (client tab panels), `toast` (client toasts), `confirm` and `popover` (kebab menus) are default runtimes.

### Data tables

```twig
{% embed nowo_ui_partial('filter_bar') with {form: filter_form, filter_id: 'invoice-filters', reset_href: path('invoice_index'), columns: columns} only %}
    {% block filter_bar_extra %}
        {{ include(nowo_ui_partial('table_view'), {table: 'invoices', persist: 'invoices', columns: columns}, false) }}
    {% endblock %}
{% endembed %}
{{ include(nowo_ui_partial('bulk_bar'), {form_id: 'invoice-bulk', total: total, all_field: bulk_form.all.vars.id, actions: [
    {label: 'Archive', value: 'archive'},
    {label: 'Delete', value: 'delete', variant: 'danger'},
]}, false) }}
{{ form_start(bulk_form) }}{# attr.id = invoice-bulk #}
    <div class="nowo-ui-table-wrap" role="region" tabindex="0" aria-label="Invoices">
        <table class="nowo-ui-data-table" id="invoices">
            <thead><tr>
                <th scope="col" class="nowo-ui-bulk-cell">{{ include(nowo_ui_partial('bulk_toggle'), {}, false) }}</th>
                <th scope="col" data-nowo-ui-column="number" aria-sort="ascending">{{ include(nowo_ui_partial('sort_header'), {…}, false) }}</th>
                …
            </tr></thead>
            <tbody>{% for row in rows %}<tr>
                <td class="nowo-ui-bulk-cell">{{ form_widget(bulk_form.ids[row.number]) }}</td>
                …
                <td>{{ include('@NowoUiKitBundle/partials/_kebab.html.twig', {label: 'Actions for ' ~ row.number, popover: true, menu_semantics: 'menu', items: […]}, false) }}</td>
            </tr>{% endfor %}</tbody>
        </table>
    </div>
{{ form_end(bulk_form) }}
```

- **`filter_bar`** — a GET filter form (`form`, a FormView) as one row of fields; below 48rem, with `filter-sheet`,
  the fields fold behind a "Filters (n)" button and open in a bottom sheet (modal `<dialog>` opened with
  `showModal()` only: the same nodes move in and back, focus in on open; 2.65: the browser returns it to the button,
  the runtime only does when moving the panel back left it nowhere; scroll contained on the sheet and its backdrop). The count is the fields with a value (`active_count`
  overrides). Options: `filter_id` (root id), `title`, `heading_level`, `reset_href` (a safe URL, else no link), `submit_label`, `reset_label`, `close_label`,
  `attr`; blocks `filter_bar_extra` (the button row) and `filter_bar_actions`. Root `data-nowo-ui-region="filters"`.
- **`bulk_bar`** + **`bulk_toggle`** — row checkboxes are the form's own widgets (a ChoiceType `expanded`, `multiple`,
  `choice_name` = the id, `choice_attr` `data-nowo-ui-bulk-item` and an `aria-label`), the actions are submit buttons
  (`form="<form_id>"`, `name` / `value`). The runtime adds the polite count, the page toggle (checked / mixed), the
  selected-row highlight, `aria-disabled` actions while nothing is selected, "Clear selection", and with `total` +
  `all_field` (a HiddenType) the explicit second step "Select all N rows" (`all_field` = 1). Render `all_field`
  **empty, with `autocomplete="off"`** (e.g. `HiddenType` with `'data' => ''` and `'attr' => ['autocomplete' => 'off']`,
  never bound to the submitted value): the runtime clears it whenever the page is not fully selected, but a host that
  re-renders a bound form after a POST must not print `1`. A danger action can ask first: `confirm: 'Delete the
  selected invoices?'` (runtime question of the confirm runtime, else the browser's `confirm()`).
- **`table_view`** — a density toggle (`nowo-ui-data-table--compact`) and a column menu (header cells carry
  `data-nowo-ui-column="<key>"`; `locked` columns cannot be hidden; never the last one). Browser-only memory in
  `localStorage` under `persist`; a stored layout for every device stays the listing customizer's job.
- **Sortable headers** — the `sort_header` partial (2.20) in a `<th aria-sort>`. **Row actions** — the `kebab` partial
  with `popover: true` and, new in 2.61, `menu_semantics: 'menu'` (APG menu button: focus on the first item, arrows,
  Home / End, Escape back to the toggle); or the `row_actions` / `menu` partials.
- **Footer** — `section_footer` with `<div class="nowo-ui-table-footer">` around the `pagination` partial
  (`variant: 'compact'`, `per_page_choices`).
- `.nowo-ui-stack` stacks blocks inside a card body with one gap; `.nowo-ui-table-wrap` is now the containing block
  of the visually hidden texts in it (they no longer widen the page).

### Data display

- **`.nowo-ui-dl`** — a plain `<dl>` of `<div><dt><dd></div>`: term | value from 30rem, stacked below.
  `--grid` (label over value, several per row), `--stacked`.
- **Stat tiles** — `View\Stat` takes `delta` ("+12 %"), `trend` (`up` | `down` | `flat`: an arrow and a visually
  hidden word), `deltaTone` (`positive` | `negative` | `neutral`; default from the trend) and `icon` (decorative).
  `attr: {class: 'nowo-ui-stat-row--tiles'}` on the `stat_row` partial lays them out as KPI cards.
- **`timeline`** — `items: [{title, datetime, time, text, tone, meta | meta_template + meta_context}]`, an `<ol>` with
  `<time datetime>`; `label`, `heading_level` (3–6; default `<p>` titles).
- **`avatar_group`** — `people: [{name, src, initials, presence}]`, `max`, `size`; one name for the group, "+N", and
  presence as a dot plus words in the avatar's name. **`chip`** — `label`, `avatar`, `remove_href` (a GET link);
  `<ul class="nowo-ui-chips">` for a list.
- **Progress** — the `progress` partial with `attr: {class: 'nowo-ui-progress-field--success|warning|danger'}`.
- **`code_block`** — `code`, `language`, `code_id`, `wrap`; the copy button appears once `clipboard` runs and copies
  the code exactly as shown (no trimming).
- **Empty state** — `View\EmptyState` takes `icon`: the `empty` partial then renders the illustrated layout (icon,
  title, message, action, centred).
- **`skeleton`** — `variant` (`text` | `list` | `card` | `table`), `lines`, `rows`, `label`: a region with
  `aria-busy="true"` and one visually hidden "Loading…" status; the pulse only runs with motion allowed. Replace the
  whole region when the data arrives.

### Form patterns

- **`error_summary`** — `form` (FormView): a heading and one link per error to its field (an expanded choice links to
  its first box); renders nothing for a valid form. With `form-busy` it takes the focus on load and its links focus
  the field.
- **`form_fieldset`** — `field` (an expanded ChoiceType or a compound field) inside `<fieldset>` + `<legend>`, the
  widget with `nowo-ui-choice-group` (`inline`), help and errors linked by `aria-describedby`; `boxed`, `legend`.
- **Input group** — `<div class="nowo-ui-input-group">` around `form_widget()` and
  `<span class="nowo-ui-input-group__addon">` (a unit the user must hear gets an id and goes in `aria-describedby`).
- **Switch** — a CheckboxType with `row_attr: {class: 'nowo-ui-form-row--switch'}` and `attr: {role: 'switch'}`.
- **Two columns** — `<div class="nowo-ui-form-grid">` around the rows (one column below 40rem);
  `nowo-ui-form-grid__full` spans the row; fieldsets and the error summary span it by default.
- **Read-only view** — the values in a `.nowo-ui-dl` inside `.nowo-ui-readonly-view` (an empty value shows "—").
- **Sticky footer** — `attr: {class: 'nowo-ui-card--sticky-footer'}` on the form card: its footer stays in sight.
- **Loading button** — `aria-busy="true"` on any `.nowo-ui-btn` draws a spinner (static with reduced motion);
  `data-nowo-ui-busy-on-submit` on a form sets it on the submitter after validation and ignores a second submit. The
  busy state clears on a back / forward cache restore and after `data-nowo-ui-busy-timeout` ms (default 15000, `0` =
  never), e.g. when the response was a download.
- **`dropzone`** — `field` (a FileType), `prompt`, `hint`, `max_bytes`: the file input stays the control; the
  runtime adds drop, the file list with sizes, the size / `accept` checks (`setCustomValidity`) and a polite status.
- **`option_cards`** (2.64) — clickable radio or checkbox cards over an expanded `ChoiceType` (the controls come from
  Symfony Forms, REQ-TWIG-005):

  ```php
  $builder->add('plan', ChoiceType::class, [
      'expanded' => true,                                       // multiple: true gives checkboxes
      'choices'  => ['Starter' => 'starter', 'Team' => 'team', 'Enterprise' => 'enterprise'],
      'choice_attr' => static fn (string $choice, string $key, string $value): array => $value === 'enterprise' ? ['disabled' => true] : [],
  ]);
  ```

  ```twig
  {{ include(nowo_ui_partial('option_cards'), {
      field: form.plan, columns: 3, variant: 'basic',
      options_meta: {
          starter: {meta: '$9', description: 'For one person.', badges: ['Popular']},
          team: {meta: '$29', description: 'For a small team.'},
      },
  }) }}
  ```

  `field` is the expanded choice's `FormView`; name, value, checked and disabled come from the form, and the choice
  label is the title (translated by the form). `options_meta` is a map keyed by choice value with the display data
  of each card: `description`, `meta` (right-aligned on the title row, e.g. a price), `icon` (a UiKit icon name, for
  the `icon` variant), `badges` (strings, or `{label, tone}`), host extras in `content` (TRUSTED HTML) or
  `content_template` + `content_context` (an included template, autoescaped) and `attr` (the card `<label>`).
  `variant: 'basic'` puts the control top-left on the title row, then the description and a wrapped row of badges;
  `variant: 'icon'` centres the icon, the title and the description, with the control centred at the bottom.
  `columns` is 1–4: one column on phones, at most two from 40rem, all of them from 48rem. `legend` defaults to the
  field label (`false` for none, with `attr: {'aria-labelledby': …}` to name the group; `legend_sr_only: true` hides
  it visually); `errors: false` skips the `form_errors()` / `form_help()` printed after the cards. Each card is a
  `<label>` around the child's `form_widget()`, inside a `<fieldset>`, so a click, the arrow keys (radio) and the post
  work without JavaScript; the selected state, hover, focus ring and disabled look are CSS only (`:has(:checked)`,
  `:focus-visible`, `:disabled`). The choice label is the control's accessible name and the description its
  `aria-describedby`. Restyle with the twelve theme slots or the `--nowo-ui-option-card-*` tokens
  ([THEMING](THEMING.md#option-cards-264)). Demo: Form patterns of the admin catalogue.

### Feedback and overlays

- **Client toasts** — `toasts` partial with `toast_client: true`: the stack stays in the page and carries a `<template>`;
  `window.nowoUiToast({message, title, type, timeout})` or a button with `data-nowo-ui-toast-show` and
  `data-nowo-ui-toast-message` / `-title` / `-type` / `-timeout` adds one. Every toast pauses while hovered or focused
  and leaves without animation with reduced motion (also for flash toasts). 2.97: `whenModalCloses: true`, or
  `data-nowo-ui-toast-when-modal-closes` on the button, waits until no modal dialog is open
  ([where toasts stand](#where-the-toasts-stand-297), [toasts and dialogs](#toasts-and-dialogs-297)).
- **`tooltip`** — embed it and fill `tooltip_trigger` (the control carries `aria-describedby="{{ tooltip_id }}"`), or
  pass `trigger` (trusted HTML). Shown on hover and focus, kept while hovered, Escape hides it, a tap toggles it on
  touch screens; with the runtime it is `position: fixed`, so table scrollers never clip it.
- **Destructive confirm** — a danger `View\Confirm` (e.g. `Action::delete()`): the confirm runtime opens the dialog
  on Cancel, not on the close button (markup unchanged). A theme that replaces the danger button classes sets
  `data-nowo-ui-confirm-cancel-first: 'true'` in the `confirm` slot attributes (`'false'` turns it off).
- **Detail drawer** — the `side_panel` partial with `layout: 'overlay'` and a `side_panel_toggle` (2.25).

### Navigation patterns

- **Breadcrumbs** — `View\PageHeader` `breadcrumbs` (2.0) in the `page_header` partial.
- **`tab_panels`** — `id`, `items: [{id, label, content (trusted HTML) | content_template + content_context}]`,
  `label`, `active`, `heading_level`: WAI-ARIA tabs over panels in the page; without JavaScript the panels are
  stacked under their headings.
- **`steps`** — `items: [{label, status (done | current | upcoming), hint, href}]`, `label`: numbered, done steps link
  back, `aria-current="step"`, the state in words; horizontal from 40rem.

## One-time secrets (2.69)

For a value shown once and never again: a new API token, a webhook signing secret, recovery codes. Theme partial
`secret_once`, opt-in runtime `secret-once` (add it to `script_names` or print `js/nowo-ui-secret-once.js` after
`nowo_ui_partial('scripts')`).

```twig
{{ include(nowo_ui_partial('secret_once'), {
    secret: plain_token,
    label: 'api_token.new.label'|trans,
    hint: 'api_token.new.hint'|trans,
    clear_on_hide: true,
}, false) }}
```

**The secret is in the HTML exactly once**: the escaped text of `<code data-nowo-ui-secret-once-value>`. No `data-*`
attribute, hidden input, `title`, `aria-label` or second text node carries it, and the runtime never makes a copy
(no temporary `<textarea>` for the copy fallback either). That is the difference with the `temporary-reveal` Stimulus
peer, which reads the secret from an attribute (kept as it is, for BC).

**Required of the host:**

- send the page **and every fragment that carries the secret** (a remote dialog's `data-nowo-ui-dialog-src`
  answer, a Turbo frame) with `Cache-Control: no-store, private`. A response replayed from the HTTP cache (reload, Back
  after a bfcache eviction, the dialog runtime's `fetch()`) shows the secret again and no script can wipe it;
- on Turbo Drive pages, also `<meta name="turbo-cache-control" content="no-cache">` (the runtime wipes on
  `turbo:before-cache` too, the meta keeps Turbo from showing a preview of the page).

- **Without JavaScript** the secret is plain text, never hidden server-side; `user-select: all` selects it whole on
  one click. The buttons are `hidden` until the runtime runs.
- **Masked** (default once the runtime runs; `revealed: true` starts revealed): the value element gets
  `display: none` through the root's `data-nowo-ui-secret-once-state="masked"` and a static bullet mask is shown, so the
  secret is not painted, not selectable, not in the accessibility tree and not found by find-in-page, while the node
  keeps its text. The value element has `translate="no"`, `spellcheck="false"`, `autocomplete="off"` and
  `autocapitalize="off"`.
- **Show** is a toggle button (`aria-pressed`, `aria-controls` the value, a constant label); **Copy** writes the node's
  text with `navigator.clipboard.writeText()` (falls back to `execCommand('copy')` fed by a `copy` listener, still with
  no DOM copy) and says "Copied" / "Copy failed" in a `role="status"` region next to the buttons. Both buttons are
  described by the visible label.
- **Clearing**: `clear_on_hide: true` wipes the text in place when it is hidden; `clear_after: <ms>` wipes it after
  that delay, counted from the moment the runtime upgrades the root (page load, or the insertion of the fragment that
  carries it). Then the state is `cleared`, a note says so, and both buttons are `aria-disabled` (they keep focus, the
  clicks do nothing).
- **Leaving** (default, `wipe_on_leave: false` to opt out): the text is wiped when the enclosing `<dialog>` closes, on
  `pagehide` and on `turbo:before-cache`, so a closed dialog, a page restored from the back/forward cache or a Turbo
  snapshot never shows it again.
- **Content inserted later** (a remote dialog fragment, a Turbo frame, a host swap) is upgraded by a
  `MutationObserver` and on `nowo-ui:dialog-loaded`: masked, Copy shown, `clear_after` armed. Loading the script twice
  binds its listeners once.

Options: `secret` (required), `label`, `hint`, `secret_id` (partial-scoped; `-label` / `-hint` ids derive from it),
`revealed`, `clear_on_hide`, `clear_after`, `wipe_on_leave`, `labels` (`show`, `copy`, `copied`, `copy_failed`,
`masked`, `cleared`), `attr`. Strings ship in the 7 locales. The demo shows it on `/catalogue/admin/data-display`.

**Limits** (say so on the page): the runtime cannot clear the system clipboard, nor what the user already
saw or pasted; a short flash of the plain value is possible before the deferred script runs (it is the progressive
enhancement baseline).

## Dates for people (2.75)

A date a person reads (a "last run" line, a summary, an expiry warning) goes through
`Nowo\UiKitBundle\Date\DateFormatterInterface`, so it follows the reader's preferences when the host has them. A
machine value (`datetime` and `data-sort-value` attributes, keys, URL parameters, comparisons, CSV, logs) keeps a fixed
format (`|date('Y-m-d')`, `DateTimeInterface::ATOM`).

```php
interface DateFormatterInterface
{
    // Kinds: DATE 'date', DATETIME 'datetime', DATETIME_SECONDS 'datetime_seconds', TIME 'time', MONTH 'month' (KINDS).
    public function format(DateTimeInterface $date, string $kind = self::DATETIME, bool $zone = false): string;
}
```

- **Default**: `IsoDateFormatter` (service `nowo_ui_kit.date_formatter`, aliased to the interface) prints the fixed
  ISO-style output: `2026-11-27`, `2026-11-27 16:14`, `2026-11-27 16:14:05`, `16:14`, `2026-11`, plus the zone's
  abbreviation with `$zone` (`2026-11-27 16:14 UTC`), in the zone the date carries. A host without its own formatter
  sees exactly what the kits printed before.
- **A kind outside the list** throws `InvalidArgumentException`.
- **Time zones**: the kinds with a time are instants, and a host formatter may show them in the reader's zone. `date` and
  `month` are printed in the zone of the value, never moved, so a calendar day stored as midnight UTC (an expiry date)
  is the same day for every reader. To show the local day of an instant, convert it to the reader's zone first.
- **Worker mode**: the formatter is one service for every request. A host formatter reads the reader (locale, clock,
  zone) on each call and keeps nothing between calls.

### Host formatter

```yaml
# config/services.yaml
services:
    Nowo\UiKitBundle\Date\DateFormatterInterface: '@App\Format\ReaderDateFormatter'
```

Every kit page that formats through the interface (PHP services and the Twig filters) then follows it.

### Twig filters

```twig
{{ run.finishedAt|nowo_date }}                   {# 2026-11-27 16:14 #}
{{ run.finishedAt|nowo_date('date') }}           {# 2026-11-27 #}
{{ run.finishedAt|nowo_date('datetime', true) }} {# 2026-11-27 16:14 UTC #}

{{ run.finishedAt|nowo_time_tag }}
{# <time datetime="2026-11-27T16:14:00+00:00" title="2026-11-27 16:14 UTC">2026-11-27 16:14</time> #}
{{ secret.expiresOn|nowo_time_tag('date', false, {class: 'muted', 'data-testid': 'expiry'}) }}
{# <time datetime="2026-11-27" data-no-relative="" class="muted" data-testid="expiry">2026-11-27</time> #}
```

- `nowo_date(kind = 'datetime', zone = false)`: the text, escaped by autoescape like any string.
- `nowo_time_tag(kind = 'datetime', zone = false, attributes = {})`: `<time>` markup. With a time kind, `datetime` is the
  ISO-8601 instant and `title` the date and time with the zone (`datetime_seconds` keeps the seconds); with `date` or
  `month`, `datetime` is the day (`2026-11-27`) or month (`2026-11`), there is no title and `data-no-relative` marks it
  (a script that turns `<time>` into "5 min ago" leaves a day alone). Every value is HTML-escaped by the filter, which
  is marked safe for HTML: do not add `|raw` or `|e`. Extra attributes: names are compared lower-case, values are
  scalars (null skips one). These throw `InvalidArgumentException`: an invalid name, event handlers (`on*`), `style`,
  URL attributes (`href`, `src`, `action`, `formaction`, `xlink:href`), the tag's own `datetime`, `title` and
  `data-no-relative`, a name given twice, and an array or object value.
- Both read the value like `|date`: a `DateTimeInterface` (an immutable copy, the object is never changed), a
  timestamp (int, float or digit string) or a date string. The time kinds are moved to Twig's time zone
  (`twig.date.timezone`, or the one the host sets per request). The day kinds never move a `DateTimeInterface`, so
  `{{ secret.expiresOn|nowo_time_tag('date') }}` keeps the stored day for readers west of UTC; a timestamp is an
  instant and takes Twig's zone, and a string without an offset is read in Twig's zone. `null` and `''` print nothing
  (never "now"). Any other value throws.

## Feature bundles

Other Nowo admin UIs should import `@NowoUiKitBundle/macros/ui.html.twig` and include partials instead of shipping a private `_ui_macros` / `nowo-ui.css` copy.

Align `nowo_ui_kit.css_framework` with the feature’s `css_framework`, **or** pass the feature framework as the macros’ trailing `framework` argument.

See [ADOPTION.md](ADOPTION.md).

<a id="demo-platform-shell-260"></a>
## Demo platform shell (2.60)

Every nowo-tech bundle demo extends one layout, `@NowoUiKit/demo_platform/layout.html.twig`, so that all demos look
like one platform ("nowo · bundles"): the same top bar, aside, content width, typography, tokens (light and dark) and
footer. It is UiKit's [app shell](#app-shell-26) (below-header layout, classic style) with UiKit's default theme
(`css/nowo-ui-base.css` is linked whatever `nowo_ui_kit.base_stylesheet` says), `nowo-ui-shell.js` for the burger and
the accessible phone drawer, and a stylesheet of its own (`css/nowo-ui-demo-platform.css`). **The shell owns its look**:
it never prints a host's theme tokens or appearance style; the platform stylesheet carries the light and dark tokens
(cards above the page in dark mode, input borders 3:1 or more), a five-step type scale (`--nowo-ui-text-xs|sm|md|lg|xl`),
one spacing scale (`--nowo-ui-space-1..4`), one button size per slot, 44 px targets on coarse pointers and reduced
motion. It is meant for demo apps; a product keeps its own shell.

| Region | Content |
|---|---|
| Top bar | platform brand (link to the GitHub organisation) / bundle name (link to the demo home), optional version badge, the demo's extra actions, locale pills, theme toggle, sign-in button or user menu |
| Aside | the demo's navigation, grouped in sections; a drawer behind the burger below 901 px |
| Content | `<main id="nowo-ui-content">`, max width `--nowo-ui-content-max-width` (72rem): page header, flashes, page body |
| Footer | "nowo · bundles · <bundle> demo", footer links, the repository's source link |

**One place to declare a demo.** The demo's `templates/base.html.twig` extends the layout and sets one variable; its
pages keep extending `base.html.twig` and filling `nowo_ui_page_header` and `body` (or `nowo_ui_content`):

```twig
{# demo/symfony8/templates/base.html.twig #}
{% extends '@NowoUiKit/demo_platform/layout.html.twig' %}
{% set nowo_ui_demo_platform = {
    bundle: 'Contact Form',
    home_route: 'demo_home',
    repository: 'https://github.com/nowo-tech/ContactFormBundle',
    translation_domain: 'messages',
    locales: ['en', 'es'],
    nav: [
        {label: 'demo.menu_home', route: 'demo_home'},
        {label: 'demo.form_contact', route: 'nowo_contact_form_public_show', params: {slug: 'contact'}, section: 'demo.menu_public_forms'},
        {label: 'demo.menu_forms', route: 'nowo_contact_form_admin_index', active: ['nowo_contact_form_admin_*', 'nowo_contact_form_submissions_*'], section: 'demo.menu_admin'},
    ],
} %}
{% block nowo_ui_document_title %}{% block title %}Contact Form{% endblock %} — Symfony 8{% endblock %}
```

```yaml
# demo/symfony8/config/packages/nowo_ui_kit.yaml: the bundle's own pages use the same shell
nowo_ui_kit:
    css_framework: custom
    base_stylesheet: true   # error pages too; the shell links the base theme anyway
    layouts:
        admin: 'base.html.twig'
        guest: 'base.html.twig'
```

Why a Twig variable and not bundle config or a PHP listener: the demo already owns `base.html.twig`, nav labels are
translated and hrefs are generated there (`path()`), and nothing has to be registered — no config schema in UiKit for
a demo-only concern, no service, no listener, no per-request state. The variable lives in the render context of one
request, so the shell is safe in FrankenPHP worker mode with the kernel kept alive (no reset needed).

Keys of `nowo_ui_demo_platform` (only `bundle` is required):

| Key | Meaning |
|---|---|
| `bundle`, `version` | bundle name (escaped text) and an optional version badge |
| `home_route` + `home_params`, or `home_href` | link of the bundle name |
| `platform`, `platform_href` | platform name (default `nowo · bundles`) and its link (default `https://github.com/nowo-tech`; unsafe schemes are dropped) |
| `translation_domain` | domain of nav labels, section names and footer link labels (default `messages`; `false` prints them as given) |
| `nav` | list of `{label, route + params \| href, active, section, testid}` (see below) |
| `locales` | list of codes, or `{code, label, href}`; default label the native name (`nowo_ui_locale_name`), default href the current route with `locale_param` (default `_locale`) set to the code |
| `auth` | `{login_route \| login_href, logout_route \| logout_href, login_label}`: signed in (`app.user`), the UiKit user menu with the user identifier and the logout link; else a "Sign in" button |
| `repository`, `footer_links`, `footer` | the footer's source link, extra `{label, href}` links, `false` = no footer |
| `content_width`, `sidebar_style` | `content` (default) \| `full`; `classic` (default) \| `inset` |

**Nav items.** An item is current (`aria-current="page"`, `is-current`) when one of its `active` route names matches
the current route (a trailing `*` matches a prefix: `nowo_contact_form_admin_*`); without `active`, when its `route` is
the current route and its `params` are a subset of the current route params (so `slug: 'contact'` and `slug: 'job'` on
the same route are told apart). `active: []` never marks the item. Consecutive items with the same `section` share one
aside group under that heading (`<nav aria-labelledby>`); items without a section form an unnamed first group.
`data-testid` defaults to `demo-nav-<route>` (keep the e2e selectors a demo had).

**Blocks.** `nowo_ui_demo_platform_header_end` (extra top bar actions, before the locale pills),
`nowo_ui_demo_platform_aside_end` (extra aside content after the nav: DashboardMenu renders its own menus there),
`nowo_ui_demo_platform_footer` (replace the footer), and the page contract blocks `nowo_ui_document_title`,
`nowo_ui_head`, `nowo_ui_styles` (add the bundle's own CSS with `{{ parent() }}`), `nowo_ui_page_header`,
`nowo_ui_flashes`, `nowo_ui_content` (default: `block body`), `nowo_ui_modals`, `nowo_ui_scripts`. Bundle widgets that
float over the page (a chat dock, a cookie banner, a page builder canvas) render in `body` / `nowo_ui_modals` as
before: the shell never clips its content area and fixed elements cover the viewport.

**Drawer.** The shell root carries `data-nowo-ui-drawer-a11y` (any two-mode app shell can opt in): a hidden aside (the
closed phone drawer, a collapsed desktop aside) is `inert`; the burgers carry the real `aria-expanded`, label and glyph
on load and on breakpoint changes; opening the phone drawer moves the focus to the current link, makes the rest of the
page inert and locks the page scroll (`nowo-ui-drawer-open` on `<html>`); the burger, the backdrop, Escape or a link
close it and the focus returns to the burger.

**Flashes** use `@NowoUiKit/demo_platform/_flashes.html.twig`: icon, a visually hidden type prefix, `role="status"`
(success, info) or `role="alert"` (warning, error), and a dismiss button (`[data-nowo-ui-dismiss]` inside
`[data-nowo-ui-dismissible]`, handled by `nowo-ui-shell.js`). Pass `flash_messages` to render fixed messages.

**Accessibility.** A skip link (first focusable element) to `#nowo-ui-content` (`tabindex="-1"`); one banner, one
named complementary landmark (the aside), one `main`, one `contentinfo`; every `nav` is named (`aria-label` or
`aria-labelledby` its section heading); the burger has `aria-controls` / `aria-expanded` and names its next action;
the locale pills mark the current locale with `aria-current` and read the full language name (the visible code is
`aria-hidden`); focus rings use `--nowo-ui-focus-ring-color`. No inline style, inline handler or inline script (the
theme boot script carries the request CSP nonce). The UiKit demo checks it with axe (wcag2a/2aa/21a/21aa, light and
dark, desktop and phone): `/kit/demo-platform`, `e2e/tests/demo-platform.spec.ts`.

**Layout rules (the demo layout grammar).** Every demo follows the same rules; UiKit provides each piece, so a demo
never hand-rolls card markup or writes CSS:

1. **Page header**: `nowo_ui_page_header` with the `page_header` partial — title, subtitle (`intro`), the page actions
   on the right (`toolbar`). One per page.
2. **Flashes** sit under the page header (the shell's `nowo_ui_flashes` block; never move them).
3. **Everything else is a section card**: `{% embed '@NowoUiKit/demo_platform/_section.html.twig' with {title, intro,
   kind} %}` — card header with the title (+ intro) and the section actions on the right (`section_actions`), the
   body (`section_body`), an optional footer (`section_footer`).
4. **Tables** always in a section with `kind: 'table'`: the body is a focusable scroll region, so a wide table scrolls
   inside the card, never the page (also on phones). The scaffolds' table region (`[data-nowo-ui-region="table"]`) is
   painted as a card by the shell.
5. **Forms** always in a card: `kind: 'form'` with the actions in `section_footer` (bottom right, primary button
   last), or a UiKit form scaffold / `nowo-ui-form-panel` (painted as a card by the shell; `.nowo-ui-form__actions`
   is right-aligned).
6. **Lists and detail views** in a section (`kind: 'list'` / `'detail'`); card grids use `.nowo-ui-cards`.
7. **Empty, loading and error states**: `state: 'empty' | 'loading' | 'error'` (or `empty: true`) on the section, with
   `state_title` (empty) and `state_message`: a centred empty block with an icon, skeleton lines with `aria-busy` on the
   body, a danger alert with an icon and a type prefix; never a hand-written "no rows" paragraph.
8. **One spacing scale and one gap**: `--nowo-ui-demo-space-1..4` (0.25 / 0.5 / 1 / 1.5 rem) and
   `--nowo-ui-demo-gap` (1 rem) between every block of the content area and between cards of a grid.
9. **One primary button per view** (the page header's main action, or a form's submit); everything else outline /
   secondary. Row actions and dialogs do not count.
10. **Badges and status colours from tokens only**: `nowo-ui-badge` + `--info` / `--success` / `--warning` /
    `--danger` / `--neutral`; no colour literal.
11. **No demo styles**: a demo has no stylesheet, no `<style>`, no `style=""` and links no stylesheet but UiKit's and
    the bundles' own assets (`bundles/…`). What a demo needs and UiKit lacks becomes a UiKit class or block.
    `vendor/bin/nowo-ui-demo-style-lint demo/symfony8` enforces it (exit 1 on a finding; `--allow=<glob>` only for
    the documented exemptions) UiKit's own demo has one: its host-theme preview (`/page-contract`, the Acme
    stylesheet and font), see `make demo-style-lint`. Its "Shell lab" pages (full-page previews of the kit's shells)
    take their few host-side rules from the last section of `css/nowo-ui-demo-platform.css`.
12. **Phones**: the aside is an accessible drawer (inert when closed, focus in and out, scroll lock), the locale pills
    open it, controls are 44 px high on coarse pointers, tables scroll inside their card (cells never wrap
    mid-value; `.nowo-ui-cell--wrap` opts a long-text column in, `.nowo-ui-cell--num` / `--date` align and keep
    values whole), dialogs are bottom sheets, and the page never scrolls sideways.
13. **Forms**: required fields carry an asterisk (Symfony's `required` label class), optional ones may say so in their
    help; `aria-invalid` fields turn red with their error under the label; after a failed submit an error summary
    links to the fields; checkboxes are 18 px (24 px on touch) with the label beside them; disabled and read-only
    controls look it.
14. **No host theme**: the shell prints no `<style data-nowo-ui-theme-tokens>`; `nowo-ui-demo-style-lint` fails on a
    template calling `nowo_ui_tokens()`, `nowo_ui_theme_tokens()` or `nowo_ui_appearance_style()`.

**Screenshots of a demo.** The Symfony toolbar is not part of the platform: take README screenshots with the profiler
toolbar hidden (`APP_DEBUG=0`, or `web_profiler.toolbar: false` for the capture).

## Kitchen sink

Render `@NowoUiKitBundle/demo/kitchen_sink.html.twig` from a host controller (see `demo/symfony8`). Optional context: `pagination`, `layout_template`.

## Related docs

- [THEMING.md](THEMING.md) — every `--nowo-ui-*` token, defaults, host theme examples
- [STIMULUS.md](STIMULUS.md) — data-attribute contracts / Stimulus peers
- [ADOPTION.md](ADOPTION.md) — consolidating Beacon + feature bundles
- [ROADMAP.md](ROADMAP.md) — phase status

## Toasts in a host

A host that needs its own wiring extends the partial instead of copying it (2.9) and registers the template as the
`toasts` theme partial:

```twig
{# templates/_toasts.html.twig — nowo_ui_kit.theme.partials.toasts #}
{% extends '@NowoUiKitBundle/partials/_toasts.html.twig' %}
{% set toast_roles = false %}                {# the stack is the live region: no double announcement #}
{% set timeouts = {error: 0, warning: 0} %}  {# errors stay until dismissed (WCAG 2.2.1) #}
{% set toast_classes = {toast: 'flash', message: 'flash__message'} %}
{% set toast_type_classes = {error: 'flash-error', warning: 'flash-warning', info: 'flash-info', default: 'flash-success'} %}
{% set toast_flash_slots = false %}         {# the flash_<type> slots style inline flashes only #}
{% block toast_attributes %} data-toast-stack-target="toast"{% endblock %}
{% block toast_text %}{{ message|trans }}{% endblock %}
{% block toast_dismiss_attributes %} data-action="toast-stack#dismiss"{% endblock %}
```

The stack root takes the `toasts` slot classes and attributes (e.g. `data-controller: toast-stack`). Defaults keep
the 1.x markup: a role per toast, 8 s for errors and warnings, 5 s otherwise.

### Where the toasts stand (2.97)

```yaml
nowo_ui_kit:
    theme:
        toasts:
            placement: bottom-center   # bottom-end (default) | bottom-center | bottom-start | top-end | top-center
            in_dialogs: true           # false (default)
        tokens:
            toast-clear: '3.5rem'      # room for what the host pins to the same edge
```

- `placement` is printed as `data-nowo-ui-toast-placement` on the stack; the default prints nothing. *End* is the right
  edge and *start* the left one, in right-to-left pages too, as the stack always stood.
- Tokens: `--nowo-ui-toast-inset-block` and `--nowo-ui-toast-inset-inline` (distance to the edges, `1rem`),
  `--nowo-ui-toast-width` (`22rem`) and `--nowo-ui-toast-clear` (`0px`, added to the block distance). They are limited:
  whatever they say, the stack is whole on the screen and at least 16rem wide where the screen allows it.
- The kit does not add the safe areas of a phone (`viewport-fit=cover`): do it on the stack, at the bottom or at the top:
  `.nowo-ui-toast-stack { --nowo-ui-toast-clear: env(safe-area-inset-bottom, 0px); }`.
- `--nowo-ui-toast-clear-end` (`1rem`) stays free at the opposite edge, for example under a fixed header: the upper edge for
  a stack at the bottom, the lower one for a stack at the top. Add the safe area yourself:
  `calc(3.5rem + env(safe-area-inset-top, 0px))`. A stack that would be taller scrolls and shows each new toast (script);
  when another one leaves, it stays where the reader is. The stack always keeps a height of 4rem.
- Write `0px`, not `0`, in `--nowo-ui-toast-clear` and `--nowo-ui-toast-clear-end`: they are used in `calc()`, where a
  number without a unit makes the whole distance invalid.
- If you move the stack with your own `bottom` or `top`, set its `max-height` too: it wins over the kit's, and the stack
  starts to scroll there. Use the selector `.nowo-ui-toast-stack:not([data-nowo-ui-toast-row])`, so that the row of a dialog
  keeps its own height.
- In the row of a dialog none of these distances apply: the row is at most 14rem or 40 % of the screen high (4.5rem on a
  very low screen), and the dialog itself keeps clear of the edges.
- One page or layout may differ: the options `toast_placement` and `toast_in_dialogs` of the `toasts` partial win.

### Toasts and dialogs (2.97)

A modal `<dialog>` makes the page behind it inert: a toast there is dimmed, cannot be closed and is not announced.

- **Let it wait, when it can:** `nowoUiToast({message, whenModalCloses: true})` (`data-nowo-ui-toast-when-modal-closes` on
  a button) returns `null` and shows the toast when no modal dialog is open. Of those that waited the last three show, and
  the errors. One that repeats, with the same title and message, shows once: name the file or the record in the message,
  or two failures look like one. **A full page load loses what waits**, also the one after a save
  in the kit's form dialog: do not let an error wait that the person must see.
- **Your own work** (a notice of your own markup, a reload) waits in the same queue: [after the dialogs](#after-the-dialogs-297).
- **Say it in the dialog, when it is about the dialog:** an error next to its field needs no toast.
- **`in_dialogs: true`** for the rest: while a modal dialog is open the stack is its last row, under the footer. The body
  of the dialog gives up the room, so no button is covered. It follows the topmost dialog, returns to its place when
  that closes, and to `<body>` when the dialog leaves the page without closing. Toasts keep their time, and dismissing
  the focused one keeps the focus in the dialog.
- The stack is one element that moves, so each toast is announced once. A toast shown when the stack has to
  move, or has just moved, joins it a moment later and in order: `nowoUiToast()` returns it before it is in the page.
- Needs `js/nowo-ui-toast.js` and a stack in the page: use `toast_client: true`, else there is one only with flashes. The
  Stimulus peer `toast-stack` alone does not move the stack.
- A dialog of your own markup needs nothing if its content stands in a column: the row is its last child, and sticks to the
  lower edge if the dialog itself scrolls. In a dialog laid out as a row or a grid, give `[data-nowo-ui-toast-row]` its place.

### Toasts that your script appends (2.97)

A script may add its own notices to the stack with `appendChild()`. The kit then keeps the stack on the screen and shows
the newest one, unless the focus is inside the stack; when one leaves, the stack stays where it is. It also takes them
along into the row of a dialog. The rest is yours:

- **Time and focus.** The kit does not hide an appended notice, nor pause it, nor move the focus when your script removes it.
- **Announcing.** After the stack moved (a dialog opened or closed) wait 60 ms before you append, or a screen reader may
  miss the notice. [`nowoUiAfterModals()`](#after-the-dialogs-297) waits that long after a dialog closed.
- **`data-nowo-ui-toast`** marks a toast. Set it: a stack that is rescued from a dialog that left the page brings only
  marked toasts back for certain, and a stack printed without `toast_client` leaves with its last marked toast. It gives no
  time, but a button `data-nowo-ui-toast-dismiss` inside closes the toast and keeps the focus. The Stimulus peer times it if
  it is a target of the peer. If `js/nowo-ui-toast.js` binds again (a second copy), it does time it by `data-timeout`;
  `data-timeout="0"` prevents that.
- A stack in `<body>` may arrive later. For one deeper in the page, have it there when the script loads.

### After the dialogs (2.97)

`window.nowoUiAfterModals(callback)` (`js/nowo-ui-toast.js`) runs the callback when no modal `<dialog>` is open: at once,
or after the last one closes. It returns a function that cancels the wait.

```ts
const cancel = window.nowoUiAfterModals(() => showMyNotice(notice));
// the notice is out of date before the dialog closed:
cancel();
```

- It looks a moment (60 ms) after a dialog changed. What already waits never runs between two dialogs that change in the
  same task, nor while another dialog is open. If the next dialog opens later, for example after a request, it does run
  in between: **open the next dialog before you close the first**. A callback added while no dialog is open runs at once.
- Callbacks and the toasts with `whenModalCloses` run in the order they were added. While others wait for their turn, a
  new one takes its place behind them, also when the last dialog has just closed. If a callback opens a modal dialog, the
  rest wait for that one.
- An error in a callback goes to the page's error handlers (`reportError`) and the next one runs. A promise is not awaited.
- A dialog that leaves the page without closing, a page swap and the back/forward cache leave nothing waiting. A full page
  load loses what waits.
- **After a save the page may be leaving:** the kit's form dialog closes and then loads its target, and callbacks may still
  run on the old page. Do not mark a notice as seen in the callback, but when it has been visible for a moment. Do not
  reload in it either: that can replace the redirect of the save.
- After a page swap the callbacks of the old page run on the new one: cancel them when the component that added them goes.
- There is no limit and nothing runs early. At 100 waiting callbacks the console shows one warning. To show only the latest
  few, cancel the older ones.

## Browser console

The bundle's script logs one line when it loads (`📦 [ui-kit/<name>] script loaded, build: 2026-11-23 14:05 UTC`) so a developer can tell which build a page runs. To silence it, set `<html data-nowo-console="quiet">` or `globalThis.NOWO_CONSOLE = 'quiet'` before the script loads; nothing is printed then. The default is unchanged.
