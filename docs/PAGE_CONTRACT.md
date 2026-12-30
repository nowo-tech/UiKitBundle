# Page contract (REQ-UI-003)

UiKit 2.0 owns the **page shell** of every Nowo UI bundle: canonical layouts, one **scaffold** per view type, immutable
**view models** and a **global theme** (classes, attributes, partials, tokens). A host themes each view type once and
every bundle page inherits it; a bundle ships data and data blocks, not chrome.

Normative spec: REQ-UI-003 in `BUNDLES_FULL_SPECS_DETAILS.md` · design and migration plan:
`BUNDLES_UI_PAGE_CONTRACT.md` · slot vocabulary: [`THEME_SLOTS.md`](THEME_SLOTS.md) · bundle recipe:
[`MIGRATING_BUNDLES.md`](MIGRATING_BUNDLES.md) · live demo: `demo/symfony8` → `/page-contract`.

## Table of contents

- [Concepts](#concepts)
- [Configuration](#configuration)
- [Twig API](#twig-api)
- [Layouts](#layouts)
  - [The `nowo_ui_after_page_header` slot](#the-nowo_ui_after_page_header-slot)
- [Scaffolds](#scaffolds)
  - [List](#list)
  - [Show](#show)
  - [Form](#form)
  - [Settings](#settings)
  - [Dashboard](#dashboard)
  - [Confirm](#confirm)
  - [Wizard](#wizard)
  - [Auth](#auth)
- [View models](#view-models)
- [Partials](#partials)
  - [Form actions order (2.66)](#form-actions-order-266)
- [Template contract](#template-contract)
  - [Dialogs](#dialogs)
  - [UiKit 2.2 additions](#uikit-22-additions)
  - [Area navigation](#area-navigation)
- [Tokens and CSS](#tokens-and-css)
  - [Token precedence](#token-precedence)
  - [Cascade layers](#cascade-layers)
- [Example: a bundle page](#example-a-bundle-page)
- [Example: host integration](#example-host-integration)
- [Contract test](#contract-test)
- [Compatibility and versioning](#compatibility-and-versioning)
- [Deviations from REQ-UI-003](#deviations-from-req-ui-003)

## Concepts

```
host app                              UiKit                                        UI bundle
──────────────────────────            ───────────────────────────────────────      ─────────────────────────────
layouts/admin.html.twig  ◄─────────── nowo_ui_kit.layouts.admin                   controller: new ListPage(…)
(renders the nowo_ui_* blocks)        @NowoUiKit/layout/{document,admin,guest}      │
                                      @NowoUiKit/page/{list,show,form,…}  ◄─────────┘ items/index.html.twig:
nowo_ui_kit.theme (once):               header, filters, table, row actions,        {% extends '@NowoUiKit/page/list.html.twig' %}
  classes / attributes / partials /     pagination, empty state, confirm dialogs    {% block nowo_ui_list_row %}…{% endblock %}
  tokens (+ per-bundle exceptions)      rendered from the view model with slots
optional: templates/bundles/          View\{PageHeader, Action, Confirm, …}
  NowoUiKitBundle/page/*.html.twig    Test\PageContractTestCase  ◄──────────────── tests/PageContractTest.php
```

| Term | Meaning |
| --- | --- |
| **Layout** | The document / page shell. Scaffolds extend `nowo_ui_layout.admin` (or `.guest`), which the host points at its own layout or at a bridge that renders the canonical blocks. |
| **Scaffold** | `@NowoUiKit/page/<type>.html.twig`: renders every structural region of a view type from a view model (`page`) and exposes **data blocks** for bundle content. Overriding a scaffold in `templates/bundles/NowoUiKitBundle/page/` re-skins that view type for every bundle. |
| **View model** | Immutable `Nowo\UiKitBundle\View\*` object the controller builds (labels as translation keys, no services, no request state — worker safe). |
| **Data block** | A Twig block of the scaffold a bundle page fills (row cells, detail sections, form body…). Block names and context variables are part of the published contract. |
| **Theme slot** | A named styling hook (`table`, `btn_primary`, `page_header`…). Markup prints `nowo_ui_class('slot')` = semantic `nowo-ui-*` class + framework defaults (per `css_framework`) + host classes. Vocabulary: [`THEME_SLOTS.md`](THEME_SLOTS.md). |
| **Theme partial** | A UiKit partial resolved through `nowo_ui_partial('name')`, replaceable once by the host (`theme.partials`). |
| **Token** | `--nowo-ui-<name>` custom property; `theme.tokens` sets them once for UiKit and every bundle. |
| **Per-bundle exception** | `theme.bundles.<Bundle>`: classes replace, attributes merge, partials replace, tokens are scoped to `[data-nowo-ui-bundle="<Bundle>"]`. View models carry `bundle` to select it. |

Rules for bundle pages (summary of REQ-UI-003): extend a scaffold (or, for a genuinely unique page, the layout
directly — listed in `docs/TEMPLATES.md`); no `<html>`, no CDN assets, no inline `on*=` / `confirm()`; framework
classes only through slots; no local copies of UiKit partials; no own layout global.

## Configuration

```yaml
nowo_ui_kit:
  css_framework: bootstrap5           # bootstrap5 | bootstrap4 | tailwind | foundation | tabler | custom | none
  layouts:
    admin: 'layouts/admin.html.twig'  # default '@NowoUiKit/layout/admin.html.twig'
    guest: 'layouts/guest.html.twig'  # default '@NowoUiKit/layout/guest.html.twig'
  breadcrumbs:
    breadcrumb_kit: true              # render PageHeader trails with BreadcrumbKit's breadcrumb_render() when installed
    collection: null                  # BreadcrumbKit collection (PageHeader::breadcrumbCollection overrides)
    enabled: true                     # 2.3.1: false = no breadcrumb trail in any page header (host layout renders its own)
  header:                             # 2.27 compact header (docs/CONFIGURATION.md#compact-header-227)
    presentation: standard            # standard | compact | inline | no_intro | no_title | no_header (request attribute _nowo_ui_header_presentation overrides)
    compact_actions: page             # page | bar: compact page headers leave header.actions to the top bar
  theme:
    framework_defaults: true                                           # false = no UiKit framework classes on any slot
    classes:    { btn_primary: 'btn-moss', table: 'data-table' }        # slot => classes (string or list)
    #           badge_success: { value: 'acme-badge', framework_defaults: false }   # per slot: drop btn/badge/card… defaults
    attributes: { toasts: { data-controller: toast-stack } }           # slot => attributes (no on*)
    partials:   { pagination: 'kit/_pagination.html.twig' }            # partial name => template
    tokens:      { primary: 'var(--color-moss)', radius: '0.75rem' }   # --nowo-ui-<name> on :root (palette tokens: light only, 2.15.4)
    tokens_dark: { primary: '#9c9' }                                   # on [data-theme="dark"] (unset: UiKit dark defaults)
    bundles:
      NowoHttpLogBundle: { classes: { table: 'data-table data-table--dense' } }
    pages:                                                             # per page type (scaffold)
      list: { classes: { table: 'data-table data-table--sticky' } }    # bundle slot > bundle > page slot > page > host
      # list: { header_actions_in_filters: true }                      # list header actions at the end of the filter row
      # list: { card_primary_action: on, empty_embedded: true }        # CARD-PRIMARY copies (off | on | never); flat empty state in the list card
      # list: { filters: { display: icon, grid: auto-fill, fold: { enabled: true } } }  # 2.30 filter card options (USAGE.md)
```

Validation (container compile time): unknown slots and partial names, class entries with keys other than `value` /
`framework_defaults` or a non-boolean `framework_defaults`, `on*` attributes, attribute names outside
`[a-zA-Z_:][a-zA-Z0-9_:.-]*`, class lists with control characters or invalid UTF-8, token names outside `[a-z0-9-]` and token values with
`{ } ; < > \`, `/*` / `*/` (2.30) and unknown page types under `theme.pages` are rejected with an explicit message. Class lists may contain
any printable character (`"`, `'`, `<`, `>`, `&` included), so Tailwind arbitrary and child variants such as
`[&>li]:mt-1` or `content-['·']` work: UiKit always prints them HTML-escaped inside a quoted `class` attribute
(contract-tested on every scaffold and partial). Full reference: [`THEME_SLOTS.md`](THEME_SLOTS.md).

## Twig API

| Function / filter / global | Result |
| --- | --- |
| `nowo_ui_class(slot, bundle = null, framework = null, page = null, defaults = true)` | semantic `nowo-ui-*` + framework defaults (`css_framework`, or `framework`; unless `framework_defaults` drops them) + host classes (or the page type's / bundle's exception); `page` defaults to `nowo_ui_page_type` (set by every scaffold); `defaults: false` (2.3, host-only mode) never adds the framework defaults |
| `nowo_ui_attrs(slot, bundle = null, extra = {}, page = null)` | escaped attribute string with leading spaces (`true` = bare attribute, `false`/`null` = omitted): host → page type → bundle → `extra` |
| `nowo_ui_html_attrs(attributes)` | escaped attribute string of a plain map (page model `attributes`; same rules, no `on*`) |
| `nowo_ui_partial(name, bundle = null)` | template name of a UiKit partial (bundle > host > UiKit default) |
| `nowo_ui_theme_tokens(nonce = null)` | `<style data-nowo-ui-theme-tokens>` with the tokens ('' without tokens; nonce defaults to the `csp_nonce` request attribute) |
| `nowo_ui_theme_css()` | the token stylesheet text (for a host that inlines it elsewhere) |
| `nowo_ui_tokens(nonce = null)` | every token stylesheet in precedence order: `nowo_ui_theme_tokens()` (host defaults), then `nowo_ui_appearance_style()` (user choice) when the appearance SPI is enabled |
| `nowo_ui_breadcrumb_kit(collection = null)` / `nowo_ui_breadcrumb_kit_available()` | BreadcrumbKit bridge used by the page header |
| `value\|nowo_ui_trans(params = {})` | translates a `View\Label` (or `{key, domain, params}`); plain strings pass through (escaped by Twig) |
| `value\|nowo_ui_translatable(params = {})` *(2.3)* | a `TranslatableText` for a form theme that pipes the value through `\|trans` again (`attr.placeholder`, choice `placeholder`): a `Label` is translated exactly once in its own domain, a string printed as given |
| `nowo_ui_page_header(header, bundle = null, extra_actions = [], header_actions = true)` *(2.3)* | the scaffolds' page header (`page/_page_header.html.twig`) for unique pages |
| `nowo_ui_header_actions(actions)` *(2.21)* | `View\HeaderActions` split of a list of `Action`s (icon buttons, one primary, the "more" menu) — what the `header_actions` partial renders |
| `nowo_ui_font_preload()` *(2.21)* | `<link rel="preload" as="font" crossorigin>` tags of `nowo_ui_kit.font_preload` ('' when not configured) |
| global `nowo_ui_layout` | `{admin, guest}` — the configured layouts |
| global `nowo_ui_theme` | the `Theme\Theme` object (used by the 1.x partials: `macroClasses()`, `extraClasses()`, `frameworkDefaults()`, `renderAttributes()`, `partial()`, `hasTokens()`) |
| global `nowo_ui_breadcrumbs` | `{breadcrumb_kit, collection, enabled}` (`enabled` 2.3.1) |

## Layouts

| Template | Canonical blocks | Notes |
| --- | --- | --- |
| `@NowoUiKit/layout/document.html.twig` | `nowo_ui_document_title`, `nowo_ui_head`, `nowo_ui_styles`, `nowo_ui_scripts`, `nowo_ui_body` | `<html>` skeleton: theme boot, `nowo-ui.css` + `nowo_ui_tokens()` (theme tokens, then the appearance), UiKit scripts (asset package `nowo_ui_kit`, never a CDN); `<html data-nowo-ui-host-tokens>` when the theme has tokens |
| `@NowoUiKit/layout/admin.html.twig` | + `nowo_ui_navigation`, `nowo_ui_page_header`, `nowo_ui_flashes`, `nowo_ui_content`, `nowo_ui_modals` | `nowo_ui_navigation` is empty (hosts put their shell / DashboardMenu there); `nowo_ui_after_page_header` (empty, between the header and the flashes) is the host slot, also on guest / status / demo platform / bridge; flashes default to `nowo_ui_partial('flashes')` |
| `@NowoUiKit/layout/guest.html.twig` | same as admin without `nowo_ui_navigation` | login, reset, setup wizard, maintenance, public status |

Variables: `nowo_ui_document_title` (title when the block is not overridden), `nowo_ui_theme_boot` (`false` skips
the pre-paint theme boot), `nowo_ui_bundle` (set by every scaffold from `page.bundle`; the layouts print it as
`data-nowo-ui-bundle` on `<main>` so bundle-scoped tokens apply). Stack assets with `{{ parent() }}`:

```twig
{% block nowo_ui_scripts %}{{ parent() }}<script src="{{ asset('js/board.js') }}" defer></script>{% endblock %}
```

### The `nowo_ui_after_page_header` slot

An empty block printed right after `nowo_ui_page_header` and before the flashes and `nowo_ui_content`, in every layout
that has that sequence: `layout/admin`, `layout/guest`, `layout/status`, `demo_platform/layout` and the host bridge
`nowo_ui_bridge_body` (`layout/_bridge`). Use it for a bar or notice that belongs under the page title but is produced
by the host shell, not by a page (a per-record "time on this customer" bar, a read-only banner). Empty by default: with
nothing filling it the rendered HTML is byte-identical to before. Name: `nowo_ui_*` like the other canonical blocks.

```twig
{# host layout extending a UiKit layout (or one that {% use %}s the bridge) #}
{% extends '@NowoUiKit/layout/admin.html.twig' %}

{% block nowo_ui_after_page_header %}
    {% if record_time_bar is defined %}
        <div class="record-time-bar" role="region" aria-label="{{ 'time.on_record'|trans }}">{{ record_time_bar|raw }}</div>
    {% endif %}
{% endblock %}
```

Accessibility: the slot is inside the layout's `<main>` (or the bridge's host wrapper), so it adds no landmark and no
heading by itself. Do not put a second `<main>` or `<h1>` in it; give a region an `aria-label` only if it is a real
landmark worth navigating to, otherwise plain markup. Flashes still come after it, before the page content.

## Scaffolds

Every scaffold: `{% extends page.layout ?? nowo_ui_layout.admin %}` (`.guest` for auth), sets `nowo_ui_bundle`,
fills `nowo_ui_document_title` with the page title and renders the page header through
`nowo_ui_partial('page_header')`. Context variables of data blocks are listed in parentheses.

### List

`@NowoUiKit/page/list.html.twig` · `page: ListPage` · `data-nowo-ui-page="list"`

| Region | From |
| --- | --- |
| header + actions + breadcrumbs | `page.header` (`PageHeader`); with `page.headerActionsInFilters` (or `theme.pages.list.header_actions_in_filters`) and filters, the header actions render at the end of the filter row instead (`nowo-ui-filters__header-actions`, region `header-actions`) |
| filters (GET form, apply / clear, extra actions) | `page.filters` (`FormView`, REQ-TWIG-003 child loop) through the `list_filters` partial; `page.filterFields` (`FilterField`: placeholder, `width` `xs`…`full`, widget / row classes and attributes; every row gets the `filters_field` slot), `page.filtersSubmit` (`Action`: label, icon, variant of the apply button), `page.filtersClear` (`Action`, rendered through the `action` partial; default a plain link to `page.filtersClearHref`), `page.filterActions` — all in the `filters_actions` slot; `page.filtersDisplay` (`icon` / `text` / `icon_text`) for these buttons; 2.30 host options `theme.pages.list.filters` (default display, button icons / classes, grid mode, fold toggle) and `page.filtersFold` / `page.filtersFoldKey` / `page.filtersGrid` ([USAGE](USAGE.md#list-scaffold-filter-options-230)); 2.72 Beacon filter standard: "More filters" fold (`FilterField::more`, `page.filtersMore`), compact pager (`FilterField::pager`), icon-only squares at field height, default labels "Filter" / "Clear filters" ([USAGE](USAGE.md#list-filters-standard-272)) |
| table frame, sortable headers (`aria-sort`) | `page.columns` (`Column`), `page.sort`, `page.direction`, 2.20 `page.table.sorting` (`Listing\SortRequest`) / `page.clientSort`, `page.caption`; slots `table_wrap`, `table`, `table_head`, `table_head_row`, `table_head_cell`, `table_row`, `table_cell` |
| row actions + confirm `<dialog>`s | `page.rowActions` (list of `Action`, or `callable(row, key): list<Action>`); actions column header `table_actions_head` with `page.actionsLabel` (default `table.actions`), visually hidden unless `page.actionsLabelVisible`; body cells `table_actions_cell`; `page.actionsAlign` (`start` / `center` / `end`, default `end`) aligns header, cells and the action cluster (`nowo-ui-cell--<align>`) |
| pagination | `page.pagination` (`Pagination`) |
| empty state | `page.empty` (`EmptyState`) when `page.rows` is empty; flat inside the list card with `page.emptyEmbedded` (or `theme.pages.list.empty_embedded`): `empty` partial option `embedded`, slot `empty_embedded` |
| card primary action (CARD-PRIMARY) | the `page.header` actions marked `Action::$cardPrimary`, drawn again in a header row of the table card at its top right (slot `list_card_header`, region `card-actions`, block `nowo_ui_list_card_header`) when `page.cardPrimaryAction` (or `theme.pages.list.card_primary_action`) is on — see [Card primary action](#card-primary-action) |

| Data block | Default | Context |
| --- | --- | --- |
| `nowo_ui_list_filters` | the `list_filters` partial when `page.filters` is set | `page` |
| `nowo_ui_list_head` | one `<th>` per column; sortable columns add the `sortable_header` slot and the `sort_header` partial (2.20): a `sort_link` (`nowo-ui-sort`, `--asc` / `--desc` when active; label, arrow icon, visually hidden hint) or, with `clientSort`, a `sort_button` for the Stimulus peer `table-sort` | `page` |
| `nowo_ui_list_row` | one `<td>` per column: `row[column.key]`; a cell without a value (`null`, `''`, `false`) prints a muted `—` with the `table_cell_muted` slot | `row`, `row_key`, `loop` |
| `nowo_ui_list_after` | empty (after the table / empty state) | `page` |

**Filter row layout.** The `filters` form is a wrapping flex row: the field rows (`filters_field`, sized by
`FilterField::width`), then one `filters_actions` group (`nowo-ui-filters__actions`, pushed to the row end by
`margin-left: auto`) holding apply, clear, `filterActions` and — with `headerActionsInFilters` — the page-header
actions (`nowo-ui-filters__header-actions`) **right after the filter actions**, as in most admin UIs. The group does
not grow; if your theme makes the fields grow (e.g. Tailwind `classes.filters_field: 'flex-1'`), add `flex-none` to
`filters_actions` so the buttons stay on one line instead of shrinking and wrapping inside the group:

```yaml
nowo_ui_kit:
  theme:
    pages:
      list:
        classes: { filters_field: 'flex-1 min-w-48', filters_actions: 'flex-none' }
```

**Responsive tables.** With `page.responsive = 'cards'` (default) the table wrap is a CSS size container
(`data-nowo-ui-responsive="cards"`, table class `nowo-ui-table--cards`): columns with `Column::priority` 3 hide
below 60rem of table width, priority 2 below 48rem (`required` columns never hide), and below 40rem every row turns
into a card of labelled cells — every column shows again, each cell labelled from its `data-label` (the column
label). CSS only, no JavaScript, works in any host. Cells of an overridden `nowo_ui_list_row` add
`data-label="{{ column.label|nowo_ui_trans }}"` (and `data-nowo-ui-priority`) themselves. `responsive: 'scroll'`
keeps the 1.x horizontal scroll. In card mode inline cell content (badges, links) keeps its own width
(`justify-self: start`); a list inside a bordered panel adds `nowo-ui-table-wrap--flush` to the `table_wrap` slot
(e.g. `theme.pages.list.classes.table_wrap`) so the cards become divided rows instead of bordered boxes inside the
panel's border. For the Scroll / Responsive toggle with a row-detail dialog (Stimulus peer), embed
`partials/_responsive_table.html.twig` in `nowo_ui_list_after` or a bundle template instead.

### Show

`page/show.html.twig` · `page: ShowPage` (`header`, `sections: list<DetailSection>`, `meta: list<DetailItem>`,
2.21 `stats: list<Stat>`)

| Data block | Default | Context |
| --- | --- | --- |
| `nowo_ui_show_sections` | one card (title: `card_title` slot) + definition list per `DetailSection` (booleans as ✓ / —, links via `DetailItem::href`; slots `detail_list`, `detail_item`, `detail_term`, `detail_value` — add `nowo-ui-detail-list--stacked` to `detail_list` for label over value). `page.meta` renders after the sections as one more list with the `detail_list` + `detail_list_meta` slots (`nowo-ui-detail-list--meta`) | `page` |
| `nowo_ui_show_stats` *(2.21)* | the `stat_row` partial with `page.stats` above the sections (nothing without stats) | `page` |
| `nowo_ui_show_after` | empty (related tables, history) | `page` |

A `DetailSection` with `layout: 'facts'` (2.21) renders its items as the compact grid (`detail_list` with
`modifier: 'facts'`, slot `detail_list_facts`). Detail pages combine it with `PageHeader::status` and the split actions
layout — see [USAGE](USAGE.md#detail-pages-221).

### Form

`page/form.html.twig` · `page: FormPage` (`header`, `form`, `submitLabel`, `cancelHref`, `cancelLabel`,
`secondaryActions`, `deleteAction`). The form theme comes from the host / FormKit profile (`form_start` /
`form_end` with the `form` slot class).

| Data block | Default | Context |
| --- | --- | --- |
| `nowo_ui_form_body` | REQ-TWIG-003 loop: `form_row()` of every child not yet rendered (call `{{ parent() }}` after custom rows) | `form`, `page` |
| `nowo_ui_form_aside` | empty (side column after the main column) | `page` |

The form renders inside the `form_panel` slot (wrapper on the form scaffold only). Submit + cancel render through
the `form_actions` slot in the order of `theme.form_actions_order` — `primary_first` (default; 2.66.1 prints the 2.65
row byte for byte: the primary first, Cancel last) or `cancel_first` (opt-in, through the `form_actions` partial:
Cancel first, then the primary on the right); see [Form actions order](#form-actions-order-266); `secondaryActions` in the page-header toolbar after the header actions
(`secondaryActionsInHeader: true`, the default) or in a `toolbar` below the form (`false`); `deleteAction` in the
`danger_zone` through the confirm contract, titled `dangerZoneTitle` (default `form.danger_zone`, slot
`danger_zone_title`) with an optional `dangerZoneIntro` (slot `danger_zone_intro`).

### Settings

`page/settings.html.twig` · `page: SettingsPage` (`header`, `sections: list<SettingsSection>`, `current`). Tabs render
when sections have `href`s (`tabs`, `tab`, `tab_active` slots); every visible section (the current one when tabs are
links) renders as a card.

| Data block | Default | Context |
| --- | --- | --- |
| `nowo_ui_settings_section` | `section.form` with the child loop and a submit button (`section.submitLabel`) | `section`, `page` |

### Dashboard

`page/dashboard.html.twig` · `page: DashboardPage` (`header`, `kpis: list<KpiTile>`). KPI tiles render in the `kpis`
/ `kpi` slots (`nowo-ui-kpi--<variant>`: `neutral`, `success`, `warning`, `danger`, `info`) with `kpi_label`,
`kpi_value` and `kpi_hint`; a tile with `href` links its value, or — with `linkTile: true` — the whole tile is the
`<a>` (slot `kpi_link`, `nowo-ui-kpi--link`; the kit's `color: inherit` has zero specificity, so host link colours
and hover apply).

| Data block | Default | Context |
| --- | --- | --- |
| `nowo_ui_dashboard_cards` | empty, inside the `cards` grid — include `nowo_ui_partial('card')` per card (`title`, `body`, `actions`, `bundle: page.bundle`), or use the `card` / `card_header` / `card_body` slots | `page` |

#### Card primary action

A list's create / add action is an item of the page header **and** a button at the top right of the list's own card
(Beacon UI-PATTERNS §3). A kit defines it once, marks it `cardPrimary: true` (or `->withCardPrimary()`) and puts it in
`PageHeader::$actions`; the card draws **the same instance** again, so the permission (`visible`) is decided once, both
copies open the same dialog (`dialogId`, remote dialog `href`) and share label, icon and no-JS URL. The copy's
`data-testid` / `id` get the suffix `-card` (`Action::cardCopyAttributes()`), plus `data-nowo-ui-card-primary`.

| Page | Where the copy goes |
| --- | --- |
| `ListPage` | a header row **inside** the table card (the first child of the `table_wrap` element, before the `<table>`; no title needed). An empty list gets a card element (`table_wrap` slot classes, `data-nowo-ui-list-card`) holding the row and the empty state, whenever the copy or the flat empty state is on |
| `DashboardPage` | the card named by `DashboardPage::$primaryCard`: `primary_actions: nowo_ui_card_primary_actions(page, '<name>')` on the `card` partial |
| any kit page drawing its own card | `primary_actions: nowo_ui_card_primary_actions(header)` (a `PageHeader`; host option only) |

The `card` partial draws `primary_actions` after `actions` / `toolbar`, at the end of the header; without a title the
header holds only the toolbar (`nowo-ui-card__header--actions-only`). The copies are off until the host sets
`theme.pages.list.card_primary_action: on` (or a page sets `cardPrimaryAction: true`; `false` opts a page out).

The host switch takes `off` (default) | `on` | `never`; `true` / `false` stay accepted as `on` / `off` (2.93,
`Theme::CARD_PRIMARY_ACTION_MODES`, `Theme::listCardPrimaryActionMode()`). Precedence:

1. host `never`: no copy at all, whatever the page or the kit sets;
2. `ListPage` / `DashboardPage::$cardPrimaryAction` (true / false; kits pass their own default here);
3. the host `on` / `off`;
4. otherwise no copy.

Under `never` (`Theme::listCardPrimaryActionNever()`) `nowo_ui_card_primary_actions()` returns `[]` for a `ListPage`,
a `DashboardPage` (its `primaryCard` included) and a `PageHeader`; the `card` partial drops `primary_actions`; the list
scaffold's `nowo_ui_list_card_header` prints nothing; the `action` partial renders nothing with `card_copy: true`
(a template looping over `header.cardPrimaryActions()` itself). So no `<testid>-card` is left. The page-header action
(`Action::$cardPrimary` stays in `PageHeader::$actions`) and an empty state's own button are unchanged.
A Confirm on the action keeps one dialog: the copy prints only its toggle (shared confirm mode: its own hidden form).
The header renders the dialog; if a host overrides the page header and skips `page.header.actions`, the copy renders the
per-action dialog itself, once per request (shared confirm mode: the header must still render the shared dialog).

A card that wants a header for `actions` / `toolbar` **without a title** (not only for `primary_actions`) passes
`actions_header: true` to the `card` partial (default `false`: a card without a title stays headerless).
The `table` partial takes `card_header_html` (pre-rendered, printed first inside `table_wrap`) for pages that draw their own
list card.

### Confirm

`page/confirm.html.twig` · `page: ConfirmPage` (`header`, `confirm: Confirm`, `action: Action` (non-GET),
`cancelHref`). Full-page fallback of the confirm dialog (no JS): cancel link + POST form (CSRF `FormView` or token).
No data blocks. The page root is a `<section>` with the **`confirm_page`** slot (`nowo-ui-confirm-page`) and the
`card` slot — never the dialog root slot `confirm`, so host dialog CSS (e.g. `.confirm-dialog:not([open]) { display:
none }` on `theme.classes.confirm`) and UiKit's own `<dialog>` box rules cannot hide or reshape the page. Same
internal slots as the dialog: `confirm_title`, `confirm_message`, `confirm_expect` (type-to-confirm wrapper),
`confirm_expect_label` (semantic + host classes) and `confirm_panel` / `confirm_header` / `confirm_body` /
`confirm_footer` (host classes on the page's `card_body` panel, `<header>`, message wrapper and `form_actions` row).
`Confirm::messageInHeader` (or `theme.confirm_message_in_header`) moves the message under the title, as in the
dialog.

### Wizard

`page/wizard.html.twig` · `page: WizardPage` (`header`, `steps: list<WizardStep>`, `current`, `form`, `backHref`,
`nextLabel`, `backLabel`). Steps indicator (`wizard_steps`, `wizard_step`, `wizard_step_active`; done steps link to
their `href`), "Step n of m", one card with the current step.

| Data block | Default | Context |
| --- | --- | --- |
| `nowo_ui_wizard_step` | `page.form` child loop + back link + next button | `step` (current `WizardStep`), `page` |

### Auth

`page/auth.html.twig` · `page: AuthPage` (`title`, `form`, `intro`, `brand`, `error`, `submitLabel`, `links:
list<Link>`, 2.3: `formThemes`, `formAttributes`, `documentTitle`, `rootErrors`) on the **guest** layout; panel in the `auth_panel`
slot (centred, at most `--nowo-ui-auth-panel-width` 28rem, full-width fields), footer `auth_footer`, link list
`auth_links`. 2.3: the root form errors (`form_errors(form)`: CSRF, global errors) render right after `<form>` in the
`form_errors` slot (`role="alert"`, only with errors) — a bundle that prints `form_errors(form)` itself drops that call
or skips the scaffold's: `rootErrors: false`, or `{% set nowo_ui_auth_root_errors = false %}` in its template extending
`page/auth`. Every form function lives in `page/_auth_form.html.twig`, included only with a form: an
`AuthPage` without `form` renders without symfony/form. 2.44: `nowo_ui_kit.auth_panel.brand: none`, or the variable
`nowo_ui_auth_brand = 'none'` (render variable, template extending `page/auth`, or the guest layout), leaves the panel
brand region out ([USAGE](USAGE.md#auth-panel-brand-244)).

| Data block | Default | Context |
| --- | --- | --- |
| `nowo_ui_auth_brand` *(2.44)* | the panel brand region (appearance lockup, else `page.brand`; nothing with `auth_panel.brand: none` / `nowo_ui_auth_brand = 'none'`) | `page` |
| `nowo_ui_auth_body` *(2.3)* | the form region: root errors, `nowo_ui_auth_fields`, `nowo_ui_auth_actions` (nothing without `page.form`) | `form`, `page` |
| `nowo_ui_auth_fields` | child loop of `page.form` | `form`, `page` |
| `nowo_ui_auth_actions` | submit button (`page.submitLabel`) | `form`, `page` |
| `nowo_ui_auth_after_form` *(2.3)* | empty — after the form, inside the panel body (passkey button, "or" divider) | `form`, `page` |
| `nowo_ui_auth_footer` | `page.links` | `page` |

## View models

All `final readonly` under `Nowo\UiKitBundle\View\`, no services (worker safe). `Label|string` fields take a
`Label(key, domain = 'messages', params = [])` that the scaffolds translate (REQ-I18N-003: pass the bundle domain),
or a plain string printed escaped. Never pre-render HTML into a view model.

| Class | Constructor |
| --- | --- |
| `Label` | `(key, domain = 'messages', params = [])`, `Label::kit(key)` (UiKit domain), `withParams()` |
| `PageHeader` | `(title, intro = null, actions = [], breadcrumbs = [], breadcrumbCollection = null, tabs = null, breadcrumbsMode = 'auto', back = null, status = null, actionsLayout = 'toolbar')`, `withActions(actions)`, `withTabs(tabs)`; 2.21: `status` (`PageStatus`), `actionsLayout` (`toolbar` \| `split`), `withStatus()`, `withSplitActions(split = true)`, `splitActions()` |
| `PageStatus` *(2.21)* | `(label, tone = 'neutral', title = null)` — tone `success` \| `danger` \| `warning` \| `neutral` \| `info` |
| `HeaderActions` *(2.21)* | `(primary = null, icons = [], more = [])`, `HeaderActions::split(actions)` (display `icon` → `icons`; first other `primary` → `primary`; the rest → `more`, danger last; hidden dropped), `isEmpty()`, `confirmActions()` |
| `Stat` *(2.21)* | `(label, value, hint = null, tone = 'neutral', href = null)` — tone `neutral` \| `success` \| `warning` \| `danger` \| `info` |
| `AreaNav` / `AreaNavItem` *(2.1)* | `(items = [], label = null, attributes = [])`, `isEmpty()`, `active()`, `withActive(href)` / `(label, href, active = false, attributes = [])`, `withActive(bool)` — see [Area navigation](#area-navigation) |
| `Action` | `(kind = 'custom', label = null, href = null, route = null, params = [], method = 'GET', csrfToken = null, confirm = null, icon = null, variant = null, attributes = [], form = null, csrfField = '_token', modalId = null, disabled = false, visible = true, display = null, confirmScope = null, fallbackHref = null)`; factories `create()`, `edit()`, `view()`, `delete()`, `route()`; `isPost()`, `resolvedVariant()`, `confirmId()`, `confirmKey()`, `withConfirmScope()`, `toArray()`; 2.21: `withDisplay(display, icon = null)`, `asIcon(icon = null)` |
| `Confirm` | `(title, message = null, confirmLabel = null, variant = 'danger', cancelLabel = null, id = null, expectedValue = null, expectedLabel = null, messageInHeader = null)`, `Confirm::delete(message = null)`, `expectedPattern()` |
| `Crumb` | `(label, href = null)` |
| `Link` | `(label, href, attributes = [])` |
| `Pagination` | `(page, perPage, total, totalPages = null, route = null, query = [], routeParams = null, pageParam = 'page', perPageParam = 'per_page')`; `fromArray()`, `fromPagerfanta()`, `fromKnp()` (duck typed); 2.4: `fromTotal(total, page, perPage, allowedPerPage = [10, 25, 50, 100], defaultPerPage = null, route, query, …)` (clamps page to 1..totalPages, an unknown per-page falls back to 25 or the first allowed value — same results as the apps' `PagePagination::fromTotal()`), `fromRequest(request, total, defaultPerPage = 25, allowedPerPage, route, pageParam, perPageParam)`, `offset()` / `limit()` (also `$pagination['offset']` / `['limit']`), `allowedPerPage` (per-page links with `per_page_selector: true` on the pagination partial); 2.6: `variant` (`full` \| `compact`: previous / "Page n of m" / next + per-page select, partial `pagination_compact`), `withVariant()`, `isCompact()`; `from()`, `to()`, `hasPrevious()`, `hasNext()`, `toArray()` — the **only** pagination shape |
| `Column` | `(key, label = null, sortable = false, align = 'start', class = null, required = false, priority = null, sortKey = null, sortFirst = 'asc', sortType = null, sortValueKey = null)` — `priority` 1–3 for responsive tables; 2.20: `sortKey` (whitelisted key the header sends, default `key`; a `sortKey` makes the column sortable), `sortFirst` (first-click direction), `sortType` (`number` \| `date` \| `text`) and `sortValueKey` (row key printed as `data-sort-value`) for client-side tables; `isSortable()`, `sortField()` |
| `Listing\SortRequest` *(2.20)* | `(field = null, direction = 'asc', fields = [], sortParam = 'sort', directionParam = 'dir', pageParam = 'page')`; `fromRequest(request, fields, defaultField, defaultDirection, …)` / `fromQuery()` (whitelist `key => first-click direction`; unknown key → default, unknown direction → first-click one), `fieldsOf(columns)`, `isActive()`, `nextDirection()`, `query()`, `linkQuery(field, query)` (next sort, page dropped), `withPageParam()`, `sortRows(rows, extractors)` |
| `FilterField` | `(name, placeholder = null, width = null, class = null, rowClass = null, attributes = [], rowAttributes = [], more = false, pager = false, several = null, label = null)` — `width`: `xs`, `sm`, `md`, `lg`, `full`; 2.72 `more`: under the "More filters" fold; `pager`: compact, first in the actions group (not both); 2.96 with names inside the fields: `several` (closed text of a one-line field with more than one value, `%count%`), `label` (a shorter name to draw) |
| `EmptyState` | `(title = null, message = null, action = null)` |
| `DetailItem` / `DetailSection` | `(label, value, href = null, badge = null)` / `(title = null, items = [], id = null, layout = 'list')` — 2.21 `layout: 'facts'` |
| `KpiTile` | `(label, value, hint = null, href = null, variant = 'neutral', linkTile = false)` |
| `SettingsSection` | `(id, label, href = null, form = null, intro = null, submitLabel = null, formThemes = [], actions = [], icon = null, rootErrors = true)` — 2.81: `rootErrors` (false: no root form errors box); `formThemes` (2.1) applied to `form` with `form_theme` before the `nowo_ui_settings_section` block |
| `WizardStep` | `(id, label, href = null)` |
| `ListPage` | `(header, columns = [], rows = [], filters = null, rowActions = [] \| callable(row, key), pagination = null, empty = null, filtersClearHref = null, sort = null, direction = 'asc', caption = null, bundle = null, layout = null, attributes = [], actionsLabel = null, actionsLabelVisible = false, filterFields = [], filtersSubmit = null, filtersClear = null, filterActions = [], responsive = 'cards', filtersDisplay = null, headerActionsInFilters = null, actionsAlign = 'end', actionsPosition = 'end', captionVisible = true, sorting = null, clientSort = false, filtersFold = null, filtersFoldKey = null, filtersGrid = null, rowAttributes = null, filtersMore = [], filtersMoreOpen = null, filtersNames = null)`; 2.96 `filtersNames` (`above` / `inside`, null = the host's `theme.pages.list.filters.names`); 2.72 `filtersMore` (child names folded under "More filters", merged with `FilterField::more`), `filtersMoreOpen` (null = open while one of them is set), `isFilterMore(name)` / `isFilterPager(name)`; `rowActions(row, key)`, `confirmDialogs(actions)`, `nextDirection(column)`; 2.20: `sorting` (`Listing\SortRequest`; header links keep the query and drop the pagination's page parameter) replaces `sort` / `direction`; `clientSort` sorts a list without pages in the browser |
| `ShowPage` | `(header, sections = [], meta = [], bundle = null, layout = null, attributes = [], stats = [])` — 2.21 `stats` |
| `FormPage` | `(header, form, submitLabel = null, cancelHref = null, cancelLabel = null, secondaryActions = [], deleteAction = null, bundle = null, layout = null, attributes = [], secondaryActionsInHeader = true, dangerZoneTitle = null, dangerZoneIntro = null, formThemes = [], formTag = true, formAttributes = [], rootErrors = true)` — 2.81: `rootErrors` (false: no root form errors box above the fields; the bundle prints them); `formAttributes` (2.3): extra `<form>` attributes (`novalidate`, `data-turbo`…; `class` appended to the `form` slot, no `on*`); `formThemes` (2.1): form theme templates (e.g. the bundle's FormKit theme) applied to `form` with `form_theme` before it renders, so the bundle does not override `nowo_ui_content` |
| `SettingsPage` | `(header, sections = [], current = null, bundle = null, layout = null, attributes = [])` |
| `DashboardPage` | `(header, kpis = [], bundle = null, layout = null, attributes = [])` |
| `ConfirmPage` | `(header, confirm, action (non-GET), cancelHref = null, bundle = null, layout = null, attributes = [])` |
| `WizardPage` | `(header, steps, current, form = null, backHref = null, nextLabel = null, backLabel = null, bundle = null, layout = null, attributes = [], guest = false, rootErrors = true)` — 2.81: `rootErrors` (false: no root form errors box above the step fields) |
| `AuthPage` | `(title, form = null, intro = null, brand = null, error = null, submitLabel = null, links = [], bundle = null, layout = null, attributes = [], scripts = true, formThemes = [], formAttributes = [], documentTitle = null, rootErrors = true)` — 2.3: `rootErrors` (false: no root form errors box, the bundle prints them), `formThemes` (`form_theme` on `form`), `formAttributes` (extra `<form>` attributes, `class` appended), `documentTitle` (`<title>`, default `title`) |

`bundle` selects the per-bundle theme exception (`theme.bundles.<bundle>`); `layout` is the bundle's
`web_ui.layout_template` override (null = `nowo_ui_layout.admin`, `.guest` for `AuthPage`); `attributes` (no `on*`)
are printed on the scaffold root next to `data-nowo-ui-page` — e.g. `['data-testid' => 'orders-list']`.
`Pagination` and `Action` implement `ArrayAccess` (read-only) with their 1.x snake_case keys (`per_page`,
`total_pages`, `csrf_token`, `confirm_id`, `modal_id`, `attr`…), so templates written for the 1.x hashes read them
from the objects too.

`Action` kinds: `create`, `edit`, `delete`, `view`, `export`, `import`, `custom`, `copy`, `save`, `cancel`, `restore`,
`share`, `config`, `filter`, `prev`, `next`, `close`, `extend`, `revoke`, `refresh`, `archive`, `pause`, `resume`, `download`,
`send`, `sign_in`, `sign_out`, `reset`, `mark_done`, `mark_all_done`, `move`, `enable`, `disable`, `hide`, `run`, `retry`, `stop`; variants `primary`, `secondary`, `danger`, `neutral`, `outline`,
`link` — `resolvedVariant()`: explicit, else `danger` (delete), `primary` (create / save), `neutral` (any other kind;
painted like secondary, toolbar `btn_secondary`); a host's `nowo_ui_kit.action_variants` goes before those defaults in the
templates.
Non-GET actions render a POST form through `form_start` / `form_end` (REQ-TWIG-005): the CSRF-only `FormView` in
`form`, else (2.18) a nameless CSRF-only form that UiKit builds from `csrfToken` / `csrfField` (`Form\ActionCsrfType`,
Twig `nowo_ui_action_form(action)`; same `_token` name and value). Without symfony/form the 2.17 raw form is a
deprecated fallback (removed in 3.0). A `FormView` action prints the hidden leaf fields of its form (the CSRF token) on **every** render, whatever their rendered flag
(other children render through `form_end`, first render only): the scaffolds pre-render the 1.x `toolbar` before a
host `page_header` override renders `actions` again, and one CSRF `FormView` may back every row. An action with a
`Confirm` renders a toggle button + UiKit confirm `<dialog>` (`nowo-ui-confirm.js`) — never an inline `confirm()`.
**No-JS fallback (2.1):** `Action::$fallbackHref` (usually the URL of a `page/confirm` page for the same action) prints
`<noscript><a class="… nowo-ui-action__fallback" href="…">` next to the toggle, in toolbars and row actions (not for
disabled actions; row and icon-only links keep `title` / `aria-label`). Exposed to 1.x overrides as `fallback_href`.
The dialog buttons read the theme slots `btn_secondary` (cancel) and `btn_<variant>` (confirm), so host classes and
`framework_defaults: false` apply to them like to any toolbar button.

**Type-to-confirm.** `new Confirm(…, expectedValue: 'acme-prod')` adds a text input (slot `input`; prompt
`confirm.type_to_confirm` "Type %value% to confirm", or `expectedLabel` — a `Label` receives `%value%`) and renders
the confirm button `disabled` with `data-nowo-confirm-submit`; `nowo-ui-confirm.js` enables it only while the input
holds exactly the value, and clears + focuses the input each time the dialog opens. The input also carries `required`
and an escaped `pattern` and joins the POST form through `form="…"`, so the full-page `ConfirmPage` enforces the
value without JavaScript. CSP-safe: data attributes only. The label + input wrapper is the `confirm_expect` slot
(`nowo-ui-confirm__expect`).

**Message placement.** The message renders in the body (`confirm_body` > `confirm_message`) by default. Hosts whose
dialog header is title + message set `theme.confirm_message_in_header: true` (or a bundle sets
`new Confirm(…, messageInHeader: true)`, which wins either way): the `<p class="nowo-ui-confirm__message">` then sits in
the header under the title and the body wrapper is omitted. A 1.x `body` (HTML) passed to the `confirm` partial
stays in the body; it is wrapped in a `<div>` carrying the `confirm_message` slot classes / attributes only when the
theme sets them (1.x markup unchanged with an empty theme).

**Display modes.** `Action::display` — `icon` (icon only: the label stays as a visually-hidden span plus
`aria-label` / `title`), `text` (label only) or `icon_text` — applies in every context. Without it, toolbar / header
/ card / filter buttons show icon + label when `icon` is set (else the label), and row actions follow
`nowo_ui_kit.row_actions_display`. The `action` partial also takes a `display` context option for toolbar context
(`ListPage::filtersDisplay` uses it for the apply / clear / extra filter buttons). Icon-only toolbar buttons get the
`btn_icon` slot (`nowo-ui-btn--icon`, square padding) and fall back to the kind icon when `icon` is null.

**Confirm dialog ids.** An explicit `Confirm::$id` is used as is. Otherwise `Action::confirmId()` is
`nowo-ui-confirm-` + a hash of `confirmKey()` — kind, method, target (`href` / `route` + `params`), CSRF token (also
from a `FormView`), `disabled` and the whole `Confirm` (title, message, labels, variant, expected value) — and of
`confirmScope`. The list scaffold scopes every row action by its row key (`ListPage::rowActions()` returns
`withConfirmScope(key)` copies), so rows that share a target or a static action list never share a dialog id, and
renders the dialogs once after the table through `ListPage::confirmDialogs()`: one dialog per id (the same action and
Confirm repeated renders once); two actions with the **same explicit id but different content** throw a
`LogicException` (they would print duplicate DOM ids) — give each its own id or omit it.

**One shared confirm dialog per table (2.68, opt-in).** Per-row dialogs cost a whole dialog (title, message, POST form
and CSRF) per row, on every page view, opened or not. With **`nowo_ui_kit.table_confirm: shared`** (or the `table`
partial option `confirm_shared: true`) the table prints **one** dialog (partial `confirm_shared`, id
`confirm_shared_id`, default `nowo-ui-table-confirm`) and each row prints only its toggle and a hidden POST form
(target + CSRF, id `<confirmId>-form-<content key>-<row>`, its own submit disabled). The toggle carries the dialog content as `data-nowo-confirm-*`
attributes (title, message and where it goes, confirm / cancel labels, variant, size, type-to-confirm value, pattern and
label); `nowo-ui-confirm.js` fills the dialog with `textContent` when it opens, shows the confirm button of the
variant and binds it to the row form with `form="…"`. Same accessible structure as the per-row dialog (native modal,
`aria-labelledby` on the filled title, ×, Cancel first and focused for a danger action, type-to-confirm locks the
button, focus back to the row toggle). Without JavaScript nothing changes: the toggle is a `type="button"` that needs
the kit runtime in both modes, and `Action::fallbackHref` keeps its `<noscript>` link to the confirmation page. A list
page of 50 rows with an edit and a delete action each: 50 dialogs → 1, 173,777 → 130,471 bytes (the confirm cost of a
row drops from about 1.4 kB to 0.5 kB: its toggle attributes and hidden form). Needs the kit
`action` / `row_actions` / `menu` partials (a theme override of `action` must handle `confirm_shared`). The per-row
mode stays the default in 2.x and is **deprecated**: `shared` becomes the default in 3.0.

**Menus and row actions outside the table (2.70).** Row kebabs rendered by a host loop (`row_actions` with `menu`,
the `menu` partial, or `action`) print one dialog per Confirm action by default. `confirm_shared: true` (group
`nowo-ui-menu-confirm`), `confirm_shared: '<id>'` or `confirm_group: '<id>'` make every Confirm action of the group open
ONE `confirm_shared` dialog: the first menu of the group renders it (after the menu root, outside its `<details>` /
popover panel, which would hide it), once per request and id (`nowo_ui_confirm_shared_once()`, ids kept on the main
request), and each row keeps its toggle and a hidden POST form with its own CSRF token, id
`<confirmId>-form-<10 chars of confirmKey>-<row>` (`confirm_row`, default 0; pass `loop.index` when two rows may hold
identical actions). With `nowo_ui_kit.table_confirm: shared` menus and row actions follow it by default (not with
`confirm_external`); `confirm_shared: false` opts out. The dialog's runtime follows `nowo_ui_kit.dialogs.runtime` /
`runtime` ([USAGE](USAGE.md#stimulus-runtime-270)).

**Row actions per variant.** In row context an action keeps the `ui.action` classes (slot `action`) and adds the
host classes of `action_primary`, `action_secondary`, `action_danger` or `action_neutral` for its resolved variant
(`delete` → danger, `create` / `save` → primary, otherwise neutral, or the explicit `variant` — so an explicit
`secondary` can be styled apart from the neutral default), so a delete looks dangerous on stacks
whose defaults carry no palette (Tailwind): `theme.classes.action_danger: 'text-red-700 border-red-300'`. The same
applies to 1.x row-action hashes. These slots have no framework defaults; the `action` slot's `framework_defaults`
still governs the `ui.action` classes.

## Partials

New in 2.0: `_action` (one `Action`: link, modal trigger, POST form, confirm `<dialog>`), `_action_post`,
`_breadcrumbs`. Upgraded (1.x inputs unchanged): `_card` (`card`, `card_header`, `card_body`, `card_footer`, `cards`
slots; `Label` title / intro, `actions`, `id`, `attr`, `cards` grid), `_pagination` (`Pagination`), `_page_header` (`header`),
`_row_actions` (`Action` objects), `_confirm` (`confirm`, `action`), `_empty` (`empty`), `_toasts` / `_flashes`
(`trans_domain`, slot hooks), `_shell` / `_burger` (`root_class`, `label_attr_names`, `attr`, `header_class`,
`main_class`, `burger_*`). All accept `bundle`. Bundles include them through `nowo_ui_partial('<name>')` so a host
override applies everywhere — never a local copy. Names: [`THEME_SLOTS.md#partials`](THEME_SLOTS.md#partials).

New in 2.4 (all opt-in, defaults unchanged):

- **Popover menus.** `popover: true` on the `menu` partial, on `_kebab` and (with `menu: true`) on `row_actions` — or
  `nowo_ui_kit.theme.popover_menus: true` for every menu — renders the panel as a native `[popover]` opened by a
  `<button popovertarget>`: it lives in the browser top layer, so a table scroller (`overflow: auto`) or a card never
  clips it. `nowo-ui-popover.js` (in the `scripts` partial) places it under the toggle, end edges aligned, flipped
  above when there is no room below and kept inside the viewport; keeps `aria-expanded` in sync; closes it on scroll
  / resize and after an item is chosen; and Escape closes the menu before a surrounding `<dialog>` (a confirm dialog
  opened from the menu still closes first). Without the script the browser still opens / light-dismisses it.
  `row_actions` with `menu: true` (toggle `menu_label`) puts the actions in one overflow menu: `View\Action`s keep
  their POST / confirm behaviour, 1.x hashes become GET links.
- **Segmented control.** The `segmented` partial: two options backed by one checkbox, shown as a radio group
  (`options`, `field` FormView or `name` / `checked`, `label` / `labelled_by`, `input_attr` for a Live Component
  `data-model`). `nowo-ui-segmented.js` syncs the checkbox (bubbling `change`) on click, arrow keys, Home / End.
  Slots `segmented`, `segmented_option`.
- **Pagination from a total.** `Pagination::fromTotal()` / `fromRequest()` clamp the page and per-page and give the
  query `offset()` / `limit()`; `per_page_selector: true` (or `per_page_choices: [...]`) on the pagination partial
  links the per-page values.

```twig
{{ include(nowo_ui_partial('row_actions', bundle), {actions: actions, menu: true, popover: true}, false) }}
{{ include(nowo_ui_partial('segmented', bundle), {field: form.involved, labelled_by: 'scope-label', options: [
    {label: 'All issues', checked: false}, {label: 'Involved only', checked: true},
], input_attr: {'data-model': 'on(change)|involved'}}, false) }}
```

```php
$pagination = Pagination::fromRequest($request, $repository->count($criteria));
$rows = $repository->findBy($criteria, ['id' => 'DESC'], $pagination->limit(), $pagination->offset());
```

**Kit templates (2.6).** Hosts delete their copies of the shared chrome: `@NowoUiKit/error/status.html.twig` on
`@NowoUiKit/error/layout.html.twig` (every HTTP error code; `nowo_ui_kit.error_pages`), the `confirm_dialog` partial
(Stimulus `confirm-dialog` wrapper, blocks `trigger` / `form`), the signed-in app shell (`app_shell_open` /
`app_shell_close` / `app_shell` / `app_shell_burger`, `nowo_ui_kit.shell`) and the compact pagination
(`Pagination::$variant`, partial `pagination_compact`, `js/nowo-ui-autosubmit.js`). See
[USAGE](USAGE.md#kit-templates-26) and [UPGRADING](UPGRADING.md#to-260).

**Locale tabs (2.5).** Per-locale form fields (one value per language) use the `locale_tabs` partial — one panel per
locale behind a WAI-ARIA tab list, stacked fieldsets without JavaScript, error / required / default markers with
screen-reader text, keyboard, browser validation opening the hidden panel, `nowo-ui:tabs:change` for editors, Live
Component safe (slots `locale_tabs_nav`, `tab`, `tab_active`, `tab_panel`). Bundles do not ship their own locale tab markup;
with FormKit they set the `locale_tabs` option or use `TranslatableMapType`, which render through this partial. See
[USAGE](USAGE.md#locale-tabs-25).

```twig
{{ include(nowo_ui_partial('locale_tabs', bundle), {id: 'item-i18n', panels: panels, default_locale: 'es', required_locales: ['es'], bundle: bundle}, false) }}
```

### Form actions order (2.66)

Two anatomies (2.66.1, owner decision 2026-11-22):

- **Page form rows** follow `nowo_ui_kit.theme.form_actions_order`: `primary_first` (the default, the 2.65 order: the
  primary, the secondary actions, then Cancel) or `cancel_first` (opt-in: Cancel, the secondary actions, then the
  primary last, on the right). 2.66.0 defaulted to `cancel_first`; 2.66.1 reverts that default.
- **Dialog, confirm and wizard rows** keep **Cancel / Back first, the primary last**: the `dialog` / `confirm_dialog`
  footers, a dialog form fragment (Cancel closes the dialog), the full-page confirm and the wizard (*Back*, *Next*).

With `primary_first` and no override of the `form_actions` partial, the form scaffold prints the 2.65 row; otherwise it
renders the row through the `form_actions` partial. A bundle form that writes its own row (a dialog fragment, a setup
step) includes the same partial instead of hand-written buttons:

```twig
{# full page: Cancel is a link; the row follows theme.form_actions_order #}
{{ include(nowo_ui_partial('form_actions', bundle), {submit_label: 'import.submit'|trans({}, 'NowoXBundle'), cancel_href: path('x_index'), bundle: bundle}, false) }}
{# dialog fragment: Cancel closes the UiKit dialog ([data-nowo-ui-dialog-close]): always Cancel first #}
{{ include(nowo_ui_partial('form_actions', bundle), {submit_label: label, cancel_dialog: true, submit_attrs: {'data-testid': 'x-import-submit'}, bundle: bundle}, false) }}
```

Options: `submit_label`, `submit_attrs`, `submit` (false = no submit button), `cancel_href` (link) or `cancel_dialog`
(`type="button"` closing the dialog), `cancel_label`, `cancel_attrs`, `extra_actions` (trusted HTML between Cancel and
the primary), `order` (`cancel_first` / `primary_first`; default `cancel_first` for a dialog row — `cancel_dialog`, or
`data-nowo-ui-dialog-close` in `cancel_attrs` on a `cancel_href` link — else `theme.form_actions_order`), `bundle`,
`nowo_ui_page_type`. Cancel carries `data-nowo-ui-form-cancel`, the row `data-nowo-ui-form-actions="<order>"`.

- **Focus order = DOM order.** The partial prints the controls in the visual order; never reorder them with CSS
  (`order`, `flex-direction: row-reverse`): keyboard and screen reader users would meet them in another order (WCAG
  2.4.3). Cancel is a link or a `type="button"` button — never a submit button — so Enter in a field still submits the
  primary (implicit submission takes the first submit button).
- **Narrow screens.** The row is a wrapping flex row (`form_actions` slot): on a phone the two buttons share one row,
  the primary at its end; when the labels do not fit, the primary wraps below Cancel, still last, nearest the thumb.
- **Opt-in.** `nowo_ui_kit.theme.form_actions_order: cancel_first` puts Cancel first in the page forms too (the form
  scaffold and the partial default). The confirm page, the wizard and the dialogs always put Cancel / Back first.
- **Contract test.** `PageContractTestCase::formActionsOrderChecked()` (opt-in) runs `assertFormActionsOrder()` on
  every page: page form rows in the configured order (`formActionsOrder()`, the stub theme's option, default null =
  the UiKit default `primary_first`; return `cancel_first` to test a cancel-first host), dialog / confirm / wizard
  rows Cancel first (`RenderedPage::formActionsRowAnatomies()`). `assertFormActionsCancelFirst()` stays for rows that
  are always Cancel first. Do not hard-code Cancel first for page forms in bundle tests.

## Template contract

What a host override or a bundle data block can rely on. Changing any of it is a breaking change documented under
"Template contract" in [`UPGRADING.md`](UPGRADING.md).

**Every include goes through `nowo_ui_partial()`.** Scaffolds and partials resolve each other through the theme
(`page_header`, `breadcrumbs`, `action`, `confirm`, `row_actions`, `pagination`, `empty`, `list_filters`,
`detail_list`, `section_form`, `wizard_form`, `tabs`, `card`), so one `theme.partials` entry replaces a partial on
every page, including inside other partials. Only `_action_post`, `_action_post_legacy`, `_action_form_view`, `_action_inner` and the
scaffold macros (`page/_scaffold`) are internal.

**1.x shapes next to the view models.** Host overrides of the partials hosts commonly fork keep working unchanged:

| Partial | 1.x input passed by the scaffolds | 2.0 input passed too |
| --- | --- | --- |
| `page_header` | `title`, `intro` (translated strings), `toolbar` (the header actions — and FormPage secondary actions — pre-rendered through the `action` partial) | `header` (`PageHeader`), `actions` (`list<Action>` of the toolbar), `header_actions_rendered: true` |
| `pagination` | `pagination` = `Pagination::toArray()` (`page`, `per_page`, `total`, `total_pages`, `route`, `query`, `route_params`, `page_param`, `per_page_param`), `item_count`, and the top-level `route` (`Pagination::route`, else the current route), `route_params` (`Pagination::routeParams`, else the current ones) and `query` (current request query without the page / per-page parameters, merged with `Pagination::query`) — so an untouched 1.x override keeps filters and sort across pages | `pagination_model` (`Pagination`), `page_param`, `per_page_param` |
| `row_actions` | `actions` = 1.x hashes: `kind`, `label` (translated), `href` (route resolved), `method` (`POST` for any non-GET), `csrf_token` / `csrf_field` (also taken from a CSRF `FormView`), `confirm_id`, `icon`, `variant`, `attr`, `modal_id`, `disabled`, `visible` | each hash's `view` (`Action`); `confirm_external: true` |
| `empty` | `message` (translated) | `empty` (`EmptyState`) |
| `flashes` / `toasts` | `bundle` only (flashes from `app.flashes`) | — |

The list scaffold renders the confirm `<dialog>` of every row action with a `Confirm` **once, after the table**
(region `confirms`, through the `confirm` partial), so a 1.x `_row_actions` override that prints a toggle for
`confirm_id` (`data-nowo-confirm-open data-nowo-confirm-target="…"`) opens it. Limits of the 1.x hashes: methods
other than GET / POST lose their `_method` spoofing (an override that needs it reads `view.method`), and the label
of an icon-only action is the visible text the override chooses to print.

### Dialogs

The **`dialog` partial** (2.1, `nowo_ui_partial('dialog', bundle)`) is a framework-free native `<dialog>`: header
(title + close button), body, optional footer; slots `dialog`, `dialog_header`, `dialog_title`, `dialog_body`,
`dialog_footer`; inputs `id`, `title`, `body`, `footer`, `size` (`md`/`wide`; 2.1 `sm`/`lg`/`xl` map onto them), `status`, `body_muted`, `dismissible`,
`backdrop_close`, `close_label`, `attr`. Any element with `data-nowo-ui-dialog-open="<id>"` opens it
(`js/nowo-ui-dialog.js`, loaded by the UiKit document layout — host layouts add it to their script list);
`[data-nowo-ui-dialog-close]`, Escape, `<form method="dialog">` and a backdrop click close it, and focus returns to
the opener. Page-contract bundles should use it instead of `modal_shell`, which keeps its Bootstrap-JS structure for
BC (its structure classes are a documented contract-test exception, `FrameworkClasses::MODAL_SHELL`). Confirmations
keep the `confirm` contract (`View\Confirm`).

```twig
<button type="button" class="{{ nowo_ui_class('btn_secondary', bundle) }}" data-nowo-ui-dialog-open="payload-42">Payload</button>
{{ include(nowo_ui_partial('dialog', bundle), {id: 'payload-42', title: 'Payload', size: 'lg', body: payload_html, bundle: bundle}) }}
```

**Dialog content on demand (2.68).** A page never renders the body or form of a dialog it has not opened. The opener is
a link to the dialog's own page (it works without JavaScript); the dialog fetches that page's fragment when it opens
(`remote_form_dialog`, `X-Nowo-Dialog: 1`), posts inside it and answers a `422` in place. `confirm_dialog` does it with
`dialog_src: path(…)` ([USAGE](USAGE.md#confirm-dialog)); the `dialog` partial with an opener carrying
`data-nowo-ui-dialog-src` (read-only content) or `nowo_ui_remote_form_opener()` (a form). A bare yes / no confirmation
can stay attribute-built (`data-nowo-confirm`).

#### Dialog sizes and anatomy (2.29)

**Rule for every kit dialog** (owner rule, symfony-beacon `docs/identity/UI-PATTERNS.md` §16; height: dialog rule v2,
owner decision D-20261105-54, UiKit 2.31): TaskBoard, Yopass, UptimeMonitor, Wiki, Vault and any new kit follow it; a
dialog that cannot is a bug of that kit.

1. **Two sizes only**, from shared tokens a host sets once ([THEMING](THEMING.md#dialog-sizes-229)); never a width,
   height or padding of your own:

   | Size | Width | Height cap | For |
   |------|-------|------------|-----|
   | medium (default) | `var(--nowo-dialog-width-md, min(40rem, 100vw - 2rem))` | `min(var(--nowo-dialog-height-md, min(36rem, 100dvh - 2rem)), 100dvh - 2rem)` | forms, choosers, steps, confirmations |
   | wide | `var(--nowo-dialog-width-wide, min(56rem, 100vw - 2rem))` | `min(var(--nowo-dialog-height-wide, min(52rem, 100dvh - 2rem)), 100dvh - 2rem)` | tables, two-column forms, guides, a form page loaded in a dialog |

   The width is the size's. **The height follows the content** (2.31): `height: fit-content` with the size's height
   as `max-height`, so a short chooser has no empty area and a long form scrolls its body while the header and the
   footer stay in view. A kit never sets a fixed height of its own. `nowo_ui_kit.theme.dialog.height: size` (or
   `--nowo-ui-dialog-fill: 1`) restores the 2.29 / 2.30 rule — width **and** height the size's for a dialog with a
   field, list, table or `<details>`; a plain yes / no confirmation keeps its natural height in both modes. Exception
   (2.29.1, audit FK-I3): a `View\Confirm` row-action confirmation with its type-to-confirm input is still a
   confirmation, not a form, and keeps its natural height at the medium width for every `size` (`lg` was 40rem in 2.2,
   the medium width now); a confirmation that needs more fields is a form dialog (`dialog` / `confirm_dialog` with
   `anatomy: true`). At 390 px the
   dialog is the screen width minus the 16 px gutters and never scrolls sideways.
2. **Header**: the title (`<h2>`, referenced by `aria-labelledby`), a status badge inline next to it when the object
   has a status, and the close button `×` with an `aria-label`.
3. **Body**: the only part that scrolls.
4. **Footer**: outside the body, always visible. Exactly one primary, on the right (last in the DOM); Cancel / Close
   beside it as secondary; a destructive confirmation uses the danger primary. A form in the body is bound to its
   submit in the footer with `form="<form id>"` — the actions never live inside the scrolling form.
5. **Behaviour**: native `<dialog>` opened with `showModal()`; focus moves in, Tab cycles inside, Escape and Cancel
   close it and focus returns to the opener (the UiKit runtimes do this).

**`View\Confirm` confirmations** (partial `confirm`, 2.31) follow the same anatomy with their own classes: header
(`nowo-ui-confirm__header`: title, ×), body (`__body`: message; `__expect`, the type-to-confirm input, right under
it), footer (`__footer`: Cancel, then the confirm button posting the CSRF form — solid danger when destructive); medium
width, height = content, tinted header and footer. No override needed.

**Use the UiKit partials** (preferred). The `dialog` partial (`size: 'md' | 'wide'`, `status`, `footer`):

```twig
{% set _footer %}
    <button type="button" class="{{ nowo_ui_class('btn_secondary', bundle) }}" data-nowo-ui-dialog-close>{{ 'action.cancel'|trans({}, 'NowoUiKitBundle') }}</button>
    <button type="submit" form="monitor-form" class="{{ nowo_ui_class('btn_primary', bundle) }}">{{ 'action.save'|trans({}, 'NowoUiKitBundle') }}</button>
{% endset %}
{{ include(nowo_ui_partial('dialog', bundle), {
    id: 'monitor-dialog', title: 'Edit monitor', size: 'wide', status: {label: 'Paused', tone: 'warning'},
    body: form_html, footer: _footer, bundle: bundle,
}) }}
```

The `confirm_dialog` partial with `anatomy: true` (Stimulus `confirm-dialog`; `body` / `footer` blocks). The anatomy
is an explicit opt-in: without `anatomy: true` the partial ignores `title`, `title_html`, `status`, `size`,
`close_label`, `dismissible` and `title_id` (an embed without `only` inherits them from the page) and renders its free
`form` panel exactly as in 2.28. `title_html` is trusted HTML printed raw — escape what you interpolate. `status` is a
`View\PageStatus` or `{label, tone, title, attributes}` (a tone outside `PageStatus::TONES` → `neutral`; any other
value is ignored):

```twig
{% embed nowo_ui_partial('confirm_dialog') with {anatomy: true, trigger_label: 'Edit', title: 'Edit monitor', dialog_id: 'edit-monitor', size: 'md'} %}
    {% block body %}{{ form_start(form, {attr: {id: 'edit-monitor-form'}}) }}{{ form_rest(form) }}{{ form_end(form, {render_rest: false}) }}{% endblock %}
    {% block footer %}
        <button type="button" class="{{ nowo_ui_class('btn_secondary') }}" data-confirm-dialog-close>Cancel</button>
        <button type="submit" form="edit-monitor-form" class="{{ nowo_ui_class('btn_primary') }}">Save</button>
    {% endblock %}
{% endembed %}
```

**Phone sheet, header steps and body sections (2.63).** Three opt-ins of the `confirm_dialog` anatomy; without them
the dialog is exactly the 2.62 one.

- `phone: 'sheet'` (default `'inset'`; anything else is the default, and it is ignored without `anatomy: true`): at
  `40rem` and below the dialog fills the screen (`100dvh`, `100vw`, no radius, border or shadow). Header and footer stay
  in view and only the body scrolls; the notch and the home indicator are kept clear with `env(safe-area-inset-*)`
  padding (give the page `viewport-fit=cover` to use them). The native modal `<dialog>` still traps focus, closes on
  Escape and gives focus back to the opener. It is opt-in because the inset dialog is what every existing dialog
  looks like on a phone and a short confirmation should stay a card; take the sheet for **wide dialogs, long forms and
  multi-step flows**, where the 16 px gutter wastes the little width there is.
  A body that scrolls must contain something focusable (a form field, a link, a `<details>`), or keyboard users cannot
  scroll it and axe reports `scrollable-region-focusable`; a body of plain text only needs `tabindex="0"` on a wrapper.
- `header_steps` (list of the `steps` partial's items `{label, status, hint, href}`) and `header_steps_label`: the
  steps indicator inside the header, on its own row under the title, so it stays in view while the body scrolls. On
  phones it is compact: only the current step shows its label (the others stay in the accessibility tree). A
  `{% block header_steps %}` replaces it with your own markup. Without steps the header markup is unchanged.
- Sections: put `<section class="{{ nowo_ui_class('section') }}">` blocks (not cards) in the body; every one after the
  first gets a divider (`border-top`) and the form row gap (`--nowo-ui-form-row-gap`) above and below it. A section
  that is also a card keeps the card style.

```twig
{% embed nowo_ui_partial('confirm_dialog') with {
    anatomy: true, phone: 'sheet', size: 'wide', title: 'Import', dialog_id: 'import', trigger_label: 'Import',
    header_steps: [{label: 'File', status: 'done'}, {label: 'Columns', status: 'current'}, {label: 'Result'}],
    header_steps_label: 'Import steps',
} %}
    {% block body %}
        <section class="{{ nowo_ui_class('section') }}">…</section>
        <section class="{{ nowo_ui_class('section') }}">…</section>
    {% endblock %}
    {% block footer %}…{% endblock %}
{% endembed %}
```

A form page opened in a dialog uses the `remote_form_dialog` partial (wide); its `.nowo-ui-form__actions` (or a
`[data-nowo-ui-dialog-actions]` container) move into the dialog footer by themselves.

**Own markup** (a kit that renders its own `<dialog>`): the same classes, which carry the sizes and the scrolling
whenever UiKit's stylesheet is loaded. Size modifiers: none (medium) or `nowo-ui-dialog--wide`; `--sm` / `--lg` /
`--xl` are the 2.1 names, mapped onto medium / wide / wide.

```html
<dialog id="d" class="nowo-ui-dialog nowo-ui-dialog--wide" aria-labelledby="d-title" data-nowo-ui-dialog>
  <header class="nowo-ui-dialog__header">
    <div class="nowo-ui-dialog__title-row">            <!-- only with a status badge -->
      <h2 class="nowo-ui-dialog__title" id="d-title">Import tasks</h2>
      <span class="nowo-ui-page-status nowo-ui-badge nowo-ui-badge--success">Connected</span>
    </div>
    <button type="button" class="nowo-ui-dialog__close" data-nowo-ui-dialog-close aria-label="Close"><span aria-hidden="true">&times;</span></button>
  </header>
  <div class="nowo-ui-dialog__body">
    <form id="d-form" method="post" action="…">…</form>
  </div>
  <footer class="nowo-ui-dialog__footer">
    <button type="button" class="nowo-ui-btn nowo-ui-btn--secondary" data-nowo-ui-dialog-close>Cancel</button>
    <button type="submit" form="d-form" class="nowo-ui-btn nowo-ui-btn--primary">Import</button>
  </footer>
</dialog>
```

Classes: `nowo-ui-dialog` (+ `--wide`), `nowo-ui-dialog__header`, `nowo-ui-dialog__title-row`, `nowo-ui-dialog__title`,
`nowo-ui-dialog__close`, `nowo-ui-dialog__body`, `nowo-ui-dialog__footer` (use theme slots `dialog*`, `btn_*` and
`badge_<tone>` through `nowo_ui_class()` in Twig). `js/nowo-ui-dialog.js` opens it (`data-nowo-ui-dialog-open="d"`)
and handles Escape, close buttons and focus return.

**A kit that keeps its own classes or Bootstrap's `.modal`** reads the same tokens with the same fallbacks:

```css
.my-kit-dialog { /* the <dialog>, or Bootstrap's .modal-dialog */
  width: var(--nowo-dialog-width-md, min(40rem, 100vw - 2rem));
  max-width: calc(100vw - 2rem);
  height: fit-content;                              /* 2.31: the content's height (not auto: a modal <dialog> would stretch) */
  max-height: min(var(--nowo-dialog-height-md, min(36rem, 100dvh - 2rem)), 100dvh - 2rem);
  display: flex; flex-direction: column;            /* [open] for a <dialog>; .modal-content for Bootstrap */
}
.my-kit-dialog--wide {
  width: var(--nowo-dialog-width-wide, min(56rem, 100vw - 2rem));
  max-height: min(var(--nowo-dialog-height-wide, min(52rem, 100dvh - 2rem)), 100dvh - 2rem);
}
.my-kit-dialog__header, .my-kit-dialog__footer { flex: none; }
.my-kit-dialog__body { flex: 1 1 auto; min-height: 0; overflow: auto; }
```

Bootstrap `.modal`: put the size on `.modal-dialog` (`margin: 1rem auto`), use `.modal-dialog-scrollable` so
`.modal-body` scrolls, and keep the actions in `.modal-footer` bound to the form with `form="…"`.

### UiKit 2.2 additions

**Dialogs.** `title_html` (rich title, printed raw — escape what you interpolate) and `title_attr` / `body_attr`
(attributes of the title / body, merged over the `dialog_title` / `dialog_body` slot attributes). `Action::$dialogId`
renders a `<button type="button" data-nowo-ui-dialog-open="<id>" aria-haspopup="dialog" aria-controls="<id>">`; with an
`href` as well it renders a link whose URL is **fetched into the dialog body** (`data-nowo-ui-dialog-src`, http(s) on
the same origin, `mode: 'same-origin'`, `X-Requested-With: XMLHttpRequest`) — the link is the no-JS fallback and is
followed when the request fails or the answer is not an HTML fragment; the dialog then dispatches
`nowo-ui:dialog-loaded` (`detail.url`). Since 2.33 the answer must be a `text/html` fragment (not a whole document) and
goes through the same filter as the remote form dialog ([USAGE](USAGE.md#remote-form-dialog-228), "Fragment trust"):
defence in depth for the server's own markup, not a sanitizer for user HTML, so keep a `script-src` CSP. Wire behaviour
through delegated listeners or Stimulus. **Swap** one dialog for another with
`data-nowo-ui-dialog-replace` on an opener inside the open dialog: the first dialog closes and hands its focus-return
target to the second (Escape on the second returns focus to whatever opened the first).

```php
new Action('edit', $t('transition.edit'), $this->generateUrl('transition_edit', ['id' => $id]), dialogId: 'transition-dialog');
new Action('custom', $t('transition.next'), dialogId: 'next-dialog', attributes: ['data-nowo-ui-dialog-replace' => true]);
```

**Third-party dropdowns inside a dialog (Tom Select…).** A modal `<dialog>` opened with `showModal()` lives in the
browser *top layer*: anything appended to `<body>` (Tom Select's `dropdownParent: 'body'`, Choices, Flatpickr…) renders
**under** the dialog and its backdrop, unclickable. Keep the dropdown inside the dialog: Tom Select's default
`dropdownParent: null` (the dropdown is a sibling of the control) works; when a page sets `dropdownParent: 'body'`
globally, pass the dialog instead (`dropdownParent: control.closest('dialog') ?? 'body'`). The dialog body scrolls
(`overflow: auto`), so a long dropdown may need `max-height` on `.ts-dropdown-content`. Chip colours follow the
primary token with `css/nowo-ui-tom-select.css` (docs/THEMING.md).

**Confirm dialogs.** A 2.0 `confirm` (with `View\Confirm`) gets a close ✕ in the header (slot `confirm_close`;
`dismissible: false` removes it), a fixed width (`min(28rem, 100vw - 2rem)`, `Confirm::$size` `sm` / `lg`) and a
**solid** destructive button (slot `btn_danger_solid`). Name the item in the title:
`Confirm::delete(new Label('order.delete_message', 'app', ['%id%' => $id]), new Label('order.delete_title', 'app', ['%id%' => $id]))`
→ "Delete order #1042?".

**Tables.** The `table` partial (`View\Table`) is the list scaffold's table, reusable from any page
(`{{ include(nowo_ui_partial('table', bundle), {table: lines}, false) }}`, or `{% embed %}` it and override
`nowo_ui_table_row`). The actions column header is visible by default (`actionsLabelVisible: false` hides it
visually), `actionsPosition: 'start'` puts the column first, `captionVisible: false` hides the caption visually,
`Column::align` applies to the header cell too. 2.34: `rowAttributes` adds attributes to each `<tr>`, and the block
`nowo_ui_table_foot` (`nowo_ui_list_foot` on the list scaffold) adds a `<tfoot>`; see
[USAGE](USAGE.md#small-element-options-234).

**Sortable headers (2.20).** `Table` / `ListPage` take `sorting:` (a `Listing\SortRequest` read in the controller:
whitelist, `sort` / `dir`) — sortable columns link to the next order with the current query and page 1, the sorted
`<th>` carries `aria-sort` — or `clientSort: true` for tables rendered whole (buttons for the Stimulus peer
`table-sort`, `data-sort-value` from `Column::$sortValueKey`). Both render the `sort_header` partial (label, arrow
icon `sort` / `sort_asc` / `sort_desc`, visually hidden hint). Without sort information the markup is unchanged. See
[USAGE](USAGE.md#sortable-column-headers-220).

**Breadcrumbs.** `PageHeader::$breadcrumbsMode`: `auto` (BreadcrumbKit when it renders a trail, else the page's
crumbs), `kit`, `own`.

**Section tabs.** On a settings page whose header has an area nav (`PageHeader::tabs`) the section tabs render as the
second tab level (slot `tabs_secondary`: pills); `SettingsSection::$actions` adds actions next to the section's
submit button.

**Scripts.** UiKit runtime scripts print through the `scripts` partial (`nowo_ui_script_names()`: `modal`, `confirm`,
`dialog`, `toast`, `tabs`, `theme`). A host layout with its own script list includes the partial instead of copying
the list, so runtimes added by later minors load without touching the host:

```twig
{% block javascripts %}
    {{ include(nowo_ui_partial('scripts')) }}   {# nonce: the request csp_nonce #}
    {{ parent() }}
{% endblock %}
```

The set is printed once per page (each runtime is small, idempotent and binds by delegation), so partials do not
register scripts (no per-request state). **JS-free pages:** `AuthPage::$scripts = false` (or the template variable
`nowo_ui_scripts_enabled: false`) renders the document without any UiKit script nor the theme boot.

**Status layout.** `@NowoUiKit/layout/status.html.twig` is a self-contained document (inline critical CSS with the
CSP nonce, theme tokens, no stylesheet / script requests, no session flashes) for pages served while the application
is unavailable (maintenance, restore in progress):
`new AuthPage($t('status.title'), intro: $t('status.intro'), layout: '@NowoUiKit/layout/status.html.twig', scripts: false)`.

**Forms and wizards.** `FormPage` accepts `form: null` / `formTag: false` (body-only: the form panel holds only
`nowo_ui_form_body`, e.g. a Live component that renders its own form). `WizardPage::$guest` renders a wizard in the
guest layout. The `progress` partial shows a native `<progress>` (percent or indeterminate) with its label.

**Form theme.** `@NowoUiKit/form/nowo_ui_layout.html.twig` extends `form_div_layout` with the UiKit slots: text
widgets, textareas and selects get the `input` / `input_full` slots; checkboxes and radios render inside
`<label class="nowo-ui-check">` (slots `check` / `check_input`), label after the box, help text muted. Use it on
css_framework none / custom / tailwind (`FormPage(formThemes: ['@NowoUiKit/form/nowo_ui_layout.html.twig'])`);
Bootstrap hosts keep `bootstrap_5_layout`, FormKit hosts point their profile here or keep theirs.
2.10: rows and labels take the `form_row` / `form_label` slots (empty by default; a class the row already has in
`row_attr` is not repeated), and `theme.form_errors_after_widget: true` prints a field's errors under its control
(before the help on checkbox rows) — so an app styles every kit form (AuthKit pages included) from its theme, without a
form theme of its own:

```yaml
nowo_ui_kit:
    theme:
        form_errors_after_widget: true
        classes:
            form_row: 'form-field'
            form_label: 'form-label'
            form_error: 'form-errors'
            check: 'checkbox-label'
```

**Flashes.** Pass `flash_messages` to the `flashes` partial to override `app.flashes`; the 2.0 `flashes` input is
ignored inside page scaffolds, so a page variable named `flashes` no longer stops the layout from consuming the
session flashes.

### Area navigation

`PageHeader::$tabs` (`AreaNav`, 2.1) is the tab bar between the sections of a bundle area (e.g. "Consents |
Categories | Settings"). The `page_header` partial renders it after the title row and the toolbar, inside
`<div class="nowo-ui-page-header__nav">` (own full-width row), through the **`tabs` partial**
(`nowo_ui_partial('tabs')`: theme slots `tabs` / `tab` / `tab_active`, a host `tabs` override applies) with
`aria_label` = `AreaNav::$label` (default `tabs.nav`), `attr` = `AreaNav::$attributes` (e.g. `data-turbo: 'false'`),
`items` = `{label, href, current: item.active, attr: item.attributes}` and region `area-nav`. A host `page_header`
override renders `header.tabs` the same way.

```php
$header = new PageHeader(new Label('consent.title', 'NowoCookieConsentBundle'), tabs: new AreaNav([
    new AreaNavItem(new Label('nav.consents', 'NowoCookieConsentBundle'), $this->generateUrl('consents'), true),
    new AreaNavItem(new Label('nav.settings', 'NowoCookieConsentBundle'), $this->generateUrl('consent_settings')),
], new Label('nav.label', 'NowoCookieConsentBundle')));
```

**Providers.** A service implementing `Nowo\UiKitBundle\Navigation\AreaNavProviderInterface`
(`areaNav(string $area, array $context = []): ?AreaNav`; autoconfigured with the tag
`nowo_ui_kit.area_nav_provider`, `priority` orders them) publishes the navigation of an area, so other bundles
(DashboardMenu, a host menu) can consume it. `Nowo\UiKitBundle\Navigation\AreaNavRegistry::get($area, $context)`
returns the first provider's answer (null when no provider knows the area); `context.current` (an href) marks only
that item active. In Twig: `nowo_ui_area_nav('cookie_consent', {current: path(app.request.attributes.get('_route'))})`.
In a controller: `$header->withTabs($registry->get('cookie_consent', ['current' => $request->getPathInfo()]))`.
Providers must be stateless (FrankenPHP worker).

**Regions.** Scaffold roots carry `data-nowo-ui-page="<type>"` plus the page model's `attributes`; standard regions
carry `data-nowo-ui-region` for tests and host styling:

| Scaffold | Regions |
| --- | --- |
| every scaffold but auth | `header` (page header partial root), `area-nav` (the `PageHeader::tabs` `<nav>`) |
| list | `filters`, `table`, `confirms`, `pagination`, `empty` |
| show | `section` (each), `meta` |
| form | `form`, `secondary-actions` (when below the form), `danger-zone` |
| settings | `tabs`, `section` (each), `form` (each section form) |
| dashboard | `kpis`, `cards` |
| confirm | `confirm` |
| wizard | `steps`, `step`, `form` |
| auth | `panel`, `form` |

Partials print `data-nowo-ui-region` only when they receive `region` (1.x callers get the 1.x markup).

## Tokens and CSS

`nowo-ui.css` paints every component from `--nowo-ui-*` tokens ([`THEMING.md`](THEMING.md)). Its palette is
declared on `:root` for hosts without tokens. With `<html data-nowo-ui-host-tokens>` (set by `layout/document` when
`theme.tokens` is configured, or by the host layout) the palette blocks have **zero specificity**, so the host's
`nowo_ui_theme_tokens()` output — or any host declaration — wins regardless of load order: no `!important` remaps.

### Token precedence

Two sources set `--nowo-ui-*`: `theme.tokens` / `tokens_dark` (host defaults, `nowo_ui_theme_tokens()`) and the
appearance SPI (`nowo_ui_appearance_style()`, user-chosen, incl. `appearance.token_aliases`). The **appearance
overrides the theme tokens**: both blocks use the same selectors' specificity (`:root`, `[data-theme="dark"]`), and
`nowo_ui_tokens()` prints the theme tokens first and the appearance last. `layout/document` calls it after
`nowo-ui.css`; a host layout calls `{{ nowo_ui_tokens() }}` there too (instead of the two functions).

### Cascade layers

> **Hosts with no framework at all.** `nowo-ui.css` paints the kit's components, never the document around them: no
> body font, no page gutter, no masthead height. With `css_framework: custom` / `none` and no host stylesheet those
> come from nowhere and the page falls back to the browser defaults (a serif body font, edge-to-edge content).
> Turn on UiKit's opt-in default theme — `nowo_ui_kit.base_stylesheet: true`, which links `nowo-ui-base.css` in
> `@layer theme.nowo-ui-base`, a nested sub-layer of the first layer above, so it cannot fight a framework or a
> host theme. (A new top-level layer would be appended at the **end** of an order a host has already fixed, i.e. on
> top of everything — which is exactly why it nests.)
> See [THEMING.md — The default theme](THEMING.md#the-default-theme-251).

`nowo-ui.css` ships inside the cascade layer **`nowo-ui`** and starts with the order statement
`@layer theme, base, nowo-ui, components, utilities;` (Tailwind v4 layer names). Consequences:

- **Tailwind v4 hosts** (Vite, `@import "tailwindcss"`): utilities placed in theme slots (`theme.classes.*`) beat the
  kit rules, and the kit still beats Tailwind's preflight. `nowo-ui` must stay **above `base`** — below it, the
  preflight reset of `<dialog>` breaks the confirm / row-detail dialog positioning. The order is fixed by the
  **first** stylesheet that names the layers, so either link `nowo-ui.css` before the Tailwind stylesheet (the
  UiKit document layout does: `nowo_ui_styles` prints it first, host styles follow with `{{ parent() }}`), or put the
  same statement at the very top of the host stylesheet:

  ```css
  /* assets/app.css */
  @layer theme, base, nowo-ui, components, utilities;
  @import "tailwindcss";
  ```

  Importing the kit from the host bundle works too:
  `@import "../public/bundles/nowouikit/css/nowo-ui.unlayered.css" layer(nowo-ui);` after the statement above.
- **Hosts without layers** (Bootstrap / Tabler from a CDN, a plain host theme file): unlayered CSS always beats
  layered CSS, so host rules win over the kit whatever their specificity or load order. That includes the framework:
  where 1.x kit rules overrode an unlayered framework rule of equal specificity (e.g. pagination `.page-link`
  colours, button paddings), the framework now wins. Two ways back to the 1.x look:
  - put the framework into the `base` layer, below the kit (what `demo/symfony8` does with Bootstrap from a CDN):

    ```html
    <style>@layer theme, base, nowo-ui, components, utilities; @import url("…/bootstrap.min.css") layer(base);</style>
    <link rel="stylesheet" href="{{ asset('css/nowo-ui.css', 'nowo_ui_kit') }}">
    ```

    Host stylesheets stay unlayered (they win), and host utilities can live in `@layer utilities`;
  - or link **`nowo-ui.unlayered.css`** (same rules, no layer) instead of `nowo-ui.css` — also the choice for
    Tailwind v3 / the Tailwind play CDN, whose output (preflight included) is unlayered. The UiKit kitchen sink
    (`demo/kitchen_sink.html.twig`) links it for that reason.

- **State-hide rules are `!important`** (2.3.1): a normal declaration in the `nowo-ui` layer loses to any unlayered
  host rule or utility class (`.d-flex`, `.grid`, `.flex`…) on the same element, and an important layered declaration
  beats unlayered ones. So the rules that hide an element because of a state — folded filters
  (`form:has(> .nowo-ui-filters-collapse.is-collapsed) > …`), `[hidden]` summary / row-detail button, closed
  `.nowo-ui-dialog:not([open])`, closed aside groups, rail-mode aside labels, theme / width toggle and morph / disclosure
  icons — use `display: none !important` (and the state rule showing the paired element `!important` too). A host
  that wants such an element visible in that state needs its own `!important` rule. Same in both stylesheets.

`nowo-ui.css` is generated from `nowo-ui.unlayered.css` (`pnpm run build:css`); token fallbacks on `:root` and the
`data-nowo-ui-host-tokens` zero-specificity palette work the same in both files.

## Example: a bundle page

Controller (data only):

```php
use Nowo\UiKitBundle\View\{Action, Column, Confirm, EmptyState, Label, ListPage, PageHeader, Pagination};

$t = static fn (string $key): Label => new Label($key, 'NowoHttpLogBundle');

return $this->render('@NowoHttpLog/admin/index.html.twig', ['page' => new ListPage(
    new PageHeader($t('http_log.title'), $t('http_log.intro'), [Action::route('export', 'nowo_http_log_export', label: $t('http_log.export'))]),
    [new Column('method', $t('http_log.method')), new Column('url', $t('http_log.url')), new Column('status', $t('http_log.status'), true, 'end')],
    $pager->getCurrentPageResults(),
    $filters->createView(),
    fn (HttpLog $log): array => [
        Action::view($this->generateUrl('nowo_http_log_show', ['id' => $log->getId()])),
        Action::delete($this->generateUrl('nowo_http_log_delete', ['id' => $log->getId()]), form: $this->csrfForm($log), confirm: Confirm::delete()),
    ],
    Pagination::fromPagerfanta($pager, 'nowo_http_log_index', $request->query->all()),
    new EmptyState($t('http_log.empty')),
    $this->generateUrl('nowo_http_log_index'),
    bundle: 'NowoHttpLogBundle',
    layout: $this->webUi['layout_template'],   // null = UiKit layout (nowo_ui_layout.admin)
)]);
```

Template (data blocks only, slots for anything styled):

```twig
{% extends '@NowoUiKit/page/list.html.twig' %}

{% block nowo_ui_list_row %}
    <td class="{{ nowo_ui_class('table_cell', page.bundle) }}"><code>{{ row.method }}</code></td>
    <td class="{{ nowo_ui_class('table_cell', page.bundle) }}">{{ row.url }}</td>
    <td class="{{ nowo_ui_class('table_cell', page.bundle) }} nowo-ui-cell--end">
        <span class="{{ nowo_ui_class(row.status >= 500 ? 'badge_danger' : 'badge_success', page.bundle) }}">{{ row.status }}</span>
    </td>
{% endblock %}
```

A unique page (kanban board, canvas) extends the layout directly and still fills the canonical blocks:

```twig
{% extends nowo_ui_layout.admin %}
{% set nowo_ui_bundle = 'NowoTaskBoardBundle' %}
{% block nowo_ui_document_title %}{{ 'board.title'|trans({}, 'NowoTaskBoardBundle') }}{% endblock %}
{% block nowo_ui_page_header %}{{ nowo_ui_page_header(header) }}{% endblock %}
{% block nowo_ui_content %}<div class="{{ nowo_ui_class('cards', nowo_ui_bundle) }} nowo-task-board">…</div>{% endblock %}
```

**Page header of a unique page (2.3).** `nowo_ui_page_header(header, bundle = null, extra_actions = [],
header_actions = true)` renders exactly what the scaffolds render in `nowo_ui_page_header`: the `page_header` theme
partial with the 2.0 input (`header`, `actions`) and the 1.x input (`title` / `intro` translated, `toolbar` with the
actions pre-rendered through the `action` partial), so host overrides written for either contract work and no bundle
copies the scaffold macro. `bundle` and the page type default to `nowo_ui_bundle` / `nowo_ui_page_type` of the
template. Same contract as an include: `{{ include('@NowoUiKit/page/_page_header.html.twig', {header: header, bundle:
'NowoTaskBoardBundle'}, false) }}` (`ThemeExtension::PAGE_HEADER_TEMPLATE`).

## Example: host integration

1. **Layouts — once.** Point the layouts at your layout or a one-file bridge. A host with its own layout must render
   every canonical block, add `data-nowo-ui-host-tokens` on `<html>` and print `nowo_ui_theme_tokens()` after
   `nowo-ui.css`:

   ```yaml
   nowo_ui_kit:
     layouts: { admin: 'layouts/admin.html.twig', guest: 'layouts/guest.html.twig' }
   ```

   ```twig
   {# templates/layouts/admin.html.twig — bridge into the project base #}
   {% extends 'base.html.twig' %}
   {% block html_attributes %}{% if nowo_ui_theme.hasTokens() %} data-nowo-ui-host-tokens{% endif %}{% endblock %}
   {% block title %}{% block nowo_ui_document_title %}{% endblock %} · Acme{% endblock %}
   {% block stylesheets %}
       <link rel="stylesheet" href="{{ asset('css/nowo-ui.css', 'nowo_ui_kit') }}">
       {{ nowo_ui_theme_tokens() }}
       {{ parent() }}
       {% block nowo_ui_head %}{% endblock %}{% block nowo_ui_styles %}{% endblock %}
   {% endblock %}
   {% block body %}
       <aside>{% block nowo_ui_navigation %}{{ include('_sidebar.html.twig') }}{% endblock %}</aside>
       <main id="nowo-ui-content"{% if nowo_ui_bundle|default(null) %} data-nowo-ui-bundle="{{ nowo_ui_bundle }}"{% endif %}>
           {% block nowo_ui_page_header %}{% endblock %}
           {% block nowo_ui_flashes %}{{ include(nowo_ui_partial('flashes', nowo_ui_bundle|default(null)), {bundle: nowo_ui_bundle|default(null)}) }}{% endblock %}
           {% block nowo_ui_content %}{% endblock %}
       </main>
       {% block nowo_ui_modals %}{% endblock %}
   {% endblock %}
   {% block javascripts %}
       {{ parent() }}
       {% for s in ['nowo-ui-modal', 'nowo-ui-confirm', 'nowo-ui-toast', 'nowo-ui-tabs'] %}
           <script src="{{ asset('js/' ~ s ~ '.js', 'nowo_ui_kit') }}" defer></script>
       {% endfor %}
       {% block nowo_ui_scripts %}{% endblock %}
   {% endblock %}
   ```

   **Bridge blocks (2.11).** Instead of re-typing the canonical blocks, `{% use '@NowoUiKit/layout/_bridge.html.twig' %}`
   in the host layout and print its pieces inside your shell's blocks; pages keep overriding the canonical blocks:

   ```twig
   {% extends 'base.html.twig' %}
   {% use '@NowoUiKit/layout/_bridge.html.twig' %}
   {% set nowo_ui_document_title_suffix = 'Acme' %}  {# "<title> — Acme"; separator: nowo_ui_document_title_separator #}
   {% block title %}{{ block('nowo_ui_bridge_title') }}{% endblock %}
   {% block stylesheets %}{{ parent() }}{{ block('nowo_ui_bridge_assets') }}{% endblock %}
   {% block body %}{{ block('nowo_ui_bridge_body') }}{% endblock %}
   {% block javascripts %}{{ parent() }}{{ block('nowo_ui_bridge_end') }}{% endblock %}
   ```

   `nowo_ui_bridge_body` is the `host_page` slot wrapper (`nowo-ui-host-page nowo-ui-host-page--<page type>`, the
   classes of `nowo_ui_host_page_class` for a layout-only look, `data-nowo-ui-bundle`) with navigation, page header, flashes and content; set `nowo_ui_bridge_flashes_inside` to
   false and print `{{ block('nowo_ui_bridge_flashes') }}` where your shell's flash region is. Your own definition of
   a canonical block wins over the used one (e.g. `nowo_ui_flashes` with your toast stack). The `page_width` slot gives
   a container its width per page type (`theme.pages.auth.classes.page_width: 'max-w-md'`).

2. **Theme — once.** `nowo_ui_kit.theme.tokens` (~15–20 tokens) + `theme.classes` for the slots your design system
   restyles, optionally `theme.partials` for a structural change (e.g. your page header). See
   [`THEME_SLOTS.md`](THEME_SLOTS.md).
3. **Scaffold overrides — optional, once per view type.** `templates/bundles/NowoUiKitBundle/page/list.html.twig`
   re-skins every bundle list page; keep the data block names and the `page` variable.
4. **No bundle page overrides.** For a genuinely bundle-specific need use the bundle's `web_ui.templates.<page>`
   with a thin `{% extends '@!NowoXxxBundle/…' %}` + block override, and record it in your override inventory.

The demo (`demo/symfony8`, `/page-contract`) is a complete host integration: bridges in
`templates/page_contract/layouts/`, theme in `config/packages/nowo_ui_kit.yaml`, partial override in
`templates/page_contract/theme/_page_header.html.twig`, host CSS in `public/css/acme-theme.css`.

| Host theme | Default theme |
| --- | --- |
| ![Orders list with the host theme](images/demo/page-contract-list.webp) | ![Orders list with UiKit's default theme and the delete confirm dialog open](images/demo/page-contract-default-list.webp) |

Every scaffold with the host theme: [overview](images/demo/page-contract-overview.webp) ·
[list](images/demo/page-contract-list.webp) · [show](images/demo/page-contract-show.webp) ·
[form](images/demo/page-contract-form.webp) · [settings](images/demo/page-contract-settings.webp) ·
[dashboard](images/demo/page-contract-dashboard.webp) · [confirm](images/demo/page-contract-confirm.webp) ·
[wizard](images/demo/page-contract-wizard.webp) · [auth](images/demo/page-contract-auth.webp). 2.3:
[export menu](images/demo/page-contract-menu.webp) (`menu` partial on the dashboard) ·
[sign-in with root form errors](images/demo/page-contract-auth-errors.webp) (default theme, `form_errors` slot).

## Contract test

`Nowo\UiKitBundle\Test\PageContractTestCase` (shipped in `src/Test`, used as a **dev** dependency: PHPUnit is not a
runtime requirement of UiKit, so a bundle needs `phpunit/phpunit` — and `symfony/form` for form pages — in
`require-dev`). One test class per UI bundle:

```php
use Nowo\UiKitBundle\Test\{PageContractTestCase, PageFixture};

final class PageContractTest extends PageContractTestCase
{
    public static function pageFixtures(): iterable
    {
        yield 'index' => new PageFixture('@NowoHttpLog/admin/index.html.twig', ['page' => new ListPage(/* … */)]);
        yield 'show' => new PageFixture('@NowoHttpLog/admin/show.html.twig', ['page' => new ShowPage(/* … */)]);
    }

    protected static function templatePaths(): array { return ['NowoHttpLog' => \dirname(__DIR__).'/src/Resources/views']; }
    protected static function translationDirs(): array { return [\dirname(__DIR__).'/src/Resources/translations']; }
    protected static function templatesDocument(): ?string { return \dirname(__DIR__).'/docs/TEMPLATES.md'; }
}
```

Each fixture is rendered with a real Twig environment (UiKit + bundle views, translator with UiKit's and the bundle's
catalogues, Symfony Form when installed, stub `path` / `url` / `asset` / `csrf_token` / `is_granted` /
`logout_path`) inside a **stub host layout** (every canonical block wrapped in a marker, no `<html>`) and a **stub
theme** (marker class `pc-<slot>` and attribute `data-pc-<slot>` on every slot, one token, `page_header` partial
override that renders the header `actions` itself through the `action` partial, like a typical host override). Nine
tests per fixture:

| Test | Fails when |
| --- | --- |
| `testPageExtendsAScaffoldOrIsDeclaredUnique` | no UiKit scaffold in the inheritance chain and the template is not under "Unique pages" in `docs/TEMPLATES.md`, or a unique page does not extend the layout |
| `testPageFillsTheCanonicalBlocks` | the page does not render through the host layout exactly once, a canonical block is missing, or `nowo_ui_document_title` / `nowo_ui_content` is empty |
| `testPageHasNoForbiddenMarkup` | `<html>` / `<head>` / `<body>` / doctype, CDN `<script src>` / `<link rel=stylesheet\|preload>`, inline `on*=`, `confirm(`, `javascript:` URLs |
| `testPageUsesFrameworkClassesOnlyThroughThemeSlots` | a Bootstrap / Tabler / Tailwind / Foundation class that is not a slot default of the rendered `css_framework` (rendered with every framework of `cssFrameworks()`, default `none`, `bootstrap5`, `tailwind`) |
| `testPageReflectsTheStubTheme` | no `pc-*` slot class or `data-pc-*` slot attribute in `nowo_ui_content`, or a page header that bypasses `nowo_ui_partial('page_header')` |
| `testPageHasNoRawTranslationKeys` | a dotted id the translator could not find; with `strictMissingTranslations()` (2.3 opt-in, default in 3.0) any missing message — a text translated twice (an already translated label handed to a form theme that translates it again: use `translation_domain: false` or `\|nowo_ui_translatable`), a literal piped through `\|trans`, a humanized label of a form without `translation_domain` — or a `*.label\|placeholder\|help\|title` key in the output |
| `testPageActionFormsKeepTheirHiddenFields` | a rendered `<form name="…">` of a `FormView`-backed `Action` found in the fixture context lacks a hidden field of that `FormView` (the CSRF token), or carries it more than once (e.g. a template that calls `form_start` / `form_end` on an already rendered `FormView` instead of the `action` partial) |
| `testPageFormActionsFollowTheConfiguredOrder` | 2.66 (renamed from `testPageFormActionsPutCancelFirst` in 2.66.1), only with `formActionsOrderChecked()` returning true (opt-in): a page form actions row (`nowo-ui-form__actions`) not in the stub theme's `theme.form_actions_order` (`formActionsOrder()` hook; default the UiKit default `primary_first`), or a dialog / confirm / wizard row that puts the primary submit button before Cancel (`data-nowo-ui-form-cancel`, or a secondary link / `type="button"` button) — `assertFormActionsOrder()` |
| `testPageFilterFieldsSayWhatTheyFilter` | 2.96, only with `filterNamesChecked()` returning true (opt-in; the page renders as on a host with `names: inside`): a filter field with a label above it, without a name, with a generic word or the text of another field, or with a raw key, in any language of the kit ([USAGE](USAGE.md#test-it)) |

Hooks: `templatePaths()`, `inlineTemplates()`, `translationDirs()`, `templatesDocument()`, `cssFrameworks()`,
`allowedClasses()` (documented exceptions), `ignoredMissingTranslations()` (2.3: accepted missing messages,
`domain:id`, `id` or a `/regex/` on `domain:id`; document why in `docs/TEMPLATES.md`), `strictMissingTranslations()`
(2.3, opt-in, the default from 3.0: true fails on every missing message; the default false keeps the dotted-id rule), `filterNamesChecked()` (2.96, opt-in), `formActionsOrderChecked()` (2.66, opt-in: true checks every form actions row with `assertFormActionsOrder()`), `formActionsOrder()` (2.66.1: the stub theme's `theme.form_actions_order`, null = the UiKit default `primary_first`), `formThemes()` (null disables the Form extension; add your FormKit
theme), `locale()`, `configureTwig(Environment)` (register the bundle's Twig extensions; functions added there
override the stubs). The assertion helpers (`assertExtendsScaffoldOrUnique()`, `assertCanonicalBlocksFilled()`,
`assertNoForbiddenMarkup()`, `assertNoFrameworkUtilityClasses()`, `assertStubThemeReflected()`,
`assertNoRawTranslationKeys()`, `assertActionFormsKeepHiddenFields()`, `assertFormActionsCancelFirst()`, `assertFormActionsOrder()` (2.66.1: page form rows in the configured order, dialog / confirm / wizard rows Cancel first), `configuredFormActionsOrder()`) and `renderPage()` / `createTwig()` are protected for the bundle's own tests.
Fixtures are rendered several times; their `FormView`s are reset between renders (children and, since 2.1, collection
prototypes — `vars.prototype` of a `CollectionType` with `prototype: true`).

## Compatibility and versioning

- Opt-in: hosts and bundles that do not use the layouts / scaffolds / theme see no change; 1.x partials and macros
  keep their inputs and output.
- Adding an optional view-model field, a slot, a partial name or a data block is **minor**; renaming or removing one,
  or changing scaffold markup a host may depend on, is **breaking** and documented under **"Template contract"** in
  [`UPGRADING.md`](UPGRADING.md) and the CHANGELOG.

## Deviations from REQ-UI-003

- Template namespace: config defaults use `@NowoUiKit/…` (Symfony's bundle namespace); internal includes keep
  `@NowoUiKitBundle/…` like the 1.x partials. Both resolve to the same files and host overrides.
- Token keys are the UiKit token names without the prefix (`primary`, `surface`, `radius`…); the spec example
  `color-primary` would emit `--nowo-ui-color-primary`, which the kit does not read. `tokens_dark` was added.
- `Action` POSTs prefer a CSRF-only `FormView` (`form`, REQ-TWIG-005); since 2.18 a `csrfToken` is wrapped in a
  CSRF-only Form Type (`ActionCsrfType`) and rendered through `form_start` / `form_end` too. Only without
  symfony/form does the deprecated raw `<form>` fallback (`_action_post_legacy`) render.
- REQ-TWIG-005 (2.19): no kit view prints raw form markup. Partials that take plain values build their Form Types
  through `nowo_ui_form()` (`HiddenFieldsType`, `SearchFilterType`, `PerPageType`, a `CheckboxType` view); see
  USAGE "Forms in the partials". Documented exceptions: the form themes under `views/form/`, the deprecated
  `*_legacy` fallbacks (no symfony/form; removed in 3.0) and the nameless type-to-confirm input of `confirm` /
  `page/confirm` (`twig-005-ignore`: never submitted, it only blocks the submit through browser validation).
- BreadcrumbKit renders its own configured trail (it cannot take `PageHeader::breadcrumbs`); it is used when
  installed and `breadcrumbs.breadcrumb_kit` is true, otherwise the plain trail. `breadcrumbs.enabled: false` (2.3.1)
  drops the trail (both kinds) from every page header — no empty `breadcrumbs` partial override needed.
- The 1.x pagination list markup (`ul.pagination > li.page-item > .page-link`) stays for every framework (BC); the
  contract test allows these three classes.
