import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

/**
 * UiKit 2.89 tree on /demo/tree-lazy (Beacon spec 326 §3): lazy children with the server keys, per-node drag and drop
 * rules shared by the pointer and Alt+arrows (WCAG 2.5.7), the load error row (404, a body that is not an array, a
 * network failure) with Retry, the actions template and Shift+F10, under a CSP without inline styles or handlers, and
 * axe (wcag2a / 2aa / 21a / 21aa: serious + critical = 0, aria-required-children aside: see axe()) in light and dark.
 * The kit never moves the DOM: the spec records the events a host would act on.
 */
const URL = '/demo/tree-lazy';
type Theme = 'light' | 'dark';

const tree = (page: Page) => page.getByRole('tree', { name: 'Spaces' });
const item = (page: Page, name: string | RegExp) => tree(page).getByRole('treeitem', { name });

/**
 * aria-required-children is left out: since 2.33 a node's actions sit in its row, next to the treeitem (not inside it),
 * and axe reports any named or focusable control owned by the tree that is not a treeitem. The lazy rows reuse that
 * markup, so the rule fails as soon as a loaded row has actions; changing it means a new tree structure (owner decision).
 */
async function axe(page: Page): Promise<string[]> {
  const result = await new AxeBuilder({ page })
    .include('[data-testid="lazy-tree"]')
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .disableRules(['aria-required-children'])
    .analyze();
  return result.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical').map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`);
}

async function setTheme(page: Page, theme: Theme): Promise<void> {
  await page.evaluate((t) => {
    document.documentElement.setAttribute('data-theme', t);
    document.documentElement.setAttribute('data-bs-theme', t);
  }, theme);
}

async function open(page: Page): Promise<void> {
  await page.goto(URL);
  await expect(tree(page)).toHaveAttribute('data-nowo-ui-tree-ready', '');
  await page.evaluate(() => {
    const w = window as unknown as { treeEvents: { type: string; detail: unknown }[] };
    w.treeEvents = [];
    const root = document.querySelector('[data-nowo-ui-tree]')!;
    for (const type of ['nowo-ui:tree:move', 'nowo-ui:tree:drop', 'nowo-ui:tree:load-error', 'nowo-ui:tree:toggle']) {
      root.addEventListener(type, (e) => w.treeEvents.push({ type, detail: (e as CustomEvent).detail }));
    }
  });
}

const events = (page: Page, type: string) =>
  page.evaluate((t) => (window as unknown as { treeEvents: { type: string; detail: Record<string, unknown> }[] }).treeEvents.filter((e) => e.type === t).map((e) => e.detail), type);

async function expandMarketing(page: Page): Promise<void> {
  await item(page, 'Marketing').focus();
  await page.keyboard.press('ArrowRight');
  await expect(item(page, /Launch plan/)).toBeVisible();
}

test.describe('tree 2.89: lazy children, drop rules, load errors', () => {
  test('lazy children: server keys, prefixed ids, one current, labels from the translation catalogue', async ({ page }) => {
    const violations: string[] = [];
    page.on('console', (m) => {
      if (m.type() === 'error' && /Content Security Policy|Refused/.test(m.text())) violations.push(m.text());
    });
    await open(page);
    await expect(tree(page)).toHaveAttribute('data-nowo-ui-tree-label-retry', 'Retry');
    await expandMarketing(page);
    const folder = item(page, 'Campaigns');
    await expect(folder).toHaveAttribute('aria-level', '2');
    await expect(folder).toHaveAttribute('aria-owns', 'demo-lazy-tree-s1-f1-group');
    await expect(folder).toHaveAttribute('draggable', 'false');
    await expect(item(page, 'Launch plan, 3 open tasks')).toHaveAttribute('draggable', 'true');
    await expect(item(page, 'Social calendar')).toHaveAttribute('aria-current', 'page');
    await expect(tree(page).locator('[aria-current="page"]')).toHaveCount(1);
    await expect(page.locator('#demo-lazy-tree-s1-f1-group')).toHaveCount(1);
    expect(await events(page, 'nowo-ui:tree:toggle')).toEqual([{ id: 's1', expanded: true }]);
    expect(violations).toEqual([]);
  });

  test('a 404 shows the Retry row, announced, focus unchanged; Enter retries; collapse + expand retries', async ({ page }) => {
    await open(page);
    const archive = item(page, 'Archive (404)');
    await archive.focus();
    await page.keyboard.press('ArrowRight');
    const retry = tree(page).locator('[data-nowo-ui-tree-retry]');
    await expect(retry).toHaveCount(1);
    await expect(retry).toHaveAttribute('role', 'treeitem');
    await expect(retry).toHaveText(/Couldn’t load · Retry/);
    await expect(page.locator('[data-nowo-ui-tree-live]')).toHaveText('Couldn’t load the items of Archive (404).');
    await expect(archive).toBeFocused();
    expect(await events(page, 'nowo-ui:tree:load-error')).toEqual([{ id: 'broken', url: '/demo/tree-lazy/children/broken', status: 404, reason: 'http', attempt: 1 }]);
    await page.keyboard.press('ArrowDown');
    await expect(retry).toBeFocused();
    await page.keyboard.press('Enter');
    await expect.poll(async () => (await events(page, 'nowo-ui:tree:load-error')).length).toBe(2);
    await expect(tree(page).locator('[data-nowo-ui-tree-retry]')).toBeFocused();
    await archive.focus();
    await page.keyboard.press('ArrowLeft');
    await expect(tree(page).locator('[data-nowo-ui-tree-retry]')).toHaveCount(0);
    await page.keyboard.press('ArrowRight');
    await expect.poll(async () => (await events(page, 'nowo-ui:tree:load-error')).map((d) => d.attempt)).toEqual([1, 2, 3]);
  });

  test('a body that is not an array is an error; a network failure is too', async ({ page }) => {
    await open(page);
    await item(page, 'Imports (invalid body)').focus();
    await page.keyboard.press('ArrowRight');
    await expect.poll(async () => (await events(page, 'nowo-ui:tree:load-error')).map((d) => d.reason)).toEqual(['invalid']);
    await page.route('**/demo/tree-lazy/children/s2', (route) => route.abort('failed'));
    await item(page, 'Engineering').focus();
    await page.keyboard.press('ArrowRight');
    await expect.poll(async () => (await events(page, 'nowo-ui:tree:load-error')).map((d) => d.reason)).toEqual(['invalid', 'network']);
    await page.unroute('**/demo/tree-lazy/children/s2');
    await page.locator('#demo-lazy-tree-s2-group [data-nowo-ui-tree-retry]').click();
    await expect(item(page, 'Platform')).toBeVisible();
  });

  test('keyboard moves obey the drop rules; a refused move announces and emits nothing', async ({ page }) => {
    await open(page);
    await expandMarketing(page);
    await item(page, 'Social calendar').focus();
    await page.keyboard.press('Alt+ArrowUp');
    expect(await events(page, 'nowo-ui:tree:move')).toEqual([{ id: 's1-b2', direction: 'up', targetId: 's1-b1', position: 'before', parentId: 's1', index: 1, kind: 'board', via: 'keyboard' }]);
    // Out of the space: after a space is "between" spaces, refused for boards.
    await page.keyboard.press('Alt+ArrowLeft');
    await expect(page.locator('[data-nowo-ui-tree-live]')).toHaveText('Can’t move here.');
    // A folder does not drag.
    await item(page, 'Campaigns').focus();
    await page.keyboard.press('Alt+ArrowDown');
    expect(await events(page, 'nowo-ui:tree:move')).toHaveLength(1);
    // The DOM did not move.
    await expect(tree(page).locator('#demo-lazy-tree-s1-group > li').nth(2)).toHaveAttribute('data-nowo-ui-tree-node', 's1-b2');
  });

  test('pointer drag: a board drops into a folder, never between spaces', async ({ page }) => {
    await open(page);
    await expandMarketing(page);
    const board = item(page, 'Press kit');
    await board.dragTo(item(page, 'Campaigns'));
    expect(await events(page, 'nowo-ui:tree:drop')).toEqual([expect.objectContaining({ id: 's1-b3', targetId: 's1-f1', position: 'inside', parentId: 's1-f1', kind: 'board', via: 'pointer' })]);
    // Onto the top edge of a space row: falls back to `inside` (the only zone spaces allow for boards).
    const space = item(page, 'Engineering');
    const box = (await space.boundingBox())!;
    await board.dragTo(space, { targetPosition: { x: box.width / 2, y: 1 } });
    const drops = await events(page, 'nowo-ui:tree:drop');
    expect(drops[1]).toMatchObject({ targetId: 's2', position: 'inside' });
  });

  test('actions: Shift+F10 enters them, Escape returns, they stay out of the Tab order', async ({ page }) => {
    await open(page);
    await expandMarketing(page);
    const launch = item(page, 'Launch plan, 3 open tasks');
    await expect(launch).toHaveAttribute('aria-keyshortcuts', 'Shift+F10');
    await launch.focus();
    await page.keyboard.press('Shift+F10');
    const edit = page.getByRole('link', { name: 'Edit Launch plan' });
    await expect(edit).toBeFocused();
    await expect(edit).toHaveAttribute('tabindex', '-1');
    await expect(edit).toHaveAttribute('href', /\/demo\/tree-lazy#s1-b1\?edit=1$/);
    await page.keyboard.press('Escape');
    await expect(launch).toBeFocused();
    await expect(item(page, 'Mobile')).toHaveCount(0); // not loaded yet
    await expect(page.getByRole('button', { name: 'New board in Campaigns' })).toHaveAttribute('tabindex', '-1');
  });

  for (const theme of ['light', 'dark'] as const) {
    test(`axe: no serious or critical violations with lazy nodes and the error row (${theme})`, async ({ page }) => {
      await open(page);
      await setTheme(page, theme);
      await expandMarketing(page);
      await item(page, 'Archive (404)').focus();
      await page.keyboard.press('ArrowRight');
      await expect(tree(page).locator('[data-nowo-ui-tree-retry]')).toHaveCount(1);
      expect(await axe(page)).toEqual([]);
    });
  }
});
