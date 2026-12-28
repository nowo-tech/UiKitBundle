/**
 * 2.94: the copied state of copy buttons — data-copied + data-copied-label while the "copied" label lasts (same
 * timer), data-copy-failed on a failed copy, a new click restarting the timer.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as mod from './nowo-ui-clipboard';

function mockClipboard(writeText: ReturnType<typeof vi.fn>): void {
  Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText } });
}

const flush = async (): Promise<void> => {
  for (let i = 0; i < 4; i += 1) await Promise.resolve();
};

describe('clipboard copied state (2.94)', () => {
  let btn: HTMLButtonElement;

  beforeEach(() => {
    vi.useFakeTimers();
    mockClipboard(vi.fn().mockResolvedValue(undefined));
    document.body.innerHTML = `
      <button type="button" class="nowo-ui-btn nowo-ui-btn--icon" data-nowo-ui-clipboard data-nowo-ui-clipboard-text="secret"
              data-nowo-ui-clipboard-label="Copy" data-nowo-ui-clipboard-done-label="Copied" aria-label="Copy">
        <span class="nowo-ui-copy__icon" aria-hidden="true">c</span><span class="nowo-ui-copy__icon nowo-ui-copy__icon--done" aria-hidden="true">✓</span>
      </button>`;
    btn = document.querySelector('button')!;
    mod.bindNowoUiClipboard();
  });

  afterEach(() => {
    vi.useRealTimers();
    document.body.innerHTML = '';
    vi.restoreAllMocks();
  });

  it('sets data-copied and data-copied-label for the flash time, then clears them', async () => {
    btn.click();
    await flush();
    expect(btn.hasAttribute('data-copied')).toBe(true);
    expect(btn.getAttribute('data-copied-label')).toBe('Copied');
    expect(btn.getAttribute('aria-label')).toBe('Copied');
    expect(btn.hasAttribute('data-copy-failed')).toBe(false);
    vi.advanceTimersByTime(1600);
    expect(btn.hasAttribute('data-copied')).toBe(false);
    expect(btn.hasAttribute('data-copied-label')).toBe(false);
    expect(btn.getAttribute('aria-label')).toBe('Copy');
  });

  it('a repeated click restarts the timer', async () => {
    btn.click();
    await flush();
    vi.advanceTimersByTime(1000);
    btn.click();
    await flush();
    vi.advanceTimersByTime(1000);
    expect(btn.hasAttribute('data-copied')).toBe(true);
    vi.advanceTimersByTime(600);
    expect(btn.hasAttribute('data-copied')).toBe(false);
  });

  it('a failed copy sets data-copy-failed (no tooltip text of its own) for the same time', async () => {
    mockClipboard(vi.fn().mockRejectedValue(new Error('denied')));
    document.execCommand = vi.fn().mockReturnValue(false);
    btn.click();
    await flush();
    expect(btn.hasAttribute('data-copy-failed')).toBe(true);
    expect(btn.hasAttribute('data-copied')).toBe(false);
    expect(btn.hasAttribute('data-copied-label')).toBe(false);
    vi.advanceTimersByTime(1600);
    expect(btn.hasAttribute('data-copy-failed')).toBe(false);
  });

  it('a failure right after a success puts the normal label back and swaps the state', async () => {
    btn.click();
    await flush();
    expect(btn.getAttribute('aria-label')).toBe('Copied');
    mockClipboard(vi.fn().mockRejectedValue(new Error('denied')));
    document.execCommand = vi.fn().mockReturnValue(false);
    btn.click();
    await flush();
    expect(btn.getAttribute('aria-label')).toBe('Copy');
    expect(btn.hasAttribute('data-copied')).toBe(false);
    expect(btn.hasAttribute('data-copy-failed')).toBe(true);
  });

  it('a failure without a label attribute falls back to "Copy"; window.nowoUiCopyText without a target only returns', async () => {
    btn.removeAttribute('data-nowo-ui-clipboard-label');
    btn.click();
    await flush();
    mockClipboard(vi.fn().mockRejectedValue(new Error('denied')));
    document.execCommand = vi.fn().mockReturnValue(false);
    btn.click();
    await flush();
    expect(btn.getAttribute('aria-label')).toBe('Copy');
    expect(await mod.copyText('x')).toBe(false);
  });
});
