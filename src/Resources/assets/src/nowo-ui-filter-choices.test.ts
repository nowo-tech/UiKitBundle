import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const field = (id: string, checked: string[] = []): string => `
  <details id="${id}" data-nowo-ui-filter-choices data-nowo-ui-filter-choices-any="Any status" data-nowo-ui-filter-choices-several="%count% statuses" open>
    <summary id="${id}-summary" tabindex="0"><span data-nowo-ui-filter-choices-value>Any status</span></summary>
    <div>${['', 'paid', 'sent'].map((v) => `<input type="checkbox" id="${id}-${v}" value="${v}"${checked.includes(v) ? ' checked' : ''}><label for="${id}-${v}"> ${v === '' ? 'None' : v} </label>`).join('')}</div>
  </details>`;

describe('nowo-ui-filter-choices', () => {
  let mod: typeof import('./nowo-ui-filter-choices');

  beforeEach(async () => {
    document.body.innerHTML = `<form id="form">${field('a')}${field('b')}<input id="other"></form>`;
    mod = await import('./nowo-ui-filter-choices');
  });

  afterEach(() => {
    vi.useRealTimers();
    document.body.innerHTML = '';
  });

  const get = <T extends HTMLElement>(id: string): T => document.getElementById(id) as T;
  const root = (id = 'a'): HTMLDetailsElement => get<HTMLDetailsElement>(id);
  const text = (id = 'a'): string | null | undefined => root(id).querySelector('[data-nowo-ui-filter-choices-value]')?.textContent;
  const tick = (id: string, on = true): void => {
    get<HTMLInputElement>(id).checked = on;
    get(id).dispatchEvent(new Event('change', { bubbles: true }));
  };

  it('reads what is ticked', () => {
    tick('a-paid');
    expect(text()).toBe('paid');
    tick('a-sent');
    expect(text()).toBe('2 statuses');
    tick('a-paid', false);
    tick('a-sent', false);
    expect(text()).toBe('Any status');
    // the empty choice of an optional radio list
    tick('a-');
    expect(text()).toBe('Any status');
    expect(text('b')).toBe('Any status');
    get('other').dispatchEvent(new Event('change', { bubbles: true }));
  });

  it('survives missing texts and labels', () => {
    root().removeAttribute('data-nowo-ui-filter-choices-any');
    root().removeAttribute('data-nowo-ui-filter-choices-several');
    expect(mod.closedText(root())).toBe('');
    get<HTMLInputElement>('a-paid').checked = true;
    root().querySelectorAll('label').forEach((label) => label.remove());
    expect(mod.closedText(root())).toBe('');
    get<HTMLInputElement>('a-sent').checked = true;
    expect(mod.closedText(root())).toBe('');
    // no text to be found: the server's stays
    get<HTMLInputElement>('a-sent').checked = false;
    mod.updateChoices(root());
    expect(text()).toBe('Any status');
    get('a-paid').after(' Paid ');
    mod.updateChoices(root());
    expect(text()).toBe('Paid');
    get('a-paid').setAttribute('aria-label', 'Settled');
    mod.updateChoices(root());
    expect(text()).toBe('Settled');
    root().querySelector('[data-nowo-ui-filter-choices-value]')?.remove();
    expect(() => mod.updateChoices(root())).not.toThrow();
  });

  it('follows a reset and a page restored from the back / forward cache', () => {
    vi.useFakeTimers();
    tick('a-paid');
    get<HTMLInputElement>('a-paid').checked = false;
    get('form').dispatchEvent(new Event('reset', { bubbles: true }));
    vi.runAllTimers();
    expect(text()).toBe('Any status');
    get<HTMLInputElement>('b-sent').checked = true;
    window.dispatchEvent(new Event('pageshow'));
    expect(text('b')).toBe('sent');
    get('other').dispatchEvent(new Event('reset', { bubbles: true }));
  });

  it('closes with Escape, gives the focus back and keeps the key for itself', () => {
    const around = vi.fn();
    document.body.addEventListener('keydown', around);
    get('a-paid').focus();
    const escape = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true });
    get('a-paid').dispatchEvent(escape);
    expect(root().open).toBe(false);
    expect(document.activeElement?.id).toBe('a-summary');
    expect(escape.defaultPrevented).toBe(true);
    expect(around).not.toHaveBeenCalled();
    // closed, another key, or outside: not its business
    for (const [id, key] of [['a-summary', 'Escape'], ['b-paid', 'a'], ['other', 'Escape']]) {
      const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true });
      get(id).dispatchEvent(event);
      expect(event.defaultPrevented).toBe(false);
    }
    expect(around).toHaveBeenCalledTimes(3);
    document.body.removeEventListener('keydown', around);
  });

  it('closes with a click outside and when the focus leaves it', () => {
    get('a-paid').dispatchEvent(new MouseEvent('click', { bubbles: true }));
    expect([root('a').open, root('b').open]).toEqual([true, false]);
    root('b').open = true;
    get('other').dispatchEvent(new MouseEvent('click', { bubbles: true }));
    expect([root('a').open, root('b').open]).toEqual([false, false]);
    root('a').open = true;
    get('other').dispatchEvent(new FocusEvent('focusin', { bubbles: true }));
    expect(root('a').open).toBe(false);
    document.dispatchEvent(new MouseEvent('click'));
  });

  it('binds once, however many times it is loaded', async () => {
    const add = vi.spyOn(document, 'addEventListener');
    vi.resetModules();
    (await import('./nowo-ui-filter-choices')).bindNowoUiFilterChoices();
    expect(add).not.toHaveBeenCalled();
    add.mockRestore();
  });
});
