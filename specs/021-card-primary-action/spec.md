# Feature Specification: Card primary action contract and flat empty state in a card

**Feature Branch**: `feat/card-primary-action`  
**Created**: 2026-12-15  
**Status**: Implemented (target: next minor)  
**Input**: Beacon request CARD-PRIMARY (owner decision D-20261215-10, `2026-12-15-uikit-card-primary-action.md` item 1)
and Beacon UX audit v1.200 finding #20 (`2026-12-13-uikit-empty-state-in-card.md`).

**Related docs**: [`docs/PAGE_CONTRACT.md`](../../docs/PAGE_CONTRACT.md#card-primary-action),
[`docs/UPGRADING.md`](../../docs/UPGRADING.md#unreleased), [`docs/THEME_SLOTS.md`](../../docs/THEME_SLOTS.md)

---

## Summary

A list's primary action (create / add) is a page-header action **and** a button at the top right of the list's own
card. Kits mark it with `View\Action::$cardPrimary`; the list scaffold (`ListPage`), the dashboard card named by
`DashboardPage::$primaryCard` and the `card` partial (`primary_actions`) draw the same instance again. Off until the host
sets `theme.pages.list.card_primary_action` (or a page sets `cardPrimaryAction`).
An empty state inside a card renders flat (`empty` partial option `embedded`, slot `empty_embedded`).

## User scenarios

- **US-1** — Given a list whose header has a `cardPrimary` create action and the option on, the table card shows a
  header row with that action at its top right (also above the empty state, without a card title), `data-testid`
  `<testid>-card`, same label, icon, dialog opener and URL.
- **US-2** — Given the option off (default) or no marked action, the markup is byte-identical to 2.84.
- **US-3** — Given `visible: false`, neither copy renders and no empty card header is printed.
- **US-4** — Given a dashboard with `primaryCard: 'workspaces'`, only the card that asks with that name gets the copy.
- **US-5** — Given the action has a Confirm, one confirm dialog exists (per-action mode: the copy prints only its
  toggle; shared mode: one shared dialog, distinct hidden form ids `-0` / `-card`).
- **US-6** — Given a dialog opener, closing the dialog returns focus to the copy that opened it.
- **US-7** — Given the host paints `empty` as a panel, `embedded: true` (or `ListPage::$emptyEmbedded` /
  `theme.pages.list.empty_embedded`) renders the empty state without it.

## Requirements

- No BC break: new constructor arguments are last and optional; templates emit no bytes while the features are off.
- Accessibility: each copy is one control (one tab stop) with the same accessible name; ids are suffixed, never duplicated.
- Worker-safe: no state; the Twig function reads the immutable theme and the page model only.
