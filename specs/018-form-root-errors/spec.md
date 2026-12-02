# Feature Specification: Form-level errors in the form scaffolds

**Feature Branch**: `feat/2.81.0-form-level-errors`  
**Created**: 2026-12-02  
**Status**: Implemented (target 2.81.0)  
**Input**: Beacon request 2/12 (from ApiStudio): a form-level error (`$form->addError()`, errors bubbled from children
with `error_bubbling`) is silently not shown by the UiKit form scaffold.

**Related docs**: [`docs/USAGE.md`](../../docs/USAGE.md#form-level-errors-in-the-form-scaffolds-281),
[`docs/PAGE_CONTRACT.md`](../../docs/PAGE_CONTRACT.md), [`docs/UPGRADING.md`](../../docs/UPGRADING.md)

---

## Summary

`page/form.html.twig`, the settings `section_form` and the wizard `wizard_form` render the root form's errors above the
fields, as the auth scaffold already does: the `form_errors` slot box (`role="alert"`) around `form_errors(form)`, and
`aria-describedby` on the `<form>`. `rootErrors` (default true) on `FormPage`, `SettingsSection` and `WizardPage` opts out.

## User scenarios

- **US-1** — Given a form with `addError('Saving failed')`, when `FormPage` renders, then the message shows once above the
  fields in a `role="alert"` box and the `<form>` is described by it.
- **US-2** — Given a child with `error_bubbling`, its error shows in the same box.
- **US-3** — Given no root error, the markup is the 2.80 one.
- **US-4** — Given a host that overrides `nowo_ui_form_body` and prints `form_errors(form)`, the message shows once.

## Requirements

- **FR-ROOTERR-001**: The three scaffolds include `partials/_form_root_errors.html.twig` when the root form has errors
  and `rootErrors` is true; messages are escaped by `form_errors(form)`.
- **FR-ROOTERR-002**: Box `id="<form id>_root_errors"`, `role="alert"`, `data-nowo-ui-region="form-errors"`, slot
  `form_errors`; the `<form>` gets `aria-describedby` on it (a host `formAttributes` value wins).
- **FR-ROOTERR-003**: No duplicate: the include is part of the default body only (block / partials), so an override that
  prints `form_errors(form)` replaces it; `rootErrors: false` skips it.
- **FR-ROOTERR-004**: Without root errors the output is byte for byte the 2.80 one (BC).

## Success criteria

- `tests/Unit/PageContract/FormRootErrorsTest.php` covers root error, none, bubbled, UiKit form theme, host override,
  opt-out, settings, wizard; coverage stays 100 %.
