import { test, expect, type Locator, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

/**
 * UiKit 2.80 tab overflow buttons on /demo/tabs-overflow (`tabs` partial `overflow: 'scroll_buttons'`,
 * js/nowo-ui-tabs-overflow.js): one row, chevrons only on the sides that hide tabs, click paging, hover scrolling that
 * stops at the end, reduced motion jumps, focus and the current tab scrolled into view, RTL, no layout shift, no CSP
 * violation, axe in light and dark.
 */
const PAGE = '/demo/tabs-overflow';

async function watch(page: Page): Promise<void> {
  await page.addInitScript(() => {
    const w = window as unknown as { cspViolations: string[]; layoutShift: number };
    w.cspViolations = [];
    w.layoutShift = 0;
    document.addEventListener('securitypolicyviolation', (e) => w.cspViolations.push(`${e.violatedDirective} ${e.blockedURI}`), true);
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries() as unknown as { value: number; hadRecentInput: boolean }[]) {
        if (!entry.hadRecentInput) w.layoutShift += entry.value;
      }
    }).observe({ type: 'layout-shift', buffered: true });
  });
}

const root = (page: Page, testid: string): Locator => page.getByTestId(testid).locator('.nowo-ui-tabs-overflow');
const strip = (r: Locator): Locator => r.locator('[data-nowo-ui-tabs-overflow-strip]');
const previous = (r: Locator): Locator => r.locator('[data-nowo-ui-tabs-overflow-button="start"]');
const more = (r: Locator): Locator => r.locator('[data-nowo-ui-tabs-overflow-button="end"]');
/** Px of the first visible tab that sit under the start chevron (0: it starts at or after the chevron's edge). */
const cutUnderStart = (r: Locator): Promise<number> =>
  r.evaluate((root) => {
    const button = root.querySelector<HTMLElement>('[data-nowo-ui-tabs-overflow-button="start"]')!;
    if (button.hidden) {
      return 0;
    }
    const strip = root.querySelector<HTMLElement>('[data-nowo-ui-tabs-overflow-strip]')!;
    const fade = Number.parseFloat(getComputedStyle(strip).getPropertyValue('--nowo-tabs-fade-size')) || 0;
    // The chevron and its fade (which masks the first pixels) cover the start edge.
    const edge = strip.getBoundingClientRect().left + Math.max(button.getBoundingClientRect().width, fade);
    const first = [...root.querySelectorAll<HTMLElement>('[data-nowo-ui-tabs-overflow-strip] > *')].find((tab) => tab.getBoundingClientRect().right > edge + 1);
    return first ? Math.max(0, edge - first.getBoundingClientRect().left) : 0;
  });
const scrollLeft = (r: Locator): Promise<number> => strip(r).evaluate((el) => el.scrollLeft);

/** A real mouse movement onto a button (the runtime ignores the synthetic enter of a button under a resting pointer). */
async function moveOnto(page: Page, button: Locator): Promise<void> {
  const box = (await button.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y - 20);
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 5 });
}

async function open(page: Page, width = 640): Promise<void> {
  await page.setViewportSize({ width, height: 900 });
  await watch(page);
  await page.goto(PAGE);
  await expect(page.locator('[data-nowo-ui-tabs-overflow-ready]').first()).toBeAttached();
}

test.describe('tab overflow buttons (2.80)', () => {
  test('one row, chevrons only on the sides that hide tabs, translated buttons', async ({ page }) => {
    await open(page);
    const r = root(page, 'secondary');
    const tops = await strip(r).locator('a').evaluateAll((links) => [...new Set(links.map((a) => Math.round(a.getBoundingClientRect().top)))]);
    expect(tops).toHaveLength(1);
    await expect(previous(r)).toBeHidden();
    await expect(more(r)).toBeVisible();
    await expect(more(r)).toHaveAttribute('aria-label', 'More tabs');
    await expect(previous(r)).toHaveAttribute('aria-label', 'Previous tabs');
    expect(await more(r).evaluate((b) => b.tagName + ':' + b.getAttribute('type'))).toBe('BUTTON:button');
    // The default row (no option) still wraps: no wrapper, no buttons.
    await expect(page.getByTestId('default').locator('.nowo-ui-tabs-overflow')).toHaveCount(0);
    // The scrollbar is hidden: the strip takes no extra height for it.
    expect(await strip(r).evaluate((el) => el.offsetHeight - el.clientHeight)).toBeLessThanOrEqual(1);
  });

  test('click pages by whole tabs (about one visible width); the end hides "More tabs"', async ({ page }) => {
    await open(page);
    const r = root(page, 'secondary');
    const width = await strip(r).evaluate((el) => el.clientWidth);
    const range = await strip(r).evaluate((el) => el.scrollWidth - el.clientWidth);
    await more(r).click();
    // About one visible width (85 %), or the end of the row when less is left.
    await expect.poll(() => scrollLeft(r)).toBeGreaterThanOrEqual(Math.min(width * 0.8, range) - 1);
    await expect(previous(r)).toBeVisible();
    for (let i = 0; i < 10 && (await more(r).isVisible()); i += 1) {
      await more(r).click();
      await page.waitForTimeout(400);
    }
    await expect(more(r)).toBeHidden();
    const max = await strip(r).evaluate((el) => el.scrollWidth - el.clientWidth);
    expect(Math.abs((await scrollLeft(r)) - max)).toBeLessThanOrEqual(1);
    // Keyboard: Enter on the focused "Previous tabs" pages back.
    await previous(r).focus();
    await page.keyboard.press('Enter');
    await expect.poll(() => scrollLeft(r)).toBeLessThanOrEqual(Math.max(0, max - width * 0.8) + 1);
  });

  test('hover scrolls continuously and stops at the end', async ({ page }) => {
    await open(page);
    const r = root(page, 'secondary');
    await moveOnto(page, more(r));
    await expect.poll(() => scrollLeft(r), { timeout: 2000 }).toBeGreaterThan(20);
    await expect(more(r)).toBeHidden({ timeout: 10000 });
    const max = await strip(r).evaluate((el) => el.scrollWidth - el.clientWidth);
    expect(Math.abs((await scrollLeft(r)) - max)).toBeLessThanOrEqual(1);
    // Leaving stops: hover "Previous tabs" briefly, then move away; the position holds.
    await moveOnto(page, previous(r));
    await page.waitForTimeout(150);
    await page.mouse.move(5, 5);
    const at = await scrollLeft(r);
    await page.waitForTimeout(300);
    expect(await scrollLeft(r)).toBe(at);
    expect(at).toBeLessThan(max);
  });

  test('reduced motion: no hover scroll, click jumps', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await open(page);
    const r = root(page, 'secondary');
    await moveOnto(page, more(r));
    await page.waitForTimeout(400);
    expect(await scrollLeft(r)).toBe(0);
    await more(r).click();
    // A jump: the position is final right after the click (no smooth scroll in flight).
    const first = await scrollLeft(r);
    expect(first).toBeGreaterThan(0);
    await page.waitForTimeout(200);
    expect(await scrollLeft(r)).toBe(first);
  });

  test('the chevrons span the row only, also inside a flex column (the margin class sits on the wrapper)', async ({ page }) => {
    await open(page);
    for (const testid of ['primary', 'secondary', 'flex-column']) {
      const r = root(page, testid);
      await expect(more(r)).toBeVisible();
      const [button, row] = await Promise.all([more(r).boundingBox(), strip(r).boundingBox()]);
      expect(Math.abs(button!.y - row!.y), testid).toBeLessThanOrEqual(1);
      expect(button!.y + button!.height, testid).toBeLessThanOrEqual(row!.y + row!.height + 1);
      expect(await strip(r).evaluate((el) => getComputedStyle(el).marginBottom), testid).toBe('0px');
    }
    // The row keeps its 2.79 spacing: the wrapper carries the framework margin (Bootstrap mb-3 = 16px).
    expect(await root(page, 'flex-column').evaluate((el) => getComputedStyle(el).marginBottom)).toBe('16px');
  });

  test('hovering the chevron icon itself scrolls too', async ({ page }) => {
    await open(page);
    const r = root(page, 'secondary');
    const icon = more(r).locator('svg');
    const box = (await icon.boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y - 30);
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 5 });
    await expect.poll(() => scrollLeft(r)).toBeGreaterThan(20);
  });

  test('the current tab is in view on load and a focused hidden tab scrolls into view', async ({ page }) => {
    await open(page, 700);
    const r = root(page, 'primary');
    // In view and not under a shown chevron button (every engine: WebKit's own focus reveal must not undo it).
    const inView = (link: Locator): Promise<boolean> =>
      link.evaluate((a) => {
        const s = a.parentElement!.getBoundingClientRect();
        const b = a.getBoundingClientRect();
        const covered = [...a.closest('.nowo-ui-tabs-overflow')!.querySelectorAll<HTMLElement>('[data-nowo-ui-tabs-overflow-button]')]
          .filter((button) => !button.hidden)
          .some((button) => {
            const c = button.getBoundingClientRect();
            return b.left < c.right - 1 && b.right > c.left + 1;
          });
        return b.left >= s.left - 1 && b.right <= s.right + 1 && !covered;
      });
    expect(await inView(strip(r).locator('[aria-current="page"]'))).toBe(true);
    const last = strip(r).locator('a').last();
    await last.focus();
    await expect.poll(() => inView(last)).toBe(true);
    const first = strip(r).locator('a').first();
    await first.focus();
    await expect.poll(() => inView(first)).toBe(true);
  });

  test('2.83: at 390px a row that opens on its current tab never leaves half a tab under the start chevron (or its fade)', async ({ page }) => {
    await open(page, 390);
    for (const testid of ['primary', 'secondary']) {
      await expect.poll(() => cutUnderStart(root(page, testid))).toBeLessThanOrEqual(1);
    }
  });

  test('2.83: paging to the end at 390px never leaves half a tab under the start chevron (or its fade)', async ({ page }) => {
    await open(page, 390);
    for (const testid of ['primary', 'secondary']) {
      const r = root(page, testid);
      for (let i = 0; i < 12 && (await more(r).isVisible()); i += 1) {
        // The button hides once the end is reached: a click that races with that is fine.
        await more(r).click({ timeout: 2000 }).catch(() => undefined);
        await page.waitForTimeout(450);
      }
      await expect(more(r)).toBeHidden();
      await expect.poll(() => cutUnderStart(r)).toBeLessThanOrEqual(1);
    }
  });

  test('right to left: "More tabs" sits on the left', async ({ page }) => {
    await open(page);
    const r = root(page, 'rtl');
    await expect(previous(r)).toBeHidden();
    await expect(more(r)).toBeVisible();
    const [button, box] = await Promise.all([more(r).boundingBox(), strip(r).boundingBox()]);
    expect(button!.x).toBeLessThan(box!.x + box!.width / 2);
    await more(r).click();
    await expect(previous(r)).toBeVisible();
    expect((await previous(r).boundingBox())!.x).toBeGreaterThan(box!.x + box!.width / 2);
  });

  test('no layout shift, no CSP violation, axe clean in light and dark', async ({ page }) => {
    await open(page);
    await page.waitForTimeout(300);
    expect(await page.evaluate(() => (window as unknown as { layoutShift: number }).layoutShift)).toBeLessThan(0.01);
    expect(await page.evaluate(() => (window as unknown as { cspViolations: string[] }).cspViolations)).toEqual([]);
    for (const mode of ['light', 'dark']) {
      await page.evaluate((m) => document.documentElement.setAttribute('data-theme', m), mode);
      const result = await new AxeBuilder({ page }).include('[data-testid="tabs-overflow-demo"]').analyze();
      expect(result.violations.map((v) => `${mode} ${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
    }
  });
});
