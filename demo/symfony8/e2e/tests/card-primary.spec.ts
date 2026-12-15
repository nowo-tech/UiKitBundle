import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

/**
 * CARD-PRIMARY (Beacon D-20261215-10) on /demo/card-primary: the list's "New project" page-header action is drawn
 * again at the top right of the list card (`new-project-card`): same accessible name, one tab stop per copy, the same
 * remote dialog (focus back on the copy that opened it), the same no-JS URL; on the dashboard only the primary card
 * gets it. Empty state inside a card (UX audit v1.200 #20): standalone = a panel, embedded = flat. No CSP violation,
 * axe clean in light and dark.
 */
async function watchCsp(page: Page): Promise<void> {
  await page.addInitScript(() => {
    const w = window as unknown as { cspViolations: string[] };
    w.cspViolations = [];
    document.addEventListener('securitypolicyviolation', (e) => w.cspViolations.push(`${e.violatedDirective} ${e.blockedURI}`), true);
  });
}

async function axe(page: Page, selectors: string[]): Promise<void> {
  for (const mode of ['light', 'dark']) {
    await page.evaluate((m) => document.documentElement.setAttribute('data-theme', m), mode);
    let builder = new AxeBuilder({ page });
    for (const selector of selectors) {
      builder = builder.include(selector);
    }
    const result = await builder.analyze();
    expect(result.violations.map((v) => `${mode} ${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
  }
}

test.describe('card primary action (CARD-PRIMARY)', () => {
  test('list: the header action and its card copy share name, dialog and URL', async ({ page }) => {
    await watchCsp(page);
    await page.goto('/demo/card-primary');
    const header = page.getByTestId('new-project');
    const copy = page.getByTestId('new-project-card');
    await expect(header).toBeVisible();
    await expect(copy).toBeVisible();
    await expect(copy).toHaveAccessibleName('New project');
    await expect(header).toHaveAccessibleName('New project');
    expect(await copy.getAttribute('href')).toBe(await header.getAttribute('href'));
    await expect(copy).toHaveAttribute('aria-controls', 'new-project-dialog');
    // the unmarked action stays in the header only
    await expect(page.getByTestId('export-projects-card')).toHaveCount(0);

    // top right of the list card, above the table
    const card = page.locator('[data-nowo-ui-region="card-actions"]');
    const table = page.locator('[data-nowo-ui-region="table"]');
    const cardBox = (await card.boundingBox())!;
    const copyBox = (await copy.boundingBox())!;
    const tableBox = (await table.boundingBox())!;
    expect(copyBox.y + copyBox.height).toBeLessThanOrEqual(tableBox.y + 1);
    expect(Math.abs(copyBox.x + copyBox.width - (cardBox.x + cardBox.width))).toBeLessThan(2);

    // one tab stop per copy: the copy is a single focusable control
    await expect(copy.locator('a, button, [tabindex]')).toHaveCount(0);
    await copy.focus();
    await expect(copy).toBeFocused();

    // the copy opens the same remote dialog; closing returns focus to the copy
    await copy.click();
    const dialog = page.getByTestId('new-project-dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog.getByTestId('new-project-form')).toBeVisible();
    await dialog.getByTestId('new-project-close').click();
    await expect(dialog).toBeHidden();
    await expect(copy).toBeFocused();

    // and so does the header action
    await header.click();
    await expect(dialog).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(header).toBeFocused();

    expect(await page.evaluate(() => (window as unknown as { cspViolations: string[] }).cspViolations)).toEqual([]);
    // the regions this feature draws (the striped rows of the Acme host theme are out of scope here)
    await axe(page, ['[data-nowo-ui-region="header"]', '[data-nowo-ui-region="card-actions"]']);
  });

  test('no JavaScript: the copy follows the no-JS URL', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto('/demo/card-primary');
    await page.getByTestId('new-project-card').click();
    await expect(page).toHaveURL(/\/demo\/card-primary\/new$/);
    await expect(page.getByTestId('new-project-page')).toBeVisible();
    await context.close();
  });

  test('dashboard: only the primary card draws the copy', async ({ page }) => {
    await watchCsp(page);
    await page.goto('/demo/card-primary/dashboard');
    const projects = page.getByTestId('projects-card');
    await expect(projects.getByTestId('new-project-card')).toBeVisible();
    await expect(page.getByTestId('stock-card').getByTestId('new-project-card')).toHaveCount(0);
    await expect(page.getByTestId('new-project-card')).toHaveCount(1);
    await projects.getByTestId('new-project-card').click();
    await expect(page.getByTestId('new-project-dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(projects.getByTestId('new-project-card')).toBeFocused();

    // the embedded empty state is flat inside the card
    const empty = projects.locator('.nowo-ui-empty');
    await expect(empty).toHaveClass(/nowo-ui-empty--embedded/);
    expect(await empty.evaluate((el) => getComputedStyle(el).borderTopStyle)).toBe('none');
    expect(await page.evaluate(() => (window as unknown as { cspViolations: string[] }).cspViolations)).toEqual([]);
    await axe(page, ['[data-testid="card-primary-dashboard"]']);
  });

  test('empty state: a panel on its own, flat inside the list card', async ({ page }) => {
    await page.goto('/demo/card-primary?empty=1');
    const standalone = page.locator('[data-nowo-ui-region="empty"]');
    await expect(standalone).toBeVisible();
    await expect(standalone).toHaveClass(/nowo-ui-card/);
    expect(await standalone.evaluate((el) => getComputedStyle(el).borderTopStyle)).toBe('solid');
    // the card copy also sits above the empty state
    await expect(page.getByTestId('new-project-card')).toBeVisible();

    await page.goto('/demo/card-primary?empty=1&embedded=1');
    const flat = page.locator('[data-nowo-ui-region="empty"]');
    await expect(flat).toHaveClass(/nowo-ui-empty--embedded/);
    await expect(flat).not.toHaveClass(/nowo-ui-card/);
    expect(await flat.evaluate((el) => getComputedStyle(el).borderTopStyle)).toBe('none');
    await axe(page, ['[data-testid="card-primary-list"]']);
  });
});
