# Configuration — Nowo UiKit Bundle

## Table of contents

- [Root keys](#root-keys)
- [Row actions confirm (2.22)](#row-actions-confirm-222)
- [Action icons and variants](#action-icons-and-variants)
- [Panel path rewrites](#panel-path-rewrites)
- [Release check](#release-check)
  - [Release check timeouts (REQ-RUNTIME-001)](#release-check-timeouts-req-runtime-001)
- [Appearance](#appearance)
- [Route links](#route-links)
- [Error pages](#error-pages)
- [App shell](#app-shell)
- [Auth panel (2.44)](#auth-panel-244)
- [Compact header (2.27)](#compact-header-227)
- [Remote dialog (2.28)](#remote-dialog-228)
- [Dialogs runtime (2.70)](#dialogs-runtime-270)
- [Shell focus mode (2.55)](#shell-focus-mode-255)
- [Font preload (2.21)](#font-preload-221)
- [List scaffold filters (2.30)](#list-scaffold-filters-230)
- [List card primary action (2.93)](#list-card-primary-action-293)
- [Tab rows (2.80)](#tab-rows-280)
- [Toasts (2.97)](#toasts-297)
- [Override the texts](#override-the-texts)
- [Examples](#examples)
  - [Bootstrap 5 (demo default)](#bootstrap-5-demo-default)
  - [Tailwind](#tailwind)
  - [Foundation](#foundation)
  - [Own design system (Beacon-style)](#own-design-system-beacon-style)

## Root keys

Alias: **`nowo_ui_kit`**

| Key | Type | Default | Description |
|-----|------|---------|-------------|
| `css_framework` | enum | `bootstrap5` | `bootstrap` (alias of `bootstrap5`), `bootstrap4`, `bootstrap5`, `tabler`, `tailwind`, `foundation`, `custom`, `none` |
| `base_stylesheet` | bool | `false` | **2.51**: link UiKit's opt-in default theme (`css/nowo-ui-base.css`) before `nowo-ui.css` in the document / error layouts — body font stack, page gutters and masthead height for a host with no CSS framework and no theme file. Its cascade layer sits below `base`, so a framework, host utilities and unlayered host CSS still win. See [THEMING.md](THEMING.md#the-default-theme-251) |
| `icon_set` | enum | `bootstrap-icons` | `bootstrap-icons`, `tabler-icons`, `ux_icon`, `svg_inline`, `none` — how glyphs are drawn |
| `row_actions_display` | enum | `icon` | Table/list row actions: `icon` (glyph + visually hidden label), `text` (visible label only), `icon_text` (glyph + visible label) |
| `row_actions_confirm` | enum | `inline` | How `confirm_message` of 1.x `_row_actions` POST hashes asks (since 2.22.0): `inline` (`onsubmit="return confirm(…)"`, unchanged markup), `native` / `dialog` (no inline handler: the `confirm-submit` Stimulus peer asks with `window.confirm()` / the kit `<dialog>`). See [ROW_ACTIONS.md](ROW_ACTIONS.md#confirm-contract-for-post-hashes-222) |
| `dialogs.runtime` | enum | `iife` | 2.70: `iife` or `stimulus` — the runtime of the on-demand dialog shells ([Dialogs runtime](#dialogs-runtime-270)) |
| `table_confirm` | enum | `per_row` | Row actions with a `Confirm` in the `table` partial (since 2.68.0): `per_row` (one confirm `<dialog>` with its POST form + CSRF per row; default, **deprecated**, `shared` becomes the default in 3.0) or `shared` (one dialog per table filled when it opens; each row keeps its toggle and a hidden POST form). The `table` option `confirm_shared` wins. 2.70: menus and row actions outside the `table` partial follow it too (one dialog per group, `confirm_group`). See [PAGE_CONTRACT.md](PAGE_CONTRACT.md#view-models) "One shared confirm dialog per table" |
| `action_icons` | map | `{}` | Opt-in: canonical kind → icon name `[prefix:]name`. Every use of the kind follows it, chrome included. See [Action icons](#action-icons-and-variants) |
| `action_variants` | map | `{}` | Opt-in: canonical kind → `primary` \| `secondary` \| `danger`, for actions without an explicit variant. See [Action icons](#action-icons-and-variants) |
| `panel_path_rewrites` | map | `{}` | Legacy path prefix → new prefix (e.g. `/admin/blog: /panel/blog`). Empty = feature disabled (since 1.9.0) |
| `release_check` | map | `enabled: false` | Optional GitHub release-version checker (footer dialog + JSON endpoint). See [Release check](#release-check) |
| `appearance` | map | `enabled: false` | Optional site appearance SPI: presets, `--nowo-ui-*` token emitter, Twig functions, optional form (since 1.16.0). See [Appearance](#appearance) |
| `route_links` | map | `routes: {}` | Route (prefix) → link map for `nowo_ui_route_link()`, e.g. the page-edge manual tab (since 1.17.0). See [Route links](#route-links) |
| `error_pages` | map | kit layout + texts | Kit HTTP error pages (since 2.6.0). See [Error pages](#error-pages) |
| `shell` | map | `kit_styles: true`, `sidebar_layout: below-header`, `sidebar_style: classic` | Signed-in app shell templates (since 2.6.0; sidebar layout, brand and hover expand since 2.32.0; sidebar style since 2.52.0). See [App shell](#app-shell) |
| `auth_panel` | map | `brand: auto` | Auth scaffold panel brand region (since 2.44.0): `auto` \| `none`. See [Auth panel](#auth-panel-244) |
| `header` | map | `presentation: standard`, `compact_actions: page` | Compact header (since 2.27.0): default page-header presentation and where `PageHeader::actions` go in compact. See [Compact header](#compact-header-227) |
| `font_preload` | map | `fonts: []`, `manifest.path: null` | `<link rel="preload" as="font">` tags in the document / error layouts (since 2.21.0). See [Font preload](#font-preload-221) |

Parameters / Twig globals:

- `%nowo_ui_kit.css_framework%` → `nowo_ui_kit_css_framework` (normalized: `bootstrap` → `bootstrap5`)
- `%nowo_ui_kit.icon_set%` → `nowo_ui_kit_icon_set`
- `%nowo_ui_kit.row_actions_display%` → `nowo_ui_kit_row_actions_display`
- `row_actions_confirm` → Twig global `nowo_ui_kit_row_actions_confirm` (no container parameter)
- `table_confirm` → Twig global `nowo_ui_kit_table_confirm` (no container parameter)
- `dialogs.runtime` → Twig global `nowo_ui_kit_dialogs_runtime` (2.70; no container parameter)
- `%nowo_ui_kit.panel_path_rewrites%` — the validated rewrite map (no Twig global)
- `%nowo_ui_kit.appearance.enabled%` (no Twig global; use the `nowo_ui_appearance*()` functions)
- `%nowo_ui_kit.appearance.provider_is_default%` (2.40): `true` when `appearance.provider` is null, so a bridge (InstanceSettings' brand) may take the provider over; a host provider always wins
- `%nowo_ui_kit.route_links%` (no Twig global; use `nowo_ui_route_link()`)
- `%nowo_ui_kit.release_check.enabled%`, `%nowo_ui_kit.release_check.github_repo%`, `%nowo_ui_kit.release_check.current_version%` → Twig global `nowo_ui_kit_release_check` (`{enabled, current_version}`)
- `%nowo_ui_kit.error_pages%` → Twig global `nowo_ui_error_pages` (`{layout_template, theme_storage, theme_toggle, html_attributes, translation_domain, translation_prefix}`) and the functions `nowo_ui_error_page()` / `nowo_ui_error_text()` (2.6)
- `nowo_ui_kit.shell` → Twig global `nowo_ui_kit_shell` (the whole map, 2.6)
- `%nowo_ui_kit.auth_panel.brand%` → Twig global `nowo_ui_kit_auth_panel` (`{brand}`, 2.44)
- `nowo_ui_kit.header` → Twig global `nowo_ui_header` (a stateless `HeaderPresentationResolver`) and the function
  `nowo_ui_header_presentation()` (2.27; no container parameter)

Asset package (always prepended): `nowo_ui_kit` → `/bundles/nowouikit`.

`icon_set` and `row_actions_display` are independent: with `row_actions_display: text`, `_row_actions` does not emit glyphs (regardless of `icon_set`).

## Row actions confirm (2.22)

`row_actions_confirm` (`inline` | `native` | `dialog`, default `inline`) picks how a 1.x `_row_actions` POST hash with
`confirm_message` asks; a single include overrides it with `confirm_mode`. Full table:
[ROW_ACTIONS.md](ROW_ACTIONS.md#confirm-contract-for-post-hashes-222).

```yaml
nowo_ui_kit:
    row_actions_confirm: dialog   # or native; inline (default) keeps the 2.21 markup byte for byte
```

- **`native` / `dialog` need the `confirm-submit` Stimulus peer** registered on every page that renders row actions
  (`app.register('confirm-submit', ConfirmSubmitController)`, [STIMULUS.md](STIMULUS.md)). Without it (or before it
  connects) the kit confirm runtime (`js/nowo-ui-confirm.js`, in the default `nowo_ui_script_names()` set) **fails
  closed** since 2.23: it asks with the browser's `window.confirm()` and cancels the submit when declined, and prints a
  `console.warn` the first time such a form submits with no peer connected. Without that runtime either, the forms
  submit with no confirmation.
- **Host `attr.onsubmit`**: with `inline` the kit's own `onsubmit="return confirm(…)"` wins and a host `attr.onsubmit`
  is dropped (unchanged since 1.x). With `native` / `dialog` the kit prints no `onsubmit`, so a host `attr.onsubmit`
  **is rendered and runs before the peer**: remove any host `return confirm(…)` there (it would ask twice) and any
  handler that returns `false` (the peer never asks).
- **Default**: `inline` output is byte-identical to 2.21 (`tests/Unit/PageContract/RowActionsConfirmBcTest.php`,
  fixtures `tests/Fixtures/bc-2.21`); hosts that do not set the key see no change.

## Action icons and variants

One icon per action, set once in the kit; bundles pass a kind, never an icon name. Both maps are empty by default and
the output is then unchanged. Keys are canonical kinds; names follow the grammar of the other kits
(`[prefix:]name`: lowercase letters, digits, single hyphens). An unknown kind, a bad name or an unknown variant fails the
container build, and so does `action_variants.delete` with anything but `danger`. Values are plain strings: no environment
placeholders. Under `ux_icon`, import the icons you name: `ux:icons:lock` does not see them.

```yaml
nowo_ui_kit:
    icon_set: ux_icon
    row_actions_display: icon_text # set it together with action_icons, not before: until then kit kinds draw bi:*
    action_icons:
        create: 'tabler:plus'
        edit: 'tabler:pencil'
        view: 'tabler:eye'
        hide: 'tabler:eye-off'
        share: 'tabler:share'
        copy: 'tabler:copy'
        export: 'tabler:download'
        download: 'tabler:download'
        import: 'tabler:upload'
        refresh: 'tabler:refresh'
        retry: 'tabler:refresh'
        run: 'tabler:player-play'
        stop: 'tabler:player-stop'
        pause: 'tabler:player-pause'
        resume: 'tabler:player-play'
        extend: 'tabler:clock-plus'
        revoke: 'tabler:user-off'
        archive: 'tabler:archive'
        filter: 'tabler:filter'
        filter_off: 'tabler:filter-off'
        close: 'tabler:x'
        cancel: 'tabler:x'
        delete: 'tabler:trash'
        save: 'tabler:device-floppy'
        send: 'tabler:send'
        sign_in: 'tabler:login'
        sign_out: 'tabler:logout'
        reset: 'tabler:arrow-back-up'
        mark_done: 'tabler:check'
        mark_all_done: 'tabler:checks'
        move: 'tabler:arrows-exchange'
        enable: 'tabler:power'
        disable: 'tabler:power'
    action_variants:
        create: secondary # Action::create() stays primary for the page's main action
        filter: secondary # the filter bar's submit
```

Under `icon_set: tabler-icons` / `bootstrap-icons` a name of another set falls back to the kit default of the kind;
`svg_inline` and `none` ignore the map. Twig globals: `nowo_ui_kit_action_icons`, `nowo_ui_kit_action_variants`
(from a service, so the bundle order does not matter). The per-set table, the recommended standard and what the map also
switches on (the kind's icon on toolbar actions and menu items) are in
[ROW_ACTIONS.md](ROW_ACTIONS.md#one-icon-per-action). Hosts that replace `components/_icon.html.twig` keep their
template and must read the map themselves.

## Panel path rewrites

Since **1.9.0**. Some kits hardcode `/admin/...` in their route attributes. `panel_path_rewrites` lets the host move those surfaces (for example to `/panel/...`) without forking the kit:

```yaml
# config/packages/nowo_ui_kit.yaml
nowo_ui_kit:
    panel_path_rewrites:
        '/admin/page-builder': '/panel/page-builder'
        '/admin/blog': '/panel/blog'
        '/settings/seo': '/panel/seo/settings'
```

When the map is **non-empty** the bundle registers:

1. **`PanelPathRewritingLoader`** — decorates `routing.loader` and rewrites every loaded `RouteCollection` path (the **longest** matching prefix wins).
2. **`LegacyPanelPathRedirectSubscriber`** (`kernel.request`, priority 32) — redirects requests to a legacy prefix to the new path, preserving the sub-path and query string: **301** for `GET`/`HEAD`, **308** for other methods (method/body preserved).

Rules:

- Prefixes are matched on path-segment boundaries: `/admin/blog` matches `/admin/blog`, `/admin/blog/{id}` and `/admin/blog{_format}`, but not `/admin/blogger`.
- Both prefixes must start with `/`; trailing slashes are ignored.
- Prefixes must be same-origin paths: a leading `//` or any backslash is rejected. A root target (`'/admin': '/'`) is allowed; redirect targets are always normalised to a single leading `/` (never `//host`).
- The target must differ from the source and must not be nested under it (`/admin` → `/admin/panel` is rejected to avoid redirect loops).
- Route names and URL generation are unaffected (routes keep their names; generated URLs use the new paths).
- With the default empty map, nothing is registered — behavior is identical to 1.8.x.

## Release check

Optional, **off by default**. Shows the installed version as a small button; the dialog lazily asks GitHub whether a newer **public** release exists (no request on page render, no auto-upgrade).

```yaml
# config/packages/nowo_ui_kit.yaml
nowo_ui_kit:
    release_check:
        enabled: true
        github_repo: 'acme/my-app'          # public owner/name
        current_version: '%app.version%'     # clean x.y.z (optional leading v)
        # 2.33: enabled also takes a parameter or an env var, e.g. '%app.update_check%' or '%env(bool:APP_UPDATE_CHECK)%'
        # (false at runtime: the check is skipped, the endpoint answers 404, the footer button is hidden)
        # cache_ttl: 43200                   # seconds (min 60), cache.app
        # default_branch: main               # compare target when already up to date
        # user_agent: nowo-ui-kit-release-check
        # timeout: 5.0                       # seconds, releases/latest request (0.1-60)
        # releases_timeout: 8.0              # seconds, versions-behind listing (0.1-60)
```

```yaml
# config/routes/nowo_ui_kit.yaml
nowo_ui_kit_release:
    resource: '@NowoUiKitBundle/Resources/config/routes/release_check.yaml'
```

```twig
{% include '@NowoUiKitBundle/partials/_release_version.html.twig' %}
<script src="{{ asset('js/nowo-ui-confirm.js', 'nowo_ui_kit') }}" defer nonce="{{ app.request.attributes.get('csp_nonce') }}"></script>
<script src="{{ asset('js/nowo-ui-release.js', 'nowo_ui_kit') }}" defer nonce="{{ app.request.attributes.get('csp_nonce') }}"></script>
```

| Key | Default | Description |
|-----|---------|-------------|
| `enabled` | `false` | Registers `ReleaseUpdateChecker` (needs `symfony/http-client`; `LogicException` at container build otherwise) |
| `github_repo` | `''` | `owner/name`; anything else (URLs, `..`, extra segments) skips the check at runtime |
| `current_version` | `''` | Installed label; empty / git-describe / pre-release labels → `status: skipped` |
| `cache_ttl` | `43200` | Seconds the GitHub answer is cached per repo + version (`cache.app`) |
| `default_branch` | `main` | Compare target when the installed version is the latest |
| `user_agent` | `nowo-ui-kit-release-check` | Sent to `api.github.com` |
| `timeout` | `5.0` | Idle timeout (seconds, HttpClient `timeout`) of the `releases/latest` request; `0.1`–`60` |
| `releases_timeout` | `8.0` | Idle timeout (seconds) of the `releases` listing used to count versions behind; `0.1`–`60` |

Behaviour:

- Route `nowo_ui_kit_release_status` (`GET /_nowo-ui/release/status`) → JSON `{status, current, latest, updateAvailable, versionsBehind, releaseUrl, compareUrl, checkedAt}` with `Cache-Control: private, no-store`. While disabled the controller still exists and answers **404**, so an imported route never breaks the router.
- At most two GitHub calls per TTL (`releases/latest` + one page of `releases` to count newer non-prerelease tags). Timeouts `timeout` (5 s) / `releases_timeout` (8 s), no redirects; every failure soft-fails to `status: error` and is logged (`logger` if present). A failed `releases/latest` fetch (rate limit, outage, bad payload) is cached as an error for `ReleaseUpdateChecker::ERROR_CACHE_TTL` (5 minutes, or `cache_ttl` if shorter), so failures are not retried on every hit.
- Only `https://github.com/…` URLs are returned and rendered.
- Partial options: `version`, `status_url`, `id`, `title`, `stimulus` (use peers `confirm-dialog` + `release-status` instead of the IIFEs), `force`, `framework`, `trigger_class`, `wrapper_class`. Labels live in the `NowoUiKitBundle` domain (`release.*`).
- **The endpoint is anonymous by default** and discloses the installed version (useful to an attacker matching known CVEs). Unless the version is public anyway, put it behind your admin firewall, for example by importing it under an admin prefix and adding an access rule:

  ```yaml
  # config/routes/nowo_ui_kit.yaml
  nowo_ui_kit_release:
      resource: '@NowoUiKitBundle/Resources/config/routes/release_check.yaml'
      prefix: /admin

  # config/packages/security.yaml
  security:
      access_control:
          - { path: ^/admin/_nowo-ui/release/status, roles: ROLE_ADMIN }
  ```

  The partial's default `status_url` is `path('nowo_ui_kit_release_status')`, so the prefix is picked up automatically; only include the partial for users who can reach the route.

### Release check timeouts (REQ-RUNTIME-001)

The release check is the only blocking I/O in the bundle: at most two outbound GitHub requests on a cache miss, from
the opt-in status endpoint only (never during an HTML render). Keep the deadlines layered so the innermost one fires
first and the request is freed:

| Layer | Default | Rule |
| ----- | ------- | ---- |
| `release_check.timeout` / `release_check.releases_timeout` | 5 s / 8 s | Fires first; the checker soft-fails to `status: error` and negatively caches it for 5 minutes |
| PHP `max_execution_time` | host php.ini | Strictly greater than the sum of both timeouts (13 s with the defaults) |
| Reverse proxy / Caddy `servers.timeouts.write` | host | Strictly greater than PHP |
| FrankenPHP `max_wait_time` (worker mode) | host | Caps how long a request waits for a free thread |

When you raise either timeout, raise PHP and the HTTP write deadline in the same change. Under FrankenPHP worker mode a
stuck call pins one thread for at most the configured timeout; the cache keeps the endpoint from fanning out to GitHub.

## Appearance

Since **1.16.0**, off by default. Lets an admin pick the site palette (light and dark), corner style and border
strength, stored by the host; the kit ships the presets, emits the `--nowo-ui-*` tokens and prints them with the CSP
nonce. No entity, no controller: storage stays in the host behind `AppearanceProviderInterface`. Details and the
token list: [THEMING.md — Appearance SPI](THEMING.md#appearance-spi).

```yaml
# config/packages/nowo_ui_kit.yaml
nowo_ui_kit:
    appearance:
        enabled: true
        provider: App\Appearance\DbAppearanceProvider   # service implementing AppearanceProviderInterface; null = `defaults`
        brand: auto                  # 2.40: auto | off — with provider null, a BrandProviderInterface service drives the appearance
        head_links: false            # 2.40: kit layouts print nowo_ui_appearance_head() (favicon, apple-touch icon, theme-color)
        defaults:                    # used by the config provider (and as your "reset" values)
            brand_name: 'Acme'
            brand_eyebrow: 'Operations'
            preset: slate            # light colours from this preset
            preset_dark: midnight    # dark colours from this preset
            corner_style: soft       # sharp | soft | rounded
            border_strength: medium  # subtle | medium | strong
            footer_fixed: false
        presets:                     # host presets (listed first); a built-in id replaces the built-in
            acme:
                mode: light          # which half "applying" the preset replaces
                light: { accent: '#7c3aed', accent_deep: '#5b21b6', danger: '#b42318', warn: '#b54708', paper: '#f7f5ff', ink: '#1e1b4b', surface: '#ffffff' }
                dark:  { accent: '#a78bfa', accent_deep: '#c4b5fd', danger: '#f97066', warn: '#fdb022', paper: '#0b0618', ink: '#ede9fe', surface: '#140d26' }
        builtin_presets: [ocean, slate, sandstone, midnight, obsidian, aurora, ember]   # default: all
        kit_tokens: true             # false = write only the aliases
        token_aliases:               # kit token => extra properties that receive the same value
            '--nowo-ui-primary': ['--brand-primary']
        selectors:                   # the three emitted blocks
            root: ':root'
            light: ':root, [data-theme="light"]'
            dark: '[data-theme="dark"]'
        shadow_rgb_fallback: '15 23 42'   # --nowo-ui-shadow-rgb when the light ink is not hex
```

| Key | Default | Notes |
|-----|---------|-------|
| `enabled` | `false` | Registers the services and Twig functions |
| `provider` | `null` | Service id; null = `nowo_ui_kit.appearance.config_provider` (the `defaults`), or the brand provider below |
| `brand` | `auto` | 2.40 (spec 220). `auto`: with `provider` null **and** a `Nowo\Brand\Contract\BrandProviderInterface` service (package `nowo-tech/brand-contracts` ^1.0, optional), `BrandAppearanceProvider` serves the brand's name, eyebrow, colours and logos; corner style, border strength and fixed footer stay from `defaults`, and `defaults` is also served when the brand provider throws. No brand service = no change. `off`: always the `defaults` |
| `head_links` | `false` | 2.40. The kit document and error layouts print `nowo_ui_appearance_head()` after the viewport meta (favicon / apple-touch links of the appearance logos, `meta theme-color` per colour scheme). Off = the 2.39 `<head>` |
| `defaults.*` | see above | `preset` / `preset_dark` may name a host preset |
| `presets` | `{}` | Ids: lowercase letters, digits, `-`, `_`; colours validated as CSS colours |
| `builtin_presets` | all 7 | Subset of `ocean`, `slate`, `sandstone`, `midnight`, `obsidian`, `aurora`, `ember` |
| `kit_tokens` | `true` | |
| `token_aliases` | `{}` | Keys must be emitted kit tokens; values `--name` (a single string is accepted) |
| `selectors` | `:root` / `:root, [data-theme="light"]` / `[data-theme="dark"]` | No `{`, `}`, `;`, `<`, `>` |
| `shadow_rgb_fallback` | `15 23 42` | Three channels |

Services (when enabled): `nowo_ui_kit.appearance.provider` (alias of your provider; also
`AppearanceProviderInterface`), `nowo_ui_kit.appearance.config_provider` (`ConfigAppearanceProvider`),
`nowo_ui_kit.appearance.preset_registry` (`AppearancePresetRegistry`), `nowo_ui_kit.appearance.css_emitter`
(`AppearanceCssEmitter`), the Twig extension, and — only when `symfony/form` is installed — the form types
`AppearanceType` / `AppearancePaletteType`. Services implementing `AppearancePresetProviderInterface` are tagged
`nowo_ui_kit.appearance_preset_provider` automatically and add their presets.

2.40: `nowo_ui_kit.appearance.brand_provider` (`BrandAppearanceProvider`) exists only when `provider` is null, `brand` is
`auto`, `nowo-tech/brand-contracts` is installed and a `BrandProviderInterface` service or alias is defined; the
compiler pass `BrandAppearanceProviderPass` then points `nowo_ui_kit.appearance.provider` at it, unless another pass
(InstanceSettings' bridge) already re-aliased the provider. `nowo_ui_kit.appearance.view` (`AppearanceView`, always
registered) is what the kit templates and the `nowo_ui_appearance*()` functions read: it never throws and memoises per main request. `nowo_ui_kit.appearance.defaults_provider` (private) is the kit's fallback; decorate `config_provider` freely. Logos and the brand region: [THEMING.md — Brand and
logos](THEMING.md#brand-and-logos-240).

## Route links

Since **1.17.0**. A route or route prefix → link map read by the Twig function `nowo_ui_route_link(route = current
route)`, which returns `{url, path, testid, prefix}` or `null`. A key matches the route itself or any route starting
with `<key>_` (`admin_users` matches `admin_users_edit`, not `admin_usersx`); the longest key wins. Typical use: the
"Read this chapter in the manual" page-edge tab (`partials/_edge_tab.html.twig`, see
[USAGE.md](USAGE.md#page-edge-tab-and-route-links)). The function is always registered; with an empty map it returns
`null`.

```yaml
# config/packages/nowo_ui_kit.yaml
nowo_ui_kit:
    route_links:
        base_url: '%env(DOCS_URL)%'          # prepended to relative paths ("/", "//", "http(s)://" are kept as is)
        default_testid: manual-link-admin    # testid of entries without their own (optional)
        routes:
            admin: manual/05-admin.md         # admin, admin_* …
            admin_users: manual/05-admin.md#users
            admin_mailer: { path: manual/10-email.md, testid: manual-link-mailer }
```

| Key | Default | Description |
|-----|---------|-------------|
| `base_url` | `''` | Prefix of relative paths |
| `default_testid` | `null` | `testid` returned when an entry has none |
| `routes` | `{}` | Route / prefix → path string, or `{path, testid}` (`path` required, non-empty) |

## Error pages

Since **2.6.0**. `@NowoUiKit/error/status.html.twig` renders every HTTP error code on `layout_template`; the host keeps
one file, `templates/bundles/TwigBundle/Exception/error.html.twig`:

```twig
{% extends '@NowoUiKit/error/status.html.twig' %}
```

```yaml
nowo_ui_kit:
    error_pages:
        layout_template: '@NowoUiKit/error/layout.html.twig'   # or a host template extending it (head assets, chat dock…)
        translation_domain: NowoUiKitBundle                    # e.g. messages: the app's own error.* texts
        translation_prefix: error                              # <prefix>.<code>.title|lead|hint|image_alt
        home_path: /
        illustrations:                                         # status code (or default) => asset path without extension
            404: illustrations/error-404                       # <picture>: error-404.webp <source> + error-404.png <img>
            503: { path: illustrations/error-503, width: 1536, height: 1024, webp: false, extension: png }
        illustration_width: 1024
        illustration_height: 683
        illustration_provider: null                            # 2.47: service id (ErrorIllustrationProviderInterface)
        illustration_provider_budget_ms: 0                     # 2.47: > 0 = skip a slow provider for the rest of the request
        webp: true
        retry_statuses: [408]                                  # + every 5xx: "Try again" on GET
        back_link_statuses: [404]                              # "Go back" for a same-site referer
        auto_retry_seconds: 600                                # 5xx on GET reloads itself (0 = never; never on POST)
        theme_storage: nowo-ui-theme                           # data-nowo-ui-theme-storage on <html> and the toggle
        theme_toggle: true
        html_attributes: {}                                    # e.g. { data-csp-strict-nonce: true } — no on*
```

| Key | Default | Description |
|-----|---------|-------------|
| `layout_template` | `@NowoUiKit/error/layout.html.twig` | Document the status template extends (Twig global `nowo_ui_error_pages.layout_template`) |
| `translation_domain` | `NowoUiKitBundle` | Domain of the texts; a key missing there falls back to UiKit's `NowoUiKitBundle` `error.*` |
| `translation_prefix` | `error` | Key prefix: `<prefix>.<code>.title\|lead\|hint\|image_alt`, `<prefix>.generic.*`, `<prefix>.home\|retry\|back\|retry_after\|auto_retry\|skip_to_content` |
| `home_path` | `/` | Href of "Back to home" |
| `illustrations` | `{}` | Code (400–599) or `default` → path string or `{path, width, height, webp, extension}` |
| `illustration_width` / `illustration_height` | `1024` / `683` | Default intrinsic size of the `<img>` |
| `illustration_provider` | `null` | 2.47: service id implementing `Nowo\UiKitBundle\View\ErrorIllustrationProviderInterface`, asked first per code. Null answer, any exception or an invalid `ErrorIllustration` → the `illustrations` map (code, then `default`), then none. The container build fails when the service is missing or does not implement the interface. See [USAGE.md](USAGE.md#error-illustration-provider-247) |
| `illustration_provider_budget_ms` | `0` | 2.47: when > 0, one provider call slower than this makes the rest of the **same request** skip the provider (one warning logged; the slow answer is still used). Never carried to the next request. 0 = no budget |
| `webp` | `true` | Print the `<source type="image/webp">` (`<path>.webp`) |
| `retry_statuses` | `[408]` | Statuses besides 5xx with "Try again" (GET only) |
| `back_link_statuses` | `[404]` | Statuses with "Go back" (same-site referer only) |
| `auto_retry_seconds` | `600` | Self-reload countdown of a 5xx on GET (`js/nowo-ui-error-retry.js`; 0 disables) |
| `theme_storage` | `nowo-ui-theme` | localStorage key of the light / dark theme |
| `theme_toggle` | `true` | Theme toggle in the top controls |
| `html_attributes` | `{}` | Extra `<html>` attributes (validated: no `on*`, scalar values) |

Texts (`nowo_ui_error_text(field, code)`): per-code fields of a code nobody translates use `<prefix>.generic.*`; a known
code without its own `title` / `lead` / `image_alt` uses the generic one, without `hint` none. Blocks, slots and the
host migration: [USAGE.md](USAGE.md#error-pages-26), [UPGRADING.md](UPGRADING.md#to-260).

## App shell

Since **2.6.0**. Options of the signed-in app shell templates (`@NowoUiKit/shell/*`, partials `app_shell_open`,
`app_shell_close`, `app_shell`, `app_shell_burger`); Twig global `nowo_ui_kit_shell`.

```yaml
nowo_ui_kit:
    shell:
        kit_styles: true             # false: only the app_* slot classes (host shell CSS / JS)
        sidebar_cookie: null         # e.g. beacon_sidebar: the aside state is rendered from it on the first paint
        sidebar_hidden_value: collapsed
        sidebar_rail_value: rail
        sidebar_storage: null        # localStorage key for nowo-ui-shell.js (kit_styles + rail_mode)
        sidebar_layout: below-header # 2.32: below-header | full-height (per request: _nowo_ui_sidebar_layout)
        sidebar_style: classic       # 2.52: classic | inset (per request: _nowo_ui_sidebar_style)
        brand:                       # 2.32: the shell brand without a template override
            name: null               # e.g. Acme Billing
            href: null               # e.g. /
            icon_src: null           # e.g. /images/logo.svg (else the name's initial)
        hover_expand: false          # 2.32: the icons-only rail widens on hover / focus (kit_styles + rail_mode)
```

| Key | Default | Description |
|-----|---------|-------------|
| `kit_styles` | `true` | Add the kit shell classes (`nowo-ui-shell`, `nowo-ui-header`, `nowo-ui-aside`, `nowo-ui-main`, `nowo-ui-burger`…) painted by `nowo-ui.css` and driven by `nowo-ui-shell.js`, plus `is-aside-collapsed` / `is-aside-rail` |
| `sidebar_cookie` | `null` | Cookie read server-side when the template passes no `collapsed` / `rail` |
| `sidebar_hidden_value` / `sidebar_rail_value` | `collapsed` / `rail` | Cookie values of the hidden aside and the icons-only rail |
| `sidebar_storage` | `null` | `data-nowo-ui-sidebar-storage` of a three-mode (`rail_mode`) kit-styled shell |
| `sidebar_layout` *(2.32)* | `below-header` | `below-header` (the 2.31 markup, byte for byte) or `full-height`: on desktop the aside runs from the top edge with the burger and the brand in its head; the header and the footer start at its right edge. Per request: the `app_shell_open` option `sidebar_layout`, then the request attribute `_nowo_ui_sidebar_layout` (`Nowo\UiKitBundle\Shell\SidebarLayout::ATTRIBUTE`, e.g. set from a user preference in a `kernel.request` listener). See [USAGE](USAGE.md#full-height-sidebar-layout-232) |
| `sidebar_style` *(2.52)* | `classic` | `classic` (the 2.51 markup, byte for byte) or `inset`: on desktop (901 px and up) the header, the aside and the footer share one shell surface with no border or separator between them, and the content is an inset panel with rounded corners, its own surface and a small gap from the aside, the header and the viewport edges (tokens `--nowo-ui-shell-inset-gap`, `--nowo-ui-shell-inset-radius`, `--nowo-ui-shell-inset-surface`, `--nowo-ui-shell-inset-panel-surface`). Phones are unchanged. Works with both `sidebar_layout` values, every aside mode and both content widths. Per request (a per-user preference): the `app_shell_open` option `sidebar_style`, then the request attribute `_nowo_ui_sidebar_style` (`Nowo\UiKitBundle\Shell\SidebarStyle::ATTRIBUTE`, values `classic` / `inset`, set from a `kernel.request` listener). See [USAGE](USAGE.md#inset-sidebar-style-252) |
| `brand.name` / `brand.href` / `brand.icon_src` *(2.32)* | `null` | The brand of the full-height aside head, and of the header when a page passes neither `brand_html` nor `brand`. `href` must be relative, http, https or mailto and `icon_src` relative, http or https: anything else (`javascript:`, `data:`…) fails the container compile. Prefer a same-origin or https `icon_src` (it is an `<img>`; allow it in `img-src`). `name` is escaped. The HTML options (`aside_brand_html`, `brand_icon_html`) are trusted HTML printed raw — see [USAGE](USAGE.md#full-height-sidebar-layout-232). The options `aside_brand_html`, `brand_icon_html`, `brand_icon_src`, `brand_name`, `brand_href` win |
| `hover_expand` *(2.32)* | `false` | `data-nowo-ui-sidebar-hover-expand` on a three-mode kit-styled shell: `nowo-ui-shell.js` widens the icons-only rail over the page on hover / keyboard focus (`is-aside-peek`). The option `hover_expand` wins |

<a id="auth-panel-244"></a>
## Auth panel (2.44)

Since **2.44.0**. The brand region of the auth scaffold panel (`@NowoUiKit/page/auth.html.twig`); Twig global
`nowo_ui_kit_auth_panel`.

```yaml
nowo_ui_kit:
    auth_panel:
        brand: auto   # auto (default) | none
```

| Key | Default | Description |
|-----|---------|-------------|
| `brand` | `auto` | `auto`: the 2.43 panel, byte for byte (the appearance logo lockup when Settings → Brand has a logo, else `AuthPage::brand` as text, else nothing). `none`: the panel prints no brand region at all (neither the lockup nor the `AuthPage::brand` text), for a host guest layout that already prints its brand above the panel. Any other value fails the container compile |

Per render, the Twig variable `nowo_ui_auth_brand` (`auto` | `none`) wins over the config: see
[USAGE](USAGE.md#auth-panel-brand-244).

## Compact header (2.27)

Since **2.27.0**. The page-header presentation of a request and where the page actions go in the compact one
([USAGE](USAGE.md#compact-header-227)).

```yaml
nowo_ui_kit:
    header:
        presentation: standard      # standard | compact | inline | no_intro | no_title | no_header (2.39): default when the request has no _nowo_ui_header_presentation
        compact_actions: page       # page | bar: with bar, compact page headers leave header.actions to the top bar
```

| Key | Default | Description |
|-----|---------|-------------|
| `presentation` | `standard` | Used when neither the template option nor the request attribute `_nowo_ui_header_presentation` (`Nowo\UiKitBundle\Shell\HeaderPresentation::ATTRIBUTE`) is set. An invalid value fails the config; an invalid request value is ignored. 2.39: `inline`, `no_intro`, `no_title`, `no_header` ([USAGE](USAGE.md#page-header-variants-239)) |
| `compact_actions` | `page` | `bar`: in the compact presentation `page/_page_header.html.twig` behaves as `header_actions: false` (`extra_actions` stay). The default keeps the actions in the page, so turning compact on without filling the bar never loses them |

## Remote dialog (2.28)

```yaml
nowo_ui_kit:
    remote_dialog:
        convert_redirects: false   # true: RedirectResponse → 204 + X-Nowo-Redirect for dialog requests
        step_routes: []            # 2.33: route names (* = any) whose redirects become 204 + X-Nowo-Dialog-Location
        request_header: X-Nowo-Dialog            # 2.33
        redirect_header: X-Nowo-Redirect         # 2.33
        location_header: X-Nowo-Dialog-Location  # 2.33
        direct_get:                # 2.73: remote dialog content opened directly (USAGE)
            query_parameter: _dialog
            routes: {}             # <dialog route>: {page: <owning page route>, dialog: <dialog id>, page_parameters: [] | {pageParam: dialogParam}, page_defaults: {}, page_resolver: null, pages: [], redirect_same_origin: false}
    theme:
        menu_semantics: null       # null | menu | disclosure (popover menus with items; USAGE "Menu semantics")
        dialog:
            height: content        # 2.31: content | size (THEMING "Dialog sizes")
```

| Key | Default | Description |
|-----|---------|-------------|
| `remote_dialog.convert_redirects` | `false` | A `kernel.response` listener (priority -10, main requests only) turns a `RedirectResponse` answered to a request with `X-Nowo-Dialog: 1` into `204` + `X-Nowo-Redirect` + `Vary`, when its target is a same-origin path; other answers are left alone. Without it, use `Nowo\UiKitBundle\Dialog\RemoteDialogResponder` (always registered, autowirable) |
| `remote_dialog.step_routes` | `[]` | 2.33: route names (`*` = any characters; letters, digits, `_ . - *`) whose redirects, answered to a main dialog request with a same-origin target, become `204` + `X-Nowo-Dialog-Location` (the next step, loaded into the same dialog). Every answer of these routes gets `Vary: <request header>`. Registers the listener also with `convert_redirects: false`. A `Nowo\UiKitBundle\Dialog\RemoteDialogRedirectEvent` listener can change the answer (`step` / `redirect` / null) or its path (re-validated) per redirect ([USAGE](USAGE.md#multi-step-flows-233)) |
| `remote_dialog.request_header` / `redirect_header` / `location_header` | `X-Nowo-Dialog` / `X-Nowo-Redirect` / `X-Nowo-Dialog-Location` | 2.33: the header names of the contract, read by `RemoteDialogResponder`, the listener, `nowo_ui_dialog_request()` and both drivers (the partial prints the non-default ones on the `<dialog>`). Header tokens (letters, digits, `-`, ≤ 64 characters), three different names, none of them a standard HTTP name (`Accept`, `Authorization`, `Cache-Control`, `Cookie`, `Location`, `Sec-*`…); anything else fails at compile time. Service `Nowo\UiKitBundle\Dialog\RemoteDialogHeaders` |
| `remote_dialog.direct_get.routes` | `{}` | 2.73: routes marked as remote dialog content, keyed by route name: `page` (owning page route, required), `dialog` (id of its `remote_form_dialog`, required), `page_parameters` (route parameters copied to the page route), `redirect_same_origin` (default `false`: a link of this origin followed as a page, `Sec-Fetch-Site: same-origin`, keeps the route's own page, the no-JS fallback). A top-level GET (`Sec-Fetch-Mode: navigate`, no dialog header) answered `200` HTML is redirected (`302`) to the owning page with the reopen query, and the page reopens the dialog on that route. Denied requests (`403` / `404`), POSTs, `422` and dialog fetches are unchanged. A host entry replaces a kit's entry whole; `<route>: false` (or `enabled: false`) unmarks it. An owning page that is itself a marked route fails the build. Empty = no listener. Kits prepend their routes ([USAGE](USAGE.md#remote-dialog-content-opened-directly-273)) |
| `remote_dialog.direct_get.routes.<route>.page_parameters` | `[]` | 2.73: a list of dialog route parameters copied to the page route by identical name. 2.74: also a map `{pageParam: dialogParam}` (e.g. `{id: projectId}`); list items and map entries can be mixed. Unmapped dialog parameters are not copied to the page ([USAGE](USAGE.md#owning-page-parameters-map-defaults-resolver-274)) |
| `remote_dialog.direct_get.routes.<route>.page_defaults` | `{}` | 2.74: fixed page route parameters (strings or integers, ≤ 512 characters), e.g. `{section: access}`; a parameter is mapped or defaulted, not both |
| `remote_dialog.direct_get.routes.<route>.page_resolver` | `null` | 2.74: id of a `Nowo\UiKitBundle\Dialog\RemoteDialogPageResolverInterface` service for page parameters that come from the record; runs only for a `200` HTML, non-streamed answer whose controller ran without an exception, and **must check access to the record itself**; `null`, an exception, another route or a reserved key (`query_parameter`, `_fragment`) = no redirect (the route keeps its own answer). Missing service or wrong class fails the build. Entries using `page_parameters` as a map, `page_defaults` or `page_resolver` are checked against the routes when the cache is warmed (unknown parameters, missing required page parameters, a default against a requirement fail the first boot and `cache:warmup`; run `cache:warmup` in CI) |
| `remote_dialog.direct_get.routes.<route>.pages` | `[]` | 2.82: instead of `page`, the closed list of owning pages (route names, at most 32, distinct) a `page_resolver` (required) chooses from by record; its answer must name one of them, any other route makes no redirect. `page` and `pages` are exclusive. Each listed page is checked like `page` when the cache is warmed (exists, takes the mapped and default parameters) and none may be a marked route (build error). The dialog reopens on any listed page (the route is in the safe list of each of them for its `dialog` id) ([USAGE](USAGE.md#owning-page-chosen-by-record-pages-282)) |
| `remote_dialog.direct_get.query_parameter` | `_dialog` | 2.73: the reopen query parameter (letters, digits, `_`); 2.74: a mapped, default or resolved page parameter cannot have this name (nor `_fragment`) |
| `theme.menu_semantics` | `null` | Default ARIA of popover menus with items: `null` = 2.27 markup, `menu` = APG menu button, `disclosure` = no `aria-haspopup`. The `menu` partial option wins |
| `theme.dialog.height` | `content` | 2.31 (dialog rule v2): `content` = every kit dialog is as tall as its content, capped at `min(size height token, 100dvh - 2rem)`, only the body scrolls; `size` = the 2.29 / 2.30 size's height for a dialog with a field, list, table or fold (prints `--nowo-ui-dialog-fill: 1` with the theme tokens). Markup is the same either way |

## Dialogs runtime (2.70)

```yaml
nowo_ui_kit:
    dialogs:
        runtime: iife   # iife (default) | stimulus
```

| Key | Default | Description |
|-----|---------|-------------|
| `dialogs.runtime` | `iife` | The runtime the on-demand dialog shells are wired for: the `remote_form_dialog` shell, `confirm_dialog` with `dialog_src`, the shared confirm dialog (`confirm_shared`, `table_confirm: shared`, menus with `confirm_group`). `iife` = the 2.68 markup, driven by `js/nowo-ui-dialog.js` / `js/nowo-ui-confirm.js`. `stimulus` = the same markup plus the Stimulus peers on the shells (`remote-form-dialog` in delegated mode, `confirm-shared`), for pages that load only the peers; with the IIFE runtimes loaded too the peers claim their dialogs and the IIFE runtimes leave them alone. The partial option `runtime` (and `stimulus: true` on `confirm_dialog`) wins. See [USAGE](USAGE.md#stimulus-runtime-270) |

## Shell focus mode (2.55)

Off by default. Enabled, the kit shell (`app_shell_open`) gets the focus mode attributes and the focus bar, the `scripts`
partial loads `js/nowo-ui-focus-mode.js` and the `focus_mode_toggle` partial renders its button. Usage, attributes and
keyboard: [USAGE "Shell focus mode"](USAGE.md#shell-focus-mode-255).

```yaml
nowo_ui_kit:
    theme:
        focus_mode:
            enabled: true
            regions: [sidebar, header, footer, side_panels, edge_tabs, dock]   # the default
            keep: [breadcrumb_min, search, timer_chip]
            shortcut: F             # null or false: no shortcut
            fullscreen: true        # false: no level 2 (no fullscreen controls)
```

| Key | Default | Description |
|-----|---------|-------------|
| `theme.focus_mode.enabled` | `false` | `false`: no shell attribute, no focus bar, no runtime, the toggle partial renders nothing — the 2.54 markup byte for byte |
| `theme.focus_mode.regions` | all six built-in | Shell regions hidden in focus mode. Built in: `sidebar` (the aside and its phone backdrop), `header` (the top bar), `footer`, `side_panels` (2.25 side panels, their toggles and backdrops), `edge_tabs` (the 2.41 launcher), `dock` (only marked elements). Any region also takes the elements marked `data-nowo-ui-focus-region="<name>"`, so a host can add its own names. A list in a later config file replaces the earlier one |
| `theme.focus_mode.keep` | `[]` | Elements kept visible inside hidden regions: those marked `data-nowo-ui-focus-keep="<name>"` with a listed name (e.g. `search`, `timer_chip`). `breadcrumb_min` is built in: the focus bar shows a one-line breadcrumb (the `header_crumbs` partial) next to its exit button |
| `theme.focus_mode.shortcut` | `F` | Toggles level 1 on pages with a toggle; one letter or digit after optional `Ctrl+` / `Alt+` / `Shift+` / `Meta+` (`Alt+Shift+F`). Without a modifier it never fires while typing. `null` / `false` / `''`: no shortcut |
| `theme.focus_mode.fullscreen` | `true` | Offer level 2 (the browser fullscreen on the shell). `false` hides the fullscreen button of the bar and renders no `level: 'fullscreen'` toggle |

Names are a lower-case letter then up to 31 of `a-z`, `0-9`, `_`; an invalid name or shortcut fails at compile time.

## Font preload (2.21)

Since **2.21.0**. `<link rel="preload" as="font" type="…" crossorigin>` tags for the fonts painted above the fold, so
text does not wait for the stylesheet to discover them. The UiKit document and error layouts print them right after the
viewport meta through `nowo_ui_font_preload()`; a host layout that extends neither prints `{{ nowo_ui_font_preload() }}`
in its `<head>`. Nothing is printed while nothing is configured.

```yaml
nowo_ui_kit:
    font_preload:
        fonts: ['/fonts/inter-latin-400-normal.woff2']        # served URLs, printed as given
        manifest:                                              # hashed Vite builds
            path: '%kernel.project_dir%/public/build/.vite/manifest.json'
            entry: 'assets/app.ts'
            prefixes: ['montserrat-latin-400-normal', 'montserrat-latin-600-normal']
            base: '/build/'
```

| Key | Default | Description |
|-----|---------|-------------|
| `fonts` | `[]` | Font URLs; the `type` comes from the extension (`woff2`, `woff`, `ttf`, `otf`; none for others) |
| `manifest.path` | `null` | Vite manifest; a missing or broken file (dev server, no build yet) prints nothing |
| `manifest.entry` | `assets/app.js` | Entry whose `assets` list holds the fonts |
| `manifest.prefixes` | `[]` | One tag per prefix: the first asset whose basename starts with it (`montserrat-latin-400-normal-<hash>.woff2`) |
| `manifest.base` | `/build/` | Public URL prefix of the manifest assets |

The manifest tags are memoized per process, keyed by the file's mtime + size (FrankenPHP worker safe: the memo
derives from a build file only, and a new build replaces it on the next render). Font preloads are governed by the
CSP `font-src` directive, not by a nonce, so the tags carry none; keep the fonts same-origin (or allowed by
`font-src`) — `crossorigin` is required for font preloads even on the same origin.

## List scaffold filters (2.30)

`theme.pages.list.filters` (list page type only; rejected on other page types and under `theme.bundles`): host options
of the list scaffold filter card. Unset (or any key at its default) = the 2.29 markup, byte for byte.

| Key | Type | Default | Description |
|-----|------|---------|-------------|
| `display` | enum\|null | `null` | `text`, `icon`, `icon_text`: default display of the apply / clear / extra filter buttons (`ListPage::filtersDisplay`, `Action::display` win); set, the plain clear link follows it |
| `submit_icon` | string\|null | `null` (= `filter`) | icon of the apply button when it shows one |
| `clear_icon` | string\|null | `null` (= `filter_off`) | icon of the plain clear link (`filtersClearHref`) when it shows one |
| `submit_class` | string\|null | `null` | host classes replacing the apply button's `btn_<variant>` slot classes |
| `clear_class` | string\|null | `null` | host classes replacing the clear button's `btn_<variant>` slot classes (plain link or `filtersClear` Action) |
| `grid` | string | `auto-fit` | `auto-fit`, `auto-fill` or a safe `grid-template-columns` track list (token `--nowo-ui-filters-grid-columns`, printed by `nowo_ui_tokens()`) |
| `fold.enabled` | bool | `false` | render the fold toggle (`ListPage::filtersFold` wins) |
| `fold.cookie` | string | `nowo_ui_filters_collapsed` | cookie of folded page keys (1-64 of `A-Z a-z 0-9 _ -`) |
| `fold.cookie_path` | string | `/` | its path (absolute URL path) |
| `fold.icons.expanded` / `fold.icons.collapsed` | string | `chevron_up` / `chevron_down` | toggle icons |
| `fold.testids` | bool | `false` | `data-testid` `filters-collapse-toggle` / `filters-collapse-summary` |
| `fold.morph` | bool | `false` | add the `<morph-icon>` to the toggle |
| `sheet` | bool | `false` | 2.65: below 48rem the card folds behind "Filters (n)" and opens in the `filter_bar` native `<dialog>` bottom sheet; the `scripts` partial adds the `filter-sheet` runtime by itself ([USAGE](USAGE.md#phone-sheet-265)) |
| `names` | string | `above` | 2.96: `inside` = no label above a filter, its name is in the field, the fields fill the rows and the actions close the last one; also the default of the `filter_bar` partial (`ListPage::filtersNames` / `filter_names` win) ([USAGE](USAGE.md#names-inside-the-filter-fields-296)) |

Icons: canonical names or set-specific ones (`tabler:filter`; letters, digits, `_ : . -`). Class lists: printable
characters (printed escaped). Usage and per-call options: [USAGE](USAGE.md#list-scaffold-filter-options-230).

## List card primary action (2.93)

`theme.pages.list.card_primary_action` (list page type only; rejected on other page types and under `theme.bundles`):
whether the kit list cards draw the page-header actions marked `View\Action::$cardPrimary` again at their top right
(CARD-PRIMARY, [PAGE_CONTRACT](PAGE_CONTRACT.md#card-primary-action)).

| Value | Effect |
|-------|--------|
| `off` (default, unset; `false` is an alias) | `ListPage` / `DashboardPage::$cardPrimaryAction` (or the kit's own value) decides; unset = no copy |
| `on` (`true` is an alias) | the page or kit value decides; unset = a copy |
| `never` (2.93) | no card copy anywhere, whatever the page or kit sets |

Precedence: host `never` > `ListPage` / `DashboardPage::$cardPrimaryAction` > host `on` / `off`. `never` removes only
the copies (`<testid>-card`): the page-header action and an empty state's own button stay.

```yaml
nowo_ui_kit:
    theme:
        pages:
            list:
                card_primary_action: never   # off (default) | on | never; true / false still mean on / off
```

## Tab rows (2.80)

How the kit draws every row of tabs. The full list of `theme` keys is in
[THEME_SLOTS](THEME_SLOTS.md#configuration-reference).

| Key | Type | Default | Description |
|-----|------|---------|-------------|
| `theme.tabs_overflow` | enum | `none` | 2.80: `none` (tabs wrap), `scroll_buttons` (one scrolling row with chevron buttons) or `more` (2.85: tabs that do not fit move into a More menu). The partial option `overflow` wins |
| `theme.tabs_overflow_step` | enum | `page` | 2.88: a chevron click of a `scroll_buttons` row moves by a page of whole tabs (`page`) or reveals one tab (`tab`; press and hold repeats). The partial option `overflow_step` wins ([USAGE](USAGE.md#tab-by-tab-overflow_step-288)) |
| `theme.tabs.current_mark` | enum\|null | `null` | 2.95: how every tab row marks its current tab: `button` (filled and bordered) or `underline` (bottom border), printed by the kit layouts as `<html data-nowo-ui-tab-mark>`. `null` prints nothing. A `data-nowo-ui-tab-mark` nearer to the tabs wins ([THEMING](THEMING.md#current-tab-mark-295)) |

```yaml
nowo_ui_kit:
    theme:
        tabs_overflow: scroll_buttons   # none (default) | scroll_buttons | more
        tabs_overflow_step: tab         # page (default) | tab
        tabs:
            current_mark: underline     # unset (default) | button | underline
```

## Toasts (2.97)

| Key | Type | Default | Description |
|-----|------|---------|-------------|
| `theme.toasts.placement` | enum | `bottom-end` | Edge and side of the toast stack: `bottom-end`, `bottom-center`, `bottom-start`, `top-end` or `top-center`. The default prints nothing new. The partial option `toast_placement` wins ([USAGE](USAGE.md#where-the-toasts-stand-297)) |
| `theme.toasts.in_dialogs` | bool | `false` | While a modal `<dialog>` is open the stack is its last row, under the footer, and goes back when it closes. The partial option `toast_in_dialogs` wins ([USAGE](USAGE.md#toasts-and-dialogs-297)) |

Distances, width and reserved space are tokens: `--nowo-ui-toast-*` ([THEMING](THEMING.md#radii-overlays-shadows)).

## Override the texts

Every text of the kit is in the translation domain `NowoUiKitBundle` (`en`, `es`, `de`, `fr`, `it`, `nl`, `pt`; keys in
[`src/Resources/translations/`](../src/Resources/translations/)). To change one, put a file with the same domain in
your application. Your texts win; a key you leave out keeps the text of the kit.

```yaml
# translations/NowoUiKitBundle.en.yaml
filters.filter: "Search"
filters.clear_filters: "Start again"
```

Keep the placeholders of a text (`%count%`, `%from%`…). For a language the kit does not have, add the file with every
key you show; a missing key follows the `fallbacks` of your translator. Clear the cache after you add the first file
(`php bin/console cache:clear`), and list what is missing or changed with
`php bin/console debug:translation en --domain=NowoUiKitBundle`.

## Examples

### Bootstrap 5 (demo default)

```yaml
nowo_ui_kit:
    css_framework: bootstrap5
    icon_set: bootstrap-icons
    row_actions_display: icon
```

Load Bootstrap (+ Bootstrap Icons) in the **host** layout; the kit emits dual classes (`nowo-ui-btn btn btn-primary`).

### Tailwind

```yaml
nowo_ui_kit:
    css_framework: tailwind
    icon_set: svg_inline
    row_actions_display: icon
```

### Foundation

```yaml
nowo_ui_kit:
    css_framework: foundation
    icon_set: none
    row_actions_display: text
```

### Own design system (Beacon-style)

```yaml
nowo_ui_kit:
    # With no framework and no theme file of your own, turn on the default theme (2.51) or the document keeps the
    # browser defaults (serif body font, no page gutter, a one-line masthead). See THEMING.md#the-default-theme-251.
    base_stylesheet: true
    css_framework: custom
    icon_set: ux_icon
    row_actions_display: icon_text
```

Host CSS remaps `--nowo-ui-*` ([THEMING.md](THEMING.md)). Markup uses only semantic classes. Include `asset('js/nowo-ui-modal.js', 'nowo_ui_kit')` for modals.
