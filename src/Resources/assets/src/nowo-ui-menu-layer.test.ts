/**
 * 2.94: <details> menus promoted to the top layer while open (nowo-ui-menu-layer.ts): popover="auto" + showPopover(),
 * anchored (CSS) or placed by script, demoted on close, the popover's light dismiss closing the <details>.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as layer from './nowo-ui-menu-layer';

function fakePopover(panel: HTMLElement): void {
  let open = false;
  panel.showPopover = function showPopover() {
    if (!this.hasAttribute('popover')) throw new DOMException('not a popover', 'NotSupportedError');
    open = true;
  };
  panel.hidePopover = function hidePopover() {
    if (!open) throw new DOMException('hidden', 'InvalidStateError');
    open = false;
  };
  const matches = panel.matches.bind(panel);
  panel.matches = ((selector: string) => (selector === ':popover-open' ? open : matches(selector))) as typeof panel.matches;
}

function toggleEvent(target: Element, newState?: 'open' | 'closed'): void {
  const event = new Event('toggle');
  if (newState) Object.defineProperty(event, 'newState', { value: newState });
  target.dispatchEvent(event);
}

function rect(el: HTMLElement, box: { top: number; bottom: number; left: number; right: number }): void {
  el.getBoundingClientRect = () => ({ ...box, width: box.right - box.left, height: box.bottom - box.top, x: box.left, y: box.top, toJSON: () => ({}) }) as DOMRect;
}

function size(el: HTMLElement, width: number, height: number): void {
  Object.defineProperty(el, 'offsetWidth', { configurable: true, value: width });
  Object.defineProperty(el, 'offsetHeight', { configurable: true, value: height });
}

describe('nowo-ui-menu-layer (2.94)', () => {
  let details: HTMLDetailsElement;
  let summary: HTMLElement;
  let panel: HTMLElement;

  beforeEach(() => {
    document.body.innerHTML = `
      <div style="overflow:auto"><table><tr><td>
        <details class="nowo-ui-menu nowo-ui-menu--end" data-nowo-ui-menu id="m">
          <summary class="nowo-ui-menu__toggle">⋮</summary>
          <div class="nowo-ui-popover"><ul><li><a href="/x" id="item">X</a></li></ul></div>
        </details>
      </td></tr></table></div>
      <button id="outside">o</button>`;
    details = document.getElementById('m') as HTMLDetailsElement;
    summary = details.querySelector('summary')!;
    panel = details.querySelector('.nowo-ui-popover')!;
    fakePopover(panel);
    vi.spyOn(layer.support, 'anchors').mockReturnValue(false);
    Object.defineProperty(window, 'innerHeight', { configurable: true, value: 600 });
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: 1000 });
    layer.bindMenuLayer();
  });

  afterEach(() => {
    layer.resetMenuLayer();
    vi.restoreAllMocks();
    document.body.innerHTML = '';
  });

  const open = (): void => {
    details.open = true;
    toggleEvent(details);
  };
  const close = (): void => {
    details.open = false;
    toggleEvent(details);
  };

  it('promotes the panel on open (JS placement: end edges, flipped above without room) and demotes it on close', () => {
    rect(summary, { top: 560, bottom: 580, left: 900, right: 932 });
    size(panel, 200, 150);
    open();
    expect(panel.getAttribute('popover')).toBe('auto');
    expect(panel.getAttribute(layer.LAYER_ATTR)).toBe('script');
    expect(panel.matches(':popover-open')).toBe(true);
    expect(layer.promotedPanels()).toEqual([panel]);
    // above the toggle (560 - 4 - 150), inline-end aligned with it (932 - 200)
    expect(panel.style.top).toBe('406px');
    expect(panel.style.left).toBe('732px');
    close();
    expect(panel.hasAttribute('popover')).toBe(false);
    expect(panel.hasAttribute(layer.LAYER_ATTR)).toBe(false);
    expect(panel.hasAttribute('style')).toBe(false);
    expect(layer.promotedPanels()).toEqual([]);
  });

  it('opens below when there is room, start-aligned for nowo-ui-menu--start, re-placed on scroll', () => {
    details.classList.replace('nowo-ui-menu--end', 'nowo-ui-menu--start');
    rect(summary, { top: 100, bottom: 120, left: 300, right: 332 });
    size(panel, 200, 150);
    open();
    expect(panel.style.top).toBe('124px');
    expect(panel.style.left).toBe('300px');
    rect(summary, { top: 50, bottom: 70, left: 300, right: 332 });
    window.dispatchEvent(new Event('scroll'));
    expect(panel.style.top).toBe('74px');
    // a second open toggle (already promoted) only re-places
    expect(layer.promote(details)).toBe(true);
  });

  it('end-aligned menus follow the left edge in RTL', () => {
    summary.style.direction = 'rtl';
    expect(layer.alignsLeft(details, summary)).toBe(true);
    details.classList.add('nowo-ui-menu--start');
    expect(layer.alignsLeft(details, summary)).toBe(false);
  });

  it('CSS anchor path: anchor names on toggle and panel, no inline coordinates', () => {
    vi.spyOn(layer.support, 'anchors').mockReturnValue(true);
    open();
    const name = summary.style.getPropertyValue('anchor-name');
    expect(name).toMatch(/^--nowo-ui-menu-\d+$/);
    expect(panel.style.getPropertyValue('position-anchor')).toBe(name);
    expect(panel.getAttribute(layer.LAYER_ATTR)).toBe('anchor');
    expect(panel.style.top).toBe('');
    close();
    expect(summary.hasAttribute('style')).toBe(false);
    expect(panel.hasAttribute('style')).toBe(false);
  });

  it('CSS anchor path: a panel that fits on neither side moves to the script placement, shrunk to the larger side', () => {
    vi.spyOn(layer.support, 'anchors').mockReturnValue(true);
    rect(summary, { top: 200, bottom: 220, left: 300, right: 332 });
    size(panel, 200, 400);
    open();
    expect(panel.getAttribute(layer.LAYER_ATTR)).toBe('script');
    expect(summary.style.getPropertyValue('anchor-name')).toBe('');
    expect(panel.style.getPropertyValue('position-anchor')).toBe('');
    // below: 600 - 8 - 224 = 368 > above: 200 - 4 - 8 = 188
    expect(panel.style.maxHeight).toBe('368px');
    expect(panel.style.top).toBe('224px');
  });

  it('light dismiss of the popover closes the <details>; a press on its own toggle leaves that to the click', () => {
    open();
    document.getElementById('outside')!.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    panel.hidePopover();
    toggleEvent(panel, 'closed');
    expect(details.open).toBe(false);
    expect(layer.promotedPanels()).toEqual([]);

    open();
    summary.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    panel.hidePopover();
    toggleEvent(panel, 'closed');
    expect(details.open).toBe(true);
    document.body.click();
    close();
    expect(layer.promotedPanels()).toEqual([]);
    // an opening toggle of the panel itself is ignored
    toggleEvent(panel, 'open');
  });

  it('leaves alone: panels that already are popovers, no Popover API, sheet kebabs on narrow screens, menus without a toggle', () => {
    panel.setAttribute('popover', '');
    expect(layer.panelOf(details)).toBeNull();
    panel.removeAttribute('popover');

    const bare = document.createElement('div');
    bare.className = 'nowo-ui-popover';
    const d2 = document.createElement('details');
    d2.setAttribute('data-nowo-ui-menu', '');
    d2.append(document.createElement('summary'), bare);
    document.body.append(d2);
    bare.showPopover = undefined as unknown as () => void;
    expect(layer.panelOf(d2)).toBeNull();

    document.body.insertAdjacentHTML(
      'beforeend',
      '<div class="nowo-ui-kebab" data-nowo-ui-sheet><details class="nowo-ui-kebab__details" id="k"><summary>⋮</summary><div class="nowo-ui-kebab__menu" role="menu"></div></details></div>',
    );
    const kebab = document.getElementById('k') as HTMLDetailsElement;
    fakePopover(kebab.querySelector('.nowo-ui-kebab__menu')!);
    window.matchMedia = vi.fn().mockReturnValue({ matches: true }) as unknown as typeof window.matchMedia;
    expect(layer.panelOf(kebab)).toBeNull();
    window.matchMedia = vi.fn().mockReturnValue({ matches: false }) as unknown as typeof window.matchMedia;
    expect(layer.panelOf(kebab)).not.toBeNull();

    const noToggle = document.createElement('details');
    noToggle.setAttribute('data-nowo-ui-menu', '');
    document.body.append(noToggle);
    expect(layer.promote(noToggle)).toBe(false);
    // a closing toggle of a details without panel
    toggleEvent(noToggle);
  });

  it('a panel built by a host toggle listener (after this one) is promoted on the next frame', () => {
    const frames: FrameRequestCallback[] = [];
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
      frames.push(cb);
      return 1;
    });
    panel.remove();
    open();
    expect(layer.promotedPanels()).toEqual([]);
    details.append(panel);
    frames[0]!(0);
    expect(layer.promotedPanels()).toEqual([panel]);
    // closed meanwhile: nothing
    close();
    panel.remove();
    open();
    details.open = false;
    details.append(panel);
    frames[frames.length - 1]!(0);
    expect(layer.promotedPanels()).toEqual([]);
  });

  it('a refused showPopover leaves the panel as it was', () => {
    panel.showPopover = () => {
      throw new DOMException('no', 'InvalidStateError');
    };
    expect(layer.promote(details)).toBe(false);
    expect(panel.hasAttribute('popover')).toBe(false);
    expect(layer.promotedPanels()).toEqual([]);
  });

  it('re-places when items are injected (ResizeObserver) and on the next frame', () => {
    const observed: Array<() => void> = [];
    vi.stubGlobal(
      'ResizeObserver',
      class {
        constructor(cb: () => void) {
          observed.push(cb);
        }
        observe(): void {}
        disconnect(): void {}
      },
    );
    const frames: FrameRequestCallback[] = [];
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
      frames.push(cb);
      return 1;
    });
    rect(summary, { top: 100, bottom: 120, left: 300, right: 332 });
    size(panel, 200, 100);
    open();
    expect(panel.style.top).toBe('124px');
    // items injected: the panel grows past the room below
    size(panel, 200, 500);
    observed[0]!();
    // it fits on neither side: the larger one (below, 468px), shrunk to it
    expect(panel.style.top).toBe('124px');
    expect(panel.style.maxHeight).toBe('468px');
    // more room above: it goes up, shrunk to that room
    rect(summary, { top: 500, bottom: 520, left: 300, right: 332 });
    size(panel, 200, 700);
    observed[0]!();
    expect(panel.style.maxHeight).toBe('488px');
    expect(panel.style.top).toBe(`${500 - 4 - 488}px`);
    frames[0]!(0);
    vi.unstubAllGlobals();
  });

  it('demote() of an unknown or already hidden panel is a no-op; bind is idempotent', () => {
    layer.demote(document.getElementById('outside')!);
    open();
    panel.hidePopover();
    layer.demote(panel);
    expect(panel.hasAttribute('popover')).toBe(false);
    layer.bindMenuLayer();
  });

  it('without CSS.supports the script places the panel', () => {
    vi.mocked(layer.support.anchors).mockRestore();
    expect(typeof layer.support.anchors()).toBe('boolean');
    vi.stubGlobal('CSS', { supports: () => true });
    expect(layer.support.anchors()).toBe(true);
    vi.stubGlobal('CSS', {});
    expect(layer.support.anchors()).toBe(false);
    vi.stubGlobal('CSS', undefined);
    expect(layer.support.anchors()).toBe(false);
    vi.unstubAllGlobals();
  });

  describe('Turbo and moved menus (audit ZRM-M1 / ZRM-L2)', () => {
    it('turbo:before-cache closes every promoted menu and hands the panel back (clean snapshot)', () => {
      vi.spyOn(layer.support, 'anchors').mockReturnValue(true);
      rect(summary, { top: 100, bottom: 120, left: 300, right: 332 });
      size(panel, 200, 100);
      open();
      expect(panel.getAttribute(layer.LAYER_ATTR)).toBe('anchor');
      document.dispatchEvent(new Event('turbo:before-cache'));
      expect(details.open).toBe(false);
      expect(layer.promotedPanels()).toEqual([]);
      for (const name of ['popover', layer.LAYER_ATTR, 'style']) {
        expect(panel.hasAttribute(name)).toBe(false);
      }
      expect(summary.hasAttribute('style')).toBe(false);
    });

    it('a restored snapshot panel (marker, popover, inline anchor styles, not known here) is cleaned and promoted again', () => {
      // what a Turbo cache restore brings back: the markup of a promoted panel, unknown to this module
      panel.setAttribute('popover', 'auto');
      panel.setAttribute(layer.LAYER_ATTR, 'anchor');
      panel.style.setProperty('position-anchor', '--nowo-ui-menu-99');
      panel.style.top = '10px';
      summary.style.setProperty('anchor-name', '--nowo-ui-menu-99');
      rect(summary, { top: 100, bottom: 120, left: 300, right: 332 });
      size(panel, 200, 100);
      open();
      expect(layer.promotedPanels()).toEqual([panel]);
      expect(panel.matches(':popover-open')).toBe(true);
      expect(panel.getAttribute(layer.LAYER_ATTR)).toBe('script');
      expect(panel.style.getPropertyValue('position-anchor')).toBe('');
      expect(summary.hasAttribute('style')).toBe(false);
      close();
      expect(panel.hasAttribute('popover')).toBe(false);
    });

    it('closing a <details> whose stale panel was never promoted cleans it too', () => {
      panel.setAttribute('popover', 'auto');
      panel.setAttribute(layer.LAYER_ATTR, 'script');
      panel.style.top = '10px';
      details.open = true;
      close();
      expect(panel.hasAttribute('popover')).toBe(false);
      expect(panel.hasAttribute(layer.LAYER_ATTR)).toBe(false);
      expect(panel.hasAttribute('style')).toBe(false);
    });

    it('a menu removed without a toggle drops its entry and the window listeners (scroll, next toggle)', () => {
      const remove = vi.spyOn(window, 'removeEventListener');
      rect(summary, { top: 100, bottom: 120, left: 300, right: 332 });
      size(panel, 200, 100);
      open();
      details.remove();
      window.dispatchEvent(new Event('scroll'));
      expect(layer.promotedPanels()).toEqual([]);
      expect(remove).toHaveBeenCalledWith('scroll', expect.any(Function), true);
      expect(panel.hasAttribute('popover')).toBe(false);

      // the same through the next toggle of another menu
      document.body.append(details);
      open();
      expect(layer.promotedPanels()).toEqual([panel]);
      details.remove();
      const other = document.createElement('details');
      other.setAttribute('data-nowo-ui-menu', '');
      document.body.append(other);
      toggleEvent(other);
      expect(layer.promotedPanels()).toEqual([]);
    });

    it('a menu moved while open (its popover hidden by the move, no toggle) is promoted again', () => {
      rect(summary, { top: 100, bottom: 120, left: 300, right: 332 });
      size(panel, 200, 100);
      open();
      panel.hidePopover(); // what removing a shown popover from the document does
      window.dispatchEvent(new Event('scroll'));
      expect(panel.matches(':popover-open')).toBe(true);
      expect(layer.promotedPanels()).toEqual([panel]);
    });

    it('not while a press on its own toggle is pending (that click closes the menu)', () => {
      rect(summary, { top: 100, bottom: 120, left: 300, right: 332 });
      size(panel, 200, 100);
      open();
      summary.dispatchEvent(new Event('pointerdown', { bubbles: true }));
      panel.hidePopover();
      window.dispatchEvent(new Event('scroll'));
      expect(panel.matches(':popover-open')).toBe(false);
    });

    it('a panel taken out of its <details> is dropped', () => {
      rect(summary, { top: 100, bottom: 120, left: 300, right: 332 });
      size(panel, 200, 100);
      open();
      document.body.append(panel);
      window.dispatchEvent(new Event('resize'));
      expect(layer.promotedPanels()).toEqual([]);
    });
    it('ZRM-v-L1: a light dismiss (beforetoggle to closed) is not repaired; its toggle closes the menu', () => {
      rect(summary, { top: 100, bottom: 120, left: 300, right: 332 });
      size(panel, 200, 100);
      open();
      const before = new Event('beforetoggle');
      Object.defineProperty(before, 'newState', { value: 'closed' });
      panel.dispatchEvent(before);
      panel.hidePopover();
      // Firefox: the observer / a scroll runs before the queued toggle
      window.dispatchEvent(new Event('scroll'));
      expect(panel.matches(':popover-open')).toBe(false);
      expect(layer.promotedPanels()).toEqual([panel]);
      toggleEvent(panel, 'closed');
      expect(details.open).toBe(false);
      expect(layer.promotedPanels()).toEqual([]);
    });

    it('ZRM-v-L1: a beforetoggle to open clears the mark; unknown panels and other states are ignored', () => {
      rect(summary, { top: 100, bottom: 120, left: 300, right: 332 });
      size(panel, 200, 100);
      open();
      const fire = (target: Element, state?: string): void => {
        const event = new Event('beforetoggle');
        if (state) Object.defineProperty(event, 'newState', { value: state });
        target.dispatchEvent(event);
      };
      fire(panel, 'closed');
      fire(panel, 'open');
      fire(panel);
      fire(summary, 'closed');
      panel.hidePopover();
      window.dispatchEvent(new Event('scroll'));
      // not dismissed any more: treated as a move, promoted again
      expect(panel.matches(':popover-open')).toBe(true);
    });
  });
});
