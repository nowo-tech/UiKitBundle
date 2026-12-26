import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { anchorSupported, bindNowoUiEdgeTabs, HEADER_BLOCK_END, trackHeader, untrackHeader } from './nowo-ui-edge-tabs';

/** 2.90 (H-01): the ResizeObserver fallback that tells the edge tabs where the header ends. */

type Callback = () => void;

class FakeResizeObserver {
  static last: FakeResizeObserver | null = null;
  observed: Element[] = [];
  disconnected = false;
  constructor(public callback: Callback) {
    FakeResizeObserver.last = this;
  }
  observe(el: Element): void {
    this.observed.push(el);
  }
  disconnect(): void {
    this.disconnected = true;
  }
}

const value = (): string => document.documentElement.style.getPropertyValue(HEADER_BLOCK_END);

describe('nowo-ui-edge-tabs header fallback (2.90)', () => {
  let bottom = 56;

  beforeEach(() => {
    untrackHeader();
    FakeResizeObserver.last = null;
    bottom = 56;
    document.body.innerHTML = '<div class="nowo-ui-shell"><header class="nowo-ui-header" id="h">x</header></div>';
    document.getElementById('h')!.getBoundingClientRect = () => ({ bottom }) as DOMRect;
    vi.stubGlobal('ResizeObserver', FakeResizeObserver);
    vi.stubGlobal('CSS', { supports: () => false });
  });

  afterEach(() => {
    untrackHeader();
    vi.unstubAllGlobals();
    document.body.innerHTML = '';
  });

  it('sets --nowo-ui-header-block-end from the header bottom and follows its resizes', () => {
    expect(anchorSupported()).toBe(false);
    expect(trackHeader()).toBe(true);
    expect(value()).toBe('56px');
    expect(FakeResizeObserver.last!.observed).toEqual([document.getElementById('h')]);
    bottom = 120.4;
    FakeResizeObserver.last!.callback();
    expect(value()).toBe('120px');
    // A header scrolled above the viewport never gives a negative edge.
    bottom = -30;
    FakeResizeObserver.last!.callback();
    expect(value()).toBe('0px');
  });

  it('stops and clears on untrack, and re-tracks on a new call', () => {
    trackHeader();
    const first = FakeResizeObserver.last!;
    trackHeader();
    expect(first.disconnected).toBe(true);
    untrackHeader();
    expect(FakeResizeObserver.last!.disconnected).toBe(true);
    expect(value()).toBe('');
  });

  it('uses a host header marked data-nowo-ui-header-anchor', () => {
    document.body.innerHTML = '<header data-nowo-ui-header-anchor id="host">h</header>';
    document.getElementById('host')!.getBoundingClientRect = () => ({ bottom: 80 }) as DOMRect;
    expect(trackHeader()).toBe(true);
    expect(value()).toBe('80px');
  });

  it('does nothing where anchor positioning works, without ResizeObserver or without a header', () => {
    vi.stubGlobal('CSS', { supports: (p: string, v: string) => p === 'top' && v === 'anchor(bottom)' });
    expect(anchorSupported()).toBe(true);
    expect(trackHeader()).toBe(false);
    expect(value()).toBe('');

    vi.stubGlobal('CSS', undefined);
    expect(anchorSupported()).toBe(false);
    vi.stubGlobal('ResizeObserver', undefined);
    expect(trackHeader()).toBe(false);

    vi.stubGlobal('ResizeObserver', FakeResizeObserver);
    document.body.innerHTML = '<header>plain</header>';
    expect(trackHeader()).toBe(false);
  });

  it('tracks again after a Turbo visit', () => {
    bindNowoUiEdgeTabs();
    document.body.innerHTML = '<div class="nowo-ui-shell"><header class="nowo-ui-header" id="h2">x</header></div>';
    document.getElementById('h2')!.getBoundingClientRect = () => ({ bottom: 64 }) as DOMRect;
    document.dispatchEvent(new Event('turbo:load'));
    expect(value()).toBe('64px');
  });

  it('waits for DOMContentLoaded to track the header when it loads from <head> (ZQI-N5)', async () => {
    vi.resetModules();
    delete (window as unknown as Record<symbol, unknown>)[Symbol.for('nowo-ui.edge-tabs.bound')];
    Object.defineProperty(document, 'readyState', { configurable: true, get: () => 'loading' });
    const fresh = await import('./nowo-ui-edge-tabs');
    delete (document as unknown as { readyState?: string }).readyState;
    expect(value()).toBe('');
    document.dispatchEvent(new Event('DOMContentLoaded'));
    expect(value()).toBe('56px');
    fresh.untrackHeader();
  });
});
