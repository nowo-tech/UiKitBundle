import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

/**
 * UiKit 2.87.1 (WCAG 2.2 SC 2.5.8, target size minimum): the pages with row actions, corner tabs and toasts pass the
 * axe `target-size` rule (tag wcag22aa, no violation of any impact) at 375 and 1280 px in light and dark, and every
 * icon-only control of the kit (row actions, icon buttons, the corner tab, the toast dismiss) is a box of at least
 * 24x24 CSS px.
 */
type Theme = 'light' | 'dark';

const PAGES = [
  '/kitchen-sink',
  '/page-contract/orders',
  '/kit/row-actions-confirm',
  '/kit/context-menu',
  '/kit/mobile',
  '/catalogue/cards-tables',
  '/catalogue/admin/data-tables',
] as const;
const WIDTHS = [375, 1280] as const;
const THEMES: Theme[] = ['light', 'dark'];

const CONTROLS = '.nowo-ui-action, .nowo-ui-btn--icon, .nowo-ui-corner-tab, .nowo-ui-toast__dismiss, .nowo-ui-kebab__summary';

async function open(page: Page, path: string, width: number, theme: Theme): Promise<void> {
  await page.setViewportSize({ width, height: 800 });
  await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' });
  await page.goto(path);
  await page.evaluate((t) => {
    document.documentElement.setAttribute('data-theme', t);
    document.documentElement.setAttribute('data-bs-theme', t);
  }, theme);
}

async function smallControls(page: Page): Promise<string[]> {
  return page.evaluate((selector) => {
    const out: string[] = [];
    document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
      if (el.closest('.sf-toolbar, [id^="sfwdt"], noscript')) return;
      const box = el.getBoundingClientRect();
      if (!box.width && !box.height) return;
      if (getComputedStyle(el).visibility === 'hidden') return;
      if (box.width < 23.5 || box.height < 23.5) {
        out.push(`${el.tagName.toLowerCase()}.${[...el.classList].join('.')} ${box.width.toFixed(1)}x${box.height.toFixed(1)}`);
      }
    });
    return out;
  }, CONTROLS);
}

for (const path of PAGES) {
  for (const width of WIDTHS) {
    for (const theme of THEMES) {
      test(`${path} at ${width}px ${theme}: target-size passes, kit icon controls are 24x24 or larger`, async ({ page }) => {
        await open(page, path, width, theme);
        expect(await page.locator(CONTROLS).count(), `${path} has kit controls`).toBeGreaterThan(0);
        expect(await smallControls(page)).toEqual([]);

        const result = await new AxeBuilder({ page }).withRules(['target-size']).exclude('.sf-toolbar').analyze();
        expect(result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
      });
    }
  }
}

test('icon-only row actions keep their glyph size and grow only their box', async ({ page }) => {
  await open(page, '/kit/row-actions-confirm', 1280, 'light');
  const action = page.locator('.nowo-ui-row-actions--icon .nowo-ui-action').first();
  await expect(action).toBeVisible();
  const sizes = await action.evaluate((el) => {
    const box = el.getBoundingClientRect();
    const glyph = el.querySelector('svg, i, img');
    const g = glyph ? glyph.getBoundingClientRect() : { width: 0, height: 0 };
    return { width: box.width, height: box.height, glyphWidth: g.width, glyphHeight: g.height };
  });
  expect(sizes.width).toBeGreaterThanOrEqual(24);
  expect(sizes.height).toBeGreaterThanOrEqual(24);
  expect(sizes.glyphHeight).toBeGreaterThan(0);
  expect(sizes.glyphHeight).toBeLessThan(20);
});
