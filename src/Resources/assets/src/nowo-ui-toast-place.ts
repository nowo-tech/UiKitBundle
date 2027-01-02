/**
 * Where the toast stack stands (2.97, part of js/nowo-ui-toast.js).
 *
 * - A stack taller than its room (`--nowo-ui-toast-clear-end` stays free) gets `data-nowo-ui-toast-scroll`: it scrolls.
 * - `data-nowo-ui-toast-in-dialogs` on the stack (`theme.toasts.in_dialogs`): while a modal <dialog> is open the stack,
 *   the same element, is the last row of the topmost one (`data-nowo-ui-toast-row`; under the footer, in the panel of a
 *   `confirm` dialog) and returns to its place when the dialog closes. Outside the dialog it would be inert and behind
 *   the backdrop.
 * - A stack whose dialog left the page without closing (a page swap, a stream, a re-render) comes back with its toasts.
 *
 * `moveBefore()` keeps the live region and the focus where the browser has it; elsewhere the stack is inserted again.
 * Callers move the stack first and add toasts afterwards, so each one is announced once.
 */

export const STACK = '[data-nowo-ui-toast-stack]';
export const CLIENT_STACK = '[data-nowo-ui-toast-stack][data-nowo-ui-toast-client]';
export const IN_DIALOGS_ATTR = 'data-nowo-ui-toast-in-dialogs';
export const ROW_ATTR = 'data-nowo-ui-toast-row';
export const SCROLL_ATTR = 'data-nowo-ui-toast-scroll';
export const PLACEMENT_ATTR = 'data-nowo-ui-toast-placement';
/** Time between moving a live region and writing in it, so that assistive technology knows it by then. */
export const ANNOUNCE_DELAY_MS = 60;

const TOAST = '[data-nowo-ui-toast]';

/** Whether an open <dialog> is modal (separate object so tests can decide it: DOM stubs do not know `:modal`). */
export const modality = {
  isModal(dialog: HTMLDialogElement): boolean {
    try {
      return dialog.matches(':modal');
    } catch {
      return true;
    }
  },
};

/** The open modal dialogs in opening order. */
let opened: HTMLDialogElement[] = [];
/** The stack that is the row of a dialog now, and the place it left. */
let row: HTMLElement | null = null;
let home: { parent: ParentNode & Node; next: Node | null } | null = null;
let observer: MutationObserver | null = null;
/** Toasts the kit puts in a stack itself, and fits itself. */
export const placed = new WeakSet<Node>();
/** When a stack last moved. */
let movedAt = Number.NEGATIVE_INFINITY;
/** Told of every change of the page: the stack when it moved, and whether a modal dialog may have opened or gone. */
type ModalListener = (moved: HTMLElement | null, dialogs: boolean) => void;
const listeners = new Set<ModalListener>();

/** Whether the live region has stood still long enough to write in it (a clock set back does not hold it up). */
export function isSettled(): boolean {
  return Math.abs(Date.now() - movedAt) >= ANNOUNCE_DELAY_MS;
}

/** The open modal dialogs, the topmost last. */
export function openModals(): HTMLDialogElement[] {
  const now = Array.from(document.querySelectorAll<HTMLDialogElement>('dialog[open]')).filter((dialog) => modality.isModal(dialog));
  opened = [...opened.filter((dialog) => now.includes(dialog)), ...now.filter((dialog) => !opened.includes(dialog))];
  return opened;
}

/** The client stack toasts are added to: the row of the open dialog, else the first one of the page. */
export function clientStack(): HTMLElement | null {
  return row?.isConnected && row.matches(CLIENT_STACK) ? row : document.querySelector<HTMLElement>(CLIENT_STACK);
}

/** The element of a dialog that holds its rows: the panel of a `confirm` dialog, else the dialog. */
function rowHost(dialog: HTMLDialogElement): Element {
  return Array.from(dialog.children).find((child) => child.classList.contains('nowo-ui-confirm__panel')) ?? dialog;
}

function move(stack: HTMLElement, parent: Node, before: Node | null): void {
  const active = document.activeElement;
  const focused = active instanceof HTMLElement && stack.contains(active) ? active : null;
  movedAt = Date.now();
  // These toasts were announced where they were: inserting an element with role="alert" again would repeat it.
  stack.querySelectorAll(`${TOAST}[role]`).forEach((toast) => toast.removeAttribute('role'));
  const native = (parent as Node & { moveBefore?: (node: Node, child: Node | null) => void }).moveBefore;
  if (typeof native === 'function' && stack.isConnected) {
    try {
      native.call(parent, stack, before);
      return;
    } catch {
      // not movable in place (e.g. another document): insert it
    }
  }
  parent.insertBefore(stack, before);
  if (focused && document.activeElement !== focused) {
    focused.focus({ preventScroll: true });
  }
}

/** Puts a stack back where it was, or at the end of <body> when that place is gone. */
function sendHome(stack: HTMLElement): void {
  const place = home;
  home = null;
  row = null;
  stack.removeAttribute(ROW_ATTR);
  if (place && place.parent.isConnected && !(place.parent instanceof Element && place.parent.closest('dialog'))) {
    move(stack, place.parent, place.next?.parentNode === place.parent ? place.next : null);
  } else {
    move(stack, document.body, null);
  }
}

/**
 * The stack left the page inside a dialog that never closed. With toasts it comes back, and the stack of the new page
 * hands its toasts over (one stack, one live region); without any, the page keeps the new one, or this one.
 */
function rescue(lost: HTMLElement): boolean {
  row = null;
  home = null;
  const fresh = document.querySelector<HTMLElement>(STACK);
  if (!lost.querySelector(TOAST) && (fresh || !lost.matches(CLIENT_STACK))) {
    return false;
  }
  lost.removeAttribute(ROW_ATTR);
  if (fresh) {
    lost.className = fresh.className;
    for (const name of [PLACEMENT_ATTR, 'data-nowo-ui-toast-client', IN_DIALOGS_ATTR]) {
      const value = fresh.getAttribute(name);
      if (value === null) {
        lost.removeAttribute(name);
      } else {
        lost.setAttribute(name, value);
      }
    }
  }
  move(lost, document.body, null);
  if (fresh) {
    window.setTimeout(() => {
      fresh.querySelectorAll(TOAST).forEach((toast) => {
        toast.removeAttribute('role');
        placed.add(toast);
        lost.appendChild(toast);
      });
      fresh.remove();
      fitStack(lost);
    }, ANNOUNCE_DELAY_MS);
  }
  return true;
}

/** Puts the stack where it belongs now; returns it when it moved, else null. */
function placeStack(): HTMLElement | null {
  let moved: HTMLElement | null = null;
  if (row && !row.isConnected) {
    const lost = row;
    moved = rescue(lost) ? lost : null;
  }
  const stack = row ?? (moved?.hasAttribute(IN_DIALOGS_ATTR) ? moved : document.querySelector<HTMLElement>(`${STACK}[${IN_DIALOGS_ATTR}]`));
  if (!stack) {
    return moved;
  }
  const modals = openModals();
  const top = modals[modals.length - 1];
  if (!top) {
    if (stack.hasAttribute(ROW_ATTR)) {
      sendHome(stack);
      moved = stack;
    }
    return moved;
  }
  const host = rowHost(top);
  if (stack.parentElement === host) {
    return moved;
  }
  if (!stack.hasAttribute(ROW_ATTR) && stack.parentNode) {
    home = { parent: stack.parentNode, next: stack.nextSibling };
  }
  stack.removeAttribute(SCROLL_ATTR);
  stack.setAttribute(ROW_ATTR, '');
  move(stack, host, null);
  row = stack;
  return stack;
}

/** {@link placeStack}, and tells the listeners when it moved. */
export function syncStack(): boolean {
  drain();
  const moved = placeStack();
  if (moved) {
    listeners.forEach((listener) => listener(moved, true));
  }
  return moved !== null;
}

/** A stack marked as the row of a dialog that is not modal: a page restored with a dialog open. */
function isStranded(): boolean {
  const dialog = document.querySelector(`${STACK}[${ROW_ATTR}][${IN_DIALOGS_ATTR}]`)?.closest('dialog');
  return dialog !== undefined && (dialog === null || !dialog.open || !modality.isModal(dialog));
}

/** Whether these changes can move the stack; keeps the opening order of the dialogs. */
function concerns(records: MutationRecord[]): boolean {
  let relevant = false;
  for (const record of records) {
    const dialog = record.target;
    if (record.type !== 'attributes' || !(dialog instanceof HTMLDialogElement)) {
      continue;
    }
    relevant = true;
    if (record.oldValue === null && dialog.open && modality.isModal(dialog)) {
      opened = [...opened.filter((other) => other !== dialog), dialog];
    }
  }
  // A dialog that left the page, or was put back in it, is not modal any more and never says so.
  if (opened.some((dialog) => !dialog.isConnected || !modality.isModal(dialog))) {
    openModals();
    relevant = true;
  }
  return relevant || (row !== null && !row.isConnected) || isStranded();
}

function tell(dialogs: boolean): void {
  watchStacks();
  if (!dialogs || !syncStack()) {
    listeners.forEach((listener) => listener(null, dialogs));
  }
}

/** Reads the changes the observer has not delivered yet (a dialog opened in this same task); the listeners still run. */
function drain(): void {
  const records = observer?.takeRecords() ?? [];
  if (records.length > 0) {
    const dialogs = concerns(records);
    queueMicrotask(() => tell(dialogs));
  }
}

/** Adds a listener (once) without starting to follow the page. */
export function onModals(listener: ModalListener): void {
  listeners.add(listener);
}

/** Follows the dialogs of the page from now on. */
export function watchModals(): void {
  if (observer || typeof MutationObserver !== 'function') {
    return;
  }
  observer = new MutationObserver((records) => tell(concerns(records)));
  observer.observe(document, { subtree: true, childList: true, attributes: true, attributeFilter: ['open'], attributeOldValue: true });
}

/**
 * Heights in layout pixels (separate object so tests can set them: DOM stubs have no layout). Offsets, not
 * `scrollHeight`: a toast that slides in or out must not count as too tall.
 */
export const measure = {
  /** From the first toast to the last. */
  content(stack: HTMLElement): number {
    const toasts = Array.from(stack.children).filter((child): child is HTMLElement => child instanceof HTMLElement);
    return toasts.length === 0
      ? 0
      : Math.max(...toasts.map((toast) => toast.offsetTop + toast.offsetHeight)) - Math.min(...toasts.map((toast) => toast.offsetTop));
  },
  /** Inside the stack, without its padding. */
  room(stack: HTMLElement): number {
    const style = window.getComputedStyle(stack);
    return stack.clientHeight - (Number.parseFloat(style.paddingTop) || 0) - (Number.parseFloat(style.paddingBottom) || 0);
  },
};

/** Scrolls to the last toast; in a stack that a host turned round it stands at the other end. */
function showNewest(stack: HTMLElement): void {
  const reversed = window.getComputedStyle(stack).flexDirection === 'column-reverse';
  stack.scrollTop = reversed ? -stack.scrollHeight : stack.scrollHeight;
}

/**
 * Lets a stack scroll that is taller than its room. The stylesheet decides that room (`max-height`, of the kit or of the
 * host); the browser resolves it. It shows its newest toast when that is asked for or when it starts to scroll; else it
 * stays where the reader left it.
 */
export function fitStack(stack: HTMLElement, newest = false): void {
  if (stack.hasAttribute(ROW_ATTR)) {
    if (newest) {
      showNewest(stack);
    }
    return;
  }
  const was = stack.hasAttribute(SCROLL_ATTR);
  if (window.getComputedStyle(stack).position !== 'fixed') {
    stack.removeAttribute(SCROLL_ATTR);
    return;
  }
  // Measured as it would scroll; nothing is painted in between. 1 px: offsets are rounded.
  stack.setAttribute(SCROLL_ATTR, '');
  if (measure.content(stack) <= measure.room(stack) + 1) {
    stack.removeAttribute(SCROLL_ATTR);
  } else if (newest || (!was && !stack.contains(document.activeElement))) {
    showNewest(stack);
  }
}

/** Fits every stack of the page. */
export function fitStacks(): void {
  document.querySelectorAll<HTMLElement>(STACK).forEach((stack) => fitStack(stack));
}

const watched = new WeakSet<Node>();
let contents: MutationObserver | null = null;

/** A script of the page added or removed something in a stack: fit it once, and show what it added. */
function onContents(records: MutationRecord[]): void {
  const added = new Map<HTMLElement, boolean>();
  for (const record of records) {
    const stack = record.target;
    if (stack instanceof HTMLElement && stack.matches(STACK)) {
      const foreign = Array.from(record.addedNodes).some((node) => node instanceof Element && !placed.has(node));
      added.set(stack, added.get(stack) === true || foreign);
    }
  }
  watchStacks();
  added.forEach((newest, stack) => {
    if (stack.isConnected) {
      fitStack(stack, newest && !stack.contains(document.activeElement));
    }
  });
}

/**
 * Follows the children of every stack, so that one filled with `appendChild()` fits the screen too. <html> and <body>
 * are followed for a stack that arrives later (their own children only, never the tree).
 */
export function watchStacks(): void {
  if (typeof MutationObserver !== 'function') {
    return;
  }
  contents ??= new MutationObserver(onContents);
  for (const target of [document.documentElement, document.body, ...document.querySelectorAll<HTMLElement>(STACK)]) {
    if (!target || watched.has(target)) {
      continue;
    }
    watched.add(target);
    contents.observe(target, { childList: true });
    if (target.matches(STACK)) {
      fitStack(target);
    }
  }
}
