import { test, expect } from '@playwright/test';
import { BAR, FORM, FRAMEWORKS, TEXTS, URL, dress, misplaced, show } from './filter-page';

/**
 * UiKit 2.96.1: the "N per page" field, Filter and Clear of a list filter with text buttons, on
 * /page-contract/default/orders/filter-names?actions=text. No text leaves its button and nothing leaves the form, in the
 * seven languages, from 320 to 1280 px and with larger text, with the names above or inside the fields.
 */
const WIDTHS = [320, 360, 390, 600, 768, 1280];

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

  for (const [framework, classes] of Object.entries(FRAMEWORKS)) {
    for (const more of [true, false]) {
      test(`above, a pager and icon buttons stay on one line with 2 to 6 filters, ${framework}, ${more ? 'with' : 'without'} More filters`, async ({ page }) => {
        test.setTimeout(300_000);
        const problems: string[] = [];
        for (const pager of ['short', 'long']) {
          await show(page, `${URL.replace('?actions=text', '?names=above')}&pager=${pager}`, 1280, true);
          await dress(page, classes);
          // a page without side padding: what leaves the form scrolls the page
          await page.addStyleTag({ content: '.nowo-ui-content { padding-inline: 0 !important; max-inline-size: none !important; }' });
          await page.locator(FORM).evaluate((form, keep) => {
            const group = form.querySelector('button[type="submit"]')!.parentElement!;
            group.querySelector('label')!.classList.add('visually-hidden');
            if (!keep) {
              form.querySelector('details')!.remove();
            }
          }, more);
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
    for (const reset of [true, false]) {
      test(`names ${names}: long extra and header actions stay on a phone with text at 200 %${reset ? '' : ', no box-sizing reset'}`, async ({ page }) => {
        if (!reset) {
          await page.route(/\/nowo-ui-base[^/]*\.css/, (route) => route.abort());
        }
        await show(page, `${URL}&names=${names}`, 320, false);
        expect(await page.locator('h1').first().evaluate((e) => getComputedStyle(e).boxSizing)).toBe(reset ? 'border-box' : 'content-box');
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
  }

  test('a confirm dialog among the actions keeps its own width', async ({ page }) => {
    await show(page, `${URL}&names=above`, 1280, true);
    const styles = await page.locator(FORM).evaluate((form) => {
      const group = form.querySelector('button[type="submit"]')!.parentElement!;
      group.insertAdjacentHTML('beforeend', '<div class="nowo-ui-filters__header-actions"></div>');
      return [document.body, group, group.lastElementChild!].map((parent) => {
        const dialog = parent.appendChild(document.createElement('dialog'));
        dialog.showModal();
        const { maxInlineSize } = getComputedStyle(dialog);
        dialog.close();
        return maxInlineSize;
      });
    });
    expect(styles[1]).toBe(styles[0]);
    expect(styles[2]).toBe(styles[0]);
  });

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
