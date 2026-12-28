/**
 * Remote form dialog core (2.28): a form page loaded into a native <dialog> and posted back with `fetch`. Shared by
 * the IIFE mode of nowo-ui-dialog.js (`data-nowo-ui-dialog-form`) and the `remote-form-dialog` Stimulus peer.
 *
 * Contract (docs/USAGE.md "Remote form dialog"):
 * - open: GET the opener's same-origin href with `X-Nowo-Dialog: 1` (+ `X-Requested-With`, `Accept: text/html`),
 *   `mode: 'same-origin'`, `redirect: 'manual'`; a 200 HTML fragment fills the body, anything else closes the dialog
 *   and follows the link (the full page is the fallback);
 * - submit (POST forms only, same-origin action): `204` or a valid `X-Nowo-Redirect` → cancelable `saved`, then close
 *   and go there (reload without a valid target; 2.78: a target that is this page with another hash reloads the page
 *   at that hash, since `assign()` would only scroll); `422` / 200 HTML → re-render and focus the first invalid
 *   control; errors → keep the typed form with a `role="alert"` line. The clicked submitter's `name=value`,
 *   `formaction`, `formmethod` and `formenctype` count, as in a native submit (2.78: read before the buttons are
 *   disabled);
 * - close: abort the request, empty the body (Stimulus controllers of the fragment disconnect), release the overlay,
 *   return focus to the opener (2.52.2: else to the page-actions menu item that invoked it, else its toggle — never a
 *   hidden trigger; nowo-ui-focus-return.ts).
 * - step (2.33): a 2xx answer with a valid `X-Nowo-Dialog-Location` (name configurable) keeps the dialog open and
 *   loads that same-origin path into it (cancelable `step` event first), as `open` does: the next step of a
 *   multi-step flow. It wins over `X-Nowo-Redirect`; an invalid value is ignored (warned) and the answer is handled
 *   as without it. A load (GET) answered with a step follows it too, at most MAX_STEPS times in a row (no loop).
 * - footer (2.29): when the dialog has a `[data-nowo-ui-dialog-footer]` (partial `remote_form_dialog`), the fragment's
 *   form actions (`[data-nowo-ui-dialog-actions]`, else the last `.nowo-ui-form__actions` of a form) move into it and
 *   each control there is bound to its form with `form="…"`, so the submit stays visible while the body scrolls; a
 *   form with `data-nowo-ui-dialog-keep-actions` keeps them in place.
 * Redirect targets are path-absolute same-origin URLs only (never absolute, never `//` or `\`). Titles and messages
 * are `textContent`; the server's fragment goes through parseFragment() before insertion.
 */

import { bindFocusReturn, handOverOpener, isFocusable, rememberOpener, returnFocus, takeReplaced } from './nowo-ui-focus-return';
import { bindMotion, closeDialogWithEffect, finishClosing } from './nowo-ui-motion-core';
import { importForPage, sanitizeFragment } from './nowo-ui-fragment-filter';
import { overlayRegistry, type OverlayHandle } from './nowo-ui-overlay';

export { DROPPED_ELEMENTS } from './nowo-ui-fragment-filter';

export const REQUEST_HEADER = 'X-Nowo-Dialog';
export const REDIRECT_HEADER = 'X-Nowo-Redirect';
/** 2.33: `204` + this header = the next step, loaded into the same dialog. */
export const LOCATION_HEADER = 'X-Nowo-Dialog-Location';
/** 2.33: steps a load may follow in a row without a submit in between (a GET answering a step to itself loops). */
export const MAX_STEPS = 5;
export const ALERT_ATTR = 'data-nowo-ui-remote-form-alert';
export const NATIVE_ATTR = 'data-nowo-ui-remote-form-native';
export const FOOTER_ATTR = 'data-nowo-ui-dialog-footer';
export const ACTIONS_ATTR = 'data-nowo-ui-dialog-actions';
/** The id a fragment form had before it was re-identified (2.29.1, audit FK-I7). */
export const ORIGINAL_ID_ATTR = 'data-nowo-ui-form-id';
export const KEEP_ACTIONS_ATTR = 'data-nowo-ui-dialog-keep-actions';
const FORM_CONTROLS = 'button, input, select, textarea, output, fieldset, object';
let formSequence = 0;
const MAX_TARGET = 2048;
const SNIFF = 1024;

export type RemoteFormEvent = 'loaded' | 'invalid' | 'saved' | 'step' | 'failed' | 'closed';

/** 2.33: a header name the dialog may use (letters, digits, `-`; at most 64 characters), else the fallback. */
export function headerName(value: string | null | undefined, fallback: string): string {
  return typeof value === 'string' && /^[A-Za-z][A-Za-z0-9-]{0,63}$/.test(value) ? value : fallback;
}

/** Page navigation (separate object so tests can observe it). */
export const remoteNavigation = {
  assign(url: string): void {
    window.location.assign(url);
  },
  reload(): void {
    window.location.reload();
  },
  /**
   * 2.78: reloads the page at `url`, a URL of this document that differs from the current one in its hash only (the
   * hash is set first through `history.replaceState()`, so no scroll or `hashchange` happens before the reload). When
   * `replaceState()` throws (throttled history, sandboxed document) the page still reloads, at its current URL.
   */
  reloadAt(url: string): void {
    try {
      window.history.replaceState(window.history.state, '', url);
    } catch {
      // history throttled or a sandboxed document: reload the page as it is rather than not at all
    }
    window.location.reload();
  },
};

/**
 * 2.78: whether navigating to `target` would only move to a fragment of the current page: `target` carries a hash and
 * equals `current` once both hashes are dropped (same origin, path and query). `location.assign()` then scrolls without
 * loading the page, so a saved remote form dialog reloads instead.
 */
export function isSameDocumentHash(target: string, current: string): boolean {
  if (!target.includes('#')) {
    return false;
  }
  try {
    const next = new URL(target, current);
    const here = new URL(current);
    next.hash = '';
    here.hash = '';
    return next.href === here.href;
  } catch {
    return false;
  }
}

/**
 * Whether a raw path (before `?` / `#`) holds a dot segment (`.`, `..`, or their `%2e` forms, either case), or turns
 * into `//…` / `/\…` once decoded. Browsers normalise those segments, so `/.//evil.example` would resolve to
 * `//evil.example` (protocol-relative, another origin): such targets are refused, never normalised (ES-M1).
 */
export function hasUnsafeSegments(rawPath: string): boolean {
  // An encoded dot has no business in a redirect path (KIT-68): refused anywhere, either case.
  if (/%2e/i.test(rawPath)) {
    return true;
  }
  let decoded: string;
  try {
    decoded = decodeURIComponent(rawPath);
  } catch {
    return true;
  }
  if (decoded.startsWith('//') || decoded.startsWith('/\\') || decoded.includes('\\')) {
    return true;
  }
  return [rawPath, decoded].some((path) => path.split('/').some((segment) => /^(\.|%2e){1,2}$/i.test(segment)));
}

/**
 * A redirect target the dialog may follow: a path-absolute URL (one leading `/`, no `//`, no backslash, no control
 * character, no dot segment, at most 2048 characters) that stays on this origin. Returns path + query + hash, or null.
 */
export function sameOriginPath(value: string | null | undefined): string | null {
  if (typeof value !== 'string' || value === '' || value.length > MAX_TARGET) {
    return null;
  }
  // eslint-disable-next-line no-control-regex
  if (!value.startsWith('/') || value.startsWith('//') || value.includes('\\') || /[\x00-\x1F\x7F]/.test(value)) {
    return null;
  }
  const rawPath = value.split(/[?#]/, 1)[0] ?? '';
  if (hasUnsafeSegments(rawPath)) {
    return null;
  }
  try {
    const url = new URL(value, window.location.origin);
    if (url.origin !== window.location.origin || url.pathname.startsWith('//') || url.pathname.startsWith('/\\')) {
      return null;
    }
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return null;
  }
}

/** Same-origin absolute URL of a fetch target (opener href, form action), null for another origin or garbage. */
export function sameOriginHref(value: string | null | undefined): string | null {
  if (typeof value !== 'string' || value.trim() === '') {
    return null;
  }
  try {
    const url = new URL(value, window.location.href);
    return url.origin === window.location.origin && (url.protocol === 'http:' || url.protocol === 'https:') ? url.href : null;
  } catch {
    return null;
  }
}

/** Whether a response body is a fragment (HTML, not a whole document a server answered by ignoring the header). */
export function isFragment(contentType: string | null, text: string): boolean {
  if (!(contentType ?? '').toLowerCase().startsWith('text/html')) {
    return false;
  }
  const head = text.slice(0, SNIFF).toLowerCase();
  return !head.includes('<html') && !head.includes('<!doctype');
}

/**
 * Parses server HTML in an inert template and strips what could run or navigate by itself: <script>, `iframe[srcdoc]`,
 * an <iframe> whose `src` is not http(s), `meta[http-equiv]` (refresh), <base>, <object> / <embed>, every inline `on*`
 * handler, `javascript:` / `vbscript:` URLs of links and form actions, and SVG animations of `href`, also inside nested
 * <template> content (nowo-ui-fragment-filter.ts). The fragment must still be the server's own trusted form (same
 * trust as the page): this is defence in depth, not a sanitizer for user HTML. Other-origin frames, forms, images and stylesheets stay, because
 * hosts use them: `frame-src`, `form-action`, `img-src` and `style-src` limit those (docs/USAGE.md "Fragment trust").
 */
export function parseFragment(html: string): DocumentFragment {
  const template = document.createElement('template');
  template.innerHTML = html;
  sanitizeFragment(template.content);
  return importForPage(template.content);
}

/**
 * A form's own property. On a <form>, a control named `action`, `method` or `elements` is what `form.action` returns
 * (named properties win over the DOM's), so the getter is called on the prototype; the Element and Node calls below
 * read the same way (GT-I7).
 */
function formProperty<K extends 'action' | 'method' | 'enctype' | 'elements'>(form: HTMLFormElement, name: K): HTMLFormElement[K] {
  return Reflect.get(HTMLFormElement.prototype, name, form) as HTMLFormElement[K];
}

/** A Node property of an element that may be a <form> (see formProperty). */
function nodeProperty<K extends 'childNodes' | 'isConnected' | 'ownerDocument'>(node: Element, name: K): Node[K] {
  return Reflect.get(Node.prototype, name, node) as Node[K];
}

/** The submit target of a form and its submitter: action, method and encoding, honouring `formaction` & co. */
export interface SubmitTarget {
  action: string | null;
  method: string;
  enctype: string;
}

/** Resolves where and how a submit goes (submitter `formaction` / `formmethod` / `formenctype` win, as natively). */
export function submitTarget(form: HTMLFormElement, submitter: HTMLElement | null, fallbackAction: string | null): SubmitTarget {
  const button = submitter instanceof HTMLButtonElement || submitter instanceof HTMLInputElement ? submitter : null;
  const rawAction = button?.hasAttribute('formaction') ? button.getAttribute('formaction') : Element.prototype.getAttribute.call(form, 'action');
  const action =
    rawAction === null || rawAction.trim() === ''
      ? fallbackAction
      : button?.hasAttribute('formaction')
        ? button.formAction
        : formProperty(form, 'action');
  const method = (button?.hasAttribute('formmethod') ? button.formMethod : formProperty(form, 'method')).toLowerCase();
  const enctype = (button?.hasAttribute('formenctype') ? button.formEnctype : formProperty(form, 'enctype')).toLowerCase();
  return { action, method, enctype };
}

/** FormData with the submitter's `name=value`, like a native submit (`new FormData(form, submitter)` when supported). */
export function formDataWith(form: HTMLFormElement, submitter: HTMLElement | null): FormData {
  const button = submitter instanceof HTMLButtonElement || submitter instanceof HTMLInputElement ? submitter : null;
  if (button) {
    try {
      const native = new FormData(form, button);
      if (button.name === '' || native.getAll(button.name).includes(button.value)) {
        return native;
      }
    } catch {
      // older engines: fall back below
    }
  }
  const data = new FormData(form);
  if (button && button.name !== '' && !button.disabled) {
    data.append(button.name, button.value);
  }
  return data;
}

/** The first invalid control: `[aria-invalid="true"]`, then the host selector. */
export function firstInvalid(root: ParentNode, extra = ''): HTMLElement | null {
  const own = root.querySelector<HTMLElement>('[aria-invalid="true"]');
  if (own || extra.trim() === '') {
    return own;
  }
  try {
    return root.querySelector<HTMLElement>(extra);
  } catch {
    return null;
  }
}

/** Whether an Escape aimed at the dialog belongs to a nested layer that must close first. */
export function nestedLayerOwnsEscape(dialog: HTMLDialogElement, active: Element | null): boolean {
  if (!(active instanceof Element) || !dialog.contains(active)) {
    return false;
  }
  if (active.closest('.ts-wrapper.dropdown-active')) {
    return true;
  }
  let layer: Element | null = null;
  try {
    layer = active.closest('[popover]:popover-open');
  } catch {
    layer = null;
  }
  const inner = active.closest('dialog[open]');
  return (layer !== null && dialog.contains(layer)) || (inner !== null && inner !== dialog);
}

/**
 * Moves the fragment's form actions into the dialog footer (2.29): the explicit `[data-nowo-ui-dialog-actions]`
 * container, else the last `.nowo-ui-form__actions` inside a form, unless its form carries
 * `data-nowo-ui-dialog-keep-actions`. Every form control moved is bound to that form with `form="<id>"`, so clicking
 * the submit in the footer still submits the form in the body (and the `submit` event still fires there). An
 * anonymous form gets a generated id; so does a form whose id is not its own in the document (another element of the
 * page holds it first), and the fragment's `form="<old id>"` references are rebound to the new id. The actions move
 * only when every bound control then resolves to that form (`control.form === form`); otherwise they stay in place.
 * The footer is emptied and hidden first; it is shown only when it received something. Returns whether actions were
 * moved.
 */
export function liftActions(body: HTMLElement, footer: HTMLElement | null): boolean {
  if (!footer) {
    return false;
  }
  footer.replaceChildren();
  footer.hidden = true;
  const dom = Element.prototype;
  const explicit = body.querySelector<HTMLElement>(`[${ACTIONS_ATTR}]`);
  const candidates = explicit ? [explicit] : Array.from(body.querySelectorAll<HTMLElement>('form .nowo-ui-form__actions'));
  const actions = candidates.filter((element) => !dom.closest.call(element, `[${KEEP_ACTIONS_ATTR}]`)).pop();
  if (!actions || nodeProperty(actions, 'childNodes').length === 0) {
    return false;
  }
  const form = dom.closest.call(actions, 'form') as HTMLFormElement | null;
  const bound: HTMLElement[] = [];
  if (form) {
    const id = ensureOwnFormId(form, body);
    (dom.querySelectorAll.call(actions, FORM_CONTROLS) as NodeListOf<HTMLElement>).forEach((control) => {
      if (!control.hasAttribute('form')) {
        control.setAttribute('form', id);
        bound.push(control);
      }
    });
  }
  const nodes = Array.from(nodeProperty(actions, 'childNodes'));
  footer.append(...nodes);
  if (form && !bound.every((control) => (control as HTMLElement & { form?: HTMLFormElement | null }).form === form)) {
    bound.forEach((control) => control.removeAttribute('form'));
    dom.append.call(actions, ...nodes);
    footer.hidden = true;
    return false;
  }
  dom.remove.call(actions);
  footer.hidden = false;
  return true;
}

const BACK_ATTR = 'data-nowo-ui-dialog-back';
const BACK_LIFTED_ATTR = 'data-nowo-ui-dialog-back-lifted';
const BACK_HID_ATTR = 'data-nowo-ui-dialog-back-hid';

/** The dialog's own `<header>`. */
function dialogHeader(dialog: HTMLDialogElement): HTMLElement | null {
  return Array.from(dialog.children).find((child): child is HTMLElement => child instanceof HTMLElement && child.tagName === 'HEADER') ?? null;
}

/** Takes a lifted back button out of the header, and shows the header's own `back_href` arrow again. */
export function clearBack(dialog: HTMLDialogElement): void {
  const header = dialogHeader(dialog);
  if (!header) {
    return;
  }
  const dom = Element.prototype;
  (dom.querySelectorAll.call(header, `[${BACK_LIFTED_ATTR}]`) as NodeListOf<Element>).forEach((lifted) => dom.remove.call(lifted));
  // Only what liftBack hid: this runs on every load, and a host may have hidden an arrow of its own.
  (dom.querySelectorAll.call(header, `a.nowo-ui-dialog__back[${BACK_HID_ATTR}]`) as NodeListOf<HTMLElement>).forEach((arrow) => {
    arrow.hidden = false;
    arrow.removeAttribute(BACK_HID_ATTR);
  });
}

/**
 * Moves a fragment's `[data-nowo-ui-dialog-back]` into the header, before the title, as `liftActions` does for the footer.
 * Only a `<button type="button">`: it submits nothing and goes nowhere by itself, and anything else stays where it is. The
 * element itself moves, so listeners on it stay; a listener delegated on the fragment does not see it any more. The
 * button goes when the body is next replaced, and a new fragment brings its own. The header's `back_href` arrow hides while
 * it is there. Returns whether a button was moved.
 */
export function liftBack(body: HTMLElement, dialog: HTMLDialogElement): boolean {
  clearBack(dialog);
  const header = dialogHeader(dialog);
  const dom = Element.prototype;
  const back = dom.querySelector.call(body, `button[${BACK_ATTR}]`) as HTMLButtonElement | null;
  if (!header || !back || dom.getAttribute.call(back, 'type') !== 'button') {
    return false;
  }
  (dom.querySelectorAll.call(header, 'a.nowo-ui-dialog__back:not([hidden])') as NodeListOf<HTMLElement>).forEach((arrow) => {
    arrow.hidden = true;
    arrow.setAttribute(BACK_HID_ATTR, '');
  });
  back.classList.add('nowo-ui-dialog__back');
  back.setAttribute(BACK_LIFTED_ATTR, '');
  dom.prepend.call(header, back);
  return true;
}

/**
 * Gives the form an id that resolves to it in its document (2.29): kept when `getElementById()` returns the form
 * itself, else a fresh `nowo-ui-remote-form-<n>` free in the document; the fragment's `form="<old id>"` references are
 * rebound to the new id. Since 2.29.1 the original id stays readable as `data-nowo-ui-form-id="<old id>"`, so host CSS,
 * scripts and tests can target the form by it (audit FK-I7). Returns the id in force.
 */
function ensureOwnFormId(form: HTMLFormElement, body: HTMLElement): string {
  const dom = Element.prototype;
  const doc = nodeProperty(form, 'ownerDocument') as Document;
  const old = dom.getAttribute.call(form, 'id') ?? '';
  if (old !== '' && (!nodeProperty(form, 'isConnected') || doc.getElementById(old) === form)) {
    return old;
  }
  let id: string;
  do {
    formSequence += 1;
    id = `nowo-ui-remote-form-${formSequence}`;
  } while (doc.getElementById(id) !== null);
  dom.setAttribute.call(form, 'id', id);
  if (old !== '') {
    dom.setAttribute.call(form, ORIGINAL_ID_ATTR, old);
    body.querySelectorAll<HTMLElement>('[form]').forEach((control) => {
      if (control.getAttribute('form') === old) {
        control.setAttribute('form', id);
      }
    });
  }
  return id;
}

/** The footer of a remote form dialog (`[data-nowo-ui-dialog-footer]`, direct child), null without one. */
export function dialogFooter(dialog: HTMLDialogElement): HTMLElement | null {
  return Array.from(dialog.children).find((child): child is HTMLElement => child instanceof HTMLElement && child.hasAttribute(FOOTER_ATTR)) ?? null;
}

/** The enabled submit buttons of a form, including those bound to it with `form="…"` outside it (the footer). */
export function submitButtons(form: HTMLFormElement): Array<HTMLButtonElement | HTMLInputElement> {
  return Array.from(formProperty(form, 'elements')).filter(
    (element): element is HTMLButtonElement | HTMLInputElement =>
      ((element instanceof HTMLButtonElement && element.type === 'submit') || (element instanceof HTMLInputElement && element.type === 'submit')) && !element.disabled,
  );
}

export interface RemoteFormSettings {
  loading: string;
  error: string;
  /** Alert of a failed load when followOnLoadError is false (falls back to `error`). */
  loadError: string;
  requestHeader: string;
  redirectHeader: string;
  /** 2.33: header of the step answer (default X-Nowo-Dialog-Location). */
  locationHeader: string;
  invalidSelector: string;
  followOnLoadError: boolean;
  closeOnBackdrop: boolean;
}

export const DEFAULT_SETTINGS: RemoteFormSettings = {
  loading: '',
  error: '',
  loadError: '',
  requestHeader: REQUEST_HEADER,
  redirectHeader: REDIRECT_HEADER,
  locationHeader: LOCATION_HEADER,
  invalidSelector: '',
  followOnLoadError: true,
  closeOnBackdrop: false,
};

/** Settings of a remote form dialog, read from its attributes. */
export function remoteFormSettings(dialog: Element): RemoteFormSettings {
  return {
    ...DEFAULT_SETTINGS,
    loading: dialog.getAttribute('data-nowo-ui-remote-form-loading') ?? '',
    error: dialog.getAttribute('data-nowo-ui-remote-form-error') ?? '',
    loadError: dialog.getAttribute('data-nowo-ui-remote-form-load-error') ?? '',
    invalidSelector: dialog.getAttribute('data-nowo-ui-remote-form-invalid') ?? '',
    followOnLoadError: dialog.getAttribute('data-nowo-ui-remote-form-follow-on-load-error') !== 'false',
    closeOnBackdrop: dialog.hasAttribute('data-nowo-ui-dialog-backdrop-close'),
    ...dialogHeaderSettings(dialog),
  };
}

/**
 * 2.33: the header names of a remote form dialog from `data-nowo-ui-remote-form-{request,redirect,location}-header`
 * (printed by the partial for names configured under `nowo_ui_kit.remote_dialog`), else the defaults.
 */
export function dialogHeaderSettings(dialog: Element): Pick<RemoteFormSettings, 'requestHeader' | 'redirectHeader' | 'locationHeader'> {
  return {
    requestHeader: headerName(dialog.getAttribute('data-nowo-ui-remote-form-request-header'), REQUEST_HEADER),
    redirectHeader: headerName(dialog.getAttribute('data-nowo-ui-remote-form-redirect-header'), REDIRECT_HEADER),
    locationHeader: headerName(dialog.getAttribute('data-nowo-ui-remote-form-location-header'), LOCATION_HEADER),
  };
}

/**
 * The session that last opened each dialog (2.70). Two sessions may be bound to one dialog (the IIFE runtime created
 * one before a Stimulus peer connected to the same dialog): only the active one handles its submit, close, cancel and
 * backdrop click, so a form is never posted twice. The map lives on `window` under Symbol.for('nowo-ui.remote-form.active')
 * (audit ZAF-M1): js/nowo-ui-dialog.js and the host's Stimulus bundle each carry their own copy of this module, and
 * both must see the same registry. A closed dialog maps to CLOSED: no session is active until the next open.
 */
const ACTIVE_KEY = Symbol.for('nowo-ui.remote-form.active');
const CLOSED = 'closed';

/** What another copy of the session class exposes through the shared registry. */
interface ActiveSession {
  abortRequest(): void;
  /** 2.94 (ZRM-L3): a submit in flight (absent on copies older than 2.94: not busy). */
  isBusy?(): boolean;
}

/** 2.94 (ZRM-I1): whether a remote form session drives `dialog` now (it then consumes the replaced mark itself). */
export function sessionDrives(dialog: HTMLDialogElement): boolean {
  const active = activeSessions().get(dialog);
  return active !== undefined && active !== CLOSED;
}

/** 2.94 (ZRM-L3): whether the session driving `dialog` is submitting. */
function sessionBusy(dialog: HTMLDialogElement): boolean {
  const active = activeSessions().get(dialog);
  return active !== undefined && active !== CLOSED && typeof active.isBusy === 'function' && active.isBusy();
}

function activeSessions(): WeakMap<HTMLDialogElement, ActiveSession | typeof CLOSED> {
  const registry = window as unknown as Record<symbol, unknown>;
  const existing = registry[ACTIVE_KEY];
  if (existing instanceof WeakMap) {
    return existing as WeakMap<HTMLDialogElement, ActiveSession | typeof CLOSED>;
  }
  const created = new WeakMap<HTMLDialogElement, ActiveSession | typeof CLOSED>();
  registry[ACTIVE_KEY] = created;
  return created;
}

/** Emits an event; returns false when a listener prevented it (cancelable events only). */
export type RemoteFormEmitter = (name: RemoteFormEvent, detail: Record<string, unknown>, cancelable?: boolean) => boolean;

/**
 * One dialog driven as a remote form. `bind()` attaches the dialog listeners (close, cancel, backdrop click, submit
 * on the body); `destroy()` removes them.
 */
export class RemoteFormSession {
  private opener: HTMLElement | null = null;
  private controller: AbortController | null = null;
  private busy = false;
  /** 2.73: followOnLoadError of the current open, null = the setting. */
  private followOverride: boolean | null = null;
  private overlay: OverlayHandle | null = null;
  private url: string | null = null;
  private steps = 0;
  /** 2.94 (ZRM-L3): the [data-nowo-ui-dialog-replace] opener whose enclosing dialog closes once this one loaded. */
  private pendingReplace: Element | null = null;
  private readonly onClose = (): void => {
    if (this.isActive()) {
      this.closed();
    }
  };
  private readonly onCancel = (event: Event): void => {
    if (this.isActive() && nestedLayerOwnsEscape(this.dialog, document.activeElement)) {
      event.preventDefault();
    }
  };
  private readonly onClick = (event: MouseEvent): void => {
    if (event.target !== this.dialog || !this.isActive() || !this.settings().closeOnBackdrop) {
      return;
    }
    const rect = this.dialog.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) {
      return;
    }
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
      this.close();
    }
  };
  private readonly onSubmit = (event: Event): void => {
    void this.submit(event);
  };

  constructor(
    readonly dialog: HTMLDialogElement,
    private readonly title: () => HTMLElement | null,
    private readonly body: () => HTMLElement | null,
    private readonly settings: () => RemoteFormSettings,
    private readonly emit: RemoteFormEmitter,
    private readonly listenSubmit = true,
    /** 2.70 (ZAF-M1): true while this session must stand aside (the IIFE's, on a dialog a Stimulus peer claimed). */
    private readonly yields: () => boolean = () => false,
  ) {}

  bind(): void {
    bindMotion();
    bindFocusReturn();
    this.dialog.addEventListener('close', this.onClose);
    this.dialog.addEventListener('cancel', this.onCancel);
    this.dialog.addEventListener('click', this.onClick);
    if (this.listenSubmit) {
      this.dialog.addEventListener('submit', this.onSubmit);
    }
  }

  destroy(): void {
    this.dialog.removeEventListener('close', this.onClose);
    this.dialog.removeEventListener('cancel', this.onCancel);
    this.dialog.removeEventListener('click', this.onClick);
    this.dialog.removeEventListener('submit', this.onSubmit);
    this.controller?.abort();
    this.overlay?.release();
    this.overlay = null;
    if (activeSessions().get(this.dialog) === this) {
      activeSessions().delete(this.dialog);
    }
  }

  /**
   * Whether this session drives its dialog (2.70): it does not stand aside, and it opened the dialog last or no session
   * has opened it yet (a closed dialog has no active session).
   */
  isActive(): boolean {
    if (this.yields()) {
      return false;
    }
    const active = activeSessions().get(this.dialog);
    return active === undefined || active === this;
  }

  /** Whether a submit is in flight (ZRM-L3: a dialog that is submitting is not replaced). */
  isBusy(): boolean {
    return this.busy;
  }

  /**
   * 2.94 (Vault Q3a, ZRM-L3): after a successful open(), an opener with [data-nowo-ui-dialog-replace] inside another
   * open dialog closes that dialog once this one has loaded its form (replaceEnclosing()); a failed load or a close
   * first keeps it. Without the attribute nothing happens.
   */
  replaceOnLoad(opener: Element | null): void {
    this.pendingReplace = opener?.hasAttribute(REPLACE_ATTR) ? opener : null;
  }

  /** Aborts the request in flight (another session, maybe of another copy of this module, took the dialog over). */
  abortRequest(): void {
    this.controller?.abort();
  }

  /** Whether the dialog can run (native modal dialog support). */
  supported(): boolean {
    return typeof this.dialog.showModal === 'function';
  }

  /**
   * Opens the dialog for `href` (resolved same-origin). Returns false when nothing was done (the caller then lets the
   * link navigate). 2.73: `options.followOnLoadError` overrides the setting for this open and its steps (a dialog
   * reopened from the page URL passes false: following the dialog URL as a page would bounce back to this page).
   */
  open(href: string | null, opener: HTMLElement | null, titleText: string, options: { followOnLoadError?: boolean } = {}): boolean {
    const url = sameOriginHref(href);
    const body = this.body();
    if (!url || !body || !this.supported() || this.yields()) {
      return false;
    }
    const previous = activeSessions().get(this.dialog);
    if (previous !== undefined && previous !== CLOSED && previous !== this) {
      previous.abortRequest();
    }
    activeSessions().set(this.dialog, this);
    this.pendingReplace = null;
    this.controller?.abort();
    const controller = new AbortController();
    this.controller = controller;
    this.opener = opener;
    this.url = url;
    this.steps = 0;
    this.followOverride = options.followOnLoadError ?? null;
    const title = this.title();
    if (title) {
      title.textContent = titleText;
      if (!title.hasAttribute('tabindex')) {
        title.setAttribute('tabindex', '-1');
      }
    }
    this.message(body, this.settings().loading);
    finishClosing(this.dialog);
    if (!this.dialog.open) {
      rememberOpener(this.dialog, opener);
      this.dialog.showModal();
    }
    if (!this.overlay) {
      this.overlay = overlayRegistry().acquire(this.dialog, { kind: 'dialog', inertShell: false, closeOnBackdrop: this.settings().closeOnBackdrop });
    }
    title?.focus();
    void this.load(url, controller.signal, href ?? url);
    return true;
  }

  close(): void {
    this.controller?.abort();
    if (this.dialog.open) {
      closeDialogWithEffect(this.dialog);
    }
  }

  /** Handles a submit event that reached the dialog body. Returns whether it was intercepted. */
  async submit(event: Event): Promise<boolean> {
    const form = event.target;
    // 2.70 (ZAF-M1): a submit another handler already took (the peer's, or a host's) is not posted again.
    if (event.defaultPrevented || !(form instanceof HTMLFormElement) || !this.dialog.open || !this.isActive() || Element.prototype.hasAttribute.call(form, NATIVE_ATTR)) {
      return false;
    }
    const submitter = (event as SubmitEvent).submitter ?? null;
    // An action-less form posts to the URL loaded in the dialog, not to the host page (ES-I1).
    const target = submitTarget(form, submitter, this.url);
    const action = sameOriginHref(target.action);
    if (!action || target.method !== 'post' || target.enctype === 'text/plain') {
      return false;
    }
    event.preventDefault();
    if (this.busy) {
      return true;
    }
    const body = this.body();
    if (!body) {
      return true;
    }
    this.busy = true;
    this.controller?.abort();
    const controller = new AbortController();
    this.controller = controller;
    // 2.78: the entry list is built before the buttons are disabled, so the clicked submitter's name=value is kept.
    const data = formDataWith(form, submitter);
    const buttons = submitButtons(form);
    buttons.forEach((button) => {
      button.disabled = true;
    });
    body.setAttribute('aria-busy', 'true');
    let nextStep: { url: string; status: number } | null = null;
    const payload: FormData | URLSearchParams =
      target.enctype === 'application/x-www-form-urlencoded' && submitter?.hasAttribute('formenctype') ? urlEncoded(data) : data;
    try {
      const response = await fetch(action, {
        method: 'POST',
        body: payload,
        headers: this.headers(),
        credentials: 'same-origin',
        mode: 'same-origin',
        redirect: 'manual',
        signal: controller.signal,
      });
      if (controller.signal.aborted) {
        return true;
      }
      const settings = this.settings();
      // X-Nowo-Redirect counts on a 2xx answer only (ES-I5).
      const success = response.status >= 200 && response.status < 300;
      // 2.33: a step answer (2xx + X-Nowo-Dialog-Location) loads the next step into this dialog.
      const next = response.type === 'opaqueredirect' || !success ? null : this.stepTarget(response);
      if (next !== null) {
        // Run once the submit state is released (finally below), so the loading state of the step stays.
        nextStep = { url: next, status: response.status };
        return true;
      }
      const header = response.type === 'opaqueredirect' || !success ? null : response.headers.get(settings.redirectHeader);
      const redirect = sameOriginPath(header);
      if (header !== null && redirect === null) {
        console.warn(`UiKit remote form dialog: ignored an invalid ${settings.redirectHeader} header.`);
      }
      if (response.type === 'opaqueredirect' || response.status === 204 || redirect !== null) {
        this.saved(redirect, response.status);
        return true;
      }
      const text = await response.text();
      if (controller.signal.aborted) {
        return true;
      }
      if ((response.status === 422 || response.status === 200) && isFragment(response.headers.get('content-type'), text)) {
        this.inject(body, text);
        const invalid = firstInvalid(body, settings.invalidSelector);
        (invalid ?? this.title())?.focus();
        this.emit(response.status === 422 ? 'invalid' : 'loaded', response.status === 422 ? { status: 422 } : { url: action });
        return true;
      }
      this.alert(body);
      this.emit('failed', { stage: 'submit', status: response.status });
    } catch {
      if (!controller.signal.aborted) {
        this.alert(body);
        this.emit('failed', { stage: 'submit', status: null });
      }
    } finally {
      this.busy = false;
      body.removeAttribute('aria-busy');
      buttons.forEach((button) => {
        button.disabled = false;
      });
      if (nextStep !== null) {
        this.steps = 0;
        this.step(nextStep.url, nextStep.status, body);
      }
    }
    return true;
  }

  private headers(): Record<string, string> {
    return { Accept: 'text/html', 'X-Requested-With': 'XMLHttpRequest', [this.settings().requestHeader]: '1' };
  }

  private async load(url: string, signal: AbortSignal, fallback: string): Promise<void> {
    const body = this.body();
    try {
      const response = await fetch(url, { headers: this.headers(), credentials: 'same-origin', mode: 'same-origin', redirect: 'manual', signal });
      if (signal.aborted) {
        return;
      }
      const success = response.status >= 200 && response.status < 300;
      if (success && this.steps >= MAX_STEPS && response.headers.has(this.settings().locationHeader)) {
        console.warn(`UiKit remote form dialog: stopped following steps after ${MAX_STEPS} in a row without a submit.`);
      }
      const next = success && this.steps < MAX_STEPS ? this.stepTarget(response) : null;
      if (next !== null) {
        this.steps += 1;
        this.step(next, response.status, body);
        return;
      }
      const text = response.status === 200 ? await response.text() : '';
      if (signal.aborted) {
        return;
      }
      if (response.status !== 200 || !body || !isFragment(response.headers.get('content-type'), text)) {
        throw new Error(`HTTP ${response.status}`);
      }
      this.inject(body, text);
      const autofocus = body.querySelector<HTMLElement>('[autofocus]');
      (autofocus ?? this.title())?.focus();
      const replace = this.pendingReplace;
      this.pendingReplace = null;
      replaceEnclosing(replace, this.dialog);
      this.emit('loaded', { url });
    } catch {
      if (signal.aborted) {
        return;
      }
      this.pendingReplace = null;
      const status = null;
      this.emit('failed', { stage: 'load', status });
      if (this.followOverride ?? this.settings().followOnLoadError) {
        this.close();
        remoteNavigation.assign(fallback);
      } else if (body) {
        this.clearFooter();
        body.removeAttribute('aria-busy');
        body.replaceChildren();
        this.alert(body, true);
      }
    }
  }

  /** The valid step target of an answer (`X-Nowo-Dialog-Location`), null without one; an invalid value is warned. */
  private stepTarget(response: Response): string | null {
    const name = this.settings().locationHeader;
    const raw = response.headers.get(name);
    const target = sameOriginPath(raw);
    if (raw !== null && target === null) {
      console.warn(`UiKit remote form dialog: ignored an invalid ${name} header.`);
    }
    return target;
  }

  /**
   * 2.33: the next step of the flow. A cancelable `step` event (`{url, status}`) first; then the dialog keeps its
   * title and opener, shows the loading line and loads the target (same-origin path, already validated) in place. An
   * action-less form of that step posts to it. A failed load follows the target as a full page (followOnLoadError).
   */
  private step(target: string, status: number, body: HTMLElement | null): void {
    if (!this.emit('step', { url: target, status }, true)) {
      return;
    }
    const url = sameOriginHref(target);
    if (!url || !body) {
      return;
    }
    this.controller?.abort();
    const controller = new AbortController();
    this.controller = controller;
    this.url = url;
    this.message(body, this.settings().loading);
    void this.load(url, controller.signal, target);
  }

  private saved(redirect: string | null, status: number): void {
    const go = this.emit('saved', { redirect, status }, true);
    this.close();
    if (!go) {
      return;
    }
    if (redirect !== null && isSameDocumentHash(redirect, window.location.href)) {
      // 2.78: assign() would only scroll to the fragment of this very page; reload so the saved data shows.
      remoteNavigation.reloadAt(new URL(redirect, window.location.href).href);
    } else if (redirect !== null) {
      remoteNavigation.assign(redirect);
    } else {
      remoteNavigation.reload();
    }
  }

  private inject(body: HTMLElement, html: string): void {
    body.replaceChildren(parseFragment(html));
    body.removeAttribute('aria-busy');
    liftActions(body, dialogFooter(this.dialog));
    liftBack(body, this.dialog);
  }

  /** Empties and hides the footer, and takes a lifted back button out of the header (loading, load error, close). */
  private clearFooter(): void {
    clearBack(this.dialog);
    const footer = dialogFooter(this.dialog);
    if (footer) {
      footer.replaceChildren();
      footer.hidden = true;
    }
  }

  private message(body: HTMLElement, text: string): void {
    this.clearFooter();
    const paragraph = document.createElement('p');
    paragraph.className = 'nowo-ui-remote-form__status';
    paragraph.setAttribute('role', 'status');
    paragraph.textContent = text;
    body.replaceChildren(paragraph);
    body.setAttribute('aria-busy', 'true');
  }

  /** The save (or, with followOnLoadError false, the load) failed: one alert line on top, the form stays as typed. */
  private alert(body: HTMLElement, load = false): void {
    body.querySelector(`[${ALERT_ATTR}]`)?.remove();
    const paragraph = document.createElement('p');
    paragraph.className = 'nowo-ui-remote-form__alert';
    paragraph.setAttribute('role', 'alert');
    paragraph.setAttribute(ALERT_ATTR, load ? 'load' : 'submit');
    const settings = this.settings();
    paragraph.textContent = load && settings.loadError !== '' ? settings.loadError : settings.error;
    body.prepend(paragraph);
  }

  private closed(): void {
    // A close event queued before a reopen in the same task must not tear down the new session (ES-I3).
    if (this.dialog.open) {
      return;
    }
    activeSessions().set(this.dialog, CLOSED);
    this.controller?.abort();
    this.controller = null;
    this.busy = false;
    this.pendingReplace = null;
    const body = this.body();
    if (body) {
      body.replaceChildren();
      body.removeAttribute('aria-busy');
    }
    this.clearFooter();
    const opener = this.opener;
    this.opener = null;
    this.url = null;
    // 2.94: a dialog another one replaced hands its focus return over: its own opener is no fallback.
    const replaced = takeReplaced(this.dialog);
    if (!returnFocus(this.dialog) && !replaced && isFocusable(opener)) {
      opener.focus();
    }
    this.overlay?.release();
    this.overlay = null;
    this.emit('closed', {});
  }

  /** The URL loaded (or being loaded) in the dialog, null when closed. */
  currentUrl(): string | null {
    return this.url;
  }
}

/** URL-encoded body of a FormData (file entries are sent by name only, as a native urlencoded submit does). */
export function urlEncoded(data: FormData): URLSearchParams {
  const params = new URLSearchParams();
  data.forEach((value, name) => {
    params.append(name, typeof value === 'string' ? value : value.name);
  });
  return params;
}

/** The opener attribute that swaps the open dialog for the next one instead of stacking (2.2; form openers 2.94). */
export const REPLACE_ATTR = 'data-nowo-ui-dialog-replace';

/**
 * 2.94 (Vault Q3a): after `next` opened from `opener`, an opener with [data-nowo-ui-dialog-replace] inside another open
 * dialog closes that dialog and hands its focus-return target over to `next` (as the plain dialog openers have done
 * since 2.2), instead of stacking the two. Without the attribute, outside a dialog, or inside `next` itself (a new
 * step in the same dialog) nothing happens; nor while that dialog is submitting, nor once `next` closed or the opener
 * left the page. Remote form sessions call it once `next` loaded (replaceOnLoad()). Returns the closed dialog.
 */
export function replaceEnclosing(opener: Element | null, next: HTMLDialogElement): HTMLDialogElement | null {
  if (!opener || !opener.hasAttribute(REPLACE_ATTR)) {
    return null;
  }
  const current = opener.closest('dialog[open]');
  if (!(current instanceof HTMLDialogElement) || current === next || current.contains(next) || !opener.isConnected || !next.open) {
    return null;
  }
  // ZRM-L3: a dialog whose form is being submitted stays (its answer would land in a closed dialog).
  if (sessionBusy(current)) {
    return null;
  }
  handOverOpener(current, next);
  closeDialogWithEffect(current);
  return current;
}

/** The title of an opener: an explicit title, else its accessible name, else its text. */
export function openerTitle(opener: HTMLElement, explicit: string | undefined): string {
  return explicit ?? opener.getAttribute('aria-label') ?? opener.textContent?.trim() ?? '';
}

/** Whether a click should open in place (plain primary click; modified clicks keep the browser's new-tab behaviour). */
export function isPlainClick(event: Event): boolean {
  if (!(event instanceof MouseEvent)) {
    return true;
  }
  return event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey;
}
