import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import * as more from './nowo-ui-tabs-more';

/** Manual animation frames. */
const frames = {
  queue: new Map<number, FrameRequestCallback>(),
  next: 1,
  run(): void {
    const list = [...this.queue.values()];
    this.queue.clear();
    list.forEach((cb) => cb(0));
  },
};

let resizeCallback: ResizeObserverCallback | null = null;
const observed: Element[] = [];
const unobserved: Element[] = [];

class FakeResizeObserver {
  constructor(cb: ResizeObserverCallback) {
    resizeCallback = cb;
  }

  observe(el: Element): void {
    observed.push(el);
  }

  unobserve(el: Element): void {
    unobserved.push(el);
  }

  disconnect(): void {}
}

/** Phone query result and listeners (the runtime listens for its changes). */
const media = { phone: false, listeners: [] as (() => void)[] };

const rect = (left: number, width: number): DOMRect => ({ left, right: left + width, width, top: 0, bottom: 40, height: 40, x: left, y: 0, toJSON: () => ({}) }) as DOMRect;

const MARKUP = (current = 0, count = 8, extra = ''): string => `
  <div class="nowo-ui-tabs-more nowo-ui-tabs-more--primary" data-nowo-ui-tabs-more${extra}>
    <nav class="nowo-ui-tabs" aria-label="Sections" data-nowo-ui-tabs-more-strip>
      ${Array.from(
        { length: count },
        (_, i) =>
          `<a class="nowo-ui-tabs__item${i === current ? ' nowo-ui-tabs__item--active' : ''}" href="/t${i}" id="tab-${i}" data-testid="tab-${i}" data-turbo-frame="main"${i === current ? ' aria-current="page"' : ''}>${
            1 === i ? '<span class="nowo-ui-tabs__icon" aria-hidden="true"><i class="bi bi-gear"></i></span><span class="nowo-ui-tabs__label">Tab 1</span>' : `Tab ${i}`
          }</a>`,
      ).join('')}
    </nav>
    <div class="nowo-ui-tabs-more__menu" data-nowo-ui-tabs-more-menu>
      <button type="button" id="m-toggle" popovertarget="m-menu" aria-haspopup="menu" aria-expanded="false" data-nowo-ui-tabs-more-button>More<span data-nowo-ui-tabs-more-count></span></button>
      <div id="m-menu" popover role="menu" aria-labelledby="m-toggle" data-nowo-ui-tabs-more-list></div>
    </div>
  </div>`;

interface Layout {
  /** Room of the row (the root's inner width). */
  room: number;
  /** Width of each tab (laid out one after the other with `gap`). */
  widths: number[];
  gap?: number;
  /** Width of the More button's wrapper and its margin-inline-start. */
  button?: number;
  margin?: string;
  rtl?: boolean;
}

/** Fakes the layout of a row: every tab laid out from the strip's start, whatever the runtime marked. */
function layout(root: HTMLElement, l: Layout): void {
  const strip = root.querySelector<HTMLElement>('[data-nowo-ui-tabs-more-strip]')!;
  const menu = root.querySelector<HTMLElement>('[data-nowo-ui-tabs-more-menu]')!;
  Object.defineProperty(root, 'clientWidth', { configurable: true, get: () => l.room });
  strip.getBoundingClientRect = () => rect(0, l.room);
  menu.getBoundingClientRect = () => rect(0, l.button ?? 80);
  let at = 0;
  [...strip.children].forEach((tab, i) => {
    const start = at;
    const width = l.widths[i];
    at += width + (l.gap ?? 0);
    (tab as HTMLElement).getBoundingClientRect = () => (l.rtl ? rect(l.room - start - width, width) : rect(start, width));
  });
  if (l.rtl) {
    root.setAttribute('dir', 'rtl');
  }
}

function mount(html = MARKUP(), l: Layout = { room: 400, widths: Array(8).fill(100) }): { root: HTMLElement; strip: HTMLElement; menu: HTMLElement; button: HTMLButtonElement; list: HTMLElement; tabs: HTMLElement[]; row: more.MoreRow } {
  document.body.innerHTML = html;
  const root = document.querySelector<HTMLElement>('[data-nowo-ui-tabs-more]')!;
  layout(root, l);
  const row = more.rowOf(root)!;

  return { root, row, strip: row.strip, menu: row.menu, button: row.button as HTMLButtonElement, list: row.list, tabs: more.tabsOf(row.strip) };
}

function toggle(list: HTMLElement, newState: 'open' | 'closed', type = 'toggle'): void {
  const event = new Event(type, { bubbles: false });
  Object.assign(event, { newState, oldState: 'open' === newState ? 'closed' : 'open' });
  list.dispatchEvent(event);
}

/** Opens a row's menu the way the browser does: beforetoggle, then toggle. */
function openMenu(list: HTMLElement): void {
  toggle(list, 'open', 'beforetoggle');
  toggle(list, 'open');
}

const key = (el: Element, k: string, init: KeyboardEventInit = {}): KeyboardEvent => {
  const event = new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true, ...init });
  el.dispatchEvent(event);

  return event;
};

/** Lets every pending MutationObserver delivery run. */
const tick = (): Promise<void> => new Promise((resolve) => setTimeout(resolve, 0));

let fontsReady: () => void = () => undefined;

beforeAll(() => {
  vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => {
    const id = frames.next++;
    frames.queue.set(id, cb);
    return id;
  });
  vi.stubGlobal('ResizeObserver', FakeResizeObserver);
  vi.stubGlobal(
    'matchMedia',
    vi.fn((q: string) => ({
      get matches() {
        return media.phone && q === more.PHONE_QUERY;
      },
      media: q,
      addEventListener: (_: string, cb: () => void) => media.listeners.push(cb),
      removeEventListener: vi.fn(),
    })),
  );
  Object.defineProperty(document, 'fonts', { configurable: true, value: { ready: new Promise<void>((resolve) => (fontsReady = resolve)) } });
  HTMLElement.prototype.showPopover = vi.fn();
  HTMLElement.prototype.hidePopover = vi.fn(function (this: HTMLElement) {
    toggle(this, 'closed');
  });
  more.bindTabsMore();
  more.bindTabsMore();
});

describe('nowo-ui-tabs-more', () => {
  beforeEach(() => {
    frames.run();
    media.phone = false;
    observed.length = 0;
    unobserved.length = 0;
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  describe('plan', () => {
    const spans = (widths: number[]): { s: number; e: number }[] => {
      let at = 0;
      return widths.map((w) => {
        const span = { s: at, e: at + w };
        at += w;
        return span;
      });
    };

    it('hides nothing when every tab fits without the button, or with no tab', () => {
      expect(more.plan({ spans: spans([100, 100]), room: 200, roomWithButton: 120, current: 0 })).toEqual({ displaced: [], clipped: [] });
      expect(more.plan({ spans: [], room: 0, roomWithButton: 0, current: -1 })).toEqual({ displaced: [], clipped: [] });
    });

    it('clips the tabs past the room the button leaves', () => {
      expect(more.plan({ spans: spans([100, 100, 100, 100]), room: 300, roomWithButton: 220, current: 0 })).toEqual({ displaced: [], clipped: [2, 3] });
      // Without a current tab: the same prefix rule.
      expect(more.plan({ spans: spans([100, 100, 100]), room: 250, roomWithButton: 150, current: -1 })).toEqual({ displaced: [], clipped: [1, 2] });
    });

    it('keeps the current tab: the tabs before it leave, closest first, and the tabs after it move back', () => {
      // Tab 5 (500–600) in 320px: tabs 4, 3 and 2 leave (5 then spans 200–300); 6 (300–400 after the shift) is clipped.
      expect(more.plan({ spans: spans(Array(8).fill(100)), room: 400, roomWithButton: 320, current: 5 })).toEqual({ displaced: [2, 3, 4], clipped: [6, 7] });
      // The current tab right after the room: only its neighbour leaves, the next tab then fits.
      expect(more.plan({ spans: spans([100, 100, 100, 50]), room: 340, roomWithButton: 300, current: 3 })).toEqual({ displaced: [2], clipped: [] });
    });

    it('a current tab wider than the row stays, after every tab before it left', () => {
      expect(more.plan({ spans: spans([100, 500, 100]), room: 400, roomWithButton: 300, current: 1 })).toEqual({ displaced: [0], clipped: [2] });
    });
  });

  describe('settling a row', () => {
    it('marks the hidden tabs, shows the button with their count, never hides the current tab', () => {
      const { root, menu, tabs } = mount(MARKUP(6));
      more.adoptMore(root);
      expect(observed).toContain(root);
      frames.run();
      expect(root.hasAttribute(more.MORE_READY)).toBe(true);
      // 800px of tabs in 400 (320 with the 80px button): tab 6 stays (it ends at 300 once 2–5 left); 7 is clipped.
      expect(tabs.filter((t) => t.hasAttribute(more.DISPLACED)).map((t) => t.id)).toEqual(['tab-2', 'tab-3', 'tab-4', 'tab-5']);
      expect(tabs.filter((t) => t.hasAttribute(more.CLIPPED)).map((t) => t.id)).toEqual(['tab-7']);
      expect(tabs[6].hasAttribute(more.CLIPPED) || tabs[6].hasAttribute(more.DISPLACED)).toBe(false);
      expect(menu.hasAttribute(more.MORE_SHOWN)).toBe(true);
      expect(menu.querySelector('[data-nowo-ui-tabs-more-count]')!.textContent).toBe('5');
      expect(more.hiddenTabs(more.rowOf(root)!.strip).map((t) => t.id)).toEqual(['tab-2', 'tab-3', 'tab-4', 'tab-5', 'tab-7']);
    });

    it('a wider row takes the tabs back, hides the button and empties the count', () => {
      const l: Layout = { room: 400, widths: Array(8).fill(100) };
      const { root, menu, tabs } = mount(MARKUP(0), l);
      more.adoptMore(root);
      frames.run();
      expect(menu.hasAttribute(more.MORE_SHOWN)).toBe(true);
      l.room = 900;
      layout(root, l);
      resizeCallback!([{ target: root } as unknown as ResizeObserverEntry], {} as ResizeObserver);
      frames.run();
      expect(tabs.some((t) => t.hasAttribute(more.CLIPPED) || t.hasAttribute(more.DISPLACED))).toBe(false);
      expect(menu.hasAttribute(more.MORE_SHOWN)).toBe(false);
      expect(menu.querySelector('[data-nowo-ui-tabs-more-count]')!.textContent).toBe('');
    });

    it('reads the button margin (a non-length counts as none) and right-to-left rows', () => {
      const { root, row } = mount(MARKUP(0, 4), { room: 300, widths: [100, 100, 100, 100], button: 60, rtl: true });
      const spy = vi.spyOn(window, 'getComputedStyle');
      spy.mockReturnValue({ marginInlineStart: '4px', direction: 'rtl' } as unknown as CSSStyleDeclaration);
      expect(more.measure(row)).toMatchObject({ room: 300, roomWithButton: 236, current: 0, spans: [{ s: 0, e: 100 }, { s: 100, e: 200 }, { s: 200, e: 300 }, { s: 300, e: 400 }] });
      spy.mockReturnValue({ marginInlineStart: 'auto', direction: 'ltr' } as unknown as CSSStyleDeclaration);
      root.removeAttribute('dir');
      expect(more.measure(row).roomWithButton).toBe(240);
      spy.mockRestore();
      root.setAttribute('dir', 'ltr');
      expect(more.measure(row).spans[1]).toEqual({ s: 100, e: 200 });
    });

    it('skips rows that left the page or miss a part', () => {
      const { root } = mount();
      root.querySelector('[data-nowo-ui-tabs-more-list]')!.remove();
      expect(more.rowOf(root)).toBeNull();
      more.settle([root, document.createElement('div')]);
      expect(root.hasAttribute(more.MORE_READY)).toBe(false);
      more.adoptAllMore(root);
      frames.run();
      expect(root.hasAttribute(more.MORE_READY)).toBe(false);
    });

    it('phones (and browsers without the Popover API) scroll the row instead, with the current tab in view', () => {
      const { root, strip, menu, tabs } = mount(MARKUP(6));
      more.adoptMore(root);
      frames.run();
      expect(menu.hasAttribute(more.MORE_SHOWN)).toBe(true);
      media.phone = true;
      media.listeners.forEach((cb) => cb());
      // Tab 6 (600–700) lies past the 400px row: the row scrolls to the tab's start (its snap point), 600.
      strip.scrollLeft = 0;
      let scrolled = 0;
      Object.defineProperty(strip, 'scrollLeft', { configurable: true, get: () => scrolled, set: (v: number) => (scrolled = v) });
      frames.run();
      expect(root.hasAttribute(more.MORE_READY)).toBe(false);
      expect(menu.hasAttribute(more.MORE_SHOWN)).toBe(false);
      expect(tabs.some((t) => t.hasAttribute(more.CLIPPED) || t.hasAttribute(more.DISPLACED))).toBe(false);
      expect(scrolled).toBe(600);
      // A current tab before the visible part scrolls back; one in view, or none, does not move the row.
      tabs[6].getBoundingClientRect = () => rect(-50, 100);
      more.revealCurrent(strip);
      expect(scrolled).toBe(550);
      tabs[6].getBoundingClientRect = () => rect(10, 100);
      more.revealCurrent(strip);
      expect(scrolled).toBe(550);
      // Right-to-left: the start is the right edge.
      root.setAttribute('dir', 'rtl');
      tabs[6].getBoundingClientRect = () => rect(380, 100);
      more.revealCurrent(strip);
      expect(scrolled).toBe(630);
      root.removeAttribute('dir');
      tabs[6].removeAttribute('aria-current');
      tabs[6].classList.remove('nowo-ui-tabs__item--active');
      more.revealCurrent(strip);
      expect(scrolled).toBe(630);
      // No Popover API: same fallback.
      media.phone = false;
      const show = HTMLElement.prototype.showPopover;
      (HTMLElement.prototype as unknown as Record<string, unknown>).showPopover = undefined;
      expect(more.scrollMode()).toBe(true);
      HTMLElement.prototype.showPopover = show;
      expect(more.scrollMode()).toBe(false);
      const mm = window.matchMedia;
      (window as unknown as Record<string, unknown>).matchMedia = undefined;
      expect(more.scrollMode()).toBe(false);
      window.matchMedia = mm;
    });

    it('settles every row once the web fonts are loaded', async () => {
      const { root } = mount();
      fontsReady();
      await Promise.resolve();
      await Promise.resolve();
      frames.run();
      expect(root.hasAttribute(more.MORE_READY)).toBe(true);
    });
  });

  describe('DOM changes', () => {
    it('adopts rows added later, settles a row whose strip changed, releases removed rows', async () => {
      // The row observer starts with the first row (ZKJ-7).
      more.adoptMore(document.createElement('div'));
      document.body.innerHTML = '<main></main>';
      const holder = document.createElement('div');
      holder.innerHTML = MARKUP(0);
      const root = holder.querySelector<HTMLElement>('[data-nowo-ui-tabs-more]')!;
      layout(root, { room: 400, widths: Array(8).fill(100) });
      document.querySelector('main')!.append(holder);
      await tick();
      frames.run();
      expect(root.hasAttribute(more.MORE_READY)).toBe(true);
      expect(observed).toContain(root);
      // A new current tab: settled again (tab 7 kept, the tabs before it leave).
      const tabs = more.tabsOf(more.rowOf(root)!.strip);
      tabs[0].removeAttribute('aria-current');
      tabs[0].classList.remove('nowo-ui-tabs__item--active');
      tabs[7].setAttribute('aria-current', 'page');
      await tick();
      frames.run();
      expect(tabs[7].hasAttribute(more.CLIPPED)).toBe(false);
      expect(tabs[6].hasAttribute(more.DISPLACED)).toBe(true);
      // Text changes in a tab count too; changes outside a strip do not.
      tabs[2].firstChild!.textContent = 'Renamed';
      document.querySelector('main')!.append(document.createTextNode('x'));
      await tick();
      expect(frames.queue.size).toBe(1);
      frames.run();
      holder.remove();
      await tick();
      expect(unobserved).toContain(root);
      // A connected row is never released.
      const again = mount();
      more.releaseMore(again.root);
      expect(unobserved).not.toContain(again.root);
      more.onMoreMutations([{ type: 'childList', target: again.root, addedNodes: [] as unknown as NodeList, removedNodes: [again.root] as unknown as NodeList } as unknown as MutationRecord]);
      expect(unobserved).not.toContain(again.root);
      // A row touched after it left is not adopted again.
      const gone = document.createElement('div');
      gone.innerHTML = MARKUP(0);
      const goneStrip = gone.querySelector('nav')!;
      more.onMoreMutations([{ type: 'characterData', target: goneStrip.querySelector('a')!.firstChild!, addedNodes: [] as unknown as NodeList, removedNodes: [] as unknown as NodeList } as unknown as MutationRecord]);
      expect(observed).not.toContain(gone.firstElementChild);
    });
  });

  describe('the More menu', () => {
    function ready(current = 6): ReturnType<typeof mount> {
      const m = mount(MARKUP(current));
      more.adoptMore(m.root);
      frames.run();
      return m;
    }

    it('is filled with links to the hidden tabs when it opens and emptied when it closes', () => {
      const { list, button } = ready(6);
      expect(list.children.length).toBe(0);
      openMenu(list);
      const links = [...list.querySelectorAll<HTMLAnchorElement>('a')];
      expect(links.map((a) => a.getAttribute('href'))).toEqual(['/t2', '/t3', '/t4', '/t5', '/t7']);
      expect(links.every((a) => a.getAttribute('role') === 'menuitem' && a.getAttribute('tabindex') === '-1')).toBe(true);
      expect(links[0].className).toBe('nowo-ui-menu__item nowo-ui-tabs-more__item');
      // Host attributes travel; identity, state and test ids do not: one link per tab in the page, one aria-current.
      expect(links[0].getAttribute('data-turbo-frame')).toBe('main');
      expect(links.some((a) => a.hasAttribute('id') || a.hasAttribute('data-testid') || a.hasAttribute('aria-current') || a.hasAttribute(more.CLIPPED))).toBe(false);
      expect(document.querySelectorAll('[aria-current]').length).toBe(1);
      expect(links[0].textContent).toBe('Tab 2');
      expect(button.getAttribute('aria-expanded')).toBe('true');
      button.focus();
      toggle(list, 'closed');
      expect(list.children.length).toBe(0);
      expect(button.getAttribute('aria-expanded')).toBe('false');
    });

    it('copies a tab icon and its label', () => {
      const m = mount(MARKUP(7), { room: 250, widths: Array(8).fill(100) });
      more.adoptMore(m.root);
      frames.run();
      const { list } = m;
      openMenu(list);
      const icon = list.querySelector('a[href="/t1"] .nowo-ui-tabs__icon');
      expect(icon).not.toBeNull();
      expect(list.querySelector('a[href="/t1"] .nowo-ui-tabs-more__item-label')!.textContent).toBe('Tab 1');
      const empty = document.createElement('a');
      empty.className = 'nowo-ui-tabs__item';
      expect(more.fillMenu({ ...more.rowOf(document.querySelector('[data-nowo-ui-tabs-more]')!)!, strip: Object.assign(document.createElement('nav'), {}) })).toEqual([]);
    });

    it('wires the button to its panel without ids in the markup (ZKJ-4)', () => {
      const { button, list } = ready();
      expect((button as unknown as { popoverTargetElement: Element }).popoverTargetElement).toBe(list);
      expect((button as unknown as { ariaControlsElements: Element[] }).ariaControlsElements).toEqual([list]);
      expect((list as unknown as { ariaLabelledByElements: Element[] }).ariaLabelledByElements).toEqual([button]);
    });

    it('copies an allow-list of attributes and strips ids inside a cloned icon (ZKJ-5)', () => {
      const m = mount(MARKUP(7), { room: 250, widths: Array(8).fill(100) });
      const tab = m.tabs[1];
      tab.setAttribute('data-controller', 'evil');
      tab.setAttribute('data-action', 'click->evil#x');
      tab.setAttribute('hx-get', '/x');
      tab.setAttribute('target', '_blank');
      tab.setAttribute('rel', 'noopener');
      tab.setAttribute('title', 'T');
      tab.setAttribute('aria-label', 'Label');
      tab.setAttribute('aria-controls', 'panel');
      tab.querySelector('.nowo-ui-tabs__icon')!.setAttribute('id', 'icon-id');
      tab.querySelector('i')!.setAttribute('id', 'inner-id');
      more.adoptMore(m.root);
      frames.run();
      openMenu(m.list);
      const link = m.list.querySelector<HTMLElement>('a[href="/t1"]')!;
      expect(link.getAttribute('target')).toBe('_blank');
      expect(link.getAttribute('rel')).toBe('noopener');
      expect(link.getAttribute('title')).toBe('T');
      expect(link.getAttribute('aria-label')).toBe('Label');
      expect(link.hasAttribute('aria-controls')).toBe(false);
      expect(link.hasAttribute('data-controller') || link.hasAttribute('data-action') || link.hasAttribute('hx-get')).toBe(false);
      expect(link.querySelector('[id]')).toBeNull();
      expect(document.getElementById('icon-id')).not.toBeNull();
    });

    it('closes and empties an open menu when Turbo takes its snapshot (ZKJ-6)', () => {
      const { list, button } = ready();
      openMenu(list);
      expect(list.children.length).toBeGreaterThan(0);
      document.dispatchEvent(new Event('turbo:before-cache'));
      expect(list.children.length).toBe(0);
      expect(button.getAttribute('aria-expanded')).toBe('false');
      expect(HTMLElement.prototype.hidePopover).toHaveBeenCalled();
      // A closed menu, or a hide that throws, is fine.
      (HTMLElement.prototype.hidePopover as ReturnType<typeof vi.fn>).mockImplementationOnce(() => {
        throw new DOMException('x', 'InvalidStateError');
      });
      openMenu(list);
      expect(() => document.dispatchEvent(new Event('turbo:before-cache'))).not.toThrow();
      expect(list.children.length).toBe(0);
      document.dispatchEvent(new Event('turbo:before-cache'));
    });

    it('ignores toggles of other popovers', () => {
      const { list } = ready();
      const other = document.createElement('div');
      document.body.append(other);
      toggle(other, 'open', 'beforetoggle');
      toggle(other, 'open');
      expect(list.children.length).toBe(0);
      // A panel outside any row (broken markup) is ignored too.
      const stray = document.createElement('div');
      stray.setAttribute('data-nowo-ui-tabs-more-list', '');
      document.body.append(stray);
      toggle(stray, 'open', 'beforetoggle');
      toggle(stray, 'open');
      expect(stray.children.length).toBe(0);
    });

    it('keyboard: ArrowDown / Enter / Space open on the first item, ArrowUp on the last; a pointer open focuses nothing', () => {
      const { list, button } = ready();
      const click = vi.spyOn(button, 'click').mockImplementation(() => openMenu(list));
      button.focus();
      expect(key(button, 'ArrowDown').defaultPrevented).toBe(true);
      expect(click).toHaveBeenCalledTimes(1);
      expect(document.activeElement).toBe(list.querySelector('a'));
      // Already open: ArrowDown / ArrowUp on the button move into it without toggling.
      button.focus();
      key(button, 'ArrowUp');
      expect(click).toHaveBeenCalledTimes(1);
      expect(document.activeElement).toBe(list.querySelector('a:last-child'));
      key(document.activeElement!, 'Escape');
      expect(document.activeElement).toBe(button);
      expect(list.children.length).toBe(0);
      key(button, 'ArrowUp');
      expect(document.activeElement).toBe(list.querySelector('a:last-child'));
      key(document.activeElement!, 'Escape');
      // Enter / Space: the browser toggles (popovertarget); the open enters the menu.
      key(button, 'Enter');
      openMenu(list);
      expect(document.activeElement).toBe(list.querySelector('a'));
      key(document.activeElement!, 'Escape');
      key(button, ' ');
      openMenu(list);
      expect(document.activeElement).toBe(list.querySelector('a'));
      key(document.activeElement!, 'Escape');
      // Pointer: the press drops any keyboard intent.
      key(button, 'Enter');
      button.dispatchEvent(new Event('pointerdown', { bubbles: true }));
      openMenu(list);
      expect(document.activeElement).toBe(button);
      // Other keys, modified keys and keys elsewhere do nothing.
      expect(key(button, 'x').defaultPrevented).toBe(false);
      expect(key(button, 'ArrowDown', { altKey: true }).defaultPrevented).toBe(false);
      expect(key(document.body, 'ArrowDown').defaultPrevented).toBe(false);
      document.body.dispatchEvent(new Event('pointerdown', { bubbles: true }));
      click.mockRestore();
    });

    it('2.88: a panel open before its queued toggle event counts as open (a Tab right after opening closes it)', () => {
      const { list } = ready();
      const matches = vi.spyOn(list, 'matches').mockImplementation((selector: string) => ':popover-open' === selector);
      const hide = vi.fn();
      list.hidePopover = hide;
      expect(more.isOpen(list)).toBe(true);
      const row = { list, button: list.closest('[data-nowo-ui-tabs-more]')!.querySelector<HTMLElement>('[data-nowo-ui-tabs-more-button]')! };
      more.closeMenu(row as Parameters<typeof more.closeMenu>[0], false);
      expect(hide).toHaveBeenCalledTimes(1);
      // A browser without the selector: closed.
      matches.mockImplementation(() => {
        throw new SyntaxError('unknown pseudo-class');
      });
      expect(more.isOpen(list)).toBe(false);
      matches.mockRestore();
    });

    it('2.88: Tab and Shift+Tab close the menu at once, from the button, and let the browser move the focus on', () => {
      const { list, button } = ready();
      button.focus();
      key(button, 'ArrowDown');
      openMenu(list);
      const tab = key(document.activeElement!, 'Tab');
      // Not prevented: the browser's own Tab moves on from the button (the next tab stop after the menu).
      expect(tab.defaultPrevented).toBe(false);
      expect(document.activeElement).toBe(button);
      expect(list.children.length).toBe(0);
      key(button, 'ArrowUp');
      openMenu(list);
      expect(key(document.activeElement!, 'Tab', { shiftKey: true }).defaultPrevented).toBe(false);
      expect(document.activeElement).toBe(button);
      expect(list.children.length).toBe(0);
    });

    it('moves in the menu with the arrows (wrapping), Home and End; other keys pass', () => {
      const { list, button } = ready();
      key(button, 'Enter');
      openMenu(list);
      const items = [...list.querySelectorAll<HTMLElement>('a')];
      key(items[0], 'ArrowUp');
      expect(document.activeElement).toBe(items[4]);
      key(items[4], 'ArrowDown');
      expect(document.activeElement).toBe(items[0]);
      key(items[0], 'End');
      expect(document.activeElement).toBe(items[4]);
      key(items[4], 'Home');
      expect(document.activeElement).toBe(items[0]);
      expect(key(items[0], 'Tab').defaultPrevented).toBe(false);
    });

    it('choosing an item, a click outside and Tab close it; the focus returns to the button unless it went to a control', () => {
      const { list, button } = ready();
      const outside = document.createElement('input');
      document.body.append(outside);
      openMenu(list);
      list.querySelector<HTMLElement>('a')!.addEventListener('click', (e) => e.preventDefault());
      list.querySelector<HTMLElement>('a')!.click();
      expect(list.children.length).toBe(0);
      expect(document.activeElement).toBe(button);
      // A click outside on nothing focusable: <body> → the button.
      openMenu(list);
      (document.activeElement as HTMLElement).blur();
      toggle(list, 'closed');
      expect(document.activeElement).toBe(button);
      // Tab / a click on another control: the menu closes, the focus stays there.
      openMenu(list);
      outside.focus();
      expect(list.children.length).toBe(0);
      expect(document.activeElement).toBe(outside);
      // Focus on the button or in the menu keeps it open; clicks elsewhere are ignored.
      openMenu(list);
      button.focus();
      list.querySelector<HTMLElement>('a')!.focus();
      expect(list.children.length).toBe(5);
      document.body.click();
      expect(list.children.length).toBe(5);
    });

    it('hover focuses the item under the pointer', () => {
      const { list } = ready();
      openMenu(list);
      const item = list.querySelectorAll<HTMLElement>('a')[2];
      item.dispatchEvent(new Event('pointermove', { bubbles: true }));
      expect(document.activeElement).toBe(item);
      item.dispatchEvent(new Event('pointermove', { bubbles: true }));
      document.body.dispatchEvent(new Event('pointermove', { bubbles: true }));
      expect(document.activeElement).toBe(item);
    });

    it('a resize that changes the hidden tabs closes an open menu (focus back on the button); an unchanged one keeps it', () => {
      const l: Layout = { room: 400, widths: Array(8).fill(100) };
      const { root, list, button } = mount(MARKUP(0), l);
      more.adoptMore(root);
      frames.run();
      openMenu(list);
      more.scheduleMore(root);
      frames.run();
      expect(list.children.length).toBe(5);
      l.room = 500;
      layout(root, l);
      more.scheduleMore(root);
      frames.run();
      expect(list.children.length).toBe(0);
      expect(document.activeElement).toBe(button);
    });

    it('closing a menu the browser already hid swallows the error; a closed one is not hidden again', () => {
      const { row, list } = ready();
      openMenu(list);
      const hide = vi.spyOn(list, 'hidePopover').mockImplementation(() => {
        throw new DOMException('not open', 'InvalidStateError');
      });
      expect(() => more.closeMenu(row, false)).not.toThrow();
      hide.mockRestore();
      toggle(list, 'closed');
      const again = vi.spyOn(list, 'hidePopover');
      more.closeMenu(row, false);
      expect(again).not.toHaveBeenCalled();
      again.mockRestore();
    });

    it('places the panel under the button (start-aligned in right-to-left rows)', () => {
      const { root, list, button } = ready();
      button.getBoundingClientRect = () => ({ ...rect(300, 80), top: 0, bottom: 30 }) as DOMRect;
      openMenu(list);
      expect(list.style.top).toBe('34px');
      toggle(list, 'closed');
      root.setAttribute('dir', 'rtl');
      openMenu(list);
      expect(list.style.left).toBe('300px');
    });

    it('a broken row (button without its row parts) ignores keys and presses', () => {
      document.body.innerHTML = '<div data-nowo-ui-tabs-more><div data-nowo-ui-tabs-more-menu><button type="button" data-nowo-ui-tabs-more-button>More</button></div></div><div data-nowo-ui-tabs-more-list><a role="menuitem" href="#">x</a></div>';
      const button = document.querySelector<HTMLElement>('button')!;
      expect(key(button, 'ArrowDown').defaultPrevented).toBe(false);
      button.dispatchEvent(new Event('pointerdown', { bubbles: true }));
      const item = document.querySelector<HTMLElement>('[role="menuitem"]')!;
      expect(key(item, 'ArrowDown').defaultPrevented).toBe(false);
      item.addEventListener('click', (e) => e.preventDefault());
      item.click();
    });
  });
});
