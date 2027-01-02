# Theme slots (REQ-UI-003)

The published styling vocabulary of the UiKit page contract: **slots** (classes + attributes), **partials** and
**tokens**, configured once under `nowo_ui_kit.theme` and read by UiKit scaffolds and every UI bundle through
`nowo_ui_class()`, `nowo_ui_attrs()` and `nowo_ui_partial()`. Single source in code:
`Nowo\UiKitBundle\Theme\ThemeSlots` (`SLOTS`, `PARTIALS`). Concepts and scaffolds: [`PAGE_CONTRACT.md`](PAGE_CONTRACT.md).

Adding a slot or partial name is a **minor** change; renaming or removing one is **breaking** ("Template contract" in
[`UPGRADING.md`](UPGRADING.md)).

## Table of contents

- [How a slot resolves](#how-a-slot-resolves)
  - [Dropping the framework defaults](#dropping-the-framework-defaults)
- [Slots](#slots)
  - [Badges](#badges)
  - [2.5 slots](#25-slots)
  - [2.2 slots](#22-slots)
- [Attributes](#attributes)
- [Partials](#partials)
- [Tokens](#tokens)
- [Per-page-type variation](#per-page-type-variation)
- [Per-bundle exceptions](#per-bundle-exceptions)
- [Configuration reference](#configuration-reference)
- [Contract-test allow-lists](#contract-test-allow-lists)

## How a slot resolves

```twig
<table class="{{ nowo_ui_class('table', page.bundle) }}"{{ nowo_ui_attrs('table', page.bundle) }}>
```

`nowo_ui_class(slot, bundle = null, framework = null, page = null, defaults = true)` returns, de-duplicated and in this
order (`defaults: false`, 2.3: without step 2 — host-only mode):

1. the **semantic** class(es) of the slot (`nowo-ui-*`, always present — `nowo-ui.css` styles them from tokens);
2. the **UiKit framework defaults** for `nowo_ui_kit.css_framework` (or the `framework` argument): `bootstrap5`,
   `bootstrap` and `tabler` share the Bootstrap 5 defaults, `bootstrap4` has its own badge classes and falls back to
   Bootstrap 5 for the rest, `tailwind` only carries layout / spacing / type-scale utilities (never palette or
   radius), `foundation` its own; `custom` and `none` get the semantic class only — unless the theme drops them for
   that slot ([below](#dropping-the-framework-defaults));
3. the **host** classes of `theme.classes.<slot>` — or, on a page type whose `theme.pages.<type>.classes` defines
   the slot, the **page-type classes instead**, or, when `bundle` is given and `theme.bundles.<bundle>.classes`
   defines the slot, the **bundle exception instead** (it replaces both). `page` defaults to the
   `nowo_ui_page_type` Twig variable every scaffold sets ([below](#per-page-type-variation)).

Example (`css_framework: bootstrap5`, `theme.classes.table: 'data-table'`):
`nowo-ui-table nowo-ui-table--striped table table-hover align-middle data-table`.

The 1.x partials keep their macro classes and append only the host / bundle classes
(`nowo_ui_theme.macroClasses(slot, macroClasses, bundle)`), so their output is unchanged until a theme is configured.

Class values may contain any printable character — Tailwind arbitrary and child variants such as `[&>li]:mt-1`,
`content-['·']` or `data-[state=open]:block` included. UiKit prints slot classes HTML-escaped inside a quoted `class`
attribute (`"`, `'`, `<`, `>` and `&` become entities), so a value cannot leave its attribute; only control characters
(other than whitespace) and invalid UTF-8 are rejected. Host templates print them the same way:
`class="{{ nowo_ui_class('…') }}"`, never through `|raw`.

### Dropping the framework defaults

A host whose design system already styles a slot can drop UiKit's framework defaults for it, so no Bootstrap /
Tailwind / Foundation class (e.g. `badge bg-success-subtle`, `btn btn-primary`, `card`) fights the host classes. The
semantic `nowo-ui-*` class always stays.

```yaml
nowo_ui_kit:
  theme:
    framework_defaults: true                       # default; false = semantic + host classes for every slot
    classes:
      table: 'data-table'                          # string (or list): appended to the defaults, as before
      badge_success: { value: 'acme-badge acme-badge--ok', framework_defaults: false }   # this slot only
      card: { framework_defaults: false }          # drop the defaults, no host class
    bundles:
      NowoHttpLogBundle:
        framework_defaults: false                  # every slot of this bundle (unset = inherit)
        classes: { table: { value: 'dense', framework_defaults: true } }
```

The most specific setting wins: bundle slot entry > bundle `framework_defaults` > page-type slot entry > page-type
`framework_defaults` > host slot entry > host `framework_defaults`. With `css_framework: bootstrap5`:

| Config | `nowo_ui_class('badge_success')` |
| --- | --- |
| none | `nowo-ui-badge nowo-ui-badge--success badge bg-success-subtle text-success-emphasis border border-success-subtle` |
| `classes.badge_success: 'acme-badge'` | `nowo-ui-badge nowo-ui-badge--success badge bg-success-subtle text-success-emphasis border border-success-subtle acme-badge` |
| `classes.badge_success: { value: 'acme-badge', framework_defaults: false }` | `nowo-ui-badge nowo-ui-badge--success acme-badge` |
| `framework_defaults: false` | `nowo-ui-badge nowo-ui-badge--success` |

The 1.x partials honour it too: when the defaults are dropped for a slot, only the `nowo-ui-*` and `is-*` classes of
the macro output are kept (`nowo_ui_theme.macroClasses()`); the `ui.*` macros called directly are not affected.
`nowo_ui_theme.frameworkDefaults(slot, bundle)` tells whether they apply.

## Slots

`—` = no default for that framework (semantic class only).

| Slot | Semantic (always) | bootstrap5 / tabler | bootstrap4 | tailwind | foundation |
| --- | --- | --- | --- | --- | --- |
acquired by option-cards: uikit rows (slot 2/8, group UiKitBundle)
| `document` | `nowo-ui-document` | — | — | — | — |
| `body` | `nowo-ui-body` | — | — | — | — |
| `page` | `nowo-ui-page` | — | — | — | — |
| `navigation` | `nowo-ui-navigation` | — | — | — | — |
| `content` | `nowo-ui-content` | — | — | — | — |
| `host_page` | `nowo-ui-host-page` | — | — | — | — |
| `page_width` | `nowo-ui-page-width` | — | — | — | — |
| `shell` | `nowo-ui-shell` | — | — | — | — |
| `burger` | `nowo-ui-burger nowo-ui-btn nowo-ui-btn--secondary nowo-ui-btn--sm` | `btn btn-outline-secondary btn-sm` | `btn btn-outline-secondary btn-sm` | `inline-flex items-center gap-1 font-medium px-2 py-1 text-sm border` | `button secondary tiny` |
| `breadcrumbs` | `nowo-ui-breadcrumbs` | — | — | — | — |
| `breadcrumb_link` | `nowo-ui-breadcrumbs__link` | — | — | — | — |
| `breadcrumb_separator` | `nowo-ui-breadcrumbs__separator` | — | — | — | — |
| `page_header` | `nowo-ui-page-header` | `d-flex flex-wrap align-items-start justify-content-between gap-2 mb-3` | `d-flex flex-wrap align-items-start justify-content-between gap-2 mb-3` | `flex flex-wrap items-start justify-between gap-2 mb-3` | `grid-x grid-margin-x align-middle mb-3` |
| `page_title` | `nowo-ui-page-header__title` | `h3 mb-1` | `h3 mb-1` | `text-xl font-semibold mb-1` | — |
| `page_intro` | `nowo-ui-page-header__intro` | `mb-0` | `mb-0` | `text-sm` | — |
| `page_title_row` | `nowo-ui-page-header__title-row` | — | — | — | — |
| `page_status` | `nowo-ui-page-status` | — | — | — | — |
| `header_actions` | `nowo-ui-header-actions` | — | — | — | — |
| `toolbar` | `nowo-ui-toolbar` | `d-flex flex-wrap align-items-center gap-1 mb-2` | `d-flex flex-wrap align-items-center gap-1 mb-2` | `flex flex-wrap items-center gap-1 mb-2` | `grid-x grid-margin-x align-middle mb-2` |
| `btn` | `nowo-ui-btn` | `btn` | `btn` | `inline-flex items-center gap-1 font-medium px-3 py-1.5 text-sm` | `button` |
| `btn_primary` | `nowo-ui-btn nowo-ui-btn--primary` | `btn btn-primary` | `btn btn-primary` | `inline-flex items-center gap-1 font-medium px-3 py-1.5 text-sm` | `button primary` |
| `btn_secondary` | `nowo-ui-btn nowo-ui-btn--secondary` | `btn btn-outline-secondary` | `btn btn-outline-secondary` | `inline-flex items-center gap-1 font-medium px-3 py-1.5 text-sm border` | `button secondary` |
| `btn_danger` | `nowo-ui-btn nowo-ui-btn--danger` | `btn btn-outline-danger` | `btn btn-outline-danger` | `inline-flex items-center gap-1 font-medium px-3 py-1.5 text-sm border` | `button alert` |
| `btn_link` | `nowo-ui-btn nowo-ui-btn--link` | `btn btn-link` | `btn btn-link` | `inline-flex items-center gap-1 font-medium px-3 py-1.5 text-sm underline-offset-2 px-0` | `button secondary` |
| `btn_danger_solid` | `nowo-ui-btn nowo-ui-btn--danger nowo-ui-btn--solid` | `btn btn-danger` | `btn btn-danger` | `inline-flex items-center gap-1 font-medium px-3 py-1.5 text-sm` | `button alert` |
| `btn_sm` | `nowo-ui-btn--sm` | `btn-sm` | `btn-sm` | — | `tiny` |
| `back_link` | `nowo-ui-back-link` | `btn btn-link btn-sm px-0 text-decoration-none` | `btn btn-link btn-sm px-0 text-decoration-none` | `inline-flex items-center gap-1 text-sm font-medium` | `button clear tiny` |
| `btn_icon` | `nowo-ui-btn--icon` | — | — | — | — |
| `table_wrap` | `nowo-ui-table-wrap` | `table-responsive` | `table-responsive` | `overflow-x-auto` | — |
| `table` | `nowo-ui-table nowo-ui-table--striped` | `table table-striped table-hover align-middle` | `table table-striped table-hover align-middle` | `min-w-full text-sm text-left` | `stack table` |
| `table_caption` | `nowo-ui-table__caption` | — | — | — | — |
| `list_card_header` | `nowo-ui-list-card__header` | `d-flex flex-wrap justify-content-end gap-2 mb-2` | `d-flex flex-wrap justify-content-end gap-2 mb-2` | `flex flex-wrap justify-end gap-2 mb-2` | — |
| `table_head` | `nowo-ui-table__head` | — | — | — | — |
| `table_head_row` | `nowo-ui-table__head-row` | — | — | — | — |
| `table_head_cell` | `nowo-ui-table__head-cell` | — | — | — | — |
| `sortable_header` | `nowo-ui-table__head-cell--sortable` | — | — | — | — |
| `sort_link` | `nowo-ui-sort` | — | — | — | — |
| `sort_button` | `nowo-ui-sort nowo-ui-sort--button` | — | — | — | — |
| `table_actions_head` | `nowo-ui-table__actions` | — | — | — | — |
| `table_actions_cell` | `nowo-ui-table__actions` | — | — | — | — |
| `table_row` | `nowo-ui-table__row` | — | — | — | — |
| `table_foot` | `nowo-ui-table__foot` | — | — | — | — |
| `table_cell` | `nowo-ui-table__cell` | — | — | — | — |
| `table_cell_muted` | `nowo-ui-table__cell--muted` | `text-muted` | `text-muted` | — | `text-secondary` |
| `row_actions` | `nowo-ui-row-actions` | `d-flex gap-1` | `d-flex gap-1` | `flex gap-1` | `button-group` |
| `action` | `nowo-ui-action` | — | — | — | — |
| `row_action_disabled` | `nowo-ui-action--disabled` | — | — | — | — |
| `action_primary` | `nowo-ui-btn--primary` | — | — | — | — |
| `action_secondary` | `nowo-ui-btn--secondary` | — | — | — | — |
| `action_danger` | `nowo-ui-btn--danger` | — | — | — | — |
| `action_neutral` | `nowo-ui-btn--secondary` | — | — | — | — |
| `badge` | `nowo-ui-badge` | `badge bg-body-tertiary text-body-emphasis border` | `badge badge-light border` | `inline-flex border px-2 py-0.5 text-xs` | `badge secondary` |
| `badge_primary` | `nowo-ui-badge nowo-ui-badge--primary` | `badge bg-primary-subtle text-primary-emphasis border border-primary-subtle` | `badge badge-primary` | `inline-flex border px-2 py-0.5 text-xs` | `badge primary` |
| `badge_success` | `nowo-ui-badge nowo-ui-badge--success` | `badge bg-success-subtle text-success-emphasis border border-success-subtle` | `badge badge-success` | `inline-flex border px-2 py-0.5 text-xs` | `badge success` |
| `badge_warning` | `nowo-ui-badge nowo-ui-badge--warning` | `badge bg-warning-subtle text-warning-emphasis border border-warning-subtle` | `badge badge-warning` | `inline-flex border px-2 py-0.5 text-xs` | `badge warning` |
| `badge_danger` | `nowo-ui-badge nowo-ui-badge--danger` | `badge bg-danger-subtle text-danger-emphasis border border-danger-subtle` | `badge badge-danger` | `inline-flex border px-2 py-0.5 text-xs` | `badge alert` |
| `badge_info` | `nowo-ui-badge nowo-ui-badge--info` | `badge bg-primary-subtle text-primary-emphasis border border-primary-subtle` | `badge badge-info` | `inline-flex border px-2 py-0.5 text-xs` | `badge primary` |
| `badge_neutral` | `nowo-ui-badge nowo-ui-badge--neutral` | `badge bg-body-tertiary text-body-secondary border` | `badge badge-light border` | `inline-flex border px-2 py-0.5 text-xs` | `badge secondary` |
| `filters` | `nowo-ui-filters nowo-ui-search` | `d-grid gap-3 mb-3` | `d-grid gap-3 mb-3` | `grid gap-3 mb-4` | — |
| `filters_actions` | `nowo-ui-filters__actions` | `d-flex flex-wrap align-items-end gap-2` | `d-flex flex-wrap align-items-end gap-2` | `flex flex-wrap items-end gap-2` | — |
| `filters_field` | `nowo-ui-filters__field` | — | — | — | — |
| `input` | `nowo-ui-input` | `form-control` | `form-control` | `block w-full max-w-xs border px-3 py-1.5 text-sm` | — |
| `check` | `nowo-ui-check` | `form-check` | `form-check` | `inline-flex items-center gap-2` | — |
| `check_input` | `nowo-ui-check__input` | `form-check-input` | `form-check-input` | — | — |
| `input_invalid` | `nowo-ui-input--invalid` | `is-invalid` | `is-invalid` | — | — |
| `form_error` | `nowo-ui-form-error` | `invalid-feedback d-block` | `invalid-feedback d-block` | `text-sm mt-1` | — |
| `form_errors` | `nowo-ui-form-errors` | — | — | — | — |
| `form_row` | `` | `mb-3` | `mb-3` | — | — |
| `form_row_check` | `` | `mb-3` | `mb-3` | — | — |
| `form_label` | `` | — | — | — | — |
| `input_wide` | `nowo-ui-input nowo-ui-input--wide` | `form-control` | `form-control` | `block w-full max-w-xl border px-3 py-1.5 text-sm` | — |
| `input_full` | `nowo-ui-input nowo-ui-input--full` | `form-control` | `form-control` | `block w-full border px-3 py-1.5 text-sm` | — |
| `pagination` | `nowo-ui-pagination` | `d-flex flex-wrap align-items-center justify-content-between gap-2 mt-3` | `d-flex flex-wrap align-items-center justify-content-between gap-2 mt-3` | `flex flex-wrap items-center justify-between gap-2 mt-3` | — |
| `pagination_link` | `nowo-ui-pagination__link` | `page-link` | `page-link` | — | — |
| `pagination_active` | `nowo-ui-pagination__link is-active` | `page-link` | `page-link` | — | — |
| `pagination_info` | `nowo-ui-pagination__info` | — | — | — | — |
| `pagination_compact` | `nowo-ui-pagination nowo-ui-pagination--compact` | `d-flex flex-wrap align-items-center justify-content-between gap-2 mt-3` | `d-flex flex-wrap align-items-center justify-content-between gap-2 mt-3` | `flex flex-wrap items-center justify-between gap-2 mt-3` | — |
| `pagination_page` | `nowo-ui-pagination__page` | — | — | — | — |
| `pagination_per_page` | `nowo-ui-pagination__per-page-form` | — | — | — | — |
| `pagination_select` | `nowo-ui-pagination__select` | `form-select form-select-sm` | `form-select form-select-sm` | `border px-2 py-1 text-sm` | — |
| `keyset_pager` | `nowo-ui-keyset-pager` | `d-flex flex-wrap align-items-center justify-content-between gap-2 mt-3` | `d-flex flex-wrap align-items-center justify-content-between gap-2 mt-3` | `flex flex-wrap items-center justify-between gap-2 mt-3` | `grid-x align-justify align-middle mt-3` |
| `keyset_pager_link` | `nowo-ui-keyset-pager__link` | `btn btn-outline-secondary btn-sm` | `btn btn-outline-secondary btn-sm` | `inline-flex items-center gap-1 font-medium px-2 py-1 text-sm border` | `button secondary tiny` |
| `keyset_pager_per_page` | `nowo-ui-keyset-pager__per-page` | `d-flex align-items-center gap-2` | `d-flex align-items-center gap-2` | `flex items-center gap-2` | — |
| `keyset_pager_option` | `nowo-ui-keyset-pager__option` | `btn btn-link btn-sm` | `btn btn-link btn-sm` | `px-2 py-1 text-sm underline` | — |
| `code` | `nowo-ui-code` | — | `text-body` | `font-mono text-sm` | — |
| `code_block` | `nowo-ui-code-block` | `border p-3` | `border p-3` | `font-mono text-sm p-3 border` | — |
| `muted` | `nowo-ui-muted` | `text-muted` | `text-muted` | — | `text-secondary` |
| `empty` | `nowo-ui-empty nowo-ui-muted` | `text-muted` | `text-muted` | — | `text-secondary` |
| `empty_embedded` | `nowo-ui-empty nowo-ui-empty--embedded nowo-ui-muted` | `text-muted` | `text-muted` | — | `text-secondary` |
| `flashes` | `nowo-ui-flashes` | — | — | — | — |
| `flash` | `nowo-ui-flash` | — | — | — | — |
| `flash_success` | `nowo-ui-flash nowo-ui-flash--success` | `alert alert-success` | `alert alert-success` | `px-4 py-3 text-sm mb-2 border` | `callout success` |
| `flash_error` | `nowo-ui-flash nowo-ui-flash--error` | `alert alert-danger` | `alert alert-danger` | `px-4 py-3 text-sm mb-2 border` | `callout alert` |
| `flash_warning` | `nowo-ui-flash nowo-ui-flash--warning` | `alert alert-warning` | `alert alert-warning` | `px-4 py-3 text-sm mb-2 border` | `callout warning` |
| `flash_info` | `nowo-ui-flash nowo-ui-flash--info` | `alert alert-info` | `alert alert-info` | `px-4 py-3 text-sm mb-2 border` | `callout alert` |
| `toasts` | `nowo-ui-toast-stack` | — | — | — | — |
| `progress` | `nowo-ui-progress-field` | — | — | — | — |
| `progress_meter` | `nowo-ui-progress-meter` | — | — | — | — |
| `card` | `nowo-ui-card` | `card` | `card` | `border` | `callout` |
| `card_header` | `nowo-ui-card__header` | `card-header d-flex flex-wrap align-items-start justify-content-between gap-2` | `card-header d-flex flex-wrap align-items-start justify-content-between gap-2` | `flex flex-wrap items-start justify-between gap-2 border-b px-4 py-3` | — |
| `card_body` | `nowo-ui-card__body` | `card-body` | `card-body` | `px-4 py-3` | — |
| `card_footer` | `nowo-ui-card__footer` | `card-footer` | `card-footer` | `border-t px-4 py-3` | — |
| `card_title` | `nowo-ui-card__title` | — | — | — | — |
| `card_intro` | `nowo-ui-card__intro` | — | — | — | — |
| `cards` | `nowo-ui-cards` | — | — | — | — |
| `section` | `nowo-ui-section` | `mb-4` | `mb-4` | `mb-6` | — |
| `detail_list` | `nowo-ui-detail-list` | — | — | — | — |
| `detail_item` | `nowo-ui-detail-list__item` | — | — | — | — |
| `detail_term` | `nowo-ui-detail-list__term` | — | — | — | — |
| `detail_value` | `nowo-ui-detail-list__value` | — | — | — | — |
| `detail_list_meta` | `nowo-ui-detail-list--meta` | — | — | — | — |
| `detail_list_facts` | `nowo-ui-detail-list--facts` | — | — | — | — |
| `stat_row` | `nowo-ui-stat-row` | — | — | — | — |
| `stat` | `nowo-ui-stat` | — | — | — | — |
| `stat_label` | `nowo-ui-stat__label` | — | — | — | — |
| `stat_value` | `nowo-ui-stat__value` | — | — | — | — |
| `stat_hint` | `nowo-ui-stat__hint` | — | — | — | — |
| `kpis` | `nowo-ui-kpis` | — | — | — | — |
| `kpi` | `nowo-ui-kpi` | `card` | `card` | `border` | `callout` |
| `kpi_label` | `nowo-ui-kpi__label` | — | — | — | — |
| `kpi_value` | `nowo-ui-kpi__value` | — | — | — | — |
| `kpi_hint` | `nowo-ui-kpi__hint` | — | — | — | — |
| `kpi_link` | `nowo-ui-kpi--link` | — | — | — | — |
| `tabs` | `nowo-ui-tabs` | `nav nav-tabs mb-3` | `nav nav-tabs mb-3` | `flex flex-wrap gap-2 border-b mb-3` | `tabs` |
| `tab` | `nowo-ui-tabs__item` | `nav-link` | `nav-link` | `px-3 py-2 text-sm no-underline` | `tabs-title` |
| `tab_active` | `nowo-ui-tabs__item nowo-ui-tabs__item--active` | `nav-link active` | `nav-link active` | `px-3 py-2 text-sm no-underline border-b-2` | `tabs-title is-active` |
| `tabs_secondary` | `nowo-ui-tabs nowo-ui-tabs--secondary` | `nav nav-pills mb-3` | `nav nav-pills mb-3` | `flex flex-wrap gap-2 mb-3` | `menu` |
| `locale_tabs_nav` | `nowo-ui-tabs nowo-ui-locale-tabs__nav` | `nav nav-tabs` | `nav nav-tabs` | `flex flex-wrap gap-2 border-b` | `tabs` |
| `tab_panel` | `nowo-ui-tabs__panel` | — | — | — | — |
| `menu` | `nowo-ui-menu` | — | — | — | — |
| `menu_toggle` | `nowo-ui-menu__toggle` | `btn btn-outline-secondary btn-sm` | `btn btn-outline-secondary btn-sm` | `inline-flex items-center gap-1 font-medium px-2 py-1 text-sm border` | `button secondary tiny` |
| `menu_toggle_square` | `nowo-ui-menu__toggle--square` | — | — | — | — |
| `menu_panel` | `nowo-ui-menu__panel` | — | — | — | — |
| `menu_item` | `nowo-ui-menu__item` | — | — | — | — |
| `popover` | `nowo-ui-popover` | — | — | — | — |
| `segmented` | `nowo-ui-segmented` | — | — | — | — |
| `segmented_option` | `nowo-ui-segmented__option` | — | — | — | — |
| `option_cards` | `nowo-ui-option-cards` | — | — | — | — |
| `option_cards_legend` | `nowo-ui-option-cards__legend` | — | — | — | — |
| `option_cards_grid` | `nowo-ui-option-cards__grid` | — | — | — | — |
| `option_card` | `nowo-ui-option-card` | — | — | — | — |
| `option_card_input` | `nowo-ui-option-card__input` | — | — | — | — |
| `option_card_icon` | `nowo-ui-option-card__icon` | — | — | — | — |
| `option_card_header` | `nowo-ui-option-card__header` | — | — | — | — |
| `option_card_title` | `nowo-ui-option-card__title` | — | — | — | — |
| `option_card_meta` | `nowo-ui-option-card__meta` | — | — | — | — |
| `option_card_description` | `nowo-ui-option-card__description` | — | — | — | — |
| `option_card_badges` | `nowo-ui-option-card__badges` | — | — | — | — |
| `option_card_content` | `nowo-ui-option-card__content` | — | — | — | — |
| `emoji_picker` | `nowo-ui-emoji-picker` | — | — | — | — |
| `emoji_picker_toggle` | `nowo-ui-btn nowo-ui-btn--secondary nowo-ui-emoji-picker__toggle` | `btn btn-outline-secondary` | `btn btn-outline-secondary` | `inline-flex items-center gap-1 font-medium px-3 py-1.5 text-sm border` | `button secondary` |
| `emoji_picker_panel` | `nowo-ui-emoji-picker__panel` | — | — | — | — |
| `emoji_picker_search` | `nowo-ui-input nowo-ui-emoji-picker__search` | `form-control` | `form-control` | — | — |
| `emoji_picker_grid` | `nowo-ui-emoji-picker__grid` | — | — | — | — |
| `emoji_picker_status` | `nowo-ui-emoji-picker__status` | — | — | — | — |
| `combobox` | `nowo-ui-combobox` | — | — | — | — |
| `combobox_listbox` | `nowo-ui-combobox__listbox` | — | — | — | — |
| `combobox_status` | `nowo-ui-combobox__status` | — | — | — | — |
| `image_input` | `nowo-ui-image-input` | — | — | — | — |
| `image_input_frame` | `nowo-ui-image-input__frame` | — | — | — | — |
| `image_input_preview` | `nowo-ui-image-input__preview` | — | — | — | — |
| `image_input_empty` | `nowo-ui-image-input__empty` | — | — | — | — |
| `image_input_badge` | `nowo-ui-image-input__badge` | — | — | — | — |
| `image_input_controls` | `nowo-ui-image-input__controls` | — | — | — | — |
| `image_input_button` | `nowo-ui-btn nowo-ui-btn--secondary nowo-ui-btn--sm nowo-ui-image-input__button` | `btn btn-outline-secondary btn-sm` | `btn btn-outline-secondary btn-sm` | `inline-flex items-center gap-1 font-medium px-2 py-1 text-sm border` | `button secondary small` |
| `image_input_remove_field` | `nowo-ui-image-input__remove-field` | — | — | — | — |
| `image_input_status` | `nowo-ui-image-input__status` | — | — | — | — |
| `show_more` | `nowo-ui-show-more` | — | — | — | — |
| `show_more_content` | `nowo-ui-show-more__content` | — | — | — | — |
| `show_more_toggle` | `nowo-ui-btn nowo-ui-btn--link nowo-ui-show-more__toggle` | `btn btn-link` | `btn btn-link` | — | — |
| `tree` | `nowo-ui-tree` | — | — | — | — |
| `tree_item` | `nowo-ui-tree__item` | — | — | — | — |
| `tree_link` | `nowo-ui-tree__link` | — | — | — | — |
| `tree_group` | `nowo-ui-tree__group` | — | — | — | — |
| `side_panel` | `nowo-ui-side-panel` | — | — | — | — |
| `side_panel_header` | `nowo-ui-side-panel__header` | — | — | — | — |
| `side_panel_title` | `nowo-ui-side-panel__title` | — | — | — | — |
| `side_panel_close` | `nowo-ui-btn nowo-ui-btn--icon nowo-ui-side-panel__close` | `btn btn-sm btn-outline-secondary` | `btn btn-sm btn-outline-secondary` | — | `button clear tiny` |
| `side_panel_body` | `nowo-ui-side-panel__body` | — | — | — | — |
| `side_panel_backdrop` | `nowo-ui-side-panel__backdrop` | — | — | — | — |
| `side_panel_toggle` | `nowo-ui-btn nowo-ui-btn--secondary nowo-ui-side-panel-toggle` | `btn btn-outline-secondary` | `btn btn-outline-secondary` | `inline-flex items-center gap-1 font-medium px-3 py-1.5 text-sm border` | `button secondary` |
| `side_panel_badge` | `nowo-ui-badge nowo-ui-badge--primary nowo-ui-side-panel-toggle__badge` | `badge bg-primary-subtle text-primary-emphasis border border-primary-subtle` | `badge badge-primary` | `inline-flex border px-2 py-0.5 text-xs` | `badge primary` |
| `side_panel_container` | `nowo-ui-side-panel-container` | — | — | — | — |
| `side_panel_main` | `nowo-ui-side-panel-container__main` | — | — | — | — |
| `rail_toggle` | `nowo-ui-btn nowo-ui-btn--icon nowo-ui-rail-toggle` | `btn btn-sm btn-outline-secondary` | `btn btn-sm btn-outline-secondary` | — | `button clear tiny` |
| `focus_mode_toggle` | `nowo-ui-btn nowo-ui-btn--icon nowo-ui-focus-mode-toggle` | `btn btn-sm btn-outline-secondary` | `btn btn-sm btn-outline-secondary` | — | `button clear tiny` |
| `focus_bar` | `nowo-ui-focus-bar` | — | — | — | — |
| `focus_bar_exit` | `nowo-ui-btn nowo-ui-focus-bar__exit` | `btn btn-sm btn-outline-secondary` | `btn btn-sm btn-outline-secondary` | — | `button clear tiny` |
| `focus_bar_fullscreen` | `nowo-ui-btn nowo-ui-btn--icon nowo-ui-focus-bar__fullscreen` | `btn btn-sm btn-outline-secondary` | `btn btn-sm btn-outline-secondary` | — | `button clear tiny` |
| `header_context` | `nowo-ui-header-context` | — | — | — | — |
| `header_context_home` | `nowo-ui-header-context__home` | — | — | — | — |
| `header_crumbs` | `nowo-ui-header-crumbs` | — | — | — | — |
| `header_crumbs_list` | `nowo-ui-header-crumbs__list` | — | — | — | — |
| `header_crumbs_item` | `nowo-ui-header-crumbs__item` | — | — | — | — |
| `header_crumbs_link` | `nowo-ui-header-crumbs__link` | — | — | — | — |
| `header_crumbs_current` | `nowo-ui-header-crumbs__current` | — | — | — | — |
| `header_crumbs_up` | `nowo-ui-header-crumbs__up` | — | — | — | — |
| `header_crumbs_more` | `nowo-ui-header-crumbs__more` | — | — | — | — |
| `header_crumbs_panel` | `nowo-ui-header-crumbs__panel` | — | — | — | — |
| `header_crumbs_panel_link` | `nowo-ui-header-crumbs__panel-link` | — | — | — | — |
| `page_actions` | `nowo-ui-page-actions` | — | — | — | — |
| `modal` | `nowo-ui-modal` | — | — | — | — |
| `modal_panel` | `nowo-ui-modal__panel` | — | — | — | — |
| `modal_header` | `nowo-ui-modal__header` | — | — | — | — |
| `modal_body` | `nowo-ui-modal__body` | — | — | — | — |
| `modal_footer` | `nowo-ui-modal__footer` | — | — | — | — |
| `dialog` | `nowo-ui-dialog` | — | — | — | — |
| `dialog_header` | `nowo-ui-dialog__header` | — | — | — | — |
| `dialog_title` | `nowo-ui-dialog__title` | — | — | — | — |
| `dialog_back` | `nowo-ui-dialog__back` | — | — | — | — |
| `dialog_body` | `nowo-ui-dialog__body` | — | — | — | — |
| `dialog_body_muted` | `nowo-ui-dialog__body--muted` | — | — | — | — |
| `dialog_footer` | `nowo-ui-dialog__footer` | — | — | — | — |
| `confirm` | `nowo-ui-confirm` | — | — | — | — |
| `confirm_page` | `nowo-ui-confirm-page` | — | — | — | — |
| `confirm_panel` | `nowo-ui-confirm__panel` | — | — | — | — |
| `confirm_header` | `nowo-ui-confirm__header` | — | — | — | — |
| `confirm_title` | `nowo-ui-confirm__title` | — | — | — | — |
| `confirm_close` | `nowo-ui-confirm__close` | — | — | — | — |
| `confirm_body` | `nowo-ui-confirm__body` | — | — | — | — |
| `confirm_message` | `nowo-ui-confirm__message` | — | — | — | — |
| `confirm_expect` | `nowo-ui-confirm__expect` | — | — | — | — |
| `confirm_expect_label` | `nowo-ui-confirm__expect-label` | — | — | — | — |
| `confirm_footer` | `nowo-ui-confirm__footer` | — | — | — | — |
| `form` | `nowo-ui-form` | — | — | — | — |
| `form_panel` | `nowo-ui-form-panel` | — | — | — | — |
| `form_actions` | `nowo-ui-form__actions` | `d-flex flex-wrap gap-2` | `d-flex flex-wrap gap-2` | `flex flex-wrap gap-2` | — |
| `form_columns` | `nowo-ui-form__columns` | — | — | — | — |
| `danger_zone` | `nowo-ui-danger-zone` | `mt-4` | `mt-4` | `mt-6` | — |
| `danger_zone_title` | `nowo-ui-danger-zone__title` | — | — | — | — |
| `danger_zone_intro` | `nowo-ui-danger-zone__intro` | — | — | — | — |
| `wizard_steps` | `nowo-ui-wizard-steps` | — | — | — | — |
| `wizard_step` | `nowo-ui-wizard-steps__item` | — | — | — | — |
| `wizard_step_active` | `nowo-ui-wizard-steps__item nowo-ui-wizard-steps__item--active` | — | — | — | — |
| `auth_panel` | `nowo-ui-auth-panel` | `card` | `card` | `border` | `callout` |
| `auth_footer` | `nowo-ui-auth-panel__footer` | — | — | — | — |
| `auth_links` | `nowo-ui-auth-panel__links` | — | — | — | — |
| `skip_link` | `nowo-ui-skip-link` | — | — | — | — |
| `error_page` | `nowo-ui-error-page` | — | — | — | — |
| `error_top` | `nowo-ui-error-page__top` | — | — | — | — |
| `error_main` | `nowo-ui-error-page__main` | — | — | — | — |
| `error_card` | `nowo-ui-error-page__card` | — | — | — | — |
| `error_figure` | `nowo-ui-error-page__figure` | — | — | — | — |
| `error_image` | `nowo-ui-error-page__img` | — | — | — | — |
| `error_code` | `nowo-ui-error-page__code` | — | — | — | — |
| `error_title` | `nowo-ui-error-page__title` | — | — | — | — |
| `error_lead` | `nowo-ui-error-page__lead` | — | — | — | — |
| `error_hint` | `nowo-ui-error-page__hint` | — | — | — | — |
| `error_actions` | `nowo-ui-error-page__actions` | `d-flex flex-wrap gap-2` | `d-flex flex-wrap gap-2` | `flex flex-wrap gap-2` | — |
| `error_home` | `nowo-ui-btn nowo-ui-btn--primary` | `btn btn-primary` | `btn btn-primary` | `inline-flex items-center gap-1 font-medium px-3 py-1.5 text-sm` | `button primary` |
| `error_action` | `nowo-ui-btn nowo-ui-btn--secondary` | `btn btn-outline-secondary` | `btn btn-outline-secondary` | `inline-flex items-center gap-1 font-medium px-3 py-1.5 text-sm border` | `button secondary` |
| `confirm_dialog_root` | `nowo-ui-confirm-dialog-root` | — | — | — | — |
| `confirm_dialog` | `nowo-ui-confirm-dialog` | — | — | — | — |
| `confirm_dialog_trigger` | `nowo-ui-btn nowo-ui-btn--secondary` | `btn btn-outline-secondary` | `btn btn-outline-secondary` | `inline-flex items-center gap-1 font-medium px-3 py-1.5 text-sm border` | `button secondary` |
| `app_shell` | `nowo-ui-app-shell` | — | — | — | — |
| `app_header` | `nowo-ui-app-shell__header` | — | — | — | — |
| `app_header_start` | `nowo-ui-app-shell__header-start` | — | — | — | — |
| `app_header_end` | `nowo-ui-app-shell__header-end` | — | — | — | — |
| `app_header_context` | `nowo-ui-app-shell__header-context` | — | — | — | — |
| `app_brand` | `nowo-ui-app-shell__brand` | — | — | — | — |
| `app_burger` | `nowo-ui-app-shell__burger` | — | — | — | — |
| `app_burger_icon` | `nowo-ui-burger__icon` | — | — | — | — |
| `app_burger_morph` | `nowo-ui-burger__morph` | — | — | — | — |
| `app_aside` | `nowo-ui-app-shell__aside` | — | — | — | — |
| `app_aside_inner` | `nowo-ui-app-shell__aside-inner` | — | — | — | — |
| `app_aside_label` | `nowo-ui-app-shell__aside-label` | — | — | — | — |
| `app_aside_nav` | `nowo-ui-app-shell__aside-nav` | — | — | — | — |
| `app_aside_head` | `nowo-ui-app-shell__aside-head` | — | — | — | — |
| `app_aside_brand` | `nowo-ui-app-shell__aside-brand` | — | — | — | — |
| `app_aside_brand_icon` | `nowo-ui-app-shell__brand-icon` | — | — | — | — |
| `app_aside_brand_name` | `nowo-ui-app-shell__brand-name` | — | — | — | — |
| `app_main` | `nowo-ui-app-shell__main` | — | — | — | — |
| `app_backdrop` | `nowo-ui-app-shell__backdrop` | — | — | — | — |
| `listing_customizer` | `nowo-ui-listing-customizer` | — | — | — | — |
| `listing_customizer_toggle` | `nowo-ui-listing-customizer__toggle` | — | — | — | — |
| `listing_customizer_tabs` | `nowo-ui-listing-customizer__tabs` | — | — | — | — |
| `listing_customizer_tab` | `nowo-ui-listing-customizer__tab` | — | — | — | — |
| `listing_customizer_panel` | `nowo-ui-listing-customizer__panel` | — | — | — | — |
| `listing_customizer_list` | `nowo-ui-listing-customizer__list` | — | — | — | — |
| `listing_customizer_actions` | `nowo-ui-listing-customizer__actions` | — | — | — | — |
| `listing_notice` | `nowo-ui-listing-notice` | — | — | — | — |

Slot groups: document / layout (`document` … `breadcrumb_separator`), page header (`page_header` … `toolbar`), buttons (`btn`
… `btn_icon`; variants are complete button classes — `btn_link` included —, `btn_sm` a size modifier, `btn_icon` the icon-only modifier), tables (`table_wrap` … `row_action_disabled`),
badges (Bootstrap variants use `text-bg-*`, Bootstrap 5.2+, which sets text and background together so the colour
pair never mixes with the semantic `nowo-ui-badge--*` palette; on 5.0 / 5.1 the semantic palette paints the badge;
Bootstrap 4 / Foundation variant classes set both colours too), filters / inputs, pagination, code (`code`, `code_block`), feedback (`muted`, `empty`, flashes, `toasts`), surfaces (`card` … `modal_footer`, `dialog` … `dialog_footer`,
`confirm` … `confirm_footer`), forms (`form`, `form_actions`, `danger_zone`), wizard / auth (`auth_panel` … `auth_links`);
2.6: `skip_link`, error pages (`error_page` … `error_action`), confirm dialog wrapper (`confirm_dialog_root` …
`confirm_dialog_trigger`), app shell (`app_shell` … `app_backdrop`; the semantic classes carry no layout CSS — only the burger glyph swap — the kit shell look comes
from `nowo_ui_kit.shell.kit_styles`), compact pagination (`pagination_compact` … `pagination_select`); listing customizer
(`listing_customizer` … `listing_notice`, see [USAGE](USAGE.md#listing-customizer)).

Code: `code` for inline `<code>` (identifiers, keys, short values) and `code_block` for a `<pre>` holding a payload,
JSON or a log excerpt. UiKit's CSS sets a monospace font (`--nowo-ui-font-mono`), the muted surface
(`--nowo-ui-code-bg`, `--nowo-ui-code-text`), a border and radius on the block (`--nowo-ui-code-border`,
`--nowo-ui-code-radius`), and scrolls the block in both directions above `--nowo-ui-code-block-max-height` (default
`32rem`). Lines are not wrapped (`white-space: pre`); add `nowo-ui-code-block--wrap` to wrap long lines. A `<code>`
inside the block inherits the block's font and colours. Bootstrap and Foundation already style `<code>` / `<pre>`
(their element rules win over the `nowo-ui` layer); the Bootstrap `code_block` default only adds `border p-3`.

```twig
<p>Key <code class="{{ nowo_ui_class('code', bundle) }}"{{ nowo_ui_attrs('code', bundle) }}>{{ log.key }}</code></p>
<pre class="{{ nowo_ui_class('code_block', bundle) }}"{{ nowo_ui_attrs('code_block', bundle) }}><code>{{ log.payload|json_encode(constant('JSON_PRETTY_PRINT') b-or constant('JSON_UNESCAPED_SLASHES')) }}</code></pre>
```

Wide forms (2.1): `input_wide` (max width `36rem`) and `input_full` (no max width) are **complete** input class lists —
use one of them instead of `input` on a widget (e.g. `attr: {class: nowo_ui_class('input_wide')}`), like the button
variants; the semantic modifiers `nowo-ui-input--wide` / `nowo-ui-input--full` work without framework CSS. Muted
dialog text: `dialog_body_muted` (the `dialog` partial's `body_muted: true`) and the `nowo-ui-confirm__body--muted`
modifier (e.g. on the full-page confirm through the `confirm_body` classes) paint `--nowo-ui-muted` without relying on
Bootstrap's `text-muted`; for inline text use the `muted` slot.

Form errors (2.3, UiKit form theme `@NowoUiKit/form/nowo_ui_layout.html.twig`): a field with errors gets
`input_invalid` on its widget (Bootstrap `is-invalid`; `aria-invalid="true"`) and its messages render as a list in the
`form_error` slot (Bootstrap `invalid-feedback d-block`); root errors render as a plain `nowo-ui-form-errors__list`,
which the auth scaffold wraps in the `form_errors` slot (a danger box painted by nowo-ui.css; Bootstrap form themes
print their own `alert` instead). **PasswordToggle bridge**: the `<input>` of nowo-tech/password-toggle-bundle's
`toggle_password_widget` gets the `input` (+ `input_invalid`) slot when the UiKit form theme is in the form's theme
chain (its `widget_attributes` adds them for the `toggle_password` block prefix only); a theme above it that redefines
`widget_attributes` (e.g. `bootstrap_5_layout`) keeps its own classes — set the field's `attr.class` there.

Floating widgets (2.3): the `menu` partial renders a native `<details data-nowo-ui-menu>` disclosure (CSP-safe, no
script needed; `nowo-ui-dialog.js` closes open menus on an outside click or Escape) with the slots `menu` (root),
`menu_toggle` (`<summary>`; Bootstrap `btn btn-outline-secondary btn-sm`), `menu_panel` (item list) and `menu_item`
(each item), or `popover` (the panel of a menu with free `content`). Host-only classes: `nowo_ui_class('menu_toggle',
bundle, defaults: false)` returns the semantic and host / bundle classes without the UiKit framework defaults — for a
compact control inside a host widget that must not get `btn …`.

```twig
{{ include(nowo_ui_partial('menu', bundle), {label: 'Export'|trans, icon: 'export', items: [
    link_csv, link_json, action_purge
], bundle: bundle}, false) }}
```

Minor hooks for kit class maps: `btn_link` (toolbar `Action` with `variant: 'link'`; same classes as
`ui.btn('link')`); `muted` (same classes as `ui.muted()`; UiKit prints it on the `—` placeholder of empty detail-list
values); `breadcrumb_link` / `breadcrumb_separator` (plain trail: crumb links and an `aria-hidden` `/` before every item
but the first — a host `breadcrumbs` partial without separator elements keeps the CSS `::before` separator);
`sortable_header` (added to `table_head_cell` on sortable columns), `sort_link` (the server-side header link, plus
`nowo-ui-sort--asc|desc` on the active column) and `sort_button` (2.20: the client-side header button of
`Table::$clientSort`, Stimulus peer `table-sort`), both rendered by the `sort_header` partial; `table_cell_muted` (added to `table_cell` when a default list cell has
no value — `null`, `''`, `false` — and prints a muted `—`); `row_action_disabled` (disabled row actions: semantic +
host classes on `Action` objects, host classes on 1.x hashes); `modal`, `modal_panel`, `modal_header`, `modal_body`,
`modal_footer` (the `modal_shell` partial keeps its 1.x structure classes `nowo-ui-modal modal fade` / `modal-content` /
`modal-header` / `modal-body` / `modal-footer`, which Bootstrap JS and the kit's modal CSS rely on, and appends the host
classes and attributes of these slots; the semantic `nowo-ui-modal__*` classes are for modals a host builds with
`nowo_ui_class()`).

Internals: `card_title` / `card_intro` (card heading, also the show and settings section cards); `detail_item`,
`detail_term`, `detail_value` (one `<div>` + `<dt>` + `<dd>` per `DetailItem`; the item is `display: contents` at zero
specificity, so a host class on `detail_item` gives it a box, and the `nowo-ui-detail-list--stacked` modifier — e.g.
`classes.detail_list: 'nowo-ui-detail-list--stacked'` — puts each label over its value); `detail_list_meta` (added to
the `detail_list` classes of the show scaffold's audit meta list, `ShowPage::meta`); `confirm` is the `<dialog>` root
only and `confirm_page` the full-page confirm root (with `card`): dialog styles on `confirm` — e.g.
`.confirm-dialog:not([open]) { display: none }` — never reach the page; `confirm_panel`, `confirm_header`,
`confirm_title`, `confirm_body`, `confirm_message`, `confirm_expect` (type-to-confirm label + input wrapper),
`confirm_expect_label`, `confirm_footer` (the `_confirm` dialog; on the full-page confirm scaffold the panel / header /
body / footer slots add only their host classes to the page's own wrappers — `card_body`,
`nowo-ui-confirm-page__header`, `nowo-ui-confirm-page__body`, `form_actions` — so the dialog-box styles never apply to
the page; a 1.x `body` passed to `_confirm` is wrapped in a `confirm_message` `<div>` only when the theme sets classes or
attributes for that slot; `theme.confirm_message_in_header` / `Confirm::messageInHeader` render the message under the
title inside the header); `kpi_link` (only on a whole-tile KPI `<a>`; the
kit rule `:where(a.nowo-ui-kpi--link)` has zero specificity, so host link colours and hover win).

### Badges

Since 2.2 the badge slots form **one subtle set** on every stack (tinted background, emphasis text, tinted border; no
margin utilities, so badges sit flush in cells and lists): Bootstrap 5.3 `bg-<tone>-subtle text-<tone>-emphasis border
border-<tone>-subtle` (on 5.0–5.2 the semantic `nowo-ui-badge--*` palette paints them), Bootstrap 4 its badge colours,
Tailwind / custom / none the semantic palette. `badge_info` and `badge_primary` follow the primary colour. The 1.x
`ui.badge()` macro keeps its 1.x (solid) output. A host that prefers **solid** badges sets the slots, e.g.:

```yaml
nowo_ui_kit:
  theme:
    classes:
      badge_success: { value: 'badge text-bg-success', framework_defaults: false }
      badge_danger: { value: 'badge text-bg-danger', framework_defaults: false }
```

### 2.5 slots

**Form spacing.** Every form row is spaced by tokens, not by margin utilities: the `form` slot (`<form class="nowo-ui-form">`)
is a flex column with `gap: var(--nowo-ui-form-row-gap)` (no sibling margins any more, so a gap the host puts on the
slot replaces it instead of adding to it); `form_actions` lost its `mt-3` / `mt-4` default and sits
`--nowo-ui-form-actions-gap` below the last row (also when rendered after the `</form>`); new `form_columns` slot
(`nowo-ui-form__columns`): side-by-side fields on an auto-fit grid, `--nowo-ui-form-column-gap` between columns
(`--nowo-ui-form-column-min` per column); `.form-label` / `.nowo-ui-form__label` sit `--nowo-ui-form-label-gap` above
their control. Rows of the UiKit form theme (`nowo-ui-form-row`, every row since 2.66.2) stack their label the same
way on every stack, with no class on the label. Tokens in [THEMING](THEMING.md#default-theme-polish-tokens-22).

`locale_tabs_nav` *(2.5.3)* is the tab list of the `locale_tabs` partial: the `tabs` classes without their bottom
margin (`mb-3` by default, or whatever margin a host puts on `tabs`), because the partial spaces the list from the
panels with `--nowo-ui-locale-tabs-gap`. `tab_panel` (each in-page panel of the `locale_tabs` partial, next to the list whose `tab` / `tab_active`
buttons `nowo-ui-tabs.js` swaps on selection: the partial passes both class sets as `data-nowo-ui-tabs-tab-class` /
`data-nowo-ui-tabs-tab-active-class`).

### 2.2 slots

`btn_danger_solid` (solid destructive button: the confirm button of a danger `Confirm`, dialog and full page);
`table_caption` (list table `<caption>`: left, muted, small; `ListPage::captionVisible = false` hides it visually);
`tabs_secondary` (second tab level: section tabs under an area nav, pills / sub-nav; the settings scaffold uses it when
`PageHeader::tabs` is set, the `tabs` partial with `level: 'secondary'`); `confirm_close` (✕ of a 2.0 confirm dialog);
`badge_primary`. The `table` slot adds Bootstrap's `table-striped` (zebra rows, as its semantic `nowo-ui-table--striped`
promises) and the `filters` slot became a grid (`d-grid gap-3 mb-3` / `grid gap-3 mb-4`; the fields auto-fit, the actions
are bottom-aligned right after the last field).

## Attributes

`theme.attributes.<slot>` adds attributes on the slot root, printed by `nowo_ui_attrs(slot, bundle, extra = {})`
with a leading space and escaped values:

```yaml
nowo_ui_kit:
  theme:
    attributes:
      toasts: { data-controller: 'toast-stack' }
      table: { data-turbo: false, data-density: 'compact' }   # false / null = omitted, true = bare attribute
```

Names must match `[a-zA-Z_:][a-zA-Z0-9_:.-]*`; `on*` event handlers are rejected (CSP). Merge order: host, then bundle
exception, then the call-site `extra`.

## Partials

`theme.partials.<name>` replaces one UiKit partial for every bundle; bundles and scaffolds include partials through
`nowo_ui_partial('<name>', bundle)` (never by path, never a local copy). An override receives the same variables
as the UiKit partial (documented in the header comment of each template) and should keep accepting them.

| Name | Default template | Main inputs (2.0) | Used by |
| --- | --- | --- | --- |
| `action` | `@NowoUiKitBundle/partials/_action.html.twig` | `action` (`View\Action`), `context` (`toolbar` \| `row`), `display`, `menu_item` *(2.21)*, `card_copy` *(CARD-PRIMARY: the card copy of a page-header action, `<testid>-card`, no second confirm dialog; renders nothing under `card_primary_action: never`, 2.93)*, `bundle` | header / form / empty-state actions |
| `app_shell` *(2.6)* | `shell/_shell.html.twig` | the options of `app_shell_open` / `app_shell_close` + `main`; blocks `nowo_ui_shell_brand`, `nowo_ui_shell_header_actions`, `nowo_ui_shell_header_context` *(2.27)*, `nowo_ui_shell_aside`, `nowo_ui_shell_main`, `nowo_ui_shell_footer` (`{% embed %}`) | signed-in app shell in one template |
| `app_shell_burger` *(2.6)* | `shell/_burger.html.twig` | `controls`, `expanded`, `rail`, `rail_mode`, `label`, `label_expand` / `label_rail` / `label_hide`, `label_attr_names`, `icon` (`svg` \| `morph` \| `none`), `static_icons`, `attr`, `kit_styles`, `bundle`; slots `app_burger`, `app_burger_icon`, `app_burger_morph` | app shell header |
| `app_shell_close` *(2.6)* | `shell/_close.html.twig` | `footer_html` (`false` = none) or `footer_brand` / `footer_links` / `footer_copyright`, `kit_styles`, `bundle`; slot `app_backdrop` | base layouts (closing half) |
| `app_shell_open` *(2.6)* | `shell/_open.html.twig` | `brand_html` / `brand`, `header_end`, `aside_html` or `aside_items` + `aside_label`, `aside_id`, `collapsed` / `rail` (default: `nowo_ui_kit.shell.sidebar_cookie`), `rail_mode`, `content_width`, `show_user_menu` + user fields, `attr` / `shell_attr`, `kit_styles`, `burger_*`, `bundle`; slots `app_shell`, `app_header*`, `app_brand`, `app_aside*`, `app_main`; `header_context` *(2.27, compact header slot: slot `app_header_context`, root `has-header-context`)*; `sidebar_layout` *(2.32: `below-header` / `full-height`, default `nowo_ui_kit.shell.sidebar_layout` or the request attribute `_nowo_ui_sidebar_layout`; full-height adds the aside head: slots `app_aside_head`, `app_aside_brand`, `app_aside_brand_icon`, `app_aside_brand_name`)*, `aside_brand_html`, `brand_icon_html` / `brand_icon_src`, `brand_name`, `brand_href` *(2.32, default `nowo_ui_kit.shell.brand`)*, `hover_expand` *(2.32)*, `sidebar_style` *(2.52: `classic` / `inset`, default `nowo_ui_kit.shell.sidebar_style` or the request attribute `_nowo_ui_sidebar_style`; inset adds root `is-sidebar-inset` + `data-nowo-ui-sidebar-style="inset"`, no new slot)* | base layouts (opening half; the page `{% block body %}` stays uncaptured) |
| `back_link` *(2.7)* | `partials/_back_link.html.twig` | `href`, `label` (string or `View\Label`), `icon` (default `prev`), `class`, `testid`, `bundle`; slot `back_link` | page header (`PageHeader::back`), host pages |
| `breadcrumbs` | `partials/_breadcrumbs.html.twig` | `header` (`PageHeader`; 2.2 `breadcrumbsMode` `auto` \| `kit` \| `own`: an empty BreadcrumbKit trail falls back to `header.breadcrumbs`; the kit's output is wrapped in a plain `<div class="nowo-ui-breadcrumbs" data-nowo-ui-breadcrumbs="kit">` without the slot's host classes), `bundle` | page header |
| `burger` | `partials/_burger.html.twig` | `controls`, `expanded`, `label`, `root_class`, `label_attr_names`, `attr`, `bundle` | shell |
| `card` | `partials/_card.html.twig` | `title` / `intro` (`Label` or string), `body`, `footer`, `toolbar`, `actions` (list of `View\Action`), `primary_actions` *(CARD-PRIMARY: card copies at the end of the header, drawn without a title too; dropped under `card_primary_action: never`, 2.93)*, `id`, `attr`, `cards` (list of card hashes → `cards` grid), `bundle`; slots `card`, `card_header`, `card_body`, `card_footer`, `cards` | bundle cards, dashboard cards |
| `confirm` | `partials/_confirm.html.twig` | `id`, `confirm` (`View\Confirm`), `action`, `action_href`, `bundle`; 2.2: `dismissible` (✕ in the header, slot `confirm_close`; default on with `confirm`), `close_label`, `size` (`sm` \| `md` \| `lg`, default `confirm.size`); the button of a danger `Confirm` reads `btn_danger_solid` | actions with a `Confirm`; list scaffold (once per row action, after the table) |
| `confirm_shared` *(2.68)* | `partials/_confirm_shared.html.twig` | `id`, `bundle`; the same slots as `confirm` (`confirm`, `confirm_panel`, `confirm_header`, `confirm_title`, `confirm_close`, `confirm_body`, `confirm_message`, `confirm_expect`, `confirm_expect_label`, `confirm_footer`, `btn_secondary`, `btn_danger_solid`, `btn_primary`, `btn_secondary`); empty, filled on open from the row toggle (`nowo-ui-confirm.js`) | `table` with `confirm_shared` / `nowo_ui_kit.table_confirm: shared` (once per table) |
| `confirm_dialog` *(2.6)* | `partials/_confirm_dialog.html.twig` | `only_dialog`, `wrapper`, `trigger_label` / `trigger_class` / `trigger_title` / `trigger_aria_label` / `trigger_testid` / `trigger_disabled`, `expected_value`, `open_on_connect`, `dialog_id`, `dialog_testid`, `aria_labelledby`, `dialog_modifier`, `attr`, `dialog_attr`, `bundle`; 2.29: `anatomy: true` with `title` / `title_html`, `status`, `size`, `close_label`, `dismissible`, `title_id`; blocks `trigger`, `form` (`{% embed %}`), 2.29 `body` / `footer` (anatomy); slots `confirm_dialog_root`, `confirm_dialog`, `confirm_dialog_trigger` | Stimulus `confirm-dialog` wrapper around a form dialog |
| `detail_list` | `page/_detail_list.html.twig` | `items` (list of `View\DetailItem`), `modifier` (`meta`, `stacked`, 2.21 `facts`: compact grid, slot `detail_list_facts`), `bundle` | show scaffold (sections, meta) |
| `emoji_picker` | `partials/_emoji_picker.html.twig` | `id`, `input` (trusted HTML), `emojis`, `labels`, `attr`, `bundle`. Rendered by `EmojiPickerType` |
| `combobox` *(2.53)* | `partials/_combobox.html.twig` | `id`, `input` (trusted HTML), `url` (same origin), `min_length`, `debounce`, `param`, `value_input`, `labels`, `attr`, `bundle`; slots `combobox`, `combobox_listbox`, `combobox_status`; runtime `combobox` (opt-in). Rendered by `ComboboxType` |
| `image_input` | `partials/_image_input.html.twig` | `id`, `input` (trusted HTML, carries `data-nowo-ui-image-input-file`), `labels`, `current_url`, `default_url`, `remove` (trusted HTML), `alt`, `backdrop`, `disabled`, `attr`, `bundle`. Rendered by the FileType option `nowo_ui_image_input` (2.47) |
| `show_more` | `partials/_show_more.html.twig` | `id`, `content` (trusted HTML) or block `nowo_ui_show_more_content`, `lines` (1 to 6), `labels`, `attr`, `content_attr`, `bundle` |
| `dialog` *(2.1)* | `partials/_dialog.html.twig` | `id`, `title` (string or `Label`), `body` / `footer` (HTML), `size` (`sm` \| `md` \| `lg` \| `xl`), `body_muted`, `dismissible`, `backdrop_close`, `close_label`, `attr`, `bundle`, 2.2: `title_html` (rich title, raw), `title_attr` / `body_attr` (attributes of the title / body), 2.28: `root_class` (extra classes), 2.34: `footer_attr` / `header_attr` (safe attributes, `class` merged), `back_href` / `back_label` (back arrow before the title); block `nowo_ui_dialog_body`; slots `dialog`, `dialog_header`, `dialog_title`, `dialog_back`, `dialog_body`, `dialog_footer` | framework-free native `<dialog>` (opener `data-nowo-ui-dialog-open="<id>"`, `js/nowo-ui-dialog.js`) — preferred over `modal_shell` in page-contract bundles |
| `edge_tabs_launcher` *(2.41)* | `partials/_edge_tabs_launcher.html.twig` | `when` (`phone` \| `always`), `gutter`, `label`, `icon`, `class`, `testid`, `attr`; runtime `edge-tabs` | host layout, once per page |
| `empty` | `partials/_empty.html.twig` | `empty` (`View\EmptyState`) **and** `message` (translated), `region`, `embedded` *(flat inside a card: slot `empty_embedded`)*, `bundle`; 2.94: `empty_media_template` + `empty_media_vars` or `empty_media_html` *(caller-trusted markup, never user input)* — see [USAGE](USAGE.md#empty-state-media-294) | list scaffold |
| `filters` | `partials/_filters.html.twig` | `action`, `method`, `q`, `placeholder`, `actions`, `clear_href`, `collapsible` | bundle filter bars |
| `header_actions` *(2.21)* | `partials/_header_actions.html.twig` | `actions` (list of `View\Action`, split by `nowo_ui_header_actions()`) or `split` (`View\HeaderActions`), `extra` (pre-rendered markup after the icon buttons), `more_label`, `more_id` (default `nowo-ui-header-more`), `more_attr`, `attr`, `bundle`; slots `header_actions`, `btn_*` / `btn_icon`, `menu*`, `menu_toggle_square` | page header with `PageHeader::actionsLayout` `split`; detail pages; 2.27: the "more" menu comes from `page_actions` (`page_actions_slot: false`, markup unchanged) |
| `header_slot` *(2.84)* | `partials/_header_slot.html.twig` | `subject_type`, `subject_id`, optional `slot_actions`, `slot_attr`, `bundle`; block `nowo_ui_header_slot_extra`; slot `header_actions` | host actions on a record's detail header, see [HEADER_SLOT.md](HEADER_SLOT.md) |
| `header_context` *(2.27)* | `partials/_header_context.html.twig` | `actions` / `action_items` (→ `page_actions`), `actions_label`, `actions_icon`, `actions_id`, `actions_attr`, `actions_align` (default `start`), `home_href`, `home_label`, `home_icon` (default `home`), `crumbs` / `header` / `crumbs_options` (→ `header_crumbs`), `attr`, `bundle`; slots `header_context`, `header_context_home` (+ `btn_secondary`, `btn_icon`) | the shells' `header_context` (compact header): trigger, home link, trail; nothing when all three are empty — see [USAGE](USAGE.md#compact-header-227) |
| `header_crumbs` *(2.27)* | `partials/_header_crumbs.html.twig` | `crumbs` (`View\Crumb`, `{label, href?}` or BreadcrumbKit nodes) or `header` (`View\PageHeader`; else `nowo_ui_breadcrumb_kit_trail()`), `home_href`, `drop_home_crumb` (default true), `max_visible` (default 3), `id` (default `nowo-ui-header-crumbs`), `attr`, `bundle`; slots `header_crumbs*` | one-line compact breadcrumb with the "…" disclosure (opt-in `js/nowo-ui-header-crumbs.js`) and the phone "‹" up link |
| `flashes` | `partials/_flashes.html.twig` | `flash_messages` (2.2, default `app.flashes`), `flashes` (deprecated: ignored inside page scaffolds), `trans_domain`, `bundle` | layouts (`nowo_ui_flashes`) |
| `guest_header` *(2.41)* | `partials/_guest_header.html.twig` | `home_href`, `brand`, `sign_in_href`, `show_sign_in`, `labels`, `class`, `testid`, `bundle` | guest layout block `nowo_ui_guest_header` (when `nowo_ui_guest_header` is set) |
| `locale_tabs` *(2.5)* | `partials/_locale_tabs.html.twig` | `panels` (list of `{locale, content (HTML Markup; plain strings escaped), label?, name?, invalid?, required?, dir?, attr?}`), `id`, `label` (tab list `aria-label`, default `locale_tabs.label`), `default_locale` (★, listed first unless `default_first: false`), `required_locales` (*), `active_locale`, `activate_invalid`, `mark_default`, `default_marker` / `required_marker` / `error_marker`, `legend`, `progressive` (default true: stacked fieldsets until `nowo-ui-tabs.js` upgrades the root), `stimulus` (peer identifier), `attr`, `bundle`; slots `locale_tabs_nav`, `tab`, `tab_active`, `tab_panel` | one in-page panel per locale (FormKit `locale_tabs`, per-locale CRUD fields); see [USAGE](USAGE.md#locale-tabs-25) |
| `keyset_pager` *(2.56)* | `partials/_keyset_pager.html.twig` | `next_cursor`, `prev_cursor`, `route`, `route_params`, `query`, `cursor_param`, `next_label` / `prev_label`, `nav_label`, `next_icon` / `prev_icon`, `per_page_options` / `per_page` / `per_page_param`, `testid`, `bundle`; slots `keyset_pager`, `keyset_pager_link`, `keyset_pager_per_page`, `keyset_pager_option` | cursor-paged lists ([USAGE](USAGE.md#keyset-pager-256)) |
| `list_filters` | `page/_list_filters.html.twig` | `page` (`View\ListPage`, `page.filters` FormView), `region`, `bundle` | list scaffold |
| `listing_cells` | `partials/_listing_cells.html.twig` | `listing_layout` (`Listing\ListingLayout`) or `listing` (`ListingCustomizerView`), `cells_template` (one `cell_<key>` block per column, rendered in the row context: include **with** context), `td_class`, `detail` (default true: row detail cell), `detail_icon`, `detail_label`, `testids`, `bundle`; slot `table_cell` | listing rows (one `<td>` per column group; stacked columns share a cell) |
| `listing_customizer` | `partials/_listing_customizer.html.twig` | `listing` (`ListingCustomizerView`), `toggle` (`edge` \| `button` \| `none`), `slot` (edge tab stack 0–3), `save_url` / `save_token` / `save_token_url` / `save_method` / `reset_method` (server store; default: the cookie), `dialog_id`, `size`, `labels`, `icons`, `attr`, `testids`, `bundle`; the `dialog` partial (`placement: end`); slots `listing_customizer*`, `listing_notice`, `btn_primary`, `btn_secondary`, `btn_link`, `muted` | listing pages (Stimulus `listing-customizer`) |
| `listing_filter_fields` | `partials/_listing_filter_fields.html.twig` | `form` (filter `FormView`), `listing_layout` or `listing`, `row_options` (field => `form_row` options) | filter forms of customizable listings (visible filters in the viewer's order; hidden ones marked rendered) |
| `listing_head` | `partials/_listing_head.html.twig` | `listing_layout` or `listing`, `heads_template` (optional `head_<key>` blocks, e.g. sort links), `th_class`, `detail` (default true), `bundle`; slot `table_head_cell` | listing table header |
| `menu` *(2.3)* | `partials/_menu.html.twig` | `items` (`View\Link` / `View\Action` / `{label, href, attr, current, danger}`) or `content` (HTML, `popover` panel), `label`, `icon`, `display`, `align` (`end` \| `start`), `popover` *(2.4; default `theme.popover_menus`)*: native `[popover]` panel in the top layer (never clipped by table scrollers), placed by `nowo-ui-popover.js`, `confirm_external` *(2.4)*, `square` *(2.21: icon-only toggle painted like the icon buttons, slots `btn_secondary` + `btn_icon` + `menu_toggle_square`)*, `menu_items` *(2.21: POST / confirm / dialog actions drawn as `menu_item`s)*, `open`, `attr`, `bundle`; 2.27: hash items take `icon`, an item without `href` is a `<button type="button">` (`data-nowo-ui-menu-button`), `root_class`; 2.54: `context_menu` (bool, default false: the row / card around the menu opens its items as a context menu) | dropdown / overflow menus, popovers (native `<details>`, no JS required; light dismiss by `nowo-ui-dialog.js`) |
| `modal_shell` | `partials/_modal_shell.html.twig` | `id`, `title`, `body`, `footer` | modals |
| `page_actions` *(2.27)* | `partials/_page_actions.html.twig` | `actions` (`View\Action`), `items` (`{label, href?, icon?, attr?, danger?, current?}`; no `href` = `<button type="button">`), `label` (default `action.page_actions`), `icon` (default `grid`), `id` (default `nowo-ui-page-actions`), `align`, `attr`, `page_actions_slot` (default true), `bundle`; slots `page_actions`, `menu*` | the square page-actions menu (compact top bar; the split header's "more" menu) |
| `page_header` | `partials/_page_header.html.twig` | scaffolds pass **both** `header` (`View\PageHeader`) + `actions` (toolbar `View\Action`s) **and** the 1.x `title` / `intro` (translated) / `toolbar` (pre-rendered actions) with `header_actions_rendered: true`; 2.21: `status_badge` (rendered `page_status`, print with `\|raw`) and, with `PageHeader::actionsLayout` `split`, `toolbar` holds the `header_actions` markup; `region`, `bundle`; 2.27: `presentation` (`standard` \| `compact`) and `title_hidden` (compact: visually hidden `h1`, no intro / breadcrumbs / back link, `data-nowo-ui-page-header-empty` when nothing is left); 2.48: `tabs_inline` (only `true`: with `header.tabs`, tabs and toolbar on one row, `nowo-ui-page-header__bar`) | every scaffold (`nowo_ui_page_header`) |
| `page_status` *(2.21)* | `partials/_page_status.html.twig` | `status` (`View\PageStatus`: label, tone, title), `bundle`; slots `page_status` + `badge_<tone>` | page header (`PageHeader::status`), host `page_header` overrides |
| `pagination` | `partials/_pagination.html.twig` | scaffolds pass the 1.x array (`pagination.toArray()`) + `pagination_model` (`View\Pagination`), `item_count`, `per_page_choices` / `per_page_selector` *(2.4: per-page links; the selector uses `Pagination::fromTotal()`'s allowed values)*, the 1.x top-level `route` / `route_params` / `query` (request query + `Pagination::query`), `page_param`, `per_page_param`, `region`, `bundle`; also accepts the object | list scaffold |
| `pagination_compact` *(2.6)* | `partials/_pagination_compact.html.twig` | the `pagination` input (`View\Pagination` or hash), `per_page_choices` (default `allowedPerPage`), `per_page_selector`, `id`; slots `pagination_compact`, `pagination_link`, `pagination_page`, `pagination_per_page`, `pagination_info`, `pagination_select` | `pagination` partial for a compact model / `variant: 'compact'` |
| `progress` *(2.2)* | `partials/_progress.html.twig` | `percent` (0–100, null = indeterminate), `indeterminate`, `label` (`Label` or string; default `progress.label`), `show_value`, `id`, `attr`, `bundle`, 2.34: `value` + `max` (next to `percent`, which wins), `label_visible`, `meter_attr` (safe attributes, `class` merged); slots `progress`, `progress_meter` (native `<progress>`) | wizard / backup / restore progress |
| `remote_form_dialog` *(2.28)* | `partials/_remote_form_dialog.html.twig` | `id`, `stimulus` (Stimulus targets or IIFE attributes), `title`, `size` (default `lg`), `labels` (`loading`, `error`, `load_error`), `invalid_selector`, `follow_on_load_error`, `backdrop_close` (default `false`), `attr`, `bundle`; renders the `dialog` partial with `root_class: 'nowo-ui-dialog--remote-form'` | form pages opened in a dialog ([USAGE](USAGE.md#remote-form-dialog-228)) |
| `row_actions` | `partials/_row_actions.html.twig` | scaffolds pass 1.x hashes (translated `label`, resolved `href`, `method` POST/GET, `csrf_token` / `csrf_field` also from a CSRF `FormView`, `confirm_id`…) with the `View\Action` as `view`, and `confirm_external: true`; also accepts `View\Action` objects; `bundle` | list scaffold |; `menu` *(2.4: the actions in one overflow `menu`, `menu_label`)*, `popover` *(2.4)*, `context_menu` *(2.54; default `theme.context_menus`: the row / card around it opens these actions as a context menu)*
| `scripts` *(2.2)* | `partials/_scripts.html.twig` | `script_names` (default `nowo_ui_script_names()`: `modal`, `confirm`, `dialog`, `toast`, `tabs`, `theme`, 2.4: `popover`, `segmented`, 2.6: `autosubmit`, 2.26: `avatar`), `nonce`; opt-in (merge into `script_names`): `tree`, `side-panel`, 2.27 `header-crumbs`, 2.54 `context-menu` (appended by the partial itself with `theme.context_menus`), 2.80 `tabs-overflow` (appended with `theme.tabs_overflow: scroll_buttons`; 2.88: also with a `TabsOverflowResolverInterface`) | document layout; host layouts with their own script list (`{{ include(nowo_ui_partial('scripts')) }}`) |
| `segmented` *(2.4)* | `partials/_segmented.html.twig` | `options` (two `{label, checked, title?, attr?}`), `field` (checkbox `FormView`) or `name` / `checked` / `value` / `id`, `label` or `labelled_by`, `input_attr` (e.g. Live Component `data-model`), `attr`, `bundle`; slots `segmented`, `segmented_option` | two-option choice backed by one checkbox (radiogroup; `nowo-ui-segmented.js` syncs the checkbox and dispatches `change`) |
| `section_form` | `page/_section_form.html.twig` | `form` (FormView), `submit_label`, `actions` (2.2: `View\Action`s after the submit button), `extra_actions`, `bundle` | settings scaffold |
| `side_panel` *(2.25)* | `partials/_side_panel.html.twig` | `id`, `title` (`Label` or string), `open`, `side` (`end` \| `start`), `layout` (`inline` \| `overlay`), `heading_level` (2–6), `close_href` (no-JS close URL), `content_template` / `content_context` or the embed block `nowo_ui_side_panel_body`, `labels` (`close`, `opened`, `closed`), 2.48: `drawer_below` (`md` \| `lg` \| `xl`), `persist` (localStorage fallback key), `attr`, `bundle`; slots `side_panel*` | complementary panel: inline column ≥ 768 px, overlay drawer ≤ 767 px (2.48: or ≤ 1199 / 1439 px) — load `js/nowo-ui-side-panel.js`; see [USAGE](USAGE.md#side-panel-and-drawer-225) |
| `side_panel_container` *(2.25)* | `partials/_side_panel_container.html.twig` | embed blocks `nowo_ui_side_panel_main`, `nowo_ui_side_panel_panel`; 2.48: `drawer_below`; `attr`, `bundle`; slots `side_panel_container`, `side_panel_main` | content + panel columns |
| `rail_toggle` *(2.48)* | `partials/_rail_toggle.html.twig` | `target`, `title` (`Label` or string), `collapsed`, `href` (no-JS URL of the other state), `side` (`start` \| `end`), `labels` (`collapse`, `expand`), `show_title`, `persist` (localStorage fallback key), `state_url` / `state_token` / `state_panel` (host store), `shortcut`, `attr`, `bundle`; slot `rail_toggle` | collapses an in-page column (`[data-nowo-ui-rail-host]`) to a thin rail; `js/nowo-ui-rail.js` |
| `form_actions` *(2.66)* | `partials/_form_actions.html.twig` | `submit_label` (`Label` or string; default `action.save`), `submit_attrs`, `submit` (false = no submit button), `cancel_href` (Cancel link) or `cancel_dialog` (`type="button"` with `data-nowo-ui-dialog-close`), `cancel_label` (default `action.cancel`), `cancel_attrs`, `extra_actions` (trusted HTML between Cancel and the primary), `order` (`cancel_first` \| `primary_first`; default `cancel_first` for a dialog row, else `theme.form_actions_order`), `row_attrs` *(2.97: attributes of the row)*, `bundle`, `nowo_ui_page_type`; slots `form_actions`, `btn_secondary`, `btn_primary` | form scaffold (`cancel_first`, or when overridden); bundle forms that write their own actions row (dialog fragments). Page rows follow `theme.form_actions_order` (default `primary_first`, 2.66.1), dialog rows Cancel first (DOM = focus order); see [PAGE_CONTRACT](PAGE_CONTRACT.md#form-actions-order-266) |
| `focus_mode_toggle` *(2.55)* | `partials/_focus_mode_toggle.html.twig` | `area` (remembered per area), `level` (`toggle` \| `fullscreen`), `label` (`Label` or string), `show_label`, `attr`, `bundle`; slot `focus_mode_toggle`. Renders nothing unless `theme.focus_mode.enabled` | the page's focus mode button (`[data-nowo-ui-focus-mode]`, aria-pressed); `js/nowo-ui-focus-mode.js` |
| `focus_mode_bar` *(2.55)* | `partials/_focus_mode_bar.html.twig` | `crumbs` / `header` / `home_href` (the one-line breadcrumb with `keep: [breadcrumb_min]`), `fullscreen`, `bundle`; slots `focus_bar`, `focus_bar_exit`, `focus_bar_fullscreen`. Printed by `app_shell_open` when focus mode is on in the config | the bar shown in focus mode: exit button, fullscreen button, optional breadcrumb line, polite live region |
| `side_panel_toggle` *(2.25)* | `partials/_side_panel_toggle.html.twig` | `target`, `label`, `open`, `href` (no-JS URL of the other state), `icon`, `count`, `count_suffix`, `shortcut`, `attr`, `bundle`; slots `side_panel_toggle`, `side_panel_badge` | the panel's toggle (`aria-controls` / `aria-expanded`, count in the name) |
| `sort_header` *(2.20)* | `partials/_sort_header.html.twig` | `label` (translated), `href` (server-side link; absent = client-side `<button data-action="table-sort#sort">`), `active`, `direction`, `next_direction`, `icons` (`none` / `asc` / `desc`, default `sort` / `sort_asc` / `sort_desc`), `labels` (`asc` / `desc` hints), `attr`, `bundle`; slots `sort_link`, `sort_button` | sortable headers of the `table` partial, the list scaffold and `listing_head`; host `<th>` cells |
| `shell` | `partials/_shell.html.twig` | `brand_html`, `aside_items`, `main`, `root_class`, `header_class`, `attr`, `burger_root_class`, `bundle`, `header_context` *(2.27)* | host shells |
| `stat_row` *(2.21)* | `partials/_stat_row.html.twig` | `items` (list of `View\Stat`), `label` (row `aria-label`), `attr`, `bundle`; slots `stat_row`, `stat`, `stat_label`, `stat_value`, `stat_hint` | show scaffold (`ShowPage::stats`), detail pages |
| `table` *(2.2)* | `partials/_table.html.twig` | `table` (`View\Table`: columns, rows, rowActions, caption, sort, actions column, responsive), `route`, `head_html` / `rows_html` (pre-rendered cells), `scroll_label` *(2.28)*, `foot_html` / `foot_attr` *(2.34)*, `bundle`; blocks `nowo_ui_table_head` / `nowo_ui_table_row` / `nowo_ui_table_foot` *(2.34)* through `{% embed %}`; slots `table_wrap`, `table`, `table_caption`, `table_head*`, `table_row`, `table_foot`, `table_cell*`, `table_actions_*`; 2.34: `View\Table::$rowAttributes` | list scaffold (`ListPage::$table`); show pages and bundle pages (`nowo_ui_show_after`) |
| `tabs` | `partials/_tabs.html.twig` | `items` (`{label, href, current, attr}`, label also a `Label`), `aria_label`, `region`, `bundle`, `attr` (2.1: `<nav>` attributes such as `data-turbo: 'false'`, merged over the `tabs` slot attributes), `level` (2.2: `primary` \| `secondary` → slot `tabs_secondary`), `overflow` (2.80: `scroll_buttons` \| `none`; 2.85: `more` = priority+ row with a More menu, optional `more_label`; default `theme.tabs_overflow`: one scrolling row with chevron buttons, runtime `tabs-overflow`; 2.88: without the option a host `TabsOverflowResolverInterface` answers per request before the theme), `overflow_step` (2.88: `page` \| `tab`, default `theme.tabs_overflow_step`: one tab per chevron click, hold to repeat); slots `tabs` / `tabs_secondary`, `tab`, `tab_active` | settings scaffold, bundle tab bars |
| `toasts` | `partials/_toasts.html.twig` | `flashes`, `trans_domain`, `bundle`; 2.61: `toast_client`; 2.97: `toast_placement`, `toast_in_dialogs` (default `theme.toasts`, [USAGE](USAGE.md#where-the-toasts-stand-297)) | layouts / hosts |
| `tour` *(2.13)* | `partials/_tour.html.twig` | `tour` (`Tour\Tour` or `{key, steps: [{selector, title, description, side, align}], auto_start}`; titles / descriptions `Label` or string), `auto_start`, `force`, `force_param`, `storage_key`, `seen_url`, `seen_token`, `seen_token_url`, `seen_method`, `labels` (`tab`, `next`, `previous`, `done`, `close`, `progress`), `html_content`, `popover_class`, `show_tab`, `tab_slot`, `tab_inline`, `tab_icon`, `tab_class`, `attr`, `testids` | guided page tour (Stimulus peer `product-tour`, driver.js); see [USAGE](USAGE.md#guided-tour) |
| `tree` *(2.24)* | `partials/_tree.html.twig` | `nodes` (`{id, label, href, current?, expanded?, children?, has_children?, children_url?, icon?, badge?, link_attr?, item_attr?}`; 2.34: `link_attr` / `item_attr`), `label` (tree name), `movable`, `actions_template` (included after each link with `{node}`), `leading_template` *(2.34, inside the link before the label, with `{node}`)*, `lazy_actions` *(2.89, actions template(s) of lazy nodes)*, `attr`, `bundle`; 2.89 node keys `draggable`, `drag_kind`, `drop`, `badge_label`, `actions: false`; slots `tree`, `tree_item`, `tree_link`, `tree_group` | WAI-ARIA navigation treeview (folding, lazy children, Alt+arrow moves and drag and drop as events) — load `js/nowo-ui-tree.js` on the page; it is not in the default `scripts` list |
| `wizard_form` | `page/_wizard_form.html.twig` | `page` (`View\WizardPage`), `bundle` | wizard scaffold |
| `avatar_group` *(2.61)* | `partials/_avatar_group.html.twig` | `people` (`{name, src?, initials?, presence?}`), `max`, `size`, `label`, `attr` | stacked avatars with "+N" and presence |
| `bulk_bar` *(2.61)* | `partials/_bulk_bar.html.twig` | `form_id`, `actions` (`{label, name, value, variant, confirm, attr}`), `total`, `all_field`, `label`, `attr`; block `bulk_bar_actions` | bulk selection bar (runtime `bulk-select`) |
| `bulk_toggle` *(2.61)* | `partials/_bulk_toggle.html.twig` | `label` | "select every row on this page" box |
| `chip` *(2.61)* | `partials/_chip.html.twig` | `label`, `avatar`, `remove_href`, `remove_label`, `attr` | tags, people, active filters |
| `code_block` *(2.61)* | `partials/_code_block.html.twig` | `code`, `language`, `code_id`, `wrap`, `attr` | code with a copy button (runtime `clipboard`) |
| `dropzone` *(2.61)* | `partials/_dropzone.html.twig` | `field` (FileType `FormView`), `prompt`, `hint`, `max_bytes`, `attr` | file drop over a file input (runtime `dropzone`) |
| `error_summary` *(2.61)* | `partials/_error_summary.html.twig` | `form` (`FormView`), `title`, `heading_level`, `attr` | errors of an invalid form with links to the fields |
| `filter_bar` *(2.61)* | `partials/_filter_bar.html.twig` | `form` (`FormView`), `filter_id`, `title`, `heading_level`, `active_count`, `reset_href`, `submit_label`, `reset_label`, `close_label`, `attr`, 2.96: `filter_names` (`above` / `inside`), `filter_fields` (name => `{label, placeholder, several, attr, row_attr}`), `filter_pager` (field name, first in the actions); blocks `filter_bar_extra`, `filter_bar_actions` | list filters, a bottom sheet on phones (runtime `filter-sheet`) |
| `form_fieldset` *(2.61)* | `partials/_form_fieldset.html.twig` | `field` (`FormView`), `legend`, `inline`, `boxed`, `attr` | choice group under a legend |
| `option_cards` *(2.64)* | `partials/_option_cards.html.twig` | `field` (expanded ChoiceType `FormView`), `options_meta` (by choice value: `{description, meta, icon, badges, content \| content_template + content_context, attr}`), `columns` (1–4), `variant` (`basic` \| `icon`), `legend` (or `false`), `legend_sr_only`, `errors`, `attr`, `bundle`; slots `option_cards`, `option_cards_legend`, `option_cards_grid`, `option_card`, `option_card_input`, `option_card_icon`, `option_card_header`, `option_card_title`, `option_card_meta`, `option_card_description`, `option_card_badges`, `option_card_content` | clickable radio / checkbox cards over the form's own controls, selected state by `:has(:checked)` |
| `secret_once` *(2.69)* | `partials/_secret_once.html.twig` | `secret` (printed once, as text), `label`, `hint`, `secret_id`, `revealed`, `clear_on_hide`, `clear_after`, `wipe_on_leave`, `labels`, `attr` | one-time secret with hide / reveal and copy, never duplicated in the HTML (runtime `secret-once`; [USAGE](USAGE.md#one-time-secrets-269)) |
| `skeleton` *(2.61)* | `partials/_skeleton.html.twig` | `variant` (`text` \| `list` \| `card` \| `table`), `lines`, `rows`, `label`, `attr` | loading placeholders in an `aria-busy` region |
| `steps` *(2.61)* | `partials/_steps.html.twig` | `items` (`{label, status, hint, href}`), `label`, `attr` | progress of a multi-step task |
| `tab_panels` *(2.61)* | `partials/_tab_panels.html.twig` | `id`, `items` (`{id, label, content \| content_template + content_context}`), `label`, `active`, `heading_level`, `attr` | client-side WAI-ARIA tabs (runtime `tabs`) |
| `table_view` *(2.61)* | `partials/_table_view.html.twig` | `table`, `columns` (`{key, label, visible, locked}`), `density`, `persist`, `labels`, `attr` | density toggle and column visibility (runtime `table-view`) |
| `timeline` *(2.61)* | `partials/_timeline.html.twig` | `items` (`{title, datetime, time, text, tone, meta \| meta_template + meta_context}`), `label`, `heading_level`, `attr` | activity log |
| `tooltip` *(2.61)* | `partials/_tooltip.html.twig` | `text`, `tooltip_id`, `trigger`, `attr`; block `tooltip_trigger` | hover and focus help (runtime `tooltip`) |

Every partial also receives `nowo_ui_page_type` from the scaffolds. Internal templates that are not theme partials
(implementation details, not public includes): `_action_post`, `_action_post_legacy` (deprecated),
`_action_form_view`, `_action_inner`, `page/_scaffold` (scaffold macros).

## Tokens

`theme.tokens` (light, on `:root`) and `theme.tokens_dark` (on `[data-theme="dark"]`) are emitted by
`nowo_ui_theme_tokens()` (or `nowo_ui_tokens()`, below) as `--nowo-ui-<name>`. Keys are written without the prefix (`primary`) or with it
(`--nowo-ui-primary`); names are `[a-z0-9-]`, values may not contain `{ } ; < > \` nor (2.30) the comment delimiters `/*` / `*/`. Since 2.15.4 a `tokens` entry for a palette token with a UiKit dark default (`Theme::LIGHT_ONLY_TOKENS`: the base
colour tokens below) is printed on `:root:where(:not([data-theme=dark]))`, so it applies in light mode only and
dark mode keeps the UiKit dark default unless `tokens_dark` sets it (repeat a value in `tokens_dark` to keep it in
both modes). Other tokens (radii, fonts, metrics, component tokens) apply in both modes. Bundle `tokens` follow the
same rule inside their `[data-nowo-ui-bundle]` scope. Base tokens:

| Token | Purpose |
| --- | --- |
| `primary`, `primary-contrast` | accent (primary buttons, active tab / page, links, focus) and text on it |
| `surface`, `surface-muted` | cards, inputs, menus / shell background, hover rows, stripes |
| `text`, `muted` | body and secondary text |
| `border`, `border-strong` | dividers / surfaces and control borders |
| `radius` | every control / surface radius |
| `danger`, `danger-text`, `danger-bg`, `danger-border`, `danger-text-strong` | danger buttons, error flashes / badges |
| `success-bg`, `success-border`, `success-text` | success flashes / badges |
| `warning-bg`, `warning-border`, `warning-text` | warning flashes / badges |
| `info-bg`, `info-border`, `info-text` | info flashes / badges |

Component tokens (`btn-*`, `table-*`, `tabs-*`, `pagination-*`, `focus-ring-*`, `font-*`, …) and their defaults are
listed in [`THEMING.md`](THEMING.md); every one of them can be set through `theme.tokens` as well.

When tokens are configured, `<html data-nowo-ui-host-tokens>` (UiKit document layout, or added by the host layout)
drops UiKit's own palette to zero specificity, so the host values win without `!important`.

**Precedence with the appearance SPI.** `appearance` (and its `token_aliases`) also sets `--nowo-ui-*`. The theme
tokens are the host defaults; the appearance (user-chosen) overrides them. Both use the same specificity (`:root`,
`[data-theme="dark"]`), so the later `<style>` wins: `nowo_ui_tokens()` prints the theme tokens, then
`nowo_ui_appearance_style()` when the appearance is enabled — the UiKit document layout calls it after
`nowo-ui.css`; host layouts should call it instead of the two functions.

## Per-page-type variation

`theme.pages.<type>` varies a slot by **page type** — the scaffold that renders it: `list`, `show`, `form`,
`settings`, `dashboard`, `confirm`, `wizard`, `auth` (`ThemeSlots::PAGE_TYPES`; unknown types are rejected).

| Key | Semantics |
| --- | --- |
| `classes` | **replace** the host classes of that slot on that page type (same entry forms as `theme.classes`) |
| `framework_defaults` | overrides `theme.framework_defaults` on that page type (unset = inherit) |
| `attributes` | **merge** over the host attributes of that slot; bundle attributes merge over them |
| `card_primary_action` | `list` only (`off` \| `on` \| `never`, default `off`; `true` / `false` are aliases of `on` / `off`; CARD-PRIMARY): the page-header actions marked `Action::$cardPrimary` are drawn again at the top right of the kit list cards (the list table card, the `DashboardPage::$primaryCard` card). With `off` / `on`, `ListPage` / `DashboardPage::$cardPrimaryAction` wins when set; *2.93:* `never` wins over the page and kit values: no card copy anywhere (`nowo_ui_card_primary_actions()` returns `[]`, the `card` partial drops `primary_actions`, the `action` partial renders nothing with `card_copy: true`); the header action and empty-state buttons stay |
| `empty_embedded` | `list` only (bool, default `false`): the list scaffold renders its empty state flat inside the list card (`empty` partial option `embedded`, slot `empty_embedded`); `ListPage::$emptyEmbedded` wins when set |
| `header_actions_in_filters` | `list` only (bool, default `false`): the list scaffold renders the page-header actions at the end of the filter row (when the page has filters); `ListPage::headerActionsInFilters` wins when set |
| `filters` *(2.30)* | `list` only (map; unset = the 2.29 output): `display`, `submit_icon`, `clear_icon`, `submit_class`, `clear_class`, `grid`, `fold` — host options of the list scaffold filter card ([USAGE](USAGE.md#list-scaffold-filter-options-230), [CONFIGURATION](CONFIGURATION.md#list-scaffold-filters-230)) |

Precedence: **bundle page slot > bundle slot > bundle page > bundle > page-type slot > page type > host slot > host**
(classes: the most specific entry replaces the others; attributes: merged host → page type → bundle → bundle page
type → call site). Bundle page types: see [Per-bundle exceptions](#per-bundle-exceptions).

```yaml
nowo_ui_kit:
  theme:
    classes: { table: 'data-table', page_header: 'app-header' }
    pages:
      list:      { classes: { table: 'data-table data-table--sticky' }, attributes: { table: { data-controller: 'sticky-head' } } }
      dashboard: { framework_defaults: false, classes: { page_header: 'app-header app-header--hero' } }
```

Every scaffold sets `{% set nowo_ui_page_type = '<type>' %}` before its blocks and passes `nowo_ui_page_type` to the
partials it includes, so slots read in partials (`_pagination`, `_row_actions`, `_empty`…), in layouts and in the data
blocks a bundle overrides resolve with the page type without extra arguments. Pass `page` explicitly
(`nowo_ui_class('card', bundle, null, 'dashboard')`) in templates that are not scaffolds.

## Per-bundle exceptions

`theme.bundles.<Bundle>` (bundle class short name, e.g. `NowoHttpLogBundle`) takes the same keys as the theme and is
selected by the `bundle` argument / the view model's `bundle`:

| Key | Semantics |
| --- | --- |
| `classes` | **replace** the host classes of that slot (semantic + framework defaults stay); `''` removes the host classes for the bundle; `{value, framework_defaults}` also sets the framework defaults of the slot for the bundle |
| `framework_defaults` | `false` / `true` overrides `theme.framework_defaults` for the bundle (unset = inherit) |
| `attributes` | **merge** over the host attributes of that slot (`false` / `null` removes a host attribute) |
| `partials` | **replace** the host (or UiKit) partial for that bundle |
| `tokens`, `tokens_dark` | **scoped** to `[data-nowo-ui-bundle="<Bundle>"]` (the layouts put that attribute on `<main>` from `nowo_ui_bundle`) |
| `pages.<type>` *(2.1)* | per-bundle variation by page type: `classes` (replace every other entry of the slot on that bundle's pages of that type), `framework_defaults` (overrides the bundle setting there), `attributes` (merge last, before the call site); no `partials`, `tokens`, `header_actions_in_filters` or `filters` |

```yaml
nowo_ui_kit:
  theme:
    classes: { table: 'data-table' }
    bundles:
      NowoHttpLogBundle:
        classes: { table: 'data-table data-table--dense' }   # replaces 'data-table' for HttpLog pages only
        attributes: { table: { data-density: 'compact' } }
        tokens: { radius: '0.25rem' }                        # [data-nowo-ui-bundle="NowoHttpLogBundle"] { --nowo-ui-radius: … }
        pages:
          show: { classes: { detail_list: 'nowo-ui-detail-list--stacked log-details' }, framework_defaults: false }
```

Precedence with bundle page types (classes and framework defaults): **bundle page slot > bundle slot > bundle page >
bundle > page-type slot > page type > host slot > host**.

Deprecated per-bundle chrome maps (`AdminChrome`, `PanelChrome`, `DashboardUiConfig`…) are bridged into
`theme.bundles.<Bundle>` for one minor version ([`MIGRATING_BUNDLES.md`](MIGRATING_BUNDLES.md)).

## Configuration reference

```yaml
nowo_ui_kit:
  theme:
    framework_defaults: true | false
    classes:      { <slot>: 'classes' | ['class', …] | { value: 'classes' | ['class', …], framework_defaults: bool } }
    attributes:   { <slot>: { <name>: string | int | float | bool | null } }
    partials:     { <partial>: '<template>' }
    tokens:       { <token>: '<css value>' }
    tokens_dark:  { <token>: '<css value>' }
    confirm_message_in_header: false   # true = confirm dialogs / page print the message under the title (Confirm::messageInHeader wins)
    popover_menus: false               # 2.4: true = menu / kebab / row-action menus open as native [popover] panels (top layer)
    context_menus: false               # 2.54: true = kebab / row-action menus also open as the context menu of their row / card
    tabs_overflow: none                # 2.80: scroll_buttons (2.85: or more = priority+ More menu) = tabs partials keep one scrolling row with chevron buttons (partial option `overflow` wins)
    tabs_overflow_step: page           # 2.88: tab = a chevron reveals one tab per click, press-and-hold repeats (partial option `overflow_step` wins)
    tabs:
      current_mark: ~                  # 2.95: unset = no attribute (2.94 look); button | underline = how every tab row marks its current tab, printed as <html data-nowo-ui-tab-mark> (a host may set it on any ancestor)
    form_actions_order: primary_first  # 2.66 (default primary_first since 2.66.1): primary_first = the 2.65 order (primary, then Cancel); cancel_first = Cancel, then the primary on the right (form scaffold, form_actions partial); dialog rows always Cancel first
    bundles:
      <BundleShortName>:
        { framework_defaults: bool, classes: …, attributes: …, partials: …, tokens: …, tokens_dark: … }
        pages:   # 2.1
          <list|show|form|settings|dashboard|confirm|wizard|auth>: { framework_defaults: bool, classes: …, attributes: … }
    pages:
      <list|show|form|settings|dashboard|confirm|wizard|auth>: { framework_defaults: bool, classes: …, attributes: … }
      list: { header_actions_in_filters: bool, card_primary_action: off|on|never, empty_embedded: bool }   # list page type only
      list: { filters: { display, submit_icon, clear_icon, submit_class, clear_class, grid, names, fold: { enabled, cookie, cookie_path, icons, testids, morph } } }   # 2.30, list only
```

## Contract-test allow-lists

`Nowo\UiKitBundle\Test\FrameworkClasses` derives the per-framework allow-list of the contract test from this table:
the slot defaults of the rendered `css_framework`, the classes the `ui.btn` macro adds for the `outline` / `link`
variants (Bootstrap `btn-outline-primary`, `btn-link`; Tailwind `underline-offset-2`, `px-0`) and UiKit's own helpers
(`visually-hidden`, state classes, the 1.x pagination list `pagination` / `page-item` / `page-link`) and, since 2.1, the
structure of the `modal_shell` partial (`FrameworkClasses::MODAL_SHELL`: `modal`, `fade`, `modal-dialog`,
`modal-content`, `modal-header`, `modal-title`, `btn-close`, `modal-body`, `modal-footer` — a documented structural
exception: Bootstrap JS and the kit's modal CSS rely on them and the 1.x output stays identical, so bundles no longer
allow-list them; page-contract bundles should prefer the framework-free `dialog` partial). Any other class
that looks like a Bootstrap / Tabler / Tailwind / Foundation class fails `testPageUsesFrameworkClassesOnlyThroughThemeSlots`.
Change the defaults here and the allow-lists follow (the allow-list does not depend on `framework_defaults`: dropping
defaults only removes classes).
