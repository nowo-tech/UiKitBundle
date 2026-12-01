import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as mod from './nowo-ui-tabs-overflow';

/** Manual animation frames: run() flushes the queue with a given timestamp. */
const frames = {
  queue: new Map<number, FrameRequestCallback>(),
  next: 1,
  run(time: number): void {
    const list = [...this.queue.values()];
    this.queue.clear();
    list.forEach((cb) => cb(time));
  },
};

const observed: Element[] = [];
const unobserved: Element[] = [];
let resizeCallback: ResizeObserverCallback | null = null;

class FakeResizeObserver {
  constructor(cb: ResizeObserverCallback) {
    resizeCallback = cb;
  }

  observe(el: Element): void {
    observed.push(el);
  }

  unobserve(el: Element): void {
    unobserved.push(el);
  }

  disconnect(): void {}
}

const rect = (left: number, width: number): DOMRect => ({ left, right: left + width, width, top: 0, bottom: 40, height: 40, x: left, y: 0, toJSON: () => ({}) }) as DOMRect;

interface Layout {
  scrollWidth: number;
  clientWidth: number;
  scrollLeft: number;
  /** Physical left (content coordinates) and width of each tab. */
  items: [number, number][];
  buttonWidth: number;
  rtl?: boolean;
}

/** Fakes the strip's layout: scroll metrics, rects of the strip, its tabs and the buttons. */
function layout(root: HTMLElement, l: Layout): { strip: HTMLElement; scrollBy: ReturnType<typeof vi.fn> } {
  const strip = root.querySelector<HTMLElement>('[data-nowo-ui-tabs-overflow-strip]')!;
  const range = (): number => Math.max(0, l.scrollWidth - l.clientWidth);
  Object.defineProperty(strip, 'scrollWidth', { configurable: true, get: () => l.scrollWidth });
  Object.defineProperty(strip, 'clientWidth', { configurable: true, get: () => l.clientWidth });
  Object.defineProperty(strip, 'scrollLeft', {
    configurable: true,
    get: () => l.scrollLeft,
    set: (v: number) => {
      l.scrollLeft = l.rtl ? Math.min(0, Math.max(-range(), v)) : Math.max(0, Math.min(range(), v));
    },
  });
  const scrollBy = vi.fn((opts: ScrollToOptions) => {
    strip.scrollLeft = l.scrollLeft + (opts.left ?? 0);
  });
  strip.scrollBy = scrollBy as unknown as typeof strip.scrollBy;
  strip.getBoundingClientRect = () => rect(0, l.clientWidth);
  // In RTL the content starts at the right: physical left = clientWidth - scrollWidth at scrollLeft 0.
  // Tab positions are logical (from the inline start): in RTL the first tab is at the right of the content.
  const origin = (): number => (l.rtl ? l.clientWidth - l.scrollWidth : 0) - l.scrollLeft;
  [...strip.children].forEach((item, i) => {
    const [start, width] = l.items[i];
    (item as HTMLElement).getBoundingClientRect = () => rect(origin() + (l.rtl ? l.scrollWidth - start - width : start), width);
  });
  root.querySelectorAll<HTMLElement>('[data-nowo-ui-tabs-overflow-button]').forEach((b) => {
    b.getBoundingClientRect = () => rect(0, b.hidden ? 0 : l.buttonWidth);
  });
  if (l.rtl) {
    root.setAttribute('dir', 'rtl');
  }

  return { strip, scrollBy };
}

const MARKUP = (current = 0, count = 8): string => `
  <div class="nowo-ui-tabs-overflow nowo-ui-tabs-overflow--primary" data-nowo-ui-tabs-overflow="scroll_buttons">
    <button type="button" class="nowo-ui-tabs-overflow__button" data-nowo-ui-tabs-overflow-button="start" aria-label="Previous tabs" hidden></button>
    <nav class="nowo-ui-tabs" aria-label="Sections" data-nowo-ui-tabs-overflow-strip>
      ${Array.from({ length: count }, (_, i) => `<a class="nowo-ui-tabs__item${i === current ? ' nowo-ui-tabs__item--active' : ''}" href="/t${i}"${i === current ? ' aria-current="page"' : ''}>Tab ${i}</a>`).join('')}
    </nav>
    <button type="button" class="nowo-ui-tabs-overflow__button" data-nowo-ui-tabs-overflow-button="end" aria-label="More tabs" hidden></button>
  </div>`;

/** 8 tabs of 100px in a 300px strip. */
const wide = (scrollLeft = 0, rtl = false): Layout => ({
  scrollWidth: 800,
  clientWidth: 300,
  scrollLeft,
  items: Array.from({ length: 8 }, (_, i) => [i * 100, 100] as [number, number]),
  buttonWidth: 40,
  rtl,
});

function setMotion(reduce: boolean): void {
  vi.stubGlobal(
    'matchMedia',
    vi.fn((q: string) => ({ matches: reduce && q.includes('reduce'), media: q, addEventListener: vi.fn(), removeEventListener: vi.fn() })),
  );
}

function mount(html = MARKUP(), l: Layout = wide()): { root: HTMLElement; strip: HTMLElement; scrollBy: ReturnType<typeof vi.fn>; start: HTMLButtonElement; end: HTMLButtonElement } {
  document.body.innerHTML = html;
  const root = document.querySelector<HTMLElement>('[data-nowo-ui-tabs-overflow]')!;
  const { strip, scrollBy } = layout(root, l);

  return {
    root,
    strip,
    scrollBy,
    start: root.querySelector<HTMLButtonElement>('[data-nowo-ui-tabs-overflow-button="start"]')!,
    end: root.querySelector<HTMLButtonElement>('[data-nowo-ui-tabs-overflow-button="end"]')!,
  };
}

describe('nowo-ui-tabs-overflow', () => {
  beforeEach(() => {
    frames.run(0);
    observed.length = 0;
    unobserved.length = 0;
    vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => {
      const id = frames.next++;
      frames.queue.set(id, cb);
      return id;
    });
    vi.stubGlobal('cancelAnimationFrame', (id: number) => frames.queue.delete(id));
    vi.stubGlobal('ResizeObserver', FakeResizeObserver);
    setMotion(false);
    document.body.innerHTML = '';
    document.documentElement.removeAttribute('data-motion');
  });

  afterEach(() => {
    mod.stopAll();
    vi.unstubAllGlobals();
    document.body.innerHTML = '';
  });

  it('announces itself and binds once', async () => {
    const add = vi.spyOn(document, 'addEventListener');
    mod.bindNowoUiTabsOverflow();
    expect(add).not.toHaveBeenCalledWith('click', expect.anything());
    add.mockRestore();
  });

  describe('edge visibility', () => {
    it('shows only the end button at the start, and marks the root', () => {
      const { root, start, end } = mount();
      mod.adopt(root);
      expect(start.hidden).toBe(true);
      expect(end.hidden).toBe(false);
      expect(root.hasAttribute(mod.MORE_END)).toBe(true);
      expect(root.hasAttribute(mod.MORE_START)).toBe(false);
      expect(root.hasAttribute(mod.READY)).toBe(true);
    });

    it('shows both in the middle and only the start one at the end', () => {
      const { root, strip, start, end } = mount(MARKUP(0), wide(0));
      mod.adopt(root);
      strip.scrollLeft = 200;
      mod.sync(root);
      expect([start.hidden, end.hidden]).toEqual([false, false]);
      strip.scrollLeft = 500;
      mod.sync(root);
      expect([start.hidden, end.hidden]).toEqual([false, true]);
    });

    it('shows no button when the tabs fit', () => {
      const { root, start, end } = mount(MARKUP(0, 2), { ...wide(), scrollWidth: 200, items: [[0, 100], [100, 100]] });
      mod.adopt(root);
      expect([start.hidden, end.hidden]).toEqual([true, true]);
      expect(mod.edges(root.querySelector('nav')!)).toEqual({ start: false, end: false });
    });

    it('mirrors the sides in right-to-left text', () => {
      const { root, strip, start, end } = mount(MARKUP(0), wide(0, true));
      mod.adopt(root);
      expect([start.hidden, end.hidden]).toEqual([true, false]);
      strip.scrollLeft = -500;
      mod.sync(root);
      expect([start.hidden, end.hidden]).toEqual([false, true]);
      expect(mod.sign(strip, 'end')).toBe(-1);
      expect(mod.sign(strip, 'start')).toBe(1);
    });

    it('reads the computed direction when no dir attribute is set', () => {
      const { strip } = mount();
      const spy = vi.spyOn(window, 'getComputedStyle').mockReturnValue({ direction: 'rtl' } as CSSStyleDeclaration);
      expect(mod.isRtl(strip)).toBe(true);
      spy.mockRestore();
      expect(mod.isRtl(strip)).toBe(false);
    });

    it('syncs a root without a strip to no hidden side', () => {
      document.body.innerHTML = '<div data-nowo-ui-tabs-overflow></div>';
      const root = document.querySelector<HTMLElement>('[data-nowo-ui-tabs-overflow]')!;
      expect(mod.sync(root)).toEqual({ start: false, end: false });
      mod.adopt(root);
      expect(mod.page(root, 'end')).toBe(0);
    });

    it('re-syncs on scroll, once per frame', () => {
      const { root, strip, start } = mount();
      mod.adopt(root);
      strip.scrollLeft = 200;
      strip.dispatchEvent(new Event('scroll'));
      strip.dispatchEvent(new Event('scroll'));
      expect(start.hidden).toBe(true);
      frames.run(16);
      expect(start.hidden).toBe(false);
      document.body.dispatchEvent(new Event('scroll'));
      const orphan = document.createElement('nav');
      orphan.setAttribute('data-nowo-ui-tabs-overflow-strip', '');
      document.body.appendChild(orphan);
      orphan.dispatchEvent(new Event('scroll'));
      expect(frames.queue.size).toBe(0);
    });

    it('skips roots that left the document before the frame', () => {
      const { root, strip, start } = mount();
      mod.adopt(root);
      strip.scrollLeft = 200;
      mod.schedule(root);
      root.remove();
      frames.run(16);
      expect(start.hidden).toBe(true);
    });

    it('re-syncs on resize and unobserves strips that left', () => {
      const { root, strip, end } = mount();
      mod.adopt(root);
      expect(observed).toContain(strip);
      expect(observed.length).toBe(9);
      Object.defineProperty(strip, 'clientWidth', { configurable: true, get: () => 800 });
      resizeCallback!([{ target: strip } as unknown as ResizeObserverEntry], {} as ResizeObserver);
      frames.run(16);
      expect(end.hidden).toBe(true);
      const gone = document.createElement('nav');
      resizeCallback!([{ target: gone } as unknown as ResizeObserverEntry], {} as ResizeObserver);
      expect(unobserved).toContain(gone);
    });

    it('adopts roots added later (Turbo, morphs) and nested in added nodes', async () => {
      document.body.innerHTML = '<main id="host"></main>';
      const host = document.getElementById('host')!;
      const wrapper = document.createElement('section');
      wrapper.innerHTML = MARKUP();
      layout(wrapper.querySelector<HTMLElement>('[data-nowo-ui-tabs-overflow]')!, wide());
      host.appendChild(wrapper);
      await new Promise((r) => setTimeout(r, 0));
      const root = wrapper.querySelector<HTMLElement>('[data-nowo-ui-tabs-overflow]')!;
      expect(root.hasAttribute(mod.READY)).toBe(true);
      // A tab re-rendered inside an adopted root re-syncs it.
      const strip = root.querySelector('nav')!;
      strip.appendChild(document.createElement('a'));
      strip.appendChild(document.createTextNode('x'));
      await new Promise((r) => setTimeout(r, 0));
      expect(root.hasAttribute(mod.READY)).toBe(true);
      mod.adoptAll(root);
    });

    it('churn elsewhere on the page never syncs a row; churn inside one syncs it once, on the next frame', async () => {
      const tick = (): Promise<void> => new Promise((r) => setTimeout(r, 0));
      const { root, strip } = mount();
      mod.adopt(root);
      // Let the records of the mount itself (the row was added) run first.
      await tick();
      frames.run(8);
      const toggles = vi.spyOn(root, 'toggleAttribute');
      for (let i = 0; i < 5; i++) {
        const div = document.createElement('div');
        div.innerHTML = '<p>noise</p>';
        document.body.appendChild(div);
      }
      await tick();
      frames.run(16);
      expect(toggles).not.toHaveBeenCalled();
      strip.querySelector('a')!.firstChild!.nodeValue = 'A';
      strip.querySelectorAll('a')[1].firstChild!.nodeValue = 'B';
      strip.appendChild(document.createElement('span'));
      await tick();
      expect(toggles).not.toHaveBeenCalled();
      frames.run(32);
      // One sync: the start and end markers, then ready.
      expect(toggles).toHaveBeenCalledTimes(3);
      toggles.mockRestore();
    });

    it('observes tabs added later, re-syncs on a relabelled tab or a button hidden by a morph, and releases removed rows', async () => {
      const tick = (): Promise<void> => new Promise((r) => setTimeout(r, 0));
      const { root, strip, end } = mount();
      mod.adopt(root);
      expect(observed.length).toBe(9);
      const added = document.createElement('a');
      added.className = 'nowo-ui-tabs__item';
      strip.appendChild(added);
      await tick();
      expect(observed).toContain(added);
      expect(observed.length).toBe(10);
      // A morph writes the server's `hidden` back on a button while tabs are still hidden on its side.
      end.hidden = true;
      await tick();
      frames.run(16);
      expect(end.hidden).toBe(false);
      // A relabelled tab (text node change) re-measures the row.
      Object.defineProperty(strip, 'scrollWidth', { configurable: true, get: () => 300 });
      strip.querySelector('a')!.firstChild!.nodeValue = 'Renamed';
      await tick();
      frames.run(32);
      expect(end.hidden).toBe(true);
      // Removed (with a hover scroll running): released, observed again when put back.
      Object.defineProperty(strip, 'scrollWidth', { configurable: true, get: () => 800 });
      mod.sync(root);
      const now = vi.spyOn(performance, 'now').mockReturnValue(0);
      mod.startHover(end);
      const host = root.parentElement!;
      root.remove();
      await tick();
      expect(unobserved).toContain(strip);
      expect(unobserved).toContain(added);
      expect(mod.isHovering(end)).toBe(false);
      observed.length = 0;
      host.appendChild(root);
      await tick();
      expect(observed).toContain(strip);
      // A row still in the document is not released.
      mod.release(root);
      expect(root.hasAttribute(mod.READY)).toBe(true);
      now.mockRestore();
    });
  });

  describe('click paging', () => {
    it('pages one visible width toward the side, smoothly', () => {
      const { root, end, start, scrollBy, strip } = mount();
      mod.adopt(root);
      end.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
      expect(scrollBy).toHaveBeenLastCalledWith({ left: 255, behavior: 'smooth' });
      expect(strip.scrollLeft).toBe(255);
      frames.run(16);
      expect(start.hidden).toBe(false);
      start.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
      expect(scrollBy).toHaveBeenLastCalledWith({ left: -255, behavior: 'smooth' });
    });

    it('jumps under reduced motion', () => {
      setMotion(true);
      const { root, end, scrollBy } = mount();
      mod.adopt(root);
      end.click();
      expect(scrollBy).toHaveBeenLastCalledWith({ left: 255, behavior: 'auto' });
    });

    it('honours data-motion on <html> over the media query', () => {
      setMotion(true);
      document.documentElement.setAttribute('data-motion', 'full');
      expect(mod.reducedMotion()).toBe(false);
      document.documentElement.setAttribute('data-motion', 'reduce');
      setMotion(false);
      expect(mod.reducedMotion()).toBe(true);
      document.documentElement.removeAttribute('data-motion');
      vi.stubGlobal('matchMedia', undefined);
      expect(mod.reducedMotion()).toBe(false);
    });

    it('falls back to scrollLeft without scrollBy, and stops at the end', () => {
      const { root, strip, end } = mount();
      (strip as unknown as { scrollBy: unknown }).scrollBy = undefined;
      mod.adopt(root);
      end.click();
      end.click();
      frames.run(16);
      expect(strip.scrollLeft).toBe(500);
      expect(end.hidden).toBe(true);
    });

    it('ignores clicks elsewhere and buttons with a bad side', () => {
      const { root, strip } = mount();
      mod.adopt(root);
      document.body.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      root.querySelector('nav a')!.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
      const odd = document.createElement('button');
      odd.setAttribute('data-nowo-ui-tabs-overflow-button', 'middle');
      root.appendChild(odd);
      odd.click();
      const text = document.createTextNode('t');
      root.appendChild(text);
      text.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      expect(strip.scrollLeft).toBe(0);
      expect(mod.startHover(odd)).toBe(false);
    });
  });

  describe('hover: continuous scroll', () => {
    const enter = (el: Element, pointerType = 'mouse', movementX = 2, movementY = 0): void => {
      const event = new Event('pointermove', { bubbles: true }) as PointerEvent;
      Object.defineProperty(event, 'pointerType', { value: pointerType });
      Object.defineProperty(event, 'movementX', { value: movementX });
      Object.defineProperty(event, 'movementY', { value: movementY });
      el.dispatchEvent(event);
    };

    it('scrolls toward the side while hovered and stops on leave', () => {
      const now = vi.spyOn(performance, 'now').mockReturnValue(0);
      const { root, strip, end } = mount();
      mod.adopt(root);
      enter(end);
      expect(mod.isHovering(end)).toBe(true);
      frames.run(16);
      expect(strip.scrollLeft).toBeCloseTo(16 * mod.HOVER_SPEED, 5);
      frames.run(1000); // a long frame is capped at 64 ms
      expect(strip.scrollLeft).toBeCloseTo((16 + 64) * mod.HOVER_SPEED, 5);
      end.dispatchEvent(new Event('pointerleave'));
      expect(mod.isHovering(end)).toBe(false);
      const before = strip.scrollLeft;
      frames.run(2000);
      expect(strip.scrollLeft).toBe(before);
      now.mockRestore();
    });

    it('stops at the end and hides the button', () => {
      vi.spyOn(performance, 'now').mockReturnValue(0);
      const { root, strip, end } = mount(MARKUP(-1), wide(495));
      mod.adopt(root);
      enter(end);
      frames.run(64);
      expect(strip.scrollLeft).toBe(500);
      expect(mod.isHovering(end)).toBe(false);
      expect(end.hidden).toBe(true);
      expect(frames.queue.size).toBe(0);
    });

    it('stops when the side is already at its end or the button left', () => {
      vi.spyOn(performance, 'now').mockReturnValue(0);
      const { root, strip, start, end } = mount();
      mod.adopt(root);
      start.hidden = false;
      enter(start);
      frames.run(16);
      expect(mod.isHovering(start)).toBe(false);
      expect(start.hidden).toBe(true);
      enter(end);
      root.remove();
      frames.run(16);
      expect(mod.isHovering(end)).toBe(false);
      expect(strip.scrollLeft).toBe(0);
      mod.hoverStep(end, 0);
    });

    it('stops when the strip is gone', () => {
      vi.spyOn(performance, 'now').mockReturnValue(0);
      const { root, strip, end } = mount();
      mod.adopt(root);
      enter(end);
      strip.remove();
      frames.run(16);
      expect(mod.isHovering(end)).toBe(false);
    });

    it('ignores touch and pen, reduced motion, a second enter, and other elements', () => {
      const { root, end } = mount();
      mod.adopt(root);
      enter(end, 'touch');
      enter(end, 'pen');
      // A synthetic move (no movement: the button reappeared under a resting pointer) does not start it.
      enter(end, 'mouse', 0, 0);
      expect(mod.isHovering(end)).toBe(false);
      enter(end, 'mouse', 0, 1);
      expect(mod.isHovering(end)).toBe(true);
      mod.stopHover(end);
      enter(root.querySelector('nav a')!);
      enter(document.body);
      document.body.dispatchEvent(new Event('pointerleave'));
      expect(frames.queue.size).toBe(0);
      setMotion(true);
      enter(end);
      expect(mod.isHovering(end)).toBe(false);
      setMotion(false);
      enter(end);
      expect(mod.startHover(end)).toBe(false);
      expect(mod.startHover(document.createElement('button'))).toBe(false);
    });

    it('a movement over the chevron icon inside the button starts the hover; leaving the icon for the button does not stop it', () => {
      const { root, end } = mount();
      mod.adopt(root);
      end.innerHTML = '<svg class="nowo-ui-tabs-overflow__chevron"><path d="M0 0"/></svg>';
      const icon = end.querySelector('svg')!;
      enter(icon);
      expect(mod.isHovering(end)).toBe(true);
      icon.dispatchEvent(new Event('pointerleave', { bubbles: true }));
      expect(mod.isHovering(end)).toBe(true);
      icon.dispatchEvent(new Event('pointerdown', { bubbles: true }));
      expect(mod.isHovering(end)).toBe(false);
      enter(icon);
      end.dispatchEvent(new Event('pointerleave', { bubbles: true }));
      expect(mod.isHovering(end)).toBe(false);
    });

    it('a press stops the hover scroll and pages', () => {
      const { root, end, scrollBy } = mount();
      mod.adopt(root);
      enter(end);
      end.dispatchEvent(new Event('pointerdown'));
      expect(mod.isHovering(end)).toBe(false);
      enter(end);
      end.click();
      expect(mod.isHovering(end)).toBe(false);
      expect(scrollBy).toHaveBeenCalled();
    });

    it('turbo:before-cache and pagehide stop every hover scroll', () => {
      const { root, end } = mount();
      mod.adopt(root);
      enter(end);
      document.dispatchEvent(new Event('turbo:before-cache'));
      expect(mod.isHovering(end)).toBe(false);
      enter(end);
      window.dispatchEvent(new Event('pagehide'));
      expect(mod.isHovering(end)).toBe(false);
      mod.stopHover(end);
    });

    it('a window blur or a hidden page stops every hover scroll; a visible page does not', () => {
      const { root, end } = mount();
      mod.adopt(root);
      enter(end);
      window.dispatchEvent(new Event('blur'));
      expect(mod.isHovering(end)).toBe(false);
      enter(end);
      const hidden = vi.spyOn(document, 'hidden', 'get').mockReturnValue(false);
      document.dispatchEvent(new Event('visibilitychange'));
      expect(mod.isHovering(end)).toBe(true);
      hidden.mockReturnValue(true);
      document.dispatchEvent(new Event('visibilitychange'));
      expect(mod.isHovering(end)).toBe(false);
      hidden.mockRestore();
    });
  });

  describe('focus and current tab into view', () => {
    it('scrolls the current tab into view on load, without motion, clear of the buttons', () => {
      const { root, scrollBy, strip } = mount(MARKUP(6), wide());
      mod.adopt(root);
      // Tab 6 spans 600–700; the strip is 300 wide with a 40px end button: 700 - 260 = 440.
      expect(scrollBy).toHaveBeenCalledWith({ left: 440, behavior: 'auto' });
      expect(strip.scrollLeft).toBe(440);
      mod.adopt(root);
      expect(scrollBy).toHaveBeenCalledTimes(1);
    });

    it('does not scroll when the current tab is visible or there is none', () => {
      const { root, scrollBy } = mount(MARKUP(1), wide());
      mod.adopt(root);
      expect(scrollBy).not.toHaveBeenCalled();
      const other = mount(MARKUP(-1), wide());
      mod.adopt(other.root);
      expect(other.scrollBy).not.toHaveBeenCalled();
    });

    it('scrolls a focused hidden tab into view on the next frame, instantly (WebKit cancels a smooth one)', () => {
      const { root, strip, scrollBy } = mount();
      mod.adopt(root);
      const tabs = root.querySelectorAll<HTMLElement>('nav a');
      tabs[4].focus();
      expect(scrollBy).not.toHaveBeenCalled();
      frames.run(16);
      expect(scrollBy).toHaveBeenLastCalledWith({ left: 240, behavior: 'auto' });
      frames.run(32);
      // Now 240: tab 1 (100–200) is under the start button (240 + 40): back to 100 - 40.
      tabs[1].focus();
      frames.run(48);
      expect(scrollBy).toHaveBeenLastCalledWith({ left: -180, behavior: 'auto' });
      expect(strip.scrollLeft).toBe(60);
    });

    it('skips the reveal when the focus moved on or the row left before the frame', () => {
      const { root, scrollBy } = mount();
      mod.adopt(root);
      const tabs = root.querySelectorAll<HTMLElement>('nav a');
      tabs[4].focus();
      tabs[4].blur();
      frames.run(16);
      tabs[5].focus();
      root.remove();
      frames.run(32);
      expect(scrollBy).not.toHaveBeenCalled();
    });

    it('stops clear of the edge fade when it is wider than the button', () => {
      const { root, scrollBy } = mount();
      mod.adopt(root);
      const style = window.getComputedStyle(root);
      vi.spyOn(window, 'getComputedStyle').mockReturnValue({ direction: 'ltr', getPropertyValue: (name: string) => ('--nowo-tabs-fade-size' === name ? '60px' : '') } as unknown as CSSStyleDeclaration);
      expect(mod.fadeSize(root)).toBe(60);
      // Tab 4 (400–500); the end side shows its 40px button but the 60px fade is wider: 500 - (300 - 60).
      root.querySelectorAll<HTMLElement>('nav a')[4].focus();
      frames.run(16);
      expect(scrollBy).toHaveBeenLastCalledWith({ left: 260, behavior: 'auto' });
      vi.mocked(window.getComputedStyle).mockReturnValue(style);
      expect(mod.fadeSize(root)).toBe(0);
      vi.mocked(window.getComputedStyle).mockRestore();
    });

    it('a tab wider than the space aligns its start', () => {
      const { root, scrollBy } = mount(MARKUP(-1, 2), { ...wide(), scrollWidth: 900, items: [[0, 100], [100, 800]] });
      mod.adopt(root);
      root.querySelectorAll<HTMLElement>('nav a')[1].focus();
      frames.run(16);
      expect(scrollBy).toHaveBeenLastCalledWith({ left: 100, behavior: 'auto' });
    });

    it('reveals in right-to-left text', () => {
      const { root, scrollBy } = mount(MARKUP(6), wide(0, true));
      mod.adopt(root);
      // RTL: tab 6 sits at content x 100, physical -400; the end button (40) is on the left: -400 - 40.
      expect(scrollBy).toHaveBeenCalledWith({ left: -440, behavior: 'auto' });
      // Tab 0: content x 700 → physical 640–740; the start button is now shown on the right: min(740 - 260, 640 - 40).
      root.querySelectorAll<HTMLElement>('nav a')[0].focus();
      frames.run(16);
      expect(scrollBy).toHaveBeenLastCalledWith({ left: 480, behavior: 'auto' });
    });

    it('ignores focus outside a strip', () => {
      const { root, scrollBy } = mount();
      mod.adopt(root);
      const outside = document.createElement('button');
      document.body.appendChild(outside);
      outside.focus();
      root.querySelector<HTMLElement>('[data-nowo-ui-tabs-overflow-button="end"]')!.focus();
      const loose = document.createElement('nav');
      loose.setAttribute('data-nowo-ui-tabs-overflow-strip', '');
      loose.innerHTML = '<a href="#">x</a>';
      document.body.appendChild(loose);
      loose.querySelector('a')!.focus();
      document.dispatchEvent(new FocusEvent('focusin'));
      expect(scrollBy).not.toHaveBeenCalled();
    });

    it('a focused button that hides gives the focus to the edge tab', () => {
      const { root, strip, end, start } = mount();
      mod.adopt(root);
      end.focus();
      strip.scrollLeft = 500;
      mod.sync(root);
      expect(end.hidden).toBe(true);
      expect(document.activeElement).toBe(root.querySelectorAll('nav a')[7]);
      start.focus();
      strip.scrollLeft = 0;
      mod.sync(root);
      expect(document.activeElement).toBe(root.querySelectorAll('nav a')[0]);
    });

    it('lists only element tabs of the strip', () => {
      const { strip } = mount();
      strip.appendChild(document.createElement('span'));
      expect(mod.itemsOf(strip).length).toBe(8);
      expect(mod.reveal(strip.parentElement!, strip, strip.querySelector('a')!, false)).toBe(0);
    });
  });
});
