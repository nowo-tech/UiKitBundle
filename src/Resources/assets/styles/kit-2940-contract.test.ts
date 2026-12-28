// @vitest-environment node
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';

const publicCss = fileURLToPath(new URL('../../public/css/', import.meta.url));

/** A 2.94 block: from its opening comment to the next marker (or the end of the file). */
function block(css: string, from: string, to: string): string {
  const start = css.indexOf(from);
  expect(start, from).toBeGreaterThan(-1);
  const end = css.indexOf(to, start);
  return css.slice(start, end === -1 ? undefined : end);
}

/** The top-level parts of a selector list (commas inside :is() / :where() kept). */
function parts(list: string): string[] {
  const out: string[] = [];
  let depth = 0;
  let current = '';
  for (const ch of list) {
    depth += ch === '(' ? 1 : ch === ')' ? -1 : 0;
    if (ch === ',' && depth === 0) {
      out.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  out.push(current.trim());
  return out;
}

/** Selector lists of every rule in a chunk (comments dropped, @media / @supports preludes skipped). */
function selectors(chunk: string): string[] {
  const clean = chunk.replace(/\/\*[\s\S]*?\*\//g, '');
  return [...clean.matchAll(/(^|[}\n])\s*([^{};@]+?)\s*\{/g)].map((m) => m[2]!.trim()).filter((s) => s !== '' && !s.startsWith('@'));
}

describe.each(['nowo-ui.unlayered.css', 'nowo-ui.css'])('2.94 CSS contract (%s)', (file) => {
  const css = readFileSync(publicCss + file, 'utf8');

  it('empty-state media: gap token, flex centring, :where() only', () => {
    const chunk = block(css, '/* --- Empty state media slot (2.94', '\n/* --- ');
    expect(chunk).toContain('margin-block-end: var(--nowo-ui-empty-media-gap, 0.75rem)');
    expect(chunk).toContain('display: flex');
    expect(chunk).toContain('justify-content: center');
    expect(chunk).toContain('max-inline-size: 100%');
    selectors(chunk).forEach((selector) => expect(parts(selector).every((part) => part.startsWith(':where(')), selector).toBe(true));
  });

  it('copied state: tokens, done icon swap, tooltip from data-copied-label, reduced motion, :where() only', () => {
    const chunk = block(css, '/* --- Copied state of copy buttons (2.94', '\n/* --- ');
    expect(chunk).toContain('var(--nowo-ui-copy-done-color, var(--nowo-ui-success-text))');
    expect(chunk).toContain('var(--nowo-ui-copy-done-bg, transparent)');
    expect(chunk).toContain('var(--nowo-ui-copy-failed-color, var(--nowo-ui-danger-text))');
    expect(chunk).toContain('[data-copy-failed]');
    expect(chunk).toContain('content: attr(data-copied-label)');
    expect(chunk).toContain(':where([data-copied] > .nowo-ui-copy__icon--done)');
    expect(chunk).toContain(':where([data-copied] > .nowo-ui-copy__icon) {\n  color: var(--nowo-ui-copy-done-color');
    expect(chunk).not.toContain('!important');
    expect(chunk).toMatch(/@media \(prefers-reduced-motion: reduce\) \{\s*:where\(\.nowo-ui-copy__icon\) \{\s*transition: none;/);
    selectors(chunk).forEach((selector) => expect(parts(selector).every((part) => part.startsWith(':where(')), selector).toBe(true));
  });

  it('details menus in the top layer: last-resort max-height, anchor positioning with flip fallbacks behind @supports', () => {
    const chunk = block(css, '/* --- <details> menus in the top layer (2.94', '\n/* 2.90: the toggle');
    expect(chunk).toContain('[popover][data-nowo-ui-menu-layer]');
    expect(chunk).toContain('max-height: min(70vh, 32rem)');
    expect(chunk).toContain('overflow-y: auto');
    expect(chunk).toContain('@supports (anchor-name: --a) and (position-try-fallbacks: flip-block)');
    expect(chunk).toContain('position-area: block-end span-inline-start');
    expect(chunk).toContain('position-try-fallbacks: flip-block, flip-inline, flip-block flip-inline');
    // inset: auto only inside @supports (no stranded panel where anchors are missing)
    expect(chunk.indexOf('inset: auto')).toBeGreaterThan(chunk.indexOf('@supports (anchor-name'));
  });
});
