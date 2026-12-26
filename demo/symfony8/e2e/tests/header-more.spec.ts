import { test, expect, type Locator, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

/**
 * UiKit 2.90 header priority «more» menu on /demo/header-more (app_shell_open `header_end_items`,
 * `header_overflow_at`): one DOM instance of every control, DOM order = visual order = Tab order at every width (also
 * with the dynamic timer in both states), the folding items behind the «more» disclosure below the breakpoint, a nested
 * popover menu inside the panel, Escape, the badge roll-up below the breakpoint only, the edge tabs under the header's
 * real bottom edge (anchor positioning; ResizeObserver fallback elsewhere), no overlap with the avatar, no CSP
 * violation, axe in light and dark.
 */
type Mode = 'light' | 'dark';

const PAGE = '/demo/header-more';
const KEYS = ['search', 'help', 'theme', 'locale', 'timer', 'user'];

async function watchCsp(page: Page): Promise<void> {
  await page.addInitScript(() => {
    const log: string[] = [];
    (window as unknown as { cspViolations: string[] }).cspViolations = log;
    document.addEventListener('securitypolicyviolation', (e) => log.push(`${e.violatedDirective} ${e.blockedURI} ${e.sourceFile}:${e.lineNumber}`), true);
  });
}

async function open(page: Page, width: number, query = ''): Promise<void> {
  await page.setViewportSize({ width, height: 800 });
  await watchCsp(page);
  await page.goto(PAGE + query);
  await expect(page.locator('[data-nowo-ui-edge-tabs-ready]')).toBeAttached();
}

async function setMode(page: Page, mode: Mode): Promise<void> {
  await page.evaluate((m) => {
    document.documentElement.setAttribute('data-theme', m);
    document.documentElement.setAttribute('data-bs-theme', m);
  }, mode);
}

async function axe(page: Page): Promise<string[]> {
  const result = await new AxeBuilder({ page }).include('.nowo-ui-header').include('#nowo-ui-header-more-panel').analyze();
  return result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => `${n.target.join(' ')} — ${n.failureSummary}`).join(', ')}`);
}

const toggle = (page: Page): Locator => page.locator('#nowo-ui-header-more > [data-nowo-ui-popover-trigger]');
const panel = (page: Page): Locator => page.locator('#nowo-ui-header-more-panel');
const item = (page: Page, key: string): Locator => page.locator(`[data-nowo-ui-header-item="${key}"]`);
const badge = (page: Page): Locator => toggle(page).locator('.nowo-ui-menu__badge');

/** The header controls reached with Tab from the brand, until focus leaves the header. */
async function tabOrder(page: Page): Promise<string[]> {
  await page.getByTestId('brand').focus();
  const order: string[] = [];
  for (let i = 0; i < 12; i += 1) {
    await page.keyboard.press('Tab');
    const id = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null;
      if (!el || !el.closest('.nowo-ui-header__end')) {
        return null;
      }
      return el.closest<HTMLElement>('[data-nowo-ui-header-item]')?.dataset.nowoUiHeaderItem ?? (el.matches('[data-nowo-ui-popover-trigger]') ? 'more' : el.tagName);
    });
    if (id === null) {
      break;
    }
    order.push(id);
  }
  return order;
}

/** Header item keys in visual order (left to right), visible ones only. */
async function visualOrder(page: Page): Promise<string[]> {
  return page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>('.nowo-ui-header__end [data-nowo-ui-header-item], #nowo-ui-header-more > [data-nowo-ui-popover-trigger]')]
      .map((el) => ({ key: el.dataset.nowoUiHeaderItem ?? 'more', rect: el.getBoundingClientRect() }))
      .filter((e) => e.rect.width > 0 && e.rect.height > 0)
      .sort((a, b) => a.rect.left - b.rect.left)
      .map((e) => e.key),
  );
}

test.describe('header «more» menu (2.90)', () => {
  test('desktop 1280: every control once, in the row, Tab order = visual order, no toggle, no dot', async ({ page }) => {
    await open(page, 1280);
    for (const key of KEYS) {
      await expect(item(page, key)).toHaveCount(1);
      await expect(item(page, key)).toBeVisible();
    }
    await expect(toggle(page)).toBeHidden();
    await expect(badge(page)).toBeHidden();
    // Labels stay visually hidden in the row.
    await expect(item(page, 'help').locator('.nowo-ui-header-overflow__label')).toHaveCSS('position', 'absolute');
    const expected = ['search', 'user', 'timer', 'help', 'theme', 'locale'];
    expect(await visualOrder(page)).toEqual(expected);
    expect(await tabOrder(page)).toEqual(expected);
    expect(await page.evaluate(() => (window as unknown as { cspViolations: string[] }).cspViolations)).toEqual([]);
  });

  test('phone 390: the folding items sit behind the «more» disclosure, which rolls up the badge', async ({ page }) => {
    await open(page, 390);
    await expect(toggle(page)).toBeVisible();
    await expect(toggle(page)).not.toHaveAttribute('aria-haspopup', /.*/);
    await expect(toggle(page)).toHaveAttribute('aria-controls', 'nowo-ui-header-more-panel');
    await expect(toggle(page)).toHaveAttribute('aria-expanded', 'false');
    await expect(badge(page)).toBeVisible();
    await expect(toggle(page).locator('[data-nowo-ui-menu-badge-label]')).toHaveText(', New items');
    for (const key of ['help', 'theme', 'locale']) {
      await expect(item(page, key)).toBeHidden();
    }
    expect(await visualOrder(page)).toEqual(['search', 'user', 'timer', 'more']);
    expect(await tabOrder(page)).toEqual(['search', 'user', 'timer', 'more']);

    await toggle(page).click();
    await expect(panel(page)).toBeVisible();
    await expect(toggle(page)).toHaveAttribute('aria-expanded', 'true');
    for (const key of ['help', 'theme', 'locale']) {
      await expect(item(page, key)).toBeVisible();
    }
    await expect(item(page, 'help').locator('.nowo-ui-header-overflow__label')).toBeVisible();
    await expect(item(page, 'help').locator('.nowo-ui-header-overflow__label')).toHaveText('Help');
    // Still one instance of each control.
    for (const key of KEYS) {
      await expect(item(page, key)).toHaveCount(1);
    }
    // The badge clears: the dot and the hidden label follow.
    await page.evaluate(() => document.querySelector('[data-testid="control-help"] [data-nowo-ui-badge]')!.setAttribute('data-nowo-ui-badge', '0'));
    await expect(badge(page)).toBeHidden();
    await expect(toggle(page).locator('[data-nowo-ui-menu-badge-label]')).toHaveText('');
  });

  test('phone 390: a nested popover opens inside the panel; Escape closes it, then the panel, back on the toggle', async ({ page }) => {
    await open(page, 390);
    await toggle(page).click();
    await expect(panel(page)).toBeVisible();
    const locale = page.getByTestId('control-locale');
    await locale.click();
    await expect(page.locator('#demo-locale-panel')).toBeVisible();
    await expect(panel(page)).toBeVisible();
    // The panel shows at once, its async `toggle` event (which the runtime tracks) follows: wait for it, as a person would.
    await expect(locale).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Escape');
    await expect(page.locator('#demo-locale-panel')).toBeHidden();
    await expect(panel(page)).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(panel(page)).toBeHidden();
    await expect(toggle(page)).toBeFocused();
    await expect(toggle(page)).toHaveAttribute('aria-expanded', 'false');
  });

  test('presets: narrow folds up to 48rem, tablet up to 64rem, never folds nothing', async ({ page }) => {
    await open(page, 700, '?at=narrow');
    await expect(toggle(page)).toBeVisible();
    await page.setViewportSize({ width: 820, height: 800 });
    await expect(toggle(page)).toBeHidden();
    await expect(item(page, 'help')).toBeVisible();

    await open(page, 900, '?at=tablet');
    await expect(toggle(page)).toBeVisible();
    await page.setViewportSize({ width: 1100, height: 800 });
    await expect(toggle(page)).toBeHidden();

    await open(page, 390, '?at=never');
    await expect(page.locator('[data-nowo-ui-header-more]')).toHaveCount(0);
    await expect(page.locator('[data-nowo-ui-header-item]')).toHaveCount(0);
    await expect(page.getByTestId('control-help')).toHaveCount(1);
  });

  for (const width of [390, 1280]) {
    test(`dynamic timer at ${width}: the same element moves, Tab order = visual order in both states`, async ({ page }) => {
      await open(page, width);
      await page.evaluate(() => {
        (document.querySelector('[data-nowo-ui-header-item="timer"]') as HTMLElement & { demoMark?: number }).demoMark = 42;
      });
      await page.getByTestId('fold-timer').click();
      await expect(item(page, 'timer')).toHaveAttribute('data-nowo-ui-overflow', '1');
      await expect(panel(page).locator('[data-nowo-ui-header-item="timer"]')).toHaveCount(1);
      await expect(item(page, 'timer')).toHaveCount(1);
      expect(await page.evaluate(() => (document.querySelector('[data-nowo-ui-header-item="timer"]') as HTMLElement & { demoMark?: number }).demoMark)).toBe(42);
      const folded = width < 640 ? ['search', 'user', 'more'] : ['search', 'user', 'timer', 'help', 'theme', 'locale'];
      expect(await visualOrder(page)).toEqual(folded);
      expect(await tabOrder(page)).toEqual(folded);

      await page.getByTestId('fold-timer').click();
      await expect(panel(page).locator('[data-nowo-ui-header-item="timer"]')).toHaveCount(0);
      const unfolded = width < 640 ? ['search', 'user', 'timer', 'more'] : ['search', 'user', 'timer', 'help', 'theme', 'locale'];
      expect(await visualOrder(page)).toEqual(unfolded);
      expect(await tabOrder(page)).toEqual(unfolded);
    });
  }

  test('dynamic timer keeps the focus when it moves', async ({ page }) => {
    await open(page, 1280);
    await page.getByTestId('control-timer').focus();
    await page.evaluate(() => document.querySelector('[data-nowo-ui-header-item="timer"]')!.setAttribute('data-nowo-ui-overflow', '1'));
    await expect(panel(page).locator('[data-nowo-ui-header-item="timer"]')).toHaveCount(1);
    await expect(page.getByTestId('control-timer')).toBeFocused();
  });

  test('phone 390: a focused dynamic control folding into the closed panel hands the focus to the «more» toggle (ZQI-L1)', async ({ page }) => {
    await open(page, 390);
    await page.getByTestId('control-timer').focus();
    await page.evaluate(() => document.querySelector('[data-nowo-ui-header-item="timer"]')!.setAttribute('data-nowo-ui-overflow', '1'));
    await expect(panel(page).locator('[data-nowo-ui-header-item="timer"]')).toHaveCount(1);
    await expect(toggle(page)).toBeFocused();
    expect(await page.evaluate(() => document.activeElement === document.body)).toBe(false);
  });

  test('a panel left open on a phone closes when the window widens past the breakpoint (ZQI-N1)', async ({ page }) => {
    await open(page, 390);
    await toggle(page).click();
    expect(await panel(page).evaluate((el) => el.matches(':popover-open'))).toBe(true);
    await page.setViewportSize({ width: 1280, height: 800 });
    await expect.poll(() => panel(page).evaluate((el) => el.matches(':popover-open'))).toBe(false);
    await expect(item(page, 'theme')).toBeVisible();
  });

  test('the «more» label follows a badge node replaced as a Turbo Stream would (ZQI-L2)', async ({ page }) => {
    await open(page, 390);
    const label = toggle(page).locator('[data-nowo-ui-menu-badge-label]');
    await expect(label).toHaveText(', New items');
    await page.evaluate(() => {
      document.querySelectorAll('#nowo-ui-header-more-panel [data-nowo-ui-badge]').forEach((el) => {
        const fresh = el.cloneNode(true) as HTMLElement;
        fresh.setAttribute('data-nowo-ui-badge', '0');
        el.replaceWith(fresh);
      });
    });
    await expect(label).toHaveText('');
    await expect(badge(page)).toBeHidden();
  });

  for (const width of [390, 1280]) {
    test(`edge tabs follow a taller header at ${width} and never cover the avatar`, async ({ page }) => {
      await open(page, width);
      const tab = width < 640 ? page.getByTestId('edge-launcher') : page.locator('[data-testid="edge-manual"] .nowo-ui-edge-tab__link, [data-testid="edge-manual"].nowo-ui-edge-tab__link').first();
      await expect(tab).toBeVisible();
      const gap = async (): Promise<number> => {
        const header = await page.locator('.nowo-ui-header').boundingBox();
        const box = await tab.boundingBox();
        return box!.y - (header!.y + header!.height);
      };
      expect(await gap()).toBeGreaterThanOrEqual(0);
      // A header that wraps or grows: the tabs move down with it (CSSOM style: allowed by the CSP).
      await page.evaluate(() => {
        (document.querySelector('.nowo-ui-header') as HTMLElement).style.minHeight = '9rem';
      });
      await expect.poll(gap).toBeGreaterThanOrEqual(0);
      await expect.poll(gap).toBeLessThan(40);
      const avatar = await page.getByTestId('control-avatar').boundingBox();
      const box = await tab.boundingBox();
      const overlap = !(box!.x >= avatar!.x + avatar!.width || box!.x + box!.width <= avatar!.x || box!.y >= avatar!.y + avatar!.height || box!.y + box!.height <= avatar!.y);
      expect(overlap).toBe(false);
    });
  }

  for (const mode of ['light', 'dark'] as Mode[]) {
    test(`axe clean (${mode}): desktop, phone closed and open`, async ({ page }) => {
      await open(page, 1280);
      await setMode(page, mode);
      expect(await axe(page)).toEqual([]);

      await page.setViewportSize({ width: 390, height: 800 });
      await expect(toggle(page)).toBeVisible();
      expect(await axe(page)).toEqual([]);
      await toggle(page).click();
      await expect(panel(page)).toBeVisible();
      // Let the fade-in finish before the contrast checks.
      await expect.poll(() => panel(page).evaluate((el) => getComputedStyle(el).opacity)).toBe('1');
      expect(await axe(page)).toEqual([]);
      expect(await page.evaluate(() => (window as unknown as { cspViolations: string[] }).cspViolations)).toEqual([]);
    });
  }
});
