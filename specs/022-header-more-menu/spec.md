# Feature Specification: Header priority «more» menu, disclosure content menus, toggle badge, anchored edge tabs

**Feature Branch**: `feat/header-more-2900`  
**Created**: 2026-12-26  
**Status**: Implemented (target: 2.90.0)  
**Input**: Beacon request D-20261226-06 (H-01); owner-approved contract Q-UH-1..14 with Revision 1 (2026-12-26).

**Related docs**: [`docs/USAGE.md`](../../docs/USAGE.md#header-priority-more-menu-290),
[`docs/UPGRADING.md`](../../docs/UPGRADING.md#to-2900), [`docs/THEMING.md`](../../docs/THEMING.md)

---

## Summary

A crowded app-shell header end row folds its secondary controls into a «more» disclosure below a fixed breakpoint,
rendering every control once. Popover menus with free content become disclosures, menu toggles get an accessible dot or
badge, and the edge tabs follow the header's real bottom edge.

## Requirements

- **FR-HEADERMORE-001** — `app_shell_open` / `app_shell` option `header_end_items` (`{key, html, overflow?, overflowed?,
  label?}`), printed after `header_end` and before the kit user menu, in the order row items, «more» toggle, panel
  (DOM order = visual order = Tab order). One DOM instance per control: the panel is the popover of a kit `menu`
  (popover, disclosure) and is `display: contents` above the breakpoint, where the toggle is hidden. `key` matches
  `^[a-z0-9-]{1,40}$` and is unique (else an exception); labels are escaped and `aria-hidden`. The toggle is printed only
  when an item may fold. `header_overflow_at`: `phone` (40rem, default), `narrow` (48rem), `tablet` (64rem), `never`
  (the items' HTML only). Hosts without the option render byte-identical to 2.89.
- **FR-HEADERMORE-002** — `overflow: 'dynamic'`: the item starts per `overflowed` (`data-nowo-ui-overflow="0|1"`); the
  popover runtime watches only that attribute and moves the same element between the row end and the panel start
  (`moveBefore()`, else `insertBefore()`), restores focus, closes an open panel left empty (focus on the moved item).
- **FR-HEADERMORE-003** — A popover `menu` with `content` is always a disclosure (`aria-controls`, no `aria-haspopup`).
- **FR-HEADERMORE-004** — `toggle_badge` (`true`, int with `99+`, ≤ 4-character string, `'auto'` via CSS `:has()`) and
  `toggle_badge_label` (visually hidden, default `menu.has_updates` in 7 locales); the runtime mirrors `auto` into the
  hidden label. The header toggle rolls up the folded items' badges, below the breakpoint only.
- **FR-HEADERMORE-005** — The shell header is `anchor-name: --nowo-ui-app-header` (host headers:
  `data-nowo-ui-header-anchor`); edge tabs and the launcher use `anchor()` inside `@supports`, clamped to the viewport;
  a host `--nowo-ui-edge-tab-top` wins; the `edge-tabs` runtime sets `--nowo-ui-header-block-end` from a
  `ResizeObserver` where anchor positioning is missing.

## Tests

PHPUnit `HeaderEndItemsTest`, `MenuBadgeTest`, `HeaderMore290Test`, `HeaderMore290BcTest` (fixtures
`tests/Fixtures/bc-2.89`), `HeaderMoreCssTest`; Vitest `nowo-ui-popover-2900.test.ts`, `nowo-ui-edge-tabs-2900.test.ts`;
Playwright `demo/symfony8/e2e/tests/header-more.spec.ts` (390 / 700–1100 / 1280 px, light and dark, axe, Chromium,
Firefox, WebKit) on `/demo/header-more`.
