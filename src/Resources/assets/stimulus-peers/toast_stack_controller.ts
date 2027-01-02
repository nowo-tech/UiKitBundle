/**
 * Optional Stimulus peer — toast stack auto-dismiss + leave animation.
 *
 * Prefer kit IIFE `nowo-ui-toast.js` with `data-nowo-ui-toast*` when no Stimulus.
 * Both may be loaded (`theme.toasts.in_dialogs` needs the script): the script then owns the timers of the toasts it
 * arms (`data-nowo-ui-toast-armed`), and this controller keeps none for them; its dismiss action calls the script.
 *
 * Identifier: `toast-stack`
 * Toast node: target `toast` and/or `[data-nowo-ui-toast]`
 * Dismiss: `[data-nowo-ui-toast-dismiss]` (preferred) or action `dismiss`
 *
 * 2.97: a stack moved in the page (`theme.toasts.in_dialogs`, js/nowo-ui-toast.js) disconnects and connects its toasts;
 * each one goes on with the time it had left.
 *
 * 2.97.1:
 * - a toast the script armed has one timer only, the script's, whatever the load order: a timer started before the
 *   script armed the toast stops when `data-nowo-ui-toast-armed` appears;
 * - without the script, the time does not start again while the focus is inside the toast (pointer leaving, or the
 *   focus moving within it), as in the script (WCAG 2.2.1); a toast that connects again while focused or under the
 *   pointer waits until both have left.
 */

import { Controller } from '@hotwired/stimulus';

export default class extends Controller {
  static override targets = ['toast'];

  declare readonly toastTargets: HTMLElement[];

  /** Active auto-dismiss timers keyed by toast element. */
  private timers = new Map<HTMLElement, number>();

  /** When the timer of each toast ends (kept while the toast is out of the page). */
  private deadlines = new WeakMap<HTMLElement, number>();

  /** Stops the timer of a toast as soon as the kit script arms it (the script may load after this controller). */
  private armedObserver: MutationObserver | null = null;

  override disconnect(): void {
    this.armedObserver?.disconnect();
    this.armedObserver = null;
  }

  toastTargetConnected(toast: HTMLElement): void {
    this.watchArmed(toast);
    if (!this.driven(toast) && !this.held(toast)) {
      const deadline = this.deadlines.get(toast);
      this.schedule(toast, deadline === undefined ? undefined : Math.max(0, deadline - Date.now()));
    }

    toast.addEventListener('mouseenter', this.pause);
    toast.addEventListener('mouseleave', this.resume);
    toast.addEventListener('focusin', this.pause);
    toast.addEventListener('focusout', this.resume);
  }

  toastTargetDisconnected(toast: HTMLElement): void {
    const deadline = this.deadlines.get(toast);
    this.clearTimer(toast);
    if (deadline !== undefined) {
      this.deadlines.set(toast, deadline);
    }
    toast.removeEventListener('mouseenter', this.pause);
    toast.removeEventListener('mouseleave', this.resume);
    toast.removeEventListener('focusin', this.pause);
    toast.removeEventListener('focusout', this.resume);
  }

  dismiss(event: Event): void {
    const button = event.currentTarget;
    if (!(button instanceof HTMLElement)) {
      return;
    }
    const toast =
      button.closest<HTMLElement>('[data-nowo-ui-toast]') ??
      button.closest<HTMLElement>("[data-toast-stack-target='toast']");
    if (toast) {
      this.leave(toast);
    }
  }

  /** The kit script drives this toast: its timer, its pause and resume. */
  private driven(toast: HTMLElement): boolean {
    return toast.hasAttribute('data-nowo-ui-toast-armed');
  }

  /** The focus is inside the toast or the pointer over it: its time stays stopped (a moved toast connects again). */
  private held(toast: HTMLElement): boolean {
    if (toast.contains(document.activeElement)) {
      return true;
    }
    try {
      return toast.matches(':hover');
    } catch {
      return false;
    }
  }

  private watchArmed(toast: HTMLElement): void {
    this.armedObserver ??= new MutationObserver((records) => {
      for (const record of records) {
        const node = record.target;
        if (node instanceof HTMLElement && this.driven(node)) {
          this.clearTimer(node);
        }
      }
    });
    this.armedObserver.observe(toast, { attributes: true, attributeFilter: ['data-nowo-ui-toast-armed'] });
  }

  private schedule = (toast: HTMLElement, remaining?: number): void => {
    this.clearTimer(toast);
    if (this.driven(toast)) {
      return;
    }
    const raw = toast.dataset.timeout;
    const timeout = raw ? Number.parseInt(raw, 10) : 5000;
    if (!Number.isFinite(timeout) || timeout <= 0) {
      return;
    }
    const wait = remaining ?? timeout;
    const id = window.setTimeout(() => this.leave(toast), wait);
    this.timers.set(toast, id);
    this.deadlines.set(toast, Date.now() + wait);
  };

  private pause = (event: Event): void => {
    const toast = event.currentTarget;
    if (toast instanceof HTMLElement && !this.driven(toast)) {
      this.clearTimer(toast);
    }
  };

  /** Pointer left, or focus moved: starts the time again once neither the focus nor (for focusout) the next focus is inside. */
  private resume = (event: Event): void => {
    const toast = event.currentTarget;
    if (!(toast instanceof HTMLElement) || this.driven(toast) || toast.classList.contains('is-leaving')) {
      return;
    }
    if (event.type === 'focusout') {
      const next = (event as FocusEvent).relatedTarget;
      if (next instanceof Node && toast.contains(next)) {
        return;
      }
    } else if (toast.contains(document.activeElement)) {
      return;
    }
    this.schedule(toast);
  };

  private clearTimer(toast: HTMLElement): void {
    this.deadlines.delete(toast);
    const id = this.timers.get(toast);
    if (id !== undefined) {
      window.clearTimeout(id);
      this.timers.delete(toast);
    }
  }

  private leave(toast: HTMLElement): void {
    this.clearTimer(toast);
    if (toast.classList.contains('is-leaving')) {
      return;
    }
    if (typeof window.nowoUiDismissToast === 'function' && toast.hasAttribute('data-nowo-ui-toast')) {
      window.nowoUiDismissToast(toast);
      return;
    }
    toast.classList.add('is-leaving');

    let finished = false;
    const done = (): void => {
      if (finished) {
        return;
      }
      finished = true;
      if (toast.isConnected) {
        toast.remove();
      }
      if (this.element.isConnected && this.toastTargets.length === 0) {
        this.element.remove();
      }
    };

    toast.addEventListener('animationend', done, { once: true });
    window.setTimeout(done, 400);
  }
}

declare global {
  interface Window {
    nowoUiDismissToast?: (el: HTMLElement | null) => void;
  }
}
