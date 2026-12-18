# Feature Specification: Tab overflow buttons (opt-in scrolling tab row)

**Feature Branch**: `feat/tabs-overflow-scroll-buttons`  
**Created**: 2026-12-01  
**Status**: Implemented (target 2.80.0)  
**Input**: Beacon request (2026-12-01, from the owner): Beacon renders the project section tabs through the `tabs`
partial; at common widths the tabs past the right edge are invisible with no hint. Opt-in overflow handling on the
partial, with a bundle config default, and the 2.79 output byte for byte when off.

**Related docs**: [`docs/USAGE.md`](../../docs/USAGE.md#tab-overflow-buttons-280),
[`docs/THEMING.md`](../../docs/THEMING.md#tabs), [`docs/THEME_SLOTS.md`](../../docs/THEME_SLOTS.md),
[`docs/UPGRADING.md`](../../docs/UPGRADING.md)

---

## Summary

`overflow: 'scroll_buttons'` on the `tabs` partial (default `nowo_ui_kit.theme.tabs_overflow`, `none` | `scroll_buttons`,
default `none`) wraps the tab `<nav>` in `.nowo-ui-tabs-overflow` with a chevron button on each side. The row stays on
one line and scrolls sideways (scrollbar hidden, swipe kept); the opt-in runtime `nowo-ui-tabs-overflow.js` shows a
button and an edge fade only while tabs are hidden on its side, scrolls continuously on hover, pages on click and keeps
the focused and the current tab in view. The existing `nowo-ui-edge-tabs.js` (page-edge tab launcher) and
`nowo-ui-tabs.js` (in-page panels) do not cover link tab rows, so a new runtime is added; the reduced-motion check is shared with `nowo-ui-edge-tabs.js` through `nowo-ui-motion-core` (moved there, still exported by both).

## User scenarios

- **US-1 (hint)** — Given 12 project section tabs in a 900px column, when the page loads, then the tabs stay on one row,
  the right edge fades and a "More tabs" chevron shows on it; no "Previous tabs" chevron at the start.
- **US-2 (hover)** — When the mouse rests on "More tabs", the row scrolls continuously to the right, stops at the last
  tab and the chevron hides; "Previous tabs" now shows.
- **US-3 (click / keyboard)** — When "More tabs" is clicked, or focused and Enter / Space pressed, the row pages by about
  one visible width; under reduced motion it jumps.
- **US-4 (focus)** — When Tab reaches a tab hidden past the edge, the row scrolls it into view clear of the chevrons;
  the current tab is in view on load, without motion.
- **US-5 (off)** — Without the option (or `overflow: 'none'`), the partial renders the 2.79 markup byte for byte.

## Requirements

- **FR-TABSOVERFLOW-001**: The `tabs` partial option `overflow` (`scroll_buttons` | anything else = off) and the config
  enum `theme.tabs_overflow` (`none` default | `scroll_buttons`; `Theme::tabsOverflow()`, `Theme::TABS_OVERFLOWS`) — the
  partial option wins; off = 2.79 markup byte for byte (fixture `tests/Fixtures/bc-2.79/_tabs.html.twig`).
- **FR-TABSOVERFLOW-002**: On: `<div class="nowo-ui-tabs-overflow nowo-ui-tabs-overflow--{primary|secondary}"
  data-nowo-ui-tabs-overflow="scroll_buttons">`, `partials/_tabs_overflow_button.html.twig` (start, end: real
  `<button type="button" hidden>` with translated `aria-label` `tabs.overflow.previous` / `.next`, 7 locales, inline
  aria-hidden SVG), and `data-nowo-ui-tabs-overflow-strip` on the `<nav>`. No inline handlers or styles.
- **FR-TABSOVERFLOW-003**: CSS: no wrap, horizontal scroll, hidden scrollbar, buttons absolutely positioned over the
  edges (showing them never moves the tabs; the scrollbar is hidden only once the runtime is ready), scroll-driven edge-fade mask with a runtime-attribute fallback, colours from tokens
  (`--nowo-ui-tabs-overflow-*`), both levels, Bootstrap / Tailwind / semantic classes, every `data-tab-style`, RTL,
  forced colours.
- **FR-TABSOVERFLOW-004**: Runtime `nowo-ui-tabs-overflow.js`: per-side visibility, hover continuous scroll (mouse only)
  stopping at the end, click paging (~85 % of the visible width), reduced motion = jump and no hover scroll, focused and
  current tab scrolled into view (strip only; a focused tab on the next frame, instantly, for WebKit), clear of the
  wider of the button and the fade, a focused button that hides hands the focus to the edge tab; delegated listeners,
  `MutationObserver` adoption / re-measure (tabs, labels, button `hidden`) / release of removed rows, `ResizeObserver`
  on the strip and every tab (later ones included), hover stopped on `turbo:before-cache`, `pagehide`, window `blur`
  and a hidden page; REQ-ASSETS-005 banner. (Audit ZGO M1, M2, L1–L4, I1–I3, I6.)
- **FR-TABSOVERFLOW-005**: The `scripts` partial appends `tabs-overflow` once when `theme.tabs_overflow` is not `none`;
  it is not in `nowo_ui_script_names()`.
- **FR-TABSOVERFLOW-006** (2.83, Beacon UX audit v1.200 #14): the row rests on whole tabs. CSS: `scroll-snap-type:
  inline proximity` (token `--nowo-ui-tabs-overflow-snap`, `none` opts out) on the strip and `scroll-snap-align: start` on its
  tabs, off while the runtime scrolls continuously (`data-nowo-ui-tabs-overflow-scrolling`). Runtime: after showing the
  current tab (on load) or a focused one, `alignToTab()` moves the row to the next tab boundary when a tab is cut under
  the start chevron or its fade, keeping the tab in view; on load, when the row has no room left, it leaves an empty
  tail (`--nowo-ui-tabs-overflow-tail`, CSSOM) after the last tab; a chevron pages by whole tabs (to the end too, with the same tail). Tests: Vitest
  (`alignToTab`, tail, paging, RTL) and Playwright at 390 px.
- **FR-TABSOVERFLOW-007** (2.88, request UK-TABS-STEP): `theme.tabs_overflow_step: page|tab` (default `page`, the
  FR-TABSOVERFLOW-006 paging) and the partial option `overflow_step` (wins; unknown values = `page`). `tab` prints
  `data-nowo-ui-tabs-overflow-step="tab"` on the `scroll_buttons` wrapper: a click (Enter / Space) reveals only the next
  tab hidden or cut on that side, clear of the chevron, resting on a tab start (the snap points), with native smooth
  `scrollTo` (a jump under reduced motion), RTL mirrored; every press (pointer with capture, Enter or Space down) steps at once and,
  held, repeats from 400 ms every 250 ms from the destination of the step in flight, stops on release, cancel, lost capture,
  leave, focus loss, window blur, page hide, `turbo:before-cache` or the end of the row, and swallows the click its
  release produces for 600 ms (no double fire, touch included); a click with no press before it steps. No hover scroll on `tab` rows. The chevrons
  carry `aria-controls` = the strip's single id (`attr.id` or a slot id when not empty, else `nowo-ui-tabs-<n>` from
  `nowo_ui_tabs_overflow.nextStripId()`, a counter on the main request: deterministic per page, worker safe; 2.88.1: salted `nowo-ui-tabs-<salt>-<n>`
  on fetched fragments — Turbo-Frame, X-Requested-With, ESI `_hash`, Sec-Fetch-Dest ≠ document outside Turbo Drive). More menu: Tab /
  Shift+Tab close it at once (WAI menu button).
- **FR-TABSOVERFLOW-008** (2.88): optional host port `Theme\TabsOverflowResolverInterface::tabsOverflow(): ?string`
  (aliased by the host; referenced with null-on-invalid). The Twig global `nowo_ui_tabs_overflow`
  (`Theme\TabsOverflowMode`, an object so the answer is read per render, worker safe) gives the partial its mode:
  include `overflow` > resolver answer (`none` / `scroll_buttons` / `more`; null or unknown = theme) >
  `theme.tabs_overflow`. With a resolver the `scripts` partial appends `tabs-overflow` once, whatever the theme default.

## Success criteria

- PHP render tests for on / off (byte-identical off), the 7 locales, the theme default and the scripts partial.
- Vitest at 100 % lines / statements / functions for the runtime (edges, hover stop, click paging, reduced motion,
  focus into view, RTL, Turbo / mutation / resize).
- Demo `/demo/tabs-overflow` and Playwright e2e `tabs-overflow.spec.ts` (Chromium).
- 2.88: PHPUnit `TabsOverflowStep288Test` (step attribute, `aria-controls`, precedence include > resolver > theme,
  answer read on every render, runtime loaded with a resolver, DI wiring); Vitest (step, RTL, reduced motion, in-flight
  destination, hold by pointer and keyboard, stops, no double fire); demo rows "Tab by tab" and "Per-request overflow
  mode" (`?tabs_mode=`) with Playwright tests.
