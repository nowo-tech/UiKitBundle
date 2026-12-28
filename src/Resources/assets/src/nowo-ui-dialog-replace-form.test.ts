/**
 * 2.94 (Vault Q3a): `data-nowo-ui-dialog-replace` on a remote FORM opener inside an open dialog replaces that dialog
 * (as link openers have done since 2.2) instead of stacking a second one; focus returns to what opened the first.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as mod from './nowo-ui-dialog';
import { openerCandidates, takeReplaced } from './nowo-ui-focus-return';
import { replaceEnclosing } from './nowo-ui-remote-form-core';

function polyfill(dialog: HTMLDialogElement): void {
  dialog.showModal = function showModal() {
    this.setAttribute('open', '');
  };
  dialog.close = function close() {
    if (!this.hasAttribute('open')) return;
    this.removeAttribute('open');
    this.dispatchEvent(new Event('close'));
  };
  Object.defineProperty(dialog, 'open', {
    configurable: true,
    get() {
      return this.hasAttribute('open');
    },
  });
}

const tick = (): Promise<void> => new Promise((r) => setTimeout(r, 0));
const reply = (status: number, body = ''): Response =>
  ({ status, type: 'basic', ok: status < 300, headers: new Headers({ 'content-type': 'text/html' }), text: () => Promise.resolve(body) }) as unknown as Response;

function click(el: Element): MouseEvent {
  const event = new MouseEvent('click', { bubbles: true, cancelable: true, button: 0 });
  el.dispatchEvent(event);
  return event;
}

const SHELL = (id: string): string =>
  `<dialog id="${id}" data-nowo-ui-dialog data-nowo-ui-remote-form><h2 id="${id}-title" tabindex="-1"></h2><div class="nowo-ui-dialog__body" data-nowo-ui-dialog-body></div></dialog>`;

describe('remote form openers with data-nowo-ui-dialog-replace (2.94)', () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <button type="button" id="page-open" data-nowo-ui-dialog-open="first" data-nowo-ui-dialog-src="/vault/1" data-nowo-ui-dialog-form>Open</button>
      ${SHELL('first')}${SHELL('second')}
      <dialog id="plain" data-nowo-ui-dialog><p>plain</p></dialog>`;
    document.querySelectorAll('dialog').forEach((d) => polyfill(d as HTMLDialogElement));
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        reply(
          200,
          '<p>Item</p><a href="/vault/1/share" id="swap" data-nowo-ui-dialog-open="second" data-nowo-ui-dialog-src="/vault/1/share" data-nowo-ui-dialog-form data-nowo-ui-dialog-replace>Share</a>' +
            '<a href="/vault/1/log" id="stack" data-nowo-ui-dialog-open="second" data-nowo-ui-dialog-src="/vault/1/log" data-nowo-ui-dialog-form>Log</a>',
        ),
      ),
    );
    mod.bindNowoUiDialog();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    window.NowoUiOverlay?.releaseAll();
    document.body.innerHTML = '';
  });

  const first = (): HTMLDialogElement => document.getElementById('first') as HTMLDialogElement;
  const second = (): HTMLDialogElement => document.getElementById('second') as HTMLDialogElement;

  it('closes the enclosing remote dialog, opens the next one, and returns focus to the first opener', async () => {
    const pageOpen = document.getElementById('page-open') as HTMLButtonElement;
    pageOpen.focus();
    expect(click(pageOpen).defaultPrevented).toBe(true);
    await tick();
    await tick();
    expect(first().open).toBe(true);
    const event = click(document.getElementById('swap')!);
    expect(event.defaultPrevented).toBe(true);
    expect(second().open).toBe(true);
    expect(first().open).toBe(false);
    expect(openerCandidates(second())).toContain(pageOpen);
    await tick();
    second().close();
    await tick();
    expect(document.activeElement).toBe(pageOpen);
  });

  it('keeps stacking without the attribute', async () => {
    click(document.getElementById('page-open')!);
    await tick();
    await tick();
    click(document.getElementById('stack')!);
    expect(second().open).toBe(true);
    expect(first().open).toBe(true);
  });

  it('replaces a plain dialog from a form opener inside it, and does not focus the replaced dialog opener', () => {
    const plain = document.getElementById('plain') as HTMLDialogElement;
    plain.insertAdjacentHTML('beforeend', '<a href="/vault/2" id="in-plain" data-nowo-ui-dialog-open="second" data-nowo-ui-dialog-src="/vault/2" data-nowo-ui-dialog-form data-nowo-ui-dialog-replace>Go</a>');
    const pageOpen = document.getElementById('page-open') as HTMLButtonElement;
    mod.openDialog(plain, pageOpen);
    const focus = vi.spyOn(pageOpen, 'focus');
    click(document.getElementById('in-plain')!);
    expect(plain.open).toBe(false);
    expect(second().open).toBe(true);
    // the replaced dialog's own fallback (its opener) is not focused behind the new modal
    expect(focus).not.toHaveBeenCalled();
  });

  it('replaceEnclosing() is a no-op without the attribute, outside a dialog, or inside the next dialog itself', () => {
    expect(replaceEnclosing(null, second())).toBeNull();
    const loose = document.createElement('a');
    loose.setAttribute('data-nowo-ui-dialog-replace', '');
    document.body.append(loose);
    expect(replaceEnclosing(loose, second())).toBeNull();
    second().showModal();
    second().append(loose);
    expect(replaceEnclosing(loose, second())).toBeNull();
    expect(second().open).toBe(true);
    expect(replaceEnclosing(document.getElementById('page-open'), second())).toBeNull();
  });

  it('a failed open keeps the enclosing dialog open', () => {
    const plain = document.getElementById('plain') as HTMLDialogElement;
    plain.insertAdjacentHTML('beforeend', '<a href="https://evil.test/x" id="bad" data-nowo-ui-dialog-open="second" data-nowo-ui-dialog-src="https://evil.test/x" data-nowo-ui-dialog-form data-nowo-ui-dialog-replace>x</a>');
    mod.openDialog(plain);
    click(document.getElementById('bad')!);
    expect(plain.open).toBe(true);
    expect(second().open).toBe(false);
    expect(takeReplaced(plain)).toBe(false);
  });
});
