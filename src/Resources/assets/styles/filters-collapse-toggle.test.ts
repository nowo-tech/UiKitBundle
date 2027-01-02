// @vitest-environment node
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { describe, expect, it } from 'vitest';

const publicCss = fileURLToPath(new URL('../../public/css/', import.meta.url));

function rule(css: string, selector: string): string {
  const start = css.indexOf(`\n${selector} {`);
  expect(start, `${selector} rule`).toBeGreaterThan(-1);
  return css.slice(start, css.indexOf('}', start));
}

/** 2.96.2 (Beacon request #696 b): the fold tab of a filter card never leaves the card; the browser check is the demo e2e filters-collapse-bounds.spec.ts. */
describe.each(['nowo-ui.unlayered.css', 'nowo-ui.css'])('filter fold toggle inside its card (%s)', (file) => {
  const css = readFileSync(publicCss + file, 'utf8');

  it('sizes the tab with logical properties: the icon size at least, the card width at most', () => {
    const toggle = rule(css, ':where(.nowo-ui-filters-collapse__toggle).nowo-ui-corner-tab');
    expect(toggle).toContain('inline-size: auto');
    expect(toggle).toContain('min-inline-size: max(24px, var(--nowo-ui-corner-tab-width, 1.5rem))');
    expect(toggle).toContain('max-inline-size: 100%');
  });

  it('weighs as one class, after the kit corner-tab rule, so a later host rule on .nowo-ui-corner-tab wins', () => {
    const base = css.indexOf('\n.nowo-ui-corner-tab {');
    const fold = css.indexOf('\n:where(.nowo-ui-filters-collapse__toggle).nowo-ui-corner-tab {');
    expect(base).toBeGreaterThan(-1);
    expect(fold).toBeGreaterThan(base);
    expect(css).not.toContain('\n.nowo-ui-filters-collapse__toggle.nowo-ui-corner-tab {');
  });

  it('sits in the inline-end corner of the card, mirrored right to left', () => {
    const toggle = rule(css, ':where(.nowo-ui-filters-collapse__toggle).nowo-ui-corner-tab');
    expect(toggle).toContain('inset: auto');
    // 2.97.2: offset tokens, default 0 (the 2.96.2 corner)
    expect(toggle).toContain('inset-block-start: var(--nowo-ui-corner-tab-offset-block, 0)');
    expect(toggle).toContain('inset-inline-end: var(--nowo-ui-corner-tab-offset-inline, 0)');
    expect(toggle).toContain('border-inline-end: 0');
    expect(toggle).toContain('border-start-end-radius:');
    // the other corner tabs keep their physical corner
    expect(rule(css, '.nowo-ui-corner-tab')).toContain('right: var(--nowo-ui-corner-tab-offset-inline, 0)');
  });

  it('opens a row as tall as the tab above the fields when the tab holds a text label', () => {
    const row = rule(css, 'form:has(> .nowo-ui-filters-collapse .nowo-ui-icon--text):not(.nowo-ui-filter-sheet__dialog-body form)::before');
    expect(row).toContain("content: ''");
    expect(row).toContain('grid-column: 1 / -1');
    expect(row).toContain('flex: 0 0 100%');
    expect(row).toContain('inline-size: 100%');
    expect(row).toContain('block-size: max(24px, var(--nowo-ui-corner-tab-height, 1.5rem))');
    expect(row).toContain('pointer-events: none');
    expect(rule(css, '.nowo-ui-filters-collapse:has(.nowo-ui-icon--text) > .nowo-ui-filters-collapse__summary,\n.nowo-ui-filter-sheet__dialog-body .nowo-ui-filters-collapse__summary')).toContain('padding-inline-end: 0');
  });

  it('lets a text label shrink and end with an ellipsis', () => {
    expect(rule(css, '.nowo-ui-filters-collapse__icon:has(> .nowo-ui-icon--text)')).toContain('min-inline-size: 0');
    const text = rule(css, '.nowo-ui-filters-collapse__icon > .nowo-ui-icon--text');
    expect(text).toContain('min-inline-size: 0');
    expect(text).toContain('text-overflow: ellipsis');
  });

  it('wraps the summary line and keeps it clear of the tab', () => {
    const summaries = css.split('\n.nowo-ui-filters-collapse__summary {').slice(1).map((part) => part.slice(0, part.indexOf('}')));
    const summary = summaries.join('\n');
    expect(summary).toContain('min-inline-size: 0');
    expect(summary).toContain('overflow-wrap: break-word');
    expect(summary).toContain('padding-inline-end:');
  });
});
