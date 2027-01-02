import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as toasts from './nowo-ui-toast';
import * as place from './nowo-ui-toast-place';

/** 2.97: the stack as the last row of a modal dialog, toasts that wait, and a stack taller than the screen. */
const TEMPLATE = `
  <template data-nowo-ui-toast-template>
    <div class="nowo-ui-toast" data-nowo-ui-toast data-timeout="5000" data-timeout-urgent="8000">
      <p data-nowo-ui-toast-message></p><button type="button" data-nowo-ui-toast-dismiss>×</button>
    </div>
  </template>`;
const stackHtml = (attributes = 'data-nowo-ui-toast-in-dialogs', content = ''): string =>
  `<div class="nowo-ui-toast-stack" data-nowo-ui-toast-stack data-nowo-ui-toast-client aria-live="polite" ${attributes}>${content}</div>`;
const DIALOGS = `
  <dialog id="one"><header></header><div class="body"><input id="field"></div><footer></footer></dialog>
  <dialog id="two"><button type="button" data-nowo-ui-dialog-close>×</button></dialog>
  <dialog id="confirm"><div class="nowo-ui-confirm__panel"><p>Sure?</p></div></dialog>`;

const get = <T extends HTMLElement>(id: string): T => document.getElementById(id) as T;
const dialog = (id: string): HTMLDialogElement => get<HTMLDialogElement>(id);
const stack = (): HTMLElement => document.querySelector<HTMLElement>('[data-nowo-ui-toast-stack]')!;
const texts = (): string[] => Array.from(document.querySelectorAll('[data-nowo-ui-toast-stack] [data-nowo-ui-toast-message]')).map((el) => el.textContent ?? '');
/** Delivers the changes of the page to the observer, then the writes that wait for the moved region. */
const settle = async (): Promise<void> => {
  await vi.advanceTimersByTimeAsync(place.ANNOUNCE_DELAY_MS + 1);
  await vi.advanceTimersByTimeAsync(0);
};

let clock = 1_800_000_000_000;
/** A clock of its own for each test, far from the last move of the one before. */
const nextClock = (): void => void vi.setSystemTime((clock += 3_600_000));

/** What the browser would measure: the height of the toasts and the room the stylesheet leaves. */
function heights(content: number, room: number): void {
  vi.spyOn(place.measure, 'content').mockReturnValue(content);
  vi.spyOn(place.measure, 'room').mockReturnValue(room);
}

function page(html: string): void {
  document.body.innerHTML = `<main id="main">${html}</main>${TEMPLATE}${DIALOGS}`;
  toasts.bindNowoUiToast();
}

describe('toasts and dialogs', () => {
  beforeEach(async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date'] });
    nextClock();
    vi.spyOn(place.modality, 'isModal').mockImplementation((el) => el.open && !el.hasAttribute('data-plain'));
    document.documentElement.setAttribute('data-motion', 'reduce');
    page(stackHtml());
    await settle();
  });

  afterEach(async () => {
    document.body.innerHTML = '';
    await settle();
    vi.restoreAllMocks();
    vi.useRealTimers();
    document.documentElement.removeAttribute('data-motion');
  });

  it('is the last row of the topmost modal dialog, then goes back to its place', async () => {
    const region = stack();
    dialog('one').showModal();
    await settle();
    expect(dialog('one').lastElementChild).toBe(region);
    expect(region.hasAttribute(place.ROW_ATTR)).toBe(true);

    dialog('two').showModal();
    await settle();
    expect(dialog('two').lastElementChild).toBe(region);

    dialog('two').close();
    await settle();
    expect(dialog('one').lastElementChild).toBe(region);

    dialog('one').close();
    await settle();
    expect(region.parentElement).toBe(get('main'));
    expect(region.hasAttribute(place.ROW_ATTR)).toBe(false);
    expect(document.querySelectorAll('[data-nowo-ui-toast-stack]')).toHaveLength(1);
  });

  it('follows the order in which the dialogs opened, not their order in the page', async () => {
    dialog('two').showModal();
    dialog('one').showModal();
    await settle();
    expect(stack().parentElement).toBe(dialog('one'));
    expect(place.openModals().map((el) => el.id)).toEqual(['two', 'one']);
  });

  it('goes in the panel of a confirm dialog', async () => {
    dialog('confirm').showModal();
    await settle();
    expect(stack().parentElement?.className).toBe('nowo-ui-confirm__panel');
  });

  it('stays in the page without the option, or with a dialog that is not modal', async () => {
    dialog('one').setAttribute('data-plain', '');
    dialog('one').show();
    await settle();
    expect(stack().parentElement).toBe(get('main'));

    dialog('one').close();
    page(stackHtml(''));
    dialog('one').showModal();
    await settle();
    const toast = toasts.showToast({ message: 'Behind' })!;
    expect(toast.parentElement?.parentElement).toBe(get('main'));
  });

  it('moves the region first and writes afterwards: one addition for each toast', async () => {
    const steps: string[] = [];
    const region = stack();
    const insert = Node.prototype.insertBefore;
    vi.spyOn(Node.prototype, 'insertBefore').mockImplementation(function (this: Node, node: Node, child: Node | null) {
      if (node === region) {
        steps.push('move');
      }
      return insert.call(this, node, child);
    } as typeof insert);
    const append = Node.prototype.appendChild;
    vi.spyOn(region, 'appendChild').mockImplementation(((node: Node) => {
      steps.push('write');
      return append.call(region, node);
    }) as typeof region.appendChild);

    dialog('one').showModal();
    const toast = toasts.showToast({ message: 'Saved' })!;
    expect(region.parentElement).toBe(dialog('one'));
    expect(toast.isConnected).toBe(false);
    await settle();
    expect(toast.parentElement).toBe(region);
    expect(steps).toEqual(['move', 'write']);

    // With the region already there a toast is written at once.
    expect(toasts.showToast({ message: 'Again' })!.isConnected).toBe(true);
    expect(texts()).toEqual(['Saved', 'Again']);
  });

  it('uses moveBefore() where there is one, and inserts when it refuses', async () => {
    const moveBefore = vi.fn(function (this: Node, node: Node, child: Node | null) {
      this.insertBefore(node, child);
    });
    Object.assign(dialog('one'), { moveBefore });
    dialog('one').showModal();
    await settle();
    expect(moveBefore).toHaveBeenCalledTimes(1);
    dialog('one').close();
    await settle();
    moveBefore.mockImplementation(() => {
      throw new Error('HierarchyRequestError');
    });
    dialog('one').showModal();
    await settle();
    expect(stack().parentElement).toBe(dialog('one'));
  });

  it('keeps the time of each toast, and restarts one whose pointer was left behind', async () => {
    const toast = toasts.showToast({ message: 'Four seconds', timeout: 4000 })!;
    const hovered = toasts.showToast({ message: 'Hovered', timeout: 1000 })!;
    hovered.dispatchEvent(new MouseEvent('mouseenter'));
    await vi.advanceTimersByTimeAsync(3000);
    dialog('one').showModal();
    await settle();
    expect(toast.closest('dialog')).toBe(dialog('one'));
    expect(hovered.isConnected).toBe(true);
    await vi.advanceTimersByTimeAsync(1000);
    expect(toast.isConnected).toBe(false);
    expect(hovered.isConnected).toBe(false);
  });

  it('drops the role of the toasts it moves: they were announced already', async () => {
    page(stackHtml(undefined, '<div data-nowo-ui-toast data-timeout="0" role="alert"><p data-nowo-ui-toast-message>Flash</p></div>'));
    dialog('one').showModal();
    await settle();
    expect(stack().querySelector('[role]')).toBeNull();
    expect(texts()).toEqual(['Flash']);
  });

  it('keeps the focus in the dialog when a focused toast is dismissed', async () => {
    dialog('two').showModal();
    await settle();
    const [first, second] = ['First', 'Second'].map((message) => toasts.showToast({ message, timeout: 0 })!.querySelector<HTMLElement>('button')!);
    first.focus();
    first.click();
    expect(document.activeElement).toBe(second);
    second.click();
    expect(document.activeElement).toBe(dialog('two').querySelector('[data-nowo-ui-dialog-close]'));

    dialog('one').showModal();
    await settle();
    get('field').focus();
    const button = toasts.showToast({ message: 'Third', timeout: 0 })!.querySelector<HTMLElement>('button')!;
    button.focus();
    button.click();
    expect(document.activeElement).toBe(get('field'));
  });

  it('comes back when its dialog leaves the page without closing', async () => {
    dialog('one').showModal();
    await settle();
    const region = stack();
    toasts.showToast({ message: 'Kept', timeout: 0 });
    dialog('one').remove();
    await settle();
    expect(region.parentElement).toBe(document.body);
    expect(region.hasAttribute(place.ROW_ATTR)).toBe(false);
    expect(texts()).toEqual(['Kept']);
  });

  it('takes over the toasts of the new page after a page swap', async () => {
    dialog('one').showModal();
    await settle();
    const region = stack();
    toasts.showToast({ message: 'Before', timeout: 0 });
    const body = document.createElement('body');
    body.innerHTML = `${stackHtml('data-nowo-ui-toast-placement="top-center"', '<div data-nowo-ui-toast role="status"><p data-nowo-ui-toast-message>After</p></div>')}${TEMPLATE}`;
    document.body.replaceWith(body);
    await settle();
    expect(document.querySelectorAll('[data-nowo-ui-toast-stack]')).toHaveLength(1);
    expect(stack()).toBe(region);
    expect(region.getAttribute(place.PLACEMENT_ATTR)).toBe('top-center');
    expect(region.hasAttribute(place.IN_DIALOGS_ATTR)).toBe(false);
    expect(texts()).toEqual(['Before', 'After']);
    expect(region.querySelector('[role]')).toBeNull();
  });

  it('forgets an empty stack when the new page has its own', async () => {
    dialog('one').showModal();
    await settle();
    const old = stack();
    const body = document.createElement('body');
    body.innerHTML = `${stackHtml()}${TEMPLATE}`;
    document.body.replaceWith(body);
    await settle();
    expect(stack()).not.toBe(old);
    expect(toasts.showToast({ message: 'New' })!.parentElement).toBe(stack());
  });

  it('holds toasts until no modal dialog is open: the last three and the errors', async () => {
    dialog('one').showModal();
    dialog('two').showModal();
    await settle();
    for (const [message, type] of [['e1', 'error'], ['a', 'info'], ['b', 'info'], ['c', 'success'], ['d', 'info']]) {
      expect(toasts.showToast({ message, type, timeout: 0, whenModalCloses: true })).toBeNull();
    }
    dialog('two').close();
    await settle();
    expect(texts()).toEqual([]);
    dialog('one').close();
    await settle();
    expect(texts()).toEqual(['e1', 'b', 'c', 'd']);
  });

  it('holds them without the option for dialogs too, from a button, and shows them at once with no dialog', async () => {
    page(`${stackHtml('')}<button type="button" id="later" data-nowo-ui-toast-show data-nowo-ui-toast-message="Later" data-nowo-ui-toast-when-modal-closes></button>`);
    dialog('one').showModal();
    get('later').click();
    expect(texts()).toEqual([]);
    dialog('one').close();
    await settle();
    expect(texts()).toEqual(['Later']);
    expect(toasts.showToast({ message: 'Now', whenModalCloses: true })!.isConnected).toBe(true);
    expect(toasts.showToast({ message: ' ', whenModalCloses: true })).toBeNull();
  });

  it('releases them although another toast is shown in the task that closes the dialog', async () => {
    dialog('one').showModal();
    await settle();
    toasts.showToast({ message: 'Waited', timeout: 0, whenModalCloses: true });
    dialog('one').close();
    toasts.showToast({ message: 'Direct', timeout: 0 });
    await settle();
    await settle();
    expect(texts()).toEqual(['Waited', 'Direct']);
  });

  it('keeps them while the page has no stack', async () => {
    dialog('one').showModal();
    toasts.showToast({ message: 'Failed', type: 'error', timeout: 0, whenModalCloses: true });
    stack().remove();
    dialog('one').close();
    await settle();
    get('main').insertAdjacentHTML('beforeend', stackHtml());
    dialog('two').showModal();
    dialog('two').close();
    await settle();
    expect(texts()).toEqual(['Failed']);
  });

  it.each(['opens', 'closes'])('writes two toasts of the task that %s the dialog later, in order', async (when) => {
    if (when === 'closes') {
      dialog('one').showModal();
      await settle();
      dialog('one').close();
    } else {
      dialog('one').showModal();
    }
    const [a, b] = ['A', 'B'].map((message) => toasts.showToast({ message, timeout: 0 })!);
    await vi.advanceTimersByTimeAsync(place.ANNOUNCE_DELAY_MS - 1);
    expect([a.isConnected, b.isConnected]).toEqual([false, false]);
    await settle();
    expect(texts()).toEqual(['A', 'B']);
    expect(a.closest('dialog')).toBe(when === 'opens' ? dialog('one') : null);
  });

  it('writes nothing while the region has just moved, also when the observer moved it', async () => {
    dialog('one').showModal();
    await vi.advanceTimersByTimeAsync(20);
    expect(stack().parentElement).toBe(dialog('one'));
    const toast = toasts.showToast({ message: 'Soon', timeout: 0 })!;
    expect(toast.isConnected).toBe(false);
    await settle();
    expect(toast.isConnected).toBe(true);
  });

  it('does not show a toast that was dismissed while it waited', async () => {
    dialog('one').showModal();
    toasts.dismissToast(toasts.showToast({ message: 'Gone', timeout: 0 }));
    toasts.showToast({ message: 'Stays', timeout: 0 });
    await settle();
    expect(texts()).toEqual(['Stays']);
  });

  it('keeps one of the errors that repeat, and every different one', async () => {
    dialog('one').showModal();
    for (const [title, message] of [['', 'Offline'], ['Bank', 'Offline'], ['', ' Offline '], ['', 'Full'], ['', 'Denied'], ['', 'Late'], ['', 'Offline']]) {
      toasts.showToast({ title, message, type: 'error', timeout: 0, whenModalCloses: true });
    }
    dialog('one').close();
    await settle();
    expect(texts()).toEqual(['Offline', 'Offline', 'Full', 'Denied', 'Late']);
  });

  it('goes back in the dialog when the content of the dialog is replaced', async () => {
    dialog('one').showModal();
    await settle();
    toasts.showToast({ message: 'Kept', timeout: 0 });
    dialog('one').innerHTML = '<p>New content</p>';
    await settle();
    expect(dialog('one').lastElementChild).toBe(stack());
    expect(texts()).toEqual(['Kept']);
  });

  it('frees the stack of a page restored with a dialog open but not modal, and its toasts end', async () => {
    const body = document.createElement('body');
    body.innerHTML = `<dialog open data-plain>${stackHtml(
      `data-nowo-ui-toast-in-dialogs ${place.ROW_ATTR}`,
      '<div data-nowo-ui-toast data-nowo-ui-toast-armed data-timeout="1000"><p data-nowo-ui-toast-message>Copy</p></div>',
    )}</dialog>${TEMPLATE}`;
    document.body.replaceWith(body);
    await settle();
    expect(stack().parentElement).toBe(document.body);
    expect(texts()).toEqual(['Copy']);
    await vi.advanceTimersByTimeAsync(1000);
    expect(texts()).toEqual([]);
  });

  it('keeps a waiting toast on a page without a template until there is one', async () => {
    dialog('one').showModal();
    toasts.showToast({ message: 'Failed', type: 'error', timeout: 0, whenModalCloses: true });
    const template = document.querySelector('template')!;
    template.remove();
    dialog('one').close();
    await settle();
    expect(texts()).toEqual([]);
    document.body.appendChild(template);
    await settle();
    expect(texts()).toEqual(['Failed']);
  });

  it('stays where the reader is when another toast ends, and goes to a new one', () => {
    const region = stack();
    region.style.position = 'fixed';
    heights(900, 600);
    Object.defineProperty(region, 'scrollHeight', { value: 900, configurable: true });
    const [older, other] = ['Older', 'Other'].map((message) => toasts.showToast({ message, timeout: 0 })!);
    older.querySelector('button')!.focus();
    region.scrollTop = 10;
    toasts.dismissToast(other);
    expect(region.scrollTop).toBe(10);
    toasts.showToast({ message: 'New', timeout: 0 });
    expect(region.scrollTop).toBe(900);
  });

  describe('filled by a script of the page', () => {
    const tall = (region: HTMLElement): void => {
      region.style.position = 'fixed';
      heights(900, 600);
      Object.defineProperty(region, 'scrollHeight', { value: 900, configurable: true });
    };
    const notice = (): HTMLElement => Object.assign(document.createElement('div'), { innerHTML: '<button type="button"></button>' });

    it('fits once for a burst, shows the newest, and does not time or mark what was added', async () => {
      const region = stack();
      tall(region);
      const own = notice();
      own.setAttribute('data-nowo-ui-toast', '');
      own.setAttribute('data-timeout', '100');
      region.append(notice(), notice(), own);
      await settle();
      expect(region.hasAttribute(place.SCROLL_ATTR)).toBe(true);
      expect(region.scrollTop).toBe(900);
      await vi.advanceTimersByTimeAsync(10_000);
      expect(own.isConnected).toBe(true);
      expect(own.hasAttribute('data-nowo-ui-toast-armed')).toBe(false);
    });

    it('gives the focus back when its dismiss button closes it', () => {
      get('main').insertAdjacentHTML('beforeend', '<button type="button" id="save"></button>');
      stack().innerHTML = '<div data-nowo-ui-toast><button type="button" data-nowo-ui-toast-dismiss></button></div>';
      const dismiss = stack().querySelector('button')!;
      get('save').focus();
      dismiss.focus();
      dismiss.click();
      expect(dismiss.isConnected).toBe(false);
      expect(document.activeElement).toBe(get('save'));
    });

    it('stays where the reader is: focus inside, a removal, or a toast of the kit', async () => {
      const region = stack();
      tall(region);
      const [first, second] = [notice(), notice()];
      region.append(first, second);
      await settle();
      first.querySelector('button')!.focus();
      region.scrollTop = 10;
      region.append(notice());
      await settle();
      expect(region.scrollTop).toBe(10);
      (document.activeElement as HTMLElement).blur();
      second.remove();
      await settle();
      expect(region.scrollTop).toBe(10);
      toasts.showToast({ message: 'Kit', timeout: 0 });
      region.scrollTop = 20;
      await settle();
      expect(region.scrollTop).toBe(20);
    });

    it('shows the newest at the other end of a stack turned round, and in the row of a dialog', async () => {
      const region = stack();
      tall(region);
      region.style.display = 'flex';
      region.style.flexDirection = 'column-reverse';
      region.append(notice());
      await settle();
      expect(region.scrollTop).toBe(-900);
      region.style.flexDirection = 'column';
      dialog('one').showModal();
      await settle();
      region.scrollTop = 0;
      region.append(notice());
      await settle();
      expect(region.hasAttribute(place.ROW_ATTR)).toBe(true);
      expect(region.scrollTop).toBe(900);
    });

    it('follows a stack that arrives later, also in a new body', async () => {
      stack().remove();
      await settle();
      const add = async (parent: HTMLElement): Promise<HTMLElement> => {
        const region = document.createElement('div');
        region.setAttribute('data-nowo-ui-toast-stack', '');
        tall(region);
        parent.appendChild(region);
        await settle();
        region.scrollTop = 0;
        region.append(notice());
        await settle();
        return region;
      };
      const first = await add(document.body);
      expect(first.scrollTop).toBe(900);
      first.remove();
      document.body.replaceWith(document.createElement('body'));
      await settle();
      expect((await add(document.body)).scrollTop).toBe(900);
    });
  });

  it('measures the toasts without the padding of the stack, and without what slides', () => {
    const region = stack();
    region.style.padding = '10px 0 20px';
    const child = (offsetTop: number, offsetHeight: number): void => {
      const el = document.createElement('div');
      Object.defineProperties(el, { offsetTop: { value: offsetTop }, offsetHeight: { value: offsetHeight } });
      region.append(el);
    };
    expect(place.measure.content(region)).toBe(0);
    child(110, 50);
    child(10, 90);
    Object.defineProperty(region, 'clientHeight', { value: 200, configurable: true });
    expect(place.measure.content(region)).toBe(150);
    expect(place.measure.room(region)).toBe(170);
  });

  it('gives the focus of the keyboard back on the page too', () => {
    get('main').insertAdjacentHTML('beforeend', '<button type="button" id="save"></button>');
    get('save').focus();
    const [first, second, third] = ['First', 'Second', 'Third'].map((message) => toasts.showToast({ message, timeout: 0 })!.querySelector<HTMLElement>('button')!);
    first.focus();
    first.click();
    expect(document.activeElement).toBe(second);
    third.focus(); // from toast to toast
    third.click();
    expect(document.activeElement).toBe(second);
    second.click();
    expect(document.activeElement).toBe(get('save'));
  });

  it('a second copy of the script binds nothing, and hands its toasts to the first', async () => {
    page(`${stackHtml()}<button type="button" id="show" data-nowo-ui-toast-show data-nowo-ui-toast-message="Once" data-nowo-ui-toast-timeout="0"></button>`);
    stack().insertAdjacentHTML('beforeend', '<div data-nowo-ui-toast data-timeout="500"><p data-nowo-ui-toast-message>Flash</p></div>');
    vi.resetModules();
    await import('./nowo-ui-toast');
    expect(window.nowoUiToast).toBe(toasts.showToast);
    get('show').click();
    expect(texts()).toEqual(['Flash', 'Once']);
    await vi.advanceTimersByTimeAsync(500);
    expect(texts()).toEqual(['Once']);
  });

  it('scrolls a stack that is taller than its room, and only a fixed one', () => {
    const region = stack();
    heights(601.5, 600);
    place.fitStacks();
    expect(region.hasAttribute(place.SCROLL_ATTR)).toBe(false);
    region.style.position = 'fixed';
    window.dispatchEvent(new Event('resize'));
    expect(region.hasAttribute(place.SCROLL_ATTR)).toBe(true);
    heights(600.5, 600);
    place.fitStack(region);
    expect(region.hasAttribute(place.SCROLL_ATTR)).toBe(false);
  });
});

describe('modality', () => {
  it('trusts :modal, and takes an open dialog for modal where the selector is unknown', () => {
    const el = document.createElement('dialog');
    const matches = vi.spyOn(el, 'matches').mockReturnValue(false);
    expect(place.modality.isModal(el)).toBe(false);
    matches.mockImplementation(() => {
      throw new SyntaxError('unknown pseudo-class');
    });
    expect(place.modality.isModal(el)).toBe(true);
  });
});
