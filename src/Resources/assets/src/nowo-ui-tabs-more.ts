/**
 * Priority+ tab rows (2.85; `tabs` partial `overflow: 'more'` or `nowo_ui_kit.theme.tabs_overflow: more`). Bundled in
 * `js/nowo-ui-tabs-overflow.js` (the same opt-in runtime as `scroll_buttons`), bound by `bindNowoUiTabsOverflow()`.
 *
 * The partial renders `[data-nowo-ui-tabs-more]` around the tab <nav> (`[data-nowo-ui-tabs-more-strip]`) and, after it,
 * a **More** menu button (`[data-nowo-ui-tabs-more-menu]`: a `<button popovertarget>` and its empty `popover` panel,
 * role="menu"). Without this runtime (and on phones, and without the Popover API) the row scrolls sideways. With it,
 * wider than a phone (Modern Web Guidance `tabs`, strategy 2 — an overflow menu):
 *
 * - the tabs that do not fit are marked `data-nowo-ui-tabs-more-clipped` (the CSS hides them with `visibility`, so they
 *   leave the focus order and the accessibility tree but keep their box) and listed in the menu instead;
 * - the current tab (`aria-current`, the active class) never leaves the row: while it does not fit, the tabs before it
 *   leave, closest first (`data-nowo-ui-tabs-more-displaced`, `display: none`), and so show in the menu; tabs are never
 *   reordered;
 * - the More button shows only while a tab is hidden (`data-nowo-ui-tabs-more-shown` on its wrapper), with their count;
 * - its menu is filled with links to the hidden tabs when it opens (`beforetoggle`) and emptied when it closes, so no
 *   link is ever in the accessibility tree twice (hidden tabs stay in the DOM, out of it), never a second `aria-current`;
 * - WAI-ARIA menu button: Enter / Space / ArrowDown open it on the first item, ArrowUp on the last; ArrowDown / ArrowUp
 *   (wrapping), Home / End move in it; Escape, a click outside and choosing an item close it and give the focus back to
 *   the button (unless it went to another control); Tab / Shift+Tab close it at once (2.88) and move on from the button; hovering an item focuses it;
 * - the layout is measured once per frame for every row that changed (writes, then one read, then writes: no layout
 *   thrash): on first sight, on resize (one `ResizeObserver` for the rows), on DOM changes (a `MutationObserver`:
 *   rows added later, relabelled or added tabs), once the web fonts are loaded and when the phone query changes.
 *
 * Phones: `(max-width: 40rem), (pointer: coarse)` (UiKit's phone / touch convention) — the runtime steps back and the
 * row scrolls sideways, with the current tab scrolled into view. No inline handlers, no inline style attributes (CSP).
 * State lives in WeakMaps / the DOM only.
 */

import { placeBeside } from './nowo-ui-popover-core';

export const ITEM = '.nowo-ui-tabs__item, a, [role="tab"]';
export const CURRENT = '[aria-current="page"], [aria-selected="true"], .nowo-ui-tabs__item--active, .active, .is-active';
export const MORE_ROOT = '[data-nowo-ui-tabs-more]';
export const MORE_STRIP = '[data-nowo-ui-tabs-more-strip]';
export const MORE_MENU = '[data-nowo-ui-tabs-more-menu]';
export const MORE_BUTTON = '[data-nowo-ui-tabs-more-button]';
export const MORE_LIST = '[data-nowo-ui-tabs-more-list]';
export const MORE_COUNT = '[data-nowo-ui-tabs-more-count]';
export const MORE_READY = 'data-nowo-ui-tabs-more-ready';
export const MORE_SHOWN = 'data-nowo-ui-tabs-more-shown';
export const CLIPPED = 'data-nowo-ui-tabs-more-clipped';
export const DISPLACED = 'data-nowo-ui-tabs-more-displaced';
/** UiKit's phone / touch convention (context-menu sheet, MUX font floor): the row scrolls there. */
export const PHONE_QUERY = '(max-width: 40rem), (pointer: coarse)';
/** Attributes of a tab copied to its menu link (an allow-list: never identity, state, styling or host controllers). */
const COPIED = new Set(['href', 'target', 'rel', 'hreflang', 'download', 'title', 'lang']);
/** State and wiring `aria-*` attributes stay on the tab. */
const NOT_COPIED_ARIA = new Set(['aria-current', 'aria-selected', 'aria-controls', 'aria-labelledby', 'aria-expanded', 'aria-haspopup']);
const copies = (name: string): boolean => COPIED.has(name) || name.startsWith('data-turbo') || (name.startsWith('aria-') && !NOT_COPIED_ARIA.has(name));
/** Sub-pixel tolerance. */
const EPSILON = 0.5;

export interface MoreRow {
  root: HTMLElement;
  strip: HTMLElement;
  menu: HTMLElement;
  button: HTMLElement;
  list: HTMLElement;
}

/** The parts of a priority+ row, or null when one is missing. */
export function rowOf(root: HTMLElement): MoreRow | null {
  const strip = root.querySelector<HTMLElement>(MORE_STRIP);
  const menu = root.querySelector<HTMLElement>(MORE_MENU);
  const button = menu?.querySelector<HTMLElement>(MORE_BUTTON);
  const list = menu?.querySelector<HTMLElement>(MORE_LIST);
  if (!strip || !menu || !button || !list) {
    return null;
  }

  return { root, strip, menu, button, list };
}

/** Wires the button to its panel (no ids in the markup): the popover target and the accessible relations. */
function wire(row: MoreRow): void {
  (row.button as HTMLButtonElement & { popoverTargetElement?: Element | null }).popoverTargetElement = row.list;
  (row.button as HTMLElement & { ariaControlsElements?: Element[] | null }).ariaControlsElements = [row.list];
  (row.list as HTMLElement & { ariaLabelledByElements?: Element[] | null }).ariaLabelledByElements = [row.button];
}

/** The row a More button or menu panel belongs to. */
function rowAround(el: Element): MoreRow | null {
  const root = el.closest<HTMLElement>(MORE_ROOT);

  return root ? rowOf(root) : null;
}

/** The tabs of a strip, in document order. */
export function tabsOf(strip: HTMLElement): HTMLElement[] {
  return [...strip.children].filter((el): el is HTMLElement => el instanceof HTMLElement && el.matches(ITEM));
}

function rtlOf(el: Element): boolean {
  const dir = el.closest('[dir]')?.getAttribute('dir')?.toLowerCase();
  if ('rtl' === dir || 'ltr' === dir) {
    return 'rtl' === dir;
  }

  return 'rtl' === window.getComputedStyle(el).direction;
}

/** A tab's logical extent from the strip's inline start, and the row's measures. */
export interface Measure {
  /** Start / end of each tab from the strip's start edge (logical px, everything laid out, nothing displaced). */
  spans: { s: number; e: number }[];
  /** Room for the tabs without the More button / with it. */
  room: number;
  roomWithButton: number;
  /** Index of the current tab, -1 without one. */
  current: number;
}

/** Reads a row (one layout read for every row of the frame). */
export function measure(row: MoreRow): Measure {
  const box = row.strip.getBoundingClientRect();
  const rtl = rtlOf(row.strip);
  const tabs = tabsOf(row.strip);
  const spans = tabs.map((tab) => {
    const r = tab.getBoundingClientRect();

    return rtl ? { s: box.right - r.right, e: box.right - r.left } : { s: r.left - box.left, e: r.right - box.left };
  });
  const room = row.root.clientWidth;
  const menuStyle = window.getComputedStyle(row.menu);
  const margin = Number.parseFloat(menuStyle.marginInlineStart);
  const button = row.menu.getBoundingClientRect().width + (Number.isFinite(margin) ? margin : 0);

  return { spans, room, roomWithButton: room - button, current: tabs.findIndex((tab) => tab.matches(CURRENT)) };
}

/** Which tabs leave the row (by index): `displaced` before the current one, `clipped` past the edge. */
export interface Plan {
  displaced: number[];
  clipped: number[];
}

/**
 * Pure layout decision: all tabs fit the row without the button → none hidden. Otherwise, with the button's room
 * taken: the current tab stays (the tabs before it leave, closest first, until it ends inside the row), and every
 * other tab that ends past the row is clipped (the tabs after the displaced ones move back by the room they freed).
 */
export function plan(m: Measure): Plan {
  const { spans } = m;
  const last = spans[spans.length - 1];
  if (!last || last.e <= m.room + EPSILON) {
    return { displaced: [], clipped: [] };
  }
  const room = m.roomWithButton;
  const displaced: number[] = [];
  let shift = 0;
  const c = m.current;
  if (c >= 0) {
    for (let k = c - 1; k >= 0 && spans[c].e - shift > room + EPSILON; k--) {
      displaced.unshift(k);
      shift = spans[c].s - spans[k].s;
    }
  }
  const clipped: number[] = [];
  spans.forEach((span, i) => {
    if (i === c || displaced.includes(i)) {
      return;
    }
    const moved = c >= 0 && i > c ? shift : 0;
    if (span.e - moved > room + EPSILON) {
      clipped.push(i);
    }
  });

  return { displaced, clipped };
}

/** The tabs not shown in the row, in document order (never the current one). */
export function hiddenTabs(strip: HTMLElement): HTMLElement[] {
  return tabsOf(strip).filter((tab) => !tab.matches(CURRENT) && (tab.hasAttribute(CLIPPED) || tab.hasAttribute(DISPLACED)));
}

const open = new WeakSet<HTMLElement>();

/** Applies a plan: tab markers, the button (shown only with hidden tabs) and its count. Returns whether anything changed. */
export function apply(row: MoreRow, p: Plan): boolean {
  const before = hiddenTabs(row.strip);
  tabsOf(row.strip).forEach((tab, i) => {
    tab.toggleAttribute(DISPLACED, p.displaced.includes(i));
    tab.toggleAttribute(CLIPPED, p.clipped.includes(i));
  });
  const hidden = hiddenTabs(row.strip);
  row.menu.toggleAttribute(MORE_SHOWN, hidden.length > 0);
  const count = row.menu.querySelector<HTMLElement>(MORE_COUNT);
  if (count) {
    count.textContent = hidden.length > 0 ? String(hidden.length) : '';
  }
  const changed = before.length !== hidden.length || before.some((tab, i) => tab !== hidden[i]);
  // The menu lists what was hidden when it opened: close a menu whose tabs changed (a resize), focus kept on the button.
  if (changed && open.has(row.list)) {
    closeMenu(row, true);
  }

  return changed;
}

/** Copies a tab as a menu link: label (and icon), href and host attributes; never its state or identity. */
function linkFor(tab: HTMLElement): HTMLElement {
  const doc = tab.ownerDocument;
  const link = doc.createElement('a');
  [...tab.attributes].filter((attr) => copies(attr.name)).forEach((attr) => link.setAttribute(attr.name, attr.value));
  link.className = 'nowo-ui-menu__item nowo-ui-tabs-more__item';
  link.setAttribute('role', 'menuitem');
  link.setAttribute('tabindex', '-1');
  const icon = tab.querySelector('.nowo-ui-tabs__icon');
  if (icon) {
    const copy = icon.cloneNode(true) as Element;
    // The tab keeps its ids: a cloned icon (an SVG with ids) never duplicates one.
    copy.removeAttribute('id');
    copy.querySelectorAll('[id]').forEach((el) => el.removeAttribute('id'));
    link.append(copy);
  }
  const label = doc.createElement('span');
  label.className = 'nowo-ui-tabs-more__item-label';
  label.textContent = (tab.querySelector('.nowo-ui-tabs__label')?.textContent ?? tab.textContent ?? '').trim();
  link.append(label);

  return link;
}

/** Fills the menu with the hidden tabs (on open). */
export function fillMenu(row: MoreRow): HTMLElement[] {
  const links = hiddenTabs(row.strip).map(linkFor);
  row.list.replaceChildren(...links);

  return links;
}

/** Empties the menu (on close): its links never stay in the page next to their tabs. */
export function emptyMenu(row: MoreRow): void {
  row.list.replaceChildren();
}

export function menuItems(row: MoreRow): HTMLElement[] {
  return [...row.list.querySelectorAll<HTMLElement>('[role="menuitem"]')];
}

/** Hides an open menu; with `refocus` the focus goes back to the More button. */
/**
 * 2.88: whether a menu panel is open. The `toggle` event that records an open in `open` is queued, and can come after
 * the next key press (a Tab right after the menu opened): the panel's own `:popover-open` state counts too.
 */
export function isOpen(list: HTMLElement): boolean {
  if (open.has(list)) {
    return true;
  }
  try {
    return list.matches(':popover-open');
  } catch {
    return false;
  }
}

export function closeMenu(row: MoreRow, refocus: boolean): void {
  if (refocus) {
    row.button.focus({ preventScroll: true });
  }
  if (isOpen(row.list)) {
    try {
      row.list.hidePopover();
    } catch {
      // Already hidden (a light dismiss raced with this call).
    }
  }
}

/** Phone / touch, or no Popover API: the row scrolls sideways instead. */
export function scrollMode(): boolean {
  const phone = typeof window.matchMedia === 'function' && window.matchMedia(PHONE_QUERY).matches;

  return phone || typeof HTMLElement.prototype.showPopover !== 'function';
}

/** Scrolls the current tab of a scrolling row into view, moving only the row. */
export function revealCurrent(strip: HTMLElement): void {
  const current = tabsOf(strip).find((tab) => tab.matches(CURRENT));
  if (!current) {
    return;
  }
  const box = strip.getBoundingClientRect();
  const r = current.getBoundingClientRect();
  if (r.left >= box.left - EPSILON && r.right <= box.right + EPSILON) {
    return;
  }
  // Align the tab's inline start (its scroll-snap point, `scroll-snap-align: start`): any other position is pulled to
  // the nearest snap point by `scroll-snap-type: inline proximity` and can leave the tab cut off. The browser clamps.
  strip.scrollLeft += rtlOf(strip) ? r.right - box.right : r.left - box.left;
}

/** Steps a row back to a scrolling row (phones, no Popover API). */
export function disable(row: MoreRow): void {
  closeMenu(row, false);
  row.root.removeAttribute(MORE_READY);
  tabsOf(row.strip).forEach((tab) => {
    tab.removeAttribute(CLIPPED);
    tab.removeAttribute(DISPLACED);
  });
  row.menu.removeAttribute(MORE_SHOWN);
  revealCurrent(row.strip);
}

const pending = new Set<HTMLElement>();
let frame = 0;

/**
 * One frame for every row that changed: writes (displaced tabs back, so every tab can be measured), one read pass,
 * writes (the plans). Rows in scroll mode step back instead.
 */
export function settle(roots: HTMLElement[]): void {
  const rows = roots.filter((root) => root.isConnected).map(rowOf).filter((row): row is MoreRow => null !== row);
  const scroll = scrollMode();
  if (scroll) {
    rows.forEach(disable);

    return;
  }
  rows.forEach((row) => {
    row.root.setAttribute(MORE_READY, '');
    tabsOf(row.strip).forEach((tab) => tab.removeAttribute(DISPLACED));
  });
  const plans = rows.map((row) => plan(measure(row)));
  rows.forEach((row, i) => apply(row, plans[i]));
}

/** rAF-throttled settle of the rows that changed. */
export function scheduleMore(root: HTMLElement): void {
  pending.add(root);
  if (0 !== frame) {
    return;
  }
  frame = requestAnimationFrame(() => {
    frame = 0;
    const roots = [...pending];
    pending.clear();
    settle(roots);
  });
}

let resizer: ResizeObserver | null = null;
const adopted = new WeakSet<HTMLElement>();

/** First sight of a row: observe its size and settle it on the next frame. */
export function adoptMore(root: HTMLElement): void {
  watchMore();
  if (!adopted.has(root)) {
    adopted.add(root);
    const row = rowOf(root);
    if (row) {
      wire(row);
    }
    if (null === resizer && typeof ResizeObserver !== 'undefined') {
      resizer = new ResizeObserver((entries) => entries.forEach((entry) => scheduleMore(entry.target as HTMLElement)));
    }
    resizer?.observe(root);
  }
  scheduleMore(root);
}

/** A row that left the document: stop observing it (a row put back is adopted again). */
export function releaseMore(root: HTMLElement): void {
  if (root.isConnected) {
    return;
  }
  adopted.delete(root);
  resizer?.unobserve(root);
}

export function adoptAllMore(scope: ParentNode = document): void {
  if (scope instanceof HTMLElement && scope.matches(MORE_ROOT)) {
    adoptMore(scope);
  }
  scope.querySelectorAll<HTMLElement>(MORE_ROOT).forEach(adoptMore);
}

function rowsIn(node: Node): HTMLElement[] {
  if (!(node instanceof Element)) {
    return [];
  }

  return [...(node.matches(MORE_ROOT) ? [node as HTMLElement] : []), ...node.querySelectorAll<HTMLElement>(MORE_ROOT)];
}

/**
 * DOM changes: rows added later are adopted; a change in a row's strip (tabs added or removed, a relabelled tab, a new
 * current tab) settles it again; rows removed are released. The runtime's own writes (its markers are not observed,
 * the count and the menu links are outside the strip) never feed it.
 */
export function onMoreMutations(records: MutationRecord[]): void {
  const touched = new Set<HTMLElement>();
  records.forEach((record) => {
    const target = record.target instanceof Element ? record.target : record.target.parentElement;
    const strip = target?.closest(MORE_STRIP);
    const root = strip?.closest<HTMLElement>(MORE_ROOT);
    if (root) {
      touched.add(root);
    }
    record.addedNodes.forEach((node) => rowsIn(node).forEach((r) => touched.add(r)));
    record.removedNodes.forEach((node) => rowsIn(node).forEach(releaseMore));
  });
  touched.forEach((root) => {
    if (root.isConnected) {
      adoptMore(root);
    }
  });
}

/** Where the next keyboard open puts the focus ('first' / 'last'), per menu panel; a pointer open focuses nothing. */
const intent = new WeakMap<HTMLElement, 'first' | 'last'>();

function focusItem(row: MoreRow, which: 'first' | 'last' | number): void {
  const items = menuItems(row);
  const index = 'first' === which ? 0 : 'last' === which ? items.length - 1 : which;
  items[index]?.focus({ preventScroll: true });
}

const elementOf = (target: EventTarget | null): Element | null => (target instanceof Element ? target : null);

function onBeforeToggle(event: Event): void {
  const panel = elementOf(event.target);
  const row = panel?.matches(MORE_LIST) ? rowAround(panel) : null;
  if (row && 'open' === (event as ToggleEvent).newState) {
    fillMenu(row);
  }
}

function onToggle(event: Event): void {
  const panel = elementOf(event.target);
  const row = panel?.matches(MORE_LIST) ? rowAround(panel) : null;
  if (!row) {
    return;
  }
  if ('open' === (event as ToggleEvent).newState) {
    open.add(row.list);
    row.button.setAttribute('aria-expanded', 'true');
    placeBeside(row.button, row.list, { alignLeft: rtlOf(row.root) });
    const which = intent.get(row.list);
    intent.delete(row.list);
    if (which) {
      focusItem(row, which);
    }

    return;
  }
  open.delete(row.list);
  intent.delete(row.list);
  row.button.setAttribute('aria-expanded', 'false');
  // The focus was in the menu (Escape, an item chosen) or fell back to <body> (a click outside on no control): the
  // button gets it back. A click on another control keeps it there.
  const active = document.activeElement;
  const lost = null === active || active === document.body || row.list.contains(active);
  emptyMenu(row);
  if (lost) {
    row.button.focus({ preventScroll: true });
  }
}

function onKeyDown(event: KeyboardEvent): void {
  const el = elementOf(event.target);
  if (!el || event.altKey || event.ctrlKey || event.metaKey) {
    return;
  }
  if (el.matches(MORE_BUTTON)) {
    const row = rowAround(el);
    if (!row) {
      return;
    }
    const which = 'ArrowUp' === event.key ? 'last' : 'ArrowDown' === event.key || 'Enter' === event.key || ' ' === event.key ? 'first' : null;
    if (!which) {
      return;
    }
    if ('ArrowUp' === event.key || 'ArrowDown' === event.key) {
      event.preventDefault();
      if (open.has(row.list)) {
        focusItem(row, which);

        return;
      }
      intent.set(row.list, which);
      (row.button as HTMLButtonElement).click();

      return;
    }
    // Enter / Space: the browser toggles the popover (popovertarget); an open enters the menu.
    intent.set(row.list, which);

    return;
  }
  const item = el.closest<HTMLElement>(`${MORE_LIST} [role="menuitem"]`);
  const row = item ? rowAround(item) : null;
  if (!item || !row) {
    return;
  }
  const items = menuItems(row);
  const index = items.indexOf(item);
  const moves: Record<string, number> = { ArrowDown: (index + 1) % items.length, ArrowUp: (index - 1 + items.length) % items.length, Home: 0, End: items.length - 1 };
  if (event.key in moves) {
    event.preventDefault();
    focusItem(row, moves[event.key]);
  } else if ('Escape' === event.key) {
    event.preventDefault();
    event.stopPropagation();
    closeMenu(row, true);
  } else if ('Tab' === event.key) {
    // 2.88 (WAI menu button): Tab / Shift+Tab close the menu at once. The focus goes back to the button first, so the
    // browser's own Tab (not prevented) moves on from there: to the next tab stop after the menu, or the tab before
    // it. Closing used to wait for a `focusin` elsewhere, which depended on where Tab landed from the popover.
    closeMenu(row, true);
  }
}

/** A pointer press on a More button opens it without entering the menu (only keyboard opens move the focus). */
function onPointerDown(event: PointerEvent): void {
  const button = elementOf(event.target)?.closest(MORE_BUTTON);
  const row = button ? rowAround(button) : null;
  if (row) {
    intent.delete(row.list);
  }
}

/** Hover follows focus in an open menu. */
function onPointerMove(event: PointerEvent): void {
  const item = elementOf(event.target)?.closest<HTMLElement>(`${MORE_LIST} [role="menuitem"]`);
  if (item && document.activeElement !== item) {
    item.focus({ preventScroll: true });
  }
}

/** Choosing an item closes the menu (the link navigates). */
function onClick(event: MouseEvent): void {
  const item = elementOf(event.target)?.closest<HTMLElement>(`${MORE_LIST} [role="menuitem"]`);
  const row = item ? rowAround(item) : null;
  if (row) {
    closeMenu(row, true);
  }
}

/** The focus left an open menu for something else than its button (Tab, a click on another control): close it. */
function onFocusIn(event: FocusEvent): void {
  const el = elementOf(event.target);
  document.querySelectorAll<HTMLElement>(`${MORE_ROOT} ${MORE_LIST}`).forEach((list) => {
    const row = isOpen(list) ? rowAround(list) : null;
    if (row && el && !list.contains(el) && el !== row.button) {
      closeMenu(row, false);
    }
  });
}

function settleAll(): void {
  document.querySelectorAll<HTMLElement>(MORE_ROOT).forEach(scheduleMore);
}

let bound = false;
let watching = false;

/**
 * Starts what only rows need, on the first priority+ row (pages with `scroll_buttons` rows only never pay for it): the
 * DOM observer (tabs added or relabelled, a new current tab) and the hover-follows-focus listener.
 */
function watchMore(): void {
  if (watching) {
    return;
  }
  watching = true;
  document.addEventListener('pointermove', onPointerMove as EventListener);
  if (typeof MutationObserver !== 'undefined') {
    new MutationObserver(onMoreMutations).observe(document.documentElement, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['aria-current', 'class'],
    });
  }
}

/** Rows added to the page later (called by the tabs-overflow observer, which sees every added node): adopted. */
export function discoverMoreRows(records: MutationRecord[]): void {
  if (watching) {
    return;
  }
  records.forEach((record) => record.addedNodes.forEach((node) => rowsIn(node).forEach(adoptMore)));
}

/** Turbo takes its snapshot: an open menu is closed and emptied, so the cached page has no filled list. */
export function closeAllMenus(): void {
  document.querySelectorAll<HTMLElement>(`${MORE_ROOT} ${MORE_LIST}`).forEach((list) => {
    const row = open.has(list) ? rowAround(list) : null;
    if (!row) {
      return;
    }
    try {
      list.hidePopover();
    } catch {
      // Already hidden.
    }
    open.delete(list);
    intent.delete(list);
    row.button.setAttribute('aria-expanded', 'false');
    emptyMenu(row);
  });
}

/** Binds the priority+ rows once (delegated listeners) and adopts the rows on the page. */
export function bindTabsMore(): void {
  if (!bound) {
    bound = true;
    document.addEventListener('beforetoggle', onBeforeToggle, true);
    document.addEventListener('toggle', onToggle, true);
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown as EventListener, true);
    document.addEventListener('click', onClick);
    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('turbo:before-cache', closeAllMenus);
    if (typeof window.matchMedia === 'function') {
      window.matchMedia(PHONE_QUERY).addEventListener('change', settleAll);
    }
    if ('fonts' in document) {
      void document.fonts.ready.then(settleAll);
    }
  }
  adoptAllMore();
}
