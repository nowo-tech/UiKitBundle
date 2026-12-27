import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as mod from './nowo-ui-tree';

/**
 * 2.89: lazy node parity, load errors and Retry, lazy actions templates, per-node drag and drop rules (pointer and
 * keyboard), the actions shortcut, the helpers. Markup as _tree.html.twig prints it for a tree with lazy nodes.
 */

function key(el: Element, name: string, init: KeyboardEventInit = {}): KeyboardEvent {
  const event = new KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true, ...init });
  el.dispatchEvent(event);
  return event;
}
const node = (id: string) => document.querySelector<HTMLElement>(`[data-nowo-ui-tree-node="${CSS.escape(id)}"]`)!;
const item = (id: string) => node(id).querySelector<HTMLElement>(':scope > .nowo-ui-tree__row > [data-nowo-ui-tree-item]')!;
const tick = () => new Promise((r) => setTimeout(r, 0));
const ORIGIN = window.location.origin;
const live = () => document.querySelector('[data-nowo-ui-tree-live]')?.textContent ?? '';

const MARKUP = `
  <ul id="t" role="tree" aria-label="Tasks" data-nowo-ui-tree
      data-nowo-ui-tree-label-load-error="No se pudo cargar" data-nowo-ui-tree-label-load-error-announce="No se pudieron cargar los elementos de %label%."
      data-nowo-ui-tree-label-move-unavailable="No se puede mover aquí." data-nowo-ui-tree-label-retry="Reintentar">
    <li role="none" data-nowo-ui-tree-node="s1" data-nowo-ui-tree-kind="space" data-nowo-ui-tree-drop-rules="board:inside folder:inside">
      <div class="nowo-ui-tree__row"><span data-nowo-ui-tree-toggle></span>
        <a href="/s1" role="treeitem" data-nowo-ui-tree-item tabindex="0" aria-level="1" aria-setsize="2" aria-posinset="1" aria-expanded="false" aria-owns="t-s1-group" draggable="false"><span class="nowo-ui-tree__label">Space one</span></a>
        <button type="button" tabindex="-1" data-testid="s1-more">More</button></div>
      <ul role="group" id="t-s1-group" hidden data-nowo-ui-tree-children-url="/tree/s1"></ul></li>
    <li role="none" data-nowo-ui-tree-node="s2" data-nowo-ui-tree-kind="space" data-nowo-ui-tree-drop-rules="board:inside folder:inside">
      <div class="nowo-ui-tree__row"><span data-nowo-ui-tree-toggle></span>
        <a href="/s2" role="treeitem" data-nowo-ui-tree-item tabindex="-1" aria-level="1" aria-setsize="2" aria-posinset="2" aria-expanded="false" aria-owns="t-s2-group" draggable="false"><span class="nowo-ui-tree__label">Space two</span><span class="nowo-ui-tree__badge">9</span></a></div>
      <ul role="group" id="t-s2-group" hidden data-nowo-ui-tree-children-url="/tree/s2"></ul></li>
    <template data-nowo-ui-tree-actions="default"><button type="button" id="more-{id}" aria-label="More for {label}" data-url="/x/{id}" popovertarget="menu-{id}">⋯</button><a href="/boards/{id}/edit" data-x="{label}">Edit {label}</a><img src="https://evil.example/{id}" srcset="/s/{id} 2x" alt=""><a href="{href}">Open</a><a href="%7Bhref%7D?edit=1&amp;next={href}" data-testid="lead">Lead</a><span id="fixed">x</span><script>window.__pwned = 1</script><button type="button" onclick="window.__pwned = 1">{label}</button></template>
    <template data-nowo-ui-tree-actions="folder"><button type="button">Folder action</button></template>
  </ul>`;

const S1_ROWS = [
  { id: 'f1', label: 'Folder <b>one</b>', href: '/f1', icon: '📁', hasChildren: true, children_url: '/tree/f1', drag_kind: 'folder', drop: { board: ['inside', 'between'] }, actions: 'folder', draggable: false },
  { id: 'b1', label: 'Board one', href: 'https://evil.example/b1', drag_kind: 'board', draggable: true, drop: { board: 'between' }, badge: 3, badge_label: '3 open tasks', link_attr: { target: '_blank', 'aria-label': 'Board one (3 open tasks)', onclick: 'x' }, item_attr: { class: 'is-board', style: 'x' } },
  { id: 'b2', label: 'Board two', href: '/b2', dragKind: 'board', draggable: true, drop: { board: 'between' }, current: true, actions: false },
  { id: 'b3', label: 'Board three', href: '/b3', drag_kind: 'board', draggable: true, drop: { board: 'between' }, current: true },
  { id: 'b1', label: 'Duplicate', href: '/dup' },
  { id: 's2', label: 'Already in the tree', href: '/s2' },
];

describe('nowo-ui-tree 2.89', () => {
  let tree: HTMLElement;
  let events: { type: string; detail: unknown }[];

  beforeEach(() => {
    document.body.innerHTML = MARKUP;
    tree = document.getElementById('t')!;
    events = [];
    for (const type of ['nowo-ui:tree:toggle', 'nowo-ui:tree:move', 'nowo-ui:tree:drop', 'nowo-ui:tree:load-error']) {
      tree.addEventListener(type, (e) => events.push({ type, detail: (e as CustomEvent).detail }));
    }
    mod.bindNowoUiTree();
    mod.setTreeFetcher(async (url: string) => (url.endsWith('/tree/s1') ? S1_ROWS : []));
  });

  afterEach(() => {
    document.body.innerHTML = '';
    delete (window as { __pwned?: number }).__pwned;
    vi.restoreAllMocks();
  });

  it('builds lazy nodes with the server keys, prefixed injective ids and safe values', async () => {
    await mod.setExpanded(item('s1'), true);
    expect(node('f1').querySelector('.nowo-ui-tree__label')!.textContent).toBe('Folder <b>one</b>');
    expect(node('f1').querySelector('b')).toBeNull();
    expect(node('f1').querySelector('.nowo-ui-tree__icon')!.textContent).toBe('📁');
    expect(node('f1').querySelector('.nowo-ui-tree__icon')!.getAttribute('aria-hidden')).toBe('true');
    expect(item('f1').getAttribute('aria-owns')).toBe('t-f1-group');
    expect(document.getElementById('t-f1-group')!.dataset.nowoUiTreeChildrenUrl).toBe(`${ORIGIN}/tree/f1`);
    expect(item('f1').getAttribute('draggable')).toBe('false');
    expect(node('f1').dataset.nowoUiTreeKind).toBe('folder');
    expect(node('f1').dataset.nowoUiTreeDropRules).toBe('board:inside board:before board:after');
    expect(item('b1').getAttribute('href')).toBe('#');
    expect(item('b1').getAttribute('draggable')).toBe('true');
    expect(item('b1').getAttribute('target')).toBe('_blank');
    expect(item('b1').getAttribute('rel')).toBe('noopener');
    expect(item('b1').getAttribute('aria-label')).toBe('Board one (3 open tasks)');
    expect(item('b1').hasAttribute('onclick')).toBe(false);
    expect(node('b1').classList.contains('is-board')).toBe(true);
    expect(node('b1').hasAttribute('style')).toBe(false);
    expect(item('b1').querySelector('.nowo-ui-tree__badge')!.getAttribute('aria-hidden')).toBe('true');
    expect(item('b1').querySelector('.visually-hidden')!.textContent).toBe('3 open tasks');
    expect(item('b1').querySelector('.nowo-ui-tree__label')!.id).toBe('t-b1-label');
    // 2.91: the public styling hooks, as on server-rendered rows.
    expect(item('b1').querySelector('.nowo-ui-tree__label')!.hasAttribute('data-nowo-ui-tree-label')).toBe(true);
    expect(item('b1').querySelector('.nowo-ui-tree__badge')!.hasAttribute('data-nowo-ui-tree-badge')).toBe(true);
    expect(item('b1').querySelectorAll('[data-nowo-ui-tree-label], [data-nowo-ui-tree-badge]')).toHaveLength(2);
    expect(document.querySelectorAll('[data-nowo-ui-tree-node="b1"]')).toHaveLength(1);
    // Only the first current node is the current page.
    expect(item('b2').getAttribute('aria-current')).toBe('page');
    expect(item('b2').parentElement!.classList.contains('is-current')).toBe(true);
    expect(item('b3').hasAttribute('aria-current')).toBe(false);
    expect(item('b2').getAttribute('aria-level')).toBe('2');
    expect(item('b2').getAttribute('aria-setsize')).toBe('4');
    expect(item('b2').getAttribute('aria-posinset')).toBe('3');
    expect(events.filter((e) => e.type === 'nowo-ui:tree:toggle')).toEqual([{ type: 'nowo-ui:tree:toggle', detail: { id: 's1', expanded: true } }]);
  });

  it('ids that differ only in punctuation never share a group id (Favourites)', async () => {
    mod.setTreeFetcher(async () => [
      { id: 'fav:board:1', label: 'A', href: '/a', hasChildren: true, childrenUrl: '/c/1' },
      { id: 'fav-board-1', label: 'B', href: '/b', hasChildren: true, childrenUrl: '/c/2' },
      { id: 'fav_board_1', label: 'C', href: '/c', hasChildren: true, childrenUrl: '/c/3' },
    ]);
    await mod.setExpanded(item('s2'), true);
    const owns = ['fav:board:1', 'fav-board-1', 'fav_board_1'].map((id) => item(id).getAttribute('aria-owns'));
    expect(owns).toEqual(['t-fav_3Aboard_3A1-group', 't-fav-board-1-group', 't-fav_5Fboard_5F1-group']);
    owns.forEach((id) => expect(document.querySelectorAll(`#${CSS.escape(id!)}`)).toHaveLength(1));
  });

  it('warns about ignored current nodes only on debug trees', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    await mod.setExpanded(item('s1'), true);
    expect(warn).not.toHaveBeenCalled();
    document.body.innerHTML = MARKUP;
    tree = document.getElementById('t')!;
    tree.setAttribute('data-nowo-ui-tree-debug', '');
    await mod.setExpanded(item('s1'), true);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('"b3" also carries "current"'));
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('"s2" is already in the tree'));
    // Server-marked ignored current nodes are reported once by markTreesReady().
    warn.mockClear();
    node('s2').setAttribute('data-nowo-ui-tree-current-ignored', '');
    mod.markTreesReady();
    mod.markTreesReady();
    expect(warn).toHaveBeenCalledTimes(1);
  });

  it('clones the actions template per node: text placeholders, ids, encoded and origin-checked URLs, no script', async () => {
    await mod.setExpanded(item('s1'), true);
    const row = item('b1').parentElement!;
    const more = row.querySelector<HTMLButtonElement>('button')!;
    expect(more.getAttribute('id')).toBe('more-t-b1');
    expect(more.getAttribute('popovertarget')).toBe('menu-t-b1');
    expect(more.getAttribute('aria-label')).toBe('More for Board one');
    expect(more.getAttribute('data-url')).toBe(`${ORIGIN}/x/b1`);
    expect(more.getAttribute('tabindex')).toBe('-1');
    const links = row.querySelectorAll<HTMLAnchorElement>('a:not([data-nowo-ui-tree-item])');
    expect(links[0]!.getAttribute('href')).toBe(`${ORIGIN}/boards/b1/edit`);
    expect(links[0]!.getAttribute('data-x')).toBe('Board one');
    expect(links[0]!.textContent).toBe('Edit Board one');
    expect(links[0]!.getAttribute('tabindex')).toBe('-1');
    expect(links[1]!.getAttribute('href')).toBe('#'); // {href} of a cross-origin node: "#"
    expect(row.querySelector('img')!.hasAttribute('src')).toBe(false);
    expect(row.querySelector('img')!.hasAttribute('srcset')).toBe(false);
    expect(row.querySelector('span#fixed')).toBeNull();
    expect(row.querySelector('script')).toBeNull();
    expect(row.querySelector('[onclick]')).toBeNull();
    expect((window as { __pwned?: number }).__pwned).toBeUndefined();
    expect(item('b1').getAttribute('aria-keyshortcuts')).toBe('Shift+F10');
    // `actions: 'folder'` picks that template; `actions: false` none.
    expect(item('f1').parentElement!.querySelector('button')!.textContent).toBe('Folder action');
    expect(item('b2').parentElement!.querySelector('button')).toBeNull();
    expect(item('b2').hasAttribute('aria-keyshortcuts')).toBe(false);
  });

  it('L1: a dot segment from {id}, {label} or {href} never climbs out of the template path', async () => {
    document.body.innerHTML = MARKUP.replace(
      '<template data-nowo-ui-tree-actions="folder">',
      '<template data-nowo-ui-tree-actions="dots"><form action="/n/{label}/del" data-testid="f-label"></form><a href="/n/{id}/del" data-testid="a-id">x</a><button type="button" formaction="/n/{href}/x" data-testid="b-href">y</button><a href="/n/{label}/keep" data-testid="a-ok">z</a></template><template data-nowo-ui-tree-actions="folder">',
    );
    tree = document.getElementById('t')!;
    mod.setTreeFetcher(async () => [
      { id: '..', label: '.', href: '/ok', actions: 'dots' },
      { id: 'n2', label: '%2e%2E', href: '/ok', actions: 'dots' },
      { id: 'n3', label: 'a..b', href: '/ok', actions: 'dots' },
    ]);
    await mod.setExpanded(item('s2'), true);
    const row1 = item('..').parentElement!;
    expect(row1.querySelector('[data-testid="f-label"]')!.hasAttribute('action')).toBe(false);
    expect(row1.querySelector('[data-testid="a-id"]')!.getAttribute('href')).toBe('#');
    expect(row1.querySelector('[data-testid="b-href"]')!.getAttribute('formaction')).toBe(`${ORIGIN}/n/${encodeURIComponent(`${ORIGIN}/ok`)}/x`);
    expect(row1.querySelector('[data-testid="a-ok"]')!.getAttribute('href')).toBe('#');
    const row2 = item('n2').parentElement!;
    expect(row2.querySelector('[data-testid="f-label"]')!.hasAttribute('action')).toBe(false);
    const row3 = item('n3').parentElement!;
    expect(row3.querySelector('[data-testid="f-label"]')!.getAttribute('action')).toBe(`${ORIGIN}/n/a..b/del`);
    expect(row3.querySelector('[data-testid="a-id"]')!.getAttribute('href')).toBe(`${ORIGIN}/n/n3/del`);
  });

  it('L2: htmx URL attributes are encoded and origin-checked', async () => {
    document.body.innerHTML = MARKUP.replace(
      '<template data-nowo-ui-tree-actions="folder">',
      '<template data-nowo-ui-tree-actions="hx"><button type="button" data-hx-post="/h/{label}" hx-get="{label}" hx-push-url="/p/{id}" data-testid="hx">h</button></template><template data-nowo-ui-tree-actions="folder">',
    );
    tree = document.getElementById('t')!;
    mod.setTreeFetcher(async () => [
      { id: 'h1', label: '//evil.com', href: '/ok', actions: 'hx' },
      { id: 'h2', label: '../../x?y', href: '/ok', actions: 'hx' },
    ]);
    await mod.setExpanded(item('s2'), true);
    const b1 = item('h1').parentElement!.querySelector('[data-testid="hx"]')!;
    expect(b1.getAttribute('data-hx-post')).toBe(`${ORIGIN}/h/%2F%2Fevil.com`);
    expect(b1.getAttribute('hx-get')).toBe(`${ORIGIN}/%2F%2Fevil.com`);
    expect(b1.getAttribute('hx-push-url')).toBe(`${ORIGIN}/p/h1`);
    const b2 = item('h2').parentElement!.querySelector('[data-testid="hx"]')!;
    expect(b2.getAttribute('data-hx-post')).toBe(`${ORIGIN}/h/..%2F..%2Fx%3Fy`);
  });

  it('L3: prototype names in item_attr, drag_kind and drop do not throw; the group loads', async () => {
    mod.setTreeFetcher(async () =>
      JSON.parse(
        '[{"id": "p1", "label": "P1", "href": "/p1", "item_attr": {"__proto__": "x", "constructor": "y", "toString": "z"}, "link_attr": {"__proto__": {"title": "x"}}, "drag_kind": "__proto__", "drop": {"__proto__": "inside", "constructor": "between", "toString": "inside"}, "draggable": true},' +
          ' {"id": "p2", "label": "P2", "href": "/p2", "drag_kind": "toString", "draggable": true, "drop": "between"}]',
      ),
    );
    await mod.setExpanded(item('s2'), true);
    expect(item('p1').textContent).toBe('P1');
    expect(node('p1').hasAttribute('constructor')).toBe(false);
    expect(node('p1').hasAttribute('data-nowo-ui-tree-kind')).toBe(false);
    expect(node('p1').dataset.nowoUiTreeDropRules).toBe('toString:inside');
    expect(node('p2').dataset.nowoUiTreeKind).toBe('toString');
    // p2 (kind toString) may go inside p1; p1 (its kind refused, so none) may go after p2 ("between" for any kind).
    key(item('p2'), 'ArrowRight', { altKey: true });
    expect(events[events.length - 1]?.detail).toMatchObject({ id: 'p2', targetId: 'p1', position: 'inside' });
    expect(key(item('p1'), 'ArrowDown', { altKey: true }).defaultPrevented).toBe(true);
    expect(events[events.length - 1]?.detail).toMatchObject({ id: 'p1', targetId: 'p2', position: 'after' });
  });

  it('encodes placeholders inside URLs and labels with markup stay text', async () => {
    mod.setTreeFetcher(async () => [{ id: 'a/b?c', label: '<img src=x onerror=alert(1)>', href: '/ok' }]);
    await mod.setExpanded(item('s2'), true);
    const row = item('a/b?c').parentElement!;
    expect(row.querySelector('[data-testid="lead"]')!.getAttribute('href')).toBe(`${ORIGIN}/ok?edit=1&next=${encodeURIComponent(`${ORIGIN}/ok`)}`);
    expect(row.querySelector('a[href*="/boards/"]')!.getAttribute('href')).toBe(`${ORIGIN}/boards/a%2Fb%3Fc/edit`);
    expect(row.querySelector('button[aria-label]')!.getAttribute('aria-label')).toBe('More for <img src=x onerror=alert(1)>');
    expect(row.querySelectorAll('img')).toHaveLength(1); // the template's own image, no image from the label
  });

  it('Shift+F10 / ContextMenu enter the actions, Escape returns; type-ahead is suspended there', () => {
    mod.markTreesReady();
    expect(item('s1').getAttribute('aria-keyshortcuts')).toBe('Shift+F10');
    expect(item('s2').hasAttribute('aria-keyshortcuts')).toBe(false);
    const more = document.querySelector<HTMLElement>('[data-testid="s1-more"]')!;
    item('s1').focus();
    expect(key(item('s1'), 'F10', { shiftKey: true }).defaultPrevented).toBe(true);
    expect(document.activeElement).toBe(more);
    expect(key(more, 's').defaultPrevented).toBe(false); // no type-ahead inside the actions
    expect(document.activeElement).toBe(more);
    key(more, 'Escape');
    expect(document.activeElement).toBe(item('s1'));
    expect(item('s1').tabIndex).toBe(0);
    key(item('s1'), 'ContextMenu');
    expect(document.activeElement).toBe(more);
    // Escape already handled by a menu: focus stays.
    more.addEventListener('keydown', (e) => e.preventDefault(), { once: true });
    key(more, 'Escape');
    expect(document.activeElement).toBe(more);
    // Without actions nothing happens.
    expect(key(item('s2'), 'F10', { shiftKey: true }).defaultPrevented).toBe(false);
  });

  it('type-ahead matches the label only (not the badge)', () => {
    item('s1').focus();
    vi.spyOn(Date, 'now').mockReturnValue(1000);
    key(item('s1'), '9'); // the badge of "Space two"
    expect(document.activeElement).toBe(item('s1'));
  });

  describe('load errors', () => {
    const cases: Array<[string, () => Promise<unknown>, string, number | null]> = [
      ['http', async () => Promise.reject(new mod.TreeLoadError('http', 404)), 'http', 404],
      ['http (2.24 custom fetcher)', async () => Promise.reject(new Error('503')), 'http', 503],
      ['network', async () => Promise.reject(new TypeError('Failed to fetch')), 'network', null],
      ['timeout', async () => Promise.reject(new DOMException('t', 'TimeoutError')), 'timeout', null],
      ['invalid (not an array)', async () => ({ rows: [] }), 'invalid', null],
    ];
    it.each(cases)('%s: cancellable event, Retry row, polite announcement, focus unchanged', async (_name, fetcher, reason, status) => {
      mod.setTreeFetcher(fetcher);
      item('s1').focus();
      await mod.setExpanded(item('s1'), true);
      expect(events.find((e) => e.type === 'nowo-ui:tree:load-error')?.detail).toEqual({ id: 's1', url: '/tree/s1', status, reason, attempt: 1 });
      const retry = document.querySelector<HTMLElement>('#t-s1-group [data-nowo-ui-tree-retry]')!;
      expect(retry.getAttribute('role')).toBe('treeitem');
      expect(retry.getAttribute('aria-level')).toBe('2');
      expect(retry.textContent).toBe('No se pudo cargar · Reintentar');
      expect(live()).toBe('No se pudieron cargar los elementos de Space one.');
      expect(document.activeElement).toBe(item('s1'));
      expect(document.getElementById('t-s1-group')!.hasAttribute('aria-busy')).toBe(false);
    });

    it('a cancelled event shows no row; one request per group; Enter, click and re-expand retry', async () => {
      let calls = 0;
      let release!: (v: unknown) => void;
      mod.setTreeFetcher(() => {
        calls++;
        return new Promise((resolve) => (release = resolve));
      });
      const first = mod.setExpanded(item('s1'), true);
      await mod.setExpanded(item('s1'), false);
      const again = mod.setExpanded(item('s1'), true); // a second expand while the first request runs
      key(item('s1'), 'ArrowRight'); // expanded: enters (nothing loaded yet)
      expect(document.getElementById('t-s1-group')!.getAttribute('aria-busy')).toBe('true');
      expect(calls).toBe(1);
      release([{ id: 'n1', label: 'One', href: '/n1' }]);
      await first;
      await again;
      expect(document.querySelectorAll('[data-nowo-ui-tree-node="n1"]')).toHaveLength(1);

      tree.addEventListener('nowo-ui:tree:load-error', (e) => e.preventDefault(), { once: true });
      mod.setTreeFetcher(async () => Promise.reject(new mod.TreeLoadError('http', 500)));
      await mod.setExpanded(item('s2'), true);
      expect(document.querySelector('#t-s2-group [data-nowo-ui-tree-retry]')).toBeNull();
      // Collapse + expand retries (attempt 2), now with the built-in row.
      await mod.setExpanded(item('s2'), false);
      await mod.setExpanded(item('s2'), true);
      const loadErrors = events.filter((e) => e.type === 'nowo-ui:tree:load-error').map((e) => (e.detail as { attempt: number }).attempt);
      expect(loadErrors).toEqual([1, 2]);
      let retry = document.querySelector<HTMLElement>('#t-s2-group [data-nowo-ui-tree-retry]')!;
      retry.focus();
      key(retry, 'Enter');
      await tick();
      await tick();
      retry = document.querySelector<HTMLElement>('#t-s2-group [data-nowo-ui-tree-retry]')!;
      expect(document.activeElement).toBe(retry); // failed again: focus on the new row
      expect(document.querySelectorAll('#t-s2-group [data-nowo-ui-tree-retry]')).toHaveLength(1);
      mod.setTreeFetcher(async () => [{ id: 'm1', label: 'M', href: '/m1' }]);
      key(retry, ' ');
      await tick();
      await tick();
      expect(document.activeElement).toBe(item('m1'));
      expect(document.querySelector('#t-s2-group [data-nowo-ui-tree-retry]')).toBeNull();
      // A click retries too.
      mod.setTreeFetcher(async () => Promise.reject(new TypeError('x')));
      await mod.reloadTreeChildren(tree, 's2');
      mod.setTreeFetcher(async () => []);
      document.querySelector<HTMLElement>('#t-s2-group [data-nowo-ui-tree-retry]')!.click();
      await tick();
      await tick();
      expect(document.querySelector('#t-s2-group [data-nowo-ui-tree-retry]')).toBeNull();
      // Q-UT-10: an empty array keeps the node a parent with an empty group.
      expect(item('s2').getAttribute('aria-expanded')).toBe('true');
      expect(document.getElementById('t-s2-group')!.children).toHaveLength(0);
    });

    it('N3: a response redirected to another origin is refused (invalid)', async () => {
      const fetchMock = vi.spyOn(globalThis, 'fetch');
      const redirected = new Response('[]', { status: 200 });
      Object.defineProperty(redirected, 'url', { value: 'https://evil.example/tree' });
      const same = new Response('[{"id": "ok1", "label": "OK", "href": "/ok"}]', { status: 200 });
      Object.defineProperty(same, 'url', { value: `${ORIGIN}/tree/elsewhere` });
      fetchMock.mockResolvedValueOnce(redirected).mockResolvedValueOnce(same);
      mod.setTreeFetcher(null);
      await mod.setExpanded(item('s2'), true);
      expect(events.find((e) => e.type === 'nowo-ui:tree:load-error')?.detail).toMatchObject({ reason: 'invalid', status: 200 });
      await mod.setExpanded(item('s2'), false);
      await mod.setExpanded(item('s2'), true);
      expect(item('ok1').textContent).toBe('OK'); // a same-origin redirect is fine
    });

    it('a cross-origin children URL is not requested', async () => {
      const fetcher = vi.fn(async () => []);
      mod.setTreeFetcher(fetcher);
      document.getElementById('t-s2-group')!.dataset.nowoUiTreeChildrenUrl = 'https://evil.example/c';
      await mod.setExpanded(item('s2'), true);
      expect(fetcher).not.toHaveBeenCalled();
      expect(events.find((e) => e.type === 'nowo-ui:tree:load-error')?.detail).toMatchObject({ reason: 'invalid' });
    });

    it('the default fetcher sends a same-origin JSON request with a 15 s timeout signal', async () => {
      const timeout = vi.spyOn(AbortSignal, 'timeout');
      const fetchMock = vi.spyOn(globalThis, 'fetch');
      fetchMock.mockResolvedValueOnce(new Response('[]', { status: 200 }));
      fetchMock.mockResolvedValueOnce(new Response('x', { status: 404 }));
      fetchMock.mockResolvedValueOnce(new Response('{not json', { status: 200 }));
      const fresh = mod;
      fresh.setTreeFetcher(null);
      document.body.innerHTML = MARKUP;
      const t = document.getElementById('t')!;
      const reasons: unknown[] = [];
      t.addEventListener('nowo-ui:tree:load-error', (e) => reasons.push((e as CustomEvent).detail));
      const it1 = t.querySelector<HTMLElement>('[aria-owns="t-s1-group"]')!;
      await fresh.setExpanded(it1, true);
      expect(timeout).toHaveBeenCalledWith(15_000);
      const [url, init] = fetchMock.mock.calls[0]!;
      expect(url).toBe(`${ORIGIN}/tree/s1`);
      expect(init).toMatchObject({ credentials: 'same-origin', headers: { Accept: 'application/json' } });
      expect((init as RequestInit).signal).toBeInstanceOf(AbortSignal);
      const it2 = t.querySelector<HTMLElement>('[aria-owns="t-s2-group"]')!;
      await fresh.setExpanded(it2, true);
      await fresh.setExpanded(it2, false);
      await fresh.setExpanded(it2, true);
      expect(reasons).toEqual([
        { id: 's2', url: '/tree/s2', status: 404, reason: 'http', attempt: 1 },
        { id: 's2', url: '/tree/s2', status: 200, reason: 'invalid', attempt: 2 },
      ]);
    });
  });

  describe('drag and drop rules', () => {
    const data = { setData: vi.fn(), effectAllowed: '', dropEffect: '' };
    const drag = (type: string, target: Element, y = 0) => {
      const event = new Event(type, { bubbles: true, cancelable: true }) as DragEvent;
      Object.defineProperty(event, 'dataTransfer', { value: data });
      Object.defineProperty(event, 'clientY', { value: y });
      target.dispatchEvent(event);
      return event;
    };
    const rowOf = (id: string) => {
      const row = item(id).parentElement!;
      row.getBoundingClientRect = () => ({ top: 0, height: 40 }) as DOMRect;
      return row;
    };

    beforeEach(async () => {
      // The dataTransfer stub is shared by the block: start every test (and every re-run of the file) clean.
      data.setData.mockClear();
      await mod.setExpanded(item('s1'), true);
      events = [];
    });

    it('a board drops inside a folder or a space, between boards, never between spaces or folders', () => {
      vi.useFakeTimers();
      try {
        expect(drag('dragstart', item('f1')).defaultPrevented).toBe(false);
        expect(data.setData).not.toHaveBeenCalled(); // folders are not draggable
        drag('dragstart', item('b1'));
        expect(data.setData).toHaveBeenCalledWith('text/plain', 'b1');
        // Folder: inside and between allowed for boards.
        drag('dragover', rowOf('f1'), 20);
        expect(rowOf('f1').getAttribute('data-nowo-ui-tree-drop')).toBe('inside');
        vi.advanceTimersByTime(700);
        expect(item('f1').getAttribute('aria-expanded')).toBe('true'); // auto-expand where inside is allowed
        // Board b2: only between; the middle of the row falls back to the nearest edge.
        drag('dragover', rowOf('b2'), 25);
        expect(rowOf('b2').getAttribute('data-nowo-ui-tree-drop')).toBe('after');
        drag('dragover', rowOf('b2'), 15);
        expect(rowOf('b2').getAttribute('data-nowo-ui-tree-drop')).toBe('before');
        // Space s2: inside only; an edge falls back to inside, no auto-expand timer for edges.
        drag('dragover', rowOf('s2'), 2);
        expect(rowOf('s2').getAttribute('data-nowo-ui-tree-drop')).toBe('inside');
        drag('drop', rowOf('s2'), 2);
        expect(events.find((e) => e.type === 'nowo-ui:tree:drop')?.detail).toEqual({ id: 'b1', targetId: 's2', position: 'inside', parentId: 's2', index: null, kind: 'board', via: 'pointer' });
        expect(document.getElementById('t-s1-group')!.contains(node('b1'))).toBe(true); // the kit never moves the DOM
        // Folder dragged by a host that makes it draggable: spaces refuse folders between them (dropEffect none).
        item('f1').setAttribute('draggable', 'true');
        drag('dragstart', item('f1'));
        const over = drag('dragover', rowOf('b2'), 20);
        expect(over.defaultPrevented).toBe(false);
        expect(data.dropEffect).toBe('none');
        expect(rowOf('b2').hasAttribute('data-nowo-ui-tree-drop')).toBe(false);
        drag('dragend', item('f1'));
      } finally {
        vi.useRealTimers();
      }
    });

    it('drop between boards gives the parent and the index without the dragged node', () => {
      drag('dragstart', item('b3'));
      drag('dragover', rowOf('b1'), 2);
      drag('drop', rowOf('b1'), 2);
      expect(events[events.length - 1]?.detail).toEqual({ id: 'b3', targetId: 'b1', position: 'before', parentId: 's1', index: 1, kind: 'board', via: 'pointer' });
    });

    it('not onto the retry row nor into another tree', async () => {
      mod.setTreeFetcher(async () => Promise.reject(new TypeError('x')));
      await mod.setExpanded(item('s2'), true);
      drag('dragstart', item('b1'));
      const retry = document.querySelector<HTMLElement>('#t-s2-group [data-nowo-ui-tree-retry]')!.parentElement!;
      expect(drag('dragover', retry, 20).defaultPrevented).toBe(false);
      const other = document.createElement('ul');
      other.setAttribute('data-nowo-ui-tree', '');
      other.innerHTML = '<li data-nowo-ui-tree-node="z"><div class="nowo-ui-tree__row"><a data-nowo-ui-tree-item href="/z">Z</a></div></li>';
      document.body.append(other);
      expect(drag('dragover', other.querySelector('.nowo-ui-tree__row')!, 20).defaultPrevented).toBe(false);
    });

    it('keyboard moves obey the same rules (WCAG 2.5.7) and a refused move only announces', () => {
      // b1 up: before f1 (a folder accepts boards between) — allowed.
      key(item('b1'), 'ArrowUp', { altKey: true });
      expect(events[events.length - 1]).toEqual({ type: 'nowo-ui:tree:move', detail: { id: 'b1', direction: 'up', targetId: 'f1', position: 'before', parentId: 's1', index: 0, kind: 'board', via: 'keyboard' } });
      // b1 in: inside the previous sibling f1.
      key(item('b1'), 'ArrowRight', { altKey: true });
      expect(events[events.length - 1]?.detail).toMatchObject({ direction: 'in', targetId: 'f1', position: 'inside', parentId: 'f1', index: null });
      // b2 down: after b3.
      key(item('b2'), 'ArrowDown', { altKey: true });
      expect(events[events.length - 1]?.detail).toMatchObject({ targetId: 'b3', position: 'after', parentId: 's1', index: 3 });
      const before = events.length;
      // b2 in: inside the board b1 — boards accept boards only between: refused.
      expect(key(item('b2'), 'ArrowRight', { altKey: true }).defaultPrevented).toBe(true);
      // b1 out: after the space s1 — spaces accept boards only inside: refused (a board never lands between spaces).
      key(item('b1'), 'ArrowLeft', { altKey: true });
      // b3 down: nothing below — refused (not a 2.24 tree).
      key(item('b3'), 'ArrowDown', { altKey: true });
      // f1 is not draggable.
      key(item('f1'), 'ArrowDown', { altKey: true });
      expect(events.length).toBe(before);
      expect(live()).toBe('No se puede mover aquí.');
      // A cancelled move: the host said no (the event is cancellable).
      tree.addEventListener('nowo-ui:tree:move', (e) => e.preventDefault(), { once: true });
      key(item('b2'), 'ArrowUp', { altKey: true });
      expect(events.slice(before).map((e) => (e.detail as { targetId: string }).targetId)).toEqual(['b1']);
    });

    it('a tree where nothing drags ignores Alt+arrows (2.88 behaviour)', () => {
      tree.querySelectorAll('[draggable="true"]').forEach((el) => el.setAttribute('draggable', 'false'));
      expect(key(item('b1'), 'ArrowUp', { altKey: true }).defaultPrevented).toBe(false);
      expect(live()).toBe('');
    });
  });

  describe('helpers', () => {
    it('setTreeNodeBusy, focusTreeNode, reloadTreeChildren', async () => {
      await mod.setExpanded(item('s1'), true);
      expect(mod.setTreeNodeBusy(tree, 'b1', true)).toBe(true);
      expect(item('b1').getAttribute('aria-busy')).toBe('true');
      expect(node('b1').hasAttribute('data-nowo-ui-tree-busy')).toBe(true);
      mod.setTreeNodeBusy(tree, 'b1', false);
      expect(item('b1').hasAttribute('aria-busy')).toBe(false);
      expect(mod.setTreeNodeBusy(tree, 'nope', true)).toBe(false);

      await mod.setExpanded(item('s1'), false);
      events = [];
      expect(mod.focusTreeNode(tree, 'b2')).toBe(true);
      expect(item('s1').getAttribute('aria-expanded')).toBe('true');
      expect(document.activeElement).toBe(item('b2'));
      expect(item('b2').tabIndex).toBe(0);
      expect(events).toEqual([{ type: 'nowo-ui:tree:toggle', detail: { id: 's1', expanded: true } }]);
      expect(mod.focusTreeNode(tree, 'nope')).toBe(false);

      mod.setTreeFetcher(async () => [{ id: 'r1', label: 'Reloaded', href: '/r1' }]);
      await mod.reloadTreeChildren(tree, 's1');
      expect(document.getElementById('t-s1-group')!.querySelectorAll('[data-nowo-ui-tree-node]')).toHaveLength(1);
      expect(item('r1').textContent).toBe('Reloaded');
      // Collapsed: reloads on the next expand.
      await mod.setExpanded(item('s1'), false);
      mod.setTreeFetcher(async () => [{ id: 'r2', label: 'Later', href: '/r2' }]);
      await mod.reloadTreeChildren(tree, 's1');
      expect(document.getElementById('t-s1-group')!.children).toHaveLength(0);
      await mod.setExpanded(item('s1'), true);
      expect(item('r2').textContent).toBe('Later');
      await mod.reloadTreeChildren(tree, 'nope');
    });
  });
});
