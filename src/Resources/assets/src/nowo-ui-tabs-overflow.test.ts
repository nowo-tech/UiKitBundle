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
  const range = (): number => Math.max(0, l.scrollWidth + (Number.parseFloat(strip.style.getPropertyValue('--nowo-ui-tabs-overflow-tail')) || 0) - l.clientWidth);
  // The runtime's tail (a custom property on the strip) widens the scrollable content.
  const tail = (): number => Number.parseFloat(strip.style.getPropertyValue('--nowo-ui-tabs-overflow-tail')) || 0;
  Object.defineProperty(strip, 'scrollWidth', { configurable: true, get: () => l.scrollWidth + tail() });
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
    it('pages by whole tabs toward the side, smoothly', () => {
      const { root, end, start, scrollBy, strip } = mount();
      mod.adopt(root);
      // Tab 2 (200–300) is the first one cut by the end button (260): it becomes the first visible, after the 40px start button.
      end.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
      expect(scrollBy).toHaveBeenLastCalledWith({ left: 160, behavior: 'smooth' });
      expect(strip.scrollLeft).toBe(160);
      frames.run(16);
      expect(start.hidden).toBe(false);
      // Tab 1 (now -60 … 40) is the last one hidden at the start: it becomes the last visible, before the end button.
      start.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
      expect(scrollBy).toHaveBeenLastCalledWith({ left: -220, behavior: 'smooth' });
    });

    it('2.83: paging to the end leaves a tail, so the first visible tab starts after the start chevron', () => {
      const { root, strip, end } = mount(MARKUP(-1), wide(0));
      mod.adopt(root);
      strip.scrollLeft = 400;
      mod.sync(root);
      // Tab 6 is the first one cut at the end; moving it to the chevron needs 160 but only 100 is left: 60px of tail.
      end.click();
      expect(strip.style.getPropertyValue(mod.TAIL)).toBe('60px');
      expect(strip.hasAttribute(mod.TAIL_ATTR)).toBe(true);
      expect(strip.scrollLeft).toBe(560);
      const tabs = [...root.querySelectorAll<HTMLElement>('nav a')];
      const clear = 40;
      const first = tabs.find((tab) => tab.getBoundingClientRect().right > clear)!;
      expect(first).toBe(tabs[6]);
      expect(first.getBoundingClientRect().left).toBeGreaterThanOrEqual(clear);
    });

    it('2.83: the tail takes the row gap back; a gap that is not a length (normal) counts as none', () => {
      const gapOf = (columnGap: string): string => {
        const { root, strip, end } = mount(MARKUP(-1), wide(0));
        mod.adopt(root);
        strip.scrollLeft = 400;
        mod.sync(root);
        const spy = vi.spyOn(window, 'getComputedStyle').mockReturnValue({ direction: 'ltr', columnGap, getPropertyValue: () => '' } as unknown as CSSStyleDeclaration);
        end.click();
        spy.mockRestore();
        return strip.style.getPropertyValue('--nowo-ui-tabs-overflow-tail-gap');
      };
      expect(gapOf('4px')).toBe('4px');
      expect(gapOf('normal')).toBe('0px');
    });

    it('2.83: a hover scroll in progress keeps the snap off after a focus reveal', () => {
      const { root, strip, end } = mount();
      mod.adopt(root);
      expect(mod.startHover(end)).toBe(true);
      mod.revealAligned(root, strip, root.querySelectorAll<HTMLElement>('nav a')[1]);
      expect(strip.hasAttribute(mod.SCROLLING)).toBe(true);
      mod.stopHover(end);
      expect(strip.hasAttribute(mod.SCROLLING)).toBe(false);
      mod.revealAligned(root, strip, root.querySelectorAll<HTMLElement>('nav a')[1]);
      expect(strip.hasAttribute(mod.SCROLLING)).toBe(false);
    });

    it('pages one visible width when no tab can move the row', () => {
      const { root, end, scrollBy } = mount(MARKUP(0, 1), { ...wide(), scrollWidth: 800, items: [[0, 800]] });
      mod.adopt(root);
      end.click();
      expect(scrollBy).toHaveBeenLastCalledWith({ left: 255, behavior: 'smooth' });
    });

    it('pages one visible width toward the start when no hidden tab fits before the end chevron', () => {
      const { root, strip, start, scrollBy } = mount(MARKUP(0, 1), { ...wide(300), scrollWidth: 800, items: [[0, 800]] });
      mod.adopt(root);
      strip.scrollLeft = 300;
      mod.sync(root);
      start.click();
      expect(scrollBy).toHaveBeenLastCalledWith({ left: -255, behavior: 'smooth' });
    });

    it('pages by whole tabs in right-to-left text', () => {
      const { root, end, start, scrollBy } = mount(MARKUP(0), wide(0, true));
      mod.adopt(root);
      end.click();
      expect(scrollBy).toHaveBeenLastCalledWith({ left: -160, behavior: 'smooth' });
      frames.run(16);
      start.click();
      expect(scrollBy).toHaveBeenLastCalledWith({ left: 220, behavior: 'smooth' });
    });

    it('jumps under reduced motion', () => {
      setMotion(true);
      const { root, end, scrollBy } = mount();
      mod.adopt(root);
      end.click();
      expect(scrollBy).toHaveBeenLastCalledWith({ left: 160, behavior: 'auto' });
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
      end.click();
      frames.run(16);
      // The third page needs 200 with 140 left: 60px of tail, so the row ends on a whole tab (2.83).
      expect(strip.scrollLeft).toBe(560);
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
      // 2.83: the snap is off while the row scrolls continuously, and back on afterwards.
      expect(root.querySelector('nav')!.hasAttribute(mod.SCROLLING)).toBe(true);
      mod.stopHover(end);
      expect(root.querySelector('nav')!.hasAttribute(mod.SCROLLING)).toBe(false);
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
      // 2.83: tab 4 (400–500) was left half under the start button at 440: the row moves on to start at tab 5 (500).
      expect(scrollBy).toHaveBeenLastCalledWith({ left: 20, behavior: 'auto' });
      expect(strip.scrollLeft).toBe(460);
      mod.adopt(root);
      expect(scrollBy).toHaveBeenCalledTimes(2);
    });

    it('2.83: aligns to a tab boundary: forward, back, or not at all', () => {
      const { root, strip, scrollBy } = mount(MARKUP(-1), wide());
      mod.adopt(root);
      const tabs = root.querySelectorAll<HTMLElement>('nav a');
      const at = (left: number): void => {
        strip.scrollLeft = left;
        mod.sync(root);
        scrollBy.mockClear();
      };
      // Nothing hidden at the start: nothing to cut.
      expect(mod.alignToTab(root, strip)).toBe(0);
      // Tab 3 starts exactly after the 40px button: no tab is cut.
      at(260);
      expect(mod.alignToTab(root, strip)).toBe(0);
      // Tab 2 is cut (-40 … 60): the next tab (3) moves to the button's edge.
      at(240);
      expect(mod.alignToTab(root, strip)).toBe(20);
      expect(strip.scrollLeft).toBe(260);
      // The tab to keep is the cut one: forward would hide it, so the row goes back to start it after the button.
      at(240);
      expect(mod.alignToTab(root, strip, tabs[2])).toBe(-80);
      expect(strip.scrollLeft).toBe(160);
      // At the end of the row the cut tab (5) cannot go forward: back, while the kept tab still clears the end.
      at(500);
      expect(mod.alignToTab(root, strip, tabs[5])).toBe(-40);
      // The kept tab (7) is clear of the start side but the row has no room to go forward: only the tab shown on load
      // (`allowTail`) leaves a tail; a focus reveal leaves the row as it is.
      at(500);
      expect(mod.alignToTab(root, strip, tabs[7])).toBe(0);
      expect(mod.alignToTab(root, strip, tabs[7], true)).toBe(60);
      expect(strip.style.getPropertyValue(mod.TAIL)).toBe('60px');
      expect(strip.hasAttribute(mod.TAIL_ATTR)).toBe(true);
      // A kept tab that would end under the end button blocks the way back (and a missing room as wide as the row).
      const wideTabs = mount(MARKUP(-1, 3), { ...wide(), scrollWidth: 1500, items: [[0, 500], [500, 500], [1000, 500]] });
      mod.adopt(wideTabs.root);
      wideTabs.strip.scrollLeft = 1200;
      mod.sync(wideTabs.root);
      expect(mod.alignToTab(wideTabs.root, wideTabs.strip, wideTabs.root.querySelectorAll<HTMLElement>('nav a')[2], true)).toBe(0);
      // Without the start side covered (no buttons, no fade) nothing is cut.
      root.querySelectorAll<HTMLElement>('[data-nowo-ui-tabs-overflow-button]').forEach((b) => (b.hidden = true));
      expect(mod.alignToTab(root, strip)).toBe(0);
    });

    it('2.83: with the last tab current, the first visible tab starts after the start chevron (a tail makes the room)', () => {
      const l = wide();
      const { root, strip, start } = mount(MARKUP(7), l);
      mod.adopt(root);
      expect(strip.style.getPropertyValue(mod.TAIL)).toBe('60px');
      expect(start.hidden).toBe(false);
      const tabs = [...root.querySelectorAll<HTMLElement>('nav a')];
      const clear = start.getBoundingClientRect().width;
      const visible = tabs.filter((tab) => tab.getBoundingClientRect().right > clear && tab.getBoundingClientRect().left < 300);
      expect(visible[0].getBoundingClientRect().left).toBeGreaterThanOrEqual(clear);
      expect(visible[visible.length - 1]).toBe(tabs[7]);
      // The row fits again (a wider screen): the tail goes, so it never makes a fitting row scroll.
      l.scrollWidth = 300;
      mod.sync(root);
      expect(strip.style.getPropertyValue(mod.TAIL)).toBe('');
      expect(strip.hasAttribute(mod.TAIL_ATTR)).toBe(false);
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
      expect(scrollBy).toHaveBeenCalledWith({ left: 240, behavior: 'auto' });
      // 2.83: tab 2 was left half under the start button: on to tab 3 starting after it (the focused tab stays clear).
      expect(scrollBy).toHaveBeenLastCalledWith({ left: 20, behavior: 'auto' });
      frames.run(32);
      // Now 260: tab 1 (100–200) is under the start button (260 + 40): back to 100 - 40.
      tabs[1].focus();
      frames.run(48);
      expect(scrollBy).toHaveBeenCalledWith({ left: -200, behavior: 'auto' });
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
      expect(scrollBy).toHaveBeenCalledWith({ left: 260, behavior: 'auto' });
      vi.mocked(window.getComputedStyle).mockReturnValue(style);
      expect(mod.fadeSize(root)).toBe(0);
      vi.mocked(window.getComputedStyle).mockRestore();
    });

    it('2.83: the next tab that starts clear of the fade moves to its edge, even when the one after the cut also starts inside it', () => {
      const { root, strip } = mount(MARKUP(-1), wide());
      mod.adopt(root);
      vi.spyOn(window, 'getComputedStyle').mockReturnValue({ direction: 'ltr', getPropertyValue: (name: string) => ('--nowo-tabs-fade-size' === name ? '60px' : '') } as unknown as CSSStyleDeclaration);
      strip.scrollLeft = 250;
      mod.sync(root);
      // Tab 2 (-50 … 50) is cut by the 60px fade and tab 3 starts at 50, still inside it: tab 4 (150) moves to 60.
      expect(mod.alignToTab(root, strip)).toBe(90);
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
      // 2.83: then 20 more, to start at a whole tab (as in left-to-right text): the row rests at -460.
      expect(scrollBy).toHaveBeenLastCalledWith({ left: -20, behavior: 'auto' });
      // Tab 0: content x 700 → physical 660–760; the start button is now shown on the right: min(760 - 260, 660 - 40).
      root.querySelectorAll<HTMLElement>('nav a')[0].focus();
      frames.run(16);
      expect(scrollBy).toHaveBeenCalledWith({ left: 500, behavior: 'auto' });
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

  describe('2.84.1: the tail never outgrows the row', () => {
    /** Three tabs of 107px in a 300px strip: the row is 21px too wide (Beacon's measured case, scaled). */
    const slightly = (): Layout => ({ scrollWidth: 321, clientWidth: 300, scrollLeft: 0, items: [[0, 107], [107, 107], [214, 107]], buttonWidth: 40 });
    const visibleTabs = (root: HTMLElement, clear: number): HTMLElement[] =>
      [...root.querySelectorAll<HTMLElement>('nav a')].filter((tab) => tab.getBoundingClientRect().right > clear && tab.getBoundingClientRect().left < 300);

    it('a row a few px too wide gets no tail: every tab but the one cut stays visible', () => {
      const { root, strip, start, end } = mount(MARKUP(2, 3), slightly());
      mod.adopt(root);
      // Aligning tab 1 to the chevron would need a 46px tail, more than the row's 21px overflow: none is set.
      expect(strip.style.getPropertyValue(mod.TAIL)).toBe('');
      expect(strip.hasAttribute(mod.TAIL_ATTR)).toBe(false);
      expect(strip.scrollLeft).toBe(21);
      expect(start.hidden).toBe(false);
      expect(end.hidden).toBe(true);
      const tabs = [...root.querySelectorAll<HTMLElement>('nav a')];
      // Only tab 0 is (partly) under the chevron; tabs 1 and 2 are whole, never the chevron with empty room after it.
      expect(visibleTabs(root, 40)).toEqual(tabs);
      expect(tabs[1].getBoundingClientRect().left).toBeGreaterThanOrEqual(40);
      expect(tabs[2].getBoundingClientRect().right).toBeLessThanOrEqual(300);
    });

    it('paging to the end of a row a few px too wide leaves no tail either', () => {
      const { root, strip, end } = mount(MARKUP(0, 3), slightly());
      mod.adopt(root);
      expect(end.hidden).toBe(false);
      end.click();
      expect(strip.style.getPropertyValue(mod.TAIL)).toBe('');
      expect(strip.scrollLeft).toBe(21);
    });

    it('repeated re-alignment and paging keep the same tail and position', () => {
      const { root, strip, end } = mount(MARKUP(7), wide());
      mod.adopt(root);
      expect(strip.style.getPropertyValue(mod.TAIL)).toBe('60px');
      const at = strip.scrollLeft;
      const current = root.querySelectorAll<HTMLElement>('nav a')[7];
      for (let i = 0; i < 5; i++) {
        mod.revealAligned(root, strip, current, true);
        mod.sync(root);
        end.hidden = false;
        end.click();
        frames.run(16 * (i + 1));
      }
      expect(strip.style.getPropertyValue(mod.TAIL)).toBe('60px');
      expect(strip.scrollLeft).toBe(at);
    });

    it('a snapshot restored with an old tail is set again, not added to', () => {
      const l = wide();
      const { root, strip } = mount(MARKUP(7), l);
      strip.style.setProperty(mod.TAIL, '200px');
      strip.setAttribute(mod.TAIL_ATTR, '');
      mod.adopt(root);
      expect(strip.style.getPropertyValue(mod.TAIL)).toBe('60px');
      expect(mod.naturalRange(strip)).toBe(500);
      // Same with an old tail the row can keep (not wider than its overflow).
      const again = mount(MARKUP(7), wide());
      again.strip.style.setProperty(mod.TAIL, '120px');
      again.strip.setAttribute(mod.TAIL_ATTR, '');
      mod.adopt(again.root);
      expect(again.strip.style.getPropertyValue(mod.TAIL)).toBe('60px');
    });

    it('a resize that shrinks the overflow below the tail drops it and clamps the position; a fitting row drops it too', () => {
      const l = wide();
      const { root, strip } = mount(MARKUP(7), l);
      mod.adopt(root);
      expect(strip.style.getPropertyValue(mod.TAIL)).toBe('60px');
      // Still overflowing by more than the tail: kept.
      l.scrollWidth = 500;
      resizeCallback!([{ target: strip } as unknown as ResizeObserverEntry], {} as ResizeObserver);
      frames.run(16);
      expect(strip.style.getPropertyValue(mod.TAIL)).toBe('60px');
      // Wider window: the tabs overflow by 30px only, less than the 60px tail.
      l.scrollWidth = 330;
      resizeCallback!([{ target: strip } as unknown as ResizeObserverEntry], {} as ResizeObserver);
      frames.run(32);
      expect(strip.style.getPropertyValue(mod.TAIL)).toBe('');
      expect(strip.hasAttribute(mod.TAIL_ATTR)).toBe(false);
      expect(strip.scrollLeft).toBe(30);
      expect(mod.trimTail(strip)).toBe(false);
    });

    it('clamps in right-to-left text, and leaves a position already inside the range', () => {
      const l = { ...wide(-560, true) };
      const { strip } = mount(MARKUP(-1), l);
      strip.style.setProperty(mod.TAIL, '60px');
      l.scrollWidth = 330;
      expect(mod.trimTail(strip)).toBe(true);
      expect(strip.scrollLeft).toBe(-30);
      const inside = mount(MARKUP(-1), wide(10));
      inside.strip.style.setProperty(mod.TAIL, '60px');
      Object.defineProperty(inside.strip, 'scrollWidth', { configurable: true, get: () => 330 + mod.tailOf(inside.strip) });
      expect(mod.trimTail(inside.strip)).toBe(true);
      expect(inside.strip.scrollLeft).toBe(10);
    });

    it('tailFor: none needed, capped by the overflow and by the row width', () => {
      const { strip } = mount(MARKUP(-1), wide());
      expect(mod.tailFor(strip, 400)).toBe(0);
      expect(mod.tailFor(strip, 560)).toBe(60);
      expect(mod.tailFor(strip, 1001)).toBeNull();
      const narrow = mount(MARKUP(-1), { ...wide(), scrollWidth: 1100, clientWidth: 300 });
      // 800px of overflow, but a tail as wide as the row is never set.
      expect(mod.tailFor(narrow.strip, 1100)).toBeNull();
    });
  });

  describe('2.84.1: chevron names', () => {
    const LABELLED = MARKUP().replace(
      /data-nowo-ui-tabs-overflow-button="(start|end)"/g,
      (_, side: string) =>
        `data-nowo-ui-tabs-overflow-button="${side}" data-nowo-ui-tabs-overflow-label-ltr="Scroll tabs ${'start' === side ? 'left' : 'right'}" data-nowo-ui-tabs-overflow-label-rtl="Scroll tabs ${'start' === side ? 'right' : 'left'}"`,
    );

    it('names the chevrons after the way they scroll, in either direction', () => {
      const { root, start, end } = mount(LABELLED);
      mod.adopt(root);
      expect(start.getAttribute('aria-label')).toBe('Scroll tabs left');
      expect(start.title).toBe('Scroll tabs left');
      expect(end.getAttribute('aria-label')).toBe('Scroll tabs right');
      const rtl = mount(LABELLED, wide(0, true));
      mod.adopt(rtl.root);
      expect(rtl.start.getAttribute('aria-label')).toBe('Scroll tabs right');
      expect(rtl.end.title).toBe('Scroll tabs left');
    });

    it('keeps the label of a button rendered without the names', () => {
      const { root, start } = mount();
      mod.labelButtons(root);
      expect(start.getAttribute('aria-label')).toBe('Previous tabs');
      expect(start.hasAttribute('title')).toBe(false);
    });
  });

  describe('2.88: tab-by-tab step and press-and-hold', () => {
    const STEP_MARKUP = (current = 0, count = 8): string => MARKUP(current, count).replace('data-nowo-ui-tabs-overflow="scroll_buttons"', 'data-nowo-ui-tabs-overflow="scroll_buttons" data-nowo-ui-tabs-overflow-step="tab"');

    /** A tab row in `tab` step mode; `moves: false` keeps the row still after scrollTo (a smooth scroll in flight). */
    function mountStep(l: Layout = wide(), moves = true, count = 8): ReturnType<typeof mount> & { scrollTo: ReturnType<typeof vi.fn> } {
      const mounted = mount(STEP_MARKUP(-1, count), l);
      const scrollTo = vi.fn((opts: ScrollToOptions) => {
        if (moves) {
          mounted.strip.scrollLeft = opts.left ?? 0;
        }
      });
      mounted.strip.scrollTo = scrollTo as unknown as typeof mounted.strip.scrollTo;
      mod.adopt(mounted.root);

      return { ...mounted, scrollTo };
    }

    const pointer = (el: Element, type: string, init: Partial<PointerEventInit> = {}): Event => {
      const event = new Event(type, { bubbles: true, cancelable: true });
      Object.entries({ button: 0, isPrimary: true, pointerId: 1, pointerType: 'mouse', ...init }).forEach(([key, value]) => Object.defineProperty(event, key, { value }));
      el.dispatchEvent(event);

      return event;
    };
    const key = (el: Element, type: 'keydown' | 'keyup', k: string, repeat = false): KeyboardEvent => {
      const event = new KeyboardEvent(type, { key: k, repeat, bubbles: true, cancelable: true });
      el.dispatchEvent(event);

      return event;
    };
    const click = (el: Element, detail = 1): void => {
      el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail }));
    };

    beforeEach(() => {
      vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
      vi.spyOn(performance, 'now').mockReturnValue(1000);
    });

    afterEach(() => {
      mod.stopAll();
      vi.runOnlyPendingTimers();
      vi.useRealTimers();
      vi.restoreAllMocks();
    });

    it('reads the step mode from the root', () => {
      const { root } = mountStep();
      expect(mod.stepMode(root)).toBe('tab');
      root.setAttribute(mod.STEP_ATTR, 'slide');
      expect(mod.stepMode(root)).toBe('page');
      root.removeAttribute(mod.STEP_ATTR);
      expect(mod.stepMode(root)).toBe('page');
    });

    it('each click reveals only the next cut tab, clear of the chevron, smoothly, resting on a tab start', () => {
      const { root, strip, end, start, scrollTo, scrollBy } = mountStep();
      // Tab 2 (200–300) is cut by the 40px end chevron (260): the row moves 60px, to tab 1 right after the start chevron.
      click(end);
      expect(scrollTo).toHaveBeenLastCalledWith({ left: 60, behavior: 'smooth' });
      const tabs = [...root.querySelectorAll<HTMLElement>('nav a')];
      expect(tabs[2].getBoundingClientRect().right).toBeLessThanOrEqual(260);
      expect(tabs[1].getBoundingClientRect().left).toBe(40);
      frames.run(16);
      expect(start.hidden).toBe(false);
      // One more tab per click (100px tabs), not a whole page.
      click(end);
      expect(scrollTo).toHaveBeenLastCalledWith({ left: 160, behavior: 'smooth' });
      expect(tabs[3].getBoundingClientRect().right).toBeLessThanOrEqual(260);
      // Back: the last tab cut under the start chevron (tab 1, -60 … 40) starts right after it.
      click(start);
      expect(scrollTo).toHaveBeenLastCalledWith({ left: 60, behavior: 'smooth' });
      expect(tabs[1].getBoundingClientRect().left).toBe(40);
      expect(scrollBy).not.toHaveBeenCalled();
      expect(strip.scrollLeft).toBe(60);
    });

    it('clamps to the end of the row and does nothing there', () => {
      const { root, strip, end, scrollTo } = mountStep(wide(460));
      strip.scrollLeft = 460;
      mod.sync(root);
      // Tab 7 is cut: the next tab start that clears it is beyond the range, so the row stops at its end.
      expect(mod.step(root, 'end')).toBe(40);
      expect(strip.scrollLeft).toBe(500);
      mod.sync(root);
      expect(end.hidden).toBe(true);
      scrollTo.mockClear();
      expect(mod.step(root, 'end')).toBe(0);
      expect(scrollTo).not.toHaveBeenCalled();
      strip.scrollLeft = 0;
      expect(mod.step(root, 'start')).toBe(0);
    });

    it('mirrors in right-to-left text', () => {
      const { root, strip, end, start, scrollTo } = mountStep(wide(0, true));
      click(end);
      expect(scrollTo).toHaveBeenLastCalledWith({ left: -60, behavior: 'smooth' });
      expect(strip.scrollLeft).toBe(-60);
      mod.sync(root);
      click(start);
      expect(scrollTo).toHaveBeenLastCalledWith({ left: 0, behavior: 'smooth' });
      expect(strip.scrollLeft).toBe(0);
    });

    it('jumps under reduced motion', () => {
      setMotion(true);
      const { end, scrollTo } = mountStep();
      click(end);
      expect(scrollTo).toHaveBeenLastCalledWith({ left: 60, behavior: 'auto' });
    });

    it('steps from the destination of a smooth step still in flight', () => {
      const now = vi.spyOn(performance, 'now').mockReturnValue(1000);
      const { root, scrollTo } = mountStep(wide(), false);
      mod.step(root, 'end');
      mod.step(root, 'end');
      expect(scrollTo.mock.calls.map(([o]) => (o as ScrollToOptions).left)).toEqual([60, 160]);
      // A destination that was never reached is forgotten after a while: the row steps from where it is.
      now.mockReturnValue(5000);
      mod.step(root, 'end');
      expect(scrollTo).toHaveBeenLastCalledWith({ left: 60, behavior: 'smooth' });
      // ... and as soon as the row stops moving (scrollend); a scrollend elsewhere changes nothing.
      now.mockReturnValue(5100);
      document.body.dispatchEvent(new Event('scrollend', { bubbles: true }));
      mod.step(root, 'end');
      expect(scrollTo).toHaveBeenLastCalledWith({ left: 160, behavior: 'smooth' });
      root.querySelector('nav')!.dispatchEvent(new Event('scrollend'));
      mod.step(root, 'end');
      expect(scrollTo).toHaveBeenLastCalledWith({ left: 60, behavior: 'smooth' });
    });

    it('nothing hidden on a side without chevrons or fades: no step', () => {
      const { root, scrollTo } = mountStep({ ...wide(), buttonWidth: 0 });
      expect(mod.step(root, 'start')).toBe(0);
      expect(scrollTo).not.toHaveBeenCalled();
    });

    it('sets the position directly where scrollTo is missing', () => {
      setMotion(true);
      const { root, strip } = mountStep();
      (strip as unknown as { scrollTo: unknown }).scrollTo = undefined;
      expect(mod.step(root, 'end')).toBe(60);
      expect(strip.scrollLeft).toBe(60);
    });

    it('pages when no tab can be measured or one tab is wider than the row', () => {
      const wideTab = mount(STEP_MARKUP(0, 1), { ...wide(), items: [[0, 800]] });
      mod.adopt(wideTab.root);
      expect(mod.advance(wideTab.root, 'end')).toBe(255);
      expect(wideTab.scrollBy).toHaveBeenLastCalledWith({ left: 255, behavior: 'smooth' });
      const empty = mount(STEP_MARKUP(0, 0), { ...wide(), items: [] });
      mod.adopt(empty.root);
      expect(mod.step(empty.root, 'end')).toBe(255);
      // A row with no strip does nothing.
      empty.strip.remove();
      expect(mod.step(empty.root, 'end')).toBe(0);
    });

    it('a wide cut tab shows its start', () => {
      // Tab 1 (100–500) does not fit between the chevrons (300 - 80): the row moves so it starts after the start chevron.
      const { root, scrollTo } = mountStep({ ...wide(), items: [[0, 100], [100, 400], [500, 100], [600, 100], [700, 100]] }, true, 5);
      mod.step(root, 'end');
      expect(scrollTo).toHaveBeenLastCalledWith({ left: 60, behavior: 'smooth' });
    });

    it('page rows keep paging', () => {
      const { root, end, scrollBy } = mount();
      mod.adopt(root);
      expect(mod.stepMode(root)).toBe('page');
      click(end);
      expect(scrollBy).toHaveBeenLastCalledWith({ left: 160, behavior: 'smooth' });
      expect(mod.startHold(end)).toBe(false);
      // Their Enter auto-repeat stays native.
      expect(key(end, 'keydown', 'Enter', true).defaultPrevented).toBe(false);
    });

    it('hover does not scroll tab rows (holding replaces it)', () => {
      const { end } = mountStep();
      expect(mod.startHover(end)).toBe(false);
    });

    it('a press steps at once, holding keeps stepping, and the release click is no extra step', () => {
      const now = vi.spyOn(performance, 'now').mockReturnValue(1000);
      const { end, strip, scrollTo } = mountStep();
      pointer(end, 'pointerdown');
      expect(mod.isHolding(end)).toBe(true);
      expect(scrollTo).toHaveBeenCalledTimes(1);
      vi.advanceTimersByTime(mod.HOLD_DELAY - 1);
      expect(scrollTo).toHaveBeenCalledTimes(1);
      vi.advanceTimersByTime(1);
      expect(scrollTo).toHaveBeenCalledTimes(2);
      vi.advanceTimersByTime(mod.HOLD_INTERVAL);
      expect(scrollTo).toHaveBeenCalledTimes(3);
      pointer(end, 'pointerup');
      expect(mod.isHolding(end)).toBe(false);
      click(end);
      vi.advanceTimersByTime(mod.HOLD_INTERVAL * 4);
      expect(scrollTo).toHaveBeenCalledTimes(3);
      // The swallow is used once: a later click (no press before it, e.g. assistive technology) steps.
      click(end);
      expect(scrollTo).toHaveBeenCalledTimes(4);
      // Back to the start of the row (and nothing in flight) for the next presses.
      strip.scrollLeft = 0;
      strip.dispatchEvent(new Event('scrollend', { bubbles: true }));
      // A touch tap whose click comes a few tasks later is still swallowed; one past the window is not.
      pointer(end, 'pointerdown', { pointerType: 'touch' });
      pointer(end, 'pointerup', { pointerType: 'touch' });
      now.mockReturnValue(1000 + mod.SWALLOW_WINDOW - 1);
      click(end);
      expect(scrollTo).toHaveBeenCalledTimes(5);
      pointer(end, 'pointerdown');
      pointer(end, 'pointerup');
      now.mockReturnValue(5000);
      click(end);
      expect(scrollTo).toHaveBeenCalledTimes(7);
    });

    it('a quick press is exactly one step', () => {
      const { end, scrollTo } = mountStep();
      pointer(end, 'pointerdown');
      vi.advanceTimersByTime(mod.HOLD_DELAY - 50);
      pointer(end, 'pointerup');
      click(end);
      vi.advanceTimersByTime(1000);
      expect(scrollTo).toHaveBeenCalledTimes(1);
    });

    it('a hold stops at the end of the row', () => {
      const { end, strip } = mountStep();
      pointer(end, 'pointerdown');
      vi.advanceTimersByTime(mod.HOLD_DELAY + mod.HOLD_INTERVAL * 10);
      expect(strip.scrollLeft).toBe(500);
      expect(mod.isHolding(end)).toBe(false);
      expect(vi.getTimerCount()).toBe(0);
    });

    it('cancel, a lost capture, leaving, focus loss, blur and a hidden page all end a hold', () => {
      const { root, end, scrollTo } = mountStep(wide(), false);
      (['pointercancel', 'lostpointercapture', 'pointerleave'] as const).forEach((type) => {
        pointer(end, 'pointerdown');
        pointer(end, type);
        expect(mod.isHolding(end)).toBe(false);
      });
      // The icon's own leave (pointer captured on the button) keeps the hold; the button's leave ends it (above).
      const icon = document.createElement('span');
      end.appendChild(icon);
      pointer(end, 'pointerdown');
      pointer(icon, 'pointerleave');
      expect(mod.isHolding(end)).toBe(true);
      pointer(icon, 'pointerup');
      expect(mod.isHolding(end)).toBe(false);
      pointer(end, 'pointerdown');
      end.dispatchEvent(new FocusEvent('focusout', { bubbles: true }));
      expect(mod.isHolding(end)).toBe(false);
      pointer(end, 'pointerdown');
      window.dispatchEvent(new Event('blur'));
      expect(mod.isHolding(end)).toBe(false);
      pointer(end, 'pointerdown');
      mod.release(root);
      expect(mod.isHolding(end)).toBe(true); // still connected: nothing to release
      root.remove();
      mod.release(root);
      expect(mod.isHolding(end)).toBe(false);
      // One step per press (the 7th finds the row at its end), none from a repeat.
      const presses = scrollTo.mock.calls.length;
      expect(presses).toBe(6);
      vi.advanceTimersByTime(2000);
      expect(scrollTo).toHaveBeenCalledTimes(presses);
    });

    it('a chevron that hides ends its hold', () => {
      const { root, strip, start } = mountStep(wide(100), false);
      strip.scrollLeft = 100;
      mod.sync(root);
      pointer(start, 'pointerdown');
      expect(mod.isHolding(start)).toBe(true);
      strip.scrollLeft = 0;
      mod.sync(root);
      expect(start.hidden).toBe(true);
      expect(mod.isHolding(start)).toBe(false);
    });

    it('a held chevron removed or hidden stops at its next tick', () => {
      const { root, end, scrollTo } = mountStep();
      pointer(end, 'pointerdown');
      expect(scrollTo).toHaveBeenCalledTimes(1);
      end.hidden = true;
      vi.advanceTimersByTime(mod.HOLD_DELAY);
      expect(mod.isHolding(end)).toBe(false);
      expect(scrollTo).toHaveBeenCalledTimes(1);
      // The release click of that press is swallowed once.
      click(end);
      expect(scrollTo).toHaveBeenCalledTimes(1);
      expect(root.isConnected).toBe(true);
    });

    it('ignores secondary buttons, other pointers and presses outside the chevrons; arms once', () => {
      const { root, end, scrollTo } = mountStep();
      pointer(end, 'pointerdown', { button: 2 });
      expect(mod.isHolding(end)).toBe(false);
      pointer(end, 'pointerdown', { isPrimary: false });
      expect(mod.isHolding(end)).toBe(false);
      pointer(root.querySelector('nav a')!, 'pointerdown');
      pointer(root.querySelector('nav a')!, 'pointerup');
      expect(scrollTo).not.toHaveBeenCalled();
      expect(mod.startHold(end)).toBe(true);
      expect(mod.startHold(end)).toBe(false);
      expect(scrollTo).toHaveBeenCalledTimes(1);
      mod.stopHold(end);
      mod.stopHold(end);
      const odd = document.createElement('button');
      odd.setAttribute('data-nowo-ui-tabs-overflow-button', 'middle');
      root.appendChild(odd);
      expect(mod.startHold(odd)).toBe(false);
      expect(mod.startHold(document.createElement('button'))).toBe(false);
    });

    it('captures the pointer, and survives a capture that throws', () => {
      const { end } = mountStep();
      const capture = vi.fn();
      end.setPointerCapture = capture;
      pointer(end, 'pointerdown', { pointerId: 7 });
      expect(capture).toHaveBeenCalledWith(7);
      mod.stopHold(end);
      end.setPointerCapture = () => {
        throw new DOMException('NotFoundError');
      };
      pointer(end, 'pointerdown');
      expect(mod.isHolding(end)).toBe(true);
    });

    it('Enter and Space step on key down like a pointer press, repeat when held, and never fire twice', () => {
      const { end, scrollTo } = mountStep();
      // Enter: one step on key down; its native click is cancelled.
      expect(key(end, 'keydown', 'Enter').defaultPrevented).toBe(true);
      expect(scrollTo).toHaveBeenCalledTimes(1);
      expect(key(end, 'keydown', 'Enter', true).defaultPrevented).toBe(true);
      expect(scrollTo).toHaveBeenCalledTimes(1);
      vi.advanceTimersByTime(mod.HOLD_DELAY);
      expect(scrollTo).toHaveBeenCalledTimes(2);
      key(end, 'keyup', 'Enter');
      expect(mod.isHolding(end)).toBe(false);
      // Space: one step on key down too; the click it fires on key up is swallowed.
      key(end, 'keydown', ' ');
      expect(scrollTo).toHaveBeenCalledTimes(3);
      key(end, 'keyup', ' ');
      click(end, 0);
      expect(scrollTo).toHaveBeenCalledTimes(3);
      // Held Space repeats like held Enter.
      key(end, 'keydown', ' ');
      vi.advanceTimersByTime(mod.HOLD_DELAY + mod.HOLD_INTERVAL);
      key(end, 'keyup', ' ');
      click(end, 0);
      expect(scrollTo).toHaveBeenCalledTimes(6);
      // Other keys do nothing.
      expect(key(end, 'keydown', 'a').defaultPrevented).toBe(false);
      key(end, 'keyup', 'a');
      expect(mod.isHolding(end)).toBe(false);
      expect(scrollTo).toHaveBeenCalledTimes(6);
    });
  });
});
