import { test, expect, type Page } from '@playwright/test';
import { FORM, FRAMEWORKS, TEXTS, URL, dress, misplaced, show } from './filter-page';

/**
 * UiKit 2.96.1: the actions of a list filter on whole pages, right to left, in forms of one column and with
 * nowo-ui.unlayered.css. The texts and the lines of the group are in list-filter-actions.spec.ts.
 */
const ICONS = URL.replace('?actions=text', '?names=above');

/** How far the page scrolls sideways, how far the actions leave the form and how far apart their lower edges are. */
const measure = (page: Page): Promise<{ scroll: number; outside: number; spread: number }> =>
  page.locator(FORM).evaluate((form) => {
    const edge = form.getBoundingClientRect();
    const items = [...form.querySelector('button[type="submit"]')!.parentElement!.children].map((e) => e.getBoundingClientRect());
    const bottoms = items.map((b) => b.bottom);
    return {
      scroll: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      outside: Math.round(Math.max(0, ...items.map((b) => Math.max(b.right - edge.right, edge.left - b.left)))),
      spread: Math.round(Math.max(...bottoms) - Math.min(...bottoms)),
    };
  });

/** Such a host hides the label of its pager. */
const hidePagerLabel = (page: Page): Promise<void> => page.locator(`${FORM} .nowo-ui-filters__pager label`).evaluate((label) => label.classList.add('visually-hidden'));

for (const [framework, classes] of Object.entries(FRAMEWORKS)) {
  test(`a whole list page with a pager and icon buttons does not scroll sideways, ${framework}`, async ({ page }) => {
    test.setTimeout(120_000);
    const problems: string[] = [];
    await show(page, ICONS, 1280, true);
    await dress(page, classes);
    await hidePagerLabel(page);
    for (const filters of [6, 5, 4, 3]) {
      await page.locator(FORM).evaluate((form, n) => [...form.querySelectorAll(':scope > .nowo-ui-filters__field')].slice(n).forEach((e) => e.remove()), filters);
      await expect(page.locator(`${FORM} > .nowo-ui-filters__field`)).toHaveCount(filters);
      for (const width of [832, 928, 1024, 1184, 1216, 1280, 1312, 1440, 1536, 1664]) {
        await page.setViewportSize({ width, height: 800 });
        const { scroll, outside, spread } = await measure(page);
        if (scroll > 0 || outside > 1 || spread > 4) {
          problems.push(`${filters} filters at ${width}px: scroll ${scroll}px, outside ${outside}px, bottoms ${spread}px apart`);
        }
      }
    }
    expect(problems).toEqual([]);
  });

  test(`right to left, the actions stay in the form, ${framework}`, async ({ page }) => {
    const problems: string[] = [];
    for (const width of [320, 768, 1280]) {
      for (const url of [ICONS, `${URL}&names=above`, `${URL}&names=inside`]) {
        await show(page, url, width, false);
        await page.evaluate(() => document.documentElement.setAttribute('dir', 'rtl'));
        await dress(page, classes);
        const { scroll, outside } = await measure(page);
        const mirrored = await page.locator(FORM).evaluate((form) => {
          const [first, last] = [...form.querySelector('button[type="submit"]')!.parentElement!.querySelectorAll(':scope > button, :scope > a')].map((e) => e.getBoundingClientRect());
          return first.left >= last.right - 1 || first.bottom <= last.top + 1;
        });
        if (scroll > 0 || outside > 1 || !mirrored) {
          problems.push(`${url} at ${width}px: scroll ${scroll}px, outside ${outside}px${mirrored ? '' : ', not mirrored'}`);
        }
      }
    }
    expect(problems).toEqual([]);
  });
}

for (const [kind, css] of Object.entries({
  'a container of 300px': `${FORM} { inline-size: 300px !important; }`,
  'a track list of one column': ':root { --nowo-ui-filters-grid-columns: 1fr; }',
})) {
  for (const url of [ICONS, `${URL}&names=above`]) {
    test(`one column (${kind}), ${url === ICONS ? 'icon' : 'text'} buttons: inside the form, and full fields with the token at 1`, async ({ page }) => {
      await show(page, url, 1280, true);
      await page.addStyleTag({ content: css });
      const byDefault = await measure(page);
      expect([byDefault.scroll, byDefault.outside], 'default').toEqual([0, 0]);

      await page.addStyleTag({ content: ':root { --nowo-ui-filters-actions-span: 1; }' });
      const withToken = await measure(page);
      expect([withToken.scroll, withToken.outside], 'token at 1').toEqual([0, 0]);
      const narrow = await page.locator(FORM).evaluate((form) => {
        const style = getComputedStyle(form);
        const room = form.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
        return [...form.querySelectorAll(':scope > .nowo-ui-filters__field')].map((e) => Math.round(room - e.getBoundingClientRect().width)).filter((n) => n > 1);
      });
      expect(narrow, 'fields narrower than the form').toEqual([]);
    });
  }
}

test.describe('with nowo-ui.unlayered.css', () => {
  /** The page links the layered file: the same address with the other name. */
  async function unlayered(page: Page): Promise<void> {
    await page.route(/\/nowo-ui\.css(\?|$)/, (route) => route.continue({ url: route.request().url().replace('/nowo-ui.css', '/nowo-ui.unlayered.css') }));
  }
  const layers = (page: Page): Promise<number> =>
    page.evaluate(() => {
      const sheet = [...document.styleSheets].find((s) => /\/nowo-ui\.css(\?|$)/.test(s.href ?? ''))!;
      return [...sheet.cssRules].filter((rule) => rule.cssText.startsWith('@layer')).length;
    });

  for (const framework of ['no framework', 'Bootstrap']) {
    for (const width of [320, 768, 1280]) {
      test(`the text and icon buttons stay in their place at ${width}px, ${framework}`, async ({ page }) => {
        await unlayered(page);
        for (const names of ['above', 'inside']) {
          await show(page, `${URL}&names=${names}`, width, false);
          expect(await layers(page), 'the unlayered file is in use').toBe(0);
          await dress(page, FRAMEWORKS[framework], true);
          expect(await misplaced(page, FORM, Object.entries(TEXTS).map(([language, t]) => [language, t[0], t[1]])), `names ${names}`).toEqual([]);
        }
        await show(page, ICONS, width, false);
        await dress(page, FRAMEWORKS[framework], true);
        await hidePagerLabel(page);
        const { scroll, outside, spread } = await measure(page);
        expect([scroll, outside]).toEqual([0, 0]);
        if (width >= 768) {
          expect(spread).toBeLessThanOrEqual(4);
        }
      });
    }
  }

  for (const file of ['nowo-ui.css', 'nowo-ui.unlayered.css']) {
    test(`the rule of USAGE.md keeps a long label in the buttons of a filter bar, ${file}`, async ({ page }) => {
      if (file === 'nowo-ui.unlayered.css') {
        await unlayered(page);
      }
      await page.setViewportSize({ width: 320, height: 800 });
      await page.goto(`${URL}&view=actions`);
      const bar = '[data-testid="host-filter-bar"]';
      await expect(page.locator(`${bar} .nowo-ui-filter-bar__submit`), 'the page draws the _filter_actions partial').toBeVisible();
      const long = 'Kundenrechnungsexporteinstellungen anwenden';
      expect((await misplaced(page, bar, [['long', long, long]])).length, 'without the rule the label leaves its button').toBeGreaterThan(0);
      // docs/USAGE.md, "Filter bar and data table"
      await page.addStyleTag({
        content: `.nowo-ui-filter-bar .nowo-ui-filter-bar__submit,
          .nowo-ui-filter-bar .nowo-ui-filter-bar__clear { box-sizing: border-box; height: auto; max-width: 100%; white-space: normal; overflow-wrap: anywhere; }`,
      });
      expect(await misplaced(page, bar, [['long', long, long]])).toEqual([]);
    });
  }
});
