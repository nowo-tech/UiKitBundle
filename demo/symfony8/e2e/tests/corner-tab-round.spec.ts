import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { test, expect, type Page } from '@playwright/test';

/**
 * 2.97.2 (Beacon board card 148a4383): the corner tab tokens and the round corner button.
 *
 * - The default tab (the `_corner_tab` partial, the table mode toggle, the filter fold) renders exactly as in 2.97.0
 *   when no token is set: the computed styles below were read from the 2.97.0 stylesheet (left to right and right to
 *   left, at rest, hovered and focused).
 * - `.nowo-ui-corner-tab--round` and `data-nowo-ui-corner-tabs="round"` on an ancestor draw a circle of at least 24x24
 *   CSS px on the card's inline-end edge (right edge left to right, left edge right to left), half outside the card,
 *   a little below the top corner, at 320 and 1440 px, with no sideways scroll of the page; the point in its middle is
 *   the button; keyboard focus shows a ring; forced colours keep a system-coloured border.
 * - A host rule on `.nowo-ui-corner-tab` alone, unlayered and loaded after the kit, still wins over the round rule.
 *
 * No demo route: the page is built with setContent from the bundle's built stylesheet (src/Resources/public), so the
 * test needs the repository mounted (make test-e2e-corner-tab); it is skipped when the file is missing.
 */

// CORNER_TAB_CSS: another build of nowo-ui.css (e.g. the 2.97.0 one) for the "as in 2.97.0" test only
const CSS_FILE = process.env.CORNER_TAB_CSS ? resolve(process.env.CORNER_TAB_CSS) : resolve(__dirname, '../../../../src/Resources/public/css/nowo-ui.css');
const available = existsSync(CSS_FILE);

const ICON = '<span class="nowo-ui-corner-tab__icon" aria-hidden="true"><svg viewBox="0 0 16 16"><path fill="currentColor" d="M2 2h12v12H2z"/></svg></span>';

const cornerTab = (testid: string, extra = ''): string =>
  `<button class="nowo-ui-corner-tab${extra}" type="button" aria-label="Card settings" title="Card settings" data-testid="${testid}">${ICON}</button>`;

const fold = (testid: string): string => `
  <form method="get" class="nowo-ui-filter-bar nowo-ui-card">
    <div class="nowo-ui-filters-collapse" data-controller="filters-collapse">
      <button type="button" class="nowo-ui-filters-collapse__toggle nowo-ui-corner-tab nowo-ui-corner-tab--under" aria-expanded="true" aria-label="Hide filters" title="Hide filters" data-testid="${testid}"><span class="nowo-ui-filters-collapse__icon" aria-hidden="true"><svg viewBox="0 0 16 16"><path fill="currentColor" d="M2 2h12v12H2z"/></svg></span></button>
      <p class="nowo-ui-filters-collapse__summary" hidden>No active filters</p>
    </div>
    <input type="search" name="q" aria-label="Search">
  </form>`;

const table = (testid: string): string => `
  <div class="nowo-ui-card">
    <div class="nowo-ui-responsive-table nowo-ui-responsive-table--corner">
      <div class="nowo-ui-responsive-table__bar">
        <button type="button" class="nowo-ui-responsive-table__toggle nowo-ui-corner-tab" aria-pressed="false" aria-label="Fit columns" title="Fit columns" data-testid="${testid}"><span class="nowo-ui-responsive-table__icon nowo-ui-responsive-table__icon--scroll" aria-hidden="true"><svg viewBox="0 0 16 16"><path fill="currentColor" d="M2 2h12v12H2z"/></svg></span></button>
      </div>
      <table><tbody><tr><td>Alpha</td><td>Beta</td></tr></tbody></table>
    </div>
  </div>`;

const card = (inner: string, attrs = ''): string => `<div class="nowo-ui-card nowo-ui-corner-host"${attrs}>${inner}<p>Card body text that fills the card.</p></div>`;

const BODY = `
  ${card(cornerTab('tab'))}
  ${fold('fold')}
  ${table('table')}
  ${card(cornerTab('round', ' nowo-ui-corner-tab--round'))}
  <div data-nowo-ui-corner-tabs="round">
    ${fold('round-fold')}
    ${table('round-table')}
  </div>`;

const PAGE = (dir: 'ltr' | 'rtl', hostCss = ''): string => `<!doctype html><html lang="en" dir="${dir}"><head><meta charset="utf-8"><title>corner tab</title>
  <style>${readFileSync(CSS_FILE, 'utf8')}</style>
  <style>body { margin: 0; padding: 1rem; font: 14px/1.4 system-ui, sans-serif; } .nowo-ui-card { padding: 1rem; } ${hostCss}</style>
  </head><body>${BODY}</body></html>`;

async function load(page: Page, width: number, dir: 'ltr' | 'rtl', hostCss = ''): Promise<void> {
  await page.setViewportSize({ width, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setContent(PAGE(dir, hostCss));
}

const PROPS = [
  'position', 'z-index', 'width', 'height',
  'border-top-width', 'border-right-width', 'border-bottom-width', 'border-left-width',
  'border-top-color', 'border-right-color', 'border-bottom-color', 'border-left-color',
  'border-top-left-radius', 'border-top-right-radius', 'border-bottom-right-radius', 'border-bottom-left-radius',
  'background-color', 'color', 'box-shadow', 'font-size',
] as const;

/** The computed styles, plus the box's distance from its host's padding edges (px, rounded to 0.1). */
async function styles(page: Page, testid: string): Promise<Record<string, string>> {
  return page.getByTestId(testid).evaluate((el, props) => {
    const cs = getComputedStyle(el);
    const host = el.offsetParent as HTMLElement;
    const b = el.getBoundingClientRect();
    const h = host.getBoundingClientRect();
    const px = (n: number): string => `${Math.round(n * 10) / 10}px`;
    return {
      ...Object.fromEntries(props.map((p) => [p, cs.getPropertyValue(p)])),
      'from-top': px(b.top - h.top - host.clientTop),
      'from-left': px(b.left - h.left - host.clientLeft),
      'from-right': px(h.left + host.clientLeft + host.clientWidth - b.right),
    };
  }, [...PROPS]);
}

/* The 2.97.0 rendering of the default tab (see the header); ltr and rtl differ only for the fold tab. */
const BORDER = 'color(srgb 0.626863 0.727255 0.934314)';
const BG = 'color(srgb 0.91451 0.938823 0.992157)';
const HOVER_BG = 'color(srgb 0.846118 0.889882 0.985882)';
const INK = 'rgb(37, 99, 235)';

const SQUARE = {
  position: 'absolute', 'from-top': '0px', 'z-index': '1', width: '24px', height: '24px',
  'border-top-width': '0px', 'border-bottom-width': '1px',
  'border-bottom-color': BORDER,
  'border-top-left-radius': '0px', 'border-bottom-right-radius': '0px',
  'background-color': BG, color: INK, 'box-shadow': 'none', 'font-size': '14px',
};

test.describe('corner tab tokens and the round corner button (2.97.2)', () => {
  test.skip(!available, 'needs the built bundle stylesheet (make test-e2e-corner-tab mounts the repository)');

  for (const dir of ['ltr', 'rtl'] as const) {
    test(`${dir}: the default tab, table toggle and fold tab render as in 2.97.0`, async ({ page }) => {
      await load(page, 1440, dir);
      for (const id of ['tab', 'table']) {
        expect(await styles(page, id), id).toMatchObject({
          ...SQUARE,
          'from-right': '0px', 'border-right-width': '0px', 'border-left-width': '1px', 'border-left-color': BORDER,
          'border-top-right-radius': '6px', 'border-bottom-left-radius': '6px',
        });
      }
      const foldZ = { ...SQUARE, 'z-index': '-1' };
      expect(await styles(page, 'fold'), 'fold').toMatchObject(
        dir === 'ltr'
          ? { ...foldZ, 'from-right': '0px', 'border-right-width': '0px', 'border-left-width': '1px', 'border-top-right-radius': '6px', 'border-bottom-left-radius': '6px', 'border-top-left-radius': '0px' }
          : { ...foldZ, 'from-left': '0px', 'border-left-width': '0px', 'border-right-width': '1px', 'border-top-left-radius': '6px', 'border-bottom-right-radius': '6px', 'border-top-right-radius': '0px', 'border-bottom-left-radius': '0px' },
      );

      await page.getByTestId('tab').hover();
      expect(await styles(page, 'tab')).toMatchObject({ 'background-color': HOVER_BG, color: INK, 'box-shadow': 'none' });
    });

    for (const width of [320, 1440]) {
      test(`${dir} at ${width}px: the round button sits on the card's inline-end edge`, async ({ page }) => {
        await load(page, width, dir);
        for (const id of ['round', 'round-fold', 'round-table']) {
          const geo = await page.getByTestId(id).evaluate((el) => {
            const host = el.closest('.nowo-ui-card, .nowo-ui-corner-host, form')!;
            const b = el.getBoundingClientRect();
            const h = host.getBoundingClientRect();
            const hit = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2);
            const cs = getComputedStyle(el);
            return {
              w: b.width, h: b.height, top: b.top - h.top - host.clientTop, centre: b.left + b.width / 2, hostLeft: h.left + host.clientLeft, hostRight: h.left + host.clientLeft + host.clientWidth,
              radius: cs.borderTopLeftRadius, borders: [cs.borderTopWidth, cs.borderRightWidth, cs.borderBottomWidth, cs.borderLeftWidth],
              shadow: cs.boxShadow, hit: hit !== null && (hit === el || el.contains(hit)),
              hostOverflow: getComputedStyle(el.closest('.nowo-ui-card') ?? host).overflow,
            };
          });
          expect(geo.w, `${id} width`).toBeGreaterThanOrEqual(24);
          expect(geo.h, `${id} height`).toBeGreaterThanOrEqual(24);
          expect(Math.abs(geo.w - geo.h), `${id} is a circle`).toBeLessThan(0.5);
          expect(geo.radius).toBe('50%');
          expect(geo.borders).toEqual(['1px', '1px', '1px', '1px']);
          expect(geo.shadow).not.toBe('none');
          expect(geo.top, `${id} a little below the top corner`).toBeCloseTo(12, 0);
          // its centre is on the inline-end padding edge: right left to right, left right to left
          expect(Math.abs(geo.centre - (dir === 'ltr' ? geo.hostRight : geo.hostLeft)), `${id} centre on the edge`).toBeLessThan(1);
          expect(geo.hit, `${id} is not covered`).toBe(true);
          expect(geo.hostOverflow, `${id} card does not clip it`).toBe('visible');
        }
        const scroll = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(scroll, 'no sideways scroll').toBeLessThanOrEqual(0);
      });
    }

    test(`${dir}: keyboard focus rings the round button; forced colours keep its border`, async ({ page }) => {
      await load(page, 1440, dir);
      const round = page.getByTestId('round');
      await round.focus();
      await page.keyboard.press('Shift+Tab');
      await page.keyboard.press('Tab');
      await expect(round).toBeFocused();
      const ring = await round.evaluate((el) => {
        const cs = getComputedStyle(el);
        return { visible: el.matches(':focus-visible'), style: cs.outlineStyle, width: cs.outlineWidth, shadow: cs.boxShadow };
      });
      expect(ring).toMatchObject({ visible: true, style: 'solid', width: '2px' });
      expect(ring.shadow).toContain('6px');

      await page.emulateMedia({ forcedColors: 'active' });
      const forced = await round.evaluate((el) => {
        const cs = getComputedStyle(el);
        return { border: cs.borderTopWidth, style: cs.borderTopStyle, outline: cs.outlineStyle };
      });
      expect(forced).toEqual({ border: '1px', style: 'solid', outline: 'solid' });
    });
  }

  test('tokens restyle both shapes; a host rule on .nowo-ui-corner-tab alone still wins', async ({ page }) => {
    await load(page, 1440, 'ltr', `
      :root { --nowo-ui-corner-tab-round-size: 2.5rem; --nowo-ui-corner-tab-round-offset: 2rem; --nowo-ui-corner-tab-bg: rgb(255, 0, 0); --nowo-ui-corner-tab-radius: 3px; --nowo-ui-corner-tab-shadow: 0 0 0 4px rgb(0, 0, 255); }
    `);
    expect(await styles(page, 'round')).toMatchObject({ width: '40px', height: '40px', 'from-top': '32px', 'background-color': 'rgb(255, 0, 0)', 'box-shadow': 'rgb(0, 0, 255) 0px 0px 0px 4px' });
    expect(await styles(page, 'tab')).toMatchObject({ 'background-color': 'rgb(255, 0, 0)', 'border-bottom-left-radius': '3px', 'box-shadow': 'rgb(0, 0, 255) 0px 0px 0px 4px' });

    await load(page, 1440, 'ltr', '.nowo-ui-corner-tab { top: 5px; border-radius: 2px; background: rgb(0, 128, 0); }');
    for (const id of ['round', 'round-fold', 'tab']) {
      expect(await styles(page, id), id).toMatchObject({ 'from-top': '5px', 'border-top-left-radius': '2px', 'background-color': 'rgb(0, 128, 0)' });
    }
  });
});
