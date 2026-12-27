import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as mod from './nowo-ui-tree';
import { safeTreeAttrs } from './nowo-ui-tree-core';

/**
 * 2.92: `item_attr` / `link_attr` of lazy nodes (aria-* on the link, same-origin URL data-*, hostile names refused) and
 * the cancelable `nowo-ui:tree:menu` node context menu event (Shift+F10, ContextMenu key, right-click) on
 * server-rendered and lazy nodes.
 */

const ORIGIN = window.location.origin;
const node = (id: string) => document.querySelector<HTMLElement>(`[data-nowo-ui-tree-node="${CSS.escape(id)}"]`)!;
const item = (id: string) => node(id).querySelector<HTMLElement>(':scope > .nowo-ui-tree__row > [data-nowo-ui-tree-item]')!;
const attrs = (raw: unknown, target: 'link' | 'item') => Object.fromEntries(safeTreeAttrs(raw, target));

function key(el: Element, name: string, init: KeyboardEventInit = {}): KeyboardEvent {
  const event = new KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true, ...init });
  el.dispatchEvent(event);
  return event;
}
function contextmenu(el: Element, init: MouseEventInit = {}): MouseEvent {
  // A right-click starts with a pointerdown (it ends any pending key request); the keyboard's contextmenu has none.
  if ((init.button ?? 2) === 2) el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, button: 2 }));
  const event = new MouseEvent('contextmenu', { bubbles: true, cancelable: true, button: 2, clientX: 40, clientY: 50, ...init });
  el.dispatchEvent(event);
  return event;
}
/** A contextmenu the browser fires for the keyboard: no pointer position, button 0. */
const keyboardContextmenu = (el: Element) => contextmenu(el, { button: 0, clientX: 0, clientY: 0 });

const MARKUP = `
  <ul id="t" role="tree" aria-label="Tasks" data-nowo-ui-tree>
    <li role="none" data-nowo-ui-tree-node="p1">
      <div class="nowo-ui-tree__row"><span data-nowo-ui-tree-toggle aria-hidden="true"></span>
        <a href="/p1" role="treeitem" data-nowo-ui-tree-item tabindex="0" aria-level="1" aria-setsize="2" aria-posinset="1" aria-expanded="false" aria-owns="t-p1-group"><span class="nowo-ui-tree__label">Project</span></a>
        <button type="button" tabindex="-1" data-testid="p1-more">More</button>
        <div popover id="p1-menu"><button type="button" data-testid="p1-menu-item">Rename</button></div></div>
      <ul role="group" id="t-p1-group" hidden data-nowo-ui-tree-children-url="/tree/p1"></ul></li>
    <li role="none" data-nowo-ui-tree-node="p2">
      <div class="nowo-ui-tree__row"><span class="nowo-ui-tree__spacer" aria-hidden="true"></span>
        <a href="/p2" role="treeitem" data-nowo-ui-tree-item tabindex="-1" aria-level="1" aria-setsize="2" aria-posinset="2"><span class="nowo-ui-tree__label">Other</span></a></div></li>
  </ul>`;

const ROWS = [
  {
    id: 't1',
    label: 'Task one',
    href: '/t1',
    item_attr: {
      class: 'task is-done',
      'data-task-id': 7,
      'data-status': 'done',
      'aria-label': 'no',
      'data-task-url': '/tasks/7',
      onclick: 'window.__pwned = 1',
      ONCLICK: 'window.__pwned = 1',
    },
    link_attr: {
      'aria-describedby': 'hint-7',
      'aria-roledescription': 'task',
      'aria-disabled': true,
      'aria-level': '9',
      'aria-hidden': 'true',
      'data-task-id': '7',
      'data-edit-url': 'javascript:alert(1)',
      'data-open-href': '//evil.example/x',
      'data-detail-url': '/tasks/7/detail',
      href: 'javascript:alert(1)',
      'href=javascript:alert(1)': 'x',
      OnMouseOver: 'window.__pwned = 1',
      'data a': 'x',
      'data-"q"': 'x',
      "data-'q'": 'x',
      'data-x onclick': 'x',
      'aria-label onfocus': 'x',
      style: 'color:red',
      src: '/x',
    },
  },
];

describe('nowo-ui-tree 2.92', () => {
  let tree: HTMLElement;
  let menus: mod.TreeMenuDetail[];

  beforeEach(() => {
    document.body.innerHTML = MARKUP;
    tree = document.getElementById('t')!;
    menus = [];
    tree.addEventListener('nowo-ui:tree:menu', (e) => menus.push((e as CustomEvent<mod.TreeMenuDetail>).detail));
    mod.bindNowoUiTree();
    mod.setTreeFetcher(async () => ROWS);
  });

  afterEach(() => {
    document.body.innerHTML = '';
    delete (window as { __pwned?: number }).__pwned;
    mod.setTreeFetcher(null);
    document.getSelection()?.removeAllRanges();
  });

  describe('lazy item_attr / link_attr', () => {
    it('applies the allowed attributes with setAttribute and refuses hostile names', async () => {
      await mod.setExpanded(item('p1'), true);
      const li = node('t1');
      const a = item('t1');
      expect(li.classList.contains('task')).toBe(true);
      expect(li.classList.contains('is-done')).toBe(true);
      expect(li.classList.contains('nowo-ui-tree__item')).toBe(true);
      expect(li.getAttribute('data-task-id')).toBe('7');
      expect(li.getAttribute('data-status')).toBe('done');
      expect(li.getAttribute('data-task-url')).toBe('/tasks/7'); // as sent, like a server-rendered node
      expect(li.hasAttribute('aria-label')).toBe(false); // role none: no aria-*
      expect(li.getAttribute('role')).toBe('none');
      expect(a.getAttribute('aria-describedby')).toBe('hint-7');
      expect(a.getAttribute('aria-roledescription')).toBe('task');
      expect(a.getAttribute('aria-disabled')).toBe('');
      expect(a.getAttribute('aria-level')).toBe('2'); // the tree's own value
      expect(a.hasAttribute('aria-hidden')).toBe(false);
      expect(a.getAttribute('data-task-id')).toBe('7');
      expect(a.getAttribute('data-detail-url')).toBe('/tasks/7/detail');
      expect(a.hasAttribute('data-edit-url')).toBe(false);
      expect(a.hasAttribute('data-open-href')).toBe(false);
      expect(a.getAttribute('href')).toBe(`${ORIGIN}/t1`);
      expect(a.hasAttribute('style')).toBe(false);
      expect(a.hasAttribute('src')).toBe(false);
      for (const el of [li, a]) {
        for (const name of el.getAttributeNames()) {
          expect(name.startsWith('on')).toBe(false);
          expect(name).toMatch(/^[a-z_:][a-z0-9_:.-]*$/);
        }
      }
      a.click();
      li.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
      expect((window as { __pwned?: number }).__pwned).toBeUndefined();
    });

    it('safeTreeAttrs: names are checked before anything else', () => {
      const hostile = {
        onclick: 'x',
        ONCLICK: 'x',
        OnClick: 'x',
        onfocus: 'x',
        'href=javascript:alert(1)': 'x',
        'data-a b': 'x',
        ' data-a': 'x',
        'data-a"': 'x',
        "data-a'": 'x',
        'data-a=b': 'x',
        'data-a>': 'x',
        'aria-x y': 'x',
        'aria-': 'x',
        'aria-1': 'x',
        '': 'x',
        style: 'x',
        STYLE: 'x',
        srcdoc: 'x',
        id: 'x',
        role: 'x',
        tabindex: '0',
      };
      expect(safeTreeAttrs(hostile, 'link')).toEqual([]);
      expect(safeTreeAttrs(hostile, 'item')).toEqual([]);
      // Upper-case names are allowed names lower-cased.
      expect(attrs({ 'DATA-Task-Id': 3, 'ARIA-Describedby': 'h' }, 'link')).toEqual({ 'data-task-id': '3', 'aria-describedby': 'h' });
      expect(attrs({ 'DATA-Task-Id': 3, 'ARIA-Describedby': 'h' }, 'item')).toEqual({ 'data-task-id': '3' });
    });

    it('safeTreeAttrs: aria-* on the link except the tree-owned ones; URL data-* same-origin only', () => {
      const owned = ['aria-level', 'aria-setsize', 'aria-posinset', 'aria-expanded', 'aria-owns', 'aria-current', 'aria-busy', 'aria-keyshortcuts', 'aria-hidden'];
      expect(safeTreeAttrs(Object.fromEntries(owned.map((n) => [n, 'x'])), 'link')).toEqual([]);
      expect(attrs({ 'aria-controls': 'p', 'aria-selected': 'false', 'aria-label': ' ' }, 'link')).toEqual({ 'aria-controls': 'p', 'aria-selected': 'false' });
      expect(
        attrs(
          {
            'data-url': '/a?b=1',
            'data-src': 'data:text/html,x',
            'data-link': 'vbscript:x',
            'data-path': 'https://evil.example/',
            'data-redirect': '/\\evil.example',
            'data-location': 'blob:x',
            'data-uri': ORIGIN + '/ok',
          },
          'item',
        ),
      ).toEqual({ 'data-url': '/a?b=1', 'data-uri': ORIGIN + '/ok' });
      // ZQR-M1: only names that END like a URL attribute are URLs; the rest keep their plain value.
      expect(
        attrs({ 'data-transaction-id': '42', 'data-security-level': 'high', 'data-linked-count': 3, 'data-pathway': 'x', 'data-task-url': '/tasks/7', 'data-nexturl': '/n', 'data-image-src': 'https://evil.example/i.png' }, 'item'),
      ).toEqual({ 'data-transaction-id': '42', 'data-security-level': 'high', 'data-linked-count': '3', 'data-pathway': 'x', 'data-task-url': '/tasks/7', 'data-nexturl': '/n' });
      // Framework and kit hooks stay refused on lazy nodes.
      expect(safeTreeAttrs({ 'data-controller': 'x', 'data-action': 'click->x#y', 'data-x-value': 'y', 'data-nowo-ui-tree-node': 'z', 'data-turbo-frame': 'f', 'data-hx-get': '/x' }, 'link')).toEqual([]);
      // ZQR-L4: every kit data-nowo-* (they start kit runtimes), not only data-nowo-ui-*.
      expect(safeTreeAttrs({ 'data-nowo-modal-open': 'm', 'data-nowo-confirm-message': 'x', 'data-nowo-x': '1' }, 'item')).toEqual([]);
      expect(attrs({ 'data-nowonder': '1' }, 'item')).toEqual({ 'data-nowonder': '1' });
      // ZQR-L3: aria-live, aria-activedescendant and aria-modal are refused on the link.
      expect(safeTreeAttrs({ 'aria-live': 'assertive', 'aria-activedescendant': 'x', 'aria-modal': 'true' }, 'link')).toEqual([]);
    });
  });

  describe('nowo-ui:tree:menu', () => {
    it('right-click emits the event; cancelling suppresses the native menu, otherwise it stays', () => {
      const first = contextmenu(item('p1').querySelector('.nowo-ui-tree__label')!);
      expect(first.defaultPrevented).toBe(false);
      expect(menus).toEqual([{ id: 'p1', nodeId: 'p1', element: item('p1'), via: 'pointer', clientX: 40, clientY: 50 }]);
      tree.addEventListener('nowo-ui:tree:menu', (e) => e.preventDefault(), { once: true });
      expect(contextmenu(item('p2')).defaultPrevented).toBe(true);
      expect(menus[1]).toMatchObject({ id: 'p2', element: item('p2'), via: 'pointer' });
      // A right-click on the row (the toggle, the actions) is the node's too.
      contextmenu(node('p1').querySelector('[data-nowo-ui-tree-toggle]')!);
      contextmenu(document.querySelector('[data-testid="p1-more"]')!);
      expect(menus.slice(2).map((d) => d.nodeId)).toEqual(['p1', 'p1']);
    });

    it('keeps the native menu: Shift held, an open popover, a selection, outside rows, already handled', () => {
      contextmenu(item('p1'), { shiftKey: true });
      contextmenu(document.querySelector('[data-testid="p1-menu-item"]')!);
      contextmenu(tree);
      contextmenu(document.body);
      const handled = new MouseEvent('contextmenu', { bubbles: true, cancelable: true, button: 2, clientX: 1, clientY: 1 });
      handled.preventDefault();
      item('p2').dispatchEvent(handled);
      const text = item('p2').querySelector('.nowo-ui-tree__label')!.firstChild!;
      document.getSelection()!.selectAllChildren(text.parentElement!);
      contextmenu(item('p2'));
      expect(menus).toEqual([]);
      contextmenu(document.createTextNode('x') as unknown as Element);
      expect(menus).toEqual([]);
    });

    it('Shift+F10 and the ContextMenu key: cancelled = host menu, the following native contextmenu is swallowed', () => {
      item('p1').focus();
      tree.addEventListener('nowo-ui:tree:menu', (e) => e.preventDefault());
      const down = key(item('p1'), 'F10', { shiftKey: true });
      expect(down.defaultPrevented).toBe(true);
      expect(document.activeElement).toBe(item('p1')); // the actions are not entered
      expect(menus).toEqual([{ id: 'p1', nodeId: 'p1', element: item('p1'), via: 'keyboard', clientX: null, clientY: null }]);
      expect(keyboardContextmenu(item('p1')).defaultPrevented).toBe(true);
      expect(menus).toHaveLength(1); // one request per key press
      // Some browsers give the key's contextmenu the element's position: still the same request.
      key(item('p1'), 'F10', { shiftKey: true });
      expect(contextmenu(item('p1'), { button: 0, clientX: 12, clientY: 8 }).defaultPrevented).toBe(true);
      expect(menus).toHaveLength(2);
      menus.pop();
      expect(key(item('p2'), 'ContextMenu').defaultPrevented).toBe(true);
      expect(keyboardContextmenu(item('p2')).defaultPrevented).toBe(true);
      expect(menus.map((d) => d.nodeId)).toEqual(['p1', 'p2']);
    });

    it('not cancelled: Shift+F10 enters the actions as before (2.89) and the native contextmenu is left alone', () => {
      mod.markTreesReady();
      item('p1').focus();
      const more = document.querySelector<HTMLElement>('[data-testid="p1-more"]')!;
      expect(key(item('p1'), 'F10', { shiftKey: true }).defaultPrevented).toBe(true);
      expect(document.activeElement).toBe(more);
      expect(keyboardContextmenu(more).defaultPrevented).toBe(false);
      expect(menus).toHaveLength(1);
      // Without actions and without a listener: nothing is prevented (native menu).
      expect(key(item('p2'), 'ContextMenu').defaultPrevented).toBe(false);
      expect(keyboardContextmenu(item('p2')).defaultPrevented).toBe(false);
      expect(menus.map((d) => d.via)).toEqual(['keyboard', 'keyboard']);
    });

    it('a keyboard contextmenu without a keydown (or after the window) is a request of its own', () => {
      keyboardContextmenu(item('p2'));
      expect(menus).toEqual([{ id: 'p2', nodeId: 'p2', element: item('p2'), via: 'keyboard', clientX: null, clientY: null }]);
      key(item('p2'), 'ContextMenu');
      // A real right-click right after the key is a new request (its pointerdown ends the key's window).
      contextmenu(item('p2'));
      expect(menus.map((d) => d.via)).toEqual(['keyboard', 'keyboard', 'pointer']);
      // A key on p1 then a contextmenu elsewhere in the window (focus moved): still the key's, no second request.
      key(item('p1'), 'ContextMenu');
      keyboardContextmenu(item('p2'));
      expect(menus.map((d) => d.nodeId)).toEqual(['p2', 'p2', 'p2', 'p1']);
    });

    it('ZQR-M2: cancelled key request, the host moved focus into its own menu: the native contextmenu is suppressed there', () => {
      const hostMenu = document.createElement('div');
      hostMenu.setAttribute('role', 'menu');
      hostMenu.innerHTML = '<button type="button" role="menuitem">Rename</button>';
      tree.addEventListener('nowo-ui:tree:menu', (e) => {
        e.preventDefault();
        document.body.append(hostMenu);
        hostMenu.querySelector<HTMLElement>('[role="menuitem"]')!.focus();
      });
      item('p1').focus();
      expect(key(item('p1'), 'ContextMenu').defaultPrevented).toBe(true);
      const menuitem = hostMenu.querySelector<HTMLElement>('[role="menuitem"]')!;
      expect(document.activeElement).toBe(menuitem);
      // Chromium on Windows: the ContextMenu key's contextmenu comes on keyup, at the focused menuitem.
      expect(keyboardContextmenu(menuitem).defaultPrevented).toBe(true);
      expect(menus).toHaveLength(1);
      // Only once: a later right-click there is not the key's.
      expect(contextmenu(menuitem).defaultPrevented).toBe(false);
    });

    it('nit1: a held key (repeat) emits nothing more and is prevented', () => {
      item('p2').focus();
      key(item('p2'), 'ContextMenu');
      expect(key(item('p2'), 'ContextMenu', { repeat: true }).defaultPrevented).toBe(true);
      expect(key(item('p2'), 'F10', { shiftKey: true, repeat: true }).defaultPrevented).toBe(true);
      expect(menus).toHaveLength(1);
    });

    it('ZQR-L1 / L2: a tree inside a popover gets its menu; a selection outside the row does not block it', () => {
      const pop = document.createElement('div');
      pop.setAttribute('popover', '');
      document.body.append(pop);
      pop.append(tree);
      contextmenu(item('p2'));
      expect(menus.map((d) => d.nodeId)).toEqual(['p2']);
      const outside = document.createElement('p');
      outside.textContent = 'Some text';
      document.body.append(outside);
      document.getSelection()!.selectAllChildren(outside);
      contextmenu(item('p2'));
      expect(menus.map((d) => d.nodeId)).toEqual(['p2', 'p2']);
      // A selection inside the row keeps the native menu.
      document.getSelection()!.selectAllChildren(item('p2').querySelector('.nowo-ui-tree__label')!);
      expect(contextmenu(item('p2')).defaultPrevented).toBe(false);
      expect(menus).toHaveLength(2);
    });

    it('after the key window the next contextmenu is a request of its own', () => {
      const now = Date.now();
      const spy = vi.spyOn(Date, 'now').mockReturnValue(now);
      key(item('p2'), 'ContextMenu');
      spy.mockReturnValue(now + mod.TREE_MENU_KEY_MS + 1);
      keyboardContextmenu(item('p2'));
      expect(menus.map((d) => d.via)).toEqual(['keyboard', 'keyboard']);
      spy.mockRestore();
    });

    it('a key already handled by another script emits nothing', () => {
      item('p2').addEventListener('keydown', (e) => e.preventDefault(), { once: true });
      key(item('p2'), 'ContextMenu');
      expect(menus).toEqual([]);
    });

    it('works on lazy nodes; never on the Retry row', async () => {
      await mod.setExpanded(item('p1'), true);
      tree.addEventListener('nowo-ui:tree:menu', (e) => e.preventDefault());
      expect(contextmenu(item('t1')).defaultPrevented).toBe(true);
      item('t1').focus();
      expect(key(item('t1'), 'F10', { shiftKey: true }).defaultPrevented).toBe(true);
      expect(menus.map((d) => [d.nodeId, d.via, d.element === item('t1')])).toEqual([
        ['t1', 'pointer', true],
        ['t1', 'keyboard', true],
      ]);
      // A failed load: the Retry row has no menu.
      mod.setTreeFetcher(async () => {
        throw new mod.TreeLoadError('http', 500);
      });
      await mod.reloadTreeChildren(tree, 'p1');
      const retry = document.querySelector<HTMLElement>('[data-nowo-ui-tree-retry]');
      expect(retry).not.toBeNull();
      expect(contextmenu(retry!).defaultPrevented).toBe(false);
      expect(key(retry!, 'ContextMenu').defaultPrevented).toBe(false);
      expect(menus).toHaveLength(2);
    });

    it('a treeitem outside a node emits nothing', () => {
      const orphan = document.createElement('div');
      orphan.className = 'nowo-ui-tree__row';
      orphan.innerHTML = '<a href="#" role="treeitem" data-nowo-ui-tree-item>x</a>';
      tree.append(orphan);
      expect(contextmenu(orphan.firstElementChild!).defaultPrevented).toBe(false);
      expect(menus).toEqual([]);
    });
  });
});
