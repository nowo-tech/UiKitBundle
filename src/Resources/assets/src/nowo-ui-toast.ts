/**
 * Toast stack: dismiss + auto-hide for [data-nowo-ui-toast] items.
 * Stimulus-friendly: hosts may attach controllers; this IIFE is optional peer behaviour.
 *
 * 2.61:
 * - the countdown pauses while the pointer is over a toast or the focus is inside it, and starts again (full
 *   timeout) when both have left (WCAG 2.2.1);
 * - with reduced motion (prefers-reduced-motion: reduce or html[data-motion="reduce"]) a toast is removed at once,
 *   without the leave animation;
 * - client toasts: `_toasts` with `client: true` prints the (empty) stack, which then stays in the page, and a
 *   <template data-nowo-ui-toast-template>; `window.nowoUiToast({message, title, type, timeout})` or a click on
 *   [data-nowo-ui-toast-show] (data-nowo-ui-toast-message / -title / -type / -timeout) adds a toast from it. Text goes
 *   through textContent (never HTML). The stack is a polite live region, so the new toast is announced once.
 *
 * 2.97 (nowo-ui-toast-place.ts):
 * - a stack taller than the screen scrolls; with `data-nowo-ui-toast-in-dialogs` it is the last row of an open modal
 *   <dialog>. Timers belong to the toasts, so they go on when the stack moves;
 * - `whenModalCloses: true` (button: data-nowo-ui-toast-when-modal-closes) keeps a toast until no modal dialog is open;
 *   then the last three show, and the errors (one that repeats once). A full page load loses what waits;
 * - one queue (nowo-ui-after-modals.ts) for these, for the callbacks of `window.nowoUiAfterModals(callback)` and for a
 *   toast shown just after the stack moved;
 * - a stack that a script of the page fills with `appendChild()` fits the screen too; those toasts are not timed here;
 * - a second copy of this script binds nothing.
 *
 * 2.97.1:
 * - a toast restored by Turbo from its snapshot cache keeps `data-nowo-ui-toast-armed` but none of its listeners; it
 *   is armed again on `turbo:render`, so it is timed again (once);
 * - a toast that is already leaving is not dismissed a second time (a Stimulus action and the kit's click both on it).
 */

import { bindAfterModals, enqueue, mustQueue } from './nowo-ui-after-modals';
import { markBound } from './nowo-ui-runtime-owner';
import { IN_DIALOGS_ATTR, ROW_ATTR, clientStack, fitStack, fitStacks, onModals, openModals, placed, syncStack, watchModals, watchStacks } from './nowo-ui-toast-place';
import { announceScript } from './script-banner';

declare const __UI_KIT_BUILD_TIME__: string;

announceScript('ui-kit/toast', typeof __UI_KIT_BUILD_TIME__ !== 'undefined' ? __UI_KIT_BUILD_TIME__ : undefined);

declare global {
  interface Window {
    nowoUiDismissToast?: (el: HTMLElement | null) => void;
    nowoUiToast?: (options: ToastOptions) => HTMLElement | null;
    /** 2.97: runs the callback when no modal <dialog> is open (at once, or after the last one closes); returns a cancel function. */
    nowoUiAfterModals?: (callback: () => unknown) => () => void;
  }
}

export interface ToastOptions {
  message: string;
  title?: string | null;
  type?: string | null;
  timeout?: number | null;
  /** 2.97: wait until no modal <dialog> is open. */
  whenModalCloses?: boolean;
}

export const TOAST_TYPES = ['success', 'info', 'warning', 'error'];
const LEAVE_MS = 180;
const timers = new WeakMap<HTMLElement, number>();
/** Toasts with listeners; the attribute alone is not enough, a cloned page keeps it. */
const armed = new WeakSet<HTMLElement>();
/** How many waiting toasts show when the last modal dialog closes, besides the errors. */
const WAITING_SHOWN = 3;
let held: { error: boolean; text: string; cancel: () => void }[] = [];
/** The control outside the toasts the focus came from; handed on from toast to toast. */
const cameFrom = new WeakMap<HTMLElement, HTMLElement>();

/** True when the user (or the host's motion preference) asks for no animation. */
export function prefersReducedMotion(): boolean {
  if (document.documentElement.getAttribute('data-motion') === 'reduce') {
    return true;
  }
  return typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function clearTimer(toast: HTMLElement): void {
  const id = timers.get(toast);
  if (id !== undefined) {
    window.clearTimeout(id);
    timers.delete(toast);
  }
}

/** Whether the focus is one the user sees, i.e. of the keyboard. */
function byKeyboard(el: Element | null): boolean {
  try {
    return el?.matches(':focus-visible') === true;
  } catch {
    return true;
  }
}

/**
 * The focus must not fall to the document with a dismissed toast. Keyboard: the next toast, else where the focus came
 * from. Pointer: only in a dialog, and never to another toast, whose time it would stop. In a dialog at last the close
 * button.
 */
function keepFocus(stack: Element, from: HTMLElement | undefined, keyboard: boolean): void {
  const dialog = stack.hasAttribute(ROW_ATTR) ? stack.closest('dialog') : null;
  if (!keyboard && !dialog) {
    return;
  }
  const next =
    (keyboard ? stack.querySelector<HTMLElement>('[data-nowo-ui-toast]:not(.is-leaving) [data-nowo-ui-toast-dismiss]') : null) ??
    (from?.isConnected && (!dialog || dialog.contains(from)) ? from : null) ??
    dialog?.querySelector<HTMLElement>('[data-nowo-ui-dialog-close], [data-nowo-confirm-close], [data-confirm-dialog-close]');
  const toast = next?.closest<HTMLElement>('[data-nowo-ui-toast]');
  if (toast && from) {
    cameFrom.set(toast, from);
  }
  next?.focus();
}

/**
 * Removes a toast element with a short leave animation (none with reduced motion).
 *
 * @param el - Toast root (`[data-nowo-ui-toast]`) or `null` to no-op.
 */
export function dismissToast(el: HTMLElement | null): void {
  if (!el || el.classList.contains('is-leaving')) {
    return;
  }
  clearTimer(el);
  el.classList.add('is-leaving');
  const remove = (): void => {
    const stack = el.closest('[data-nowo-ui-toast-stack]') ?? document.querySelector('[data-nowo-ui-toast-stack]');
    const focused = el.contains(document.activeElement);
    const keyboard = focused && byKeyboard(document.activeElement);
    el.remove();
    if (stack instanceof HTMLElement) {
      fitStack(stack);
      if (focused) {
        keepFocus(stack, cameFrom.get(el), keyboard);
      }
    }
    if (stack && !stack.hasAttribute('data-nowo-ui-toast-client') && !stack.querySelector('[data-nowo-ui-toast]')) {
      stack.remove();
    }
  };
  if (prefersReducedMotion()) {
    remove();
    return;
  }
  window.setTimeout(remove, LEAVE_MS);
}

function timeoutOf(toast: HTMLElement): number {
  const raw = toast.getAttribute('data-timeout');
  return raw ? Number.parseInt(raw, 10) : 5000;
}

function scheduleAutoHide(toast: HTMLElement): void {
  const ms = timeoutOf(toast);
  clearTimer(toast);
  if (!Number.isFinite(ms) || ms <= 0) {
    return;
  }
  timers.set(
    toast,
    window.setTimeout(() => dismissToast(toast), ms),
  );
}

function resume(toast: HTMLElement): void {
  if (toast.contains(document.activeElement)) {
    return;
  }
  scheduleAutoHide(toast);
}

function arm(toast: HTMLElement): void {
  if (armed.has(toast)) {
    return;
  }
  armed.add(toast);
  toast.setAttribute('data-nowo-ui-toast-armed', '');
  toast.addEventListener('mouseenter', () => clearTimer(toast));
  toast.addEventListener('focusin', () => clearTimer(toast));
  toast.addEventListener('mouseleave', () => resume(toast));
  toast.addEventListener('focusout', (event) => {
    const next = event.relatedTarget;
    if (!(next instanceof Node && toast.contains(next))) {
      scheduleAutoHide(toast);
    }
  });
  scheduleAutoHide(toast);
}

/** The first element of the page's toast template. */
function blueprint(): Element | null {
  return document.querySelector<HTMLTemplateElement>('template[data-nowo-ui-toast-template]')?.content.firstElementChild ?? null;
}

/** Keeps a toast until no modal dialog is open: the last three, and the errors, one that repeats once. */
function hold(options: ToastOptions): void {
  const error = options.type === 'error';
  const text = JSON.stringify([(options.title ?? '').trim(), options.message.trim()]);
  if (error && held.some((other) => other.error && other.text === text)) {
    return;
  }
  const wanted = { ...options };
  const entry = { error, text, cancel: (): void => undefined };
  entry.cancel = enqueue({
    ready: () => clientStack() !== null && blueprint() !== null,
    run: () => {
      held = held.filter((other) => other !== entry);
      put(build(wanted));
    },
  });
  held.push(entry);
  const first = held.length - WAITING_SHOWN;
  held = held.filter((other, index) => {
    const kept = index >= first || other.error;
    if (!kept) {
      other.cancel();
    }
    return kept;
  });
}

/** The stack moved: a pointer that was over a toast is not told that the toast left, so it would never hide. */
function onDialogs(stack: HTMLElement | null): void {
  if (!stack) {
    return;
  }
  stack.querySelectorAll<HTMLElement>('[data-nowo-ui-toast-armed]:not(.is-leaving)').forEach((toast) => {
    if (!armed.has(toast)) {
      arm(toast); // a copy, from a page restored out of a cache
    } else if (!timers.has(toast)) {
      resume(toast);
    }
  });
  const active = document.activeElement;
  fitStack(stack, !stack.contains(active));
  if (active && stack.contains(active)) {
    active.scrollIntoView?.({ block: 'nearest' });
  }
}

/** Turbo rendered a page, maybe its snapshot from the cache: copies of armed toasts, without listeners, are armed again. */
function onTurboRender(): void {
  document.querySelectorAll<HTMLElement>('[data-nowo-ui-toast-armed]:not(.is-leaving)').forEach((toast) => {
    if (!armed.has(toast)) {
      arm(toast);
    }
  });
}

/** Writes a toast in the stack, unless it was dismissed while it waited. */
function put(toast: HTMLElement | null): void {
  const stack = clientStack();
  if (!toast || !stack || toast.classList.contains('is-leaving')) {
    return;
  }
  watchStacks();
  placed.add(toast);
  stack.appendChild(toast);
  arm(toast);
  fitStack(stack, true);
}

function build(options: ToastOptions): HTMLElement | null {
  const toast = blueprint()?.cloneNode(true);
  if (!(toast instanceof HTMLElement)) {
    return null;
  }
  const type = TOAST_TYPES.includes(options.type ?? '') ? (options.type as string) : 'info';
  toast.classList.add(`nowo-ui-flash--${type}`);
  toast.setAttribute('data-nowo-ui-toast-type', type);
  const urgent = type === 'error' || type === 'warning' ? toast.getAttribute('data-timeout-urgent') : null;
  const timeout = options.timeout ?? (urgent !== null ? Number.parseInt(urgent, 10) : null);
  if (timeout !== null && Number.isFinite(timeout)) {
    toast.setAttribute('data-timeout', String(timeout));
  }
  const title = toast.querySelector<HTMLElement>('[data-nowo-ui-toast-title]');
  if (title) {
    const text = (options.title ?? '').trim();
    title.textContent = text;
    title.hidden = text === '';
  }
  const body = toast.querySelector<HTMLElement>('[data-nowo-ui-toast-message]');
  if (body) {
    body.textContent = options.message.trim();
  }
  return toast;
}

/**
 * Adds a toast from the page's template; null when there is no client stack, no template or no message, and while a
 * toast with `whenModalCloses` waits. 2.97: when the stack has to move first, or moved just now, the toast joins it a
 * moment later (`isConnected` is still false on return), after those that were shown before it.
 */
export function showToast(options: ToastOptions): HTMLElement | null {
  if ((options.message ?? '').trim() === '') {
    return null;
  }
  if (document.querySelector(`[${IN_DIALOGS_ATTR}]`)) {
    syncStack();
  }
  if (options.whenModalCloses === true && (openModals().length > 0 || mustQueue())) {
    hold(options);
    return null;
  }
  const toast = clientStack() ? build(options) : null;
  if (toast && mustQueue()) {
    enqueue({ run: () => put(toast), ready: () => clientStack() !== null, overDialogs: true });
  } else {
    put(toast);
  }
  return toast;
}

/** Notes where the focus came from when it enters a toast, also one that a script of the page appended. */
function onDocumentFocusIn(event: FocusEvent): void {
  const toast = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-nowo-ui-toast]') : null;
  const before = event.relatedTarget;
  if (!toast || !(before instanceof HTMLElement)) {
    return;
  }
  const other = before.closest<HTMLElement>('[data-nowo-ui-toast]');
  const from = other ? cameFrom.get(other) : before;
  if (from) {
    cameFrom.set(toast, from);
  }
}

function onDocumentClick(event: MouseEvent): void {
  const target = event.target;
  if (!(target instanceof Element)) {
    return;
  }
  const show = target.closest('[data-nowo-ui-toast-show]');
  if (show) {
    event.preventDefault();
    const timeout = show.getAttribute('data-nowo-ui-toast-timeout');
    showToast({
      message: show.getAttribute('data-nowo-ui-toast-message') ?? '',
      title: show.getAttribute('data-nowo-ui-toast-title'),
      type: show.getAttribute('data-nowo-ui-toast-type'),
      timeout: timeout === null ? null : Number.parseInt(timeout, 10),
      whenModalCloses: show.hasAttribute('data-nowo-ui-toast-when-modal-closes'),
    });
    return;
  }
  const btn = target.closest('[data-nowo-ui-toast-dismiss]');
  if (!btn) {
    return;
  }
  const toast = btn.closest('[data-nowo-ui-toast]');
  if (toast instanceof HTMLElement) {
    event.preventDefault();
    dismissToast(toast);
  }
}

let toastBound = false;
let owner = false;
/** Where the copy of the script that drives the page offers its bind function to the others. */
const REBIND = Symbol.for('nowo-ui.toast.bind');

function bindPage(): void {
  (window as unknown as Record<symbol, unknown>)[REBIND] = bindNowoUiToast;
  document.addEventListener('click', onDocumentClick);
  document.addEventListener('focusin', onDocumentFocusIn);
  document.addEventListener('turbo:render', onTurboRender);
  window.nowoUiDismissToast = dismissToast;
  window.nowoUiToast = showToast;
  onModals(onDialogs);
  bindAfterModals();
  window.addEventListener('resize', fitStacks);
}

export function bindNowoUiToast(): void {
  if (!toastBound) {
    toastBound = true;
    owner = markBound('toast');
    if (owner) {
      bindPage();
    }
  }
  if (!owner) {
    // Another copy of the script drives the page: it takes the toasts that came with this one.
    (window as unknown as Record<symbol, (() => void) | undefined>)[REBIND]?.();
    return;
  }
  document.querySelectorAll<HTMLElement>('[data-nowo-ui-toast]').forEach(arm);
  if (document.querySelector(`[data-nowo-ui-toast-stack][${IN_DIALOGS_ATTR}]`)) {
    watchModals();
    syncStack();
  }
  watchStacks();
  fitStacks();
}

bindNowoUiToast();
