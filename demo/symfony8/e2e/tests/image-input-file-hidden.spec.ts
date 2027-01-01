import { test, expect } from '@playwright/test';

/**
 * UiKit 2.96.2: once the image input runs (`.is-enhanced`), the native file input is visually hidden whether the host
 * renders it with the class `nowo-ui-image-input__file`, with the data attribute `data-nowo-ui-image-input-file` the
 * runtime reads, or both. Visually hidden, not `display: none`: it keeps its label and stays in the accessibility tree.
 * Beacon request #696 (c). The box is added to a demo page that loads the kit stylesheet.
 */
/** Input attributes, and the root's class attribute (empty: a root with `data-nowo-ui-image-input` only). */
const variants: Record<string, [string, string]> = {
  'class and attribute': ['class="nowo-ui-image-input__file" data-nowo-ui-image-input-file', 'nowo-ui-image-input is-enhanced'],
  'attribute only': ['data-nowo-ui-image-input-file', 'nowo-ui-image-input is-enhanced'],
  'class only': ['class="nowo-ui-image-input__file"', 'nowo-ui-image-input is-enhanced'],
  'root and input by their attributes only': ['data-nowo-ui-image-input-file', 'is-enhanced'],
};

test.describe('image input: the native file input is hidden by class or by attribute (2.96.2)', () => {
  for (const [name, [attributes, root]] of Object.entries(variants)) {
    test(name, async ({ page }) => {
      await page.goto('/');
      await page.evaluate(([attrs, classes]) => {
        const box = document.createElement('div');
        box.innerHTML = `<div class="${classes}" data-nowo-ui-image-input><label for="probe-file">Logo</label><input type="file" id="probe-file" ${attrs}></div>`;
        document.body.append(box);
      }, [attributes, root]);
      const input = page.locator('#probe-file');
      const style = await input.evaluate((e) => {
        const s = getComputedStyle(e);
        const r = e.getBoundingClientRect();
        return { display: s.display, position: s.position, clip: s.clip, width: r.width, height: r.height };
      });
      expect(style.display).not.toBe('none');
      expect(style.position).toBe('absolute');
      expect(style.clip).toBe('rect(0px, 0px, 0px, 0px)');
      expect(style.width).toBeLessThanOrEqual(1);
      expect(style.height).toBeLessThanOrEqual(1);
      // still named by its label
      await expect(page.getByLabel('Logo')).toHaveCount(1);
    });
  }

  test('before the runtime enhances the box the input stays visible', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => {
      const box = document.createElement('div');
      box.innerHTML = '<div class="nowo-ui-image-input" data-nowo-ui-image-input><label for="probe-file">Logo</label><input type="file" id="probe-file" data-nowo-ui-image-input-file></div>';
      document.body.append(box);
    });
    const width = await page.locator('#probe-file').evaluate((e) => e.getBoundingClientRect().width);
    expect(width).toBeGreaterThan(1);
  });
});
