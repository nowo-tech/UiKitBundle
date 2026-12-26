import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as mod from './nowo-ui-popover';

/** 2.90: `toggle_badge: 'auto'` label mirror and the header «more» menu's dynamic items. */

const flush = (): Promise<void> => new Promise((resolve) => setTimeout(resolve, 0));

function toggle(panel: HTMLElement, newState: 'open' | 'closed'): void {
  const event = new Event('toggle');
  Object.defineProperty(event, 'newState', { value: newState });
  panel.dispatchEvent(event);
}

const HEADER = `
  <header>
    <div class="nowo-ui-header__end" id="row">
      <div class="nowo-ui-header-item" data-nowo-ui-header-item="search"><button type="button" id="search">S</button></div>
      <div class="nowo-ui-header-item" data-nowo-ui-header-item="timer" data-nowo-ui-overflow-dynamic data-nowo-ui-overflow="0"><button type="button" id="timer">T</button></div>
      <div class="nowo-ui-menu nowo-ui-header-more" id="more" data-nowo-ui-menu data-nowo-ui-popover-menu data-nowo-ui-menu-badge="auto" data-nowo-ui-header-more="phone">
        <button type="button" id="toggle" popovertarget="p" aria-expanded="false" data-nowo-ui-popover-trigger>More<span class="nowo-ui-menu__badge nowo-ui-menu__badge--dot nowo-ui-menu__badge--auto" aria-hidden="true"></span><span class="visually-hidden" id="label" data-nowo-ui-menu-badge-label="New items"></span></button>
        <div class="nowo-ui-popover nowo-ui-header-overflow" id="p" popover data-nowo-ui-popover-panel data-nowo-ui-header-overflow>
          <div class="nowo-ui-header-item" data-nowo-ui-header-item="theme"><button type="button" id="theme">Th</button><span id="bell" data-nowo-ui-badge="0"></span></div>
        </div>
      </div>
      <div class="nowo-ui-header-item" data-nowo-ui-header-item="plain" data-nowo-ui-overflow="1"><button type="button" id="plain">P</button></div>
    </div>
  </header>`;

describe('nowo-ui-popover 2.90', () => {
  let panel: HTMLElement;
  let timer: HTMLElement;
  let more: HTMLElement;
  let row: HTMLElement;

  beforeEach(() => {
    vi.restoreAllMocks();
    mod.disconnectMenuState();
    document.body.innerHTML = HEADER;
    panel = document.getElementById('p')!;
    more = document.getElementById('more')!;
    row = document.getElementById('row')!;
    timer = document.querySelector<HTMLElement>('[data-nowo-ui-header-item="timer"]')!;
    panel.hidePopover = vi.fn();
    mod.bindNowoUiPopover();
    mod.observeMenuState();
  });

  afterEach(() => {
    if (mod.isOpen(panel)) {
      toggle(panel, 'closed');
    }
    mod.disconnectMenuState();
    mod.observeMenuState();
    vi.unstubAllGlobals();
    document.body.innerHTML = '';
  });

  it('mirrors the badge state of an auto menu into the hidden label, on data-nowo-ui-badge changes only', async () => {
    const label = document.getElementById('label')!;
    const bell = document.getElementById('bell')!;
    expect(label.textContent).toBe('');

    bell.setAttribute('data-nowo-ui-badge', '3');
    await flush();
    expect(label.textContent).toBe(', New items');

    // Another attribute never re-syncs: a stale text stays.
    label.textContent = 'stale';
    bell.setAttribute('data-other', '1');
    bell.setAttribute('title', 'x');
    await flush();
    expect(label.textContent).toBe('stale');

    bell.setAttribute('data-nowo-ui-badge', '');
    await flush();
    expect(label.textContent).toBe('');
    bell.setAttribute('data-nowo-ui-badge', '0');
    await flush();
    expect(label.textContent).toBe('');
  });

  it('syncBadge ignores a menu without the hidden label and leaves an equal text untouched', () => {
    const bare = document.createElement('div');
    bare.innerHTML = '<span data-nowo-ui-badge="2"></span>';
    expect(() => mod.syncBadge(bare)).not.toThrow();

    const label = document.getElementById('label')!;
    document.getElementById('bell')!.setAttribute('data-nowo-ui-badge', '1');
    mod.syncBadge(more);
    const node = label.firstChild;
    mod.syncBadge(more);
    expect(label.firstChild).toBe(node);
    expect(label.textContent).toBe(', New items');
  });

  it('reads the label of a <details> menu toggle too, and an empty label attribute', () => {
    document.body.insertAdjacentHTML('beforeend', '<details data-nowo-ui-menu data-nowo-ui-menu-badge="auto" id="d"><summary>M<span id="dl" data-nowo-ui-menu-badge-label></span></summary><div><i data-nowo-ui-badge="9"></i></div></details>');
    mod.syncBadges();
    expect(document.getElementById('dl')!.textContent).toBe(', ');
  });

  it('moves the same dynamic element to the panel start and back before the toggle when the host flips the attribute', async () => {
    timer.setAttribute('data-nowo-ui-overflow', '1');
    await flush();
    expect(timer.parentElement).toBe(panel);
    expect(panel.firstElementChild).toBe(timer);
    expect(document.querySelectorAll('[data-nowo-ui-header-item="timer"]')).toHaveLength(1);

    timer.setAttribute('data-nowo-ui-overflow', '0');
    await flush();
    expect(timer.parentElement).toBe(row);
    expect(timer.nextElementSibling).toBe(more);
  });

  it('does not move items that are not dynamic, nor an item already in place', async () => {
    const plain = document.querySelector<HTMLElement>('[data-nowo-ui-header-item="plain"]')!;
    plain.setAttribute('data-nowo-ui-overflow', '0');
    plain.setAttribute('data-nowo-ui-overflow', '1');
    await flush();
    expect(plain.parentElement).toBe(row);
    expect(mod.placeDynamicItem(timer)).toBe(false);
  });

  it('gives up without a «more» menu or its panel', () => {
    const loose = document.createElement('div');
    loose.setAttribute('data-nowo-ui-header-item', 'x');
    loose.setAttribute('data-nowo-ui-overflow', '1');
    expect(mod.placeDynamicItem(loose)).toBe(false);
    document.body.appendChild(loose);
    expect(mod.placeDynamicItem(loose)).toBe(false);
    panel.remove();
    expect(mod.placeDynamicItem(timer)).toBe(false);
  });

  it('uses moveBefore() where supported, insertBefore() otherwise or when it throws', () => {
    const parent = document.createElement('div');
    const a = document.createElement('i');
    const b = document.createElement('b');
    parent.append(b);
    const moveBefore = vi.fn((node: Node, ref: Node | null) => parent.insertBefore(node, ref));
    (parent as unknown as { moveBefore: typeof moveBefore }).moveBefore = moveBefore;
    mod.moveNode(parent, a, b);
    expect(moveBefore).toHaveBeenCalledWith(a, b);
    expect(parent.firstChild).toBe(a);

    (parent as unknown as { moveBefore: () => void }).moveBefore = () => {
      throw new DOMException('no', 'HierarchyRequestError');
    };
    const c = document.createElement('u');
    mod.moveNode(parent, c, null);
    expect(parent.lastChild).toBe(c);

    const plain = document.createElement('div');
    mod.moveNode(plain, a, null);
    expect(a.parentNode).toBe(plain);
  });

  it('restores the focus of a moved control', async () => {
    const button = document.getElementById('timer')!;
    button.focus();
    expect(document.activeElement).toBe(button);
    // insertBefore() loses the focus in browsers without moveBefore(): simulate it.
    vi.spyOn(panel, 'insertBefore').mockImplementation(function (this: HTMLElement, node, ref) {
      (document.activeElement as HTMLElement | null)?.blur();
      return Node.prototype.insertBefore.call(this, node, ref) as never;
    });
    const focus = vi.spyOn(button, 'focus');
    timer.setAttribute('data-nowo-ui-overflow', '1');
    await flush();
    expect(timer.parentElement).toBe(panel);
    expect(focus).toHaveBeenCalled();
    expect(document.activeElement).toBe(button);
  });

  it('closes an open panel left empty and focuses the last row item', async () => {
    timer.setAttribute('data-nowo-ui-overflow', '1');
    await flush();
    document.querySelector('[data-nowo-ui-header-item="theme"]')!.remove();
    toggle(panel, 'open');
    expect(mod.isOpen(panel)).toBe(true);
    document.getElementById('timer')!.focus();

    // Focus on the moved control stays on it (it is now the last row item).
    timer.setAttribute('data-nowo-ui-overflow', '0');
    await flush();
    expect(mod.isOpen(panel)).toBe(false);
    expect(document.activeElement).toBe(document.getElementById('timer'));
  });

  it('moves the focus from the toggle to the last row item when the panel empties', async () => {
    timer.setAttribute('data-nowo-ui-overflow', '1');
    await flush();
    document.querySelector('[data-nowo-ui-header-item="theme"]')!.remove();
    toggle(panel, 'open');
    document.getElementById('toggle')!.focus();
    timer.setAttribute('data-nowo-ui-overflow', '0');
    await flush();
    expect(document.activeElement).toBe(document.getElementById('timer'));
  });

  it('hides a panel the browser shows without the runtime tracking it, and tolerates a hidePopover that throws', () => {
    timer.remove();
    panel.prepend(timer);
    timer.setAttribute('data-nowo-ui-overflow', '0');
    document.querySelector('[data-nowo-ui-header-item="theme"]')!.remove();
    panel.showPopover = vi.fn();
    const matches = panel.matches.bind(panel);
    panel.matches = ((selector: string) => (selector === ':popover-open' ? true : matches(selector))) as typeof panel.matches;
    (panel.hidePopover as ReturnType<typeof vi.fn>).mockImplementation(() => {
      throw new DOMException('hidden', 'InvalidStateError');
    });
    document.body.focus();
    expect(mod.placeDynamicItem(timer)).toBe(true);
    expect(panel.hidePopover).toHaveBeenCalled();
    expect(document.activeElement).toBe(document.getElementById('timer'));
  });

  it('leaves a closed panel alone when it empties (no :popover-open support counts as closed)', () => {
    timer.remove();
    panel.prepend(timer);
    timer.setAttribute('data-nowo-ui-overflow', '0');
    document.querySelector('[data-nowo-ui-header-item="theme"]')!.remove();
    panel.showPopover = vi.fn();
    panel.matches = (() => {
      throw new SyntaxError('unknown pseudo-class');
    }) as unknown as typeof panel.matches;
    const search = document.getElementById('search')!;
    search.focus();
    expect(mod.placeDynamicItem(timer)).toBe(true);
    expect(panel.hidePopover).not.toHaveBeenCalled();
    expect(document.activeElement).toBe(search);
  });

  it('focuses nothing when the last row item holds no focusable control', () => {
    timer.remove();
    panel.prepend(timer);
    timer.innerHTML = '<span>idle</span>';
    timer.setAttribute('data-nowo-ui-overflow', '0');
    document.querySelector('[data-nowo-ui-header-item="theme"]')!.remove();
    toggle(panel, 'open');
    expect(() => mod.placeDynamicItem(timer)).not.toThrow();
    expect(mod.isOpen(panel)).toBe(false);
  });

  it('disconnects the observer on teardown; observing again settles items flipped meanwhile', async () => {
    expect(mod.isObserving()).toBe(true);
    mod.disconnectMenuState();
    expect(mod.isObserving()).toBe(false);
    timer.setAttribute('data-nowo-ui-overflow', '1');
    await flush();
    expect(timer.parentElement).toBe(row);

    mod.observeMenuState();
    expect(mod.isObserving()).toBe(true);
    expect(timer.parentElement).toBe(panel);
    // A second call keeps the one observer.
    mod.observeMenuState();
    expect(mod.isObserving()).toBe(true);
  });

  it('refreshes after a Turbo visit', () => {
    mod.disconnectMenuState();
    timer.setAttribute('data-nowo-ui-overflow', '1');
    document.dispatchEvent(new Event('turbo:load'));
    expect(timer.parentElement).toBe(panel);
  });

  it('skips attribute records of non-HTML elements', async () => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    document.getElementById('theme')!.after(svg);
    await flush();
    const label = document.getElementById('label')!;
    label.textContent = 'stale';
    svg.setAttribute('data-nowo-ui-badge', '4');
    await flush();
    expect(label.textContent).toBe('stale');
  });

  it('waits for DOMContentLoaded when it loads while the document is still parsing', async () => {
    vi.resetModules();
    Object.defineProperty(document, 'readyState', { configurable: true, get: () => 'loading' });
    const fresh = await import('./nowo-ui-popover');
    delete (document as unknown as { readyState?: string }).readyState;
    expect(fresh.isObserving()).toBe(false);
    document.dispatchEvent(new Event('DOMContentLoaded'));
    expect(fresh.isObserving()).toBe(true);
    fresh.disconnectMenuState();
  });

  it('ZQI-L1: a focused control that moves into a closed (hidden) panel hands the focus to the «more» toggle', async () => {
    const button = document.getElementById('timer')!;
    button.focus();
    // Below the breakpoint the closed panel is not rendered: the browser blurs the control.
    button.checkVisibility = () => false;
    timer.setAttribute('data-nowo-ui-overflow', '1');
    await flush();
    expect(timer.parentElement).toBe(panel);
    expect(document.activeElement).toBe(document.getElementById('toggle'));
  });

  it('ZQI-L1: the focus stays on the control when the closed panel is rendered inline (above the breakpoint)', async () => {
    const button = document.getElementById('timer')!;
    button.focus();
    button.checkVisibility = () => true;
    timer.setAttribute('data-nowo-ui-overflow', '1');
    await flush();
    expect(document.activeElement).toBe(button);
  });

  it('ZQI-L1: without checkVisibility(), a focus lost to <body> goes to the toggle', async () => {
    const button = document.getElementById('timer')!;
    button.focus();
    (button as unknown as { checkVisibility?: unknown }).checkVisibility = undefined;
    vi.spyOn(button, 'focus').mockImplementation(() => undefined);
    vi.spyOn(panel, 'insertBefore').mockImplementation(function (this: HTMLElement, node, ref) {
      (document.activeElement as HTMLElement | null)?.blur();
      return Node.prototype.insertBefore.call(this, node, ref) as never;
    });
    timer.setAttribute('data-nowo-ui-overflow', '1');
    await flush();
    expect(document.activeElement).toBe(document.getElementById('toggle'));
  });

  it('ZQI-L1: an open panel keeps the focus on the moved control', async () => {
    toggle(panel, 'open');
    const button = document.getElementById('timer')!;
    button.focus();
    button.checkVisibility = () => false;
    timer.setAttribute('data-nowo-ui-overflow', '1');
    await flush();
    expect(document.activeElement).toBe(button);
  });

  it('ZQI-L2: re-syncs the hidden label when badge nodes are replaced, inserted or removed', async () => {
    const label = document.getElementById('label')!;
    // A Turbo Stream `replace` of the badge.
    const fresh = document.createElement('span');
    fresh.id = 'bell';
    fresh.setAttribute('data-nowo-ui-badge', '5');
    document.getElementById('bell')!.replaceWith(fresh);
    await flush();
    expect(label.textContent).toBe(', New items');

    // innerHTML of an item: the badge goes away.
    document.querySelector('[data-nowo-ui-header-item="theme"]')!.innerHTML = '<button type="button" id="theme">Th</button>';
    await flush();
    expect(label.textContent).toBe('');

    // A badge appended into a nested element of the menu.
    document.querySelector('[data-nowo-ui-header-item="theme"]')!.insertAdjacentHTML('beforeend', '<span><i data-nowo-ui-badge="1"></i></span>');
    await flush();
    expect(label.textContent).toBe(', New items');
  });

  it('ZQI-L2: syncs an auto menu inserted whole (Turbo Stream replace of the menu) and ignores other child lists', async () => {
    const label = document.getElementById('label')!;
    label.textContent = 'stale';
    const outside = document.createElement('div');
    outside.innerHTML = '<p data-nowo-ui-badge="3">elsewhere</p>';
    document.body.append(outside);
    await flush();
    // Not inside an auto menu: the stale text stays.
    expect(label.textContent).toBe('stale');

    const wrapper = document.createElement('div');
    wrapper.innerHTML = '<div data-nowo-ui-menu data-nowo-ui-menu-badge="auto" id="m2"><button data-nowo-ui-popover-trigger>M<span id="l2" data-nowo-ui-menu-badge-label="New"></span></button><div><i data-nowo-ui-badge="2"></i></div></div>';
    document.body.append(wrapper);
    const direct = document.createElement('div');
    direct.setAttribute('data-nowo-ui-menu-badge', 'auto');
    direct.innerHTML = '<button data-nowo-ui-popover-trigger>D<span id="l3" data-nowo-ui-menu-badge-label="New"></span></button><i data-nowo-ui-badge="1"></i>';
    document.body.append(direct);
    document.body.append(document.createTextNode('text node'));
    await flush();
    expect(document.getElementById('l2')!.textContent).toBe(', New');
    expect(document.getElementById('l3')!.textContent).toBe(', New');
    expect(label.textContent).toBe('stale');
  });

  it('ZQI-L2: a text change inside a non-element target is ignored', async () => {
    const label = document.getElementById('label')!;
    label.textContent = 'stale';
    const text = document.createTextNode('a');
    document.getElementById('theme')!.append(text);
    await flush();
    label.textContent = 'stale';
    text.data = 'b';
    await flush();
    expect(label.textContent).toBe('stale');
  });

  it('ZQI-N1: closes a «more» panel left open when the window widens past its breakpoint, keeping the focus', () => {
    toggle(panel, 'open');
    const theme = document.getElementById('theme')!;
    theme.focus();
    vi.spyOn(theme, 'focus');
    panel.showPopover = vi.fn();
    (panel.hidePopover as ReturnType<typeof vi.fn>).mockImplementation(() => {
      document.getElementById('toggle')!.focus();
    });
    // Another preset never closes this one.
    mod.closeWidenedPanels('tablet');
    expect(mod.isOpen(panel)).toBe(true);

    mod.closeWidenedPanels('phone');
    expect(mod.isOpen(panel)).toBe(false);
    expect(panel.hidePopover).toHaveBeenCalled();
    expect(document.activeElement).toBe(theme);
  });

  it('ZQI-N1: hides a panel the browser shows on its own and leaves a closed one alone', () => {
    panel.showPopover = vi.fn();
    const matches = panel.matches.bind(panel);
    let shown = true;
    panel.matches = ((selector: string) => (selector === ':popover-open' ? shown : matches(selector))) as typeof panel.matches;
    document.getElementById('search')!.focus();
    mod.closeWidenedPanels('phone');
    expect(panel.hidePopover).toHaveBeenCalledTimes(1);
    expect(document.activeElement).toBe(document.getElementById('search'));
    shown = false;
    mod.closeWidenedPanels('phone');
    expect(panel.hidePopover).toHaveBeenCalledTimes(1);
  });

  it('ZQI-N1: watches one media query per preset and closes on a match only', async () => {
    vi.resetModules();
    const listeners = new Map<string, (event: { matches: boolean }) => void>();
    vi.stubGlobal('matchMedia', (query: string) => ({ addEventListener: (_type: string, cb: (event: { matches: boolean }) => void) => listeners.set(query, cb) }));
    const fresh = await import('./nowo-ui-popover');
    fresh.disconnectMenuState();
    fresh.observeMenuState();
    expect([...listeners.keys()]).toEqual(['(width > 40rem)', '(width > 48rem)', '(width > 64rem)']);
    panel.showPopover = vi.fn();
    const matches = panel.matches.bind(panel);
    panel.matches = ((selector: string) => (selector === ':popover-open' ? true : matches(selector))) as typeof panel.matches;
    listeners.get('(width > 40rem)')!({ matches: false });
    expect(panel.hidePopover).not.toHaveBeenCalled();
    listeners.get('(width > 40rem)')!({ matches: true });
    expect(panel.hidePopover).toHaveBeenCalledTimes(1);
    fresh.disconnectMenuState();
  });

  it('does not watch breakpoints without matchMedia', async () => {
    vi.resetModules();
    vi.stubGlobal('matchMedia', undefined);
    const fresh = await import('./nowo-ui-popover');
    expect(() => fresh.observeMenuState()).not.toThrow();
    fresh.disconnectMenuState();
  });

  it('does not observe without MutationObserver', () => {
    mod.disconnectMenuState();
    vi.stubGlobal('MutationObserver', undefined);
    mod.observeMenuState();
    expect(mod.isObserving()).toBe(false);
  });
});
