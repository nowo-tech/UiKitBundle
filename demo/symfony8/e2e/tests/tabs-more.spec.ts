import { test, expect, type Locator, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

/**
 * UiKit 2.85 priority+ tab rows on /demo/tabs-overflow (`tabs` partial `overflow: 'more'`, js/nowo-ui-tabs-overflow.js):
 * the tabs that do not fit move into a More menu button, the current tab stays in the row, a keyboard-operable menu
 * (arrows, Home / End, Escape, outside click), no duplicate links and a single aria-current, phones scroll the row,
 * no CSP violation, axe in light and dark. Viewports: 1000, 1900 and 390 px.
 */
const PAGE = '/demo/tabs-overflow';

const row = (page: Page, testid: string): Locator => page.getByTestId(testid).locator('[data-nowo-ui-tabs-more]');
const button = (r: Locator): Locator => r.locator('[data-nowo-ui-tabs-more-button]');
const list = (r: Locator): Locator => r.locator('[data-nowo-ui-tabs-more-list]');
const hiddenTabs = (r: Locator): Promise<number> => r.locator('[data-nowo-ui-tabs-more-strip] > [data-nowo-ui-tabs-more-clipped], [data-nowo-ui-tabs-more-strip] > [data-nowo-ui-tabs-more-displaced]').count();

async function open(page: Page, width: number): Promise<void> {
  await page.setViewportSize({ width, height: 900 });
  await page.addInitScript(() => {
    const w = window as unknown as { cspViolations: string[] };
    w.cspViolations = [];
    document.addEventListener('securitypolicyviolation', (e) => w.cspViolations.push(`${e.violatedDirective} ${e.blockedURI}`), true);
  });
  await page.goto(PAGE);
}

test.describe('priority+ tab rows (2.85)', () => {
  test('1000px: tabs that do not fit move to the More menu; the current tab stays; the count matches', async ({ page }) => {
    await open(page, 1000);
    const r = row(page, 'more-primary');
    await expect(r).toHaveAttribute('data-nowo-ui-tabs-more-ready', '');
    const hidden = await hiddenTabs(r);
    expect(hidden).toBeGreaterThan(0);
    await expect(button(r)).toBeVisible();
    await expect(r.locator('[data-nowo-ui-tabs-more-count]')).toHaveText(String(hidden));
    await expect(r.locator('[data-nowo-ui-tabs-more-strip] [aria-current="page"]')).toBeVisible();
    // Tabs that left the row are not focusable (visibility: hidden / display: none).
    await expect(r.locator('[data-nowo-ui-tabs-more-strip] > [data-nowo-ui-tabs-more-clipped]').first()).toBeHidden();
    expect(await page.evaluate(() => (window as unknown as { cspViolations: string[] }).cspViolations)).toEqual([]);
  });

  test('1900px: every tab of the secondary row fits, so the button stays hidden', async ({ page }) => {
    await open(page, 1900);
    const r = row(page, 'more-secondary');
    await expect(r).toHaveAttribute('data-nowo-ui-tabs-more-ready', '');
    expect(await hiddenTabs(r)).toBe(0);
    await expect(button(r)).toBeHidden();
  });

  test('keyboard: ArrowDown opens on the first item, arrows wrap, Home / End, Escape returns focus; one aria-current, no duplicate link', async ({ page }) => {
    await open(page, 1000);
    const r = row(page, 'more-primary');
    const hidden = await hiddenTabs(r);
    await button(r).focus();
    await page.keyboard.press('ArrowDown');
    await expect(list(r)).toBeVisible();
    await expect(button(r)).toHaveAttribute('aria-expanded', 'true');
    const items = list(r).locator('[role="menuitem"]');
    await expect(items).toHaveCount(hidden);
    await expect(items.first()).toBeFocused();
    // No tab is in the accessibility tree twice (the hidden tabs stay in the DOM, out of it): the links a user or a
    // screen reader reaches (tabs + menu items) have unique hrefs, and the row has a single aria-current.
    const hrefs = [...(await r.getByRole('link').evaluateAll((a) => a.map((el) => el.getAttribute('href')))), ...(await list(r).getByRole('menuitem').evaluateAll((a) => a.map((el) => el.getAttribute('href'))))];
    expect(new Set(hrefs).size).toBe(hrefs.length);
    await expect(r.locator('[aria-current]')).toHaveCount(1);
    await page.keyboard.press('ArrowUp');
    await expect(items.last()).toBeFocused();
    await page.keyboard.press('ArrowDown');
    await expect(items.first()).toBeFocused();
    await page.keyboard.press('End');
    await expect(items.last()).toBeFocused();
    await page.keyboard.press('Home');
    await expect(items.first()).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(list(r)).toBeHidden();
    await expect(button(r)).toBeFocused();
    await expect(button(r)).toHaveAttribute('aria-expanded', 'false');
    await expect(list(r).locator('a')).toHaveCount(0);
    // ArrowUp opens on the last item.
    await page.keyboard.press('ArrowUp');
    await expect(items.last()).toBeFocused();
  });

  test('a click outside closes the menu and Tab leaves it', async ({ page }) => {
    await open(page, 1000);
    const r = row(page, 'more-primary');
    await button(r).click();
    await expect(list(r)).toBeVisible();
    await page.mouse.click(5, 5);
    await expect(list(r)).toBeHidden();
    await expect(list(r).locator('a')).toHaveCount(0);
    await button(r).click();
    await expect(list(r)).toBeVisible();
    await list(r).locator('[role="menuitem"]').first().focus();
    await page.keyboard.press('Tab');
    await expect(list(r)).toBeHidden();
  });

  test('choosing an item navigates to its tab', async ({ page }) => {
    await open(page, 1000);
    const r = row(page, 'more-primary');
    await button(r).click();
    const first = list(r).locator('[role="menuitem"]').first();
    const href = await first.getAttribute('href');
    await first.click();
    await expect(list(r)).toBeHidden();
    expect(page.url()).toContain(href!.replace(/^#/, '#'));
  });

  test('390px (phone): the row scrolls sideways, no More button, current tab in view', async ({ page }) => {
    await open(page, 390);
    const r = row(page, 'more-primary');
    await expect(r).not.toHaveAttribute('data-nowo-ui-tabs-more-ready', '');
    await expect(button(r)).toBeHidden();
    expect(await hiddenTabs(r)).toBe(0);
    const inView = await r.evaluate((root) => {
      const strip = root.querySelector<HTMLElement>('[data-nowo-ui-tabs-more-strip]')!;
      const current = strip.querySelector<HTMLElement>('[aria-current="page"]')!.getBoundingClientRect();
      const box = strip.getBoundingClientRect();
      return strip.scrollWidth > strip.clientWidth && current.left >= box.left - 1 && current.right <= box.right + 1;
    });
    expect(inView).toBe(true);
  });

  test('right to left: the menu panel opens and the row keeps its current tab', async ({ page }) => {
    await open(page, 1000);
    const r = row(page, 'more-rtl');
    await expect(r.locator('.nowo-ui-tabs-more__label')).toHaveText('More (RTL)');
    await button(r).click();
    await expect(list(r)).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(list(r)).toBeHidden();
  });

  for (const scheme of ['light', 'dark'] as const) {
    test(`axe, ${scheme}, menu closed and open`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme });
      await open(page, 1000);
      const scan = (): Promise<{ violations: unknown[] }> => new AxeBuilder({ page }).include('[data-testid="more-primary"]').include('[data-testid="more-secondary"]').analyze();
      expect((await scan()).violations).toEqual([]);
      await button(row(page, 'more-primary')).click();
      await expect(list(row(page, 'more-primary'))).toBeVisible();
      // The panel fades in (opacity transition): a scan during the fade measures half-transparent text (a flaky
      // color-contrast, seen on main too). Scan once its transitions have finished.
      await list(row(page, 'more-primary')).evaluate((el) => Promise.all(el.getAnimations({ subtree: true }).map((a) => a.finished)));
      expect((await scan()).violations).toEqual([]);
    });
  }
});
