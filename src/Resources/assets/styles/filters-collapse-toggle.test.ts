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

/** 2.98 (Beacon request #696 b): the fold tab of a filter card never leaves the card; the browser check is the demo e2e filters-collapse-bounds.spec.ts. */
describe.each(['nowo-ui.unlayered.css', 'nowo-ui.css'])('filter fold toggle inside its card (%s)', (file) => {
  const css = readFileSync(publicCss + file, 'utf8');

  it('sizes the tab with logical properties: the icon size at least, the card width at most', () => {
    const toggle = rule(css, '.nowo-ui-filters-collapse__toggle.nowo-ui-corner-tab');
    expect(toggle).toContain('inline-size: auto');
    expect(toggle).toContain('min-inline-size: max(24px, var(--nowo-ui-corner-tab-width, 1.5rem))');
    expect(toggle).toContain('max-inline-size: 100%');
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
