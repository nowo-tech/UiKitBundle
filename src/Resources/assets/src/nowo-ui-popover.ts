/**
 * Popover menus (2.4, `popover: true` on the `menu` / `kebab` / `row_actions` partials, or theme.popover_menus).
 * The panel is a native `[popover]` in the browser top layer, so table scrollers and cards never clip it; the
 * toggle is a `<button popovertarget>` (the browser opens / closes it, light-dismisses it on an outside click, no JS
 * needed). This runtime adds, by delegation:
 *  - placement: under the toggle, end edges aligned (2.27: start edges for a root with `nowo-ui-menu--start` or
 *    `data-nowo-ui-popover-align="start"`, the right edge in RTL), flipped above when the viewport has no room below,
 *    kept inside the viewport (`placePopover`);
 *  - `aria-expanded` on the toggle;
 *  - close on scroll (outside the panel) and resize — no stale position — and after choosing an item (a link, a
 *    submit button that does not open a dialog, or 2.27 a `button[data-nowo-ui-menu-button]` hash item);
 *  - Escape closes the open menu first and returns focus to its toggle, without reaching a surrounding dialog (a
 *    dialog opened from inside the menu still closes first).
 * 2.28 `menu_semantics: 'menu'` (root `data-nowo-ui-menu-semantics="menu"`): APG menu button — the panel's entries
 * get `role="none"` / `role="menuitem"` (Action entries rendered by the `action` partial too), opening focuses the
 * first item (the last when opened with ArrowUp from the toggle), ArrowDown / ArrowUp / Home / End move a roving
 * focus, Tab closes the menu.
 * 2.52.2 (WCAG 2.4.3): a click on a menu item is recorded (capture phase, before a host handler forwards it to a
 * hidden dialog trigger) as the invoker of the dialog it opens, so closing that dialog focuses the item, else this
 * menu's toggle (nowo-ui-focus-return.ts).
 * 2.90: `toggle_badge: 'auto'` menus (root `data-nowo-ui-menu-badge="auto"`): the CSS shows the dot while the menu holds
 * a `[data-nowo-ui-badge]` other than "0" / ""; this runtime mirrors that state into the toggle's visually hidden label
 * (`data-nowo-ui-menu-badge-label`, menu.has_updates). The app shell's header «more» menu: an item with
 * `overflow: 'dynamic'` (`[data-nowo-ui-header-item][data-nowo-ui-overflow-dynamic]`) is moved when the host flips its
 * `data-nowo-ui-overflow` ("1" = first in the panel, else last in the row, just before the toggle) — the same element,
 * with `moveBefore()` where supported (state and focus kept), else `insertBefore()` (focus restored); an open panel
 * left empty closes and the focus goes to the last row item. One MutationObserver, on those two attributes only.
 * Markup: `[data-nowo-ui-popover-menu]` root, `[data-nowo-ui-popover-trigger]` toggle, `[data-nowo-ui-popover-panel]`
 * panel. Ported from the symfony-beacon `popover_menu` Stimulus controller. No inline handlers (CSP).
 * 2.94 (a fix): the <details> menus (`menu` without `popover`, the <details> `kebab`) get their panel promoted to the
 * top layer while open, anchored to the toggle and flipped (nowo-ui-menu-layer.ts), so no scroller or card clips them.
 * 2.95 (TB-ROW-MENU-TOP-LAYER): an open panel is placed again when its size changes (a submenu or a nested <details>
 * unfolds, items are injected): one ResizeObserver per open panel runs `placePopover()` (below, above when there is no
 * room below, kept inside the viewport horizontally). It is disconnected when the panel closes or leaves the page, and on
 * `turbo:before-cache` every open panel is closed (so no observer or window listener outlives a Turbo visit).
 */

export const ROOT = '[data-nowo-ui-popover-menu]';
export const TRIGGER = '[data-nowo-ui-popover-trigger]';
export const PANEL = '[data-nowo-ui-popover-panel]';
import { bindFocusReturn } from './nowo-ui-focus-return';
import { closeWithEffect, finishClosing, isClosing } from './nowo-ui-motion-core';
import { bindMenuLayer } from './nowo-ui-menu-layer';
import { placeBeside } from './nowo-ui-popover-core';
import { announceScript } from './script-banner';

declare const __UI_KIT_BUILD_TIME__: string;

announceScript('ui-kit/popover', typeof __UI_KIT_BUILD_TIME__ !== 'undefined' ? __UI_KIT_BUILD_TIME__ : undefined);

export { EDGE_PX, GAP_PX } from './nowo-ui-popover-core';

/** Root marker of APG menus (2.28). */
export const MENU_SEMANTICS = '[data-nowo-ui-menu-semantics="menu"]';

/** Whether a panel follows the APG menu pattern. */
export function isMenu(panel: HTMLElement): boolean {
  return panel.closest(ROOT)?.matches(MENU_SEMANTICS) === true;
}

/**
 * The menu items of a panel (one control per entry), with their roles set; disabled controls are skipped.
 * 2.61: a panel without <li> entries (the `kebab` partial with `menu_semantics: 'menu'`) uses its own
 * [role="menuitem"] controls, direct or inside a [data-nowo-ui-menu-row] group, in document order.
 */
export function menuItems(panel: HTMLElement): HTMLElement[] {
  const items: HTMLElement[] = [];
  if (panel.querySelector(':scope > li') === null) {
    panel.querySelectorAll<HTMLElement>(':scope > [role="menuitem"], :scope > [data-nowo-ui-menu-row] > [role="menuitem"]').forEach((control) => {
      control.setAttribute('tabindex', '-1');
      items.push(control);
    });
    return items;
  }
  panel.querySelectorAll<HTMLElement>(':scope > li').forEach((li) => {
    li.setAttribute('role', 'none');
    const control = li.querySelector<HTMLElement>('a[href], button:not([disabled]), input[type="submit"]:not([disabled])');
    if (!control) {
      return;
    }
    control.setAttribute('role', 'menuitem');
    control.setAttribute('tabindex', '-1');
    items.push(control);
  });
  return items;
}

/** Moves the roving focus of a menu: `first`, `last`, or one step `next` / `prev` (wrapping). */
export function moveFocus(panel: HTMLElement, where: 'first' | 'last' | 'next' | 'prev'): HTMLElement | null {
  const items = menuItems(panel);
  if (items.length === 0) {
    return null;
  }
  const current = items.indexOf(document.activeElement as HTMLElement);
  let index = 0;
  if (where === 'last') {
    index = items.length - 1;
  } else if (where === 'next') {
    index = current === -1 ? 0 : (current + 1) % items.length;
  } else if (where === 'prev') {
    index = current === -1 ? items.length - 1 : (current - 1 + items.length) % items.length;
  }
  const target = items[index] ?? null;
  target?.focus();
  return target;
}

/** Where to put focus when a menu opens (ArrowUp on the toggle = the last item). */
let openFocus: 'first' | 'last' = 'first';

/** Panels opened through this runtime (the `toggle` event), most recent last. */
const openPanels: HTMLElement[] = [];

/** 2.95: the ResizeObserver of each open panel (re-places it when it grows or shrinks). */
const resizeObservers = new Map<HTMLElement, ResizeObserver>();

/** 2.95: watches an open panel's size and places it again against its toggle on every change. */
function watchSize(panel: HTMLElement, trigger: HTMLElement): void {
  if (resizeObservers.has(panel) || typeof ResizeObserver !== 'function') {
    return;
  }
  const observer = new ResizeObserver(() => {
    // A panel removed from the page while open (Turbo Stream, re-render) is dropped with its observer.
    if (!panel.isConnected) {
      forget(panel);
      return;
    }
    if (openPanels.includes(panel) && isShown(panel)) {
      placePopover(trigger, panel);
    }
  });
  observer.observe(panel);
  resizeObservers.set(panel, observer);
}

/** 2.95: stops watching a panel's size (closed, forgotten). */
function unwatchSize(panel: HTMLElement): void {
  resizeObservers.get(panel)?.disconnect();
  resizeObservers.delete(panel);
}

/** 2.95: the panels whose size is watched (tests). */
export function watchedPanels(): HTMLElement[] {
  return [...resizeObservers.keys()];
}

/** The toggle of a panel: the root's trigger, else any `[popovertarget="<id>"]`. */
export function triggerOf(panel: HTMLElement): HTMLElement | null {
  const fromRoot = panel.closest(ROOT)?.querySelector<HTMLElement>(TRIGGER);
  if (fromRoot) {
    return fromRoot;
  }
  if (!panel.id) {
    return null;
  }
  return [...document.querySelectorAll<HTMLElement>('[popovertarget]')].find((el) => el.getAttribute('popovertarget') === panel.id) ?? null;
}

/** Root selector of the menus whose panel aligns with the toggle's start edge (2.27). */
export const ALIGN_START = '.nowo-ui-menu--start, [data-nowo-ui-popover-align="start"]';

/** Whether the panel's left edge follows the toggle's left edge: start-aligned menus in left-to-right text. */
function alignsLeft(trigger: HTMLElement, panel: HTMLElement): boolean {
  if (!panel.closest(ROOT)?.matches(ALIGN_START)) {
    return false;
  }
  return getComputedStyle(trigger).direction !== 'rtl';
}

/** Below the trigger, end edges aligned (start edges for start-aligned menus); above it when the viewport has no room
 * below; kept inside the viewport. */
export function placePopover(trigger: HTMLElement, panel: HTMLElement): void {
  placeBeside(trigger, panel, { alignLeft: alignsLeft(trigger, panel) });
}

/** Hides a panel (no-op when it is not open or the browser lacks the Popover API). */
export function closePopover(panel: HTMLElement): void {
  const index = openPanels.indexOf(panel);
  if (index === -1) {
    return;
  }
  if (typeof panel.hidePopover === 'function') {
    closeWithEffect(panel, () => {
      try {
        panel.hidePopover();
      } catch {
        // already hidden (InvalidStateError)
      }
    });
  }
  forget(panel);
}

function forget(panel: HTMLElement): void {
  const index = openPanels.indexOf(panel);
  if (index !== -1) {
    openPanels.splice(index, 1);
  }
  unwatchSize(panel);
  triggerOf(panel)?.setAttribute('aria-expanded', 'false');
  if (openPanels.length === 0) {
    window.removeEventListener('scroll', onMove, true);
    window.removeEventListener('resize', onMove);
  }
}

/** Whether the browser still shows a panel. Without the Popover API it cannot tell: then this runtime's own list decides. */
function isShown(panel: HTMLElement): boolean {
  return typeof panel.showPopover !== 'function' || panel.matches(':popover-open');
}

/** Whether a panel is currently open through this runtime. */
export function isOpen(panel: HTMLElement): boolean {
  return openPanels.includes(panel);
}

function onToggle(event: Event): void {
  const panel = event.target;
  if (!(panel instanceof HTMLElement) || !panel.matches(PANEL)) {
    return;
  }
  if ((event as Event & { newState?: string }).newState === 'open') {
    if (!openPanels.includes(panel)) {
      openPanels.push(panel);
    }
    const trigger = triggerOf(panel);
    trigger?.setAttribute('aria-expanded', 'true');
    if (trigger) {
      placePopover(trigger, panel);
      watchSize(panel, trigger);
    }
    if (isMenu(panel)) {
      moveFocus(panel, openFocus);
    }
    openFocus = 'first';
    window.addEventListener('scroll', onMove, true);
    window.addEventListener('resize', onMove);
  } else {
    forget(panel);
  }
}

function onMove(event: Event): void {
  [...openPanels].forEach((panel) => {
    if (event.type === 'scroll' && event.target instanceof Node && panel.contains(event.target)) {
      return;
    }
    closePopover(panel);
  });
}

/** 2.28 APG menus: arrow keys on the toggle open the menu; inside it they move the roving focus; Tab closes. */
function onMenuKeydown(event: KeyboardEvent): boolean {
  const active = document.activeElement;
  if (!(active instanceof HTMLElement)) {
    return false;
  }
  const trigger = active.closest<HTMLElement>(TRIGGER);
  const triggerPanel = trigger ? (trigger.closest(ROOT)?.querySelector<HTMLElement>(PANEL) ?? null) : null;
  if (trigger && triggerPanel && isMenu(triggerPanel) && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
    event.preventDefault();
    if (isOpen(triggerPanel)) {
      moveFocus(triggerPanel, event.key === 'ArrowDown' ? 'first' : 'last');
    } else if (typeof triggerPanel.showPopover === 'function') {
      openFocus = event.key === 'ArrowDown' ? 'first' : 'last';
      triggerPanel.showPopover();
    }
    return true;
  }
  const panel = active.closest<HTMLElement>(PANEL);
  if (!panel || !isMenu(panel) || !isOpen(panel)) {
    return false;
  }
  const moves: Record<string, 'first' | 'last' | 'next' | 'prev'> = { ArrowDown: 'next', ArrowUp: 'prev', Home: 'first', End: 'last' };
  const move = moves[event.key];
  if (move) {
    event.preventDefault();
    moveFocus(panel, move);
    return true;
  }
  if (event.key === 'Tab') {
    closePopover(panel);
  }
  return false;
}

function onKeydown(event: KeyboardEvent): void {
  if (onMenuKeydown(event)) {
    return;
  }
  if (event.key !== 'Escape') {
    return;
  }
  // A panel the browser closed without a `toggle` reaching us (WebKit, on a modal opening from the menu) must not take this Escape.
  [...openPanels].filter((open) => !isShown(open)).forEach(forget);
  if (openPanels.length === 0) {
    return;
  }
  const panel = openPanels[openPanels.length - 1]!;
  const active = document.activeElement;
  // A dialog opened from inside the menu (confirm) is on top: let it close first.
  const innerDialog = active instanceof Element ? active.closest('dialog[open]') : null;
  if (innerDialog && panel.contains(innerDialog)) {
    return;
  }
  event.preventDefault();
  event.stopImmediatePropagation();
  closePopover(panel);
  triggerOf(panel)?.focus();
}

function onClick(event: MouseEvent): void {
  const target = event.target;
  if (!(target instanceof Element)) {
    return;
  }
  const item = target.closest('a[href], button[type="submit"], input[type="submit"], button[data-nowo-ui-menu-button]');
  const panel = item?.closest<HTMLElement>(PANEL);
  if (!item || !panel || item.hasAttribute('data-nowo-ui-dialog-open')) {
    return;
  }
  // A submit inside a dialog opened from the menu (confirm): the dialog handles it.
  const dialog = item.closest('dialog');
  if (dialog && panel.contains(dialog)) {
    return;
  }
  closePopover(panel);
  // As Escape does: a second Enter must not reach this item during the fade. A handler that already moved focus keeps it.
  if (panel.contains(document.activeElement)) {
    triggerOf(panel)?.focus();
  }
}

/** A toggle clicked during its menu's fade means open: the fade ends first, so that the browser's own toggle opens the panel. */
function onTriggerClick(event: MouseEvent): void {
  const target = event.target;
  const trigger = target instanceof Element ? target.closest('[popovertarget]') : null;
  const panel = document.getElementById(trigger?.getAttribute('popovertarget') ?? '');
  if (panel?.matches(PANEL) && isClosing(panel)) {
    finishClosing(panel);
  }
}

/** 2.90: menus whose toggle dot follows the badges inside them (`toggle_badge: 'auto'`). */
export const BADGE_ROOT = '[data-nowo-ui-menu-badge="auto"]';
/** A host badge that counts: `data-nowo-ui-badge` other than "0" or "". */
export const BADGE_ACTIVE = '[data-nowo-ui-badge]:not([data-nowo-ui-badge="0"]):not([data-nowo-ui-badge=""])';
export const HEADER_ITEM = '[data-nowo-ui-header-item]';
export const DYNAMIC_ITEM = '[data-nowo-ui-header-item][data-nowo-ui-overflow-dynamic]';
export const HEADER_MORE = '[data-nowo-ui-header-more]';
export const HEADER_PANEL = '[data-nowo-ui-header-overflow]';
export const OVERFLOW_ATTR = 'data-nowo-ui-overflow';
export const BADGE_ATTR = 'data-nowo-ui-badge';
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** Mirrors an `auto` menu's badge state into its toggle's hidden label (", New items" while a badge counts, else ""). */
export function syncBadge(root: Element): void {
  const label = root.querySelector<HTMLElement>(':scope > summary > [data-nowo-ui-menu-badge-label], :scope > [data-nowo-ui-popover-trigger] > [data-nowo-ui-menu-badge-label]');
  if (!label) {
    return;
  }
  const text = root.querySelector(BADGE_ACTIVE) ? `, ${label.getAttribute('data-nowo-ui-menu-badge-label') ?? ''}` : '';
  if (label.textContent !== text) {
    label.textContent = text;
  }
}

/** Every `auto` badge menu of the page. */
export function syncBadges(): void {
  document.querySelectorAll(BADGE_ROOT).forEach(syncBadge);
}

type MoveBeforeParent = Node & { moveBefore?: (node: Node, child: Node | null) => void };

/** `moveBefore()` (an atomic move: focus, animations and iframes kept) where supported, else `insertBefore()`. */
export function moveNode(parent: Node, node: Node, before: Node | null): void {
  const target = parent as MoveBeforeParent;
  if (typeof target.moveBefore === 'function') {
    try {
      target.moveBefore(node, before);
      return;
    } catch {
      // e.g. a HierarchyRequestError for a node that cannot move atomically: the plain move below
    }
  }
  parent.insertBefore(node, before);
}

function panelShown(panel: HTMLElement): boolean {
  if (isOpen(panel)) {
    return true;
  }
  try {
    return typeof panel.showPopover === 'function' && panel.matches(':popover-open');
  } catch {
    return false;
  }
}

/**
 * Puts a dynamic header item where its `data-nowo-ui-overflow` says: "1" = first in the «more» panel, anything else =
 * last in the row, just before the toggle. Returns whether it moved.
 */
export function placeDynamicItem(item: HTMLElement): boolean {
  const inPanel = item.parentElement?.closest<HTMLElement>(HEADER_PANEL) ?? null;
  const more = inPanel ? inPanel.closest<HTMLElement>(HEADER_MORE) : (item.parentElement?.querySelector<HTMLElement>(`:scope > ${HEADER_MORE}`) ?? null);
  const panel = more?.querySelector<HTMLElement>(`:scope > ${HEADER_PANEL}`) ?? null;
  const row = more?.parentElement ?? null;
  if (!more || !panel || !row) {
    return false;
  }
  const wantPanel = item.getAttribute(OVERFLOW_ATTR) === '1';
  if (wantPanel === (inPanel !== null)) {
    return false;
  }
  const active = document.activeElement;
  const focused = active instanceof HTMLElement && item.contains(active) ? active : null;
  if (wantPanel) {
    moveNode(panel, item, panel.firstChild);
  } else {
    moveNode(row, item, more);
  }
  if (focused && focused.isConnected && document.activeElement !== focused) {
    focused.focus();
  }
  if (focused && wantPanel && !panelShown(panel) && !focusVisible(focused)) {
    // ZQI-L1: the control went into a closed panel (below the breakpoint it is hidden), so focus() did nothing and the
    // focus fell to <body>: the «more» toggle, which now holds the control, takes it.
    more.querySelector<HTMLElement>(':scope > [popovertarget]')?.focus();
  }
  if (!wantPanel && panel.querySelector(HEADER_ITEM) === null && panelShown(panel)) {
    closeEmptyPanel(panel, more, item);
  }
  return true;
}

/** Whether the element holds the focus and is rendered (`checkVisibility()` where supported). */
function focusVisible(element: HTMLElement): boolean {
  if (document.activeElement !== element) {
    return false;
  }
  return typeof element.checkVisibility !== 'function' || element.checkVisibility();
}

/** Hides a panel now: through this runtime when it opened it, else the browser's own popover state. */
function hidePanel(panel: HTMLElement, instant = false): void {
  if (isOpen(panel)) {
    closePopover(panel);
    if (instant) {
      finishClosing(panel);
    }
    return;
  }
  try {
    panel.hidePopover?.();
  } catch {
    // already hidden
  }
}

/** An open panel that lost its last item: close it; focus left in it, on the (now hidden) toggle or lost goes to the last row item. */
function closeEmptyPanel(panel: HTMLElement, more: HTMLElement, item: HTMLElement): void {
  const active = document.activeElement;
  const lost = !(active instanceof HTMLElement) || active === document.body || panel.contains(active) || more.contains(active);
  if (lost) {
    // The moved item now is the last row item, right before the toggle.
    item.querySelector<HTMLElement>(FOCUSABLE)?.focus();
  }
  hidePanel(panel);
}

/** `header_overflow_at` preset => the width above which its items sit in the row (the CSS `@media (width > …)`). */
export const HEADER_BREAKPOINTS: Readonly<Record<string, string>> = { phone: '40rem', narrow: '48rem', tablet: '64rem' };

/**
 * ZQI-N1: a «more» panel left open below its breakpoint would float in the top layer once the window widens past it
 * (its items are back in the row): close it at once, keeping the focus on a control that was inside it.
 */
export function closeWidenedPanels(at: string): void {
  document.querySelectorAll<HTMLElement>(`[data-nowo-ui-header-more="${at}"] > ${HEADER_PANEL}`).forEach((panel) => {
    if (!panelShown(panel)) {
      return;
    }
    const active = document.activeElement;
    const inside = active instanceof HTMLElement && panel.contains(active) ? active : null;
    hidePanel(panel, true);
    if (inside && inside.isConnected && document.activeElement !== inside) {
      inside.focus();
    }
  });
}

let mediaBound = false;

function watchBreakpoints(): void {
  if (mediaBound || typeof window.matchMedia !== 'function') {
    return;
  }
  mediaBound = true;
  Object.entries(HEADER_BREAKPOINTS).forEach(([at, width]) => {
    window.matchMedia(`(width > ${width})`).addEventListener('change', (event) => {
      if (event.matches) {
        closeWidenedPanels(at);
      }
    });
  });
}

/** Dynamic items whose attribute changed before this runtime ran, and the `auto` labels. */
export function refreshMenuState(): void {
  document.querySelectorAll<HTMLElement>(DYNAMIC_ITEM).forEach((item) => placeDynamicItem(item));
  syncBadges();
}

/** The `auto` badge menus a childList record touches: the one around its target, or menus it inserted whole. */
function badgeRootsOf(record: MutationRecord, roots: Set<Element>): void {
  const target = record.target;
  if (!(target instanceof Element) || target.closest('[data-nowo-ui-menu-badge-label]')) {
    // The label's own text (written by syncBadge) never re-syncs: no loop.
    return;
  }
  const around = target.closest(BADGE_ROOT);
  if (around) {
    roots.add(around);
    return;
  }
  record.addedNodes.forEach((node) => {
    if (node instanceof Element) {
      if (node.matches(BADGE_ROOT)) {
        roots.add(node);
      }
      node.querySelectorAll(BADGE_ROOT).forEach((root) => roots.add(root));
    }
  });
}

function onMutations(records: MutationRecord[]): void {
  let badges = false;
  const roots = new Set<Element>();
  records.forEach((record) => {
    const target = record.target;
    if (record.type === 'childList') {
      // ZQI-L2: badge nodes inserted, removed or replaced (a Turbo Stream, innerHTML) inside an `auto` menu.
      badgeRootsOf(record, roots);
      return;
    }
    if (!(target instanceof HTMLElement)) {
      return;
    }
    if (record.attributeName === OVERFLOW_ATTR) {
      if (target.matches(DYNAMIC_ITEM)) {
        badges = placeDynamicItem(target) || badges;
      }
      return;
    }
    if (record.attributeName === BADGE_ATTR) {
      badges = true;
    }
  });
  if (badges) {
    syncBadges();
    return;
  }
  roots.forEach(syncBadge);
}

let observer: MutationObserver | null = null;

/**
 * Starts the one observer (`data-nowo-ui-overflow` and `data-nowo-ui-badge` attributes, plus child lists, which only
 * `auto` badge menus act on) and the breakpoint watch, and settles the current state.
 */
export function observeMenuState(): void {
  watchBreakpoints();
  if (observer || typeof MutationObserver === 'undefined') {
    return;
  }
  observer = new MutationObserver(onMutations);
  observer.observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: [OVERFLOW_ATTR, BADGE_ATTR] });
  refreshMenuState();
}

/** Whether the observer runs (tests). */
export function isObserving(): boolean {
  return observer !== null;
}

/** Test only: stops the observer so a test can start from a clean state (pages never need it). */
export function disconnectMenuState(): void {
  observer?.disconnect();
  observer = null;
}

/**
 * 2.95: before Turbo caches the page, every open panel closes (its ResizeObserver disconnected, the window scroll /
 * resize listeners removed), so a snapshot holds closed menus and nothing outlives the visit.
 */
export function beforeCache(): void {
  [...openPanels].forEach((panel) => {
    if (typeof panel.hidePopover === 'function') {
      try {
        panel.hidePopover();
      } catch {
        // already hidden (InvalidStateError)
      }
    }
    forget(panel);
  });
}

let bound = false;

export function bindNowoUiPopover(): void {
  if (bound) {
    return;
  }
  bound = true;
  bindFocusReturn();
  bindMenuLayer();
  // `toggle` does not bubble: listen in the capture phase. Escape in the capture phase too, so the menu closes
  // before a surrounding dialog handles the key.
  document.addEventListener('toggle', onToggle, true);
  document.addEventListener('keydown', onKeydown, true);
  document.addEventListener('click', onTriggerClick, true);
  document.addEventListener('click', onClick);
  // 2.90: `auto` badges and dynamic header items; again after a Turbo visit swapped the body.
  document.addEventListener('turbo:load', refreshMenuState);
  document.addEventListener('turbo:before-cache', beforeCache);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', observeMenuState, { once: true });
  } else {
    observeMenuState();
  }
}

bindNowoUiPopover();
