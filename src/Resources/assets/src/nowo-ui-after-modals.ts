/**
 * What waits for its turn (2.97, part of js/nowo-ui-toast.js): `window.nowoUiAfterModals(callback)` and the toasts with
 * `whenModalCloses` until no modal <dialog> is open, and every toast until the live region has stood still for
 * ANNOUNCE_DELAY_MS. One queue, one order.
 *
 * The queue is looked at that moment after the last change of a dialog, never inside it: a dialog that closes while the
 * next one opens in the same task lets nothing that waits run in between. What counts is which dialogs are open and
 * modal at that time, not their `close` events, so one that left the page, or was put back in it (no longer modal),
 * holds nothing up. Nothing runs early and nothing is dropped here.
 */

import { ANNOUNCE_DELAY_MS, isSettled, onModals, openModals, syncStack, watchModals } from './nowo-ui-toast-place';

export interface Waiting {
  run: () => unknown;
  /** Whether it can run now, apart from the dialogs (a toast needs a stack). One that cannot does not hold the others. */
  ready?: () => boolean;
  /** Runs over an open dialog too: a toast that only waits for the live region. */
  overDialogs?: boolean;
  /** A callback of the page (they count for the warning; toasts do not). */
  callback?: boolean;
}

/** So many waiting callbacks are probably a mistake: one warning in the console. All of them are kept. */
export const WARN_AT = 100;

const queue: Waiting[] = [];
let timer: number | undefined;
let releasing = false;
let warned = false;

/** Index of the next entry that can run now, or -1. */
function due(): number {
  if (queue.length === 0) {
    return -1;
  }
  const modal = openModals().length > 0;
  return queue.findIndex((entry) => (entry.overDialogs === true || !modal) && entry.ready?.() !== false);
}

/** Runs one entry; an error goes to the page's error handlers, like one in an event listener. */
function run(entry: Waiting): void {
  try {
    entry.run();
  } catch (error) {
    if (typeof window.reportError === 'function') {
      window.reportError(error);
    } else {
      window.setTimeout(() => {
        throw error;
      }, 0);
    }
  }
}

function schedule(): void {
  window.clearTimeout(timer);
  timer = window.setTimeout(release, ANNOUNCE_DELAY_MS);
}

/** Runs what can run, in order. One of the callbacks may open a dialog: then the stack moves first and the rest wait. */
function release(): void {
  timer = undefined;
  releasing = true;
  // Bounded: what the callbacks add runs in the next turn, so a callback that adds itself does not block the page.
  for (let left = queue.length; left > 0; left -= 1) {
    syncStack();
    const next = isSettled() ? due() : -1;
    if (next < 0) {
      break;
    }
    run(queue.splice(next, 1)[0]);
  }
  releasing = false;
  if (timer === undefined && due() >= 0) {
    schedule();
  }
}

/** Whether a toast has to wait for its turn: the live region just moved, or others are about to run. */
export function mustQueue(): boolean {
  return releasing || !isSettled() || due() >= 0;
}

/** Adds an entry at the end; the result takes it out again (nothing happens once it ran). */
export function enqueue(entry: Waiting): () => void {
  watchModals();
  queue.push(entry);
  if (!warned && queue.filter((other) => other.callback).length >= WARN_AT) {
    warned = true;
    console.warn(`[ui-kit] ${WARN_AT} callbacks wait for a dialog to close. They are all kept; cancel those that are out of date.`);
  }
  if (timer === undefined && due() >= 0) {
    schedule();
  }
  return () => {
    const index = queue.indexOf(entry);
    if (index >= 0) {
      queue.splice(index, 1);
    }
  };
}

function onChange(_moved: HTMLElement | null, dialogs: boolean): void {
  // Any other change of the page may bring what a held entry needs; it does not put off a release that is due.
  if (queue.length > 0 && (dialogs || (timer === undefined && due() >= 0))) {
    schedule();
  }
}

/** Runs the callback at once when no modal dialog is open, else after the last one closes; returns how to cancel it. */
export function afterModals(callback: () => unknown): () => void {
  const entry: Waiting = { run: () => callback(), callback: true };
  if (releasing || openModals().length > 0 || due() >= 0) {
    return enqueue(entry);
  }
  run(entry);
  return () => undefined;
}

/** Test helper: the warning is once per page; a new test is a new page. */
export function resetNowoUiAfterModalsForTests(): void {
  warned = false;
}

export function bindAfterModals(): void {
  onModals(onChange);
  window.nowoUiAfterModals = afterModals;
  // A page back from the back/forward cache: its dialogs may have changed without a record.
  window.addEventListener('pageshow', () => {
    if (queue.length > 0) {
      schedule();
    }
  });
}
