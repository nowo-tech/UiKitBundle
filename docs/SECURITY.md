# Security

If you discover a security-related issue, please report it privately (e.g. by email to the maintainers) rather than opening a public issue. We will address it as soon as possible.

## Table of contents

- [Scope](#scope)
- [Attack surface](#attack-surface)
- [Threat model](#threat-model)
- [Mitigations](#mitigations)
- [AI security audit (REQ-SEC-004)](#ai-security-audit-req-sec-004)
- [Secrets and cryptography](#secrets-and-cryptography)
- [Logging](#logging)
- [Dependencies and updates](#dependencies-and-updates)
- [Permissions and exposure](#permissions-and-exposure)
- [Reporting a vulnerability](#reporting-a-vulnerability)
- [Release security checklist (12.4.1)](#release-security-checklist-1241)

## Scope

**nowo-tech/ui-kit-bundle** is a presentation kit: Twig macros/partials, semantic `nowo-ui-*` CSS, and small TypeScript helpers for modal/shell chrome. It does **not** ship HTTP manage/CRUD routes, consent cookies, Doctrine entities, or admin controllers.

**In scope:** Twig output escaping expectations, trusted markup options passed into macros/partials, published JS helpers, Flex recipe defaults.

**Out of scope:** Host application authentication, CSP policy of the integrator, and third-party CSS frameworks loaded by the host layout.

## Attack surface

| Input / surface | Description |
| --- | --- |
| **Twig macros / partials** | Labels, hrefs, and optional HTML fragments passed by the host app |
| **Configuration** | `nowo_ui_kit.css_framework` / `icon_set` / `row_actions_display` (compile-time enums); optional `release_check` (repo + version strings) |
| **Release check (opt-in)** | Public `GET /_nowo-ui/release/status` (only when the host imports the route; 404 while disabled) + outbound `GET https://api.github.com/repos/{owner}/{name}/releases[/latest]` (fixed host, `owner/name` regex, 5–8 s timeout, no redirects, cached) |
| **Frontend JS** | IIFEs: `nowo-ui-modal.js`, `nowo-ui-shell.js`, `nowo-ui-toast.js`, `nowo-ui-confirm.js`, `nowo-ui-page-loader.js`, `nowo-ui-theme.js`, `nowo-ui-orb.js`, `nowo-ui-clipboard.js`, `nowo-ui-tabs.js`, `nowo-ui-release.js`, `nowo-ui-dialog.js`, `nowo-ui-overlay.js`, `nowo-ui-side-panel.js`, `nowo-ui-sortable.js`, `nowo-ui-emoji-picker.js`, `nowo-ui-combobox.js`, `nowo-ui-show-more.js`, `nowo-ui-image-crop.js`, `nowo-ui-image-input.js`, `nowo-ui-rail.js`, `nowo-ui-layout-state.js`, `nowo-ui-context-menu.js`, `nowo-ui-focus-mode.js` (DOM / canvas; 2.54: the context menu builds its items with `textContent` only and forwards `click()` to the host's own kebab entries (kebab / menu / row-actions roots only; hidden, inert, aria-hidden, unrendered and disabled entries are never run), so it can show and run nothing the kebab does not; sanitizers of user HTML must strip `data-nowo-ui-context-menu*` (and `data-nowo-ui-card`), or user content could open another element's kebab items; 2.43: the image crop reads the picked file locally, sends nothing and only replaces the input's file; 2.47: the image input previews the picked or dropped file through an object URL, sends nothing and revokes its URLs; 2.48: the rail may POST its collapsed state to a host-given URL with the host's CSRF header, only when that URL is on the page's own origin (checked before `fetch`, `mode: 'same-origin'`; audit LV-I3), and the rail / side panel / layout-state scripts read and write only their own `nowo-ui-panel:*` / `nowo-ui-rail:*` localStorage keys; clipboard, release and the dialog may `fetch` same-origin URLs; 2.53: the combobox `GET`s a host-given search URL only when it is on the page's own origin (checked before `fetch`, `mode: 'same-origin'`) and writes the answer as text; 2.28: the remote form dialog posts host forms back with `fetch`; 2.55: the focus mode sends nothing, reads and writes only its own localStorage key `nowo-ui-focus:<area>` (the value `on`, removed on exit; the area matches `^[A-Za-z0-9_.:-]{1,64}$`; every access in try / catch) and asks for the browser Fullscreen API on the shell root only from a click or the public API (a user gesture; never on load or restore; refused = level 1, no error); region and keep names are validated in the config and again in the script before they reach a selector) |
| **Remote form dialog (2.28)** | Request header `X-Nowo-Dialog`, response header `X-Nowo-Redirect`, `RemoteDialogResponder`, opt-in `RemoteDialogRedirectListener` |
| **Remote dialog steps (2.33)** | Response header `X-Nowo-Dialog-Location`, opt-in `remote_dialog.step_routes`, `RemoteDialogRedirectEvent`, configurable names `remote_dialog.{request,redirect,location}_header`; each step load is one more fragment insertion |
| **Remote dialog content opened directly (2.73)** | Opt-in `remote_dialog.direct_get.routes`, `RemoteDialogDirectGetListener` (302 to the owning page), reopen query `_dialog[route]` / `[params]`, `RemoteDialogReopen` safe list |
| **Plain remote dialog content (2.2)** | `data-nowo-ui-dialog-src` (`Action::$dialogId` + `href`): a same-origin fragment fetched into a `<dialog>` |
| **Element attribute options (2.34)** | `Table::$rowAttributes`, `node.link_attr`, `node.item_attr`, `footer_attr`, `header_attr`, `foot_attr`, `meter_attr`, `back_href`: host-supplied attribute maps and a link target |
| **Translations** | Domain `NowoUiKitBundle` strings rendered in Twig |
| **Appearance logos and brand (2.40)** | `AppearanceLogos` URLs from a host appearance provider or a `nowo-tech/brand-contracts` `BrandProviderInterface` (admin-editable in InstanceSettings' brand section), the brand name / eyebrow (text), the paper colours printed in `meta theme-color` |
| **Action icons (opt-in)** | `nowo_ui_kit.action_icons` / `action_variants`: host configuration, checked against `[prefix:]name` and `primary\|secondary\|danger` at container build; the names reach a `class` attribute (auto-escaped) or `ux_icon()`. Not request data. |

The bundle does **not** expose CLI commands that mutate production data, file uploads, or cookie writers. Its only CLI, `bin/nowo-ui-token-lint` (2.40), reads `*.css` / `*.scss` / `*.twig` files and prints findings; it writes nothing and runs no command. The only outbound HTTP integration is the opt-in release check (off by default).

## Threat model

| Category | Risk | Applicability |
| --- | --- | --- |
| **XSS** | Host-supplied HTML slots rendered with `\|raw` (toolbar, modal body/footer, card body, confirm body, brand SVG, filters actions, shell regions) | **Host-trusted markup only** — never pass UGC / unsanitized user HTML into those slots |
| **Injection** | N/A (no SQL / no form POST handlers) | Not applicable |
| **CSRF** | N/A (no state-changing routes); confirm dialogs expect host forms with CSRF | Host owns POST+CSRF |
| **Authz** | N/A (no admin routes) | Host protects its own admin area |
| **Supply chain** | Compromised dependency / orb third-party origin | `composer audit` / Dependabot; see [THIRD_PARTY.md](THIRD_PARTY.md) |

## Mitigations

- Twig auto-escaping remains enabled for normal variables; documented composition slots use `|raw` for **developer-controlled** HTML only.
- Row actions `confirm_message` is JSON-encoded and HTML-attribute escaped inside the `onsubmit` handler, so quotes / `=` / markup in messages cannot break out of the attribute. Since 2.22, `row_actions_confirm` / `confirm_mode` `native` | `dialog` drop the inline handler (strict-CSP friendly): the message is an escaped `data-confirm-submit-message-value` attribute read by the `confirm-submit` peer.
- `panel_path_rewrites` redirect targets are always a single-`/` same-origin path (no `//host` / `/\host`); config rejects `//`-prefixed or backslash prefixes.
- Kit JS toggles DOM attributes / theme / loader / canvas; it does not call `eval`, `document.write`, or load remote scripts.
- Release check: GitHub answers are rendered with `textContent`; only `https://github.com/…` links are emitted (server and client side). Successful answers are cached for `cache_ttl`; failures soft-fail and are negatively cached for 5 minutes (`ReleaseUpdateChecker::ERROR_CACHE_TTL`), so neither page views nor endpoint hits fan out to GitHub. The status endpoint is anonymous unless you protect it and it reveals the installed version: import it behind your admin firewall / `access_control` (see [CONFIGURATION.md — Release check](CONFIGURATION.md#release-check)).
- Resource limits (REQ-RUNTIME-001): both outbound GitHub requests of the release check have bounded, configurable idle timeouts (`release_check.timeout` 5 s, `release_check.releases_timeout` 8 s, 0.1–60 s) and no redirects, so a slow or hostile upstream cannot pin a PHP / FrankenPHP worker thread indefinitely.
- Compact header (2.27): the breadcrumb labels of the `header_crumbs` partial come from host data or BreadcrumbKit and
  are always printed escaped (`title` and text); BreadcrumbKit's unescaped `icon` HTML is never printed. Escaping does
  not stop a `javascript:` URL, so hrefs are also scheme-checked (`Shell\SafeHref`): crumb hrefs, `home_href` and
  `page_actions` hash item hrefs keep only relative URLs, `#…`, `http`, `https` and `mailto`, read the way a browser
  reads them (case-insensitive, tabs and line breaks removed, leading controls trimmed); anything else is dropped.
  The check is about the scheme, not the origin: protocol-relative `//host/path` and its backslash forms `/\host/path`
  and `\\host/path` (browsers read `\` as `/` in http(s) URLs) pass as links to another host; validate the target
  when links must stay same-origin. Other host-supplied hrefs (`_menu` link items, actions) must still be router-generated or validated by the host.
  Hash `attr` of `_menu` / `page_actions` items goes through `nowo_ui_html_attrs` (attribute names validated, `on*`
  handlers refused, values escaped); button items keep only `data-*` / `aria-*`, and link items drop `href`, `style`
  and `ping` from `attr` (2.27.1), so the checked `href` is the only one. The popover menu panel `id` is escaped
  (it was not, 2.4 – 2.26). The shells' `header_context` slot is host-trusted HTML (printed
  `|raw`, like `header_end`). The request attribute `_nowo_ui_header_presentation` only selects between two fixed
  values (anything else is ignored).
- Remote form dialog (2.28): fetches use `mode: 'same-origin'`, `credentials: 'same-origin'`, `redirect: 'manual'`;
  openers and form actions on another origin are not intercepted (normal navigation). `X-Nowo-Redirect` is honoured
  only on a 2xx answer and only as a path-absolute same-origin URL (one leading `/`, no `//`, no backslash, no control
  character, no `.` / `..` segment raw or `%2e`-encoded, nothing that decodes to `//…`, ≤ 2048 characters, absolute
  URLs refused; REQ-SEC-004 ES-M1: browsers normalise `/.//evil.example` to the protocol-relative `//evil.example`); `RemoteDialogResponder` / `RemoteDialogTarget` apply the same rule server side
  (an absolute URL on the request's own origin is reduced to its path, anything else throws), also for the
  non-dialog `RedirectResponse`, so the helper is never an open redirect. Only the server's own same-origin
  `text/html` answer is injected (whole documents refused), parsed in an inert `<template>` with `<script>`,
  `iframe[srcdoc]`, `meta[http-equiv]`, `<base>`, `<object>` / `<embed>` and inline `on*` attributes removed (defence
  in depth, not a sanitizer);
  titles and messages are `textContent`. The fragment is host Twig output with autoescaping, at the same trust level
  as the page. `X-Nowo-Dialog` is **not** a security signal (any page can send it): CSRF stays the host form's own
  token, and hosts must never skip CSRF, authorization or validation because of the header. `Vary: X-Nowo-Dialog`
  keeps caches from mixing the two modes; the `204` answers are `no-store`. Closing aborts the request, so a late
  answer never injects or navigates. Submits follow native semantics (`FormData(form, submitter)`, the submitter's
  `formaction` / `formmethod` / `formenctype`, same-origin checked), so the server runs the action the user clicked.
  `convert_redirects` keeps the redirect's security headers (`X-Frame-Options`, CSP…) and cookies on the 204. Warnings name a rejected header, never its value.
- Remote dialog content opened directly (2.73, `remote_dialog.direct_get`, opt-in per route):
  - The redirect runs on `kernel.response`, after the firewall and the controller: only a `200` HTML answer of a marked
    `GET` / `HEAD` route is converted, so a denied request keeps its `401` / `403` / `404` or login redirect and the
    redirect never tells a hidden resource from a missing one. The `302` target is generated by the router (owning page
    route) and must be a same-origin path.
  - The navigation signal is the browser's fetch metadata (`Sec-Fetch-Mode: navigate`); it is not a security signal
    either: a forged header only turns a fragment answer the caller could already read into a redirect to a page the
    caller can open.
  - On the owning page the reopen query supplies only a route name and parameters. The route must be in the dialog's
    server-rendered safe list; the URL is generated again by the router (requirements apply, at most 32 scalar
    parameters of ≤ 512 characters) and checked same-origin on the server and again in the browser (no other origin,
    `//`, backslash, dot segment or `javascript:`): no open redirect, no script URL. The parameter is removed from
    history with `replaceState` once the dialog opens; a failed load never navigates to the dialog URL.
  - Marked routes must be **safe GETs** (audit L1, L2): a reopen link from another site makes the owning page fetch the
    route same-origin with every cookie (`SameSite=Strict` too) and the dialog header, and a direct GET runs the
    controller twice (navigation, then dialog fetch). No state change, no one-time-token consumption, no flash read
    in the fragment, no form pre-filled from query values the user may submit unread.
  - Never ESI-include a marked route (audit L4): an ESI sub-request is a main request with the parent's `Sec-Fetch-*`
    headers and would get the `302`. No reliable server-side ESI signal exists (`HttpCache` sets
    `Surrogate-Capability` on main requests too), so this is a documented rule.
  - An owning page that is itself a marked route fails the container build (no redirect loop, audit L3); a value
    that cannot be carried whole cancels the redirect instead of reopening another state (audit L5).
  - Owning page parameters (2.74: `page_parameters` map, `page_defaults`, `page_resolver`): the page URL is still generated
    by the router from the configured page route. The `page_resolver` runs only for a `200` HTML, non-streamed answer of
    a request whose controller ran without an exception (`RemoteDialogControllerRanListener`: marked on
    `kernel.controller_arguments` after `#[IsGranted]`, cleared on `kernel.exception`; audit ZBD-L1). That is not an
    access check: a host may answer `200` to a denial or check lazily, and the resolved page id goes into the
    `Location`, so **the resolver must check access to the record itself** and return null otherwise. A resolver answer that is `null`, an exception, another route than the entry's page or a
    value that cannot be carried (nested, > 512 characters, > 32 values) or a reserved key (the reopen query parameter,
    `_fragment`; audit ZBD-I1) makes no redirect, the same answer as "no page
    link", so a direct GET never tells whether a record exists. Exceptions are logged with the route name and the
    exception class only. Mappings are checked at container build (names, types, reopen-parameter clash, resolver
    service and interface) and against the route collection by a non-optional cache warmer, which fails the first boot
    and `cache:warmup` / `cache:clear` only: run `cache:warmup` in CI (audit ZBD-L2); at runtime a wrong mapping fails
    closed. Resolvers must be
    read-only and stateless (worker mode).
  - Owning page chosen by record (2.82: `pages` instead of `page`, with a required `page_resolver`): the resolver's
    `route` must be one of the configured `pages`, a closed list checked when the container is built (each listed page
    exists; none is itself a marked route; at most 32). Any other route, including one the answer invents, makes no
    redirect (the same answer as "no page link"); the URL is still generated by the router and checked same-origin
    (`RemoteDialogTarget::tryPath`), so no open redirect. The reopen safe list of each listed page holds the route (for
    that dialog id); the dialog route's own access check still runs on the dialog fetch.
  - List query values (2.82: `tags[]=a&tags[]=b`): carried on the redirect and accepted on the reopen only as one-level
    lists of scalars (no map, no deeper nesting, no empty list), each item ≤ 512 characters and counted in the bound of
    32 values. On the owning page a list is accepted only when the router puts it in the query string of the dialog
    route URL (probed once with a scalar): a crafted list for a path or host variable prints no target.
- Remote dialog steps and fragments (2.33, audit Appendix GT):
  - `X-Nowo-Dialog-Location` is honoured only on a 2xx answer and under the same rule as `X-Nowo-Redirect`; an invalid
    value is ignored with a warning and never fetched. A load follows at most 5 steps in a row, then warns. The counter
    resets on open and on a user submit.
  - `step_routes` patterns are validated at compile time (letters, digits, `_`, `.`, `-`, `*`) and compiled with
    `preg_quote`. `RemoteDialogRedirectEvent::setPath()` validates again, so a listener cannot set another origin or a
    control character.
  - The configurable header names are validated tokens (no CRLF), three different names, and since this version not a
    standard HTTP name (`RemoteDialogHeaders::invalid()`). They are configuration, not a security signal.
  - Fragment filter, used by every fragment of the remote form path and, since this version, of the plain
    `data-nowo-ui-dialog-src` path: `<script>`, `iframe[srcdoc]`, an `<iframe>` whose `src` is not http(s) (read with
    the URL parser), `meta[http-equiv]`, `<base>`, `<object>`, `<embed>`, `on*`, `javascript:` / `vbscript:` values of
    `href`, `xlink:href`, `action`, `formaction`, and SVG `<animate>` / `<set>` of `href`, recursively through nested
    `<template>` content. The filter reads attributes through `Element.prototype`, so a form control named `attributes`
    or `removeAttribute` cannot hide its form. The same filter (`nowo-ui-fragment-filter.ts`) covers each region of the
    `auto-refresh` peer and everything the `list-pagination` peer imports, which also removes `srcdoc` and script URLs of
    `src`, `data` and `poster` (audit GT-L4, GT-I6). The plain path now also uses `mode: 'same-origin'` (a redirect to another origin fails), http(s)
    sources only, and inserts only `text/html` fragments; `text/plain`, JSON and whole documents follow the opener's link
    instead.
  - **Not covered by the filter, on purpose:** other-origin frames, forms, images, stylesheets and links, which hosts use
    legitimately. Neither is markup in attributes that a host script turns into HTML later (`data-prototype`). The filter
    is defence in depth, not a sanitizer for user HTML, so an injection into a fragment still needs a CSP: `script-src`
    without `'unsafe-inline'` (`script-src-attr 'none'` alone does not stop inline script), `frame-src`, `form-action`,
    `img-src`, `style-src`, `connect-src`, `object-src 'none'`, `base-uri 'none'`.
  - Listing customizer scopes: every save, reset and token request is same-origin (`mode: 'same-origin'`, `url`,
    `tokenUrl` and scope URLs checked), so the CSRF token does not follow a redirect to another origin. The scope key is
    client-set: the host must authorise it.
- Overlay registry (2.28): it only toggles `inert` / `aria-hidden` and a root attribute, removes only what it set
  (never an `inert` the host wrote), releases an owner removed from the DOM at once (a `childList` observer while overlays are open) and everything on
  `pagehide`, so an
  error cannot leave the shell locked. The `nowo:overlay-*` events can be dispatched by any same-document script;
  they only hide or show chrome (no data, no permission).
- Appearance logos and brand (2.40, spec 220 S1): logo sources are URLs only, filtered by `SafeHref::filterImage()`
  when `AppearanceLogos` is built (relative, `http`, `https`, read the way a browser reads them; `javascript:`,
  `data:`, `blob:` and every other scheme become null), then printed by Twig with auto-escaping in `src` / `href`. The
  kit never inlines logo bytes or markup (no `|raw` of unescaped data: the head string is escaped in PHP before it is printed; no `source()`, no `url()` in a custom property), so an SVG logo,
  even an uploaded one, is an image and cannot run script; consumers that inline must check
  `BrandAsset::isInlineSafe()` themselves. Names, eyebrows and alt text are escaped. `nowo_ui_appearance_head()`
  escapes every attribute and prints `theme-color` only for a value that passes the emitter's colour check. The filter
  checks the scheme, not the origin: a brand provider may point at another `https` host (an image request that host
  can log). The brand provider and the appearance provider are wrapped for the templates: an exception is logged and
  the config chrome renders (error pages with a broken database). `BrandAppearanceProvider` keeps no state between
  requests. Audit IS (2026-11-08): the kit's fallback is a private `nowo_ui_kit.appearance.defaults_provider`, so decorating the public `config_provider` cannot break rendering (IS-L1); `AppearanceView` memoises the provider result, or its failure, per main request (`kernel.reset`), so a failing provider is asked and logged once per page (IS-I1).
- Recipe defaults contain no secrets.
- **FrankenPHP worker:** runtime PHP services (`ReleaseUpdateChecker`, `ReleaseStatusController`, routing helpers) are `readonly` / stateless — no per-request mutable state; safe with kernel not reset between requests ([FRANKENPHP-WORKER-AUDIT.md](FRANKENPHP-WORKER-AUDIT.md)).

## AI security audit (REQ-SEC-004)

`action_icons`, `action_variants`, new action kinds: independent audit Appendix HJ (2026-11-06): **Pass (good)**, overall risk **Low**. Icon names are host configuration, checked at build. `action_variants` cannot change `delete`, which stays danger. A kind does not add a confirmation: destructive actions need `Action::delete()` or an explicit `Confirm`. `setButtonLabel` writes text only; `temporary-reveal` with `clearOnHide` removes everything from the toggle but its icon and label, so never put a secret in the toggle's icon or in an attribute of the toggle or its children: those stay.

| Field | Value |
| ----- | ----- |
| **Date** | 2026-11-06 (2.33 to 2.36); later releases below, latest 2026-11-23 (2.65.0 to 2.68.0, Appendix ZV) |
| **Method** | Independent audit Appendix GT: code read and browser PoC in three engines, re-verified 2026-11-06, 2.33.1 fixes included; Appendix HG for 2.34.0; Appendices LV, ME and MR for 2.48.0, 2.48.1 and 2.49.0 |
| **Overall risk** | **Low** |
| **Grade** | **Pass (good)** |
| **Open residuals** | Host must not feed UGC into `|raw` slots; embedders must apply their own `access_control` around admin chrome; other-origin frames, forms and subresources are left to the host's CSP |

2.33.0: independent audit Appendix GT (2026-11-06), re-verified 2026-11-06: **Pass (good)**, overall risk **Low**; no Critical, High or Medium. GT-L1, GT-L2, GT-L3 and GT-I1..I5 are fixed. Open at the 2.33.0 tag: GT-L4 (Low), the `auto-refresh` peer did not check the origin of `url`, followed redirects and inserted regions unfiltered; GT-I6 (Info), `sanitizeImported()` was narrower than the fragment filter; both fixed after it, below. Other-origin frames, forms and subresources are left to the host's CSP.

2.33.1: independent audit Appendix GT (2026-11-06): **Pass (good)**, overall risk **Low**; no Critical, High, Medium or Low open. GT-L4 (Low) is fixed: the `auto-refresh` peer refuses a `url` on another origin, uses `mode: 'same-origin'` and filters each region. GT-I6 (Info) is fixed: `sanitizeImported()` applies the fragment filter's rules. GT-I7 (Info) is fixed: the form helpers (`submitTarget()`, `liftActions()`, `submit()`) read through the prototypes, so a form with a control named `action`, `method`, `enctype`, `hasAttribute` or similar stays in the dialog. GT-I8 (Info) is fixed: importing the modules no longer touches the DOM. Known limits: an imported region or row may still load other-origin images, frames and stylesheets, which the host's CSP limits; `focus()` on a `[autofocus]` or `[aria-invalid="true"]` element that is itself a `<form>` with a control named `focus` still fails, and the dialog then follows its failure path. A focused `<form>` with a control named `closest` logs an error on Escape and the dialog still closes. A form that is itself `[data-nowo-ui-dialog-actions]` does not submit: put the attribute on a child. On `list-pagination`, an `<iframe>` with `srcdoc` and an http(s) `src` keeps the `src`, and a `javascript:` one stays as an empty frame.

2.34.0: independent audit Appendix HG (2026-11-06): **Pass (good)**, overall risk **Low**; no Critical, High or Medium open. Attribute options added here go through `View\SafeAttributes` (`nowo_ui_safe_attrs()`). `on*`, `style` and `srcdoc` throw `InvalidArgumentException`: those names are written in code. In `href`, `xlink:href`, `src`, `action`, `formaction`, `data`, `poster`, `background`, `cite`, `ping`, `data-redirect`, `data-location` or a `data-*` attribute named `*href`, `*src`, `*url`, `*uri`, `*link` or `*path` (also with `-value`), a value that runs script (`javascript:`, `vbscript:`, `data:`, `blob:`; `SafeHref::runsScript()`) is dropped: the attribute is not printed, so one stored value cannot break a page. Other values print as given, `tel:` and app schemes included, and so does text such as `Madrid: centro`; text that begins with one of those four schemes is dropped too. Other attributes hold text and are only escaped. `data-action`, `data-controller` and framework attributes such as `hx-*` take any value: never map user data to them. Attributes the partial owns are dropped from the maps. `node.href` of the `tree` partial and `href` of `back_link` use the same check: the first prints `#`, the second no link. `back_href` is stricter (relative, `http`, `https`, `mailto`). None of these check the origin: `//host` and `/\host` pass, so a host must validate the origin of any value taken from the request. A value the host marks safe (`|raw`, `Markup`) is printed as given, and an HTML entity in it is not read: never mark user data safe. Known limits: the older `attr`, `title_attr` and `body_attr` options still refuse only `on*`, unchanged for compatibility; `leading_template` and `actions_template` are host templates, trusted; `window.nowoUiAskConfirm` prints message and labels as text.

2.36.0 (`sortable`): independent audit Appendix HH (2026-11-06) rated the candidate **Medium** (HH-M1, HH-M2, HH-L1..L10; client-side only, availability and correctness, no data exposure, nothing in a published version), and its delta on `68212b3` kept it at **Medium** for HH-M3 (cloning an element whose `style` attribute the CSP blocked made that style live on the original too, in Chromium and WebKit) with HH-DL1..DL3. All are fixed. Final audit on `17cdb06`: **Pass (good)**, no Critical, High, Medium or Low open. It is opt-in and **has not been run on a real device**: touch was tested only by emulation in Chromium, and iPhone behaviour is unproven (USAGE, "Testing on a real device"). No screen reader was run. Design points: no network and no HTML parsing; announcements and labels go through `textContent`, and `data-nowo-ui-sortable-labels` reads only fixed keys; the moving copy is built by hand, never cloned, in a document with no browsing context, with custom elements replaced, shadow trees left out and hooks, names, ids and media removed, `inert` and `aria-hidden`; a `style` attribute the CSP blocked stays blocked on the original and the copy; attributes, DOM calls and document members go through the prototypes, and importing touches no DOM; the end of a gesture is read in the capture phase on `window`. Keys and move buttons only reach lists that are rendered, not inert and in the item's modal. The move is client-side only: `move` and `moved` are hints for the host, every value in them is forgeable, and a scope is not a boundary. The host's endpoint must authorize, validate ids and positions, and check CSRF as for any other write. Hosts should strip `data-nowo-ui-sortable*`, `name` and `id` from user HTML on such pages ([USAGE](USAGE.md#sortable)). Known limit: a drag continues through a morph that keeps the item, and commits at the drop.

Unreleased: `list-pagination`, `auto-refresh` and fetched dialogs no longer let a `style` attribute in fetched HTML skip the page's CSP. In Chromium and WebKit `document.importNode()`, and in WebKit moving parsed content, applied it under `style-src-attr 'none'`; `importForPage()` sets each attribute in the page's document, where the policy decides. Found while auditing `sortable`; independent audit Appendix HH (2026-11-07), on `7f7d897`: **Pass (good) / Low**. Published versions affected: `auto-refresh` 1.12.0 to 2.36.0 and `list-pagination` 2.23.0 to 2.36.0 in Chromium and WebKit; fetched dialogs in WebKit, remote form 2.28.0 to 2.36.0 and `data-nowo-ui-dialog-src` 2.33.0 to 2.36.0. No advisory was published: it runs no script and needs `style=` to reach same-origin fetched HTML. Known limit: `style` inside a fetched `<template>` is not handled, and a script that later clones that content has the same effect. Dialogs and remote form dialogs go through the same import; browser tests cover Chromium and WebKit.

Unreleased (dialog back button, `emoji_picker`, `show_more`): independent audit Appendix HR (2026-11-07), on `68d5ec8`: **Pass (good)**, no Critical, High, Medium or Low open. Nothing was run on a phone or with a real screen reader. Design points: the back button is taken only from a fragment that already went through the filter, and only as a `<button type="button">`; the picker builds its grid with DOM APIs and `textContent`, and `data-nowo-ui-emoji-picker-table` and `-labels` read only strings; `show_more`'s `content` is trusted HTML, like `content` elsewhere in the kit, so a host must escape user text; `lines` is limited to 1 to 6. No network, no style attribute; attributes and document members go through the prototypes; importing touches no DOM. The server check is one grapheme, not an allowlist: blank-looking and unassigned characters pass, so a host that needs emoji adds a constraint, and sizes its column for the limit.

2.40.0 (spec 220 S1: appearance logos, brand contract consumer, appearance head, token lint): batch audit Appendix IS, **Pass** after Delta IS (IS-L1 decorated config provider, IS-I1 per-main-request memo, IS-I5, IS-I7, IS-I8 fixed; IS-I2/I3/I4/I9 Info, IS-I6 for the InstanceSettings bridge). Points for the auditor: the URL filter of `AppearanceLogos` and the escaping of every new attribute; that no new path prints logo bytes or `|raw` markup; the byte-for-byte guarantee without logos (shell, auth, guest, error, document) and with `head_links` off; the alias rule of `BrandAppearanceProviderPass` against a host provider and InstanceSettings' bridge; that every template path (`AppearanceView`, the `nowo_ui_appearance*()` functions, `nowo_ui_tokens()`) catches a provider exception, logs a warning and falls back to the config `defaults` / no logos, so no page and no error page fails because of the appearance.

2.41.0 (phone mode: edge tabs launcher, phone cards, select geometry, guest header): batch Appendix JC-D **Pass-Low**. Residual JC-L1: after a folded edge tab opens a dialog, closing it returns focus to `<body>` (the tab is hidden); fix in 2.41.1. Design points: the launcher runtime only toggles an attribute on `<html>`, `aria-expanded` and the focus; it reads no data, parses no HTML and never captures Tab (no focus trap); listeners are delegated and members read through the prototypes. The responsive-table peer writes the header's label (`textContent`) into `data-rt-label` with `setAttribute`, and copies `data-nowo-ui-phone` values from header to cells; the CSS prints the label with `attr()` (text only). The guest header's links go through `nowo_ui_safe_href()` (relative, http, https, mailto; other schemes print no link) and are auto-escaped. Points for the auditor: the byte-for-byte guarantee without the new options (list, `table`, `responsive_table`, guest layout); the fold CSS requires `data-nowo-ui-edge-tabs-ready`, so the tabs stay reachable without the runtime; the launcher partial drops `on*` attributes.

Unreleased (2.41.1, edge tabs launcher JC-L1 / JC-I12 / JC-I15): **audited (batch Appendix JD, Pass)**. The runtime adds one capture `close` listener on the document; after a dialog closes it only moves the focus to the launcher when the focus is lost and the last tab used from the fold is not rendered. It sets `id` (generated, only on tabs without one) and `aria-controls` on the launcher; no data read, no HTML parsed, Tab still never captured. The fold CSS now also requires a launcher without `hidden`.

Unreleased (motion tokens): batch audit Appendix HW (2026-11-07), on `f38b4f4`: Medium. HW-M1 and HW-M2 fixed at `6bc7750`; HW-L7 fixed and HW-L9 documented at `f5bf641`; delta audit: **Pass (good)**. HW-L1 and HW-L2 accepted and documented, HW-L3 fixed for menus. Open: HW-L8 and HW-L9 (Low), and HW-L10 (Low, older).

Unreleased (2.48.0, Wiki page layout: side panel `drawer_below` / `persist`, `rail_toggle`, layout-state script): independent audit Appendix LV (2026-11-11), on `ed5365c`: **Pass-Low**. Fixed before the tag: LV-L1 (`rail_toggle` `attr` through `nowo_ui_safe_attrs()` with its own attributes reserved; `href` and `state_url` through `nowo_ui_safe_href()`), LV-L2 (a server-open `lg` / `xl` panel starts closed under its breakpoint instead of a modal drawer on load), LV-I1, LV-I2, LV-I3 (the rail store POST and its CSRF header go only to the page's own origin) and LV-I6. Open (Info, documented): LV-I4 (localStorage layout keys are per browser, not per user; UI state only), LV-I5 (put the rail toggle first in its host), LV-I7 (`display: block` tables in rendered content; prefer a scroll-region wrapper).

Since 2.48.0 (monorepo `BUNDLES_SECURITY_ANALYSIS.md`): 2.48.0 independent audit Appendix LV (2026-11-11), **Pass-Low** on `ed5365c`, delta on `2f676f4` **Pass**; LV-L1 and LV-L2 fixed. 2.48.1 (page loader ignores a cancelled link click) Appendix ME (2026-11-11), **Pass / Low**, ME-U-L1 documented. 2.49.0 (framework-free listing and redirect-event ports) Appendix MR (2026-11-11): MR-U-L1 (only `nowo_ui_listing_*` cookies are copied) and MR-U-L2 (a null `viewerId` fails closed) fixed, no markup change, no open redirect. 2.49.1 changes CSS and tests only.

Unreleased (2.53, `combobox`: partial, `ComboboxType`, `js/nowo-ui-combobox.js`): Audit RU (2026-11-16): **RELEASE OK**, on `33466ec`;
no High or Medium. Fixed before the tag: RU-L1 (Low: leaving the field cancels the planned search and aborts the request in flight,
so the list cannot reopen after focus left), RU-I1 (Info: the hidden `value_input` must share a real form with the field), RU-I2
(Info: `ComboboxType` refuses an absolute `url` of another origin at option resolution, by the script's rules). The fixes are
**re-verification pending**. Design points: the runtime sends a `GET` only to an http(s) URL on the page's origin (`new URL()` against the base
URI, origin compared before `fetch`, `mode: 'same-origin'`, credentials same-origin), so a host-given or tampered `data-nowo-ui-combobox-url`
cannot reach another origin or leak the term there; a redirect to another origin fails. The answer must be `application/json` or
`+json`, is read through own properties only, strings (or finite numbers) only, at most 20 groups, 100 options and 300 characters per
text, and every text goes through `textContent`; no `innerHTML`, no HTML parsing, no URL from the answer is followed. The picked value
goes only into the field and an optional hidden input that must be `type="hidden"` and in the same, real form as the field.
`ComboboxType` refuses a `url` that is not a single-`/` path or an http(s) URL of the current request's origin (no `//host`,
`/\host`, `javascript:`, other host, scheme or port), bounds `min_length`, `debounce`, `param`
and the label keys. The endpoint is the host's: it checks access, limits the term and the rate, and returns only what the user may
see. Server side nothing is kept between requests (FrankenPHP worker mode, kernel reset off; igor clean). No style attribute, no inline
script; attributes and document members are read through the prototypes; importing touches no DOM.

2.65.0 to 2.68.0 (`list_filters` phone sheet, `form_actions` partial, form row hook and money / percent input groups, `nowo_ui_after_page_header` slot, `confirm_dialog` with `dialog_src`, shared table confirm): delta audit Appendix ZV (2026-11-23, monorepo `BUNDLES_SECURITY_ANALYSIS.md`): **Pass (good)**, overall risk **Low**, no Critical, High, Medium or Low; Appendix ZC covers 2.63.1 to 2.64.0. Every new option is opt-in and the defaults print the 2.64 markup. The shared confirm fills its dialog with `textContent` only, and its confirm button submits the row's own hidden POST form (target and CSRF token stay in that form); a toggle without a form, or a script `nowoUiOpenConfirm(id)`, opens nothing. `dialog_src` refuses script URLs (disabled opener) and fetches through the same-origin remote form dialog runtime. Open (Info): ZV-I1, `form_actions` prints `cancel_href` as given, like the form scaffold's `cancelHref`: pass only host values, never request data; ZV-I2, `SafeHref` does not check the origin of a `dialog_src` link (the runtime refuses to fetch another origin): never take `dialog_src` from the request.

## Secrets and cryptography

The bundle does **not** implement cryptography or store API keys. Nothing secret belongs in `config/packages/nowo_ui_kit.yaml` or the Flex recipe.

## Logging

No request logging or PII collection is performed by this bundle. 2.40: when the appearance or brand provider throws, a `warning` is logged through the `logger` service (if any) with the exception; no request data.

## Dependencies and updates

Keep Composer and pnpm lockfiles current. Run `composer audit` before releases. Dependabot PRs are welcome after CI green.

## Permissions and exposure

Ui Kit has **no routes**. Integrators who embed shell/aside chrome in an admin area must apply their own Symfony Security `access_control`.

## Reporting a vulnerability

Prefer private disclosure to the maintainers listed in `composer.json` / GitHub security advisories for [nowo-tech/UiKitBundle](https://github.com/nowo-tech/UiKitBundle).

## Release security checklist (12.4.1)

Before tagging a release, confirm:

| Item | Notes |
|------|--------|
| **SECURITY.md** | This document is current and linked from the README where applicable. |
| **`.gitignore` and `.env`** | `.env` and local env files are ignored; no committed secrets. |
| **No secrets in repo** | No API keys, passwords, or tokens in tracked files. |
| **Recipe / Flex** | Default recipe does not ship production secrets. |
| **Input / output** | Outputs escaped in Twig where host data is rendered. |
| **Dependencies** | `composer audit` run; issues triaged. |
| **Logging** | Bundle does not log secrets. |
| **Cryptography** | Not used. |
| **Permissions / exposure** | No routes; admin embedding documented in USAGE. |
| **Limits / DoS** | N/A for presentation-only helpers. |

Record confirmation in the release PR or tag notes.
