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
