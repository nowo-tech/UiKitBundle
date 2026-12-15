<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Theme;

use InvalidArgumentException;

/**
 * Single source of the theme slot vocabulary (REQ-UI-003): semantic `nowo-ui-*` class per slot plus the UiKit
 * framework defaults per `css_framework` family. Adding a slot is a minor change; renaming or removing one is
 * breaking ("Template contract" in UPGRADING).
 *
 * Framework families: `bootstrap` (bootstrap5, bootstrap, tabler), `bootstrap4` (falls back to `bootstrap`),
 * `tailwind`, `foundation`; `custom` and `none` get the semantic class only. Defaults mirror the
 * `macros/ui.html.twig` helpers for the slots that have one, so scaffolds and macros paint the same markup.
 * The tailwind family only carries layout / spacing / type-scale utilities (no palette, no radius).
 */
final class ThemeSlots
{
    /**
     * slot => [semantic, framework family => default classes].
     *
     * @var array<string, array{0: string, 1: array<string, string>}>
     */
    public const SLOTS = [
        // Document / layout
        'document' => ['nowo-ui-document', []],
        'body' => ['nowo-ui-body', []],
        'page' => ['nowo-ui-page', []],
        'navigation' => ['nowo-ui-navigation', []],
        'content' => ['nowo-ui-content', []],
        // Host layout bridges (2.11, layout/_bridge.html.twig): the page wrapper and the content width per page type
        'host_page' => ['nowo-ui-host-page', []],
        'page_width' => ['nowo-ui-page-width', []],
        'shell' => ['nowo-ui-shell', []],
        'burger' => ['nowo-ui-burger nowo-ui-btn nowo-ui-btn--secondary nowo-ui-btn--sm', [
            'bootstrap' => 'btn btn-outline-secondary btn-sm',
            'tailwind' => 'inline-flex items-center gap-1 font-medium px-2 py-1 text-sm border',
            'foundation' => 'button secondary tiny',
        ]],
        'breadcrumbs' => ['nowo-ui-breadcrumbs', []],
        // Plain breadcrumb trail (_breadcrumbs without BreadcrumbKit): crumb links and the separators between items
        'breadcrumb_link' => ['nowo-ui-breadcrumbs__link', []],
        'breadcrumb_separator' => ['nowo-ui-breadcrumbs__separator', []],
        // Page header
        'page_header' => ['nowo-ui-page-header', [
            'bootstrap' => 'd-flex flex-wrap align-items-start justify-content-between gap-2 mb-3',
            'tailwind' => 'flex flex-wrap items-start justify-between gap-2 mb-3',
            'foundation' => 'grid-x grid-margin-x align-middle mb-3',
        ]],
        'page_title' => ['nowo-ui-page-header__title', [
            'bootstrap' => 'h3 mb-1',
            'tailwind' => 'text-xl font-semibold mb-1',
        ]],
        'page_intro' => ['nowo-ui-page-header__intro', [
            'bootstrap' => 'mb-0',
            'tailwind' => 'text-sm',
        ]],
        // 2.21: title + status badge row (only when PageHeader::status is set) and the badge (with badge_<tone>)
        'page_title_row' => ['nowo-ui-page-header__title-row', []],
        'page_status' => ['nowo-ui-page-status', []],
        // 2.21 split header actions (partial `header_actions`): icon buttons, one primary, the square "more" menu
        'header_actions' => ['nowo-ui-header-actions', []],
        'toolbar' => ['nowo-ui-toolbar', [
            'bootstrap' => 'd-flex flex-wrap align-items-center gap-1 mb-2',
            'tailwind' => 'flex flex-wrap items-center gap-1 mb-2',
            'foundation' => 'grid-x grid-margin-x align-middle mb-2',
        ]],
        // Buttons (variants are complete button classes; btn_sm is a size modifier)
        'btn' => ['nowo-ui-btn', [
            'bootstrap' => 'btn',
            'tailwind' => 'inline-flex items-center gap-1 font-medium px-3 py-1.5 text-sm',
            'foundation' => 'button',
        ]],
        'btn_primary' => ['nowo-ui-btn nowo-ui-btn--primary', [
            'bootstrap' => 'btn btn-primary',
            'tailwind' => 'inline-flex items-center gap-1 font-medium px-3 py-1.5 text-sm',
            'foundation' => 'button primary',
        ]],
        'btn_secondary' => ['nowo-ui-btn nowo-ui-btn--secondary', [
            'bootstrap' => 'btn btn-outline-secondary',
            'tailwind' => 'inline-flex items-center gap-1 font-medium px-3 py-1.5 text-sm border',
            'foundation' => 'button secondary',
        ]],
        'btn_danger' => ['nowo-ui-btn nowo-ui-btn--danger', [
            'bootstrap' => 'btn btn-outline-danger',
            'tailwind' => 'inline-flex items-center gap-1 font-medium px-3 py-1.5 text-sm border',
            'foundation' => 'button alert',
        ]],
        // Link-styled button (Action variant `link`, toolbar context)
        'btn_link' => ['nowo-ui-btn nowo-ui-btn--link', [
            'bootstrap' => 'btn btn-link',
            'tailwind' => 'inline-flex items-center gap-1 font-medium px-3 py-1.5 text-sm underline-offset-2 px-0',
            'foundation' => 'button secondary',
        ]],
        // Solid destructive button (2.2): the confirm button of a danger Confirm (dialog and full page)
        'btn_danger_solid' => ['nowo-ui-btn nowo-ui-btn--danger nowo-ui-btn--solid', [
            'bootstrap' => 'btn btn-danger',
            'tailwind' => 'inline-flex items-center gap-1 font-medium px-3 py-1.5 text-sm',
            'foundation' => 'button alert',
        ]],
        'btn_sm' => ['nowo-ui-btn--sm', [
            'bootstrap' => 'btn-sm',
            'foundation' => 'tiny',
        ]],
        // "Back to …" control above a page title (2.7, View\BackLink / partials/_back_link.html.twig)
        'back_link' => ['nowo-ui-back-link', [
            'bootstrap' => 'btn btn-link btn-sm px-0 text-decoration-none',
            'tailwind' => 'inline-flex items-center gap-1 text-sm font-medium',
            'foundation' => 'button clear tiny',
        ]],
        // Icon-only toolbar button modifier (Action::display = icon; label visually hidden + aria-label)
        'btn_icon' => ['nowo-ui-btn--icon', []],
        // Tables / lists
        'table_wrap' => ['nowo-ui-table-wrap', [
            'bootstrap' => 'table-responsive',
            'tailwind' => 'overflow-x-auto',
        ]],
        'table' => ['nowo-ui-table nowo-ui-table--striped', [
            'bootstrap' => 'table table-striped table-hover align-middle',
            'tailwind' => 'min-w-full text-sm text-left',
            'foundation' => 'stack table',
        ]],
        // <caption> of a list table (ListPage::caption; visually hidden with ListPage::captionVisible = false)
        'table_caption' => ['nowo-ui-table__caption', []],
        // CARD-PRIMARY: the header row of the list table card holding the card primary actions (top right, no title)
        'list_card_header' => ['nowo-ui-list-card__header', [
            'bootstrap' => 'd-flex flex-wrap justify-content-end gap-2 mb-2',
            'tailwind' => 'flex flex-wrap justify-end gap-2 mb-2',
        ]],
        'table_head' => ['nowo-ui-table__head', []],
        'table_head_row' => ['nowo-ui-table__head-row', []],
        'table_head_cell' => ['nowo-ui-table__head-cell', []],
        // Header cell of a sortable column (added to table_head_cell) and its sort link (+ nowo-ui-sort--asc|desc)
        'sortable_header' => ['nowo-ui-table__head-cell--sortable', []],
        'sort_link' => ['nowo-ui-sort', []],
        // Client-side sort button of a sortable header (2.20, Table::$clientSort; Stimulus peer table-sort)
        'sort_button' => ['nowo-ui-sort nowo-ui-sort--button', []],
        'table_actions_head' => ['nowo-ui-table__actions', []],
        // Row-actions body cell (alignment: ListPage::actionsAlign → nowo-ui-cell--<align> on head and cell)
        'table_actions_cell' => ['nowo-ui-table__actions', []],
        'table_row' => ['nowo-ui-table__row', []],
        // 2.34: the <tfoot> of the `table` partial, printed only when the foot has content.
        'table_foot' => ['nowo-ui-table__foot', []],
        'table_cell' => ['nowo-ui-table__cell', []],
        // Default list cell without a value (null / ''): added to table_cell, the cell prints a muted "—"
        'table_cell_muted' => ['nowo-ui-table__cell--muted', [
            'bootstrap' => 'text-muted',
            'foundation' => 'text-secondary',
        ]],
        'row_actions' => ['nowo-ui-row-actions', [
            'bootstrap' => 'd-flex gap-1',
            'tailwind' => 'flex gap-1',
            'foundation' => 'button-group',
        ]],
        'action' => ['nowo-ui-action', []],
        // Disabled row action (Action::disabled / 1.x hash `disabled`): added to the action classes in row context
        'row_action_disabled' => ['nowo-ui-action--disabled', []],
        // Row actions per variant (resolved like Action::resolvedVariant(): delete = danger, create / save = primary,
        // else neutral; explicit variants as given): host classes added on top of the `action` slot in row context;
        // no framework defaults (the row action keeps the `ui.action` classes, governed by the `action` slot's
        // framework_defaults). Neutral kinds paint like secondary (same macro classes) but read their own slot.
        'action_primary' => ['nowo-ui-btn--primary', []],
        'action_secondary' => ['nowo-ui-btn--secondary', []],
        'action_danger' => ['nowo-ui-btn--danger', []],
        'action_neutral' => ['nowo-ui-btn--secondary', []],
        // Badges (2.2): one subtle set (tinted background, emphasis text, tinted border) on every stack — Bootstrap
        // 5.3 `bg-*-subtle text-*-emphasis border-*-subtle` (on 5.0–5.2 the semantic nowo-ui-badge--* palette paints
        // it), Bootstrap 4 its badge colours; no margin utilities (badges sit flush in cells and lists). `info` and
        // `primary` follow the primary colour. Hosts wanting solid badges set the slots (docs/THEME_SLOTS.md#badges).
        'badge' => ['nowo-ui-badge', [
            'bootstrap' => 'badge bg-body-tertiary text-body-emphasis border',
            'bootstrap4' => 'badge badge-light border',
            'tailwind' => 'inline-flex border px-2 py-0.5 text-xs',
            'foundation' => 'badge secondary',
        ]],
        'badge_primary' => ['nowo-ui-badge nowo-ui-badge--primary', [
            'bootstrap' => 'badge bg-primary-subtle text-primary-emphasis border border-primary-subtle',
            'bootstrap4' => 'badge badge-primary',
            'tailwind' => 'inline-flex border px-2 py-0.5 text-xs',
            'foundation' => 'badge primary',
        ]],
        'badge_success' => ['nowo-ui-badge nowo-ui-badge--success', [
            'bootstrap' => 'badge bg-success-subtle text-success-emphasis border border-success-subtle',
            'bootstrap4' => 'badge badge-success',
            'tailwind' => 'inline-flex border px-2 py-0.5 text-xs',
            'foundation' => 'badge success',
        ]],
        'badge_warning' => ['nowo-ui-badge nowo-ui-badge--warning', [
            'bootstrap' => 'badge bg-warning-subtle text-warning-emphasis border border-warning-subtle',
            'bootstrap4' => 'badge badge-warning',
            'tailwind' => 'inline-flex border px-2 py-0.5 text-xs',
            'foundation' => 'badge warning',
        ]],
        'badge_danger' => ['nowo-ui-badge nowo-ui-badge--danger', [
            'bootstrap' => 'badge bg-danger-subtle text-danger-emphasis border border-danger-subtle',
            'bootstrap4' => 'badge badge-danger',
            'tailwind' => 'inline-flex border px-2 py-0.5 text-xs',
            'foundation' => 'badge alert',
        ]],
        'badge_info' => ['nowo-ui-badge nowo-ui-badge--info', [
            'bootstrap' => 'badge bg-primary-subtle text-primary-emphasis border border-primary-subtle',
            'bootstrap4' => 'badge badge-info',
            'tailwind' => 'inline-flex border px-2 py-0.5 text-xs',
            'foundation' => 'badge primary',
        ]],
        'badge_neutral' => ['nowo-ui-badge nowo-ui-badge--neutral', [
            'bootstrap' => 'badge bg-body-tertiary text-body-secondary border',
            'bootstrap4' => 'badge badge-light border',
            'tailwind' => 'inline-flex border px-2 py-0.5 text-xs',
            'foundation' => 'badge secondary',
        ]],
        // Filters / inputs
        // List filters form (2.2: a responsive grid painted by nowo-ui.css — fields auto-fit, actions bottom-aligned)
        'filters' => ['nowo-ui-filters nowo-ui-search', [
            'bootstrap' => 'd-grid gap-3 mb-3',
            'tailwind' => 'grid gap-3 mb-4',
        ]],
        'filters_actions' => ['nowo-ui-filters__actions', [
            'bootstrap' => 'd-flex flex-wrap align-items-end gap-2',
            'tailwind' => 'flex flex-wrap items-end gap-2',
        ]],
        'filters_field' => ['nowo-ui-filters__field', []],
        'input' => ['nowo-ui-input', [
            'bootstrap' => 'form-control',
            'tailwind' => 'block w-full max-w-xs border px-3 py-1.5 text-sm',
        ]],
        // Wide / full-width inputs (2.1): complete input class lists (use instead of `input`, like the btn variants)
        // Checkbox / radio (2.2): the <label> wrapping box + text (form theme @NowoUiKit/form/nowo_ui_layout.html.twig)
        // and the <input> itself
        'check' => ['nowo-ui-check', [
            'bootstrap' => 'form-check',
            'tailwind' => 'inline-flex items-center gap-2',
        ]],
        'check_input' => ['nowo-ui-check__input', [
            'bootstrap' => 'form-check-input',
        ]],
        // Invalid field (2.3, UiKit form theme): added to the widget classes of a field with errors (+ aria-invalid)
        'input_invalid' => ['nowo-ui-input--invalid', [
            'bootstrap' => 'is-invalid',
        ]],
        // Field error messages (2.3, UiKit form theme `form_errors` of a field) and the root form errors box (CSRF,
        // global errors: auth scaffold, above the fields)
        'form_error' => ['nowo-ui-form-error', [
            'bootstrap' => 'invalid-feedback d-block',
            'tailwind' => 'text-sm mt-1',
        ]],
        'form_errors' => ['nowo-ui-form-errors', []],
        // Form rows and labels (2.10, UiKit form theme `form_row` / `checkbox_row` and `form_label`): no class of
        // their own, so a host adds its row spacing / label style without a form theme. 2.15.4: Bootstrap rows get
        // `mb-3` like bootstrap_5_layout (text and checkbox rows alike; a class the row already has is not added
        // twice); the other stacks rely on the form flex gap of nowo-ui.css. 2.66.2: the theme also adds its own row
        // hook `nowo-ui-form-row` to every row, on which nowo-ui.css stacks the label above the control
        'form_row' => ['', ['bootstrap' => 'mb-3']],
        // 2.10.1: checkbox / radio rows (`checkbox_row`); separate from form_row, whose column utilities centre them
        'form_row_check' => ['', ['bootstrap' => 'mb-3']],
        'form_label' => ['', []],
        'input_wide' => ['nowo-ui-input nowo-ui-input--wide', [
            'bootstrap' => 'form-control',
            'tailwind' => 'block w-full max-w-xl border px-3 py-1.5 text-sm',
        ]],
        'input_full' => ['nowo-ui-input nowo-ui-input--full', [
            'bootstrap' => 'form-control',
            'tailwind' => 'block w-full border px-3 py-1.5 text-sm',
        ]],
        // Pagination
        'pagination' => ['nowo-ui-pagination', [
            'bootstrap' => 'd-flex flex-wrap align-items-center justify-content-between gap-2 mt-3',
            'tailwind' => 'flex flex-wrap items-center justify-between gap-2 mt-3',
        ]],
        'pagination_link' => ['nowo-ui-pagination__link', ['bootstrap' => 'page-link']],
        'pagination_active' => ['nowo-ui-pagination__link is-active', ['bootstrap' => 'page-link']],
        'pagination_info' => ['nowo-ui-pagination__info', []],
        // Compact pagination (2.6, View\Pagination variant `compact`): root, the "Page n of m" text, the per-page GET
        // form and its <select> (auto-submitted by nowo-ui-autosubmit.js, a submit button without JavaScript)
        'pagination_compact' => ['nowo-ui-pagination nowo-ui-pagination--compact', [
            'bootstrap' => 'd-flex flex-wrap align-items-center justify-content-between gap-2 mt-3',
            'tailwind' => 'flex flex-wrap items-center justify-between gap-2 mt-3',
        ]],
        'pagination_page' => ['nowo-ui-pagination__page', []],
        'pagination_per_page' => ['nowo-ui-pagination__per-page-form', []],
        'pagination_select' => ['nowo-ui-pagination__select', [
            'bootstrap' => 'form-select form-select-sm',
            'tailwind' => 'border px-2 py-1 text-sm',
        ]],
        // Keyset (cursor) pager (2.56, partial `keyset_pager`): the nav, its Newer / Older links, the per-page list and its
        // options (the current one carries aria-current)
        'keyset_pager' => ['nowo-ui-keyset-pager', [
            'bootstrap' => 'd-flex flex-wrap align-items-center justify-content-between gap-2 mt-3',
            'tailwind' => 'flex flex-wrap items-center justify-between gap-2 mt-3',
            'foundation' => 'grid-x align-justify align-middle mt-3',
        ]],
        'keyset_pager_link' => ['nowo-ui-keyset-pager__link', [
            'bootstrap' => 'btn btn-outline-secondary btn-sm',
            'tailwind' => 'inline-flex items-center gap-1 font-medium px-2 py-1 text-sm border',
            'foundation' => 'button secondary tiny',
        ]],
        'keyset_pager_per_page' => ['nowo-ui-keyset-pager__per-page', [
            'bootstrap' => 'd-flex align-items-center gap-2',
            'tailwind' => 'flex items-center gap-2',
        ]],
        'keyset_pager_option' => ['nowo-ui-keyset-pager__option', [
            'bootstrap' => 'btn btn-link btn-sm',
            'tailwind' => 'px-2 py-1 text-sm underline',
        ]],
        // Code: inline <code> (identifiers, short values) and <pre> blocks (payloads, JSON, logs). Monospace,
        // muted surface, scrollable block (max height) — tokens --nowo-ui-font-mono, --nowo-ui-code-*
        // Bootstrap 5 paints <code> pink through --bs-code-color, which nowo-ui.css points at --nowo-ui-code-text
        // (2.3); Bootstrap 4 has a literal colour: `text-body` (2.3)
        'code' => ['nowo-ui-code', [
            'bootstrap4' => 'text-body',
            'tailwind' => 'font-mono text-sm',
        ]],
        'code_block' => ['nowo-ui-code-block', [
            'bootstrap' => 'border p-3',
            'tailwind' => 'font-mono text-sm p-3 border',
        ]],
        // Feedback
        // Secondary text (ui.muted()): the "—" placeholder of empty detail-list values
        'muted' => ['nowo-ui-muted', [
            'bootstrap' => 'text-muted',
            'foundation' => 'text-secondary',
        ]],
        'empty' => ['nowo-ui-empty nowo-ui-muted', [
            'bootstrap' => 'text-muted',
            'foundation' => 'text-secondary',
        ]],
        // Empty state inside a card / panel (Beacon UX audit v1.200 #20, `empty` partial option embedded): flat
        'empty_embedded' => ['nowo-ui-empty nowo-ui-empty--embedded nowo-ui-muted', [
            'bootstrap' => 'text-muted',
            'foundation' => 'text-secondary',
        ]],
        'flashes' => ['nowo-ui-flashes', []],
        'flash' => ['nowo-ui-flash', []],
        'flash_success' => ['nowo-ui-flash nowo-ui-flash--success', [
            'bootstrap' => 'alert alert-success',
            'tailwind' => 'px-4 py-3 text-sm mb-2 border',
            'foundation' => 'callout success',
        ]],
        'flash_error' => ['nowo-ui-flash nowo-ui-flash--error', [
            'bootstrap' => 'alert alert-danger',
            'tailwind' => 'px-4 py-3 text-sm mb-2 border',
            'foundation' => 'callout alert',
        ]],
        'flash_warning' => ['nowo-ui-flash nowo-ui-flash--warning', [
            'bootstrap' => 'alert alert-warning',
            'tailwind' => 'px-4 py-3 text-sm mb-2 border',
            'foundation' => 'callout warning',
        ]],
        'flash_info' => ['nowo-ui-flash nowo-ui-flash--info', [
            'bootstrap' => 'alert alert-info',
            'tailwind' => 'px-4 py-3 text-sm mb-2 border',
            'foundation' => 'callout alert',
        ]],
        'toasts' => ['nowo-ui-toast-stack', []],
        // Progress (2.2, partial `progress`): wrapper (label + value) and the native <progress> meter
        'progress' => ['nowo-ui-progress-field', []],
        'progress_meter' => ['nowo-ui-progress-meter', []],
        // Surfaces
        'card' => ['nowo-ui-card', [
            'bootstrap' => 'card',
            'tailwind' => 'border',
            'foundation' => 'callout',
        ]],
        'card_header' => ['nowo-ui-card__header', [
            'bootstrap' => 'card-header d-flex flex-wrap align-items-start justify-content-between gap-2',
            'tailwind' => 'flex flex-wrap items-start justify-between gap-2 border-b px-4 py-3',
        ]],
        'card_body' => ['nowo-ui-card__body', [
            'bootstrap' => 'card-body',
            'tailwind' => 'px-4 py-3',
        ]],
        'card_footer' => ['nowo-ui-card__footer', [
            'bootstrap' => 'card-footer',
            'tailwind' => 'border-t px-4 py-3',
        ]],
        'card_title' => ['nowo-ui-card__title', []],
        'card_intro' => ['nowo-ui-card__intro', []],
        'cards' => ['nowo-ui-cards', []],
        'section' => ['nowo-ui-section', [
            'bootstrap' => 'mb-4',
            'tailwind' => 'mb-6',
        ]],
        'detail_list' => ['nowo-ui-detail-list', []],
        // Detail list rows (term + value); add `nowo-ui-detail-list--stacked` to detail_list for label over value
        'detail_item' => ['nowo-ui-detail-list__item', []],
        'detail_term' => ['nowo-ui-detail-list__term', []],
        'detail_value' => ['nowo-ui-detail-list__value', []],
        // Show scaffold audit meta list (ShowPage::meta): added to the detail_list classes of that list
        'detail_list_meta' => ['nowo-ui-detail-list--meta', []],
        // 2.21 compact details grid (DetailSection::layout facts / detail_list `modifier: 'facts'`): added to detail_list
        'detail_list_facts' => ['nowo-ui-detail-list--facts', []],
        // 2.21 key figures row (partial `stat_row`, ShowPage::stats): the <dl>, each tile, its label / value / hint
        'stat_row' => ['nowo-ui-stat-row', []],
        'stat' => ['nowo-ui-stat', []],
        'stat_label' => ['nowo-ui-stat__label', []],
        'stat_value' => ['nowo-ui-stat__value', []],
        'stat_hint' => ['nowo-ui-stat__hint', []],
        'kpis' => ['nowo-ui-kpis', []],
        'kpi' => ['nowo-ui-kpi', [
            'bootstrap' => 'card',
            'tailwind' => 'border',
            'foundation' => 'callout',
        ]],
        'kpi_label' => ['nowo-ui-kpi__label', []],
        'kpi_value' => ['nowo-ui-kpi__value', []],
        'kpi_hint' => ['nowo-ui-kpi__hint', []],
        // Whole-tile KPI link (KpiTile::linkTile): classes on the tile <a> only
        'kpi_link' => ['nowo-ui-kpi--link', []],
        'tabs' => ['nowo-ui-tabs', [
            'bootstrap' => 'nav nav-tabs mb-3',
            'tailwind' => 'flex flex-wrap gap-2 border-b mb-3',
            'foundation' => 'tabs',
        ]],
        'tab' => ['nowo-ui-tabs__item', [
            'bootstrap' => 'nav-link',
            'tailwind' => 'px-3 py-2 text-sm no-underline',
            'foundation' => 'tabs-title',
        ]],
        'tab_active' => ['nowo-ui-tabs__item nowo-ui-tabs__item--active', [
            'bootstrap' => 'nav-link active',
            'tailwind' => 'px-3 py-2 text-sm no-underline border-b-2',
            'foundation' => 'tabs-title is-active',
        ]],
        // Second tab level (2.2): section tabs under an area nav (PageHeader::tabs), e.g. the settings sections —
        // pills / sub-nav instead of underlined tabs. The `tabs` partial uses it with `level: 'secondary'`.
        'tabs_secondary' => ['nowo-ui-tabs nowo-ui-tabs--secondary', [
            'bootstrap' => 'nav nav-pills mb-3',
            'tailwind' => 'flex flex-wrap gap-2 mb-3',
            'foundation' => 'menu',
        ]],
        // Tab list of the `locale_tabs` partial (2.5.3): the `tabs` look without its bottom margin — the partial spaces
        // the list from the panels with --nowo-ui-locale-tabs-gap, so a page-level `tabs` margin never applies here
        'locale_tabs_nav' => ['nowo-ui-tabs nowo-ui-locale-tabs__nav', [
            'bootstrap' => 'nav nav-tabs',
            'tailwind' => 'flex flex-wrap gap-2 border-b',
            'foundation' => 'tabs',
        ]],
        // In-page tab panel (2.5, partial `locale_tabs`): each panel next to the `tabs` list of `tab` / `tab_active` buttons
        'tab_panel' => ['nowo-ui-tabs__panel', []],
        // Floating widgets (2.3, partial `menu`): native <details> disclosure root, its <summary> toggle, the item
        // list panel and one item (link / button); `popover` is the panel of a menu with free content
        'menu' => ['nowo-ui-menu', []],
        'menu_toggle' => ['nowo-ui-menu__toggle', [
            'bootstrap' => 'btn btn-outline-secondary btn-sm',
            'tailwind' => 'inline-flex items-center gap-1 font-medium px-2 py-1 text-sm border',
            'foundation' => 'button secondary tiny',
        ]],
        // 2.21: the toggle of a `square: true` icon-only menu, added to btn_secondary + btn_icon (same box as the
        // icon buttons next to it)
        'menu_toggle_square' => ['nowo-ui-menu__toggle--square', []],
        'menu_panel' => ['nowo-ui-menu__panel', []],
        'menu_item' => ['nowo-ui-menu__item', []],
        'popover' => ['nowo-ui-popover', []],
        // Segmented control (2.4, partial `segmented`): radiogroup root and its option buttons (one checkbox behind)
        'segmented' => ['nowo-ui-segmented', []],
        'segmented_option' => ['nowo-ui-segmented__option', []],
        // Option cards (2.64, partial `option_cards`): clickable radio / checkbox cards. Fieldset root, legend, grid, one
        // card (<label>), its native input, icon, title row (header + title + meta), description, badges and host content
        'option_cards' => ['nowo-ui-option-cards', []],
        'option_cards_legend' => ['nowo-ui-option-cards__legend', []],
        'option_cards_grid' => ['nowo-ui-option-cards__grid', []],
        'option_card' => ['nowo-ui-option-card', []],
        'option_card_input' => ['nowo-ui-option-card__input', []],
        'option_card_icon' => ['nowo-ui-option-card__icon', []],
        'option_card_header' => ['nowo-ui-option-card__header', []],
        'option_card_title' => ['nowo-ui-option-card__title', []],
        'option_card_meta' => ['nowo-ui-option-card__meta', []],
        'option_card_description' => ['nowo-ui-option-card__description', []],
        'option_card_badges' => ['nowo-ui-option-card__badges', []],
        'option_card_content' => ['nowo-ui-option-card__content', []],
        // Emoji picker (partial `emoji_picker`, EmojiPickerType): root, toggle, panel, its search box, grid and status.
        'emoji_picker' => ['nowo-ui-emoji-picker', []],
        'emoji_picker_toggle' => ['nowo-ui-btn nowo-ui-btn--secondary nowo-ui-emoji-picker__toggle', [
            'bootstrap' => 'btn btn-outline-secondary',
            'tailwind' => 'inline-flex items-center gap-1 font-medium px-3 py-1.5 text-sm border',
            'foundation' => 'button secondary',
        ]],
        'emoji_picker_panel' => ['nowo-ui-emoji-picker__panel', []],
        'emoji_picker_search' => ['nowo-ui-input nowo-ui-emoji-picker__search', ['bootstrap' => 'form-control']],
        'emoji_picker_grid' => ['nowo-ui-emoji-picker__grid', []],
        'emoji_picker_status' => ['nowo-ui-emoji-picker__status', []],
        // Combobox (2.53, partial `combobox`, ComboboxType): root, the listbox of the answers and the live status.
        'combobox' => ['nowo-ui-combobox', []],
        'combobox_listbox' => ['nowo-ui-combobox__listbox', []],
        'combobox_status' => ['nowo-ui-combobox__status', []],
        // Image input (2.47, partial `image_input`, FileType option nowo_ui_image_input): root, the image box, its preview, the
        // empty text and the "Default" badge, the controls row, its buttons, the remove checkbox row and the live status.
        'image_input' => ['nowo-ui-image-input', []],
        'image_input_frame' => ['nowo-ui-image-input__frame', []],
        'image_input_preview' => ['nowo-ui-image-input__preview', []],
        'image_input_empty' => ['nowo-ui-image-input__empty', []],
        'image_input_badge' => ['nowo-ui-image-input__badge', []],
        'image_input_controls' => ['nowo-ui-image-input__controls', []],
        'image_input_button' => ['nowo-ui-btn nowo-ui-btn--secondary nowo-ui-btn--sm nowo-ui-image-input__button', [
            'bootstrap' => 'btn btn-outline-secondary btn-sm',
            'tailwind' => 'inline-flex items-center gap-1 font-medium px-2 py-1 text-sm border',
            'foundation' => 'button secondary small',
        ]],
        'image_input_remove_field' => ['nowo-ui-image-input__remove-field', []],
        'image_input_status' => ['nowo-ui-image-input__status', []],
        // Show more (partial `show_more`): root, the folded content, the button.
        'show_more' => ['nowo-ui-show-more', []],
        'show_more_content' => ['nowo-ui-show-more__content', []],
        'show_more_toggle' => ['nowo-ui-btn nowo-ui-btn--link nowo-ui-show-more__toggle', ['bootstrap' => 'btn btn-link']],
        // Tree view (2.24, partial `tree`): role=tree root, each li, the treeitem link and the child groups
        'tree' => ['nowo-ui-tree', []],
        'tree_item' => ['nowo-ui-tree__item', []],
        'tree_link' => ['nowo-ui-tree__link', []],
        'tree_group' => ['nowo-ui-tree__group', []],
        // Side panel / drawer (2.25, partials `side_panel`, `side_panel_toggle`, `side_panel_container`): an inline column
        // on desktop, an overlay full-height drawer at <= 767 px
        'side_panel' => ['nowo-ui-side-panel', []],
        'side_panel_header' => ['nowo-ui-side-panel__header', []],
        'side_panel_title' => ['nowo-ui-side-panel__title', []],
        'side_panel_close' => ['nowo-ui-btn nowo-ui-btn--icon nowo-ui-side-panel__close', [
            'bootstrap' => 'btn btn-sm btn-outline-secondary',
            'foundation' => 'button clear tiny',
        ]],
        'side_panel_body' => ['nowo-ui-side-panel__body', []],
        'side_panel_backdrop' => ['nowo-ui-side-panel__backdrop', []],
        'side_panel_toggle' => ['nowo-ui-btn nowo-ui-btn--secondary nowo-ui-side-panel-toggle', [
            'bootstrap' => 'btn btn-outline-secondary',
            'tailwind' => 'inline-flex items-center gap-1 font-medium px-3 py-1.5 text-sm border',
            'foundation' => 'button secondary',
        ]],
        'side_panel_badge' => ['nowo-ui-badge nowo-ui-badge--primary nowo-ui-side-panel-toggle__badge', [
            'bootstrap' => 'badge bg-primary-subtle text-primary-emphasis border border-primary-subtle',
            'bootstrap4' => 'badge badge-primary',
            'tailwind' => 'inline-flex border px-2 py-0.5 text-xs',
            'foundation' => 'badge primary',
        ]],
        'side_panel_container' => ['nowo-ui-side-panel-container', []],
        'side_panel_main' => ['nowo-ui-side-panel-container__main', []],
        // Rail toggle (2.48, partial `rail_toggle`): collapses an in-page column to a thin rail and expands it again
        'rail_toggle' => ['nowo-ui-btn nowo-ui-btn--icon nowo-ui-rail-toggle', [
            'bootstrap' => 'btn btn-sm btn-outline-secondary',
            'foundation' => 'button clear tiny',
        ]],
        // Shell focus mode (2.55, partials `focus_mode_toggle`, `focus_mode_bar`): the page's toggle, the focus bar shown
        // in focus mode (one-line breadcrumb with `keep: [breadcrumb_min]`), its exit and fullscreen buttons
        'focus_mode_toggle' => ['nowo-ui-btn nowo-ui-btn--icon nowo-ui-focus-mode-toggle', [
            'bootstrap' => 'btn btn-sm btn-outline-secondary',
            'foundation' => 'button clear tiny',
        ]],
        'focus_bar' => ['nowo-ui-focus-bar', []],
        'focus_bar_exit' => ['nowo-ui-btn nowo-ui-focus-bar__exit', [
            'bootstrap' => 'btn btn-sm btn-outline-secondary',
            'foundation' => 'button clear tiny',
        ]],
        'focus_bar_fullscreen' => ['nowo-ui-btn nowo-ui-btn--icon nowo-ui-focus-bar__fullscreen', [
            'bootstrap' => 'btn btn-sm btn-outline-secondary',
            'foundation' => 'button clear tiny',
        ]],
        // Compact header (2.27, partials `header_context`, `header_crumbs`, `page_actions`): the filling of the top bar's
        // `app_header_context` slot — page-actions trigger, home link (added to btn_secondary + btn_icon) and the
        // one-line breadcrumb with its "…" disclosure, panel and phone "‹" up link
        'header_context' => ['nowo-ui-header-context', []],
        'header_context_home' => ['nowo-ui-header-context__home', []],
        'header_crumbs' => ['nowo-ui-header-crumbs', []],
        'header_crumbs_list' => ['nowo-ui-header-crumbs__list', []],
        'header_crumbs_item' => ['nowo-ui-header-crumbs__item', []],
        'header_crumbs_link' => ['nowo-ui-header-crumbs__link', []],
        'header_crumbs_current' => ['nowo-ui-header-crumbs__current', []],
        'header_crumbs_up' => ['nowo-ui-header-crumbs__up', []],
        'header_crumbs_more' => ['nowo-ui-header-crumbs__more', []],
        'header_crumbs_panel' => ['nowo-ui-header-crumbs__panel', []],
        'header_crumbs_panel_link' => ['nowo-ui-header-crumbs__panel-link', []],
        // The page-actions menu root (the square popover `menu`; also the split page header's "more" menu, without it)
        'page_actions' => ['nowo-ui-page-actions', []],
        'modal' => ['nowo-ui-modal', []],
        // _modal_shell internals (1.x markup: the Bootstrap structure classes modal-content / modal-header /
        // modal-body / modal-footer stay; the theme adds host classes and attributes)
        'modal_panel' => ['nowo-ui-modal__panel', []],
        'modal_header' => ['nowo-ui-modal__header', []],
        'modal_body' => ['nowo-ui-modal__body', []],
        'modal_footer' => ['nowo-ui-modal__footer', []],
        // Generic native <dialog> (partial `dialog`, 2.1): framework-free alternative to modal_shell
        'dialog' => ['nowo-ui-dialog', []],
        'dialog_header' => ['nowo-ui-dialog__header', []],
        'dialog_title' => ['nowo-ui-dialog__title', []],
        // 2.34: the back arrow of the `dialog` partial (`back_href`).
        'dialog_back' => ['nowo-ui-dialog__back', []],
        'dialog_body' => ['nowo-ui-dialog__body', []],
        // Muted dialog body text (dialog partial `body_muted`), added to dialog_body; framework-free
        'dialog_body_muted' => ['nowo-ui-dialog__body--muted', []],
        'dialog_footer' => ['nowo-ui-dialog__footer', []],
        // Confirm <dialog> root (dialog partial only: never on the full-page confirm, so host dialog CSS such as
        // `:not([open]) { display: none }` cannot hide the page)
        'confirm' => ['nowo-ui-confirm', []],
        // Full-page confirm root (page/confirm.html.twig; next to the `card` slot)
        'confirm_page' => ['nowo-ui-confirm-page', []],
        // Confirm internals (dialog partial and full-page confirm scaffold; on the page only the host classes are added
        // to its own wrappers, the dialog box styles of the semantic classes stay dialog-only)
        'confirm_panel' => ['nowo-ui-confirm__panel', []],
        'confirm_header' => ['nowo-ui-confirm__header', []],
        'confirm_title' => ['nowo-ui-confirm__title', []],
        // Close button (✕) of a 2.0 confirm dialog header (2.2; `dismissible`, default on for View\Confirm input)
        'confirm_close' => ['nowo-ui-confirm__close', []],
        'confirm_body' => ['nowo-ui-confirm__body', []],
        'confirm_message' => ['nowo-ui-confirm__message', []],
        // Type-to-confirm wrapper (label + input; Confirm::expectedValue)
        'confirm_expect' => ['nowo-ui-confirm__expect', []],
        'confirm_expect_label' => ['nowo-ui-confirm__expect-label', []],
        'confirm_footer' => ['nowo-ui-confirm__footer', []],
        // Forms
        'form' => ['nowo-ui-form', []],
        'form_panel' => ['nowo-ui-form-panel', []],
        // Actions row (2.5: no margin utility — the space above is --nowo-ui-form-actions-gap)
        'form_actions' => ['nowo-ui-form__actions', [
            'bootstrap' => 'd-flex flex-wrap gap-2',
            'tailwind' => 'flex flex-wrap gap-2',
        ]],
        // Side-by-side fields (2.5): a grid whose column gap is --nowo-ui-form-column-gap
        'form_columns' => ['nowo-ui-form__columns', []],
        'danger_zone' => ['nowo-ui-danger-zone', [
            'bootstrap' => 'mt-4',
            'tailwind' => 'mt-6',
        ]],
        'danger_zone_title' => ['nowo-ui-danger-zone__title', []],
        'danger_zone_intro' => ['nowo-ui-danger-zone__intro', []],
        // Wizard / auth
        'wizard_steps' => ['nowo-ui-wizard-steps', []],
        'wizard_step' => ['nowo-ui-wizard-steps__item', []],
        'wizard_step_active' => ['nowo-ui-wizard-steps__item nowo-ui-wizard-steps__item--active', []],
        'auth_panel' => ['nowo-ui-auth-panel', [
            'bootstrap' => 'card',
            'tailwind' => 'border',
            'foundation' => 'callout',
        ]],
        'auth_footer' => ['nowo-ui-auth-panel__footer', []],
        'auth_links' => ['nowo-ui-auth-panel__links', []],
        // Skip link (2.6, REQ-A11Y-002): first focusable element of the error layout (and host shells), to #main-content
        'skip_link' => ['nowo-ui-skip-link', []],
        // Error pages (2.6, @NowoUiKit/error/status.html.twig on @NowoUiKit/error/layout.html.twig): <body>, top controls
        // (theme toggle), <main>, the card and its parts; error_home / error_action are the "Back to home" button and the
        // secondary actions (retry, go back) — complete button classes like btn_primary / btn_secondary
        'error_page' => ['nowo-ui-error-page', []],
        'error_top' => ['nowo-ui-error-page__top', []],
        'error_main' => ['nowo-ui-error-page__main', []],
        'error_card' => ['nowo-ui-error-page__card', []],
        'error_figure' => ['nowo-ui-error-page__figure', []],
        'error_image' => ['nowo-ui-error-page__img', []],
        'error_code' => ['nowo-ui-error-page__code', []],
        'error_title' => ['nowo-ui-error-page__title', []],
        'error_lead' => ['nowo-ui-error-page__lead', []],
        'error_hint' => ['nowo-ui-error-page__hint', []],
        'error_actions' => ['nowo-ui-error-page__actions', [
            'bootstrap' => 'd-flex flex-wrap gap-2',
            'tailwind' => 'flex flex-wrap gap-2',
        ]],
        'error_home' => ['nowo-ui-btn nowo-ui-btn--primary', [
            'bootstrap' => 'btn btn-primary',
            'tailwind' => 'inline-flex items-center gap-1 font-medium px-3 py-1.5 text-sm',
            'foundation' => 'button primary',
        ]],
        'error_action' => ['nowo-ui-btn nowo-ui-btn--secondary', [
            'bootstrap' => 'btn btn-outline-secondary',
            'tailwind' => 'inline-flex items-center gap-1 font-medium px-3 py-1.5 text-sm border',
            'foundation' => 'button secondary',
        ]],
        // Confirm dialog wrapper (2.6, partial `confirm_dialog`: Stimulus `confirm-dialog` root, the <dialog> and the
        // default trigger button; `dialog_modifier` is appended to confirm_dialog)
        'confirm_dialog_root' => ['nowo-ui-confirm-dialog-root', []],
        'confirm_dialog' => ['nowo-ui-confirm-dialog', []],
        'confirm_dialog_trigger' => ['nowo-ui-btn nowo-ui-btn--secondary', [
            'bootstrap' => 'btn btn-outline-secondary',
            'tailwind' => 'inline-flex items-center gap-1 font-medium px-3 py-1.5 text-sm border',
            'foundation' => 'button secondary',
        ]],
        // Signed-in app shell (2.6, @NowoUiKit/shell/*: open / close halves, shell, burger). The semantic classes carry
        // no CSS: with `kit_styles` (default) the templates add the kit shell classes (nowo-ui-shell, nowo-ui-header,
        // nowo-ui-aside…) painted by nowo-ui.css; a host shell sets kit_styles: false and its own classes here
        'app_shell' => ['nowo-ui-app-shell', []],
        'app_header' => ['nowo-ui-app-shell__header', []],
        'app_header_start' => ['nowo-ui-app-shell__header-start', []],
        'app_header_end' => ['nowo-ui-app-shell__header-end', []],
        // 2.27: the header slot between start and end (header_context option / nowo_ui_shell_header_context block)
        'app_header_context' => ['nowo-ui-app-shell__header-context', []],
        'app_brand' => ['nowo-ui-app-shell__brand', []],
        'app_burger' => ['nowo-ui-app-shell__burger', []],
        // Burger glyphs (svg / morph mode static icons, + --open / --close) and the <morph-icon data-sidebar-morph>
        'app_burger_icon' => ['nowo-ui-burger__icon', []],
        'app_burger_morph' => ['nowo-ui-burger__morph', []],
        'app_aside' => ['nowo-ui-app-shell__aside', []],
        'app_aside_inner' => ['nowo-ui-app-shell__aside-inner', []],
        'app_aside_label' => ['nowo-ui-app-shell__aside-label', []],
        'app_aside_nav' => ['nowo-ui-app-shell__aside-nav', []],
        // 2.32 full-height sidebar layout: the aside head (second burger + brand), the aside brand and its icon / name
        // parts (the parts also fill the header brand when only brand_icon_* / brand_name are given)
        'app_aside_head' => ['nowo-ui-app-shell__aside-head', []],
        'app_aside_brand' => ['nowo-ui-app-shell__aside-brand', []],
        'app_aside_brand_icon' => ['nowo-ui-app-shell__brand-icon', []],
        'app_aside_brand_name' => ['nowo-ui-app-shell__brand-name', []],
        'app_main' => ['nowo-ui-app-shell__main', []],
        'app_backdrop' => ['nowo-ui-app-shell__backdrop', []],
        // Listing customizer (partial `listing_customizer`): Stimulus `listing-customizer` root, its opener (page-edge
        // tab or button), the Columns / Filters tab list and tabs, the panels, the editable lists, the actions row
        // (reset / apply); listing_notice is the "hidden filters are ignored" notice above the filters
        'listing_customizer' => ['nowo-ui-listing-customizer', []],
        'listing_customizer_toggle' => ['nowo-ui-listing-customizer__toggle', []],
        'listing_customizer_tabs' => ['nowo-ui-listing-customizer__tabs', []],
        'listing_customizer_tab' => ['nowo-ui-listing-customizer__tab', []],
        'listing_customizer_panel' => ['nowo-ui-listing-customizer__panel', []],
        'listing_customizer_list' => ['nowo-ui-listing-customizer__list', []],
        'listing_customizer_actions' => ['nowo-ui-listing-customizer__actions', []],
        'listing_notice' => ['nowo-ui-listing-notice', []],
    ];

    /**
     * Page types (one per scaffold): keys of `theme.pages`, values of the `nowo_ui_page_type` Twig variable the
     * scaffolds set for slot resolution.
     *
     * @var list<string>
     */
    public const PAGE_TYPES = ['list', 'show', 'form', 'settings', 'dashboard', 'confirm', 'wizard', 'auth'];

    /**
     * UiKit runtime scripts printed by the `scripts` partial (`js/nowo-ui-<name>.js`, 2.2): what the document layout
     * loads, and what a host layout with its own script list must load ({{ include(nowo_ui_partial('scripts')) }}).
     * 2.26: `avatar` (the picture fallback of partials/_avatar.html.twig).
     *
     * @var list<string>
     */
    public const SCRIPTS = ['modal', 'confirm', 'dialog', 'toast', 'tabs', 'theme', 'popover', 'segmented', 'autosubmit', 'avatar'];

    /**
     * Partial name => default template (replaceable through `theme.partials`).
     *
     * @var array<string, string>
     */
    public const PARTIALS = [
        'action' => '@NowoUiKitBundle/partials/_action.html.twig',
        'app_shell' => '@NowoUiKitBundle/shell/_shell.html.twig',
        'app_shell_burger' => '@NowoUiKitBundle/shell/_burger.html.twig',
        'app_shell_close' => '@NowoUiKitBundle/shell/_close.html.twig',
        'app_shell_open' => '@NowoUiKitBundle/shell/_open.html.twig',
        'back_link' => '@NowoUiKitBundle/partials/_back_link.html.twig',
        'breadcrumbs' => '@NowoUiKitBundle/partials/_breadcrumbs.html.twig',
        'burger' => '@NowoUiKitBundle/partials/_burger.html.twig',
        'card' => '@NowoUiKitBundle/partials/_card.html.twig',
        'confirm' => '@NowoUiKitBundle/partials/_confirm.html.twig',
        'confirm_dialog' => '@NowoUiKitBundle/partials/_confirm_dialog.html.twig',
        'confirm_shared' => '@NowoUiKitBundle/partials/_confirm_shared.html.twig',
        'detail_list' => '@NowoUiKitBundle/page/_detail_list.html.twig',
        'dialog' => '@NowoUiKitBundle/partials/_dialog.html.twig',
        'emoji_picker' => '@NowoUiKitBundle/partials/_emoji_picker.html.twig',
        'combobox' => '@NowoUiKitBundle/partials/_combobox.html.twig',
        'image_input' => '@NowoUiKitBundle/partials/_image_input.html.twig',
        'edge_tabs_launcher' => '@NowoUiKitBundle/partials/_edge_tabs_launcher.html.twig',
        'empty' => '@NowoUiKitBundle/partials/_empty.html.twig',
        'filters' => '@NowoUiKitBundle/partials/_filters.html.twig',
        'form_actions' => '@NowoUiKitBundle/partials/_form_actions.html.twig',
        'focus_mode_bar' => '@NowoUiKitBundle/partials/_focus_mode_bar.html.twig',
        'focus_mode_toggle' => '@NowoUiKitBundle/partials/_focus_mode_toggle.html.twig',
        'flashes' => '@NowoUiKitBundle/partials/_flashes.html.twig',
        'guest_header' => '@NowoUiKitBundle/partials/_guest_header.html.twig',
        'header_actions' => '@NowoUiKitBundle/partials/_header_actions.html.twig',
        'header_context' => '@NowoUiKitBundle/partials/_header_context.html.twig',
        'header_crumbs' => '@NowoUiKitBundle/partials/_header_crumbs.html.twig',
        'header_slot' => '@NowoUiKitBundle/partials/_header_slot.html.twig',
        'keyset_pager' => '@NowoUiKitBundle/partials/_keyset_pager.html.twig',
        'list_filters' => '@NowoUiKitBundle/page/_list_filters.html.twig',
        'listing_cells' => '@NowoUiKitBundle/partials/_listing_cells.html.twig',
        'listing_customizer' => '@NowoUiKitBundle/partials/_listing_customizer.html.twig',
        'listing_filter_fields' => '@NowoUiKitBundle/partials/_listing_filter_fields.html.twig',
        'listing_head' => '@NowoUiKitBundle/partials/_listing_head.html.twig',
        'locale_tabs' => '@NowoUiKitBundle/partials/_locale_tabs.html.twig',
        'menu' => '@NowoUiKitBundle/partials/_menu.html.twig',
        'modal_shell' => '@NowoUiKitBundle/partials/_modal_shell.html.twig',
        'option_cards' => '@NowoUiKitBundle/partials/_option_cards.html.twig',
        'page_actions' => '@NowoUiKitBundle/partials/_page_actions.html.twig',
        'page_header' => '@NowoUiKitBundle/partials/_page_header.html.twig',
        'page_status' => '@NowoUiKitBundle/partials/_page_status.html.twig',
        'pagination' => '@NowoUiKitBundle/partials/_pagination.html.twig',
        'pagination_compact' => '@NowoUiKitBundle/partials/_pagination_compact.html.twig',
        'progress' => '@NowoUiKitBundle/partials/_progress.html.twig',
        'rail_toggle' => '@NowoUiKitBundle/partials/_rail_toggle.html.twig',
        'remote_form_dialog' => '@NowoUiKitBundle/partials/_remote_form_dialog.html.twig',
        'row_actions' => '@NowoUiKitBundle/partials/_row_actions.html.twig',
        'scripts' => '@NowoUiKitBundle/partials/_scripts.html.twig',
        'segmented' => '@NowoUiKitBundle/partials/_segmented.html.twig',
        'section_form' => '@NowoUiKitBundle/page/_section_form.html.twig',
        'shell' => '@NowoUiKitBundle/partials/_shell.html.twig',
        'side_panel' => '@NowoUiKitBundle/partials/_side_panel.html.twig',
        'side_panel_container' => '@NowoUiKitBundle/partials/_side_panel_container.html.twig',
        'side_panel_toggle' => '@NowoUiKitBundle/partials/_side_panel_toggle.html.twig',
        'show_more' => '@NowoUiKitBundle/partials/_show_more.html.twig',
        'sort_header' => '@NowoUiKitBundle/partials/_sort_header.html.twig',
        'stat_row' => '@NowoUiKitBundle/partials/_stat_row.html.twig',
        'table' => '@NowoUiKitBundle/partials/_table.html.twig',
        'tabs' => '@NowoUiKitBundle/partials/_tabs.html.twig',
        'toasts' => '@NowoUiKitBundle/partials/_toasts.html.twig',
        'tour' => '@NowoUiKitBundle/partials/_tour.html.twig',
        'tree' => '@NowoUiKitBundle/partials/_tree.html.twig',
        'wizard_form' => '@NowoUiKitBundle/page/_wizard_form.html.twig',
        // 2.61 admin components
        'avatar_group' => '@NowoUiKitBundle/partials/_avatar_group.html.twig',
        'bulk_bar' => '@NowoUiKitBundle/partials/_bulk_bar.html.twig',
        'bulk_toggle' => '@NowoUiKitBundle/partials/_bulk_toggle.html.twig',
        'chip' => '@NowoUiKitBundle/partials/_chip.html.twig',
        'code_block' => '@NowoUiKitBundle/partials/_code_block.html.twig',
        'dropzone' => '@NowoUiKitBundle/partials/_dropzone.html.twig',
        'error_summary' => '@NowoUiKitBundle/partials/_error_summary.html.twig',
        'filter_bar' => '@NowoUiKitBundle/partials/_filter_bar.html.twig',
        'form_fieldset' => '@NowoUiKitBundle/partials/_form_fieldset.html.twig',
        'skeleton' => '@NowoUiKitBundle/partials/_skeleton.html.twig',
        'steps' => '@NowoUiKitBundle/partials/_steps.html.twig',
        'tab_panels' => '@NowoUiKitBundle/partials/_tab_panels.html.twig',
        'table_view' => '@NowoUiKitBundle/partials/_table_view.html.twig',
        'timeline' => '@NowoUiKitBundle/partials/_timeline.html.twig',
        'tooltip' => '@NowoUiKitBundle/partials/_tooltip.html.twig',
        // 2.69: one-time secret (runtime secret-once)
        'secret_once' => '@NowoUiKitBundle/partials/_secret_once.html.twig',
    ];

    /**
     * @return list<string>
     */
    public static function names(): array
    {
        return array_keys(self::SLOTS);
    }

    public static function has(string $slot): bool
    {
        return isset(self::SLOTS[$slot]);
    }

    /**
     * The semantic `nowo-ui-*` class(es) of a slot.
     */
    public static function semantic(string $slot): string
    {
        return self::slot($slot)[0];
    }

    /**
     * UiKit framework defaults of a slot for a `css_framework` value ('' for custom / none / no default).
     */
    public static function defaults(string $slot, string $framework): string
    {
        $defaults = self::slot($slot)[1];
        $family = self::family($framework);
        if (null === $family) {
            return '';
        }

        return $defaults[$family] ?? ('bootstrap4' === $family ? ($defaults['bootstrap'] ?? '') : '');
    }

    /**
     * Framework family used to look up defaults, null when the stack gets semantic classes only.
     */
    public static function family(string $framework): ?string
    {
        return match ($framework) {
            'bootstrap', 'bootstrap5', 'tabler' => 'bootstrap',
            'bootstrap4' => 'bootstrap4',
            'tailwind' => 'tailwind',
            'foundation' => 'foundation',
            default => null,
        };
    }

    /**
     * @return list<string>
     */
    public static function partialNames(): array
    {
        return array_keys(self::PARTIALS);
    }

    /**
     * @return array{0: string, 1: array<string, string>}
     */
    private static function slot(string $slot): array
    {
        if (!isset(self::SLOTS[$slot])) {
            throw new InvalidArgumentException(\sprintf('Unknown UiKit theme slot "%s" (known: %s).', $slot, implode(', ', self::names())));
        }

        return self::SLOTS[$slot];
    }
}
