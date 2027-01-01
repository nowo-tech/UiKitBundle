import { test, expect, type Page } from '@playwright/test';

/**
 * UiKit 2.96.2: the fold toggle of a filter card (partials/_filters_collapse.html.twig, corner tab) and its "N active
 * filters" line stay inside the card at 320 px and 1440 px, with the icons and with long text labels (icon set
 * `none` prints the label instead of the icon; a long translation): a label longer than the card ends with an ellipsis.
 * Nothing covers the tab and the tab covers nothing: the summary line and the fields of the first row are clear of it,
 * and the point in its middle is the tab itself (elementFromPoint). Right to left it sits in the top-left corner.
 * Beacon request #696 (b).
 */
const URL = '/page-contract/orders';
const FORM = 'form[data-nowo-ui-filters]';
const LONG = 'Hide every filter of this list of orders';

interface Overflow {
  toggle: string[];
  summary: string[];
  page: boolean;
}

/** What sticks out of the form: the toggle box, its text, the summary line, and a form wider than its box. */
const overflow = (page: Page): Promise<Overflow> =>
  page.locator(FORM).evaluate((form) => {
    const outer = form.getBoundingClientRect();
    const out = (r: DOMRect): string[] =>
      [
        r.left < outer.left - 0.5 ? `left ${r.left} < ${outer.left}` : '',
        r.right > outer.right + 0.5 ? `right ${r.right} > ${outer.right}` : '',
        r.top < outer.top - 0.5 ? `top ${r.top} < ${outer.top}` : '',
      ].filter((s) => s !== '');
    const toggle = form.querySelector<HTMLElement>('.nowo-ui-filters-collapse__toggle')!;
    const box = toggle.getBoundingClientRect();
    // every visible text box sits inside the toggle; a text cut at the end of its box says so with an ellipsis
    const spill: string[] = [];
    for (const label of toggle.querySelectorAll<HTMLElement>('.nowo-ui-icon--text')) {
      const r = label.getBoundingClientRect();
      if (r.width === 0) {
        continue;
      }
      if (r.left < box.left - 0.5 || r.right > box.right + 0.5) {
        spill.push(`text ${r.left}-${r.right} outside ${box.left}-${box.right}`);
      }
      if (label.scrollWidth > label.clientWidth && getComputedStyle(label).textOverflow !== 'ellipsis') {
        spill.push('text cut without an ellipsis');
      }
    }
    const summary = form.querySelector<HTMLElement>('.nowo-ui-filters-collapse__summary')!;

    return {
      toggle: [...out(box), ...spill],
      summary: summary.hidden ? [] : out(summary.getBoundingClientRect()),
      page: form.scrollWidth > form.clientWidth + 0.5,
    };
  });

/** Whatever shares the tab's box: the summary line, a field of the form, or another element at the tab's middle. */
const covered = (page: Page): Promise<string[]> =>
  page.locator(FORM).evaluate((form) => {
    const toggle = form.querySelector<HTMLElement>('.nowo-ui-filters-collapse__toggle')!;
    toggle.scrollIntoView({ block: 'center', inline: 'center' });
    const t = toggle.getBoundingClientRect();
    const meets = (r: DOMRect): boolean => r.width > 0 && r.height > 0 && r.left < t.right - 0.5 && r.right > t.left + 0.5 && r.top < t.bottom - 0.5 && r.bottom > t.top + 0.5;
    const found: string[] = [];
    const summary = form.querySelector<HTMLElement>('.nowo-ui-filters-collapse__summary')!;
    // the text of the line, not its box (its end padding is the room kept for the tab)
    const text = document.createRange();
    text.selectNodeContents(summary);
    if (!summary.hidden && [...text.getClientRects()].some(meets)) {
      found.push('summary');
    }
    for (const field of form.querySelectorAll<HTMLElement>('input:not([type="hidden"]), select, textarea, button, a, label')) {
      if (!toggle.contains(field) && field.checkVisibility() && meets(field.getBoundingClientRect())) {
        found.push(`${field.tagName.toLowerCase()}#${field.id || field.getAttribute('name') || field.textContent?.trim().slice(0, 20)}`);
      }
    }
    const hit = document.elementFromPoint(t.left + t.width / 2, t.top + t.height / 2);
    if (!hit || !toggle.contains(hit)) {
      found.push(`elementFromPoint: ${hit?.tagName.toLowerCase()}.${hit?.className}`);
    }
    return found;
  });

/** Icon set `none`: the partial prints the label as text (components/_icon.html.twig); a long one here. */
const textLabels = (page: Page, label: string): Promise<void> =>
  page.locator(`${FORM} .nowo-ui-filters-collapse__toggle`).evaluate((toggle, text) => {
    for (const icon of toggle.querySelectorAll('.nowo-ui-filters-collapse__icon')) {
      icon.innerHTML = `<span class="nowo-ui-icon nowo-ui-icon--text">${text}</span>`;
    }
  }, label);

for (const width of [320, 1440]) {
  test.describe(`filter fold toggle at ${width} px`, () => {
    test.use({ viewport: { width, height: 900 } });

    test('the icon toggle and the summary stay inside the card, open and folded', async ({ page, context }) => {
      await context.clearCookies();
      await page.goto(URL);
      const toggle = page.getByTestId('filters-collapse-toggle');
      // the phone sheet (theme.pages.list.filters.sheet) hides the card's toggle below 48rem: measure the card itself
      await page.locator(FORM).evaluate((form) => form.closest('[data-nowo-ui-filter-sheet]')?.removeAttribute('data-nowo-ui-filter-sheet-ready'));
      if (!(await toggle.isVisible())) {
        test.skip(true, 'the fold toggle is inside the phone sheet at this width');
      }
      expect(await overflow(page)).toEqual({ toggle: [], summary: [], page: false });
      expect(await covered(page)).toEqual([]);
      await toggle.click();
      await expect(page.getByTestId('filters-collapse-summary')).toBeVisible();
      await page.getByTestId('filters-collapse-summary').evaluate((p) => {
        p.textContent = 'Twelve thousand three hundred and forty-five active filters on this list of orders';
      });
      expect(await overflow(page)).toEqual({ toggle: [], summary: [], page: false });
      expect(await covered(page)).toEqual([]);
    });

    test('a long text label grows the toggle inside the card instead of spilling out', async ({ page, context }) => {
      await context.clearCookies();
      await page.goto(URL);
      const toggle = page.getByTestId('filters-collapse-toggle');
      await page.locator(FORM).evaluate((form) => form.closest('[data-nowo-ui-filter-sheet]')?.removeAttribute('data-nowo-ui-filter-sheet-ready'));
      if (!(await toggle.isVisible())) {
        test.skip(true, 'the fold toggle is inside the phone sheet at this width');
      }
      await textLabels(page, LONG);
      expect(await overflow(page)).toEqual({ toggle: [], summary: [], page: false });
      // open: the wide tab sits above the first row of fields, not under it
      expect(await covered(page)).toEqual([]);
      await toggle.click();
      await expect(page.getByTestId('filters-collapse-summary')).toBeVisible();
      await page.getByTestId('filters-collapse-summary').evaluate((p) => {
        p.textContent = 'Twelve thousand three hundred and forty-five active filters on this list of orders';
      });
      // folded: the line goes under the tab
      expect(await overflow(page)).toEqual({ toggle: [], summary: [], page: false });
      expect(await covered(page)).toEqual([]);
      // still a target of at least 24 x 24 px (WCAG 2.2 SC 2.5.8)
      const box = (await toggle.boundingBox())!;
      expect(box.width).toBeGreaterThanOrEqual(24);
      expect(box.height).toBeGreaterThanOrEqual(24);
    });
  });
}

test.describe('filter fold toggle right to left', () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test('the tab sits in the top-left corner and the line keeps clear of it', async ({ page, context }) => {
    await context.clearCookies();
    await page.goto(URL);
    await page.evaluate(() => document.documentElement.setAttribute('dir', 'rtl'));
    const toggle = page.getByTestId('filters-collapse-toggle');
    const [form, tab] = await page.locator(FORM).evaluate((f) => [f.getBoundingClientRect().toJSON(), f.querySelector('.nowo-ui-filters-collapse__toggle')!.getBoundingClientRect().toJSON()]);
    expect(Math.abs(tab.left - form.left)).toBeLessThanOrEqual(1.5);
    expect(Math.abs(tab.top - form.top)).toBeLessThanOrEqual(1.5);
    expect(await covered(page)).toEqual([]);
    await toggle.click();
    await page.getByTestId('filters-collapse-summary').evaluate((p) => {
      p.textContent = 'Twelve thousand three hundred and forty-five active filters on this list of orders';
    });
    expect(await overflow(page)).toEqual({ toggle: [], summary: [], page: false });
    expect(await covered(page)).toEqual([]);
  });
});

/** A host stylesheet loaded after the kit restyles every corner tab with one class (Beacon: a round button half outside the card). */
const HOST = '.nowo-ui-corner-tab { top: 0.75rem; right: -14px; width: 28px; height: 28px; border-radius: 50%; }';

for (const dir of ['ltr', 'rtl']) {
  test.describe(`a host rule on .nowo-ui-corner-tab wins over the fold tab rule (${dir})`, () => {
    test.use({ viewport: { width: 1440, height: 900 } });

    test('the fold tab takes the host position, size and shape', async ({ page, context }) => {
      await context.clearCookies();
      await page.goto(URL);
      await page.evaluate((d) => document.documentElement.setAttribute('dir', d), dir);
      // the unlayered stylesheet (what Beacon loads): there only specificity and order decide, not the cascade layer
      const swapped = await page.evaluate(
        () =>
          new Promise<boolean>((resolve) => {
            const link = document.querySelector<HTMLLinkElement>('link[rel="stylesheet"][href*="/css/nowo-ui.css"]');
            if (!link) {
              resolve(false);
              return;
            }
            link.addEventListener('load', () => resolve(true), { once: true });
            link.href = link.href.replace('/css/nowo-ui.css', '/css/nowo-ui.unlayered.css');
          }),
      );
      expect(swapped).toBe(true);
      await page.addStyleTag({ content: HOST });
      const got = await page.locator(FORM).evaluate((form) => {
        const tab = form.querySelector<HTMLElement>('.nowo-ui-filters-collapse__toggle')!;
        const s = getComputedStyle(tab);
        const f = form.getBoundingClientRect();
        const t = tab.getBoundingClientRect();
        // offsets count from the padding box of the card (inside its border)
        const border = getComputedStyle(form);
        const right = f.right - parseFloat(border.borderRightWidth);
        const top = f.top + parseFloat(border.borderTopWidth);
        return { right: s.right, radius: s.borderTopLeftRadius, width: t.width, height: t.height, outside: t.right - right, below: t.top - top };
      });
      expect(got.right).toBe('-14px');
      expect(got.radius).toBe('50%');
      expect(got.width).toBeCloseTo(28, 0);
      expect(got.height).toBeCloseTo(28, 0);
      // half outside the card's right edge and 0.75rem below its top, whatever the direction
      expect(got.outside).toBeCloseTo(14, 0);
      expect(got.below).toBeCloseTo(12, 0);
    });
  });
}
