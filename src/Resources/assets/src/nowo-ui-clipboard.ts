/**
 * Clipboard copy via [data-nowo-ui-clipboard] (or [data-nowo-ui-clipboard-copy]).
 * Text: data-nowo-ui-clipboard-text
 * URL body: data-nowo-ui-clipboard-url (fetch same-origin, then copy)
 * Flash label: data-nowo-ui-clipboard-label / data-nowo-ui-clipboard-done-label
 * 2.61: element text: data-nowo-ui-clipboard-target (the id of an element whose textContent is copied, e.g. the
 * <code> of the `code_block` partial); controls with data-nowo-ui-clipboard-reveal are rendered `hidden` (they can
 * do nothing without this script) and shown once it runs.
 * 2.94 (copied state): while the "copied" label lasts (same timer) the flashed button carries `data-copied` and
 * `data-copied-label` (its done label, the tooltip of icon-only buttons with `.nowo-ui-copy__icon`); a failed copy sets
 * `data-copy-failed` for the same time instead, with the failed text as `data-copied-label` and as the button's label
 * (announced the way "copied" is): the button's `data-nowo-ui-clipboard-failed-label`, else the translated
 * `clipboard.copy_failed` the `scripts` partial prints on this runtime's <script> (same attribute), else
 * "Could not copy". A new click restarts the timer. When the flash ends the button gets back exactly the texts, title
 * and aria-label it had before its first flash (ZRM-L4: an absent aria-label stays absent); `data-nowo-ui-clipboard-label`
 * is no longer needed for that.
 */

import { setButtonLabel } from './nowo-ui-button-label';
import { announceScript } from './script-banner';

declare const __UI_KIT_BUILD_TIME__: string;

announceScript('ui-kit/clipboard', typeof __UI_KIT_BUILD_TIME__ !== 'undefined' ? __UI_KIT_BUILD_TIME__ : undefined);

declare global {
  interface Window {
    nowoUiCopyText?: (value: string, flashTarget?: HTMLElement | null) => Promise<boolean>;
  }
}

const FLASH_MS = 1600;

function fallbackCopy(value: string): void {
  const area = document.createElement('textarea');
  area.value = value;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.left = '-9999px';
  document.body.appendChild(area);
  area.select();
  // 2.61 (audit XJ-8): a refused copy (execCommand returns false) is a failure, not a silent success.
  const copied = document.execCommand('copy');
  area.remove();
  if (!copied) {
    throw new Error('copy refused');
  }
}

const STATE_ATTRS = ['data-copied', 'data-copy-failed', 'data-copied-label'];

function clearState(target: HTMLElement): void {
  STATE_ATTRS.forEach((name) => target.removeAttribute(name));
}

/** ZRM-L4: the button as it was before its first flash (its nodes and texts, title and aria-label, null = absent). */
type Original = { children: Array<[Element, ChildNode[]]>; texts: Array<[Text, string]>; title: string | null; aria: string | null };
const originals = new WeakMap<HTMLElement, Original>();

function remember(target: HTMLElement): void {
  if (originals.has(target)) {
    return;
  }
  const children: Array<[Element, ChildNode[]]> = [[target, Array.from(target.childNodes)]];
  const texts: Array<[Text, string]> = [];
  const walker = document.createTreeWalker(target, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node instanceof Text) {
      texts.push([node, node.data]);
    } else if (node instanceof Element) {
      children.push([node, Array.from(node.childNodes)]);
    }
  }
  originals.set(target, { children, texts, title: target.getAttribute('title'), aria: target.getAttribute('aria-label') });
}

function setOrRemove(target: HTMLElement, name: string, value: string | null): void {
  if (value === null) {
    target.removeAttribute(name);
  } else {
    target.setAttribute(name, value);
  }
}

/** ZRM-L4: puts back exactly what the button had before its first flash (an absent aria-label stays absent). */
function restore(target: HTMLElement): void {
  const original = originals.get(target);
  originals.delete(target);
  if (!original) {
    return;
  }
  original.children.forEach(([element, nodes]) => {
    if (element === target || target.contains(element)) {
      element.replaceChildren(...nodes);
    }
  });
  original.texts.forEach(([text, data]) => {
    text.data = data;
  });
  setOrRemove(target, 'title', original.title);
  setOrRemove(target, 'aria-label', original.aria);
}

/** Restarts the flash timer of `target`; the button comes back as it was before the first flash when it ends. */
function restartTimer(target: HTMLElement): void {
  const prev = target.getAttribute('data-nowo-ui-clipboard-flash-timer');
  if (prev) {
    window.clearTimeout(Number.parseInt(prev, 10));
  }
  const id = window.setTimeout(() => {
    restore(target);
    clearState(target);
    target.removeAttribute('data-nowo-ui-clipboard-flash-timer');
  }, FLASH_MS);
  target.setAttribute('data-nowo-ui-clipboard-flash-timer', String(id));
}

/** Shows `text` as the button's label and accessible name for the flash time. */
function flash(target: HTMLElement, text: string, state: 'data-copied' | 'data-copy-failed'): void {
  remember(target);
  clearState(target);
  setButtonLabel(target, text);
  target.setAttribute('aria-label', text);
  target.setAttribute(state, '');
  target.setAttribute('data-copied-label', text);
  restartTimer(target);
}

function flashDone(target: HTMLElement, doneLabel: string): void {
  flash(target, doneLabel, 'data-copied');
}

/** 2.94: the failed text — the button's override, else the translated text on this runtime's <script>, else English. */
export const FAILED_LABEL_ATTR = 'data-nowo-ui-clipboard-failed-label';
export const DEFAULT_FAILED_LABEL = 'Could not copy';

function failedLabel(target: HTMLElement): string {
  const own = target.getAttribute(FAILED_LABEL_ATTR);
  if (own !== null && own.trim() !== '') {
    return own;
  }
  const script = document.querySelector<HTMLScriptElement>(`script[${FAILED_LABEL_ATTR}]`);
  const page = script?.getAttribute(FAILED_LABEL_ATTR) ?? '';
  return page.trim() !== '' ? page : DEFAULT_FAILED_LABEL;
}

/** 2.94: a failed copy — `data-copy-failed` and the failed text (tooltip and label) for the flash time. */
function flashFailed(target: HTMLElement): void {
  flash(target, failedLabel(target), 'data-copy-failed');
}

export async function copyText(value: string, flashTarget: HTMLElement | null = null, trim = true): Promise<boolean> {
  // 2.61 (audit XJ-4): an element's text (data-nowo-ui-clipboard-target, e.g. code) is copied as it is, not trimmed.
  const trimmed = trim ? value.trim() : value;
  if (trimmed.trim() === '') {
    return false;
  }
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(trimmed);
    } else {
      fallbackCopy(trimmed);
    }
    if (flashTarget) {
      flashDone(flashTarget, flashTarget.getAttribute('data-nowo-ui-clipboard-done-label') ?? 'Copied');
    }
    return true;
  } catch {
    try {
      fallbackCopy(trimmed);
      if (flashTarget) {
        flashDone(flashTarget, flashTarget.getAttribute('data-nowo-ui-clipboard-done-label') ?? 'Copied');
      }
      return true;
    } catch {
      if (flashTarget) {
        flashFailed(flashTarget);
      }
      return false;
    }
  }
}

/** `url` is the trimmed, non-empty `data-nowo-ui-clipboard-url` (checked by the click handler). */
async function copyFromUrl(trimmed: string, flashTarget: HTMLElement | null): Promise<void> {
  try {
    const response = await fetch(trimmed, {
      headers: { Accept: 'text/markdown, application/json, text/plain' },
      credentials: 'same-origin',
    });
    if (!response.ok) {
      return;
    }
    const body = (await response.text()).trim();
    if (body === '') {
      return;
    }
    await copyText(body, flashTarget);
  } catch {
    // Ignore network / clipboard failures.
  }
}

function resolveHost(el: Element): HTMLElement | null {
  const host = el.closest('[data-nowo-ui-clipboard], [data-nowo-ui-clipboard-copy]');
  return host instanceof HTMLElement ? host : null;
}

function onDocumentClick(event: MouseEvent): void {
  const target = event.target;
  if (!(target instanceof Element)) {
    return;
  }
  const host = resolveHost(target);
  if (!host) {
    return;
  }

  event.preventDefault();
  event.stopPropagation();

  const copyBtn = target.closest('[data-nowo-ui-clipboard-copy]');
  const flashTarget = copyBtn instanceof HTMLElement ? copyBtn : host;
  const targetId = host.getAttribute('data-nowo-ui-clipboard-target') ?? '';
  const text = targetId !== '' ? (document.getElementById(targetId)?.textContent ?? '') : (host.getAttribute('data-nowo-ui-clipboard-text') ?? '');
  const url = host.getAttribute('data-nowo-ui-clipboard-url') ?? '';

  if (text.trim() !== '') {
    void copyText(text, flashTarget, targetId === '');
    return;
  }
  if (url.trim() !== '') {
    void copyFromUrl(url.trim(), flashTarget);
  }
}

let clipboardBound = false;

/** Shows the copy controls that wait for this script (idempotent). */
export function revealClipboardControls(root: ParentNode = document): void {
  root.querySelectorAll<HTMLElement>('[data-nowo-ui-clipboard-reveal][hidden]').forEach((el) => {
    el.hidden = false;
  });
}

export function bindNowoUiClipboard(): void {
  revealClipboardControls();
  if (clipboardBound) {
    return;
  }
  clipboardBound = true;
  document.addEventListener('click', onDocumentClick);
  window.nowoUiCopyText = copyText;
}

bindNowoUiClipboard();
