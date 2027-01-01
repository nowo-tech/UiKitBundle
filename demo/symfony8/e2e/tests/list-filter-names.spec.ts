import { test, expect, type Page } from '@playwright/test';

/**
 * UiKit 2.96 names inside the filter fields (`filtersNames: 'inside'`) on /page-contract/default/orders/filter-names, and the
 * same form drawn by the filter_bar partial (?view=bar): rows that fill the width, From and To together, the actions
 * with the last field, and the one-line field for several values with and without JavaScript.
 */
const URL = '/page-contract/default/orders/filter-names';
const FORM = 'form[data-nowo-ui-filters]';

interface Box {
  id: string;
  left: number;
  right: number;
  top: number;
  bottom: number;
}

/** Boxes of the fields of the main rows and of the actions, in DOM order. */
async function boxes(page: Page, form: string): Promise<{ fields: Box[]; actions: Box; row: Box }> {
  return page.locator(form).evaluate((f) => {
    const box = (e: Element) => {
      const r = e.getBoundingClientRect();
      return { id: e.querySelector('[id^="filters_"], [name^="filters"]')?.getAttribute('id') ?? '', left: r.left, right: r.right, top: r.top, bottom: r.bottom };
    };
    const actions = f.querySelector('.nowo-ui-filter-last > :last-child') as HTMLElement;
    const style = getComputedStyle(f);
    const outer = f.getBoundingClientRect();
    return {
      fields: [...f.querySelectorAll('.nowo-ui-filter-field')].filter((e) => !actions.contains(e) && !e.closest('details.nowo-ui-filters-more')).map(box),
      actions: box(actions),
      row: { id: '', left: outer.left + parseFloat(style.borderLeftWidth) + parseFloat(style.paddingLeft), right: outer.right - parseFloat(style.borderRightWidth) - parseFloat(style.paddingRight), top: outer.top, bottom: outer.bottom },
    };
  });
}

const pageOverflow = (page: Page): Promise<number> => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

test.describe('names inside the filter fields (2.96)', () => {
  for (const [view, form] of [['list', FORM], ['bar', '.nowo-ui-filter-sheet__fields']] as const) {
    for (const width of [768, 800, 900, 1024, 1150, 1280, 1440, 1600, 1920]) {
      test(`${view} at ${width}px: rows fill the width, the actions are never alone, From and To together`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(view === 'list' ? URL : `${URL}?view=bar`);
        await expect(page.locator(form), 'the stylesheet of the kit is applied').toHaveCSS('display', 'flex');
        const { fields, actions, row } = await boxes(page, form);
        const lines = new Map<number, Box[]>();
        for (const b of [...fields, actions]) {
          const top = [...lines.keys()].find((t) => Math.abs(t - b.top) < 6) ?? b.top;
          lines.set(top, [...(lines.get(top) ?? []), b]);
        }
        for (const line of lines.values()) {
          expect(Math.min(...line.map((b) => b.left)) - row.left).toBeLessThan(2);
        }
        // every line but the last reaches the right edge, and the last one too: its field grows
        for (const line of lines.values()) {
          expect(row.right - Math.max(...line.map((b) => b.right))).toBeLessThan(2);
        }
        const last = [...lines.values()].at(-1)!;
        expect(last).toContain(actions);
        expect(last.length).toBeGreaterThan(1);
        const at = (id: string) => fields.find((b) => b.id === id)!;
        expect(Math.abs(at('filters_from').top - at('filters_to').top)).toBeLessThan(2);
        expect(at('filters_to').left).toBeGreaterThan(at('filters_from').right);
        expect(new Set(fields.map((b) => Math.round(b.bottom - b.top))).size).toBe(1);
        expect(await pageOverflow(page)).toBe(0);
      });
    }
  }

  test('every field keeps an accessible name that contains the visible one', async ({ page }) => {
    await page.goto(URL);
    const form = page.locator(FORM);
    await expect(form.locator('#filters_q')).toHaveAccessibleName('Search customers…');
    await expect(form.locator('#filters_channel')).toHaveAccessibleName('Channel');
    await expect(form.locator('#filters_from')).toHaveAccessibleName('From');
    await expect(form.locator('#filters_sort')).toHaveAccessibleName('Sort by');
    await expect(form.locator('#filters_gift')).toHaveAccessibleName('Gift-wrapped only');
    await expect(form.locator('#filters_per_page')).toHaveAccessibleName('Results per page');
    await expect(form.locator('label[for="filters_from"]')).toBeVisible();
    // the name is part of the field: a click on it goes to the control
    await form.locator('label[for="filters_sort"]').click();
    await expect(form.locator('#filters_sort')).toBeFocused();
  });

  test('several values in one line: text, Escape, click outside, focus leaving, no layout jump', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(URL);
    const field = page.locator('details[data-nowo-ui-filter-choices]');
    const summary = field.locator('summary');
    const value = field.locator('[data-nowo-ui-filter-choices-value]');
    await expect(value).toHaveText('Any status');
    const before = await page.locator(FORM).boundingBox();
    await summary.focus();
    await page.keyboard.press('Enter');
    await expect(field).toHaveAttribute('open', '');
    expect(await page.locator(FORM).boundingBox()).toEqual(before);
    await field.getByText('Paid', { exact: true }).click();
    await expect(value).toHaveText('Paid');
    await field.getByText('Shipped', { exact: true }).click();
    await expect(value).toHaveText('2 statuses');
    for (const box of await field.locator('label').all()) {
      expect((await box.boundingBox())!.height).toBeGreaterThanOrEqual(24);
    }

    await page.keyboard.press('Escape');
    await expect(field).not.toHaveAttribute('open', /.*/);
    await expect(summary).toBeFocused();

    await summary.click();
    await page.locator('h1').first().click();
    await expect(field).not.toHaveAttribute('open', /.*/);

    await summary.click();
    await page.locator('#filters_q').focus();
    await expect(field).not.toHaveAttribute('open', /.*/);

    await page.locator(FORM).getByRole('button', { name: 'Filter', exact: true }).click();
    await expect(page).toHaveURL(/filters%5Bstatus%5D%5B%5D=paid&filters%5Bstatus%5D%5B%5D=shipped/);
    await expect(value).toHaveText('2 statuses');
  });

  test('Escape closes the list after a click on its empty part', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(URL);
    const field = page.locator('details[data-nowo-ui-filter-choices]');
    await field.locator('summary').click();
    await field.locator('.nowo-ui-filter-choices__panel').click({ position: { x: 4, y: 4 } });
    await page.keyboard.press('Escape');
    await expect(field).not.toHaveAttribute('open', /.*/);
    await expect(field.locator('summary')).toBeFocused();
  });

  test('the error of every kind of field shows, the one-line field closed too', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(`${URL}?filters%5Bstatus%5D%5B%5D=gone&filters%5Bchannel%5D=gone&filters%5Bfrom%5D=x&filters%5Bsort%5D=new&filters%5Bper_page%5D=25`);
    const form = page.locator(FORM);
    await expect(form.locator('details[data-nowo-ui-filter-choices]')).not.toHaveAttribute('open', /.*/);
    for (const [name, control, border] of [
      ['status', 'summary', 'summary'],
      ['channel', '#filters_channel', '#filters_channel'],
      ['from', '#filters_from', '.nowo-ui-filter-field__frame:has(#filters_from)'],
    ]) {
      const error = form.locator(`#filters_${name}_errors`);
      await expect(error).toBeVisible();
      const text = (await error.innerText()).trim();
      expect(text).not.toBe('');
      await expect(form.locator(control).first()).toHaveAccessibleDescription(new RegExp(text.slice(0, 12)));
      const colors = await form.locator(border).first().evaluate((e) => {
        const probe = e.ownerDocument.createElement('i');
        probe.className = 'probe';
        e.ownerDocument.body.append(probe);
        probe.style.color = 'var(--nowo-ui-danger)';
        return [getComputedStyle(e).borderTopColor, getComputedStyle(probe).color];
      });
      expect(colors[0]).toBe(colors[1]);
      const box = (await error.boundingBox())!;
      const field = (await form.locator(border).first().boundingBox())!;
      expect(box.y).toBeGreaterThanOrEqual(field.y + field.height - 1);
      expect(box.width).toBeLessThanOrEqual(field.width + 1);
    }
  });

  /** The longest names of a period, a select and a one-line field, as the seven languages write them. */
  const LONG: Record<string, [string, string, string, string]> = {
    en: ['Expected close from', 'Expected close to', 'Sort the results by', 'Any payment status'],
    es: ['Fecha prevista de cierre desde', 'Fecha prevista de cierre hasta', 'Ordenar los resultados por', 'Cualquier estado de pago'],
    de: ['Voraussichtlicher Abschluss von', 'Voraussichtlicher Abschluss bis', 'Ergebnisse sortieren nach', 'Beliebiger Zahlungsstatus'],
    fr: ['Date de clôture prévue à partir du', 'Date de clôture prévue jusqu’au', 'Trier les résultats par', 'Tous les états de paiement'],
    it: ['Data di chiusura prevista dal', 'Data di chiusura prevista al', 'Ordina i risultati per', 'Qualsiasi stato di pagamento'],
    nl: ['Verwachte sluitingsdatum vanaf', 'Verwachte sluitingsdatum tot en met', 'Resultaten sorteren op', 'Elke betalingsstatus'],
    pt: ['Data prevista de fecho a partir de', 'Data prevista de fecho até', 'Ordenar os resultados por', 'Qualquer estado do pagamento'],
  };
  for (const [width, zoom] of [[320, 100], [390, 100], [390, 130], [320, 200], [390, 200], [1280, 200]] as const) {
    test(`names are whole at ${width}px with text at ${zoom} %, in every language`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(URL);
      await page.addStyleTag({ content: `html{font-size:${zoom}%!important}` });
      const open = page.locator('[data-nowo-ui-filter-sheet-open]');
      if (await open.isVisible()) {
        await open.click();
      }
      for (const [language, names] of Object.entries(LONG)) {
        const cut = await page.locator(FORM).evaluate((form, [from, to, sort, any]) => {
          const set = (selector: string, text: string): HTMLElement => {
            const e = form.querySelector<HTMLElement>(selector)!;
            e.textContent = text;
            return e;
          };
          const texts = [
            set('label[for="filters_from"]', from),
            set('label[for="filters_to"]', to),
            set('label[for="filters_sort"]', sort),
            set('[data-nowo-ui-filter-choices-value]', any),
            form.querySelector<HTMLElement>('.nowo-ui-filter-field--check label')!,
          ];
          return texts.flatMap((e) => {
            const range = document.createRange();
            range.selectNodeContents(e);
            const text = range.getBoundingClientRect();
            const around = (e.closest('.nowo-ui-filter-field__frame, summary, .nowo-ui-filter-field') as HTMLElement).getBoundingClientRect();
            const control = e.closest('.nowo-ui-filter-field__frame')?.querySelector('input, select')?.getBoundingClientRect();
            const problems: string[] = [];
            if (e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 1) {
              problems.push('clipped');
            }
            if (text.left < around.left || text.right > around.right || text.top < around.top || text.bottom > around.bottom) {
              problems.push('outside its border');
            }
            if (around.right > document.documentElement.clientWidth) {
              problems.push('outside the page');
            }
            if (control && control.top < text.bottom - 1 && control.left < text.right - 1 && control.bottom > text.top + 1) {
              problems.push('under the value');
            }
            return problems.map((p) => `${e.textContent}: ${p}`);
          });
        }, names);
        expect(cut, language).toEqual([]);
      }
    });
  }

  // The last case is the width such a field gets in a Tailwind row at 1280px.
  for (const [width, zoom, field] of [[320, 100, ''], [390, 100, ''], [320, 200, ''], [390, 200, ''], [1280, 200, ''], [1280, 100, '18.5rem']] as const) {
    test(`the name, the value and the arrow of a one-line field stay inside its border at ${width}px with text at ${zoom} %`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(URL);
      await page.addStyleTag({ content: `html{font-size:${zoom}%!important}${field && `.nowo-ui-filter-choices{inline-size:${field}}`}` });
      const open = page.locator('[data-nowo-ui-filter-sheet-open]');
      if (await open.isVisible()) {
        await open.click();
      }
      const problems = await page.locator(`${FORM} .nowo-ui-filter-choices`).evaluate((details) => {
        const summary = details.querySelector<HTMLElement>('summary')!;
        const [name, value, arrow] = [...summary.children] as HTMLElement[];
        const box = details.querySelector<HTMLInputElement>('input')!;
        name.className = 'nowo-ui-filter-field__name';
        const found: string[] = [];
        for (const label of ['Status', 'Etiquetas', 'Responsable', 'Departamento', 'Zuständige Abteilung', 'Voraussichtlicher Abschlussstatus']) {
          for (const [text, ticked] of [['Alle', false], ['3 seleccionados', true], ['Zahlungserinnerung', true]] as const) {
            name.textContent = label;
            value.textContent = text;
            box.checked = ticked;
            const border = summary.getBoundingClientRect();
            const whole = document.createRange();
            whole.selectNodeContents(name);
            const parts: Array<[string, DOMRect]> = [['name', whole.getBoundingClientRect()], ['value', value.getBoundingClientRect()], ['arrow', arrow.getBoundingClientRect()]];
            for (const [part, r] of parts) {
              if (r.left < border.left || r.right > border.right || r.top < border.top || r.bottom > border.bottom) {
                found.push(`${label}, ${text}: ${part} outside the border by ${Math.round(r.right - border.right)}px`);
              }
            }
            const [, v] = parts[1];
            const [, a] = parts[2];
            if (v.right > a.left + 1) {
              found.push(`${label}, ${text}: value under the arrow`);
            }
            if (document.documentElement.scrollWidth > document.documentElement.clientWidth) {
              found.push(`${label}, ${text}: page too wide`);
            }
          }
        }
        return found;
      });
      expect(problems).toEqual([]);
    });
  }

  // The real Bootstrap, unlayered as a host links it, over the layered stylesheet of the kit.
  for (const width of [1280, 320]) {
    test(`the symbol of an amount stays beside its input with Bootstrap at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(URL);
      await page.addStyleTag({ path: require.resolve('bootstrap/dist/css/bootstrap.min.css') });
      const open = page.locator('[data-nowo-ui-filter-sheet-open]');
      if (await open.isVisible()) {
        await open.click();
      }
      const boxes = await page.locator(`${FORM} .nowo-ui-filter-field--text`).first().evaluate((field) => {
        // what bootstrap_5_layout.html.twig prints for a money and a percent field
        const input = '<input type="text" inputmode="decimal" class="form-control">';
        return [`<span class="input-group-text">EUR </span>${input}`, `${input}<span class="input-group-text">%</span>`].map((html) => {
          field.innerHTML = `<div class="input-group">${html}</div>`;
          return [...field.firstElementChild!.children].map((e) => e.getBoundingClientRect().toJSON() as DOMRect);
        });
      });
      for (const [first, second] of boxes) {
        expect(Math.abs(first.top - second.top)).toBeLessThan(2);
        expect(second.left).toBeGreaterThanOrEqual(first.right - 2);
        expect(Math.max(first.width, second.width)).toBeGreaterThan(100);
      }
    });
  }

  test('works without JavaScript', async ({ browser, baseURL }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
    const page = await context.newPage();
    await page.goto(`${URL}?filters%5Bstatus%5D%5B%5D=paid`);
    const field = page.locator('details[data-nowo-ui-filter-choices]');
    await expect(field.locator('[data-nowo-ui-filter-choices-value]')).toHaveText('Paid');
    await field.locator('summary').click();
    await field.getByText('Pending', { exact: true }).click();
    await field.locator('summary').click();
    await page.locator(FORM).getByRole('button', { name: 'Filter', exact: true }).click();
    await expect(field.locator('[data-nowo-ui-filter-choices-value]')).toHaveText('2 statuses');
    await context.close();
  });

  test('a strict CSP stops nothing of the bar', async ({ page }) => {
    await page.route(`**${URL}`, async (route) => {
      const response = await route.fetch({ headers: { ...route.request().headers(), 'accept-encoding': 'identity' } });
      const body = (await response.text()).replace(/<!-- START of Symfony Web Debug Toolbar[\s\S]*?END of Symfony Web Debug Toolbar -->/, '');
      await route.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body, headers: { 'content-security-policy': "default-src 'self'; script-src 'self'; style-src 'self'" } });
    });
    await page.goto(URL);
    await expect(page.locator(FORM)).toHaveCount(1);
    expect(await page.locator(`${FORM} [style], ${FORM} script:not([src]), ${FORM} style`).count()).toBe(0);
    const field = page.locator('details[data-nowo-ui-filter-choices]');
    await field.locator('summary').click();
    await field.getByText('Paid', { exact: true }).click();
    await expect(field.locator('[data-nowo-ui-filter-choices-value]')).toHaveText('Paid');
    await page.keyboard.press('Escape');
    await expect(field).not.toHaveAttribute('open', /.*/);
  });

  test('phone sheet at 320px: one field per line, open list in the flow, Escape keeps the sheet', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(URL);
    expect(await pageOverflow(page)).toBe(0);
    await page.locator('[data-nowo-ui-filter-sheet-open]').click();
    // not a role locator: Playwright's Firefox crashes on evaluateAll() under one that was checked for visibility
    const sheet = page.locator('dialog[open]');
    await expect(sheet).toBeVisible();
    const widths = await sheet.locator('.nowo-ui-filter-field').evaluateAll((all) => all.filter((e) => !e.closest('.nowo-ui-filters__actions, .nowo-ui-filters-more')).map((e) => Math.round(e.getBoundingClientRect().width)));
    expect(widths.length).toBeGreaterThan(5);
    expect(new Set(widths).size).toBe(1);
    const field = sheet.locator('details[data-nowo-ui-filter-choices]');
    await field.locator('summary').click();
    expect(await field.locator('.nowo-ui-filter-choices__panel').evaluate((p) => getComputedStyle(p).position)).toBe('static');
    await field.locator('summary').press('Escape');
    await expect(field).not.toHaveAttribute('open', /.*/);
    await expect(sheet).toBeVisible();
    const actions = sheet.locator('.nowo-ui-filters__actions');
    expect(await actions.evaluate((a) => getComputedStyle(a).position)).toBe('sticky');
    const inside = (await actions.boundingBox())!;
    const around = (await sheet.boundingBox())!;
    expect(inside.y + inside.height).toBeLessThanOrEqual(around.y + around.height + 1);
    expect(await sheet.evaluate((d) => [...d.querySelectorAll('*')].filter((e) => e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).overflowX === 'auto').length)).toBe(0);
  });

  test('320px without the sheet script and text at 200 %: nothing leaves the page', async ({ browser, baseURL }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, baseURL, viewport: { width: 320, height: 800 } });
    const page = await context.newPage();
    for (const url of [URL, `${URL}?view=bar`]) {
      await page.goto(url);
      expect(await pageOverflow(page)).toBe(0);
    }
    await context.close();
    const zoomed = await browser.newPage({ baseURL, viewport: { width: 640, height: 450 } });
    await zoomed.goto(URL);
    await zoomed.addStyleTag({ content: 'html{font-size:200%!important}' });
    const spill = await zoomed.locator(FORM).evaluate((f) => {
      const edge = document.documentElement.clientWidth;
      return [...f.querySelectorAll('.nowo-ui-filter-field, button, a')].filter((e) => e.getBoundingClientRect().right > edge + 1).length;
    });
    expect(spill).toBe(0);
    await zoomed.close();
  });

  test('forced colors: the frame, the chevron and the focus stay visible', async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium', 'forced colors are emulated in Chromium');
    await page.emulateMedia({ forcedColors: 'active' });
    await page.goto(URL);
    const frame = page.locator('.nowo-ui-filter-field__frame').first();
    expect(await frame.evaluate((e) => getComputedStyle(e).borderTopWidth)).toBe('1px');
    expect(await page.locator('.nowo-ui-filter-choices__chevron').evaluate((e) => getComputedStyle(e).borderBottomWidth)).toBe('2px');
    await frame.locator('input').focus();
    expect(await frame.evaluate((e) => getComputedStyle(e).outlineStyle)).toBe('solid');
  });
});
