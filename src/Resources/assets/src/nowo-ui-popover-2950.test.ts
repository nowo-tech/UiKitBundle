import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as mod from './nowo-ui-popover';

/** 2.95 (TB-ROW-MENU-TOP-LAYER): an open popover panel is placed again when its size changes. */

function toggle(panel: HTMLElement, newState: 'open' | 'closed'): void {
  const event = new Event('toggle');
  Object.defineProperty(event, 'newState', { value: newState });
  panel.dispatchEvent(event);
}

function rect(el: HTMLElement, box: { top: number; bottom: number; right: number }): void {
  el.getBoundingClientRect = () => ({ ...box, left: box.right - 32, width: 32, height: box.bottom - box.top, x: 0, y: 0, toJSON: () => ({}) }) as DOMRect;
}

function size(el: HTMLElement, width: number, height: number): void {
  Object.defineProperty(el, 'offsetWidth', { configurable: true, value: width });
  Object.defineProperty(el, 'offsetHeight', { configurable: true, value: height });
}

type FakeObserver = { callback: () => void; observed: Element[]; disconnected: boolean };

describe('nowo-ui-popover: re-placed on resize (2.95)', () => {
  let trigger: HTMLElement;
  let panel: HTMLElement;
  let observers: FakeObserver[];

  beforeEach(() => {
    observers = [];
    vi.stubGlobal(
      'ResizeObserver',
      class {
        private readonly entry: FakeObserver;
        constructor(callback: () => void) {
          this.entry = { callback, observed: [], disconnected: false };
          observers.push(this.entry);
        }
        observe(el: Element): void {
          this.entry.observed.push(el);
        }
        disconnect(): void {
          this.entry.disconnected = true;
        }
      },
    );
    document.body.innerHTML = `
      <div data-nowo-ui-popover-menu>
        <button type="button" id="t" popovertarget="m1" aria-expanded="false" data-nowo-ui-popover-trigger>⋮</button>
        <div id="m1" popover data-nowo-ui-popover-panel><a href="/x">Go</a><details><summary>Status</summary><a href="/y">Done</a></details></div>
      </div>
      <button type="button" id="loose" popovertarget="m2">x</button>
      <div id="m2" popover data-nowo-ui-popover-panel><a href="/z">Z</a></div>
      <div id="m3" popover data-nowo-ui-popover-panel></div>
    `;
    trigger = document.getElementById('t')!;
    panel = document.getElementById('m1')!;
    panel.hidePopover = vi.fn();
    vi.stubGlobal('innerWidth', 400);
    vi.stubGlobal('innerHeight', 300);
    mod.bindNowoUiPopover();
  });

  afterEach(() => {
    document.querySelectorAll<HTMLElement>(mod.PANEL).forEach((p) => {
      if (mod.isOpen(p)) {
        toggle(p, 'closed');
      }
    });
    vi.unstubAllGlobals();
    document.body.innerHTML = '';
  });

  it('flips a panel above its toggle when a submenu makes it grow past the room below', () => {
    size(panel, 120, 80);
    rect(trigger, { top: 150, bottom: 182, right: 200 });
    toggle(panel, 'open');
    expect(panel.style.top).toBe('186px');
    expect(mod.watchedPanels()).toEqual([panel]);
    expect(observers).toHaveLength(1);
    expect(observers[0]!.observed).toEqual([panel]);

    // The Status submenu unfolds: 80px → 130px, no longer fits below (186 + 130 > 292), fits above (150 - 4 - 130 = 16)
    size(panel, 120, 130);
    observers[0]!.callback();
    expect(panel.style.top).toBe('16px');

    // Folds back: below again
    size(panel, 120, 80);
    observers[0]!.callback();
    expect(panel.style.top).toBe('186px');
  });

  it('opening the same panel twice keeps one observer', () => {
    toggle(panel, 'open');
    toggle(panel, 'open');
    expect(observers).toHaveLength(1);
  });

  it('disconnects the observer when the panel closes, and ignores a late callback', () => {
    size(panel, 120, 80);
    rect(trigger, { top: 150, bottom: 182, right: 200 });
    toggle(panel, 'open');
    toggle(panel, 'closed');
    expect(observers[0]!.disconnected).toBe(true);
    expect(mod.watchedPanels()).toEqual([]);
    panel.style.top = '';
    observers[0]!.callback();
    expect(panel.style.top).toBe('');
  });

  it('does not place a panel the browser no longer shows', () => {
    size(panel, 120, 80);
    rect(trigger, { top: 150, bottom: 182, right: 200 });
    panel.showPopover = vi.fn();
    const matches = Element.prototype.matches;
    vi.spyOn(panel, 'matches').mockImplementation((selector: string) => selector !== ':popover-open' && matches.call(panel, selector));
    toggle(panel, 'open');
    panel.style.top = '';
    observers[0]!.callback();
    expect(panel.style.top).toBe('');
  });

  it('forgets a panel removed from the page while open (Turbo Stream, re-render): observer gone, toggle collapsed', () => {
    toggle(panel, 'open');
    expect(mod.isOpen(panel)).toBe(true);
    panel.remove();
    panel.style.top = '';
    observers[0]!.callback();
    expect(panel.style.top).toBe('');
    expect(mod.isOpen(panel)).toBe(false);
    expect(observers[0]!.disconnected).toBe(true);
    expect(mod.watchedPanels()).toEqual([]);
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
  });

  it('watches a loose panel through its popovertarget toggle; a panel without a toggle is not watched', () => {
    const m2 = document.getElementById('m2')!;
    toggle(m2, 'open');
    expect(mod.watchedPanels()).toEqual([m2]);
    toggle(document.getElementById('m3')!, 'open');
    expect(mod.watchedPanels()).toEqual([m2]);
  });

  it('without ResizeObserver it still opens and places once', () => {
    vi.stubGlobal('ResizeObserver', undefined);
    size(panel, 120, 80);
    rect(trigger, { top: 150, bottom: 182, right: 200 });
    toggle(panel, 'open');
    expect(panel.style.top).toBe('186px');
    expect(mod.watchedPanels()).toEqual([]);
  });

  it('turbo:before-cache closes every open panel and removes its observer and the window listeners', () => {
    const removed = vi.spyOn(window, 'removeEventListener');
    const m2 = document.getElementById('m2')!;
    m2.hidePopover = vi.fn(() => {
      throw new DOMException('hidden', 'InvalidStateError');
    });
    const m3 = document.getElementById('m3')!;
    (m3 as Partial<HTMLElement>).hidePopover = undefined;
    toggle(panel, 'open');
    toggle(m2, 'open');
    toggle(m3, 'open');
    document.dispatchEvent(new Event('turbo:before-cache'));
    expect(panel.hidePopover).toHaveBeenCalled();
    expect(mod.isOpen(panel)).toBe(false);
    expect(mod.isOpen(m2)).toBe(false);
    expect(mod.isOpen(m3)).toBe(false);
    expect(mod.watchedPanels()).toEqual([]);
    expect(observers.every((o) => o.disconnected)).toBe(true);
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(removed).toHaveBeenCalledWith('resize', expect.any(Function));
    expect(removed).toHaveBeenCalledWith('scroll', expect.any(Function), true);
    removed.mockRestore();
  });
});
