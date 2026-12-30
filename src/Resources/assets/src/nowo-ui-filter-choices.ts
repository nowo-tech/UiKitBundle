/**
 * One-line filter field for several values (2.96, partials/_filter_choices.html.twig). The field is a <details>, so it
 * opens, closes and submits without this script; the runtime adds what the element does not do by itself:
 * - the closed text follows the boxes: the text at rest ("Any status"), the only name ticked or "3 statuses";
 * - Escape closes the list and gives the focus back to its summary, and closes nothing else (a filter sheet around it
 *   stays open);
 * - a click outside, or the focus leaving the field, closes it, so an open list never covers the field that has the
 *   focus.
 * Delegated on the document: fields added later work too, and loading the script twice binds it once.
 */

import { announceScript } from './script-banner';

declare const __UI_KIT_BUILD_TIME__: string;

announceScript('ui-kit/filter-choices', typeof __UI_KIT_BUILD_TIME__ !== 'undefined' ? __UI_KIT_BUILD_TIME__ : undefined);

const ROOT = 'details[data-nowo-ui-filter-choices]';
const BOUND = Symbol.for('nowo-ui-filter-choices');

function rootOf(target: EventTarget | null): HTMLDetailsElement | null {
  return target instanceof Element ? target.closest<HTMLDetailsElement>(ROOT) : null;
}

/** The text of a box; a form theme may print it without an associated label. */
function boxText(box: HTMLInputElement): string {
  return (box.labels?.[0]?.textContent ?? box.getAttribute('aria-label') ?? box.nextSibling?.textContent ?? '').trim();
}

/** Empty when the only box ticked has no text to be found: the text the server printed stays then. */
export function closedText(root: HTMLDetailsElement): string {
  // The empty choice of an optional radio list is "nothing ticked".
  const ticked = [...root.querySelectorAll<HTMLInputElement>('input:checked')].filter((box) => box.value !== '');
  if (ticked.length === 0) {
    return root.getAttribute('data-nowo-ui-filter-choices-any') ?? '';
  }
  if (ticked.length === 1) {
    return boxText(ticked[0]);
  }
  return (root.getAttribute('data-nowo-ui-filter-choices-several') ?? '').split('%count%').join(String(ticked.length));
}

export function updateChoices(root: HTMLDetailsElement): void {
  const value = root.querySelector('[data-nowo-ui-filter-choices-value]');
  const text = closedText(root);
  if (value && text !== '') {
    value.textContent = text;
  }
}

function closeOthers(target: EventTarget | null): void {
  const inside = rootOf(target);
  document.querySelectorAll<HTMLDetailsElement>(`${ROOT}[open]`).forEach((root) => {
    if (root !== inside) {
      root.open = false;
    }
  });
}

function onKeydown(event: KeyboardEvent): void {
  const root = event.key === 'Escape' && !event.isComposing ? rootOf(event.target) : null;
  if (!root?.open) {
    return;
  }
  // preventDefault: a native modal around the field (the filter sheet) does not take this Escape as its own.
  event.preventDefault();
  event.stopPropagation();
  root.open = false;
  root.querySelector('summary')?.focus();
}

export function bindNowoUiFilterChoices(): void {
  const page = document as Document & { [BOUND]?: true };
  if (page[BOUND]) {
    return;
  }
  page[BOUND] = true;
  document.addEventListener('change', (event) => {
    const root = rootOf(event.target);
    if (root) {
      updateChoices(root);
    }
  });
  // A reset restores the boxes after its event, without a change event.
  document.addEventListener('reset', (event) => {
    const form = event.target;
    if (form instanceof HTMLFormElement) {
      window.setTimeout(() => form.querySelectorAll<HTMLDetailsElement>(ROOT).forEach(updateChoices), 0);
    }
  });
  // Back / forward: the browser may restore ticked boxes without the text.
  window.addEventListener('pageshow', () => document.querySelectorAll<HTMLDetailsElement>(ROOT).forEach(updateChoices));
  document.addEventListener('keydown', onKeydown, true);
  document.addEventListener('click', (event) => closeOthers(event.target));
  document.addEventListener('focusin', (event) => closeOthers(event.target));
}

bindNowoUiFilterChoices();
