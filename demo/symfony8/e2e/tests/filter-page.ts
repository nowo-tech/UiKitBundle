import { expect, type Page } from '@playwright/test';

/** Shared by the list-filter-actions and list-filter-layouts specs: the demo page, its texts and the host frameworks. */
export const URL = '/page-contract/default/orders/filter-names?actions=text';
export const FORM = 'form[data-nowo-ui-filters]';
export const BAR = '.nowo-ui-filter-sheet__form';

/** filters.filter, filters.clear_filters, filter_bar.apply and filter_bar.reset of the kit. */
export const TEXTS: Record<string, [string, string, string, string]> = {
  en: ['Filter', 'Clear filters', 'Apply', 'Reset'],
  es: ['Filtrar', 'Limpiar filtros', 'Aplicar', 'Restablecer'],
  de: ['Filtern', 'Filter zurücksetzen', 'Anwenden', 'Zurücksetzen'],
  fr: ['Filtrer', 'Effacer les filtres', 'Appliquer', 'Réinitialiser'],
  it: ['Filtra', 'Cancella filtri', 'Applica', 'Reimposta'],
  nl: ['Filteren', 'Filters wissen', 'Toepassen', 'Herstellen'],
  pt: ['Filtrar', 'Limpar filtros', 'Aplicar', 'Repor'],
};
const ZOOMS = [100, 130, 200];

/** Everything that is out of its place, for every language and text size. */
export const misplaced = (page: Page, selector: string, texts: Array<[string, string, string]>): Promise<string[]> =>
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
export async function show(page: Page, url: string, width: number, sheet: boolean): Promise<void> {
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

type Classes = { css: string; form: string; group: string; select: string; submit: string; clear: string };

/** Unlayered, as a host links them, with the classes of the kit's slots for each framework. */
export const FRAMEWORKS: Record<string, Classes | null> = {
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

/** The page as a host of that framework draws it. `before`: the framework is linked before the kit, not after it. */
export async function dress(page: Page, classes: Classes | null, before = false): Promise<void> {
  if (!classes) {
    return;
  }
  const style = await page.addStyleTag({ path: require.resolve(classes.css) });
  if (before) {
    await style.evaluate((e) => document.head.prepend(e as Element));
  }
  await page.locator(FORM).evaluate((form, c) => {
    const group = form.querySelector('button[type="submit"]')!.parentElement!;
    const add = (e: Element | null, names: string): void => e?.classList.add(...names.split(' '));
    add(form, c.form);
    add(group, c.group);
    add(group.querySelector('select'), c.select);
    add(group.querySelector('button'), c.submit);
    add(group.querySelector(':scope > a'), c.clear);
  }, classes);
}
