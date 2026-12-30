# Feature Specification: Names inside the filter fields

**Feature Branch**: `feat/filter-field-names`  
**Created**: 2026-12-30  
**Status**: Implemented (target: 2.96.0)  
**Input**: Host request UK-FILTER-NAMES (owner rule D-20261229-40, 2026-12-29).

**Related docs**: [`docs/USAGE.md`](../../docs/USAGE.md#names-inside-the-filter-fields-296),
[`docs/UPGRADING.md`](../../docs/UPGRADING.md#to-2960)

---

## Summary

Every filter bar says inside its fields what they filter, with no label above, and its rows fill the width. Opt-in: the
default output stays that of 2.95.

## Requirements

- **FR-FILTERNAMES-001** — `theme.pages.list.filters.names` (`above` default, `inside`), `ListPage::filtersNames` and the
  `filter_bar` option `filter_names`. With `above` the HTML is that of 2.95, byte for byte (fixtures
  `bc-2.95`). A kit leaves both unset and follows the host.
- **FR-FILTERNAMES-002** — With `inside`, a text field shows its placeholder (else its label), an optional select its
  first option, and a date, a select that always has a value or an optional one with a generic first option its name
  inside the border, whole at every width and text size (on its own line when needed). The error of a field shows under
  it and describes its control; a check box keeps the row of the form theme. The accessible name exists and contains the visible one.
- **FR-FILTERNAMES-003** — Fields fill the width and wrap only when the next one does not fit; the two days of a period
  are one item; the pager and the actions are in the item of the last field, and a period is not that item while the bar
  has a single field. No overflow at 320 px or with the text at 200 %.
- **FR-FILTERNAMES-004** — An expanded choice is a one-line `<details>` ("Any status", one name, "3 statuses") that works
  without JavaScript; the `filter-choices` runtime closes it with Escape, a click outside or the focus leaving. No inline
  style or script.
- **FR-FILTERNAMES-005** — `Test\FilterBarNames` and `Test\FilterBarNamesAssertions` fail on a label above, a field
  without a name, a generic word, one text on two fields, a raw key or an accessible name without the visible one, in
  every language of the kit.

## Tests

PHPUnit `FilterNamesInside296Test`, `FilterBarNamesTest`, `PageContractHooksTest`; Vitest `nowo-ui-filter-choices.test.ts`;
Playwright `demo/symfony8/e2e/tests/list-filter-names.spec.ts` (320 and 768–1920 px, no JavaScript, strict CSP, forced
colours; Chromium, Firefox, WebKit) on `/page-contract/orders/filter-names`.
