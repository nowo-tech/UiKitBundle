import { Application } from '@hotwired/stimulus';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import ToastStackController from './toast_stack_controller';

/** 2.97: a stack that moves into a dialog disconnects and connects its toasts; their time goes on. */
describe('toast-stack after a move', () => {
  let app: Application;
  const toast = (): HTMLElement => document.getElementById('toast') as HTMLElement;
  const move = async (): Promise<void> => {
    document.getElementById('there')!.appendChild(document.getElementById('stack')!);
    await vi.advanceTimersByTimeAsync(0);
  };

  beforeEach(async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date'] });
    window.nowoUiDismissToast = (el) => el?.remove();
    document.body.innerHTML = `
      <div id="stack" data-controller="toast-stack"><div id="toast" data-nowo-ui-toast data-toast-stack-target="toast" data-timeout="4000"></div></div>
      <div id="there"></div>`;
    app = Application.start();
    app.register('toast-stack', ToastStackController);
    await vi.advanceTimersByTimeAsync(0);
  });

  afterEach(() => {
    app.stop();
    document.body.innerHTML = '';
    delete window.nowoUiDismissToast;
    vi.useRealTimers();
  });

  it('keeps the time that was left', async () => {
    await vi.advanceTimersByTimeAsync(3000);
    await move();
    await vi.advanceTimersByTimeAsync(900);
    expect(toast()).not.toBeNull();
    await vi.advanceTimersByTimeAsync(200);
    expect(toast()).toBeNull();
  });

  it('starts a paused toast again', async () => {
    toast().dispatchEvent(new MouseEvent('mouseenter'));
    await vi.advanceTimersByTimeAsync(6000);
    await move();
    await vi.advanceTimersByTimeAsync(3900);
    expect(toast()).not.toBeNull();
    await vi.advanceTimersByTimeAsync(200);
    expect(toast()).toBeNull();
  });
});

/** 2.97.1: without the kit script, the time does not start again while the focus is inside the toast. */
describe('toast-stack alone and the focus', () => {
  let app: Application;
  const toast = (): HTMLElement | null => document.getElementById('toast');
  const button = (id: string): HTMLButtonElement => document.getElementById(id) as HTMLButtonElement;

  beforeEach(async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date'] });
    document.body.innerHTML = `
      <div id="stack" data-controller="toast-stack">
        <div id="toast" data-nowo-ui-toast data-toast-stack-target="toast" data-timeout="4000">
          <a id="link" href="#">Open</a>
          <button id="close" type="button" data-action="toast-stack#dismiss">Close</button>
        </div>
      </div>
      <button id="outside" type="button">Outside</button>`;
    app = Application.start();
    app.register('toast-stack', ToastStackController);
    await vi.advanceTimersByTimeAsync(0);
  });

  afterEach(() => {
    app.stop();
    document.body.innerHTML = '';
    vi.useRealTimers();
  });

  it('keeps a focused toast after the pointer leaves', async () => {
    button('close').focus();
    toast()!.dispatchEvent(new MouseEvent('mouseenter'));
    toast()!.dispatchEvent(new MouseEvent('mouseleave'));
    await vi.advanceTimersByTimeAsync(10000);
    expect(toast()).not.toBeNull();
    expect(vi.getTimerCount()).toBe(0);
  });

  it('keeps the time stopped while the focus moves within the toast', async () => {
    document.getElementById('link')!.focus();
    button('close').focus();
    await vi.advanceTimersByTimeAsync(10000);
    expect(toast()).not.toBeNull();
  });

  it('starts the time again when the focus leaves the toast', async () => {
    button('close').focus();
    await vi.advanceTimersByTimeAsync(10000);
    button('outside').focus();
    await vi.advanceTimersByTimeAsync(3900);
    expect(toast()).not.toBeNull();
    await vi.advanceTimersByTimeAsync(600);
    expect(toast()).toBeNull();
  });

  it('starts the time again on a focusout to nowhere', async () => {
    button('close').focus();
    expect(vi.getTimerCount()).toBe(0);
    toast()!.dispatchEvent(new FocusEvent('focusout', { relatedTarget: null }));
    expect(vi.getTimerCount()).toBe(1);
  });

  it('waits when a toast connects again with the focus inside', async () => {
    const stack = document.getElementById('stack')!;
    stack.removeAttribute('data-controller');
    await vi.advanceTimersByTimeAsync(0);
    expect(vi.getTimerCount()).toBe(0);
    button('close').focus();
    stack.setAttribute('data-controller', 'toast-stack');
    await vi.advanceTimersByTimeAsync(0);
    expect(vi.getTimerCount()).toBe(0);
    await vi.advanceTimersByTimeAsync(10000);
    expect(toast()).not.toBeNull();
    button('outside').focus();
    expect(vi.getTimerCount()).toBe(1);
  });

  it('stops watching the armed attribute on disconnect', async () => {
    const controller = app.getControllerForElementAndIdentifier(document.getElementById('stack')!, 'toast-stack') as unknown as {
      armedObserver: MutationObserver | null;
    };
    const observer = controller.armedObserver!;
    const disconnect = vi.spyOn(observer, 'disconnect');
    document.getElementById('stack')!.removeAttribute('data-controller');
    await vi.advanceTimersByTimeAsync(0);
    expect(disconnect).toHaveBeenCalled();
    expect(controller.armedObserver).toBeNull();
  });

  it('dismisses with its own leave when the script is absent', async () => {
    expect(window.nowoUiDismissToast).toBeUndefined();
    button('close').click();
    expect(toast()?.classList.contains('is-leaving')).toBe(true);
    await vi.advanceTimersByTimeAsync(400);
    expect(toast()).toBeNull();
    expect(document.getElementById('stack')).toBeNull();
  });
});
