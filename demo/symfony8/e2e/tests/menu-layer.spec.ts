import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { test, expect, type Page, type Locator } from '@playwright/test';

/**
 * 2.94 (Beacon v1.225, TaskBoard list rows): a <details> menu («⋮», `menu` partial without `popover`, free `content`
 * panel like TaskBoard's `manage/_task_menu.html.twig`) on the LAST row of a group near the viewport bottom, inside a
 * table scroller and a card with overflow, must open fully visible: in the top layer, flipped above the toggle, its
 * inline-end edge on the toggle's. The same inside an `overflow: auto` container and inside a modal dialog, and with
 * items injected into the panel just before it opens (TaskBoard 3.34's shared <template>).
 *
 * No demo route: the page is built with setContent from the bundle's own built CSS and JS (src/Resources/public), so
 * the test needs the repository mounted (make test-e2e-menu-layer); it is skipped when those files are missing.
 */

const PUBLIC = resolve(__dirname, '../../../../src/Resources/public');
const files = ['css/nowo-ui.css', 'js/nowo-ui-dialog.js', 'js/nowo-ui-popover.js'].map((f) => resolve(PUBLIC, f));
const available = files.every((f) => existsSync(f));

const menu = (id: string): string => `
  <details class="nowo-ui-menu nowo-ui-menu--end nowo-task-menu" data-nowo-ui-menu id="${id}" data-testid="${id}">
    <summary class="nowo-ui-menu__toggle nowo-ui-menu__toggle--icon" aria-label="Task menu" title="Task menu">⋮</summary>
    <div class="nowo-ui-popover"><ul class="nowo-ui-menu__panel nowo-task-menu__panel">
      ${['Open', 'Edit', 'Assign', 'Tags', 'Ask a question', 'Start timer', 'Copy link', 'Duplicate', 'Move', 'Archive', 'Delete']
        .map((label, i) => `<li><a class="nowo-ui-menu__item" href="#${id}-${i}">${label}</a></li>`)
        .join('')}
    </ul></div>
  </details>`;

const rows = (prefix: string, count: number): string =>
  Array.from({ length: count }, (_, i) => `<tr><td>Task ${i + 1}</td><td>tag-a, tag-b, tag-c</td><td>2026-12-28</td><td class="actions">${menu(`${prefix}-${i + 1}`)}</td></tr>`).join('');

const PAGE = (body: string): string => `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>menu layer</title>
  <style>${readFileSync(files[0]!, 'utf8')}</style>
  <style>
    body { margin: 0; padding: 1rem; font: 14px/1.4 system-ui, sans-serif; }
    .group { margin-bottom: 1rem; border: 1px solid #ccc; border-radius: 8px; overflow: hidden; contain: paint; }
    .group table { width: 100%; border-collapse: collapse; }
    .group td { padding: 0.4rem 0.6rem; border-top: 1px solid #eee; }
    .actions { width: 1%; text-align: end; white-space: nowrap; }
    .scroller { height: 180px; overflow: auto; border: 1px solid #999; }
    /* TaskBoard's own menu rules (task-board.css 3.33): the list sits in the kit's popover panel, in the flow. */
    .nowo-task-menu > .nowo-ui-popover { min-width: 13rem; max-height: min(70vh, 32rem); overflow-y: auto; padding: 0.25rem !important; }
    .nowo-task-menu .nowo-task-menu__panel { position: static; z-index: auto; min-width: 0; max-width: none; margin: 0 !important; padding: 0 !important; border: 0; background: transparent; box-shadow: none; }
  </style></head><body>${body}</body></html>`;

async function load(page: Page, body: string, noAnchors = false, atUrl = false, scripts = files.slice(1)): Promise<void> {
  if (atUrl) {
    // a real (routed) URL, so the session history works in every engine (pushState / Back)
    await page.route('http://menu-layer.test/**', (route) => route.fulfill({ contentType: 'text/html', body: PAGE(body) }));
    await page.goto('http://menu-layer.test/list');
  } else {
    await page.setContent(PAGE(body));
  }
  if (noAnchors) {
    // the script placement (browsers without CSS anchor positioning): the runtime asks CSS.supports('anchor-name')
    await page.evaluate(() => {
      const native = CSS.supports.bind(CSS);
      CSS.supports = ((...args: [string, string?]) => (String(args[0]).startsWith('anchor-name') ? false : native(...(args as [string, string])))) as typeof CSS.supports;
    });
  }
  for (const file of scripts) {
    await page.addScriptTag({ content: readFileSync(file, 'utf8') });
  }
}

type Box = { top: number; bottom: number; left: number; right: number };

async function boxes(toggle: Locator, panel: Locator): Promise<{ t: Box; p: Box; vw: number; vh: number; topLayer: boolean; hit: boolean }> {
  // promoted on the <details> `toggle` event, placed within a frame
  await expect.poll(() => panel.evaluate((p) => p.matches(':popover-open'))).toBe(true);
  await panel.page().waitForTimeout(100);
  return panel.evaluate((p, t) => {
    const pr = p.getBoundingClientRect();
    const tr = (t as Element).getBoundingClientRect();
    const hitEl = document.elementFromPoint(pr.left + pr.width / 2, pr.top + 6);
    return {
      t: { top: tr.top, bottom: tr.bottom, left: tr.left, right: tr.right },
      p: { top: pr.top, bottom: pr.bottom, left: pr.left, right: pr.right },
      vw: window.innerWidth,
      vh: window.innerHeight,
      topLayer: p.matches(':popover-open'),
      hit: hitEl !== null && p.contains(hitEl),
    };
  }, await toggle.elementHandle());
}

async function expectOpenAndVisibleAbove(page: Page, id: string): Promise<void> {
  const root = page.getByTestId(id);
  const toggle = root.locator('summary');
  const panel = root.locator('.nowo-ui-popover');
  await toggle.scrollIntoViewIfNeeded();
  await toggle.click();
  await expect(panel).toBeVisible();
  // the placement settles within a frame
  await page.waitForTimeout(100);
  const { t, p, vw, vh, topLayer, hit } = await boxes(toggle, panel);
  expect(topLayer, 'panel is in the top layer').toBe(true);
  expect(p.top, 'inside the viewport (top)').toBeGreaterThanOrEqual(0);
  expect(p.bottom, 'inside the viewport (bottom)').toBeLessThanOrEqual(vh + 0.5);
  expect(p.left).toBeGreaterThanOrEqual(0);
  expect(p.right).toBeLessThanOrEqual(vw);
  expect(p.bottom, 'flipped above the toggle').toBeLessThanOrEqual(t.top + 1);
  expect(Math.abs(p.right - t.right), 'inline-end edge on the toggle').toBeLessThanOrEqual(1.5);
  expect(hit, 'nothing clips or covers the panel').toBe(true);
}

test.describe('details menus in the top layer (2.94)', () => {
  test.skip(!available, 'needs the built bundle assets (make test-e2e-menu-layer mounts the repository)');

  test('last row of a status group near the viewport bottom opens flipped, fully visible', async ({ page }) => {
    await page.setViewportSize({ width: 1100, height: 600 });
    await load(page, `<div style="height: 300px"></div>
      <section class="group"><div class="nowo-ui-table-wrap"><table>${rows('g1', 6)}</table></div></section>`);
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await expectOpenAndVisibleAbove(page, 'g1-6');
    // a row with room below opens downward, still inline-end aligned
    await page.keyboard.press('Escape');
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.setViewportSize({ width: 1100, height: 1200 });
    const root = page.getByTestId('g1-1');
    await root.locator('summary').click();
    const { t, p } = await boxes(root.locator('summary'), root.locator('.nowo-ui-popover'));
    expect(p.top).toBeGreaterThanOrEqual(t.bottom - 1);
    expect(Math.abs(p.right - t.right)).toBeLessThanOrEqual(1.5);
  });

  test('script placement (no CSS anchor positioning): flipped, fully visible, re-placed on scroll', async ({ page }) => {
    await page.setViewportSize({ width: 1100, height: 600 });
    await load(page, `<div style="height: 300px"></div><section class="group"><div class="nowo-ui-table-wrap"><table>${rows('j', 6)}</table></div></section><div style="height: 50px"></div>`, true);
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await expectOpenAndVisibleAbove(page, 'j-6');
    expect(await page.getByTestId('j-6').locator('.nowo-ui-popover').getAttribute('data-nowo-ui-menu-layer')).toBe('script');
    await page.mouse.wheel(0, -40);
    await page.waitForTimeout(150);
    const root = page.getByTestId('j-6');
    if (await root.evaluate((d) => (d as HTMLDetailsElement).open)) {
      const { t, p } = await boxes(root.locator('summary'), root.locator('.nowo-ui-popover'));
      expect(Math.abs(p.right - t.right)).toBeLessThanOrEqual(1.5);
      expect(p.bottom).toBeLessThanOrEqual(t.top + 1);
    }
  });

  test('inside an overflow: auto container', async ({ page }) => {
    await page.setViewportSize({ width: 1100, height: 600 });
    await load(page, `<div style="height: 380px"></div><div class="scroller"><table>${rows('s', 8)}</table></div>`);
    await page.locator('.scroller').evaluate((el) => {
      el.scrollTop = el.scrollHeight;
    });
    await expectOpenAndVisibleAbove(page, 's-8');
  });

  test('inside a modal dialog, items injected before opening, keyboard and focus return', async ({ page }) => {
    await page.setViewportSize({ width: 1100, height: 900 });
    await load(
      page,
      `<button id="open-dialog">Open</button>
       <dialog id="d" data-nowo-ui-dialog style="max-height: 640px; overflow: auto"><div style="height: 520px"></div>
         <section class="group"><div class="nowo-ui-table-wrap"><table>${rows('d', 2)}</table></div></section></dialog>
       <template id="shared"><li><a class="nowo-ui-menu__item" href="#status">Status: Done</a></li><li><a class="nowo-ui-menu__item" href="#prio">Priority: High</a></li></template>`,
    );
    // TaskBoard 3.34-style: the shared items are cloned into the panel on the first click, before the menu opens.
    await page.evaluate(() => {
      document.addEventListener(
        'click',
        (event) => {
          const summary = (event.target as Element).closest('summary');
          const list = summary?.parentElement?.querySelector('.nowo-task-menu__panel');
          if (list && !list.hasAttribute('data-filled')) {
            list.setAttribute('data-filled', '');
            list.append((document.getElementById('shared') as HTMLTemplateElement).content.cloneNode(true));
          }
        },
        true,
      );
      (document.getElementById('d') as HTMLDialogElement).showModal();
    });
    await expectOpenAndVisibleAbove(page, 'd-2');
    await expect(page.getByTestId('d-2').getByRole('link', { name: 'Priority: High' })).toBeVisible();

    // Escape closes the menu (back on its toggle) and leaves the dialog open
    await page.getByTestId('d-2').getByRole('link', { name: 'Open' }).focus();
    await page.keyboard.press('Escape');
    await expect(page.getByTestId('d-2').locator('.nowo-ui-popover')).toBeHidden();
    await expect(page.getByTestId('d-2').locator('summary')).toBeFocused();
    await expect(page.locator('#d')).toHaveAttribute('open', '');
    expect(await page.getByTestId('d-2').locator('.nowo-ui-popover').getAttribute('popover')).toBeNull();

    // keyboard open (Enter on the summary), Tab reaches the items in DOM order
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('d-2').locator('.nowo-ui-popover')).toBeVisible();
    await page.keyboard.press('Tab');
    await expect(page.getByTestId('d-2').getByRole('link', { name: 'Open' })).toBeFocused();

    // an outside click closes it (light dismiss), the toggle click closes it too
    await page.mouse.click(20, 20);
    await expect(page.locator('#d')).toHaveAttribute('open', '');
    await expect(page.getByTestId('d-2').locator('.nowo-ui-popover')).toBeHidden();
    await expect.poll(() => page.getByTestId('d-2').evaluate((d) => (d as HTMLDetailsElement).open)).toBe(false);
    await page.getByTestId('d-2').locator('summary').click();
    await expect(page.getByTestId('d-2').locator('.nowo-ui-popover')).toBeVisible();
    await page.getByTestId('d-2').locator('summary').click();
    await expect(page.getByTestId('d-2').locator('.nowo-ui-popover')).toBeHidden();
    await expect.poll(() => page.getByTestId('d-2').evaluate((d) => (d as HTMLDetailsElement).open)).toBe(false);
  });

  test('a panel the host builds in its own toggle listener is promoted too', async ({ page }) => {
    await page.setViewportSize({ width: 1100, height: 600 });
    await load(page, `<div style="height: 300px"></div><section class="group"><div class="nowo-ui-table-wrap"><table>${rows('h', 6)}</table></div></section>
      <template id="whole-panel">${menu('tpl').replace(/^[\s\S]*?(<div class="nowo-ui-popover">[\s\S]*<\/div>)\s*<\/details>\s*$/, '$1')}</template>`);
    // TaskBoard 3.34-style: the row's panel itself comes from a shared <template>, cloned in a toggle listener on the row
    await page.evaluate(() => {
      const details = document.querySelector('[data-testid="h-6"]') as HTMLDetailsElement;
      details.querySelector('.nowo-ui-popover')!.remove();
      details.addEventListener('toggle', () => {
        if (details.open && !details.querySelector('.nowo-ui-popover')) {
          details.append((document.getElementById('whole-panel') as HTMLTemplateElement).content.cloneNode(true));
        }
      });
      window.scrollTo(0, document.documentElement.scrollHeight);
    });
    await expectOpenAndVisibleAbove(page, 'h-6');
  });

  // Audit ZRM-M1 (Beacon): Turbo caches a clone of the <body> when a link is followed and puts that clone back on Back.
  // The page below does what Turbo Drive does: on an item click, `turbo:before-cache`, clone the body, show another
  // page (pushState); on Back (popstate), put the clone back. `withBeforeCache: false` restores a clone taken without
  // the event (a stale snapshot that still carries the promoted markup).
  for (const withBeforeCache of [true, false]) {
    test(`Turbo-like cache: open, click an item, Back — the menu opens and shows again (before-cache ${withBeforeCache ? 'sent' : 'not sent'})`, async ({ page }) => {
      await page.setViewportSize({ width: 1100, height: 700 });
      await load(page, `<section class="group"><div class="nowo-ui-table-wrap"><table>${rows('t', 3)}</table></div></section>`, false, true);
      await page.evaluate((sendBeforeCache) => {
        let snapshot: HTMLElement | null = null;
        document.addEventListener('click', (event) => {
          const link = (event.target as Element).closest('a.nowo-ui-menu__item');
          if (!link) return;
          event.preventDefault();
          if (sendBeforeCache) document.dispatchEvent(new Event('turbo:before-cache'));
          snapshot = document.body.cloneNode(true) as HTMLElement;
          const other = document.createElement('body');
          other.innerHTML = '<p id="other">Other page</p>';
          document.body.replaceWith(other);
          history.pushState({}, '', '/other');
        });
        window.addEventListener('popstate', () => {
          if (snapshot) document.body.replaceWith(snapshot);
        });
      }, withBeforeCache);
      const root = page.getByTestId('t-2');
      await root.locator('summary').click();
      await expect(root.locator('.nowo-ui-popover')).toBeVisible();
      await root.getByRole('link', { name: 'Edit' }).click();
      await expect(page.locator('#other')).toBeVisible();
      await page.goBack();
      await expect(page.getByTestId('t-2')).toBeVisible();
      const restored = page.getByTestId('t-2');
      const panel = restored.locator('.nowo-ui-popover');
      if (withBeforeCache) {
        // the snapshot holds the plain markup: closed, no popover, no marker, no inline anchor styles
        expect(await restored.evaluate((d) => (d as HTMLDetailsElement).open)).toBe(false);
        expect(await panel.evaluate((p) => [p.hasAttribute('popover'), p.hasAttribute('data-nowo-ui-menu-layer'), p.hasAttribute('style')])).toEqual([false, false, false]);
      } else if (await restored.evaluate((d) => (d as HTMLDetailsElement).open)) {
        // a stale snapshot may come back open: close it first, as the user would
        await restored.locator('summary').click();
      }
      await restored.locator('summary').click();
      await expect(panel).toBeVisible();
      const { topLayer, hit } = await boxes(restored.locator('summary'), panel);
      expect(topLayer).toBe(true);
      expect(hit).toBe(true);
    });
  }

  // Audit ZRM-v-L1: in Firefox the ResizeObserver ran before the queued `toggle` of a light dismiss and promoted the
  // panel again, so the kebab stayed open. Escape and an outside click must close it (and keep it closed).
  const kebab = (id: string): string => `
    <div class="nowo-ui-kebab" data-nowo-ui-kebab data-testid="${id}"><details class="nowo-ui-kebab__details">
      <summary class="nowo-ui-kebab__summary" aria-label="Actions"><span class="nowo-ui-kebab__dots" aria-hidden="true">⋮</span></summary>
      <div class="nowo-ui-kebab__menu" role="menu">${['Edit', 'Copy', 'Delete'].map((l) => `<a class="nowo-ui-kebab__item" role="menuitem" href="#k-${l}">${l}</a>`).join('')}</div>
    </details></div>`;
  for (const [how, runtimes] of [['Escape', 'popover'], ['outside click', 'popover'], ['Escape', 'dialog + popover'], ['outside click', 'dialog + popover']] as const) {
    test(`kebab: ${how} closes it and it stays closed (${runtimes})`, async ({ page }) => {
      await page.setViewportSize({ width: 1100, height: 700 });
      // with the popover runtime alone only the popover's own light dismiss closes it (the dialog runtime also closes
      // open <details> menus on Escape / outside click itself)
      await load(page, `<section class="group"><div class="nowo-ui-table-wrap"><table><tr><td>Row</td><td class="actions">${kebab('kb')}</td></tr></table></div></section><p id="away" style="height: 300px">away</p>`, false, false, runtimes === 'popover' ? files.slice(2) : files.slice(1));
      const root = page.getByTestId('kb');
      const details = root.locator('details');
      const panel = root.locator('.nowo-ui-kebab__menu');
      // Escape with the focus on an item reproduced it in Firefox about 2 times in 15 before the fix: 12 rounds
      for (let round = 0; round < 12; round += 1) {
        await root.locator('summary').click();
        await expect(panel).toBeVisible();
        await expect.poll(() => panel.evaluate((p) => p.matches(':popover-open'))).toBe(true);
        if (how === 'Escape') {
          await panel.getByRole('menuitem', { name: 'Edit' }).focus();
          await page.keyboard.press('Escape');
        } else {
          await page.mouse.click(40, 600);
        }
        await expect.poll(() => details.evaluate((d) => (d as HTMLDetailsElement).open)).toBe(false);
        await page.waitForTimeout(200);
        expect(await details.evaluate((d) => (d as HTMLDetailsElement).open), `round ${round + 1}: still closed`).toBe(false);
        await expect(panel).toBeHidden();
        expect(await panel.evaluate((p) => p.hasAttribute('popover'))).toBe(false);
      }
    });
  }

  test('a menu moved while open (no toggle event) shows its panel again', async ({ page }) => {
    await page.setViewportSize({ width: 1100, height: 700 });
    await load(page, `<section class="group"><div class="nowo-ui-table-wrap"><table>${rows('v', 2)}</table></div></section><div id="elsewhere" style="text-align:end"></div>`);
    const root = page.getByTestId('v-1');
    await root.locator('summary').click();
    await expect(root.locator('.nowo-ui-popover')).toBeVisible();
    // a sortable move / a re-render: the open <details> goes elsewhere, its popover is hidden by the removal
    await page.evaluate(() => document.getElementById('elsewhere')!.append(document.querySelector('[data-testid="v-1"]')!));
    await expect.poll(() => root.locator('.nowo-ui-popover').evaluate((p) => p.matches(':popover-open'))).toBe(true);
    await expect(root.locator('.nowo-ui-popover')).toBeVisible();
  });

  test('fits on neither side: the side with more room, shrunk to it, scrolling inside', async ({ page }) => {
    await page.setViewportSize({ width: 1100, height: 360 });
    await load(page, `<div style="height: 200px"></div><section class="group"><div class="nowo-ui-table-wrap"><table>${rows('n', 1)}</table></div></section><div style="height: 400px"></div>`);
    const root = page.getByTestId('n-1');
    await root.locator('summary').click();
    const panel = root.locator('.nowo-ui-popover');
    const { t, p, vh } = await boxes(root.locator('summary'), panel);
    expect(p.top).toBeGreaterThanOrEqual(-0.5);
    expect(p.bottom).toBeLessThanOrEqual(vh + 0.5);
    // above (more room there), not over the toggle
    expect(p.bottom).toBeLessThanOrEqual(t.top + 1);
    expect(await panel.evaluate((el) => el.scrollHeight > el.clientHeight)).toBe(true);
  });
});
