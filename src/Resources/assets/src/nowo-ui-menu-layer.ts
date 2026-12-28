/**
 * Top layer for the <details> menus (2.94, a fix; bound by js/nowo-ui-popover.js).
 *
 * The `menu` partial without `popover` (and the <details> `kebab`) draws its panel `position: absolute` under the
 * toggle, inside the page: a table scroller (`.nowo-ui-table-wrap { overflow-x: auto }`), a card with `overflow`, or
 * any `contain` ancestor clips it, and it never opens upward. When such a menu opens, this module promotes its panel
 * to the browser top layer with the Popover API (`popover="auto"` set by script, `showPopover()`), so no ancestor
 * clips it, and places it against its toggle:
 *  - CSS anchor positioning where supported (`anchor-name` on the toggle, `position-anchor` on the panel, both set
 *    here, one name per menu; the CSS gives `position-area` + `position-try-fallbacks: flip-block, flip-inline`):
 *    below the toggle, inline-end edges aligned (inline-start for `nowo-ui-menu--start`), flipped where it overflows;
 *  - else by script (placeMenu()): below, above when it does not fit below, clamped to the viewport horizontally,
 *    re-placed on scroll / resize and when the panel's size changes (items injected while it opens);
 *  - last resort: the CSS caps the panel at `max-height: min(70vh, 32rem)` with internal scroll; when it still fits on
 *    neither side it goes to the side with more room, shrunk to it (the script placement, also on the anchor path).
 * The markup and the <details> state are unchanged: the panel stays where it is in the DOM (tab order, focus, the
 * dialog runtime's light dismiss and Escape, the focus return of nowo-ui-focus-return.ts all keep working), the
 * `open` attribute stays the source of truth. The popover's own light dismiss (outside click, Escape) closes the
 * <details> too — except a press on its own toggle, whose click closes it. Closing the <details> hides the popover
 * and removes the attribute and the inline styles. Without the Popover API nothing changes (the 2.93 placement).
 * A panel a host inserts in its own `toggle` listener (or later in that task) is looked for again on the next frame.
 * Turbo (ZRM-M1/L2): on `turbo:before-cache` every promoted panel is closed and handed back; a panel restored with the
 * marker but unknown here (a snapshot) is cleaned and promoted again; menus removed without a toggle are dropped.
 * Skipped: a `sheet` kebab while its bottom-sheet layout applies (max-width 40rem), and panels that already are
 * popovers (the `popover: true` menus, driven by nowo-ui-popover.ts).
 */

import { EDGE_PX, GAP_PX } from './nowo-ui-popover-core';

/** <details> menus whose panel is promoted. */
export const MENU_DETAILS = 'details[data-nowo-ui-menu], details.nowo-ui-kebab__details';
/** Their panel: the first panel child of the <details>. */
export const MENU_PANEL = ':scope > :is(.nowo-ui-menu__panel, .nowo-ui-popover, .nowo-ui-kebab__menu)';
/** Marker of a promoted panel (set by script while open): `anchor` (CSS anchor positioning) or `script`. */
export const LAYER_ATTR = 'data-nowo-ui-menu-layer';
/** The narrow layout of `sheet` kebabs (the CSS media query of the bottom sheet). */
export const SHEET_QUERY = '(max-width: 40rem)';

type Promoted = { details: HTMLDetailsElement; toggle: HTMLElement; panel: HTMLElement; anchored: boolean; observer: ResizeObserver | null };

const promoted = new Map<HTMLElement, Promoted>();
/** ZRM-v-L1: promoted panels the browser is closing (light dismiss, Escape: `beforetoggle` closed), never repaired. */
const dismissed = new WeakSet<HTMLElement>();
let counter = 0;
let lastPress: EventTarget | null = null;

/** Whether the engine places by CSS anchor positioning with try fallbacks (tests may override). */
export const support = {
  anchors(): boolean {
    return typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('anchor-name', '--a') && CSS.supports('position-try-fallbacks', 'flip-block');
  },
};

function canPopover(panel: HTMLElement): boolean {
  return typeof panel.showPopover === 'function' && typeof panel.hidePopover === 'function';
}

function shown(panel: HTMLElement): boolean {
  try {
    return panel.matches(':popover-open');
  } catch {
    return false;
  }
}

/** Whether the panel's left edge follows the toggle's: start-aligned in LTR, end-aligned in RTL. */
export function alignsLeft(details: HTMLDetailsElement, toggle: HTMLElement): boolean {
  const start = details.closest('.nowo-ui-menu--start') !== null;
  const rtl = getComputedStyle(toggle).direction === 'rtl';
  return start !== rtl;
}

/** The panel of a <details> menu, null when it has none, already is a popover, or should stay as it is. */
export function panelOf(details: HTMLDetailsElement): HTMLElement | null {
  const panel = details.querySelector<HTMLElement>(MENU_PANEL);
  if (panel) {
    cleanStale(panel, details);
  }
  if (!panel || (panel.hasAttribute('popover') && !promoted.has(panel)) || !canPopover(panel)) {
    return null;
  }
  if (details.closest('[data-nowo-ui-sheet]') && typeof window.matchMedia === 'function' && window.matchMedia(SHEET_QUERY).matches) {
    return null;
  }
  return panel;
}

/**
 * Below the toggle, above it when it does not fit below; when it fits on neither side, on the side with more room with
 * an inline max-height of that room (internal scroll). Inline-end edges aligned (`alignLeft`: left edges), clamped to
 * the viewport horizontally. Coordinates through the CSSOM (strict CSP).
 */
export function placeMenu(toggle: Element, panel: HTMLElement, alignLeft: boolean): void {
  panel.style.removeProperty('max-height');
  const rect = toggle.getBoundingClientRect();
  const width = panel.offsetWidth;
  const height = panel.offsetHeight;
  const below = window.innerHeight - EDGE_PX - (rect.bottom + GAP_PX);
  const above = rect.top - GAP_PX - EDGE_PX;
  let top = rect.bottom + GAP_PX;
  if (height > below) {
    const room = Math.max(above, below);
    if (height > room) {
      panel.style.maxHeight = `${Math.floor(room)}px`;
    }
    top = above >= below ? rect.top - GAP_PX - Math.min(height, room) : top;
  }
  const start = alignLeft ? rect.left : rect.right - width;
  const left = Math.max(EDGE_PX, Math.min(start, window.innerWidth - EDGE_PX - width));
  panel.style.top = `${Math.round(top)}px`;
  panel.style.left = `${Math.round(left)}px`;
}

/** Room below and above the toggle for a panel (px, viewport edges and the gap taken off). */
function room(toggle: Element): { below: number; above: number } {
  const rect = toggle.getBoundingClientRect();
  return { below: window.innerHeight - EDGE_PX - (rect.bottom + GAP_PX), above: rect.top - GAP_PX - EDGE_PX };
}

/** Moves a panel from the CSS anchor path to the script placement (it fits on neither side: the CSS cannot shrink it). */
function toScript(entry: Promoted): void {
  entry.anchored = false;
  entry.panel.style.removeProperty('position-anchor');
  entry.toggle.style.removeProperty('anchor-name');
  entry.panel.setAttribute(LAYER_ATTR, 'script');
}

/**
 * Places a promoted panel. On the CSS anchor path the browser does it (flip-block / flip-inline); when the panel fits
 * on neither side the CSS fallbacks would leave it overflowing, so it moves to the script placement (placeMenu()).
 */
export function place(entry: Promoted): void {
  if (!shown(entry.panel)) {
    if (promoted.get(entry.panel) === entry) {
      repair(entry);
    }
    return;
  }
  if (entry.anchored) {
    const { below, above } = room(entry.toggle);
    const height = entry.panel.offsetHeight;
    if (height <= below || height <= above) {
      return;
    }
    toScript(entry);
  }
  placeMenu(entry.toggle, entry.panel, alignsLeft(entry.details, entry.toggle));
}

/**
 * ZRM-M1: a panel that carries the layer marker but is not promoted here is a stale copy (a Turbo snapshot restored
 * from the cache, a cloned fragment): its popover attribute and inline anchor styles go, so it can be promoted again.
 */
function cleanStale(panel: HTMLElement, details: HTMLDetailsElement): void {
  if (panel.hasAttribute(LAYER_ATTR) && !promoted.has(panel)) {
    const toggle = details.querySelector<HTMLElement>(':scope > summary');
    cleanUp(panel, toggle);
  }
}

function detached(entry: Promoted): boolean {
  return !entry.panel.isConnected || !entry.details.isConnected || !entry.details.contains(entry.panel);
}

/** ZRM-L2: drops the entries of menus removed from the page without a toggle (Turbo Stream, re-render, a move). */
function prune(): void {
  promoted.forEach((entry, panel) => {
    if (detached(entry)) {
      demote(panel);
    }
  });
}

/**
 * ZRM-L2: a promoted panel no longer shown while its <details> is still open and in the page was moved (removing a
 * popover from the document hides it without any event): it is handed back and promoted again. Not after a
 * `beforetoggle` to closed (a light dismiss or Escape, ZRM-v-L1: its `toggle` closes the menu), nor while a press on
 * its own toggle is pending (that click closes the menu).
 */
function repair(entry: Promoted): void {
  if (detached(entry)) {
    demote(entry.panel);
    return;
  }
  // ZRM-v-L1: a light dismiss (Firefox runs the ResizeObserver before the queued `toggle`): the toggle closes it.
  if (dismissed.has(entry.panel)) {
    return;
  }
  const press = lastPress;
  if (entry.details.open && !(press instanceof Node && entry.toggle.contains(press))) {
    demote(entry.panel);
    promote(entry.details);
  }
}

function placeAll(): void {
  prune();
  promoted.forEach(place);
}

function listen(on: boolean): void {
  const method = on ? 'addEventListener' : 'removeEventListener';
  window[method]('scroll', placeAll, true);
  window[method]('resize', placeAll);
}

/** Promotes the panel of an open <details> menu to the top layer. Returns whether it did. */
export function promote(details: HTMLDetailsElement): boolean {
  const toggle = details.querySelector<HTMLElement>(':scope > summary');
  const panel = panelOf(details);
  if (!toggle || !panel) {
    return false;
  }
  const known = promoted.get(panel);
  if (known) {
    place(known);
    return true;
  }
  const anchored = support.anchors();
  if (anchored) {
    counter += 1;
    const name = `--nowo-ui-menu-${counter}`;
    toggle.style.setProperty('anchor-name', name);
    panel.style.setProperty('position-anchor', name);
  }
  panel.setAttribute('popover', 'auto');
  panel.setAttribute(LAYER_ATTR, anchored ? 'anchor' : 'script');
  try {
    panel.showPopover();
  } catch {
    cleanUp(panel, toggle);
    return false;
  }
  const entry: Promoted = { details, toggle, panel, anchored, observer: null };
  entry.observer = typeof ResizeObserver === 'function' ? new ResizeObserver(() => place(entry)) : null;
  if (promoted.size === 0) {
    listen(true);
  }
  promoted.set(panel, entry);
  entry.observer?.observe(panel);
  place(entry);
  // Items a host injects while the menu opens (a template cloned on open) land before the next frame.
  if (typeof window.requestAnimationFrame === 'function') {
    window.requestAnimationFrame(() => place(entry));
  }
  return true;
}

function cleanUp(panel: HTMLElement, toggle: HTMLElement | null): void {
  panel.removeAttribute('popover');
  panel.removeAttribute(LAYER_ATTR);
  for (const name of ['position-anchor', 'top', 'left', 'max-height']) {
    panel.style.removeProperty(name);
  }
  if (panel.getAttribute('style') === '') {
    panel.removeAttribute('style');
  }
  if (toggle) {
    toggle.style.removeProperty('anchor-name');
    if (toggle.getAttribute('style') === '') {
      toggle.removeAttribute('style');
    }
  }
}

/** Hands a promoted panel back to the page (hidden, attribute and inline styles removed). */
export function demote(panel: HTMLElement): void {
  const entry = promoted.get(panel);
  if (!entry) {
    return;
  }
  promoted.delete(panel);
  dismissed.delete(panel);
  entry.observer?.disconnect();
  if (promoted.size === 0) {
    listen(false);
  }
  if (shown(panel)) {
    try {
      panel.hidePopover();
    } catch {
      // already hidden
    }
  }
  cleanUp(panel, entry.toggle);
}

function onToggle(event: Event): void {
  prune();
  const target = event.target;
  if (target instanceof HTMLDetailsElement && target.matches(MENU_DETAILS)) {
    const panel = target.querySelector<HTMLElement>(MENU_PANEL);
    if (target.open) {
      // A panel a host builds in its own `toggle` listener (after this capture one) is looked for again next frame.
      if (!promote(target) && !panel && typeof window.requestAnimationFrame === 'function') {
        window.requestAnimationFrame(() => {
          if (target.open) {
            promote(target);
          }
        });
      }
    } else if (panel) {
      demote(panel);
      cleanStale(panel, target);
    }
    return;
  }
  // The popover itself closed (light dismiss, Escape): close its <details>, unless the press was on its own toggle.
  if (target instanceof HTMLElement && promoted.has(target) && (event as Event & { newState?: string }).newState === 'closed') {
    const entry = promoted.get(target)!;
    const press = lastPress;
    if (entry.details.open && !(press instanceof Node && entry.toggle.contains(press))) {
      entry.details.open = false;
    }
    if (!entry.details.open) {
      demote(target);
    }
  }
}

/** ZRM-v-L1: marks a promoted panel the browser starts closing (fires synchronously, before any observer). */
function onBeforeToggle(event: Event): void {
  const target = event.target;
  if (target instanceof HTMLElement && promoted.has(target)) {
    const state = (event as Event & { newState?: string }).newState;
    if (state === 'closed') {
      dismissed.add(target);
    } else if (state === 'open') {
      dismissed.delete(target);
    }
  }
}

function onPointerDown(event: Event): void {
  lastPress = event.target;
}

function onClick(): void {
  lastPress = null;
}

/**
 * ZRM-M1: before Turbo caches the page, every promoted panel is closed and handed back to its <details> (popover
 * attribute, layer marker and inline anchor styles removed), so the snapshot holds the plain 2.93 markup.
 */
export function beforeCache(): void {
  promoted.forEach((entry, panel) => {
    entry.details.open = false;
    demote(panel);
  });
}

/** The promoted panels (tests). */
export function promotedPanels(): HTMLElement[] {
  return [...promoted.keys()];
}

/** Test only: demotes every panel. */
export function resetMenuLayer(): void {
  [...promoted.keys()].forEach(demote);
  lastPress = null;
}

let bound = false;

/** Binds the document listeners once per page (every copy of the script shares the window flag). */
export function bindMenuLayer(): void {
  if (bound) {
    return;
  }
  bound = true;
  const key = Symbol.for('nowo-ui.bound.menu-layer');
  const registry = window as unknown as Record<symbol, unknown>;
  if (registry[key] === true) {
    return;
  }
  registry[key] = true;
  // `toggle` does not bubble: capture phase (details and popover toggles alike).
  document.addEventListener('toggle', onToggle, true);
  document.addEventListener('beforetoggle', onBeforeToggle, true);
  document.addEventListener('pointerdown', onPointerDown, true);
  document.addEventListener('click', onClick);
  document.addEventListener('turbo:before-cache', beforeCache);
}
