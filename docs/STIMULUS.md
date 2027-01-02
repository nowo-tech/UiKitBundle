# Stimulus / data-attribute contracts — Nowo UiKit Bundle

UiKit ships optional vanilla **IIFEs** as the default no-build path. Hosts **may** attach Symfony UX Stimulus controllers to the same markup; the kit does **not** require Stimulus.

Optional **Stimulus peer** TypeScript sources live under `src/Resources/assets/stimulus-peers/` for hosts that already compile Stimulus. Prefer IIFEs unless you need Stimulus values/actions.

## Table of contents

- [Shared rules](#shared-rules)
- [Clipboard](#clipboard)
- [Tabs](#tabs)
- [Toast stack](#toast-stack)
- [Confirm dialog](#confirm-dialog)
- [Confirm submit (Stimulus peer only)](#confirm-submit-stimulus-peer-only)
- [Page loader](#page-loader)
- [Release status](#release-status)
- [Auto refresh (Stimulus peer only)](#auto-refresh-stimulus-peer-only)
- [Temporary reveal (Stimulus peer only)](#temporary-reveal-stimulus-peer-only)
- [Collapse panel (Stimulus peer only)](#collapse-panel-stimulus-peer-only)
- [Data table (Stimulus peer only)](#data-table-stimulus-peer-only)
- [Responsive table (Stimulus peer only)](#responsive-table-stimulus-peer-only)
- [Table sort (2.20)](#table-sort-220)
- [List pagination (2.23)](#list-pagination-223)
- [Visible when (2.23)](#visible-when-223)
- [Listing customizer (Stimulus peer only)](#listing-customizer-stimulus-peer-only)
- [Filters collapse (Stimulus peer only)](#filters-collapse-stimulus-peer-only)
- [Disclosure icon (Stimulus peer only)](#disclosure-icon-stimulus-peer-only)
- [Product tour (Stimulus peer only)](#product-tour-stimulus-peer-only)
- [Multi-select (Stimulus peer only)](#multi-select-stimulus-peer-only)
- [Date range (Stimulus peer only)](#date-range-stimulus-peer-only)
- [Error retry countdown (2.6)](#error-retry-countdown-26)
- [Auto-submit (2.6)](#auto-submit-26)
- [Icon state bridge and morphicons](#icon-state-bridge-and-morphicons)
- [Open modal on load](#open-modal-on-load)
- [Thinking orb](#thinking-orb)
- [Shell / nested nav](#shell--nested-nav)
- [Theme toggle](#theme-toggle)
- [Theme boot](#theme-boot)
- [Locale / kebab](#locale--kebab)
- [Remote form dialog (2.28)](#remote-form-dialog-228)
- [Confirm shared (2.70)](#confirm-shared-270)
- [Scroll regions (2.28)](#scroll-regions-228)
- [Emoji picker and show more](#emoji-picker-and-show-more)
- [Combobox](#combobox)
- [Image crop](#image-crop)
- [Image input](#image-input)
- [Sortable](#sortable)
- [Stimulus peers — import examples](#stimulus-peers--import-examples)
  - [AssetMapper (`importmap.php`)](#assetmapper-importmapphp)
  - [Vite / Webpack Encore](#vite--webpack-encore)
- [Beacon attribute migration](#beacon-attribute-migration)

## Shared rules

1. Prefer **`data-nowo-ui-*` / `data-nowo-*`** as the public contract.
2. Kit JS is additive: if a Stimulus controller owns behaviour, omit the matching kit script.
3. Window helpers (when kit JS is loaded) are stable for progressive enhancement.
4. Stimulus peers require `@hotwired/stimulus` in the **host** app (not a kit Composer runtime dependency).

## Clipboard

| Attribute | Role |
|-----------|------|
| `data-nowo-ui-clipboard` | Copy host (click) |
| `data-nowo-ui-clipboard-copy` | Optional nested trigger |
| `data-nowo-ui-clipboard-text` | Plain text to copy |
| `data-nowo-ui-clipboard-url` | Same-origin URL; fetch body then copy |
| `data-nowo-ui-clipboard-label` | Idle button label (flash restore) |
| `data-nowo-ui-clipboard-done-label` | Brief success label |

Script: `js/nowo-ui-clipboard.js` → `window.nowoUiCopyText(text, flashTarget?)`.

Stimulus peer: identifier `clipboard-copy` (`clipboard_copy_controller.ts`).

Both the IIFE and the peer update only the label node of a button with an icon (`[data-nowo-ui-label]`, `.nowo-ui-action__label`,
`.nowo-ui-icon--text`, `.visually-hidden`, else its last text outside an icon or badge); the icon stays. Mark other labels with `data-nowo-ui-label`. `temporary-reveal` does the same on its toggle.

## Tabs

Two patterns:

1. **Link navigation** — Twig `_tabs.html.twig` (`href` + `aria-current`). No JS.
2. **In-page panels** — IIFE / Stimulus peer below.

| Attribute | Role |
|-----------|------|
| `data-nowo-ui-tabs` | Root |
| `data-nowo-ui-tabs-active` | Active tab id on root |
| `data-nowo-ui-tabs-trigger` | Trigger control |
| `data-nowo-ui-tabs-panel` | Panel |
| `data-nowo-ui-tab-id` | Shared id on trigger + panel |

| `data-nowo-ui-tabs-list` *(2.5)* | Tab list of a progressive root (`hidden` until upgraded) |
| `data-nowo-ui-tabs-upgrade` *(2.5)* | Root: progressive (panels visible without JS); the runtime sets `data-nowo-ui-tabs-ready` |
| `data-nowo-ui-tabs-tab-class` / `data-nowo-ui-tabs-tab-active-class` *(2.5)* | Root: classes swapped on the triggers (slots `tab` / `tab_active`) |

Script: `js/nowo-ui-tabs.js` → `window.nowoUiActivateTab(root, tabId)`.

2.5 (both the script and the peer): each root drives only its own triggers / panels (nested sets); triggers with
`role="tab"` get a roving `tabindex` and `ArrowLeft` / `ArrowRight` (mirrored in RTL; `ArrowUp` / `ArrowDown` with
`aria-orientation="vertical"` in the script), `Home` / `End`; an `invalid` control inside a hidden panel opens it;
`nowo-ui:tabs:change` (bubbling `CustomEvent` on the root, `detail = {tabId, previousTabId, trigger, panel, reason}`,
reason `click` | `keyboard` | `invalid` | `api`) after every change; the state is re-applied after a DOM morph (Live
Component re-render, Turbo morph): the tab the user chose stays open. The `locale_tabs` partial emits this markup —
see [USAGE](USAGE.md#locale-tabs-25).

Stimulus peer: identifier `tabs` (`tabs_controller.ts`; targets `trigger`, `tab`, 2.5: `list`; value `activeTab`;
action `click->tabs#open`). Legacy Beacon `data-tab-id` is still read as a fallback. When the element is also a kit
root (`data-nowo-ui-tabs`) and `nowo-ui-tabs.js` is loaded, the peer hands every value to `window.nowoUiActivateTab`
and leaves keys / `invalid` / morphs to the script (no double handling).

## Toast stack

| Attribute | Role |
|-----------|------|
| `data-nowo-ui-toast-stack` | Root stack |
| `data-nowo-ui-toast` | One toast |
| `data-timeout` | Auto-hide ms (`0` / missing → kit default 5000) |
| `data-nowo-ui-toast-dismiss` | Dismiss control |
| `data-nowo-ui-toast-placement` *(2.97)* | On the stack: `bottom-center`, `bottom-start`, `top-end`, `top-center` (none = `bottom-end`) |
| `data-nowo-ui-toast-in-dialogs` *(2.97)* | On the stack: it is the last row of an open modal `<dialog>` |
| `data-nowo-ui-toast-row`, `data-nowo-ui-toast-scroll` *(2.97)* | Set by the script: the stack is in a dialog now; it is taller than the screen |
| `data-nowo-ui-toast-when-modal-closes` *(2.97)* | On a `data-nowo-ui-toast-show` button: wait until no modal dialog is open (from a script, for any work: [`nowoUiAfterModals()`](USAGE.md#after-the-dialogs-297)) |

Script: `js/nowo-ui-toast.js` → `window.nowoUiDismissToast(el)`.

Stimulus peer: identifier `toast-stack` (`toast_stack_controller.ts`) — adds pause-on-hover/focus. Targets: `toast`. Prefer kit dismiss attr; peer also accepts Stimulus `dismiss` actions. 2.97: when the script moves the stack into a dialog, a toast of the peer goes on with the time it had left. 2.97.1: with `js/nowo-ui-toast.js` on the page too (required for `theme.toasts.in_dialogs`), the script owns the timers of the toasts it arms and the peer keeps none; without it, the peer does not start the time again while the focus is inside the toast.

## Confirm dialog

| Attribute | Role |
|-----------|------|
| `data-nowo-ui-confirm` on `<dialog>` | Confirm root |
| `data-nowo-confirm-open` + `data-nowo-confirm-target` | Open trigger |
| `data-nowo-confirm-close` | Close control |

Script: `js/nowo-ui-confirm.js` → `nowoUiOpenConfirm` / `nowoUiCloseConfirm`.

Destructive **POST + CSRF** stays in the host form inside the dialog (REQ-SEC-005).

Stimulus peer: identifier `confirm-dialog` (`confirm_dialog_controller.ts`) — typed confirmation, portal to `document.body`, optional `nowoUiOpenConfirm`/`nowoUiCloseConfirm` when the IIFE is also loaded. Close also accepts legacy `data-confirm-dialog-close`.

## Confirm submit (Stimulus peer only)

2.23: in `dialog` mode the approval is cleared right after the replayed submit (audit CK L2). Forms printed for this
peer by row actions fail closed in `js/nowo-ui-confirm.js` while the peer is missing (`window.confirm()`, audit CK L1).

No kit IIFE. Two modes (2.8): `native` (default, `window.confirm`) and `dialog` (the kit `<dialog>`, see below).

| Stimulus | Role |
|----------|------|
| `data-controller="confirm-submit"` | Form root **or** a single submit button |
| `data-confirm-submit-message-value` | Confirm message (trimmed; empty → no prompt, event passes) |
| `data-confirm-submit-blocked-value` | When true, always block submit |
| `data-confirm-submit-mode-value` | `native` or `dialog` for this element (default: the factory's `mode`, else `native`) — 2.8 |
| `data-confirm-submit-danger-value` | Dialog mode: `false` paints Confirm as the primary button instead of the danger one (default `true`) — 2.8 |
| `data-confirm-submit-title-value` / `data-confirm-title` | 2.70: dialog heading (the message becomes the body); native mode asks "title, blank line, message"; a title alone is asked too |
| `data-confirm-submit-confirm-label-value` / `data-confirm-label` | 2.70: Confirm button label (default `<html data-confirm-ok>`, else "Confirm") |
| `data-confirm-submit-cancel-label-value` / `data-confirm-cancel-label` | 2.70: Cancel button label (default `<html data-confirm-cancel>`, else "Cancel") |
| `data-action="submit->confirm-submit#confirm"` | Hook on the form (every submit) |
| `data-action="click->confirm-submit#confirm"` | Hook on one button (e.g. “Reset” next to “Save”; other buttons submit without prompt) |

Peer: `confirm_submit_controller.ts`. Replaces inline `onsubmit="return confirm(…)"` / `onclick=` handlers, which a strict CSP (`script-src` without `'unsafe-inline'`) blocks.

```twig
<form method="post" data-controller="confirm-submit"
      data-confirm-submit-message-value="{{ 'Delete?'|e('html_attr') }}"
      data-action="submit->confirm-submit#confirm">…</form>

<button type="submit" name="reset" value="1" data-controller="confirm-submit"
        data-confirm-submit-message-value="{{ 'Reset?'|e('html_attr') }}"
        data-action="click->confirm-submit#confirm">Reset</button>
```

**Dialog mode (2.8).** The event is held, the question opens in a native `<dialog>` (focus on Cancel, Escape and the
backdrop cancel, `danger` paints Confirm red) and, on Confirm, the same submit — with its submitter — or click is
replayed once. Labels come from `<html data-confirm-ok="…" data-confirm-cancel="…">` (e.g. the kit's `action.confirm`
/ `action.cancel`), English otherwise. Turn it on for the whole app with the factory, and pass your classes if your
dialog is not the kit one:

```ts
// assets/controllers/confirm_submit_controller.ts
import { createConfirmSubmitController } from '…/stimulus-peers/confirm_submit_controller';

export default createConfirmSubmitController({
  mode: 'dialog',
  classes: { dialog: 'confirm-dialog', panel: 'confirm-dialog__panel', confirm: 'btn-primary', danger: 'btn-danger' },
});
```

```twig
<html data-confirm-ok="{{ 'action.confirm'|trans({}, 'NowoUiKitBundle') }}"
      data-confirm-cancel="{{ 'action.cancel'|trans({}, 'NowoUiKitBundle') }}">
```

The same dialog is available to your own code: `askConfirm(message, { danger, title, confirm, cancel, classes,
dismissible, closeLabel })` from `stimulus-peers/ask_confirm.ts` returns a `Promise<boolean>`; `KIT_CONFIRM_CLASSES`
lists the default classes (`nowo-ui-confirm*`, `nowo-ui-btn*`).

**Without the peers (2.34).** `window.nowoUiAskConfirm(message, options)` is the same function, from `js/nowo-ui-confirm.js`
(in the default `scripts`), same options and answer. Use it for an action whose target is only known at runtime; a form
known when rendering takes `View\Confirm`. The script may not be loaded, so treat a missing function as "not confirmed":

```js
if (await window.nowoUiAskConfirm?.('Delete this link?', { danger: true })) { /* the host writes */ }
```

**Close button (2.31, dialog rule v2).** The header has a × after the title (like the `confirm` / `confirm_dialog`
partials); it cancels (`false`). Its accessible name (`aria-label` and `title`) is `closeLabel`, else
`<html data-confirm-close="…">`, else "Close"; its class is `classes.close` (kit default `nowo-ui-confirm__close`,
absolutely placed at the top right of the panel). `dismissible: false` drops it for one call,
`<html data-confirm-dismissible="false">` for the page — only the exact values `"false"` and `"0"` turn it off; any
other value (empty, `"no"`, `"False"`…) keeps the ×. Focus still starts on Cancel.

```twig
<html data-confirm-ok="…" data-confirm-cancel="…"
      data-confirm-close="{{ 'action.close'|trans({}, 'NowoUiKitBundle') }}">
```

## Page loader

| Attribute | Role |
|-----------|------|
| `data-nowo-ui-page-loader` | Overlay root |
| `data-nowo-ui-page-loader-show` / `…-hide` | Optional triggers |
| class `is-active` | Visible state |

Twig: `visual: spinner` (default) or `visual: orb` (+ optional `orb_state` / `orb_size` / `orb_theme`), or a minimal
indicator `bar` | `bar_loop` | `bar_spinner` | `corner_spinner` | `dots` | `glow` | `corner_mark` (see
[USAGE.md](USAGE.md#page-loader-and-page-transitions)). `stimulus: true` adds `data-controller="page-loader"` with
timing that matches the visual (`min_visible_ms` / `leave_ms` to override).

Script: `js/nowo-ui-page-loader.js` → `nowoUiShowPageLoader` / `nowoUiHidePageLoader`. With `visual: orb`, also load `js/nowo-ui-orb.js`.

Stimulus peer: identifier `page-loader` (`page_loader_controller.ts`) — min-visible timing, same-origin link interception, leave animation. Link clicks are decided after dispatch (in the `link-delay` timeout): a click any handler cancels with `preventDefault()` never shows the overlay (since 2.48.1); opt a link out with `data-no-page-loader` (bare or `="true"`). Resolves `[data-nowo-ui-page-loader]` when no `overlay` target. The leave (`.is-leaving`) ends on the overlay's own `opacity` `transitionend` (children may use transitions freely) or after `leave-ms` + 80 ms.

## Release status

Optional `release_check` feature ([CONFIGURATION.md](CONFIGURATION.md#release-check)).

| Attribute | Role |
|-----------|------|
| `data-nowo-ui-release` on `<dialog>` | Root (also `data-nowo-ui-confirm` for open/close) |
| `data-nowo-ui-release-url` | Same-origin JSON endpoint (`nowo_ui_kit_release_status`) |
| `data-nowo-ui-release-messages` | JSON map of translated strings (`%version%`, `%count%`, `%when%` placeholders) |
| `data-nowo-ui-release-part` | `loading` / `content` / `summary` / `detail` / `meta` / `error` / `compare` / `release` |
| `data-nowo-ui-release-state` | Set by the IIFE: `loading` / `loaded` / `error` |
| `data-nowo-ui-release-update` | On the compare link after load: `true` when an update exists (style hook) |

Script: `js/nowo-ui-release.js` → `window.nowoUiLoadReleaseStatus(dialog)`; loads once on the dialog `toggle` (open) event. Skips dialogs whose `data-controller` includes `release-status`.

Stimulus peer: identifier `release-status` (`release_status_controller.ts`). Put it **on the `<dialog>`** (`confirm-dialog` portals the dialog to `body`) with `data-action="toggle->release-status#onToggle"`. Values `url` / `messages` override the kit attributes; Stimulus targets (`loading`, `summary`, …) override `data-nowo-ui-release-part`. Render the Twig partial with `stimulus: true` to get this wiring.

## Auto refresh (Stimulus peer only)

No kit IIFE. Periodically re-renders server regions of the current page: same-origin `GET` of the current URL or of the
`url` value (header `X-Requested-With: auto-refresh`), then every `[data-auto-refresh-region]` **with an id** inside the
controller root is replaced by the element with the same id in the response. Paused while the tab is hidden or after the
toggle.

Same-origin is enforced (audit GT-L4). A `url` on another origin, or not http(s), sends nothing and warns once in the
console. The request uses `mode: 'same-origin'`: a redirect to another origin fails and the current view stays, while a
same-origin redirect still works. Each region goes through the fragment filter before it is imported, the same one as
remote form dialogs ([USAGE](USAGE.md), "Fragment trust"): no `<script>` (a `type="application/json"` data block
included), `iframe[srcdoc]`, non-http(s) `<iframe>`, `meta[http-equiv]`, `<base>`, `<object>`, `<embed>`, `on*`,
`javascript:` URLs or SVG animations of `href`. If the region element itself is one of those, the old one stays. Links,
forms, images, SVG and Stimulus attributes are untouched.

| Stimulus | Role |
|----------|------|
| `data-controller="auto-refresh"` | Root containing the regions |
| `data-auto-refresh-interval-value` | Interval in ms (default `10000`, floor `2000`) |
| `data-auto-refresh-url-value` | Optional URL to fetch (default: current location) |
| `data-auto-refresh-region` + `id` | Region swapped on each tick |
| `data-auto-refresh-target="toggle"` + `data-action="auto-refresh#toggle"` | Pause / resume (`aria-pressed`) |
| `data-auto-refresh-target="status"` | Receives the last refresh time (`toLocaleTimeString()`) |
| event `auto-refresh:refreshed` | Dispatched on the root after a swap (`detail.regions`) |

Peer: `auto_refresh_controller.ts`. Swapped regions are new nodes: Stimulus controllers inside them reconnect.

```twig
<div data-controller="auto-refresh" data-auto-refresh-interval-value="10000">
    <span data-auto-refresh-target="status"></span>
    <button type="button" data-auto-refresh-target="toggle" data-action="auto-refresh#toggle" aria-pressed="true">Auto</button>
    <section id="stats" data-auto-refresh-region>…</section>
</div>
```

## Temporary reveal (Stimulus peer only)

No kit IIFE (1.15). Shows a secret masked, reveals it on demand and hides it again after `duration`.

| Stimulus | Role |
|----------|------|
| `data-controller="temporary-reveal"` | Root |
| `data-temporary-reveal-secret-value` | The secret (removed from the DOM after hide with `clear-on-hide`) |
| `data-temporary-reveal-duration-value` | Auto-hide after ms (default `30000`; `0` = never) |
| `data-temporary-reveal-show-label-value` / `-hide-label-value` | Toggle labels (default `Show` / `Hide`) |
| `data-temporary-reveal-start-revealed-value` | Reveal on connect (e.g. right after creating a key) |
| `data-temporary-reveal-clear-on-hide-value` | After the first hide: drop the secret attribute, empty and disable copy buttons inside the root (`data-clipboard-copy-text-value`, `data-nowo-ui-clipboard-text`), show `cleared-label` |
| `data-temporary-reveal-cleared-label-value` | Text shown once cleared (default `Hidden`) |
| target `display` | Receives the masked / clear value (`data-revealed` / `data-cleared` style hooks) |
| target `toggle` + `data-action="temporary-reveal#toggle"` | Button (`aria-pressed`, label) |

Masking keeps URLs readable (`https://user:••••••••@host/…`); any other secret is replaced by bullets.

The secret sits in a `data-*` attribute until it is cleared. For a value that must be in the HTML only once (a new API
token), use the `secret_once` partial and its kit runtime `secret-once` instead (2.69, [USAGE](USAGE.md#one-time-secrets-269)).
Peer: `temporary_reveal_controller.ts` (exports `maskSecret()`).

## Collapse panel (Stimulus peer only)

No kit IIFE (1.15). A collapsible panel whose open state survives navigation: every panel id is stored in one
localStorage JSON map, so the same panel keeps its state across pages. Without a saved state the **server default**
applies — render per-user defaults as a value, no global JS.

| Stimulus | Role |
|----------|------|
| `data-controller="collapse-panel"` | Root (gets `is-collapsed`) |
| `data-collapse-panel-id-value` | Panel id (no id = no persistence) |
| `data-collapse-panel-storage-key-value` | localStorage key (default `nowo-ui.collapse-panels`) |
| `data-collapse-panel-collapsed-value` | Server default when nothing is saved (default `false` = open) |
| `data-collapse-panel-open-icon-value` / `-closed-icon-value` | Icon target text (default `▾` / `▸`) |
| targets `body` (hidden when collapsed), `button` (`aria-expanded`), `icon` | |
| `data-action="collapse-panel#toggle"` | Toggle (persists, dispatches `collapse-panel:toggled` with `detail.open` / `detail.id`) |

Peer: `collapse_panel_controller.ts`. The state is only written when the user toggles, so changing the server default
reaches every panel the user never touched.

```twig
<section data-controller="collapse-panel" data-collapse-panel-id-value="raw"
         data-collapse-panel-collapsed-value="{{ 'raw' in collapsed_panels ? 'true' : 'false' }}">
    <button type="button" data-collapse-panel-target="button" data-action="collapse-panel#toggle">
        <span data-collapse-panel-target="icon"></span> Raw data
    </button>
    <div data-collapse-panel-target="body">…</div>
</section>
```

## Data table (Stimulus peer only)

No kit IIFE (1.15). Responsive [DataTables](https://datatables.net/) layout for server-rendered tables: sorting,
searching and paging stay server-side (`paging`, `searching`, `ordering`, `info`, `lengthChange` off), DataTables
only folds overflowing columns into child rows (`<th data-priority>` sets the order).

**Optional dependencies** (peer dependencies of the kit assets, not installed by the kit): `datatables.net-dt`
(^2.3) and `datatables.net-responsive-dt` (^3.0). The peer imports their JS only; load their stylesheets in the host
(`datatables.net-dt/css/dataTables.dataTables.min.css`, `datatables.net-responsive-dt/css/responsive.dataTables.min.css`)
or style the table yourself. Hosts that do not register this peer never need the packages.

| Stimulus | Role |
|----------|------|
| `data-controller="datatable"` | Stable wrapper **around** the table (DataTables moves the table node) |
| target `table` | The `<table>` |
| `data-datatable-options-value` | JSON merged over the defaults (e.g. `{"responsive":{"details":{"type":"column"}}}`) |
| `data-action="click->datatable#stop"` | On links / buttons inside rows: keep Responsive from toggling the child row |

Mounted on the next animation frame, destroyed (`destroy(false)`) on disconnect. Peer: `datatable_controller.ts`
(exports `DATATABLE_DEFAULT_OPTIONS`).

## Responsive table (Stimulus peer only)

No kit IIFE (1.17). *Scroll* ↔ *Responsive* table with a row detail dialog — markup from
`partials/_responsive_table.html.twig`, `_row_detail_head.html.twig`, `_row_detail_cell.html.twig`
([USAGE.md](USAGE.md#responsive-table)).

| Stimulus | Role |
|----------|------|
| `data-controller="responsive-table"` | Root (gets `data-table-mode`, `data-rt-has-hidden`, `data-rt-overflow`; `data-rt-measuring` during a fit — 1.17.5) |
| `data-responsive-table-mode-value` | `scroll` \| `responsive` \| empty (default: responsive when `phone-query` matches, else scroll) |
| `data-responsive-table-url-value` | Save endpoint (JSON `{"mode": …}`, `X-CSRF-TOKEN` header); empty = client-side only |
| `data-responsive-table-token-value` / `-token-url-value` | CSRF token / GET URL answering `{"token": "…"}` (one refresh on 403) |
| `data-responsive-table-method-value` | HTTP method of the save (default `PUT`) |
| `data-responsive-table-cookie-value` / `-cookie-path-value` | Without a URL: listing cookie that keeps the mode (`mode` member, [listing customizer](#listing-customizer-stimulus-peer-only)) / its path (default `/`) |
| `data-responsive-table-phone-query-value` | Default-responsive media query (default `(max-width: 767px)`) |
| `data-responsive-table-part-selector-value` | Stacked header parts joined in dialog labels (default `[data-cell-part]`) |
| `data-responsive-table-messages-value` | `{toResponsive, toScroll, details, saveError}` (toggle name / title, detail button prefix, save error text — 1.17.1) |
| targets `scroller`, `table`, `toggle` (optional), `dialog`, `dialogTitle`, `dialogBody` | |
| header cells `th[data-column]` (+ `data-required="1"`), row cells `td[data-column]` | Columns (document order = hiding order, from the end) |
| `[data-responsive-detail]` cell with a `button[data-action="responsive-table#open"]` | Row detail button (last cell) |
| `data-action="responsive-table#toggle"` / `#close` | Mode toggle / dialog close |

Events: `responsive-table:changed` (`detail.mode`, optimistic), `responsive-table:save-failed` (`detail.mode`,
`detail.previous`, `detail.message` = `messages.saveError` or empty — 1.17.1; the mode is already switched back).
Hosts show their toast from a listener, or subclass the peer and override the protected `saveFailed(mode, previous)`. Peer: `responsive_table_controller.ts` (exports
`RESPONSIVE_TABLE_PHONE_QUERY`, type `TableMode`). No inline styles (CSP); ResizeObserver + rAF; everything undone on
disconnect (an open dialog is closed and its cells put back).

## Table sort (2.20)

No kit IIFE (Stimulus peer only). Client-side sorting of a table rendered whole (never a paginated one: those sort on
the server, `Listing\SortRequest`) — markup from the `table` partial / list scaffold with `clientSort: true`, from
`listing_head` with `client_sort: true`, or a host `<th data-sortable>` with the `sort_header` partial
([USAGE.md](USAGE.md#client-side-tables)).

| Stimulus | Role |
|----------|------|
| `data-controller="table-sort"` | On the `<table>` |
| `th[data-sortable]` + `button[data-action="table-sort#sort"]` | Sortable header and its button (native: Enter / Space) |
| `aria-sort` on the `<th>` | State (`ascending` / `descending`); CSS shows the matching arrow and hidden hint |
| `data-sort-type` on the `<th>` | `number`, `date` or `text` (default automatic: numbers when both values are numeric, else natural text in the document language) |
| `data-sort-first="desc"` on the `<th>` | First click sorts descending |
| `data-sort-value` on a `<td>` | Value to sort by instead of the cell text |
| `tr[data-sort-pin]` | Row kept at the end of its `<tbody>` (totals) |

Empty values stay last in both directions; equal values keep their first-rendered order; column spans are counted.
Event: `table-sort:sorted` (`detail.column`, `detail.direction`). Peer: `table_sort_controller.ts` (also exports
`compareSortValues()`, `parseSortValue()`). No script-built markup (CSP).

## List pagination (2.23)

Identifier `list-pagination` (`list_pagination_controller.ts`). Printed by the `pagination` / `pagination_compact`
partials for `View\Pagination::withMode('infinite' | 'responsive')` (never for the default `pager`). Root attributes:
`data-nowo-ui-pagination-mode` (`infinite` | `responsive`), `-narrow` / `-wide` (`pager` | `infinite`), `-query`
(media query of the narrow side), `-auto` (automatic loads, default 3), `-next` (next page URL), `-loaded-text`
(`%count%`), `-error-text`. Children: `.nowo-ui-pagination__nav` (pager links, the no-JS fallback),
`[data-nowo-ui-pagination-more-region]` with `[data-nowo-ui-pagination-sentinel]` and the "Load more" button
`[data-nowo-ui-pagination-more]`, the live region `[data-nowo-ui-pagination-status]`. Rows: `[data-nowo-ui-list-rows]`
in the nearest ancestor. Runtime state: `data-nowo-ui-pagination-active` (`pager` | `infinite`),
`data-nowo-ui-pagination-loading`, `aria-busy` on the rows. Event: `nowo-ui:rows-appended` on the rows region (bubbles;
detail `{rows, page, url}`). Request header `X-Nowo-Ui-Pagination: 1`. Imported rows, confirm dialogs and pager links go
through the fragment filter (audit GT-I6), nested `<template>` content included, plus `srcdoc` and script URLs of `src`,
`data` and `poster`. 2.77: `-cursor-params` (space-separated query parameter names, e.g. keyset cursors) are dropped
from the address written by `history.replaceState`; the peer still only follows the server-built `-next` URL
(same-origin only). A response without an info line (no total) hides the old one. See
[USAGE](USAGE.md#pagination-modes-223) and [keyset cursors](USAGE.md#keyset-cursors-with-infinite-scroll-277).

## Visible when (2.23)

Identifier `visible-when` (`visible_when_controller.ts`) on the form. Rows: `data-nowo-ui-visible-when-field` (name or
id of the controlling input) and `data-nowo-ui-visible-when-in` (JSON list or comma list). Non-matching rows get
`hidden` + `inert` + `aria-hidden="true"`; inputs are never disabled or cleared. Re-syncs on connect, `change` and
`input`; event `visible-when:synced` (detail `{hidden}`). Rules chain (2.43.1): a row whose controlling input is inside
a hidden row is hidden too. PHP `Form\VisibleWhen`, Twig `nowo_ui_visible_when()`. See
[USAGE](USAGE.md#provider-dependent-fields-223).

## Listing customizer (Stimulus peer only)

No kit IIFE. Column / filter editor of a customizable listing — markup from `partials/_listing_customizer.html.twig`
([USAGE.md](USAGE.md#listing-customizer)).

| Stimulus | Role |
|----------|------|
| `data-controller="listing-customizer"` | Root (gets `data-listing-dirty` while edits are unapplied) |
| `data-listing-customizer-state-value` | `ListingCustomizerView::clientState()`: `{listingKey, stored, mode, columns: [{key, label, required, visible, merged}], filters: [{key, label, required, visible}]}` |
| `data-listing-customizer-cookie-value` / `-cookie-path-value` / `-cookie-max-age-value` | Listing cookie written on Apply / Reset (default path `/`, one year; SameSite=Lax, Secure on https) |
| `data-listing-customizer-url-value` | Host store instead of the cookie: Apply sends `{"columns": […], "filters": […]}` (JSON, `X-CSRF-TOKEN`), Reset sends `reset-method` without a body |
| `data-listing-customizer-token-value` / `-token-url-value` | CSRF token / GET URL answering `{"token": "…"}` (one refresh on 403) |
| `data-listing-customizer-method-value` / `-reset-method-value` | HTTP methods (default `PUT` / `DELETE`) |
| `data-listing-customizer-messages-value` | `{required, moveUp, moveDown, stack, dragHandle, moved, unsaved, saving, saveError, tooLarge, sessionExpired, resetConfirm, confirmOk, cancel}` (`moved` gets `%label%`, `%position%`, `%count%`) |
| targets `dialog`, `toggle` (optional), `tabButton` (`data-panel`), `panel` (`data-panel`), `list` (`data-kind="columns\|filters"`), `status`, `resetButton`, `applyButton`, `scope` (2.33, `<select>`), `scopeState` (2.33) | |
| `data-listing-customizer-scopes-value` / `-scope-value` (2.33) | `[{key, label, stored, columns, filters, saveUrl?, resetUrl?, params?, saveConfirm?, resetConfirm?}]` and the initial key: one layout per scope ([USAGE](USAGE.md#scopes-233)); messages `stored`, `inherited`, `discardConfirm` |
| `<template data-listing-customizer-icon="grip\|up\|down\|stack">` | Icons cloned into every editor row |
| `data-action="listing-customizer#open"` / `#openFilters` / `#close` / `#toggle` (2.33) / `#selectTab` / `keydown->listing-customizer#tabKeydown` / `#apply` / `#reset` / `#changeScope` (2.33) | |

Rows are rendered by the peer: checkbox (required: checked, disabled), drag handle (HTML5 drag and drop within one
list), *stack under previous* toggle (columns, `aria-pressed`), up / down buttons; Alt+ArrowUp / Alt+ArrowDown on a
row moves it; focus stays on the moved row and the live `status` announces "<label> moved to position n of m".
Reset asks first (`askConfirm`). After a save the page reloads (protected `reload()`); events
`listing-customizer:saved` (`detail.layout`, cancelable: `preventDefault()` skips the reload) and
`listing-customizer:save-failed` (`detail.message`). Peer: `listing_customizer_controller.ts` (exports `formatMessage`,
`moveItem`, `toPayload`, types `ListingItem`, `ListingClientState`); cookie helpers in `listing_cookie.ts`
(`readListingCookie`, `writeListingCookie`, `patchListingCookie`, `deleteListingCookie`, `LISTING_COOKIE_MAX_BYTES`).
No inline styles or handlers (CSP).

## Filters collapse (Stimulus peer only)

No kit IIFE (1.17). Markup from `partials/_filters_collapse.html.twig` ([USAGE.md](USAGE.md#foldable-filter-card)).

| Stimulus | Role |
|----------|------|
| `data-controller="filters-collapse"` | Root, first child of the `<form>` (gets `is-collapsed`) |
| `data-filters-collapse-key-value` | Page key stored in the cookie (empty = not remembered) |
| `data-filters-collapse-cookie-value` | Cookie name (default `nowo_ui_filters_collapsed`; comma-separated keys, `path`, one year, `SameSite=Lax`) |
| `data-filters-collapse-cookie-path-value` / `-max-age-value` | Cookie path (default `/`) / lifetime in seconds |
| `data-filters-collapse-messages-value` | `{collapse, expand, none, one, many}` (`many` gets `%count%`) |
| targets `toggle` (`aria-expanded`, label), `summary` (optional "N active filters" line) | |
| `data-action="filters-collapse#toggle"` | Fold / unfold (dispatches `filters-collapse:toggled` with `detail.collapsed`, `detail.key`, `detail.count`) |

Peer: `filters_collapse_controller.ts` (exports `FILTERS_COLLAPSE_COOKIE`, `foldedKeys(cookie?)`,
`activeFilterCount(form)`). 2.97: a field inside `data-nowo-ui-filter-uncounted` does not count.

## Disclosure icon (Stimulus peer only)

No kit IIFE (1.17). `data-controller="disclosure-icon"` on a toggle that contains `partials/_disclosure_icon.html.twig`:
on a `<summary>` it follows its `<details>` (`toggle` event), on any other element its `aria-expanded` (e.g. a
`collapse-panel` button). It only reports the state (`disclosure` / `open` | `closed`) to the icon state bridge —
the static chevrons follow the state through CSS without it. Peer: `disclosure_icon_controller.ts`.

## Product tour (Stimulus peer only)

No kit IIFE (2.13). Guided per-page tour on [driver.js](https://driverjs.com) (optional host dependency `driver.js`
^1.3, imported on demand; the host loads `driver.js/dist/driver.css`). Markup from `partials/_tour.html.twig`
(`nowo_ui_partial('tour')`, [USAGE.md](USAGE.md#guided-tour)).

| Stimulus | Role |
|----------|------|
| `data-controller="product-tour"` | Root (gets `data-tour-active` while a tour runs) |
| `data-product-tour-key-value` | Tour key (one entry of the seen map) |
| `data-product-tour-steps-value` | `[{element?, popover: {title, description, side?, align?}}]`; missing elements are skipped, no `element` = centred |
| `data-product-tour-auto-start-value` | Start once on connect while the key is not seen (default true) |
| `data-product-tour-force-value` / `-force-param-value` | Start even when seen / query parameter removed from the URL when the tour ends |
| `data-product-tour-storage-key-value` | localStorage key of the seen map `{key: timestamp}` (default `nowo-ui-tour-seen`) |
| `data-product-tour-seen-url-value` | Optional server endpoint: `{"key": …}` (JSON, `X-CSRF-TOKEN`, keepalive) once per page |
| `data-product-tour-seen-token-value` / `-seen-token-url-value` / `-seen-method-value` | CSRF token / GET URL answering `{"token": "…"}` (one refresh on 403) / method (default `POST`) |
| `data-product-tour-labels-value` | `{next, previous, done, close, progress}` (`progress` with `{{current}}` / `{{total}}`) |
| `data-product-tour-html-value` | Titles / descriptions are trusted HTML (default: escaped text) |
| `data-product-tour-popover-class-value` | driver.js `popoverClass` (default `nowo-ui-tour-popover`) |
| target `tab` | The "Tour this page" edge tab (optional) |
| `data-action="product-tour#start"` / `#stop` | Start or replay (no-op while running) / close |
| `nowo-ui-tour:start@window->product-tour#start` | Set by the partial: `window.dispatchEvent(new Event('nowo-ui-tour:start'))` starts it from anywhere |

Events: `product-tour:started` (`detail.key`, `detail.steps`), `product-tour:ended` (`detail.key`, `detail.completed`),
`product-tour:save-failed` (`detail.key`), `product-tour:unavailable` (`detail.key`, `detail.error`). Reduced motion
(`prefers-reduced-motion` or `[data-motion="reduce"]`) sets `animate: false`. A highlighted element inside closed
`<details>` opens them until the tour ends. Any close (button, Esc, overlay, Done, `#stop`) marks the tour seen, also
during driver.js's opening animation (the peer does not depend on driver.js's `onDestroyed`, which is skipped then;
driver.js 1.8 to 1.10). Disconnecting (Turbo navigation) tears the tour down without marking it seen, as does
another driver.js instance replacing it (1.10 reason `replaced`). Peer: `product_tour_controller.ts` (exports `PRODUCT_TOUR_STORAGE_KEY`, `seenTours(storageKey?)`,
`markTourSeen(key, seen?, storageKey?)`; subclasses may override the protected `driverFactory()`).

## Multi-select (Stimulus peer only)

No kit IIFE (2.14). Progressive multi-select on [Tom Select](https://tom-select.js.org) (optional host dependency
`tom-select` ^2.3, checked against 2.6; imported on demand the first time a select connects): chips with a remove
button, search inside the control, keyboard navigation. Without JavaScript or Tom Select the native select stays.
Markup: any `<select>` (typically `multiple`), written by the ChoiceType option `nowo_ui_multi_select`
([USAGE](USAGE.md#multi-select-filter-214)). Skin: `css/nowo-ui-multi-select.css` (standalone).

| Stimulus | Role |
|----------|------|
| `data-controller="multi-select"` | The `<select>` (any other element: no-op) |
| `data-multi-select-labels-value` | `{remove, noResults}` (default English `Remove` / `No results`; the form option writes the `multi_select.*` translations) |
| `data-multi-select-options-value` | Tom Select settings merged over the peer's defaults (`{"maxItems": 3}`, `{"plugins": …}`) |
| `data-multi-select-dropdown-parent-value` | `auto` (default: `<body>`, inline inside `<dialog>` / `[popover]`), `body`, `inline` |
| `placeholder` / `data-placeholder` (select) | Text of the empty control |

Defaults: `remove_button` plugin, `create: false`, `persist: false`, `maxOptions: null`, `hideSelected` and
`closeAfterSelect: false` for a multiple select (`maxItems: 1` and close after select for a single one). The wrapper
gets `ts-wrapper nowo-ui-multi-select` (+ `--invalid` with `aria-invalid="true"` on the select); the select's own
classes stay on the hidden select. Events: `multi-select:ready` (`detail.instance`), `multi-select:unavailable`
(`detail.error`). Disconnecting (Turbo navigation, morph) destroys Tom Select and keeps the chosen values on the
native select. Peer: `multi_select_controller.ts` (getter `tomSelect`; subclasses may override the protected
`tomSelectFactory()`; types `TomSelectInstance`, `TomSelectConstructor`).

## Date range (Stimulus peer only)

No kit IIFE (2.15). Enhances the two native date inputs of a `DateRangeType` field
([USAGE](USAGE.md#date-range-filter-215)) into one filter control: the chosen range in the viewer's locale
(`Intl.DateTimeFormat`: `01/02/2026 – 15/02/2026`, `From 01/02/2026`, or the placeholder when empty), a clear button
and a range calendar in a popover. Calendar: [Cally](https://wicky.nillia.ms/cally/) (`<calendar-range>` /
`<calendar-month>`, optional host dependency `cally` ^0.10, checked against 0.10.1; imported the first time a panel
opens). Without JavaScript, or when Cally cannot be loaded, the native inputs do the job (in the panel once enhanced).

| Stimulus | Role |
|----------|------|
| `data-controller="date-range"` | The field's group (`role="group"`, `aria-label`) |
| `data-date-range-target="parts"` / `"from"` / `"to"` | The labelled inputs' wrapper and the two `<input type="date">` (moved into the panel; names unchanged) |
| `data-date-range-placeholder-value` | Text of the empty control and its accessible name |
| `data-date-range-labels-value` | `{from, to, clear, previous, next, done}` (default English; the form type writes the `date_range.*` translations) |
| `data-date-range-locale-value` | BCP 47 or Symfony locale of the dates and the calendar (default `<html lang>`; the form theme writes the request locale) |
| `data-date-range-months-value` | Months shown: `0` auto (two from 40rem, else one), `1`–`3` |
| `data-date-range-first-day-of-week-value` | `0` Sunday … `6` (default `1`, Monday) |

Behaviour: the trigger is a `<button aria-haspopup="dialog" aria-expanded>` with the input's classes (same height as
the other filter controls) and the invoker of a `popover="auto"` panel (`role="dialog"`): click / Enter / Space or
ArrowDown open it, Escape, a click outside or *Done* close it and return the focus to the trigger; the panel is
positioned under the control (above when only the room above fits; when neither fits, moved up until it is whole in
the viewport, over the control), its height capped to the viewport (it scrolls inside), and follows scroll / resize. Without
the Popover API the panel opens inline under the field and a pointer down outside closes it. Picking the second day of
the range fills both inputs (`input` + `change` events, so auto-submit peers react) and closes the panel; typing in an
input updates the calendar. The clear buttons (on the control and in the panel) empty both days. Root classes
`is-enhanced`, `is-empty`, `is-open`. Events: `date-range:change` (`detail.from`, `detail.to`), `date-range:ready`
(`detail.calendar`), `date-range:unavailable` (`detail.error`). Disconnecting restores the native markup. Peer:
`date_range_controller.ts` (exports `parseDay()`, `toLanguageTag()`, `formatRange()`; getter `range`, methods
`open()`, `close()`, `toggle()`, `clear()`; subclasses may override the protected `calendarFactory()`).

## Error retry countdown (2.6)

Self-reload of a 5xx error page on GET (REQ-ERROR-001 item 10). Kit IIFE `js/nowo-ui-error-retry.js` (loaded by
`@NowoUiKit/error/layout.html.twig`):

| Attribute | Role |
| --- | --- |
| `data-nowo-ui-error-retry` | Root (bound once: `data-nowo-ui-error-retry-bound`) |
| `data-nowo-ui-error-retry-url` | URL loaded at zero (default the current location) |
| `data-nowo-ui-error-retry-seconds` | Countdown (default 600) |
| `[data-nowo-ui-error-retry-remaining]` | Child receiving `m:ss` every second — no live region |

`window`-free API for tests: `bindNowoUiErrorRetry(root, navigate)`. Stimulus peer for host markup:
`stimulus-peers/error_retry_countdown_controller.ts`, identifier **`error-retry-countdown`**, values `url`, `seconds`
(default 600), target `remaining` — the controller the apps copied, on the same core (`nowo-ui-error-retry-core.ts`).

## Auto-submit (2.6)

`js/nowo-ui-autosubmit.js` (in the `scripts` partial): a `<select>` / `<input>` with **`data-nowo-ui-autosubmit`**
submits its form on `change` (`requestSubmit()`, else `submit()`), through one delegated document listener — the
compact pagination's per-page select; keep a `<noscript>` submit button for no-JS.

## Icon state bridge and morphicons

`stimulus-peers/icon_state.ts`: `setIconStateHandler(handler | null)`, `syncIconState(kind, host, state, animate)`.
The peers `responsive-table` (`table-mode`: `scroll` | `responsive`), `filters-collapse` (`filters-collapse`:
`expanded` | `collapsed`) and `disclosure-icon` (`disclosure`: `open` | `closed`) report their state through it and
never import an icon library. `assets/morphicons/index.ts` (optional `morphicons` + `lucide`) provides
`installMorphiconPeers()` — call it once in the Stimulus bootstrap, before the controllers connect
([USAGE.md](USAGE.md#morphicons-animated-icons)). Keep the vendor directory layout (the peers and the morphicons
module must resolve the same `icon_state.ts`).

## Open modal on load

Not a Stimulus peer: JSON island `script#nowo-ui-open-modal-on-load` (`_open_modal_on_load.html.twig`) read by
`js/nowo-ui-open-modal.js` → `window.nowoUiOpenModalOnLoad()`, or `openModalOnLoad()` from
`assets/src/nowo-ui-open-modal-core.ts` in bundled hosts. See [USAGE.md](USAGE.md#open-a-modal-on-load-deep-link).

## Thinking orb

| Attribute | Role |
|-----------|------|
| `data-nowo-ui-orb` on `<canvas>` | Mount root |
| `data-state` | `working` / `searching` / `solving` / `listening` / `connecting` / `weaving` / `composing` / `breathing` / `shaping` |
| `data-size` | `64` or `20` |
| `data-theme` | `auto` / `dark` / `light` |
| `data-speed` | Speed multiplier |
| `data-paused` | Freeze current frame |

Script: `js/nowo-ui-orb.js` → `nowoUiMountOrb` / `nowoUiSetOrbState` / `nowoUiBindOrbs`.

Engine adapted from [thinking-orbs](https://github.com/Jakubantalik/thinking-orbs) (MIT); see [THIRD_PARTY.md](THIRD_PARTY.md).

## Shell / nested nav

| Attribute | Role |
|-----------|------|
| `data-nowo-ui-shell` | Shell root |
| `data-nowo-ui-burger` | Aside toggle |
| `data-nowo-ui-aside-backdrop` | Mobile backdrop |
| `data-nowo-ui-nav-group` | Collapsible group |
| `data-nowo-ui-nav-group-toggle` | Group toggle (`aria-expanded`) |
| `data-nowo-ui-width-toggle` | Main full ↔ content width |
| class `is-main-content` | Constrained main max-width |
| `data-nowo-ui-sidebar-rail` *(1.15)* | Opt-in three-mode sidebar on the shell (expanded / rail / hidden) |
| `data-nowo-ui-sidebar-storage` / `-cookie` / `-hidden-value` / `-default` / `-rail-labels` | Rail keys and server default ([USAGE.md](USAGE.md#sidebar-rail-opt-in)) |
| `data-label-expand` / `data-label-rail` / `data-label-hide` on the burger | Next-action labels |
| `data-nowo-ui-sidebar-mode` (shell), `data-nowo-ui-sidebar-state` (burger), `data-nowo-ui-rail-label` / `-initial` (items) | Set by the script |
| classes `is-aside-rail` / `is-aside-collapsed` / `is-aside-open-mobile` | Mode classes |
| event `nowo-ui:sidebar-mode` | `detail.mode`, `detail.mobile` |

Script: `js/nowo-ui-shell.js` → `nowoUiToggleAside` / `nowoUiSetMainWidth` / `nowoUiToggleMainWidth` /
`nowoUiSetSidebarMode` (1.15). Side-effect-free helpers for bundled hosts: `assets/src/nowo-ui-sidebar-core.ts`.

## Theme toggle

| Attribute | Role |
|-----------|------|
| `data-nowo-ui-theme-toggle` | Toggle button |
| `data-nowo-ui-theme-storage` | localStorage key (on the toggle or, since 1.15, on `<html>` — shared with the theme boot) |
| `data-nowo-ui-theme-cookie` *(1.15)* | Optional cookie written with the theme (toggle or `<html>`) |
| `data-aria-to-light` / `data-aria-to-dark` | Accessibility labels |
| `data-nowo-ui-theme-label` | Optional visible label node |

Script: `js/nowo-ui-theme.js` → `nowoUiSetTheme` / `nowoUiToggleTheme`. Sets `data-theme` on `<html>`.

Hosts that sync theme to the server (Beacon `account_theme`) can ignore kit storage and drive `data-theme` from the user preference.

## Theme boot

Blocking `<head>` script (1.15): `partials/_theme_boot.html.twig` (inline + CSP nonce) or `js/nowo-ui-theme-boot.js`.
Reads `data-nowo-ui-pref-{theme,density,motion,font-scale,contrast,sidebar}` (alias `data-user-*`),
`data-nowo-ui-theme-storage` / `data-nowo-ui-theme-cookie` and the optional sidebar keys on `<html>`; writes
`data-theme`, `data-ui-density`, `data-motion`, `data-font-scale`, `data-contrast`. Globals:
`window.nowoUiPrefs`, `window.nowoUiThemeBoot()`. Shared storage helpers: `assets/src/nowo-ui-theme-core.ts`.
Details: [USAGE.md](USAGE.md#pre-paint-theme-boot).

## Locale / kebab

No kit JS required (`<details>` menus).

- Locale: `data-nowo-ui-locale-switcher` — host supplies `locales` with `href` or `form_action` + CSRF.
- Kebab: `data-nowo-ui-kebab` — overflow links only.

## Remote form dialog (2.28)

IIFE (default): `js/nowo-ui-dialog.js`, openers with `data-nowo-ui-dialog-open="<id>"` + `data-nowo-ui-dialog-src` +
`data-nowo-ui-dialog-form` (+ `data-nowo-ui-dialog-title`), the dialog from the `remote_form_dialog` partial. Stimulus
peer: `stimulus-peers/remote_form_dialog_controller.ts`, identifier **`remote-form-dialog`** (symfony-beacon's
attributes). Contract and server side: [USAGE — Remote form dialog](USAGE.md#remote-form-dialog-228).

| Kind | Name | Notes |
|------|------|-------|
| Target | `dialog`, `title`, `body` | The `remote_form_dialog` partial with `stimulus: true` renders them; the body carries `data-action="submit->remote-form-dialog#submit"` |
| Value | `loading`, `error`, `loadError` | Texts (status line, save alert, load alert) |
| Value | `requestHeader` / `redirectHeader` / `locationHeader` (2.33) | Default `X-Nowo-Dialog` / `X-Nowo-Redirect` / `X-Nowo-Dialog-Location`. Not set on the controller: the dialog target's `data-nowo-ui-remote-form-*-header` (printed by the partial for names configured under `nowo_ui_kit.remote_dialog`), then the default. Header tokens only |
| Value | `invalidSelector` | Extra "first invalid control" selector after `[aria-invalid="true"]` |
| Value | `followOnLoadError` | Default `true`: a failed load follows the opener's link |
| Value | `closeOnBackdrop` | Default `false` |
| Action | `open` (on an opener link: `href`, optional `data-remote-form-dialog-title`), `close`, `submit` | Modified clicks (Ctrl / Cmd / Shift / middle) keep the browser's new tab |
| Event | `remote-form-dialog:loaded`, `:invalid`, `:saved` (cancelable), `:step` (2.33, cancelable, `{url, status}`), `:failed`, `:closed` | Same details as the IIFE events; `:step` = a `204` + `X-Nowo-Dialog-Location` answer, the next step loads into the same dialog ([USAGE](USAGE.md#multi-step-flows-233)) |
| Submit | `submit` action | 2.78: the clicked submitter's `name=value` is posted (the `FormData` is built before the buttons are disabled) and its `formaction` / `formmethod` / `formenctype` win. A saved answer whose `X-Nowo-Redirect` is the current page with another hash only reloads the page at that hash (`assign()` would only scroll); `:saved` stays cancelable |
| Value | `delegate` (2.70) | Default `false`. `true` (the shell with `runtime: 'stimulus'`): the controller sits on the `<dialog>` and opens it from every IIFE-style opener of the page (`data-nowo-ui-dialog-open="<dialog id>"` + `data-nowo-ui-dialog-src` + `data-nowo-ui-dialog-form`, title `data-nowo-ui-dialog-title`); unset values come from the dialog's `data-nowo-ui-remote-form-*` settings; events are also dispatched as `nowo-ui:remote-form:*` ([USAGE](USAGE.md#stimulus-runtime-270)) |
| Reopen | `data-nowo-ui-remote-form-reopen-*` on the dialog (2.73) | On connect, a dialog whose page URL carries a safe-listed reopen query (`remote_dialog.direct_get`) opens on that route once, the parameter leaves the history entry, and a failed load shows the alert instead of following the URL ([USAGE](USAGE.md#remote-dialog-content-opened-directly-273)) |
| Owner | `data-nowo-ui-runtime-owner="stimulus"` (2.70) | Set on the dialog while connected: `js/nowo-ui-dialog.js` then leaves it alone. The controller closes on `[data-nowo-ui-dialog-close]` itself |

```html
<section data-controller="remote-form-dialog" data-remote-form-dialog-loading-value="Loading…" data-remote-form-dialog-error-value="Could not save.">
  <a href="/projects/7/notifications/new" data-action="remote-form-dialog#open" data-remote-form-dialog-title="New destination">Add</a>
  {{ include(nowo_ui_partial('remote_form_dialog'), {id: 'destination-dialog', stimulus: true}) }}
</section>
```

## Confirm shared (2.70)

Stimulus peer `stimulus-peers/confirm_shared_controller.ts`, identifier **`confirm-shared`**, on the shared confirm
`<dialog>` (partial `confirm_shared` with `runtime: 'stimulus'` or `nowo_ui_kit.dialogs.runtime: stimulus`). The kit
IIFE equivalent is `js/nowo-ui-confirm.js`; markup of the toggles and row forms is the same for both.

| Kind | Name | Notes |
|------|------|-------|
| Element | `<dialog data-nowo-ui-confirm data-nowo-confirm-shared data-controller="confirm-shared">` | Or a wrapper holding a `dialog[data-nowo-ui-confirm]` with an id |
| Toggle | `data-nowo-confirm-open data-nowo-confirm-target="<dialog id>"` + `data-nowo-confirm-form` and the `data-nowo-confirm-*` content | Fills the dialog (textContent), binds the visible confirm button to the row form with `form="…"`; no form = nothing opens |
| Close | `[data-nowo-confirm-close]`, Escape | Drops the binding, focus back to the toggle (else its menu item / toggle) |
| Owner | `data-nowo-ui-runtime-owner="stimulus"` | Set while connected: `js/nowo-ui-confirm.js` leaves the dialog alone |

## Scroll regions (2.28)

IIFE only: `js/nowo-ui-scroll-region.js` (opt-in `script_names` entry `scroll-region`). Markup:
`[data-nowo-ui-region="table"]` (the `table` partial) or `[data-nowo-ui-scroll-region]`, name from
`data-nowo-ui-scroll-label`. See [USAGE](USAGE.md#focusable-scroll-regions-228).

## Emoji picker and show more

IIFE only, no peer: `js/nowo-ui-emoji-picker.js` and `js/nowo-ui-show-more.js` (opt-in `script_names` entries `emoji-picker`, `show-more`). Events
`nowo-ui:emoji-picker:pick` and `nowo-ui:show-more:toggle`. See [USAGE](USAGE.md#emoji-picker) and [USAGE](USAGE.md#show-more).

## Combobox

IIFE only, no peer (2.53): `js/nowo-ui-combobox.js` (opt-in `script_names` entry `combobox`). Events `nowo-ui:combobox:pick`,
`nowo-ui:combobox:results` and `nowo-ui:combobox:error`. See [USAGE](USAGE.md#combobox).

## Image crop

IIFE only, no peer: `js/nowo-ui-image-crop.js` (opt-in `script_names` entry `image-crop`), over file inputs with
`data-nowo-ui-image-crop`. Events `nowo-ui:image-crop:open|cropped|cancel|error` on the input. See [USAGE](USAGE.md#image-crop).

## Image input

IIFE only, no peer: `js/nowo-ui-image-input.js` (2.47, opt-in `script_names` entry `image-input`), over the partial
`image_input` (FileType option `nowo_ui_image_input`). Event `nowo-ui:image-input:change` on the root. See
[USAGE](USAGE.md#image-input-247).

IIFE only, no peer (2.48): `js/nowo-ui-rail.js` (opt-in `script_names` entry `rail`, partial `rail_toggle`; event
`nowo-ui:rail:change` on the host) and `js/nowo-ui-layout-state.js` (a blocking `<head>` script, not in `script_names`).
See [USAGE](USAGE.md#collapsible-column-rail-248).

## Sortable

IIFE only, no peer: `js/nowo-ui-sortable.js` (opt-in `script_names` entry `sortable`). Markup:
`[data-nowo-ui-sortable]`, `[data-nowo-ui-sortable-list]`, `[data-nowo-ui-sortable-item]`, optional
`[data-nowo-ui-sortable-handle]`. Events `nowo-ui:sortable:{start,move,moved,cancel,reverted}`. A Stimulus controller of
yours can listen to them on its element, as the listeners are delegated and it survives Turbo and morphing. See
[USAGE](USAGE.md#sortable).

## Stimulus peers — import examples

Vendor path after Composer install (adjust for AssetMapper vs Vite). The peers' TypeScript sources type-check
under a strict host `tsconfig` (`strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`,
`noImplicitOverride`, `verbatimModuleSyntax`; see `tsconfig.strict-host.json`), so a host can include them in its own
`tsc` run.

```text
vendor/nowo-tech/ui-kit-bundle/src/Resources/assets/stimulus-peers/
```

### AssetMapper (`importmap.php`)

```php
// importmap.php (host)
return [
    'clipboard-copy' => [
        'path' => './vendor/nowo-tech/ui-kit-bundle/src/Resources/assets/stimulus-peers/clipboard_copy_controller.ts',
    ],
    'confirm-dialog' => [
        'path' => './vendor/nowo-tech/ui-kit-bundle/src/Resources/assets/stimulus-peers/confirm_dialog_controller.ts',
    ],
    'confirm-submit' => [
        'path' => './vendor/nowo-tech/ui-kit-bundle/src/Resources/assets/stimulus-peers/confirm_submit_controller.ts',
    ],
    'page-loader' => [
        'path' => './vendor/nowo-tech/ui-kit-bundle/src/Resources/assets/stimulus-peers/page_loader_controller.ts',
    ],
    'toast-stack' => [
        'path' => './vendor/nowo-tech/ui-kit-bundle/src/Resources/assets/stimulus-peers/toast_stack_controller.ts',
    ],
    'tabs' => [
        'path' => './vendor/nowo-tech/ui-kit-bundle/src/Resources/assets/stimulus-peers/tabs_controller.ts',
    ],
    'release-status' => [
        'path' => './vendor/nowo-tech/ui-kit-bundle/src/Resources/assets/stimulus-peers/release_status_controller.ts',
    ],
    'auto-refresh' => [
        'path' => './vendor/nowo-tech/ui-kit-bundle/src/Resources/assets/stimulus-peers/auto_refresh_controller.ts',
    ],
    'temporary-reveal' => [
        'path' => './vendor/nowo-tech/ui-kit-bundle/src/Resources/assets/stimulus-peers/temporary_reveal_controller.ts',
    ],
    'collapse-panel' => [
        'path' => './vendor/nowo-tech/ui-kit-bundle/src/Resources/assets/stimulus-peers/collapse_panel_controller.ts',
    ],
    'responsive-table' => [
        'path' => './vendor/nowo-tech/ui-kit-bundle/src/Resources/assets/stimulus-peers/responsive_table_controller.ts',
    ],
    'filters-collapse' => [
        'path' => './vendor/nowo-tech/ui-kit-bundle/src/Resources/assets/stimulus-peers/filters_collapse_controller.ts',
    ],
    'disclosure-icon' => [
        'path' => './vendor/nowo-tech/ui-kit-bundle/src/Resources/assets/stimulus-peers/disclosure_icon_controller.ts',
    ],
    'table-sort' => [
        'path' => './vendor/nowo-tech/ui-kit-bundle/src/Resources/assets/stimulus-peers/table_sort_controller.ts',
    ],
    // 'datatable' needs datatables.net-dt + datatables.net-responsive-dt in the host importmap.
];
```

Or lazy-load from `assets/controllers.json` pointing at the same paths.

### Vite / Webpack Encore

```ts
// assets/controllers/clipboard_copy_controller.ts (host re-export)
export { default } from '../../vendor/nowo-tech/ui-kit-bundle/src/Resources/assets/stimulus-peers/clipboard_copy_controller';
```

Repeat for `confirm_dialog`, `confirm_submit`, `page_loader`, `toast_stack`, `tabs`, `release_status`, `auto_refresh`, `temporary_reveal`, `collapse_panel`, `responsive_table`, `filters_collapse`, `disclosure_icon`, `table_sort` (2.20), `datatable` (needs the optional DataTables packages), `multi_select` (2.14, needs the optional `tom-select`).

Or register directly in the host Stimulus bootstrap (Vite + pnpm):

```ts
// assets/stimulus_bootstrap.ts (host)
import AutoRefreshController from '../vendor/nowo-tech/ui-kit-bundle/src/Resources/assets/stimulus-peers/auto_refresh_controller';

app.register('auto-refresh', AutoRefreshController);

// 1.17 chrome peers (lazy: createLazyController from vite-plugin-symfony) + optional animated icons.
import { installMorphiconPeers } from '../vendor/nowo-tech/ui-kit-bundle/src/Resources/assets/morphicons';
installMorphiconPeers();
app.register('responsive-table', createLazyController(() => import('../vendor/nowo-tech/ui-kit-bundle/src/Resources/assets/stimulus-peers/responsive_table_controller')));
app.register('filters-collapse', createLazyController(() => import('../vendor/nowo-tech/ui-kit-bundle/src/Resources/assets/stimulus-peers/filters_collapse_controller')));
```

`release_status_controller.ts` imports `../src/nowo-ui-release-core.ts`, and `auto_refresh_controller.ts` and `list_pagination_controller.ts` import `../src/nowo-ui-fragment-filter.ts`, so keep the vendor directory layout intact (do not copy the peer file alone).

Peers are covered by Vitest (`stimulus-peers/*.test.ts`) and type-checked with `pnpm run typecheck`.

When using a Stimulus peer, **do not** also load the matching IIFE for the same markup (duplicate listeners / double dismiss).

## Beacon attribute migration

| Beacon (legacy) | Kit contract |
|-----------------|--------------|
| `data-controller="clipboard-copy"` + `data-clipboard-copy-*-value` | Keep Stimulus peer **or** switch to `data-nowo-ui-clipboard*` + IIFE |
| `data-confirm-dialog-close` | Prefer `data-nowo-confirm-close` (peer accepts both) |
| `data-toast-stack-target="toast"` | Prefer `data-nowo-ui-toast` + kit stack attrs; peer still uses Stimulus targets |
| `data-tab-id` | Prefer `data-nowo-ui-tab-id` (peer/IIFE accept legacy on Stimulus path) |
| `data-controller="page-loader"` without kit attr | Add `data-nowo-ui-page-loader` on the overlay (peer already falls back to it) |

`password-confirm-mirror` and other product-only controllers stay in the host app.
