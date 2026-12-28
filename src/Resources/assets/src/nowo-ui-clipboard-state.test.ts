/**
 * 2.94: the copied state of copy buttons — data-copied + data-copied-label while the "copied" label lasts (same
 * timer), data-copy-failed and the failed text on a failed copy, a new click restarting the timer.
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

  const fail = (): void => {
    mockClipboard(vi.fn().mockRejectedValue(new Error('denied')));
    document.execCommand = vi.fn().mockReturnValue(false);
  };

  it('a failed copy sets data-copy-failed and the failed text (tooltip and label) for the same time', async () => {
    fail();
    btn.click();
    await flush();
    expect(btn.hasAttribute('data-copy-failed')).toBe(true);
    expect(btn.hasAttribute('data-copied')).toBe(false);
    expect(btn.getAttribute('data-copied-label')).toBe(mod.DEFAULT_FAILED_LABEL);
    expect(btn.getAttribute('aria-label')).toBe('Could not copy');
    vi.advanceTimersByTime(1600);
    expect(btn.hasAttribute('data-copy-failed')).toBe(false);
    expect(btn.hasAttribute('data-copied-label')).toBe(false);
    expect(btn.getAttribute('aria-label')).toBe('Copy');
  });

  it('failed text: the button override wins over the translated text on the runtime script', async () => {
    const script = document.createElement('script');
    script.type = 'application/x-test';
    script.setAttribute(mod.FAILED_LABEL_ATTR, 'No se pudo copiar');
    document.body.append(script);
    fail();
    btn.click();
    await flush();
    expect(btn.getAttribute('data-copied-label')).toBe('No se pudo copiar');
    vi.advanceTimersByTime(1600);
    btn.setAttribute(mod.FAILED_LABEL_ATTR, 'Link not copied');
    btn.click();
    await flush();
    expect(btn.getAttribute('data-copied-label')).toBe('Link not copied');
    expect(btn.getAttribute('aria-label')).toBe('Link not copied');
    vi.advanceTimersByTime(1600);
    // blank values fall through
    btn.setAttribute(mod.FAILED_LABEL_ATTR, ' ');
    script.setAttribute(mod.FAILED_LABEL_ATTR, '');
    btn.click();
    await flush();
    expect(btn.getAttribute('data-copied-label')).toBe('Could not copy');
  });

  it('a failure right after a success swaps the state and the label to the failed text', async () => {
    btn.click();
    await flush();
    expect(btn.getAttribute('aria-label')).toBe('Copied');
    fail();
    btn.click();
    await flush();
    expect(btn.getAttribute('aria-label')).toBe('Could not copy');
    expect(btn.hasAttribute('data-copied')).toBe(false);
    expect(btn.hasAttribute('data-copy-failed')).toBe(true);
    vi.advanceTimersByTime(1600);
    expect(btn.getAttribute('aria-label')).toBe('Copy');
  });

  it('a failure without a label attribute restores "Copy"; window.nowoUiCopyText without a target only returns', async () => {
    btn.removeAttribute('data-nowo-ui-clipboard-label');
    fail();
    btn.click();
    await flush();
    vi.advanceTimersByTime(1600);
    expect(btn.getAttribute('aria-label')).toBe('Copy');
    expect(await mod.copyText('x')).toBe(false);
  });

  it('ZRM-L4: a host button without label attributes gets back exactly its text, title and (absent) aria-label', async () => {
    document.body.innerHTML = '<button type="button" id="h" title="Copy the link" data-nowo-ui-clipboard data-nowo-ui-clipboard-text="x">Copy link</button>';
    const host = document.getElementById('h') as HTMLButtonElement;
    fail();
    host.click();
    await flush();
    expect(host.textContent).toBe('Could not copy');
    expect(host.getAttribute('aria-label')).toBe('Could not copy');
    // a click during the flash keeps the first snapshot
    mockClipboard(vi.fn().mockResolvedValue(undefined));
    host.click();
    await flush();
    expect(host.textContent).toBe('Copied');
    vi.advanceTimersByTime(1600);
    expect(host.textContent).toBe('Copy link');
    expect(host.hasAttribute('aria-label')).toBe(false);
    expect(host.getAttribute('title')).toBe('Copy the link');
    expect(host.hasAttribute('data-copied-label')).toBe(false);
  });

  it('ZRM-L4: an icon button keeps its own aria-label after the flash', async () => {
    btn.removeAttribute('data-nowo-ui-clipboard-label');
    btn.setAttribute('aria-label', 'Copy secret');
    btn.click();
    await flush();
    vi.advanceTimersByTime(1600);
    expect(btn.getAttribute('aria-label')).toBe('Copy secret');
  });
});
