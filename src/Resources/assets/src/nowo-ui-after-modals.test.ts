import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { resetNowoUiAfterModalsForTests, WARN_AT } from './nowo-ui-after-modals';
import * as toasts from './nowo-ui-toast';
import * as place from './nowo-ui-toast-place';

/** 2.97: window.nowoUiAfterModals(callback), one queue with the toasts that wait. */
const PAGE = `
  <main id="main"><div data-nowo-ui-toast-stack data-nowo-ui-toast-client></div></main>
  <template data-nowo-ui-toast-template><div data-nowo-ui-toast data-timeout="0"><p data-nowo-ui-toast-message></p></div></template>
  <dialog id="one"></dialog><dialog id="two"></dialog>`;

const dialog = (id: string): HTMLDialogElement => document.getElementById(id) as HTMLDialogElement;
const settle = async (): Promise<void> => {
  await vi.advanceTimersByTimeAsync(0);
  await vi.advanceTimersByTimeAsync(2 * place.ANNOUNCE_DELAY_MS + 1);
};

let clock = 1_800_000_000_000;
/** A clock of its own for each test, far from the last move of the one before. */
const nextClock = (): void => void vi.setSystemTime((clock += 3_600_000));

describe('nowoUiAfterModals', () => {
  let log: string[];
  const after = (name: string): (() => void) => window.nowoUiAfterModals!(() => log.push(name));

  beforeEach(async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date'] });
    nextClock();
    vi.spyOn(place.modality, 'isModal').mockImplementation((el) => el.open && el.isConnected && !el.hasAttribute('data-plain'));
    document.body.innerHTML = PAGE;
    toasts.bindNowoUiToast();
    resetNowoUiAfterModalsForTests();
    log = [];
    await settle();
  });

  afterEach(async () => {
    document.querySelectorAll('dialog').forEach((el) => el.remove());
    await settle();
    document.body.innerHTML = '';
    await settle();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it('runs at once without a modal dialog', () => {
    dialog('one').setAttribute('data-plain', '');
    dialog('one').show();
    const cancel = after('now');
    expect(log).toEqual(['now']);
    cancel();
  });

  it('waits for the last dialog and keeps the order', async () => {
    dialog('one').showModal();
    after('a');
    dialog('two').showModal();
    after('b');
    dialog('two').close();
    await settle();
    expect(log).toEqual([]);
    dialog('one').close();
    after('c');
    expect(log).toEqual([]);
    await settle();
    expect(log).toEqual(['a', 'b', 'c']);
  });

  it('does not run between two dialogs of the same task', async () => {
    dialog('one').showModal();
    after('a');
    await settle();
    dialog('one').close();
    dialog('two').showModal();
    await settle();
    expect(log).toEqual([]);
    dialog('two').close();
    await settle();
    expect(log).toEqual(['a']);
  });

  it('cancels one wait, also from another callback, and does nothing after it ran', async () => {
    dialog('one').showModal();
    const first = after('a');
    const second = after('b');
    let third = (): void => undefined;
    window.nowoUiAfterModals!(() => third());
    third = after('c');
    second();
    second();
    dialog('one').close();
    await settle();
    expect(log).toEqual(['a']);
    first();
    after('d');
    expect(log).toEqual(['a', 'd']);
  });

  it('reports an error and runs the next one, waiting or not', async () => {
    const reportError = vi.fn();
    vi.stubGlobal('reportError', reportError);
    window.reportError = reportError;
    const fail = (): never => {
      throw new Error('boom');
    };
    dialog('one').showModal();
    window.nowoUiAfterModals!(fail);
    after('b');
    dialog('one').close();
    await settle();
    expect(log).toEqual(['b']);
    window.nowoUiAfterModals!(fail);
    expect(reportError).toHaveBeenCalledTimes(2);
  });

  it('stops when a callback opens a dialog, and gives a turn to what callbacks add', async () => {
    dialog('one').showModal();
    window.nowoUiAfterModals!(() => {
      log.push('opens');
      dialog('two').showModal();
    });
    window.nowoUiAfterModals!(() => {
      log.push('adds');
      after('added');
      expect(log).not.toContain('added');
    });
    dialog('one').close();
    await settle();
    expect(log).toEqual(['opens']);
    dialog('two').close();
    await settle();
    expect(log).toEqual(['opens', 'adds', 'added']);
  });

  it.each(['removed', 'put back', 'page swapped'])('does not wait for ever for a dialog that never closes: %s', async (how) => {
    dialog('one').showModal();
    after('a');
    await settle();
    const el = dialog('one');
    if (how === 'page swapped') {
      const body = document.createElement('body');
      document.body.replaceWith(body);
    } else {
      el.remove();
    }
    if (how === 'put back') {
      el.setAttribute('data-plain', ''); // open, but not modal any more
      document.body.appendChild(el);
    }
    await settle();
    expect(log).toEqual(['a']);
  });

  it('looks again when the page comes back from the back/forward cache', async () => {
    dialog('one').showModal();
    after('a');
    await settle();
    vi.mocked(place.modality.isModal).mockReturnValue(false); // changed without a record
    window.dispatchEvent(new Event('pageshow'));
    await settle();
    expect(log).toEqual(['a']);
  });

  it('shares its order with the toasts, which keep their own limit', async () => {
    const run = (): void => void log.push(`${document.querySelectorAll('[data-nowo-ui-toast]').length} toasts`);
    dialog('one').showModal();
    for (const [message, type] of [['e', 'error'], ['a', 'info'], ['b', 'info']]) {
      toasts.showToast({ message, type, whenModalCloses: true });
    }
    window.nowoUiAfterModals!(run);
    for (const message of ['c', 'd']) {
      toasts.showToast({ message, whenModalCloses: true });
    }
    window.nowoUiAfterModals!(run);
    dialog('one').close();
    await settle();
    expect(log).toEqual(['2 toasts', '4 toasts']);
    expect(Array.from(document.querySelectorAll('[data-nowo-ui-toast-message]')).map((el) => el.textContent)).toEqual(['e', 'b', 'c', 'd']);
  });

  it('a toast without a stack holds up no callback, and shows when a stack arrives', async () => {
    const stack = document.querySelector('[data-nowo-ui-toast-stack]')!;
    dialog('one').showModal();
    toasts.showToast({ message: 'Failed', type: 'error', whenModalCloses: true });
    after('a');
    stack.remove();
    dialog('one').close();
    await settle();
    expect(log).toEqual(['a']);
    after('b');
    expect(log).toEqual(['a', 'b']);
    document.getElementById('main')!.appendChild(stack);
    await settle();
    expect(stack.textContent).toBe('Failed');
  });

  it('keeps 101 callbacks: one warning, none runs early', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    dialog('one').showModal();
    for (let i = 0; i <= WARN_AT; i += 1) {
      after(String(i));
    }
    await settle();
    expect(log).toEqual([]);
    expect(warn).toHaveBeenCalledTimes(1);
    dialog('one').close();
    await settle();
    expect(log).toEqual(Array.from({ length: WARN_AT + 1 }, (_, i) => String(i)));
  });

  it('keeps an error among 100 others without a stack, until a stack arrives', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    const stack = document.querySelector('[data-nowo-ui-toast-stack]')!;
    dialog('one').showModal();
    toasts.showToast({ message: 'Failed', type: 'error', whenModalCloses: true });
    for (let i = 0; i < WARN_AT; i += 1) {
      after(String(i));
    }
    stack.remove();
    dialog('one').close();
    await settle();
    expect(log).toHaveLength(WARN_AT);
    document.getElementById('main')!.appendChild(stack);
    await settle();
    expect(stack.textContent).toBe('Failed');
  });
});
