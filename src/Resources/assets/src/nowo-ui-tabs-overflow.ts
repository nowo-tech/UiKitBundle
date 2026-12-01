/**
 * Tab overflow buttons (`js/nowo-ui-tabs-overflow.js`, 2.80; opt-in: `nowo_ui_kit.theme.tabs_overflow: scroll_buttons`
 * appends it to the `scripts` partial, or add `tabs-overflow` to `script_names` when only some `tabs` partials pass
 * `overflow: 'scroll_buttons'`).
 *
 * The partial renders `[data-nowo-ui-tabs-overflow]` around the tab <nav> (`[data-nowo-ui-tabs-overflow-strip]`, one row
 * that scrolls sideways, scrollbar hidden) and two chevron buttons, `hidden`, that overlay its edges
 * (`[data-nowo-ui-tabs-overflow-button="start|end"]`, logical sides: mirrored in RTL). This script:
 *
 * - shows a button only while tabs are hidden on its side, and marks the root with `data-nowo-ui-tabs-overflow-start`
 *   / `-end` (the edge fades of browsers without scroll-driven animations; `-ready` once synced);
 * - click (or Enter / Space on the focused button) pages by about one visible width toward its side, smoothly, or
 *   with a jump under reduced motion (`prefers-reduced-motion: reduce` or `data-motion="reduce"` on <html> / <body>,
 *   unless `data-motion="full"`);
 * - hovering a button with a mouse scrolls continuously toward its side (not under reduced motion, not for touch or
 *   pen; it starts on a real mouse movement over the button, never on a button that reappears under a resting pointer);
 *   it stops when the pointer leaves, on press, at the end (where the button hides), when the window loses focus or
 *   the page is hidden. A focused button that
 *   hides gives the focus to the edge tab on its side (never lost to <body>);
 * - a focused tab is scrolled into view on the next frame, instantly (WebKit's own focus reveal would cancel a smooth
 *   scroll), clear of the button or the fade on each side (the wider of the two), and the current tab (`aria-current`, the active class)
 *   is scrolled into view, without motion, when a strip is first seen;
 * - re-syncs on scroll, on resize (one `ResizeObserver` for the strips and their tabs, tabs added later included), and
 *   on DOM changes: a `MutationObserver` adopts strips added later (Turbo visits, morphs), re-measures a row whose
 *   tabs, labels or button `hidden` state change, and releases rows removed from the document.
 *
 * Delegated listeners on the document; no inline styles in the markup, no inline handlers (CSP). State lives in
 * WeakMaps / the DOM only (nothing per request on the server side).
 */

import { reducedMotion } from './nowo-ui-motion-core';
import { announceScript } from './script-banner';

/** Reduced-motion check shared with `nowo-ui-edge-tabs.js` (`nowo-ui-motion-core`), re-exported for the tests. */
export { reducedMotion };

declare const __UI_KIT_BUILD_TIME__: string;

announceScript('ui-kit/tabs-overflow', typeof __UI_KIT_BUILD_TIME__ !== 'undefined' ? __UI_KIT_BUILD_TIME__ : undefined);

export const ROOT = '[data-nowo-ui-tabs-overflow]';
export const STRIP = '[data-nowo-ui-tabs-overflow-strip]';
export const BUTTON = '[data-nowo-ui-tabs-overflow-button]';
export const ITEM = '.nowo-ui-tabs__item, a, [role="tab"]';
export const CURRENT = '[aria-current="page"], [aria-selected="true"], .nowo-ui-tabs__item--active, .active, .is-active';
export const READY = 'data-nowo-ui-tabs-overflow-ready';
export const MORE_START = 'data-nowo-ui-tabs-overflow-start';
export const MORE_END = 'data-nowo-ui-tabs-overflow-end';
/** Continuous hover scroll speed, px per ms (≈ 480 px/s). */
export const HOVER_SPEED = 0.48;
/** Share of the visible width a click pages by. */
export const PAGE_RATIO = 0.85;
/** Sub-pixel tolerance at the ends. */
const EPSILON = 1;

export type Side = 'start' | 'end';

interface Edges {
  start: boolean;
  end: boolean;
}

/** Right-to-left inline direction of a strip (nearest `dir`, else the computed direction). */
export function isRtl(el: Element): boolean {
  const dir = el.closest('[dir]')?.getAttribute('dir')?.toLowerCase();
  if ('rtl' === dir || 'ltr' === dir) {
    return 'rtl' === dir;
  }

  return 'rtl' === window.getComputedStyle(el).direction;
}

export function stripOf(root: Element): HTMLElement | null {
  return root.querySelector<HTMLElement>(STRIP);
}

export function buttonOf(root: Element, side: Side): HTMLElement | null {
  return root.querySelector<HTMLElement>(`${BUTTON}[data-nowo-ui-tabs-overflow-button="${side}"]`);
}

/** The tabs of a strip, in document order. */
export function itemsOf(strip: HTMLElement): HTMLElement[] {
  return [...strip.children].filter((el): el is HTMLElement => el instanceof HTMLElement && el.matches(ITEM));
}

/**
 * Which logical sides have hidden tabs. `scrollLeft` is physical: 0 … max in LTR, -max … 0 in RTL (the standard model
 * every current engine uses), so "content hidden on the left" is `scrollLeft > min` and on the right `scrollLeft < max`.
 */
export function edges(strip: HTMLElement): Edges {
  const range = Math.max(0, strip.scrollWidth - strip.clientWidth);
  if (range <= EPSILON) {
    return { start: false, end: false };
  }
  const rtl = isRtl(strip);
  const min = rtl ? -range : 0;
  const max = rtl ? 0 : range;
  const left = strip.scrollLeft - min > EPSILON;
  const right = max - strip.scrollLeft > EPSILON;

  return rtl ? { start: right, end: left } : { start: left, end: right };
}

/** Physical sign of a logical side: +1 scrolls the content toward the right edge of the viewport (scrollLeft grows). */
export function sign(strip: HTMLElement, side: Side): number {
  const forward = isRtl(strip) ? -1 : 1;

  return 'end' === side ? forward : -forward;
}

function scrollByX(strip: HTMLElement, delta: number, smooth: boolean): void {
  if (0 === delta) {
    return;
  }
  if (typeof strip.scrollBy === 'function') {
    strip.scrollBy({ left: delta, behavior: smooth ? 'smooth' : 'auto' });

    return;
  }
  strip.scrollLeft += delta;
}

/** Edge fade width of a strip in px (`--nowo-tabs-fade-size`, registered as a <length>, so computed in px). */
export function fadeSize(strip: Element): number {
  const value = Number.parseFloat(window.getComputedStyle(strip).getPropertyValue('--nowo-tabs-fade-size'));

  return Number.isFinite(value) ? value : 0;
}

/**
 * What covers a side of the strip while tabs are hidden there (0 when its button is hidden): the button overlay or
 * the edge fade, whichever is wider (the CSS `scroll-padding-inline` uses the same max). A revealed tab stops clear of it.
 */
function inset(root: Element, strip: Element, side: Side): number {
  const button = buttonOf(root, side);
  if (!button || button.hidden) {
    return 0;
  }

  return Math.max(button.getBoundingClientRect().width, fadeSize(strip));
}

/**
 * Scrolls a tab of the strip into view, clear of the buttons, moving only the strip (never the page, unlike
 * `scrollIntoView()` without `container`). Returns the physical delta applied.
 */
export function reveal(root: Element, strip: HTMLElement, item: HTMLElement, smooth: boolean): number {
  const box = strip.getBoundingClientRect();
  const rect = item.getBoundingClientRect();
  const rtl = isRtl(strip);
  const leftInset = inset(root, strip, rtl ? 'end' : 'start');
  const rightInset = inset(root, strip, rtl ? 'start' : 'end');
  let delta = 0;
  if (rect.left < box.left + leftInset) {
    delta = rect.left - (box.left + leftInset);
  } else if (rect.right > box.right - rightInset) {
    delta = Math.min(rect.right - (box.right - rightInset), rect.left - (box.left + leftInset));
  }
  scrollByX(strip, delta, smooth);

  return delta;
}

/** The edge tab on a side: first (start) or last (end) in logical order. */
function edgeItem(strip: HTMLElement, side: Side): HTMLElement | undefined {
  const items = itemsOf(strip);

  return 'start' === side ? items[0] : items[items.length - 1];
}

/** Applies the edge state of one root: buttons, root markers; a focused button that hides hands the focus on. */
export function sync(root: HTMLElement): Edges {
  const strip = stripOf(root);
  const state = strip ? edges(strip) : { start: false, end: false };
  (['start', 'end'] as const).forEach((side) => {
    const on = state[side];
    root.toggleAttribute('start' === side ? MORE_START : MORE_END, on);
    const button = buttonOf(root, side);
    if (!button || button.hidden === !on) {
      return;
    }
    const hadFocus = document.activeElement === button;
    button.hidden = !on;
    if (!on) {
      stopHover(button);
      if (hadFocus && strip) {
        edgeItem(strip, side)?.focus({ preventScroll: true });
      }
    }
  });
  root.toggleAttribute(READY, true);

  return state;
}

const pending = new Set<HTMLElement>();
let frame = 0;

/** rAF-throttled sync of the roots that changed. */
export function schedule(root: HTMLElement): void {
  pending.add(root);
  if (0 !== frame) {
    return;
  }
  frame = requestAnimationFrame(() => {
    frame = 0;
    const roots = [...pending];
    pending.clear();
    roots.filter((r) => r.isConnected).forEach(sync);
  });
}

/** Pages one visible width toward a side (a jump under reduced motion). Returns the physical delta. */
export function page(root: HTMLElement, side: Side): number {
  const strip = stripOf(root);
  if (!strip) {
    return 0;
  }
  const delta = sign(strip, side) * Math.max(1, Math.round(strip.clientWidth * PAGE_RATIO));
  scrollByX(strip, delta, !reducedMotion());
  schedule(root);

  return delta;
}

interface Hover {
  side: Side;
  root: HTMLElement;
  last: number;
  raf: number;
}

const hovers = new WeakMap<HTMLElement, Hover>();

/** One frame of the continuous hover scroll; stops at the end of the strip. */
export function hoverStep(button: HTMLElement, now: number): void {
  const hover = hovers.get(button);
  if (!hover) {
    return;
  }
  const strip = stripOf(hover.root);
  if (!strip || !button.isConnected || button.hidden || !edges(strip)[hover.side]) {
    stopHover(button);
    if (strip) {
      sync(hover.root);
    }

    return;
  }
  const elapsed = Math.min(64, Math.max(0, now - hover.last));
  hover.last = now;
  strip.scrollLeft += sign(strip, hover.side) * Math.max(1, elapsed * HOVER_SPEED);
  if (!edges(strip)[hover.side]) {
    stopHover(button);
    sync(hover.root);

    return;
  }
  hover.raf = requestAnimationFrame((t) => hoverStep(button, t));
}

export function startHover(button: HTMLElement): boolean {
  const root = button.closest<HTMLElement>(ROOT);
  const side = button.getAttribute('data-nowo-ui-tabs-overflow-button');
  if (!root || ('start' !== side && 'end' !== side) || reducedMotion() || hovers.has(button)) {
    return false;
  }
  const hover: Hover = { side, root, last: performance.now(), raf: 0 };
  hovers.set(button, hover);
  hover.raf = requestAnimationFrame((t) => hoverStep(button, t));

  return true;
}

export function stopHover(button: HTMLElement): void {
  const hover = hovers.get(button);
  if (!hover) {
    return;
  }
  cancelAnimationFrame(hover.raf);
  hovers.delete(button);
}

export function isHovering(button: HTMLElement): boolean {
  return hovers.has(button);
}

const elementOf = (target: EventTarget | null): Element | null => (target instanceof Element ? target : null);

function buttonFrom(target: EventTarget | null): HTMLElement | null {
  const el = elementOf(target);

  return el ? el.closest<HTMLElement>(`${ROOT} ${BUTTON}`) : null;
}

function onClick(event: MouseEvent): void {
  const button = buttonFrom(event.target);
  const root = button?.closest<HTMLElement>(ROOT);
  const side = button?.getAttribute('data-nowo-ui-tabs-overflow-button');
  if (!button || !root || ('start' !== side && 'end' !== side)) {
    return;
  }
  event.preventDefault();
  stopHover(button);
  page(root, side);
}

/**
 * Hover starts on a real mouse movement over a button, not on `pointerenter`: a button that reappears under a resting
 * pointer (after a keyboard page or a smooth scroll) gets a synthetic enter from the browser, and must not start
 * scrolling the row back by itself.
 */
function onPointerMove(event: PointerEvent): void {
  if ('mouse' !== event.pointerType || (0 === event.movementX && 0 === event.movementY)) {
    return;
  }
  // The chevron icon (or anything a host puts in the button) counts as the button.
  const button = buttonFrom(event.target);
  if (button) {
    startHover(button);
  }
}

/**
 * Press / cancel anywhere in a button stops its hover scroll. `pointerleave` fires on each element the pointer leaves,
 * so only the button's own leave stops it (moving from the icon onto the button's padding does not).
 */
function onPointerStop(event: PointerEvent): void {
  const el = elementOf(event.target);
  const button = 'pointerleave' === event.type ? (el?.matches(`${ROOT} ${BUTTON}`) ? (el as HTMLElement) : null) : buttonFrom(event.target);
  if (button) {
    stopHover(button);
  }
}

function onScroll(event: Event): void {
  const el = elementOf(event.target);
  if (el?.matches(STRIP)) {
    const root = el.closest<HTMLElement>(ROOT);
    if (root) {
      schedule(root);
    }
  }
}

function onFocusIn(event: FocusEvent): void {
  const el = elementOf(event.target);
  const strip = el?.parentElement;
  if (!el || !strip || !strip.matches(STRIP) || !(el instanceof HTMLElement)) {
    return;
  }
  const root = strip.closest<HTMLElement>(ROOT);
  if (root) {
    // WebKit runs its own focus reveal after `focusin` and cancels a smooth scroll started here: reveal on the next
    // frame, instantly (a focus move is a jump in every engine anyway).
    requestAnimationFrame(() => {
      if (root.isConnected && el.isConnected && document.activeElement === el) {
        reveal(root, strip, el, false);
        schedule(root);
      }
    });
  }
}

const adopted = new WeakSet<HTMLElement>();
/** Strips and tabs the ResizeObserver already watches (tabs added later are observed on the next adoption). */
const observed = new WeakSet<Element>();
let resizer: ResizeObserver | null = null;

function onResize(entries: ResizeObserverEntry[]): void {
  entries.forEach((entry) => {
    const root = entry.target.closest<HTMLElement>(ROOT);
    if (!root || !root.isConnected) {
      resizer?.unobserve(entry.target);
      observed.delete(entry.target);

      return;
    }
    schedule(root);
  });
}

/** Observes the sizes of a strip and of its tabs that are not observed yet. */
function observeSizes(strip: HTMLElement): void {
  if (null === resizer && typeof ResizeObserver !== 'undefined') {
    resizer = new ResizeObserver(onResize);
  }
  const observer = resizer;
  if (!observer) {
    return;
  }
  [strip, ...itemsOf(strip)].filter((el) => !observed.has(el)).forEach((el) => {
    observed.add(el);
    observer.observe(el);
  });
}

/** First sight of a root: observe its sizes, show the current tab (no motion), sync. Later calls observe new tabs. */
export function adopt(root: HTMLElement): void {
  const strip = stripOf(root);
  if (!strip) {
    return;
  }
  observeSizes(strip);
  if (!adopted.has(root)) {
    adopted.add(root);
    sync(root);
    const current = itemsOf(strip).find((item) => item.matches(CURRENT));
    if (current) {
      reveal(root, strip, current, false);
    }
  }
  sync(root);
}

/** A root that left the document: stop its hover scroll and its size observation (a root put back is adopted again). */
export function release(root: HTMLElement): void {
  if (root.isConnected) {
    return;
  }
  adopted.delete(root);
  root.querySelectorAll<HTMLElement>(BUTTON).forEach(stopHover);
  const strip = stripOf(root);
  if (strip) {
    [strip, ...itemsOf(strip)].forEach((el) => {
      observed.delete(el);
      resizer?.unobserve(el);
    });
  }
}

export function adoptAll(scope: ParentNode = document): void {
  if (scope instanceof HTMLElement && scope.matches(ROOT)) {
    adopt(scope);
  }
  scope.querySelectorAll<HTMLElement>(ROOT).forEach(adopt);
}

/** The row a mutation target sits in (a text node counts through its parent); never searches below the target. */
function rootAround(node: Node): HTMLElement | null {
  const el = node instanceof Element ? node : node.parentElement;

  return el?.closest<HTMLElement>(ROOT) ?? null;
}

/** The rows an added element is or holds. */
function rootsIn(node: Node): HTMLElement[] {
  if (!(node instanceof Element)) {
    return [];
  }

  return [...(node.matches(ROOT) ? [node as HTMLElement] : []), ...node.querySelectorAll<HTMLElement>(ROOT)];
}

/**
 * DOM changes: rows added later are adopted; a change inside a row (tabs added or removed, a relabelled tab, a morph that
 * writes `hidden` back on a button) observes its new tabs and re-measures it on the next frame (rAF-throttled: churn
 * elsewhere on the page never syncs a row, churn inside one syncs it once per frame); rows removed are released.
 */
function onMutations(records: MutationRecord[]): void {
  const touched = new Set<HTMLElement>();
  records.forEach((record) => {
    const around = rootAround(record.target);
    if (around) {
      touched.add(around);
    }
    record.addedNodes.forEach((node) => rootsIn(node).forEach((root) => touched.add(root)));
    record.removedNodes.forEach((node) => rootsIn(node).forEach(release));
  });
  touched.forEach((root) => {
    if (!root.isConnected) {
      return;
    }
    if (adopted.has(root)) {
      const strip = stripOf(root);
      if (strip) {
        observeSizes(strip);
      }
      schedule(root);
    } else {
      adopt(root);
    }
  });
}

/** Ends every running hover scroll (Turbo snapshot, page hide, window blur, hidden tab). */
export function stopAll(): void {
  document.querySelectorAll<HTMLElement>(`${ROOT} ${BUTTON}`).forEach(stopHover);
}

function onVisibilityChange(): void {
  if (document.hidden) {
    stopAll();
  }
}

let bound = false;

export function bindNowoUiTabsOverflow(): void {
  if (!bound) {
    bound = true;
    document.addEventListener('click', onClick);
    document.addEventListener('pointermove', onPointerMove as EventListener, true);
    document.addEventListener('pointerleave', onPointerStop as EventListener, true);
    document.addEventListener('pointerdown', onPointerStop as EventListener, true);
    document.addEventListener('pointercancel', onPointerStop as EventListener, true);
    document.addEventListener('scroll', onScroll, true);
    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('turbo:before-cache', stopAll);
    window.addEventListener('pagehide', stopAll);
    window.addEventListener('blur', stopAll);
    document.addEventListener('visibilitychange', onVisibilityChange);
    if (typeof MutationObserver !== 'undefined') {
      new MutationObserver(onMutations).observe(document.documentElement, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: ['hidden'],
      });
    }
  }
  adoptAll();
}

const BOUND_KEY = Symbol.for('nowo-ui.tabs-overflow.bound');
if (typeof document !== 'undefined' && !(window as unknown as Record<symbol, unknown>)[BOUND_KEY]) {
  (window as unknown as Record<symbol, unknown>)[BOUND_KEY] = true;
  if ('loading' === document.readyState) {
    document.addEventListener('DOMContentLoaded', bindNowoUiTabsOverflow, { once: true });
  } else {
    bindNowoUiTabsOverflow();
  }
}
