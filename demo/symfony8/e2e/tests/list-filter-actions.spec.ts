import { test, expect, type Page } from '@playwright/test';

/**
 * UiKit 2.96.1: the "N per page" field, Filter and Clear of a list filter with text buttons, on
 * /page-contract/default/orders/filter-names?actions=text. No text leaves its button and nothing leaves the form, in the
 * seven languages, from 320 to 1280 px and with larger text, with the names above or inside the fields.
 */
const URL = '/page-contract/default/orders/filter-names?actions=text';
const FORM = 'form[data-nowo-ui-filters]';
const BAR = '.nowo-ui-filter-sheet__form';

/** filters.filter, filters.clear_filters, filter_bar.apply and filter_bar.reset of the kit. */
const TEXTS: Record<string, [string, string, string, string]> = {
  en: ['Filter', 'Clear filters', 'Apply', 'Reset'],
  es: ['Filtrar', 'Limpiar filtros', 'Aplicar', 'Restablecer'],
  de: ['Filtern', 'Filter zurücksetzen', 'Anwenden', 'Zurücksetzen'],
  fr: ['Filtrer', 'Effacer les filtres', 'Appliquer', 'Réinitialiser'],
  it: ['Filtra', 'Cancella filtri', 'Applica', 'Reimposta'],
  nl: ['Filteren', 'Filters wissen', 'Toepassen', 'Herstellen'],
  pt: ['Filtrar', 'Limpar filtros', 'Aplicar', 'Repor'],
};
const WIDTHS = [320, 360, 390, 600, 768, 1280];
const ZOOMS = [100, 130, 200];

/** Everything that is out of its place, for every language and text size. */
const misplaced = (page: Page, selector: string, texts: Array<[string, string, string]>): Promise<string[]> =>
  page.locator(selector).evaluate(
    (form, [languages, zooms]) => {
      const submit = form.querySelector<HTMLElement>('button[type="submit"]')!;
      const group = submit.parentElement!;
      const found: string[] = [];
      const right = (e: Element): number => e.getBoundingClientRect().right;
      for (const zoom of zooms) {
        document.documentElement.style.setProperty('font-size', `${zoom}%`, 'important');
        for (const [language, filter, clear] of languages) {
          const link = group.querySelector<HTMLElement>(':scope > a')!;
          submit.textContent = filter;
          link.textContent = clear;
          const edge = right(form) + 1;
          for (const button of [submit, link]) {
            const range = document.createRange();
            range.selectNodeContents(button);
            const text = range.getBoundingClientRect();
            const box = button.getBoundingClientRect();
            if (text.left < box.left || text.right > box.right || text.top < box.top || text.bottom > box.bottom) {
              found.push(`${language} ${zoom} %: “${button.textContent}” leaves its button by ${Math.round(text.right - box.right)}px`);
            }
          }
          const items = [...group.children].map((e) => e.getBoundingClientRect());
          if (items.some((b) => b.right > edge)) {
            found.push(`${language} ${zoom} %: the actions leave the form by ${Math.round(Math.max(...items.map((b) => b.right)) - edge)}px`);
          }
          const pager = group.querySelector('select');
          if (pager && right(pager) > edge) {
            found.push(`${language} ${zoom} %: the pager leaves the form by ${Math.round(right(pager) - edge)}px`);
          }
          if (items.some((a, i) => items.some((b, k) => i < k && a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1))) {
            found.push(`${language} ${zoom} %: two actions overlap`);
          }
        }
      }
      return found;
    },
    [texts, ZOOMS] as [Array<[string, string, string]>, number[]],
  );

/** With a phone sheet (a host option) the bar opens in it; without its script it stays in the page. */
async function show(page: Page, url: string, width: number, sheet: boolean): Promise<void> {
  await page.setViewportSize({ width, height: 800 });
  if (!sheet) {
    await page.route(/nowo-ui-filter-sheet[^/]*\.js/, (route) => route.abort());
  }
  await page.goto(url);
  await expect(page.locator(`${FORM}, ${BAR}`), 'the stylesheet of the kit is applied').toHaveCSS('display', /^(grid|flex)$/);
  const open = page.locator('[data-nowo-ui-filter-sheet-open]');
  if (sheet && width < 768) {
    await open.click();
  } else {
    await expect(open).toBeHidden();
  }
}

test.describe('text actions of the filters (2.96.1)', () => {
  const list = Object.entries(TEXTS).map(([language, t]): [string, string, string] => [language, t[0], t[1]]);
  const bar = Object.entries(TEXTS).map(([language, t]): [string, string, string] => [language, t[2], t[3]]);
  for (const names of ['above', 'inside']) {
    for (const width of WIDTHS) {
      for (const sheet of width < 768 ? [true, false] : [true]) {
        test(`names ${names} at ${width}px${sheet ? '' : ' without the sheet'}: no text leaves its button`, async ({ page }) => {
          for (const pager of ['short', 'long', 'none']) {
            await show(page, `${URL}&names=${names}&pager=${pager}`, width, sheet);
            expect(await misplaced(page, FORM, list), `list, pager ${pager}`).toEqual([]);
          }
          await show(page, `${URL}&names=${names}&view=bar`, width, sheet);
          expect(await misplaced(page, BAR, bar), 'filter_bar').toEqual([]);
        });
      }
    }
  }

  for (const host of [false, true]) {
    test(`above, the pager and the buttons fit one line of the grid${host ? ' for a host that borrows the header actions class' : ''}`, async ({ page }) => {
      for (const width of [768, 1024, 1280]) {
        await show(page, `${URL}&names=above`, width, true);
        const problems = await page.locator(FORM).evaluate(
          (form, [languages, borrowed]) => {
            const submit = form.querySelector<HTMLElement>('button[type="submit"]')!;
            const group = submit.parentElement!;
            if (borrowed) {
              // such a host hides the label of its pager
              group.firstElementChild!.classList.add('nowo-ui-filters__header-actions');
              group.querySelector('label')!.classList.add('visually-hidden');
            }
            return languages.flatMap(([language, filter, clear]) => {
              submit.textContent = filter;
              group.querySelector(':scope > a')!.textContent = clear;
              const bottoms = [...group.children].map((e) => Math.round(e.getBoundingClientRect().bottom));
              const outside = [...group.children].some((e) => e.getBoundingClientRect().right > form.getBoundingClientRect().right + 1);
              return Math.max(...bottoms) - Math.min(...bottoms) > 2 || outside ? [`${language}: ${bottoms.join(' ')}`] : [];
            });
          },
          [list, host] as [Array<[string, string, string]>, boolean],
        );
        expect(problems, `${width}px`).toEqual([]);
      }
    });
  }

  // unlayered, as a host links them, with the classes of the kit's slots for each framework
  const frameworks: Record<string, { css: string; form: string; group: string; select: string; submit: string; clear: string } | null> = {
    'no framework': null,
    Bootstrap: {
      css: 'bootstrap/dist/css/bootstrap.min.css',
      form: 'd-grid gap-3 mb-3',
      group: 'd-flex flex-wrap align-items-end gap-2',
      select: 'form-select',
      submit: 'btn btn-primary',
      clear: 'btn btn-outline-secondary',
    },
    Tailwind: {
      css: '../../../symfony8-tailwind/public/css/tailwind.css',
      form: 'grid gap-3 mb-4',
      group: 'flex flex-wrap items-end gap-2',
      select: 'block w-full max-w-xs border px-3 py-1.5 text-sm',
      submit: 'inline-flex items-center gap-1 font-medium px-3 py-1.5 text-sm border',
      clear: 'inline-flex items-center gap-1 font-medium px-3 py-1.5 text-sm border',
    },
  };
  for (const [framework, classes] of Object.entries(frameworks)) {
    for (const more of [true, false]) {
      test(`above, a pager and icon buttons stay on one line with 2 to 6 filters, ${framework}, ${more ? 'with' : 'without'} More filters`, async ({ page }) => {
        test.setTimeout(120_000);
        const problems: string[] = [];
        for (const pager of ['short', 'long']) {
          await show(page, `${URL.replace('?actions=text', '?names=above')}&pager=${pager}`, 1280, true);
          if (classes) {
            await page.addStyleTag({ path: require.resolve(classes.css) });
          }
          // a page without side padding: what leaves the form scrolls the page
          await page.addStyleTag({ content: '.nowo-ui-content { padding-inline: 0 !important; max-inline-size: none !important; }' });
          await page.locator(FORM).evaluate((form, [c, keep]) => {
            const group = form.querySelector('button[type="submit"]')!.parentElement!;
            group.querySelector('label')!.classList.add('visually-hidden');
            if (!keep) {
              form.querySelector('details')!.remove();
            }
            if (c) {
              const add = (e: Element, names: string): void => e.classList.add(...names.split(' '));
              add(form, c.form);
              add(group, c.group);
              add(group.querySelector('select')!, c.select);
              add(group.querySelector('button')!, c.submit);
              add(group.querySelector(':scope > a')!, c.clear);
            }
          }, [classes, more] as const);
          for (const filters of [6, 5, 4, 3, 2]) {
            await page.locator(FORM).evaluate((form, n) => [...form.querySelectorAll(':scope > .nowo-ui-filters__field')].slice(n).forEach((e) => e.remove()), filters);
            await expect(page.locator(`${FORM} > .nowo-ui-filters__field`)).toHaveCount(filters);
            for (let width = 768; width <= 1920; width += 32) {
              await page.setViewportSize({ width, height: 800 });
              const { scroll, outside, spread } = await page.locator(FORM).evaluate((form) => {
                const items = [...form.querySelector('button[type="submit"]')!.parentElement!.children].map((e) => e.getBoundingClientRect());
                const bottoms = items.map((b) => b.bottom);
                return {
                  scroll: document.documentElement.scrollWidth - document.documentElement.clientWidth,
                  outside: Math.max(...items.map((b) => b.right)) - form.getBoundingClientRect().right,
                  spread: Math.max(...bottoms) - Math.min(...bottoms),
                };
              });
              // a long pager option may take a line of its own; nothing leaves the form
              if (scroll > 0 || outside > 1 || (pager === 'short' && spread > 4)) {
                problems.push(`${pager} pager, ${filters} filters at ${width}px: scroll ${scroll}px, outside ${Math.round(outside)}px, bottoms ${Math.round(spread)}px apart`);
              }
            }
          }
        }
        expect(problems).toEqual([]);
      });
    }
  }

  test('above, icon buttons without a pager keep one column', async ({ page }) => {
    await show(page, `${URL.replace('?actions=text', '?names=above')}&pager=none`, 1280, true);
    const [group, track] = await page.locator(FORM).evaluate((form) => [form.querySelector('button[type="submit"]')!.parentElement!.getBoundingClientRect().width, parseFloat(getComputedStyle(form).gridTemplateColumns)]);
    expect(Math.abs(group - track)).toBeLessThan(1);
  });

  test('above, the host sets how many columns the actions take', async ({ page }) => {
    await show(page, `${URL}&names=above`, 1280, true);
    const columns = await page.locator(FORM).evaluate((form) => {
      const group = form.querySelector('button[type="submit"]')!.parentElement!;
      const tracks = getComputedStyle(form);
      const track = parseFloat(tracks.gridTemplateColumns);
      const taken = (): number => Math.round((group.getBoundingClientRect().width + parseFloat(tracks.columnGap)) / (track + parseFloat(tracks.columnGap)));
      return ['pager', 'header actions'].flatMap((kind) => {
        if (kind === 'header actions') {
          group.firstElementChild!.remove();
          group.classList.remove('nowo-ui-filter-bar__actions--pager');
          group.insertAdjacentHTML('beforeend', '<div class="nowo-ui-filters__header-actions"><a class="nowo-ui-btn" href="#">New</a></div>');
        }
        return [document.documentElement, form as HTMLElement].flatMap((host) =>
          ['', '1', '3'].map((value) => {
            host.style.setProperty('--nowo-ui-filters-actions-span', value);
            const n = taken();
            host.style.removeProperty('--nowo-ui-filters-actions-span');
            return `${kind}, ${value || 'default'}: ${n}`;
          }),
        );
      });
    });
    const expected = (kind: string): string[] => [`${kind}, default: 2`, `${kind}, 1: 1`, `${kind}, 3: 3`];
    expect(columns).toEqual([...expected('pager'), ...expected('pager'), ...expected('header actions'), ...expected('header actions')]);
  });

  for (const names of ['above', 'inside']) {
    test(`names ${names}: long extra and header actions stay on a phone with text at 200 %`, async ({ page }) => {
      await show(page, `${URL}&names=${names}`, 320, false);
      const problems = await page.locator(FORM).evaluate((form) => {
        document.documentElement.style.setProperty('font-size', '200%', 'important');
        const group = form.querySelector('button[type="submit"]')!.parentElement!;
        const labels = ['Rechnungen exportieren.', 'Kundenrechnungsexporten'];
        const buttons = labels.map((label) => `<a class="nowo-ui-btn nowo-ui-btn--secondary" href="#">${label}</a>`).join('');
        group.insertAdjacentHTML('beforeend', `${buttons}<div class="nowo-ui-filters__header-actions">${buttons}</div>`);
        const edge = form.getBoundingClientRect().right + 1;
        return [...group.querySelectorAll('a, button')].flatMap((button) => {
          const range = document.createRange();
          range.selectNodeContents(button);
          const text = range.getBoundingClientRect();
          const box = button.getBoundingClientRect();
          return box.right > edge || text.right > box.right || text.bottom > box.bottom ? [`${button.textContent}: box ${Math.round(box.right - edge)}px, text ${Math.round(text.right - box.right)}px`] : [];
        });
      });
      expect(problems).toEqual([]);
    });
  }

  test('above, the boxes of an expanded choice of the plain form theme have space around their texts', async ({ page }) => {
    await show(page, `${URL}&names=above`, 1280, true);
    const gaps = await page.locator(`${FORM} > .nowo-ui-filters__field`).first().evaluate((field) => {
      // what form_div_layout.html.twig prints
      field.innerHTML = '<label>Status</label><div id="s"><input type="checkbox" id="s0"><label for="s0">Paid</label><input type="checkbox" id="s1"><label for="s1">Sent</label></div>';
      const [a, paid, b] = [...field.querySelectorAll('#s > *')].map((e) => e.getBoundingClientRect());
      return [paid.left - a.right, b.left - paid.right];
    });
    expect(gaps[0]).toBeGreaterThan(3);
    expect(gaps[1]).toBeGreaterThan(8);
  });
});
