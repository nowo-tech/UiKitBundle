# Feature Specification: Place of the toasts, toasts over dialogs and the form fragment

**Feature Branch**: `feat/toast-place-form-fragment`
**Created**: 2026-12-31
**Status**: Written, not released (target: 2.97.0)
**Input**: Host request UIKIT-TOAST-PLACE (2026-12-30); the dialog wave of small forms, with a published kit as the model.

**Related docs**: [`docs/USAGE.md`](../../docs/USAGE.md#where-the-toasts-stand-297),
[`docs/USAGE.md`](../../docs/USAGE.md#a-small-form-in-the-dialog-297), [`docs/UPGRADING.md`](../../docs/UPGRADING.md#to-2970)

---

## Summary

A host chooses where toasts stand and how they behave while a dialog is open. A kit opens a small form in a dialog
without writing its fragment. Opt-in: without configuration the output stays that of 2.96.

## Requirements

- **FR-TOASTPLACE-001** — `theme.toasts.placement` and the `toasts` option `toast_placement` (five values; `bottom-end`,
  the default, prints nothing). `--nowo-ui-toast-inset-block`, `-inset-inline`, `-width` and `-clear` place and size the
  stack, limited so that it is never outside the screen; one taller than the screen scrolls,
  whoever adds or removes the toasts. `--nowo-ui-toast-clear-end` stays free at the opposite edge; one `max-height`, of the
  kit or of the host, sets the height and the start of the scroll.
- **FR-TOASTPLACE-002** — `theme.toasts.in_dialogs` and the option `toast_in_dialogs` (default false): while a modal
  `<dialog>` is open the same stack element is the last row of the topmost one, under its footer, and goes back to its
  place on close, or to `<body>` when the dialog left the page. The move loses no toast; each keeps its time; the close button
  is reachable and the focus stays in the dialog.
- **FR-TOASTPLACE-003** — `whenModalCloses` holds a toast until no modal dialog is open; the last three show, and the
  waiting errors (one that repeats once). A full page load loses them.
- **FR-TOASTPLACE-004** — Each toast is announced once: the live region moves first and is written once it has
  stood still for 60 ms, in the order of the calls. A moved toast loses its role.
- **FR-TOASTPLACE-005** — `window.nowoUiAfterModals(callback)` runs a callback when no modal `<dialog>` is open: at once, or
  a moment after the last one closed. It never runs what already waits between two dialogs that change in one task, and
  returns a function that cancels it. One ordered queue with FR-TOASTPLACE-003 and -004; an error is reported and stops no
  other; a dialog that left the page holds nothing up; nothing runs early, and 100 waiting callbacks give one warning.
- **FR-FORMFRAGMENT-001** — `layout/form_fragment.html.twig` prints a `FormPage` as a dialog body: root errors that
  describe the form, fields, the actions row for the dialog footer, or the reason why there is no form.
  `layout/fragment.html.twig` does not change.

## Tests

PHPUnit `ToastsPlace297Test`, `FormFragment297Test`; Vitest `nowo-ui-toast-place.test.ts`, `nowo-ui-after-modals.test.ts`,
`toast_stack_controller.test.ts`; Playwright `demo/symfony8/e2e/tests/toasts-dialogs.spec.ts` on `/kit/toasts` (1280 and
390 px, every kind of dialog, reduced motion, strict CSP).
