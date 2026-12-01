import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const KEY = Symbol.for('nowo-ui.tabs-overflow.bound');

async function load(): Promise<typeof import('./nowo-ui-tabs-overflow')> {
  vi.resetModules();

  return import('./nowo-ui-tabs-overflow');
}

const MARKUP = `<div data-nowo-ui-tabs-overflow="scroll_buttons">
  <button type="button" data-nowo-ui-tabs-overflow-button="start" hidden></button>
  <nav data-nowo-ui-tabs-overflow-strip><a href="/a">A</a><a href="/b">B</a></nav>
  <button type="button" data-nowo-ui-tabs-overflow-button="end" hidden></button>
</div>`;

/**
 * Start-up paths of the IIFE (each import is a fresh module: a second copy of the script on the page). Every test sets
 * the page-wide bound flag itself, so the result does not depend on the test order or on other files in the worker.
 */
describe('nowo-ui-tabs-overflow start-up', () => {
  beforeEach(() => {
    delete (window as unknown as Record<symbol, unknown>)[KEY];
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    document.body.innerHTML = '';
  });

  it('waits for DOMContentLoaded while the document is loading, and works without ResizeObserver', async () => {
    delete (window as unknown as Record<symbol, unknown>)[KEY];
    vi.stubGlobal('ResizeObserver', undefined);
    vi.spyOn(document, 'readyState', 'get').mockReturnValue('loading');
    const mod = await load();
    document.body.innerHTML = MARKUP;
    const root = document.querySelector<HTMLElement>('[data-nowo-ui-tabs-overflow]')!;
    expect(root.hasAttribute(mod.READY)).toBe(false);
    document.dispatchEvent(new Event('DOMContentLoaded'));
    expect(root.hasAttribute(mod.READY)).toBe(true);
    expect((window as unknown as Record<symbol, unknown>)[KEY]).toBe(true);
  });

  it('does not bind again when the script is loaded twice', async () => {
    (window as unknown as Record<symbol, unknown>)[KEY] = true;
    const add = vi.spyOn(document, 'addEventListener');
    await load();
    expect(add).not.toHaveBeenCalled();
  });

  it('binds at once when the document is ready', async () => {
    delete (window as unknown as Record<symbol, unknown>)[KEY];
    document.body.innerHTML = MARKUP;
    const mod = await load();
    expect(document.querySelector('[data-nowo-ui-tabs-overflow]')!.hasAttribute(mod.READY)).toBe(true);
  });

  it('binds without MutationObserver (no later adoption, the rest works)', async () => {
    vi.stubGlobal('MutationObserver', undefined);
    delete (window as unknown as Record<symbol, unknown>)[KEY];
    document.body.innerHTML = MARKUP;
    const mod = await load();
    expect(document.querySelector('[data-nowo-ui-tabs-overflow]')!.hasAttribute(mod.READY)).toBe(true);
  });
});
