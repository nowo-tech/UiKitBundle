import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

/** ZKJ-7: nothing row-specific is bound until the first priority+ row exists (fresh module per test). */
describe('nowo-ui-tabs-more lazy binding', () => {
  let observers = 0;
  let moves = 0;

  beforeEach(() => {
    vi.resetModules();
    observers = 0;
    moves = 0;
    vi.stubGlobal(
      'MutationObserver',
      class {
        observe(): void {
          observers++;
        }
        disconnect(): void {}
      },
    );
    vi.stubGlobal('requestAnimationFrame', () => 1);
    const add = document.addEventListener.bind(document);
    vi.spyOn(document, 'addEventListener').mockImplementation(((type: string, ...rest: unknown[]) => {
      if ('pointermove' === type) moves++;
      return (add as (...a: unknown[]) => void)(type, ...rest);
    }) as typeof document.addEventListener);
  });

  afterEach(() => {
    document.body.innerHTML = '';
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  const row = '<div data-nowo-ui-tabs-more><nav data-nowo-ui-tabs-more-strip><a class="nowo-ui-tabs__item" href="/a">A</a></nav><div data-nowo-ui-tabs-more-menu><button data-nowo-ui-tabs-more-button>More</button><div data-nowo-ui-tabs-more-list></div></div></div>';

  it('a page without a priority+ row binds no observer and no pointermove listener', async () => {
    const more = await import('./nowo-ui-tabs-more');
    more.bindTabsMore();
    expect(observers).toBe(0);
    expect(moves).toBe(0);
  });

  it('the first row starts them once; rows found by the overflow observer are adopted', async () => {
    const more = await import('./nowo-ui-tabs-more');
    more.bindTabsMore();
    document.body.innerHTML = row;
    const root = document.querySelector<HTMLElement>('[data-nowo-ui-tabs-more]')!;
    more.discoverMoreRows([{ addedNodes: [root] as unknown as NodeList } as unknown as MutationRecord]);
    expect(observers).toBe(1);
    expect(moves).toBe(1);
    more.adoptAllMore();
    expect(observers).toBe(1);
    // Watching already: the overflow observer's records are left to the rows' own observer.
    more.discoverMoreRows([{ addedNodes: [root] as unknown as NodeList } as unknown as MutationRecord]);
    expect(observers).toBe(1);
  });

  it('works without MutationObserver', async () => {
    vi.stubGlobal('MutationObserver', undefined);
    const more = await import('./nowo-ui-tabs-more');
    document.body.innerHTML = row;
    expect(() => more.bindTabsMore()).not.toThrow();
  });
});
