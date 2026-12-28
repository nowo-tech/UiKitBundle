/**
 * Generic native dialog (2.1, partial `dialog`): framework-free alternative to the Bootstrap-JS `modal_shell`.
 * Open: [data-nowo-ui-dialog-open="<id>"] (any element; links keep their href as a no-JS fallback).
 * Close: [data-nowo-ui-dialog-close] inside the dialog (or [data-nowo-ui-dialog-close="<id>"] anywhere), Escape
 * (native), a <form method="dialog">, or a click on the backdrop when the dialog has data-nowo-ui-dialog-backdrop-close.
 * Focus returns to the opener on close; 2.52.2: when the opener cannot take it (a hidden trigger a page-actions menu item
 * forwarded its click to), to that menu item, else the menu's toggle (nowo-ui-focus-return.ts). No inline handlers (CSP).
 * Replace (2.2): an opener with [data-nowo-ui-dialog-replace] inside an open dialog closes that dialog first and
 * hands its focus-return target over to the new one (focus goes back to whatever opened the first dialog).
 * Remote content (2.2): an opener with [data-nowo-ui-dialog-src="<url>"] fetches that URL (http(s) on this origin,
 * `mode: 'same-origin'`, so a redirect to another origin fails; credentials same-origin, header X-Requested-With) into
 * the dialog body ([data-nowo-ui-dialog-body] or .nowo-ui-dialog__body; aria-busy while loading) and dispatches
 * `nowo-ui:dialog-loaded` (detail {url}) on the dialog. Since 2.33 only a `text/html` fragment (or an empty answer) is
 * inserted, after parseFragment() of nowo-ui-remote-form-core.ts: defence in depth for the server's own markup, not a
 * sanitizer for user HTML, so keep a `script-src` CSP. Behaviour comes from delegated listeners / Stimulus. On a failed
 * request or any other answer the opener's href (the no-JS fallback) is followed.
 * 2.94 (Vault Q3a): a remote form opener ([data-nowo-ui-dialog-form]) with [data-nowo-ui-dialog-replace] inside an
 * open dialog replaces that dialog the same way instead of stacking, once the new dialog loaded its form (ZRM-L3:
 * a failed load, or a submit in flight in the first dialog, keeps it; replaceEnclosing() of nowo-ui-remote-form-core.ts).
 * Remote form (2.28): an opener with [data-nowo-ui-dialog-src] AND [data-nowo-ui-dialog-form] runs the remote form
 * dialog of nowo-ui-remote-form-core.ts instead (form posted back with fetch, 422 re-rendered, 204 + X-Nowo-Redirect
 * followed; events nowo-ui:remote-form:loaded|invalid|saved|failed|closed on the dialog). Settings from the dialog:
 * data-nowo-ui-remote-form-loading / -error / -invalid / -follow-on-load-error, data-nowo-ui-dialog-backdrop-close,
 * and (2.33) -request-header / -redirect-header / -location-header. A 204 + X-Nowo-Dialog-Location answer loads the
 * next step into the same dialog (event nowo-ui:remote-form:step).
 * `window.nowoUiOpenRemoteForm(id, url, opener?)` opens one from script. 2.73: a remote form dialog whose page URL
 * carries a safe-listed reopen query (`nowo_ui_kit.remote_dialog.direct_get`) opens on load (reopenRemoteForms()).
 * Overlay (2.28): every dialog opened here registers with the overlay registry (nowo-ui-overlay.ts: `nowo:overlay-*`
 * events, html[data-nowo-overlay]) until it closes.
 * Stimulus runtime (2.70): a dialog claimed by the `remote-form-dialog` peer (data-nowo-ui-runtime-owner, set by the
 * peer when it connects; nowo-ui-runtime-owner.ts) is left to the peer — its openers, close buttons, backdrop and
 * `close` event — so this script can stay loaded next to the peers without handling a click twice. A second copy of
 * this script binds nothing.
 * Menus (2.3, partial `menu`): light dismiss for the native <details data-nowo-ui-menu> disclosures — a click outside
 * an open menu or Escape closes it (Escape returns focus to its <summary>). Without this script the menu still works
 * (it closes when its toggle is activated again).
 */

import { bindFocusReturn, handOverOpener, isFocusable, peekReplaced, rememberOpener, returnFocus, takeReplaced } from './nowo-ui-focus-return';
import { bindMotion, closeDialogWithEffect, finishClosing } from './nowo-ui-motion-core';
import { overlayRegistry, type OverlayHandle } from './nowo-ui-overlay';
import { isFragment, isPlainClick, openerTitle, parseFragment, remoteFormSettings, RemoteFormSession, sameOriginHref, sessionDrives } from './nowo-ui-remote-form-core';
import { reopenFromLocation, reopenOpener, reopenOpenerTitle, REOPEN_URL_ATTR } from './nowo-ui-remote-dialog-reopen';
import { markBound, ownedByStimulus } from './nowo-ui-runtime-owner';
import { announceScript } from './script-banner';

declare const __UI_KIT_BUILD_TIME__: string;

announceScript('ui-kit/dialog', typeof __UI_KIT_BUILD_TIME__ !== 'undefined' ? __UI_KIT_BUILD_TIME__ : undefined);

export { dialogHeaderSettings, remoteFormSettings } from './nowo-ui-remote-form-core';

declare global {
  interface Window {
    nowoUiOpenDialog?: (id: string | HTMLDialogElement | null, opener?: Element | null) => void;
    nowoUiCloseDialog?: (id: string | HTMLDialogElement | null) => void;
    nowoUiOpenRemoteForm?: (id: string | HTMLDialogElement | null, url: string, opener?: HTMLElement | null) => boolean;
  }
}

const DIALOG = 'dialog[data-nowo-ui-dialog]';
const MENU = 'details[data-nowo-ui-menu]';
const openers = new WeakMap<HTMLDialogElement, Element>();
/** Overlay handle of each dialog opened through this runtime (released on `close`). */
const overlays = new WeakMap<HTMLDialogElement, OverlayHandle>();
/** Remote form sessions, one per dialog. */
const sessions = new WeakMap<HTMLDialogElement, RemoteFormSession>();

export function resolveDialog(id: string | HTMLDialogElement | null): HTMLDialogElement | null {
  if (id === null) {
    return null;
  }
  if (typeof id === 'string') {
    const el = document.getElementById(id);
    return el instanceof HTMLDialogElement && el.matches(DIALOG) ? el : null;
  }
  return id;
}

export function openDialog(id: string | HTMLDialogElement | null, opener: Element | null = null): boolean {
  const dialog = resolveDialog(id);
  if (!dialog || typeof dialog.showModal !== 'function') {
    return false;
  }
  finishClosing(dialog);
  if (!dialog.open) {
    if (opener) {
      openers.set(dialog, opener);
    }
    rememberOpener(dialog, opener);
    dialog.showModal();
    trackOverlay(dialog);
    const autofocus = dialog.querySelector('[autofocus]');
    if (autofocus instanceof HTMLElement) {
      autofocus.focus();
    }
  }
  return true;
}

export function closeDialog(id: string | HTMLDialogElement | null): void {
  const dialog = resolveDialog(id);
  if (dialog && dialog.open && typeof dialog.close === 'function') {
    closeDialogWithEffect(dialog);
  }
}

/**
 * Opens `id` in place of the open dialog enclosing `opener`: the enclosing dialog closes without restoring focus and
 * its focus-return target is handed over to the new dialog (falls back to a plain open outside a dialog).
 */
export function replaceDialog(id: string | HTMLDialogElement | null, opener: Element): boolean {
  const next = resolveDialog(id);
  const current = opener.closest('dialog[open]');
  if (!next || !(current instanceof HTMLDialogElement) || current === next) {
    return openDialog(next, opener);
  }
  const handover = openers.get(current) ?? null;
  openers.delete(current);
  handOverOpener(current, next);
  closeDialog(current);
  return openDialog(next, handover);
}

/** Registers an open dialog with the overlay registry (once). */
function trackOverlay(dialog: HTMLDialogElement): void {
  if (!overlays.has(dialog) && !sessions.has(dialog)) {
    overlays.set(dialog, overlayRegistry().acquire(dialog, { kind: 'dialog', inertShell: false, closeOnBackdrop: dialog.hasAttribute('data-nowo-ui-dialog-backdrop-close') }));
  }
}

/** The remote form session of a dialog (created and bound on first use). */
export function remoteSession(dialog: HTMLDialogElement): RemoteFormSession {
  let session = sessions.get(dialog);
  if (!session) {
    const created = new RemoteFormSession(
      dialog,
      () => document.getElementById(`${dialog.id}-title`),
      () => dialog.querySelector<HTMLElement>('[data-nowo-ui-dialog-body]') ?? dialog.querySelector<HTMLElement>('.nowo-ui-dialog__body'),
      () => remoteFormSettings(dialog),
      (name, detail, cancelable = false) => dialog.dispatchEvent(new CustomEvent(`nowo-ui:remote-form:${name}`, { bubbles: true, cancelable, detail })),
      true,
      // 2.70 (ZAF-M1): inert while a Stimulus peer owns the dialog (no submit, close, cancel or backdrop handling).
      () => ownedByStimulus(dialog),
    );
    created.bind();
    sessions.set(dialog, created);
    session = created;
  }
  return session;
}

/** Opens `url` as a remote form in dialog `id`; false when it cannot (the caller follows the link instead). */
export function openRemoteForm(id: string | HTMLDialogElement | null, url: string, opener: HTMLElement | null = null): boolean {
  const dialog = resolveDialog(id);
  if (!dialog || ownedByStimulus(dialog)) {
    return false;
  }
  const title = opener ? openerTitle(opener, opener.getAttribute('data-nowo-ui-dialog-title') ?? undefined) : (document.getElementById(`${dialog.id}-title`)?.textContent ?? '');
  const session = remoteSession(dialog);
  const opened = session.open(url, opener, title);
  // 2.94: [data-nowo-ui-dialog-replace] inside another open dialog: that dialog closes once this one loaded (ZRM-L3).
  if (opened) {
    session.replaceOnLoad(opener);
  }
  return opened;
}

/**
 * 2.73: reopens the remote form dialogs of this page that the page URL asks for (direct-GET contract,
 * nowo-ui-remote-dialog-reopen.ts). A dialog a Stimulus peer drives or will drive (`data-remote-form-dialog-target`)
 * is left to the peer. A failed load shows the alert in the dialog instead of following the dialog URL (no bounce).
 */
export function reopenRemoteForms(root: ParentNode = document): void {
  for (const dialog of root.querySelectorAll<HTMLDialogElement>(`${DIALOG}[${REOPEN_URL_ATTR}]`)) {
    if (ownedByStimulus(dialog) || dialog.hasAttribute('data-remote-form-dialog-target')) {
      continue;
    }
    reopenFromLocation(dialog, (url) => {
      const opener = reopenOpener(dialog, url);
      const title = opener ? openerTitle(opener, reopenOpenerTitle(opener)) : (document.getElementById(`${dialog.id}-title`)?.textContent ?? '');
      return remoteSession(dialog).open(url, opener, title, { followOnLoadError: false });
    });
  }
}

/** Same-origin absolute http(s) URL of a dialog source, null for another origin or scheme, or an invalid URL. */
export function sameOriginUrl(src: string): string | null {
  return sameOriginHref(src);
}

/** Follows a URL (separate function so tests can observe it). */
export const navigation = {
  assign(url: string): void {
    window.location.assign(url);
  },
};

/**
 * Fetches `src` into the body of `dialog` (see the module comment). Resolves true when the content was inserted.
 */
export async function loadDialogContent(dialog: HTMLDialogElement, src: string, fallbackHref: string | null = null): Promise<boolean> {
  const url = sameOriginUrl(src);
  const body = dialog.querySelector('[data-nowo-ui-dialog-body]') ?? dialog.querySelector('.nowo-ui-dialog__body');
  if (!url || !body) {
    return false;
  }
  body.setAttribute('aria-busy', 'true');
  try {
    const response = await fetch(url, { credentials: 'same-origin', mode: 'same-origin', headers: { 'X-Requested-With': 'XMLHttpRequest', Accept: 'text/html' } });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const text = await response.text();
    if (text !== '' && !isFragment(response.headers.get('content-type'), text)) {
      throw new Error('Not an HTML fragment');
    }
    body.replaceChildren(parseFragment(text));
    body.removeAttribute('aria-busy');
    dialog.dispatchEvent(new CustomEvent('nowo-ui:dialog-loaded', { bubbles: true, detail: { url } }));
    return true;
  } catch {
    body.removeAttribute('aria-busy');
    if (fallbackHref) {
      closeDialog(dialog);
      navigation.assign(fallbackHref);
    }
    return false;
  }
}

/**
 * Returns focus to the element that opened the dialog (native `close` event): the opener, else (2.52.2) the menu item
 * that invoked it or that menu's toggle — never a hidden element.
 */
export function restoreFocus(dialog: HTMLDialogElement): void {
  const opener = openers.get(dialog);
  openers.delete(dialog);
  // 2.94: a replaced dialog handed its focus return over, its own opener is no fallback. ZRM-I1: a dialog a remote
  // form session drives consumes the mark in the session's close (after this capture listener): only peek then.
  const replaced = sessionDrives(dialog) ? peekReplaced(dialog) : takeReplaced(dialog);
  if (returnFocus(dialog) || replaced) {
    return;
  }
  if (isFocusable(opener)) {
    opener.focus();
  }
}

/** Whether a click (client coordinates) falls outside the dialog box, i.e. on the backdrop. */
export function isBackdropClick(dialog: HTMLDialogElement, x: number, y: number): boolean {
  const rect = dialog.getBoundingClientRect();
  if (rect.width === 0 && rect.height === 0) {
    return false;
  }
  return x < rect.left || x > rect.right || y < rect.top || y > rect.bottom;
}

/**
 * Closes every open menu that does not contain `inside` (all of them when null); returns the closed menus.
 */
export function closeMenus(inside: Element | null = null): HTMLDetailsElement[] {
  const closed: HTMLDetailsElement[] = [];
  document.querySelectorAll<HTMLDetailsElement>(`${MENU}[open]`).forEach((menu) => {
    if (inside === null || !menu.contains(inside)) {
      menu.removeAttribute('open');
      closed.push(menu);
    }
  });
  return closed;
}

function onDocumentKeydown(event: KeyboardEvent): void {
  if (event.key !== 'Escape') {
    return;
  }
  const closed = closeMenus();
  const active = document.activeElement;
  const summary = closed.find((menu) => active instanceof Element && menu.contains(active))?.querySelector('summary');
  if (summary instanceof HTMLElement) {
    summary.focus();
  }
}

function onDocumentClick(event: MouseEvent): void {
  const target = event.target;
  if (!(target instanceof Element)) {
    return;
  }
  closeMenus(target);

  const openBtn = target.closest('[data-nowo-ui-dialog-open]');
  // 2.70: a dialog claimed by a Stimulus peer (remote-form-dialog) is opened and closed by the peer only.
  if (openBtn && ownedByStimulus(resolveDialog(openBtn.getAttribute('data-nowo-ui-dialog-open')))) {
    return;
  }
  if (openBtn && openBtn.hasAttribute('data-nowo-ui-dialog-form') && openBtn.hasAttribute('data-nowo-ui-dialog-src')) {
    if (isPlainClick(event) && openBtn instanceof HTMLElement && openRemoteForm(openBtn.getAttribute('data-nowo-ui-dialog-open'), openBtn.getAttribute('data-nowo-ui-dialog-src') ?? '', openBtn)) {
      event.preventDefault();
    }
    return;
  }
  if (openBtn) {
    const targetId = openBtn.getAttribute('data-nowo-ui-dialog-open');
    const opened = openBtn.hasAttribute('data-nowo-ui-dialog-replace') ? replaceDialog(targetId, openBtn) : openDialog(targetId, openBtn);
    const src = openBtn.getAttribute('data-nowo-ui-dialog-src');
    const dialog = resolveDialog(targetId);
    if (opened && src && dialog) {
      void loadDialogContent(dialog, src, openBtn.getAttribute('href'));
    }
    if (opened) {
      event.preventDefault();
    }
    return;
  }

  const closeBtn = target.closest('[data-nowo-ui-dialog-close]');
  if (closeBtn) {
    const targetId = closeBtn.getAttribute('data-nowo-ui-dialog-close');
    const dialog = targetId ? resolveDialog(targetId) : closeBtn.closest(DIALOG);
    if (dialog instanceof HTMLDialogElement && !ownedByStimulus(dialog)) {
      event.preventDefault();
      closeDialog(dialog);
    }
    return;
  }

  if (target instanceof HTMLDialogElement && target.matches(DIALOG) && !ownedByStimulus(target) && target.hasAttribute('data-nowo-ui-dialog-backdrop-close') && isBackdropClick(target, event.clientX, event.clientY)) {
    closeDialog(target);
  }
}

function onDialogClose(event: Event): void {
  const target = event.target;
  if (target instanceof HTMLDialogElement && target.matches(DIALOG) && !ownedByStimulus(target)) {
    restoreFocus(target);
    overlays.get(target)?.release();
    overlays.delete(target);
  }
}

let dialogBound = false;

export function bindNowoUiDialog(): void {
  if (dialogBound) {
    return;
  }
  dialogBound = true;
  // 2.70: a second copy of this script (another bundle's) binds nothing more.
  if (!markBound('dialog')) {
    return;
  }
  bindMotion();
  bindFocusReturn();
  document.addEventListener('click', onDocumentClick);
  document.addEventListener('keydown', onDocumentKeydown);
  // `close` does not bubble: listen in the capture phase.
  document.addEventListener('close', onDialogClose, true);
  window.nowoUiOpenDialog = openDialog;
  window.nowoUiCloseDialog = closeDialog;
  window.nowoUiOpenRemoteForm = openRemoteForm;
  // 2.73: a dialog the page URL asks for (direct-GET contract) opens once the document is parsed.
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => reopenRemoteForms(), { once: true });
  } else {
    reopenRemoteForms();
  }
}

bindNowoUiDialog();
