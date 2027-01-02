import { Application } from '@hotwired/stimulus';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { bindNowoUiToast } from '../src/nowo-ui-toast';
import ToastStackController from './toast_stack_controller';

/**
 * 2.97.1: the peer and js/nowo-ui-toast.js on one page (`theme.toasts.in_dialogs` needs the script). The script owns
 * the timers of the toasts it arms; the peer keeps none, whatever the load order.
 */
describe('toast-stack with the kit script', () => {
  let app: Application | null = null;
  const toast = (): HTMLElement | null => document.getElementById('toast');
  const startPeer = async (): Promise<void> => {
    app = Application.start();
    app.register('toast-stack', ToastStackController);
    await vi.advanceTimersByTimeAsync(0);
  };
  const startScript = async (): Promise<void> => {
    bindNowoUiToast();
    await vi.advanceTimersByTimeAsync(0);
  };
  const move = async (): Promise<void> => {
    document.getElementById('there')!.appendChild(document.getElementById('stack')!);
    await vi.advanceTimersByTimeAsync(0);
  };

  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date'] });
    document.documentElement.setAttribute('data-motion', 'reduce');
    document.body.innerHTML = `
      <div id="stack" data-nowo-ui-toast-stack data-controller="toast-stack">
        <div id="toast" data-nowo-ui-toast data-toast-stack-target="toast" data-timeout="4000">
          <button id="close" type="button" data-nowo-ui-toast-dismiss data-action="toast-stack#dismiss">Close</button>
        </div>
      </div>
      <div id="there"></div>`;
  });

  afterEach(() => {
    app?.stop();
    app = null;
    document.body.innerHTML = '';
    document.documentElement.removeAttribute('data-motion');
    vi.useRealTimers();
  });

  for (const order of ['script first', 'peer first'] as const) {
    describe(`${order}, sticky toast`, () => {
      beforeEach(async () => {
        toast()!.setAttribute('data-timeout', '0');
        if (order === 'script first') {
          await startScript();
          await startPeer();
        } else {
          await startPeer();
          await startScript();
        }
      });

      it('runs no timer and keeps the toast', async () => {
        expect(vi.getTimerCount()).toBe(0);
        toast()!.dispatchEvent(new MouseEvent('mouseenter'));
        toast()!.dispatchEvent(new MouseEvent('mouseleave'));
        await vi.advanceTimersByTimeAsync(60000);
        expect(toast()).not.toBeNull();
      });
    });
  }

  it('lets the peer time a toast that a script of the page appended', async () => {
    await startScript();
    await startPeer();
    const late = document.createElement('div');
    late.id = 'late';
    late.setAttribute('data-nowo-ui-toast', '');
    late.setAttribute('data-toast-stack-target', 'toast');
    late.setAttribute('data-timeout', '4000');
    const viaWindow = vi.spyOn(window, 'nowoUiDismissToast');
    await vi.advanceTimersByTimeAsync(1000);
    document.getElementById('stack')!.appendChild(late);
    await vi.advanceTimersByTimeAsync(0);
    expect(late.hasAttribute('data-nowo-ui-toast-armed')).toBe(false);
    expect(vi.getTimerCount()).toBe(2);
    await vi.advanceTimersByTimeAsync(4100);
    expect(viaWindow).toHaveBeenCalledTimes(1);
    expect(viaWindow).toHaveBeenCalledWith(late);
    expect(document.getElementById('late')).toBeNull();
    viaWindow.mockRestore();
  });

  it('times once a toast restored from the Turbo cache (turbo:render)', async () => {
    await startScript();
    await startPeer();
    const snapshot = document.body.innerHTML;
    expect(snapshot).toContain('data-nowo-ui-toast-armed');
    await vi.advanceTimersByTimeAsync(4100);
    expect(toast()).toBeNull();
    expect(vi.getTimerCount()).toBe(0);

    document.body.innerHTML = snapshot;
    await vi.advanceTimersByTimeAsync(0);
    expect(toast()!.hasAttribute('data-nowo-ui-toast-armed')).toBe(true);
    expect(vi.getTimerCount()).toBe(0);

    document.dispatchEvent(new Event('turbo:render'));
    await vi.advanceTimersByTimeAsync(0);
    expect(vi.getTimerCount()).toBe(1);
    document.dispatchEvent(new Event('turbo:render'));
    expect(vi.getTimerCount()).toBe(1);
    await vi.advanceTimersByTimeAsync(4100);
    expect(toast()).toBeNull();
  });

  for (const order of ['script first', 'peer first'] as const) {
    describe(order, () => {
      beforeEach(async () => {
        if (order === 'script first') {
          await startScript();
          await startPeer();
        } else {
          await startPeer();
          await startScript();
        }
      });

      it('runs exactly one timer, the script one', async () => {
        expect(toast()!.hasAttribute('data-nowo-ui-toast-armed')).toBe(true);
        expect(vi.getTimerCount()).toBe(1);
        const viaWindow = vi.spyOn(window, 'nowoUiDismissToast');
        await vi.advanceTimersByTimeAsync(3900);
        expect(toast()).not.toBeNull();
        await vi.advanceTimersByTimeAsync(200);
        expect(toast()).toBeNull();
        expect(viaWindow).not.toHaveBeenCalled();
        viaWindow.mockRestore();
      });

      it('keeps a focused toast after the pointer leaves', async () => {
        document.getElementById('close')!.focus();
        toast()!.dispatchEvent(new MouseEvent('mouseenter'));
        toast()!.dispatchEvent(new MouseEvent('mouseleave'));
        expect(vi.getTimerCount()).toBe(0);
        await vi.advanceTimersByTimeAsync(10000);
        expect(toast()).not.toBeNull();
      });

      it('pauses on hover and starts one timer again on leave', async () => {
        toast()!.dispatchEvent(new MouseEvent('mouseenter'));
        expect(vi.getTimerCount()).toBe(0);
        toast()!.dispatchEvent(new MouseEvent('mouseleave'));
        expect(vi.getTimerCount()).toBe(1);
      });

      it('keeps the time left when the stack moves into a dialog', async () => {
        await vi.advanceTimersByTimeAsync(3000);
        await move();
        expect(vi.getTimerCount()).toBe(1);
        await vi.advanceTimersByTimeAsync(900);
        expect(toast()).not.toBeNull();
        await vi.advanceTimersByTimeAsync(200);
        expect(toast()).toBeNull();
      });

      it('dismisses through the script from the peer action', async () => {
        const viaWindow = vi.spyOn(window, 'nowoUiDismissToast');
        const shown = toast();
        document.getElementById('close')!.click();
        expect(viaWindow).toHaveBeenCalledWith(shown);
        await vi.advanceTimersByTimeAsync(0);
        expect(toast()).toBeNull();
        viaWindow.mockRestore();
      });
    });
  }
});
