import { test, expect, type Locator, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

/**
 * UiKit 2.97 on /kit/toasts: the five places of the toast stack at 1280 and 390 px, a stack taller than the screen, the
 * stack as the last row of each kind of dialog, toasts that wait, and UiKit's own form fragment in the remote form
 * dialog (its URL as a page included). The page forbids inline style attributes and handlers (CSP).
 */
const WIDTHS = [1280, 390] as const;
const HEIGHT = 800;
const PLACES = ['bottom-end', 'bottom-center', 'bottom-start', 'top-end', 'top-center'] as const;
const DIALOGS = [
  { open: 'open-generic', dialog: '#toast-generic', show: 'toast-toast-generic', footer: '.nowo-ui-dialog__footer', body: '.nowo-ui-dialog__body' },
  { open: 'open-side', dialog: '#toast-side', show: 'toast-toast-side', footer: '.nowo-ui-dialog__footer', body: '.nowo-ui-dialog__body' },
  { open: 'open-confirm', dialog: '#toast-confirm', show: 'toast-toast-confirm', footer: '.nowo-ui-confirm__footer', body: '.nowo-ui-confirm__body' },
  { open: 'open-remote', dialog: '#toast-remote', show: null, footer: '.nowo-ui-dialog__footer', body: '.nowo-ui-dialog__body' },
] as const;

const stack = (page: Page): Locator => page.locator('[data-nowo-ui-toast-stack]');
const toast = (page: Page, text: string): Locator => stack(page).locator('[data-nowo-ui-toast]', { hasText: text });
const show = (page: Page, options: Record<string, unknown>): Promise<void> =>
  page.evaluate((o) => void (window as unknown as { nowoUiToast: (options: unknown) => unknown }).nowoUiToast(o), options);

async function open(page: Page, width: number, query = '', reducedMotion: 'reduce' | 'no-preference' = 'reduce'): Promise<void> {
  await page.route('**/_wdt/**', (route) => route.abort());
  await page.setViewportSize({ width, height: HEIGHT });
  await page.emulateMedia({ reducedMotion });
  await page.goto(`/kit/toasts${query}`);
}

for (const width of WIDTHS) {
  test.describe(`${width} px`, () => {
    for (const place of PLACES) {
      test(`${place}: at its edge, whole on the screen`, async ({ page }) => {
        await open(page, width, `?placement=${place}`);
        await page.getByTestId('toast-page').click();
        await expect(toast(page, 'Draft saved.')).toBeVisible();
        const box = (await stack(page).boundingBox())!;
        const view = await page.evaluate(() => document.documentElement.clientWidth);
        const stackWidth = Math.min(352, width - 32);
        expect(box.width).toBeCloseTo(stackWidth, 0);
        expect(place.startsWith('top') ? box.y : HEIGHT - box.y - box.height).toBeCloseTo(16, 0);
        const [left, right] = [box.x, view - box.x - box.width];
        if (place.endsWith('center')) {
          expect(Math.abs(left - right)).toBeLessThanOrEqual(1);
        } else {
          expect(place.endsWith('end') ? right : left).toBeCloseTo(16, 0);
        }
        expect(Math.min(left, right)).toBeGreaterThanOrEqual(0);
      });
    }

    test('a host gap between the blocks of the content leaves a stack at the top on its edge', async ({ page }) => {
      await open(page, width, '?placement=top-end');
      // A host rule in the kit's layer, weighing one class, as a content grammar does (`main > * + * { margin-top }`).
      await page.evaluate(() => {
        const sheet = new CSSStyleSheet();
        sheet.replaceSync('@layer nowo-ui { .nowo-ui-content > * + * { margin-top: 2rem; } }');
        document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
      });
      // The rule is live: the block after the stack takes it.
      expect(await stack(page).evaluate((el) => getComputedStyle(el.nextElementSibling!).marginTop)).toBe('32px');
      await page.getByTestId('toast-page').click();
      await expect(toast(page, 'Draft saved.')).toBeVisible();
      expect((await stack(page).boundingBox())!.y).toBeCloseTo(16, 0);
    });

    test('any token value keeps the stack on the screen', async ({ page }) => {
      await open(page, width, '?placement=top-center');
      for (const [inline, block, wide, clear] of [['0px', '0px', '100vw', '0px'], ['3rem', '2rem', '60rem', '4rem'], ['90vw', '10rem', '22rem', '90vh']]) {
        await page.evaluate((values) => {
          ['inset-inline', 'inset-block', 'width', 'clear'].forEach((name, i) => document.documentElement.style.setProperty(`--nowo-ui-toast-${name}`, values[i]));
        }, [inline, block, wide, clear]);
        await show(page, { message: 'Placed', timeout: 0 });
        const box = (await stack(page).boundingBox())!;
        expect(box.x).toBeGreaterThanOrEqual(0);
        expect(box.x + box.width).toBeLessThanOrEqual(width);
        expect(box.y).toBeGreaterThanOrEqual(0);
        expect(box.y + box.height).toBeLessThanOrEqual(HEIGHT);
        expect(box.width).toBeGreaterThan(150);
      }
    });

    for (const place of ['bottom-end', 'top-center']) {
      test(`${place}: a stack taller than the screen scrolls and shows the newest toast`, async ({ page }) => {
        await open(page, width, `?placement=${place}`);
        for (let i = 1; i <= 25; i += 1) {
          await show(page, { message: `Toast ${i}.`, timeout: 0 });
        }
        const box = (await stack(page).boundingBox())!;
        expect(box.y).toBeGreaterThanOrEqual(0);
        expect(box.y + box.height).toBeLessThanOrEqual(HEIGHT);
        await expect(toast(page, 'Toast 25.')).toBeInViewport({ ratio: 0.9 });
        const first = toast(page, 'Toast 1.').getByRole('button');
        await first.focus();
        await expect(first).toBeInViewport({ ratio: 0.9 });
      });
    }

    for (const kind of DIALOGS) {
      test(`${kind.dialog}: the last row under the footer, reachable, back on close`, async ({ page }) => {
        await open(page, width);
        await page.getByTestId(kind.open).click();
        const dialog = page.locator(kind.dialog);
        await expect(dialog).toBeVisible();
        if (kind.show) {
          await page.getByTestId(kind.show).click();
        } else {
          await expect(dialog.getByLabel('Title')).toBeVisible();
          await show(page, { message: 'Draft saved.', timeout: 0 });
        }
        const row = dialog.locator('[data-nowo-ui-toast-row]');
        await expect(row).toHaveCount(1);
        await expect(toast(page, 'Draft saved.')).toBeInViewport({ ratio: 1 });
        const [rowBox, footer, outer] = [(await row.boundingBox())!, (await dialog.locator(kind.footer).boundingBox())!, (await dialog.boundingBox())!];
        expect(rowBox.y).toBeGreaterThanOrEqual(footer.y + footer.height - 1);
        expect(rowBox.y + rowBox.height).toBeLessThanOrEqual(outer.y + outer.height + 1);
        expect(outer.y + outer.height).toBeLessThanOrEqual(HEIGHT + 1);
        // The body still scrolls, and alone.
        expect(await dialog.locator(kind.body).first().evaluate((el) => el.scrollHeight > el.clientHeight && el.clientHeight > 80)).toBe(true);

        // With a pointer, then with the keyboard: the focus stays in the dialog.
        await toast(page, 'Draft saved.').getByRole('button').click();
        await expect(toast(page, 'Draft saved.')).toHaveCount(0);
        await show(page, { message: 'By keyboard.', timeout: 0 });
        const dismiss = toast(page, 'By keyboard.').getByRole('button');
        for (let i = 0; i < 12 && !(await dismiss.evaluate((el) => el === document.activeElement)); i += 1) {
          await page.keyboard.press('Shift+Tab');
        }
        await expect(dismiss).toBeFocused();
        await page.keyboard.press('Enter');
        await expect(toast(page, 'By keyboard.')).toHaveCount(0);
        expect(await dialog.evaluate((el) => el.contains(document.activeElement))).toBe(true);

        await show(page, { message: 'Still here.', timeout: 0 });
        await page.keyboard.press('Escape');
        await expect(dialog).toBeHidden();
        await expect(page.locator('[data-nowo-ui-toast-row]')).toHaveCount(0);
        await expect(toast(page, 'Still here.')).toBeInViewport({ ratio: 1 });
        await expect(page.getByTestId(kind.open)).toBeFocused();
      });
    }
  });
}

test('an empty row takes no room, and without the option the stack stays in the page', async ({ page }) => {
  await open(page, 1280);
  await page.getByTestId('open-generic').click();
  await expect(page.locator('#toast-generic [data-nowo-ui-toast-row]')).toHaveCount(1);
  expect(await page.locator('[data-nowo-ui-toast-row]').evaluate((el) => (el as HTMLElement).offsetHeight)).toBe(0);
  await open(page, 1280, '?in_dialogs=0');
  await page.getByTestId('open-generic').click();
  await page.getByTestId('toast-toast-generic').click();
  await expect(toast(page, 'Draft saved.')).toHaveCount(1);
  await expect(page.locator('dialog [data-nowo-ui-toast-stack]')).toHaveCount(0);
});

for (const reducedMotion of ['reduce', 'no-preference'] as const) {
  test(`a toast keeps its time when it moves (${reducedMotion})`, async ({ page }) => {
    await open(page, 1280, '', reducedMotion);
    await page.mouse.move(5, 5);
    await show(page, { message: 'Four seconds.', timeout: 4000 });
    const started = Date.now();
    await page.waitForTimeout(1500);
    await page.getByTestId('open-generic').click();
    await expect(page.locator('#toast-generic').getByText('Four seconds.')).toBeVisible();
    await expect(toast(page, 'Four seconds.')).toHaveCount(0, { timeout: 4000 });
    const lasted = Date.now() - started;
    expect(lasted).toBeGreaterThan(3500);
    expect(lasted).toBeLessThan(5400);
  });
}

test('each toast is written once in a region that is already in place', async ({ page }) => {
  await open(page, 1280);
  const log = await page.evaluate(async () => {
    const w = window as unknown as { nowoUiToast: (options: unknown) => unknown; nowoUiOpenDialog: (id: string) => void; nowoUiCloseDialog: (id: string) => void };
    const written: string[] = [];
    // Where a toast was written is read when the records are handled: take them before the stack can move on.
    const handle = (records: MutationRecord[]): void => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          const target = record.target as Element;
          if (node instanceof Element && node.matches('[data-nowo-ui-toast]') && target.matches('[aria-live="polite"]')) {
            written.push(`${node.querySelector('[data-nowo-ui-toast-message]')?.textContent} in ${target.closest('dialog')?.id ?? 'page'}`);
          }
        }
      }
    };
    const observer = new MutationObserver(handle);
    observer.observe(document, { childList: true, subtree: true });
    w.nowoUiToast({ message: 'One', timeout: 0 });
    handle(observer.takeRecords());
    w.nowoUiOpenDialog('toast-generic');
    w.nowoUiToast({ message: 'Two', timeout: 0 });
    w.nowoUiToast({ message: 'Three', timeout: 0, whenModalCloses: true });
    await new Promise((resolve) => setTimeout(resolve, 300));
    w.nowoUiCloseDialog('toast-generic');
    await new Promise((resolve) => setTimeout(resolve, 900));
    observer.disconnect();
    return written;
  });
  expect(log).toEqual(['One in page', 'Two in toast-generic', 'Three in page']);
});

test('a toast that can wait shows when the last dialog closes; a dialog removed from the page loses none', async ({ page }) => {
  await open(page, 390);
  await page.getByTestId('open-side').click();
  await page.getByTestId('toast-later-toast-side').click();
  await expect(toast(page, 'The export is ready.')).toHaveCount(0);
  await page.keyboard.press('Escape');
  await expect(toast(page, 'The export is ready.')).toBeInViewport({ ratio: 1 });

  await page.getByTestId('open-generic').click();
  await show(page, { message: 'Saved before the page changed.', timeout: 0 });
  await expect(page.locator('#toast-generic').getByText('Saved before the page changed.')).toBeVisible();
  await page.locator('#toast-generic').evaluate((el) => el.remove());
  await expect(page.locator('body > [data-nowo-ui-toast-stack], main [data-nowo-ui-toast-stack]')).toHaveCount(1);
  await expect(toast(page, 'Saved before the page changed.')).toBeInViewport({ ratio: 1 });
});

test('callbacks run in order after the last dialog, not between two', async ({ page }) => {
  await open(page, 1280);
  const log = await page.evaluate(async () => {
    const w = window as unknown as {
      nowoUiAfterModals: (callback: () => unknown) => () => void;
      nowoUiToast: (options: unknown) => unknown;
      nowoUiOpenDialog: (id: string) => void;
      nowoUiCloseDialog: (id: string) => void;
    };
    const steps: string[] = [];
    const wait = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));
    const shown = (): number => document.querySelectorAll('[data-nowo-ui-toast]').length;
    w.nowoUiAfterModals(() => steps.push('at once'));
    w.nowoUiOpenDialog('toast-generic');
    w.nowoUiAfterModals(() => steps.push(`first, ${shown()} toasts`));
    w.nowoUiToast({ message: 'Waited', timeout: 0, whenModalCloses: true });
    w.nowoUiAfterModals(() => steps.push(`second, ${shown()} toasts`));
    const cancel = w.nowoUiAfterModals(() => steps.push('cancelled'));
    await wait(200);
    w.nowoUiCloseDialog('toast-generic');
    w.nowoUiOpenDialog('toast-side');
    await wait(900);
    steps.push('next dialog open');
    cancel();
    w.nowoUiCloseDialog('toast-side');
    await wait(900);
    return steps;
  });
  expect(log).toEqual(['at once', 'next dialog open', 'first, 0 toasts', 'second, 1 toasts']);
});

for (const how of ['removed', 'put back'] as const) {
  test(`a dialog ${how} without closing leaves no callback waiting`, async ({ page }) => {
    await open(page, 1280);
    await page.getByTestId('open-generic').click();
    await expect(page.locator('#toast-generic')).toBeVisible();
    await page.evaluate((way) => {
      const dialog = document.getElementById('toast-generic')!;
      const parent = dialog.parentNode!;
      (window as unknown as { nowoUiAfterModals: (callback: () => unknown) => unknown }).nowoUiAfterModals(() => document.body.setAttribute('data-ran', ''));
      dialog.remove();
      if (way === 'put back') {
        parent.append(dialog);
      }
    }, how);
    await expect(page.locator('body[data-ran]')).toHaveCount(1);
  });
}

for (const width of WIDTHS) {
  test(`form fragment: 422 in place, the actions in the footer, then the redirect, ${width} px`, async ({ page }) => {
    await open(page, width);
    await page.getByTestId('open-remote').click();
    const dialog = page.getByTestId('toast-remote');
    await expect(dialog.getByRole('heading', { name: 'New note' })).toHaveCount(1);
    await expect(dialog.getByText('Notes are visible to everyone in the project.')).toBeVisible();
    const footer = dialog.locator('.nowo-ui-dialog__footer');
    await expect(footer.getByRole('button')).toHaveText(['Cancel', 'Save note']);
    await expect(footer.getByRole('button', { name: 'Save note' })).toBeInViewport({ ratio: 1 });

    await footer.getByRole('button', { name: 'Save note' }).click();
    await expect(dialog.getByText('Enter a title.')).toBeVisible();
    await dialog.getByLabel('Title').fill('taken');
    await footer.getByRole('button', { name: 'Save note' }).click();
    const alert = dialog.getByRole('alert').filter({ hasText: 'Another note was saved with this title meanwhile.' });
    await expect(alert).toHaveCount(1);
    await expect(dialog.locator('form')).toHaveAttribute('aria-describedby', (await alert.getAttribute('id'))!);

    const axe = await new AxeBuilder({ page }).include('#toast-remote').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    expect(axe.violations.map((v) => v.id)).toEqual([]);

    await dialog.getByLabel('Title').fill('Launch plan');
    await footer.getByRole('button', { name: 'Save note' }).click();
    await expect(toast(page, 'Note "Launch plan" saved.')).toBeVisible();
    await expect(dialog).toBeHidden();
  });
}

test('a form saved while things wait: the page ends at the target of the save, and what waited is gone', async ({ page }) => {
  await open(page, 1280);
  await page.getByTestId('open-remote').click();
  const dialog = page.getByTestId('toast-remote');
  await dialog.getByLabel('Title').fill('Launch plan');
  await page.evaluate(() => void (window as unknown as { nowoUiAfterModals: (callback: () => unknown) => unknown }).nowoUiAfterModals(() => undefined));
  await show(page, { message: 'Waited in vain.', type: 'error', timeout: 0, whenModalCloses: true });
  await dialog.getByRole('button', { name: 'Save note' }).click();
  await page.waitForURL(/saved=Launch/);
  await expect(toast(page, 'Note "Launch plan" saved.')).toBeVisible();
  await expect(toast(page, 'Waited in vain.')).toHaveCount(0);
});

test('two toasts of the task that opens or closes a dialog keep their order', async ({ page }) => {
  await open(page, 1280);
  for (const [call, names] of [['nowoUiOpenDialog', ['A', 'B']], ['nowoUiCloseDialog', ['C', 'D']]] as const) {
    await page.evaluate(([name, messages]) => {
      const w = window as unknown as Record<string, (value: unknown) => unknown>;
      w[name]('toast-generic');
      messages.forEach((message) => w.nowoUiToast({ message, timeout: 0 }));
    }, [call, names] as const);
    await expect(toast(page, names[1])).toBeVisible();
  }
  await expect(stack(page).locator('[data-nowo-ui-toast-message]')).toHaveText(['A', 'B', 'C', 'D']);
});

for (const where of ['page', 'dialog', 'page, appended by a script'] as const) {
  test(`two toasts dismissed with Enter give the focus back to where it came from: ${where}`, async ({ page }) => {
    await open(page, 1280);
    if (where === 'dialog') {
      await page.getByTestId('open-generic').click();
      await expect(page.locator('#toast-generic [data-nowo-ui-toast-row]')).toHaveCount(1);
    }
    for (const message of ['One.', 'Two.']) {
      if (where === 'page, appended by a script') {
        await stack(page).evaluate((el, text) => {
          const notice = document.createElement('div');
          notice.className = 'nowo-ui-toast nowo-ui-flash nowo-ui-flash--info';
          notice.setAttribute('data-nowo-ui-toast', '');
          const dismiss = document.createElement('button');
          dismiss.type = 'button';
          dismiss.setAttribute('data-nowo-ui-toast-dismiss', '');
          dismiss.textContent = 'Close';
          notice.append(text, dismiss);
          el.appendChild(notice);
        }, message);
      } else {
        await show(page, { message, timeout: 0 });
      }
    }
    const [first, second] = [toast(page, 'One.').getByRole('button'), toast(page, 'Two.').getByRole('button')];
    await expect(second).toBeVisible();
    if (where === 'dialog') {
      await page.getByTestId('toast-toast-generic').focus();
    } else {
      // On the page the stack comes before the content: start from the last control before it.
      await stack(page).evaluate((el) => {
        const controls = Array.from(document.querySelectorAll<HTMLElement>('a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])'));
        const before = controls.filter((c) => !el.contains(c) && !c.closest('dialog, template') && c.checkVisibility() && (c.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0);
        before[before.length - 1]?.focus();
      });
    }
    // Tab as a person does; remember the last control before the toasts.
    for (let i = 0; i < 30 && !(await first.evaluate((el) => el === document.activeElement)); i += 1) {
      await page.evaluate(() => {
        document.querySelectorAll('[data-before]').forEach((el) => el.removeAttribute('data-before'));
        document.activeElement?.setAttribute('data-before', '');
      });
      await page.keyboard.press('Tab');
    }
    await expect(first).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(second).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(stack(page).locator('[data-nowo-ui-toast]')).toHaveCount(0);
    await expect(page.locator('[data-before]')).toBeFocused();
    expect(await page.evaluate(() => document.activeElement === document.body)).toBe(false);
  });
}

test('320 x 256 (400 % zoom): the row leaves room for the body of the dialog', async ({ page }) => {
  await open(page, 320);
  await page.setViewportSize({ width: 320, height: 256 });
  await page.getByTestId('open-side').click();
  await show(page, { message: 'One.', timeout: 0 });
  await show(page, { message: 'Two.', timeout: 0 });
  const dialog = page.locator('#toast-side');
  await expect(toast(page, 'Two.').getByRole('button')).toBeInViewport({ ratio: 1 });
  expect((await dialog.locator('[data-nowo-ui-toast-row]').boundingBox())!.height).toBeLessThanOrEqual(73);
  expect(await dialog.locator('.nowo-ui-dialog__body').evaluate((el) => el.clientHeight)).toBeGreaterThan(24);
});

test('320 x 256: a burst that a script appends stays on the screen, the newest in view', async ({ page }) => {
  await open(page, 320);
  await page.setViewportSize({ width: 320, height: 256 });
  await stack(page).evaluate((el) => {
    for (let i = 1; i <= 12; i += 1) {
      const notice = document.createElement('div');
      notice.className = 'nowo-ui-toast nowo-ui-flash nowo-ui-flash--info';
      notice.textContent = `Notice ${i}.`;
      el.appendChild(notice);
    }
  });
  const box = async (): Promise<{ y: number; height: number }> => (await stack(page).boundingBox())!;
  await expect(page.getByText('Notice 12.')).toBeInViewport({ ratio: 0.9 });
  expect((await box()).y).toBeGreaterThanOrEqual(0);
  expect((await box()).y + (await box()).height).toBeLessThanOrEqual(256);
  await stack(page).evaluate((el) => el.replaceChildren(el.lastElementChild!));
  await expect(page.locator('[data-nowo-ui-toast-scroll]')).toHaveCount(0);
  await expect(page.getByText('Notice 12.')).toBeInViewport({ ratio: 1 });
});

for (const place of ['bottom-end', 'top-end'] as const) {
  test(`320 x 568: a tall stack stops before a fixed bar at the far edge (${place})`, async ({ page }) => {
    await open(page, 320, `?placement=${place}`);
    await page.setViewportSize({ width: 320, height: 568 });
    const bar = 56;
    await page.evaluate(([edge, height]) => {
      const el = document.createElement('div');
      Object.assign(el.style, { position: 'fixed', insetInline: '0', [edge]: '0', height: `${height}px`, background: 'silver' });
      document.body.append(el);
      document.documentElement.style.setProperty('--nowo-ui-toast-clear-end', 'calc(3.5rem + env(safe-area-inset-top, 0px))');
    }, [place === 'bottom-end' ? 'top' : 'bottom', bar] as const);
    const box = async (): Promise<{ y: number; height: number }> => (await stack(page).boundingBox())!;
    const free = 568 - 16 - bar;
    let last = 0;
    for (let i = 1; i <= 20; i += 1) {
      await show(page, { message: `Toast ${i}.`, timeout: 0 });
      last = (await box()).height;
      expect(last).toBeLessThanOrEqual(free + 1);
    }
    expect(last).toBeCloseTo(free, 0);
    expect((await box()).y).toBeCloseTo(place === 'bottom-end' ? bar : 16, 0);
    await expect(toast(page, 'Toast 20.')).toBeInViewport({ ratio: 0.9 });

    // A maximum height of the host counts as well.
    await stack(page).evaluate((el) => {
      el.style.maxHeight = '200px';
      window.dispatchEvent(new Event('resize'));
    });
    // Polled: the demo's reduced-motion rule gives every property a transition of 0.01ms, so the first frame may still
    // show the old height.
    await expect.poll(async () => (await box()).height).toBeCloseTo(200, 0);
    await expect(stack(page)).toHaveAttribute('data-nowo-ui-toast-scroll', '');
  });
}

test('right to left: end stays the right edge, start the left one', async ({ page }) => {
  for (const place of ['bottom-end', 'bottom-start']) {
    await open(page, 1280, `?placement=${place}`);
    await page.evaluate(() => document.documentElement.setAttribute('dir', 'rtl'));
    await show(page, { message: 'Placed', timeout: 0 });
    const box = (await stack(page).boundingBox())!;
    const view = await page.evaluate(() => document.documentElement.getBoundingClientRect());
    expect(place === 'bottom-end' ? view.right - box.x - box.width : box.x - view.left).toBeCloseTo(16, 0);
  }
});

test('form fragment: a blocked form says why and Cancel closes it', async ({ page }) => {
  await open(page, 390);
  await page.getByTestId('open-blocked').click();
  const dialog = page.getByTestId('toast-remote');
  await expect(dialog.getByRole('status').filter({ hasText: 'This plan allows 10 notes.' })).toBeVisible();
  await expect(dialog.getByRole('button', { name: 'Save note' })).toBeDisabled();
  await dialog.getByRole('button', { name: 'Cancel' }).click();
  await expect(dialog).toBeHidden();
  await expect(page.getByTestId('open-blocked')).toBeFocused();
});

test('form fragment: one URL, two answers, never the form in the list', async ({ request }) => {
  const list = await (await request.get('/kit/toasts')).text();
  expect(list).not.toContain('name="note"');
  const fragment = await request.get('/kit/toasts/note', { headers: { 'X-Nowo-Dialog': '1' } });
  expect(fragment.headers().vary).toContain('X-Nowo-Dialog');
  expect(await fragment.text()).not.toContain('<html');
  const page = await request.get('/kit/toasts/note');
  expect(page.headers().vary).toContain('X-Nowo-Dialog');
  expect(await page.text()).toContain('<html');
  expect(await (await request.get('/kit/toasts/note?blocked=1')).text()).toContain('This plan allows 10 notes.');
});
