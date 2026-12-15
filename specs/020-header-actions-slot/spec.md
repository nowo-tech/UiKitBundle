# Feature Specification: Host header actions slot contract

**Feature Branch**: `feat/2.84.0-header-actions-slot`  
**Created**: 2026-12-15  
**Status**: Implemented (target 2.84.0)  
**Input**: Beacon spec 284 / request 2026-12-14: one contract in UiKit for the host header actions of TaskBoard, CrmKit
and InvoiceKit detail pages (Beacon uses it for "Share in chat"), instead of three copies.

**Related docs**: [`docs/HEADER_SLOT.md`](../../docs/HEADER_SLOT.md), [`docs/UPGRADING.md`](../../docs/UPGRADING.md)

---

## Summary

`HeaderActionsProviderInterface::actions(subjectType, subjectId, ?UserInterface $viewer): iterable<Action>`, autoconfigured
by tag, aggregated by `HeaderActionsRegistry`, rendered by the `header_slot` partial (`nowo_ui_header_slot_actions()`).

## User scenarios

- **US-1** — Given a host provider answering for `crm_contact`, when a kit renders the slot, then its actions show as
  toolbar buttons, escaped.
- **US-2** — Given no provider answers, nothing is rendered (no wrapper).
- **US-3** — Given an action with a `javascript:` href, it is dropped; relative, http(s) and mailto pass.
- **US-5** — Given an action with `visible` false, a `style` / `srcdoc` attribute or a script-running URL attribute, it is dropped; with nothing left no wrapper is printed.
- **US-6** — Given a page variable `actions` / `attr` / `bundle` in the outer context, the partial ignores it (options are `slot_actions` / `slot_attr`; given `slot_actions` are filtered like providers').
- **US-4** — Given two requests with different viewers, each provider call gets that request's user (no memoisation).

## Requirements

- Bundles do not filter: the host decides visibility; the viewer is the authenticated user (null when anonymous).
- Subject types are owned by the consuming kits as namespaced string constants; UiKit defines none.
- Worker-safe: no state, no memoisation. No BC break; `symfony/security-core` is only suggested (require-dev); the viewer is null without it (suggest text mentions `symfony/security-bundle`).
