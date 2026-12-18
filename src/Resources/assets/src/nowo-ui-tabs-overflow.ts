/**
 * 2.85: this runtime also drives the priority+ rows of `overflow: 'more'` (see `nowo-ui-tabs-more.ts`).
 *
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
 * - click (or Enter / Space on the focused button) pages toward its side by whole tabs (2.83: the next tab that is cut
 *   or hidden there becomes the first visible one, right after the opposite chevron; about one visible width when no
 *   tab can be measured), smoothly, or with a jump under reduced motion (`prefers-reduced-motion: reduce` or `data-motion="reduce"` on <html> / <body>,
 *   unless `data-motion="full"`);
 * - hovering a button with a mouse scrolls continuously toward its side (not under reduced motion, not for touch or
 *   pen; it starts on a real mouse movement over the button, never on a button that reappears under a resting pointer);
 *   it stops when the pointer leaves, on press, at the end (where the button hides), when the window loses focus or
 *   the page is hidden. A focused button that
 *   hides gives the focus to the edge tab on its side (never lost to <body>);
 * - a focused tab is scrolled into view on the next frame, instantly (WebKit's own focus reveal would cancel a smooth
 *   scroll), clear of the button or the fade on each side (the wider of the two), and the current tab (`aria-current`, the active class)
 *   is scrolled into view, without motion, when a strip is first seen (2.83: then nudged to a tab boundary, so the first
 *   visible tab starts right after the start chevron instead of leaving half a label under it; the CSS adds
 *   `scroll-snap-type: x proximity` for the swipes; 2.84.1: the empty tail that alignment may leave after the last tab is
 *   set from the range without it, never wider than the tabs' own overflow, and dropped once the row fits or overflows
 *   by less than it);
 * - 2.88: `data-nowo-ui-tabs-overflow-step="tab"` on the root (`theme.tabs_overflow_step: tab`, partial option
 *   `overflow_step`) steps tab by tab instead: each click (or Enter / Space) reveals only the next tab that is hidden or
 *   cut on that side, clear of the chevron, and the row rests on a tab start (its snap points); the scroll is the
 *   browser's native smooth scroll (`scrollTo` with `behavior: 'smooth'`), a jump under reduced motion. Every press
 *   (primary pointer down, Enter or Space down) steps once at once, the same for the three; held, it keeps stepping
 *   after a short delay, from the destination of the step still in flight; it stops on release, cancel, focus loss,
 *   window blur, page hide or the end of the row. The click the release produces is swallowed (never one step too
 *   many); a click with no press before it (`el.click()`, assistive technology) still steps. Hover does not scroll
 *   these rows (holding replaces it);
 * - names the chevrons after the way they scroll in the row's writing direction (2.84.1, "Scroll tabs left" / "right");
 * - re-syncs on scroll, on resize (one `ResizeObserver` for the strips and their tabs, tabs added later included), and
 *   on DOM changes: a `MutationObserver` adopts strips added later (Turbo visits, morphs), re-measures a row whose
 *   tabs, labels or button `hidden` state change, and releases rows removed from the document.
 *
 * Delegated listeners on the document; no inline styles in the markup, no inline handlers (CSP). State lives in
 * WeakMaps / the DOM only (nothing per request on the server side).
 */

import { reducedMotion } from './nowo-ui-motion-core';
import { bindTabsMore, CURRENT, discoverMoreRows, ITEM } from './nowo-ui-tabs-more';
import { announceScript } from './script-banner';

/** Reduced-motion check shared with `nowo-ui-edge-tabs.js` (`nowo-ui-motion-core`), re-exported for the tests. */
export { reducedMotion };

declare const __UI_KIT_BUILD_TIME__: string;

announceScript('ui-kit/tabs-overflow', typeof __UI_KIT_BUILD_TIME__ !== 'undefined' ? __UI_KIT_BUILD_TIME__ : undefined);

export const ROOT = '[data-nowo-ui-tabs-overflow]';
export const STRIP = '[data-nowo-ui-tabs-overflow-strip]';
export const BUTTON = '[data-nowo-ui-tabs-overflow-button]';
/** Tab and current-tab selectors, shared with the priority+ rows (`nowo-ui-tabs-more`, 2.85). */
export { CURRENT, ITEM };
export const READY = 'data-nowo-ui-tabs-overflow-ready';
export const MORE_START = 'data-nowo-ui-tabs-overflow-start';
export const MORE_END = 'data-nowo-ui-tabs-overflow-end';
/** Custom property of the empty space the runtime leaves after the last tab (see `alignToTab`; the CSS paints it as the strip's `::after`). */
export const TAIL = '--nowo-ui-tabs-overflow-tail';
const TAIL_GAP = '--nowo-ui-tabs-overflow-tail-gap';
/** Set on a strip while the runtime scrolls it continuously (hover): the CSS turns the snap off, or it would pull every step back. */
/** Set while a tail is set: the CSS paints the strip's `::after` spacer only then (no extra flex gap otherwise). */
export const TAIL_ATTR = 'data-nowo-ui-tabs-overflow-tail';
export const SCROLLING = 'data-nowo-ui-tabs-overflow-scrolling';
/** Continuous hover scroll speed, px per ms (≈ 480 px/s). */
export const HOVER_SPEED = 0.48;
/** Share of the visible width a click pages by. */
export const PAGE_RATIO = 0.85;
/** 2.88: root attribute of the step mode (`page`, the default when absent, or `tab`). */
export const STEP_ATTR = 'data-nowo-ui-tabs-overflow-step';
/** 2.88: how long a chevron must be held before it repeats (ms); a shorter press is one step. */
export const HOLD_DELAY = 400;
/** 2.88: pause between two repeated steps while a chevron is held (ms, about one native smooth scroll). */
export const HOLD_INTERVAL = 250;
/**
 * 2.88: how long after a release its click is swallowed (ms). A touch tap's click can come in a later task than the
 * `pointerup`, so a 0 ms window would let it step a second time.
 */
export const SWALLOW_WINDOW = 600;
/** 2.88: how long the destination of a smooth step is trusted while the row moves toward it (ms). */
const DESTINATION_TTL = 800;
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
  if (strip) {
    trimTail(strip);
  }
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
      stopHold(button);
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

/** A tab position in logical coordinates: `s` / `e` are the distances of its start / end edge from the strip's start edge. */
interface Span {
  item: HTMLElement;
  s: number;
  e: number;
}

function spansOf(strip: HTMLElement): Span[] {
  const box = strip.getBoundingClientRect();
  const rtl = isRtl(strip);

  return itemsOf(strip).map((item) => {
    const r = item.getBoundingClientRect();

    return rtl ? { item, s: box.right - r.right, e: box.right - r.left } : { item, s: r.left - box.left, e: r.right - box.left };
  });
}

/**
 * What covers a side once tabs are hidden there, whether or not its button is shown right now: the button's width (the
 * other side's when this one is hidden), or the edge fade, whichever is wider.
 */
function reserve(root: Element, strip: Element, side: Side): number {
  const own = buttonOf(root, side);
  const other = buttonOf(root, 'start' === side ? 'end' : 'start');
  const button = own && !own.hidden ? own : other && !other.hidden ? other : null;

  return Math.max(button ? button.getBoundingClientRect().width : 0, fadeSize(strip));
}

function setTail(strip: HTMLElement, px: number): void {
  strip.style.setProperty(TAIL, `${px}px`);
  // The spacer is one more flex item: the row's gap before it is taken back, so the room is exactly `px`.
  const gap = Number.parseFloat(window.getComputedStyle(strip).columnGap);
  strip.style.setProperty(TAIL_GAP, `${Number.isFinite(gap) ? gap : 0}px`);
  strip.setAttribute(TAIL_ATTR, '');
}

function dropTail(strip: HTMLElement): void {
  strip.style.removeProperty(TAIL);
  strip.style.removeProperty(TAIL_GAP);
  strip.removeAttribute(TAIL_ATTR);
}

/** The empty tail (px) the runtime left after the last tab of a strip. */
export function tailOf(strip: HTMLElement): number {
  const value = Number.parseFloat(strip.style.getPropertyValue(TAIL));

  return Number.isFinite(value) ? value : 0;
}

/** How far the tabs themselves overflow the row (px): the scroll range without the runtime's tail. */
export function naturalRange(strip: HTMLElement): number {
  return Math.max(0, strip.scrollWidth - tailOf(strip) - strip.clientWidth);
}

/**
 * 2.84.1: the tail (px) a row needs to rest at logical offset `target`, or `null` when it must not get one. Computed
 * from the scroll range without the current tail (set, never added to a previous tail, so repeated alignments and a
 * restored snapshot that kept an old tail give the same value), and capped by the row's own overflow: a tail never hides
 * more of the row than the tabs that do not fit already do (a row 21 px too wide never scrolls 107 px of tabs away).
 */
export function tailFor(strip: HTMLElement, target: number): number | null {
  const natural = naturalRange(strip);
  const need = target - natural;
  if (need <= EPSILON) {
    return 0;
  }

  return need <= natural + EPSILON && need < strip.clientWidth ? need : null;
}

/**
 * 2.84.1: drops a tail the row no longer needs: when the tabs fit without it, or when it is wider than the tabs'
 * own overflow (a wider window, a relabelled tab, a snapshot restored with an old tail). The scroll position is clamped
 * to the range left, so the row never rests in empty room.
 */
export function trimTail(strip: HTMLElement): boolean {
  const tail = tailOf(strip);
  if (tail <= 0) {
    return false;
  }
  const natural = naturalRange(strip);
  if (natural > EPSILON && tail <= natural + EPSILON) {
    return false;
  }
  dropTail(strip);
  const { offset } = offsets(strip);
  if (offset > natural) {
    strip.scrollLeft = isRtl(strip) ? -natural : natural;
  }

  return true;
}

/** Logical scroll offset of a strip and how far it can still scroll toward its end. */
function offsets(strip: HTMLElement): { offset: number; remaining: number } {
  const range = Math.max(0, strip.scrollWidth - strip.clientWidth);
  const offset = isRtl(strip) ? -strip.scrollLeft : strip.scrollLeft;

  return { offset, remaining: Math.max(0, range - offset) };
}

/** Scrolls `delta` logical px toward the end (negative: toward the start), instantly or smoothly. */
function scrollLogical(strip: HTMLElement, delta: number, smooth: boolean): number {
  const physical = sign(strip, 'end') * delta;
  scrollByX(strip, physical, smooth);

  return physical;
}

/**
 * 2.83: after a scroll that left a tab cut under the start chevron, moves to a tab boundary: forward so the next tab
 * starts right after the chevron when the row can still scroll (and `keep`, the tab that must stay visible, stays clear),
 * else back so the cut tab starts there (when `keep` still clears the end side). With `allowTail` (the tab shown when a
 * row is first seen) a row that ends before the next tab can reach the chevron gets an empty tail after its last tab.
 * Returns the physical delta applied.
 */
export function alignToTab(root: Element, strip: HTMLElement, keep: HTMLElement | null = null, allowTail = false): number {
  const startReserve = reserve(root, strip, 'start');
  // Nothing is hidden on the start side (or nothing covers it): no tab can be cut there.
  if (startReserve <= 0 || offsets(strip).offset <= EPSILON) {
    return 0;
  }
  const spans = spansOf(strip);
  // Cut: starts under the chevron or its fade (the fade masks the tab's first pixels) and shows beyond both.
  const index = spans.findIndex((span) => span.s < startReserve - EPSILON && span.e > startReserve + EPSILON);
  const cut = spans[index];
  if (!cut) {
    return 0;
  }
  const width = strip.getBoundingClientRect().width;
  const endReserve = reserve(root, strip, 'end');
  const kept = keep ? spans.find((span) => span.item === keep) : undefined;
  const next = spans.slice(index + 1).find((span) => span.s >= startReserve - EPSILON);
  if (next && (!kept || kept.s - (next.s - startReserve) >= startReserve - EPSILON)) {
    const forward = next.s - startReserve;
    const { offset, remaining } = offsets(strip);
    // The row ends before the next tab can reach the chevron: leave the missing room after the last tab (an empty
    // tail, set through the CSSOM, never an inline style attribute in the markup) so the row can rest on a tab start.
    // 2.84.1: exactly the room this position needs (none when the tabs reach it), never wider than the row's own
    // overflow (`tailFor()`); a row that would need more goes back below instead.
    const tail = allowTail ? tailFor(strip, offset + forward) : null;
    if (null !== tail) {
      if (tail > 0) {
        setTail(strip, tail);
      } else {
        dropTail(strip);
      }

      return scrollLogical(strip, forward, false);
    }
    if (!allowTail && forward - remaining <= EPSILON) {
      return scrollLogical(strip, forward, false);
    }
  }
  const back = cut.s - startReserve;
  if (!kept || kept.e - back <= width - endReserve + EPSILON) {
    return scrollLogical(strip, back, false);
  }

  return 0;
}

/**
 * `reveal()` then `alignToTab()` with the snap switched off meanwhile (the browser would otherwise pull the row back to
 * its nearest snap point, possibly under the end chevron), so the row rests on a tab boundary with `item` still clear.
 */
export function revealAligned(root: HTMLElement, strip: HTMLElement, item: HTMLElement, allowTail = false): number {
  // A hover scroll in progress keeps the snap off after this returns.
  const hovering = strip.hasAttribute(SCROLLING);
  strip.setAttribute(SCROLLING, '');
  const revealed = reveal(root, strip, item, false);
  // The chevrons follow the new position before the leftover half tab under the start one is measured.
  sync(root);
  const aligned = alignToTab(root, strip, item, allowTail);
  if (!hovering) {
    strip.removeAttribute(SCROLLING);
  }

  return revealed + aligned;
}

/**
 * Pages toward a side by whole tabs (a jump under reduced motion): toward the end, the first tab that is cut or hidden
 * there becomes the first visible one, right after the start chevron; toward the start, the last tab hidden or cut
 * there becomes the last visible one, right before the end chevron. A row whose tabs cannot be measured pages one
 * visible width. Returns the physical delta.
 */
export function page(root: HTMLElement, side: Side): number {
  const strip = stripOf(root);
  if (!strip) {
    return 0;
  }
  const width = strip.getBoundingClientRect().width;
  const startReserve = reserve(root, strip, 'start');
  const endReserve = reserve(root, strip, 'end');
  const spans = spansOf(strip);
  let delta = 0;
  if ('end' === side) {
    const hidden = spans.filter((span) => span.e > width - endReserve + EPSILON);
    const target = hidden.find((span) => span.s - startReserve > EPSILON);
    delta = target ? target.s - startReserve : 0;
    // The row ends before that tab can reach the start chevron: leave the missing room after the last tab (the same
    // tail as `alignToTab()`, 2.84.1: set from the range without it and capped), so paging to the end does not leave
    // half a tab under the chevron.
    const { offset, remaining } = offsets(strip);
    const tail = target && delta - remaining > EPSILON ? tailFor(strip, offset + delta) : null;
    if (tail) {
      setTail(strip, tail);
    }
  } else {
    const hidden = spans.filter((span) => span.s < startReserve - EPSILON).reverse();
    const target = hidden.find((span) => span.e - (width - endReserve) < -EPSILON);
    delta = target ? target.e - (width - endReserve) : 0;
  }
  const smooth = !reducedMotion();
  let physical: number;
  if (0 !== delta) {
    physical = scrollLogical(strip, delta, smooth);
  } else {
    physical = sign(strip, side) * Math.max(1, Math.round(strip.clientWidth * PAGE_RATIO));
    scrollByX(strip, physical, smooth);
  }
  schedule(root);

  return physical;
}

/** 2.88: the step mode of a row: `tab` when its root says so, else `page` (the 2.83 paging). */
export function stepMode(root: Element): 'page' | 'tab' {
  return 'tab' === root.getAttribute(STEP_ATTR) ? 'tab' : 'page';
}

/** Logical offset a smooth step is taking each strip to, and when it was asked for (2.88). */
const destinations = new WeakMap<HTMLElement, { offset: number; at: number }>();

/**
 * The logical offset the row is heading to: the destination of a smooth step still in flight (a held chevron steps
 * from there, not from a half-way position), else where it is now.
 */
function headingOffset(strip: HTMLElement, current: number): number {
  const destination = destinations.get(strip);
  if (destination && performance.now() - destination.at < DESTINATION_TTL && Math.abs(destination.offset - current) > EPSILON) {
    return destination.offset;
  }
  destinations.delete(strip);

  return current;
}

/**
 * 2.88 (`tab` step): reveals only the next tab hidden or cut on a side, clear of the chevron. Toward the end, the row
 * moves to the first tab start (right after the start chevron, a snap point) that brings that tab clear of the end
 * chevron, or to its start when it is wider than the room between the chevrons; toward the start, the last tab hidden
 * or cut there starts right after the start chevron. Native smooth scroll (a jump under reduced motion), clamped to the
 * row. A row whose tabs cannot be measured pages instead. Returns the physical delta (0 at the end of the row).
 */
export function step(root: HTMLElement, side: Side): number {
  const strip = stripOf(root);
  if (!strip) {
    return 0;
  }
  const range = Math.max(0, strip.scrollWidth - strip.clientWidth);
  const current = offsets(strip).offset;
  const base = headingOffset(strip, current);
  const shift = base - current;
  const width = strip.getBoundingClientRect().width;
  const startReserve = reserve(root, strip, 'start');
  const endReserve = reserve(root, strip, 'end');
  const spans = spansOf(strip).map((span) => ({ item: span.item, s: span.s - shift, e: span.e - shift }));
  let target: Span | undefined;
  let delta = 0;
  if ('end' === side) {
    target = spans.find((span) => span.e > width - endReserve + EPSILON);
    if (target) {
      const need = target.e - (width - endReserve);
      // A target that fits between the chevrons always finds one (at the latest itself: its start clears `need`).
      const stop = target.e - target.s > width - startReserve - endReserve ? target : (spans.find((span) => span.s - startReserve >= need - EPSILON) as Span);
      delta = stop.s - startReserve;
    }
  } else {
    target = [...spans].reverse().find((span) => span.s < startReserve - EPSILON);
    delta = target ? target.s - startReserve : 0;
  }
  // No tab to measure, or one tab wider than the row already showing its start: page by about one visible width.
  if ((!target && 0 === spans.length) || ('end' === side && target && delta <= EPSILON)) {
    return page(root, side);
  }
  const destination = Math.max(0, Math.min(range, base + delta));
  if (Math.abs(destination - base) <= EPSILON) {
    return 0;
  }
  const smooth = !reducedMotion();
  // `0 - x`, not `-x`: a row back at its start in RTL scrolls to 0, never -0.
  const physical = isRtl(strip) ? 0 - destination : destination;
  if (typeof strip.scrollTo === 'function') {
    strip.scrollTo({ left: physical, behavior: smooth ? 'smooth' : 'auto' });
  } else {
    strip.scrollLeft = physical;
  }
  if (smooth) {
    destinations.set(strip, { offset: destination, at: performance.now() });
  } else {
    destinations.delete(strip);
  }
  schedule(root);

  return sign(strip, 'end') * (destination - current);
}

/** One click (or Enter / Space) on a chevron: a step in `tab` rows, a page otherwise. */
export function advance(root: HTMLElement, side: Side): number {
  return 'tab' === stepMode(root) ? step(root, side) : page(root, side);
}

interface Hold {
  side: Side;
  root: HTMLElement;
  timer: ReturnType<typeof setTimeout> | undefined;
}

const holds = new WeakMap<HTMLElement, Hold>();
/** Chevrons whose next click comes with the release of a press that already stepped: until when it is swallowed. */
const swallowed = new WeakMap<HTMLElement, number>();

/** Whether a click on a chevron is the one its last release produced (and forgets it). */
function swallow(button: HTMLElement): boolean {
  const until = swallowed.get(button);
  swallowed.delete(button);

  return undefined !== until && performance.now() <= until;
}

function sideOf(button: Element): Side | null {
  const side = button.getAttribute('data-nowo-ui-tabs-overflow-button');

  return 'start' === side || 'end' === side ? side : null;
}

/** One repeated step of a held chevron (its timer is cleared on stop); stops at the end of the row or once the chevron is gone. */
function holdTick(button: HTMLElement, hold: Hold): void {
  if (!button.isConnected || button.hidden || 0 === step(hold.root, hold.side)) {
    stopHold(button);

    return;
  }
  hold.timer = setTimeout(() => holdTick(button, hold), HOLD_INTERVAL);
}

/**
 * 2.88: a press on a chevron of a `tab` row: one step at once, then, held, a step every {@see HOLD_INTERVAL} from
 * {@see HOLD_DELAY} until {@see stopHold}. Returns whether it started (only `tab` rows, one hold per chevron).
 */
export function startHold(button: HTMLElement): boolean {
  const root = button.closest<HTMLElement>(ROOT);
  const side = sideOf(button);
  if (!root || !side || 'tab' !== stepMode(root) || holds.has(button)) {
    return false;
  }
  const hold: Hold = { side, root, timer: undefined };
  holds.set(button, hold);
  swallowed.delete(button);
  step(root, side);
  hold.timer = setTimeout(() => holdTick(button, hold), HOLD_DELAY);

  return true;
}

/** Ends the hold of a chevron; the click that comes with the release (the press already stepped) is swallowed. */
export function stopHold(button: HTMLElement): void {
  const hold = holds.get(button);
  if (!hold) {
    return;
  }
  clearTimeout(hold.timer);
  holds.delete(button);
  swallowed.set(button, performance.now() + SWALLOW_WINDOW);
}

export function isHolding(button: HTMLElement): boolean {
  return holds.has(button);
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
  if (!root || ('start' !== side && 'end' !== side) || reducedMotion() || hovers.has(button) || 'tab' === stepMode(root)) {
    return false;
  }
  const hover: Hover = { side, root, last: performance.now(), raf: 0 };
  hovers.set(button, hover);
  stripOf(root)?.setAttribute(SCROLLING, '');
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
  stripOf(hover.root)?.removeAttribute(SCROLLING);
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
  // 2.88: the click of a press that already stepped is not one more step.
  if (swallow(button)) {
    return;
  }
  advance(root, side);
}

/** 2.88: a primary press on a chevron of a `tab` row steps and arms its hold; the pointer is captured so the release reaches it. */
function onPointerDown(event: PointerEvent): void {
  const button = buttonFrom(event.target);
  if (!button || 0 !== event.button || false === event.isPrimary || !startHold(button)) {
    return;
  }
  try {
    button.setPointerCapture?.(event.pointerId);
  } catch {
    // An unknown pointer id (synthetic events): the release still ends the hold through pointerup / pointerleave.
  }
}

/**
 * 2.88: release, cancel, a lost capture or leaving the chevron ends its hold. `pointerleave` counts only on the button
 * itself: capturing the pointer on the button makes the chevron icon under it fire its own leave.
 */
function onPointerRelease(event: Event): void {
  const el = elementOf(event.target);
  const own = el?.matches(`${ROOT} ${BUTTON}`) ? (el as HTMLElement) : null;
  const button = 'pointerleave' === event.type ? own : (own ?? buttonFrom(event.target));
  if (button) {
    stopHold(button);
  }
}

const isActivationKey = (event: KeyboardEvent): boolean => 'Enter' === event.key || ' ' === event.key;

/**
 * 2.88: Enter / Space on a chevron of a `tab` row steps on key down, like a pointer press, and held repeats like a held
 * pointer. The native activation is cancelled (Enter's click on key down, the key's own auto-repeat) or swallowed
 * (Space's click on key up), so a step never fires twice.
 */
function onKeyDown(event: KeyboardEvent): void {
  const button = buttonFrom(event.target);
  const root = button?.closest<HTMLElement>(ROOT);
  if (!button || !root || !isActivationKey(event) || 'tab' !== stepMode(root)) {
    return;
  }
  event.preventDefault();
  if (!event.repeat) {
    startHold(button);
  }
}

function onKeyUp(event: KeyboardEvent): void {
  const button = buttonFrom(event.target);
  if (button && isActivationKey(event)) {
    stopHold(button);
  }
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

/** 2.88: a row that stopped moving has no step in flight any more (a later step starts from where it rests). */
function onScrollEnd(event: Event): void {
  const el = elementOf(event.target);
  if (el?.matches(STRIP)) {
    destinations.delete(el as HTMLElement);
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
        revealAligned(root, strip, el);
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

/**
 * 2.84.1: names each chevron after the way it scrolls the row in its writing direction ("Scroll tabs left" / "right"):
 * the partial renders the left-to-right names, plus `data-nowo-ui-tabs-overflow-label-rtl` / `-ltr`. Same for `title`.
 */
export function labelButtons(root: HTMLElement): void {
  const attr = isRtl(root) ? 'data-nowo-ui-tabs-overflow-label-rtl' : 'data-nowo-ui-tabs-overflow-label-ltr';
  root.querySelectorAll<HTMLElement>(BUTTON).forEach((button) => {
    const label = button.getAttribute(attr);
    if (label) {
      button.setAttribute('aria-label', label);
      button.setAttribute('title', label);
    }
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
    labelButtons(root);
    // 2.84.1: a row seen for the first time computes its own tail: one kept in a restored snapshot (Turbo cache) goes.
    if (tailOf(strip) > 0) {
      dropTail(strip);
    }
    sync(root);
    const current = itemsOf(strip).find((item) => item.matches(CURRENT));
    if (current) {
      revealAligned(root, strip, current, true);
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
  root.querySelectorAll<HTMLElement>(BUTTON).forEach((button) => {
    stopHover(button);
    stopHold(button);
  });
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
  discoverMoreRows(records);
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
  document.querySelectorAll<HTMLElement>(`${ROOT} ${BUTTON}`).forEach((button) => {
    stopHover(button);
    stopHold(button);
  });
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
    // 2.88: press-and-hold of the `tab` step rows.
    document.addEventListener('pointerdown', onPointerDown as EventListener);
    ['pointerup', 'pointercancel', 'lostpointercapture', 'pointerleave', 'focusout'].forEach((type) => document.addEventListener(type, onPointerRelease, true));
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('keyup', onKeyUp);
    document.addEventListener('scroll', onScroll, true);
    document.addEventListener('scrollend', onScrollEnd, true);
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
  // 2.85: priority+ rows (`overflow: 'more'`) ship in the same runtime.
  bindTabsMore();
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
