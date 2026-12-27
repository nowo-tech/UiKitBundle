import { describe, expect, it } from 'vitest';
import {
  allowedZones,
  isWellFormedText,
  MAX_ROWS,
  normaliseTreeDrop,
  normaliseTreeNode,
  normaliseTreeRows,
  parseTreeDropRules,
  resolveZone,
  safeTreeAttrs,
  sameOriginUrl,
  treeDomId,
  treeDomKey,
  treeDropRulesAttr,
  treeKind,
} from './nowo-ui-tree-core';

const ORIGIN = window.location.origin;

describe('nowo-ui-tree-core: DOM ids (same encoding as TreeNodes::domKey())', () => {
  it('keeps letters, digits and "-" and encodes every other byte injectively', () => {
    expect(treeDomKey('board-12')).toBe('board-12');
    expect(treeDomKey('fav:board:1')).toBe('fav_3Aboard_3A1');
    expect(treeDomKey('fav_board_1')).toBe('fav_5Fboard_5F1');
    expect(treeDomKey('a b/<c>')).toBe('a_20b_2F_3Cc_3E');
    expect(treeDomKey('é')).toBe('_C3_A9');
    const ids = ['fav:board:1', 'fav-board-1', 'fav_board_1', 'fav_3Aboard_3A1'];
    expect(new Set(ids.map(treeDomKey)).size).toBe(ids.length);
    expect(treeDomId('t', 'fav:board:1', 'group')).toBe('t-fav_3Aboard_3A1-group');
  });
});

describe('nowo-ui-tree-core: drop rules (same defaults as nowo_ui_tree_drop())', () => {
  it('normalises every accepted shape', () => {
    expect(normaliseTreeDrop(undefined)).toEqual({ '*': ['inside', 'before', 'after'] });
    expect(normaliseTreeDrop(null)).toEqual({ '*': ['inside', 'before', 'after'] });
    expect(normaliseTreeDrop('none')).toEqual({ '*': [] });
    expect(normaliseTreeDrop('inside')).toEqual({ '*': ['inside'] });
    expect(normaliseTreeDrop('between')).toEqual({ '*': ['before', 'after'] });
    expect(normaliseTreeDrop(['between', 'inside', 'inside'])).toEqual({ '*': ['inside', 'before', 'after'] });
    expect(normaliseTreeDrop('everywhere')).toEqual({ '*': [] });
    expect(normaliseTreeDrop(7)).toEqual({ '*': [] });
    expect(normaliseTreeDrop({ board: 'inside', folder: ['inside', 'between'], 'bad kind': 'inside', '*': 'none' })).toEqual({ board: ['inside'], folder: ['inside', 'before', 'after'], '*': [] });
  });

  it('round-trips through the attribute and matches the dragged kind', () => {
    const rules = normaliseTreeDrop({ board: 'inside', '*': 'between' });
    const attr = treeDropRulesAttr(rules);
    expect(attr).toBe('board:inside before after');
    expect(parseTreeDropRules(attr)).toEqual(rules);
    expect(treeDropRulesAttr({ '*': [] })).toBe('none');
    expect(parseTreeDropRules('none')).toEqual({});
    expect(parseTreeDropRules(null)).toEqual({ '*': ['inside', 'before', 'after'] });
    expect(parseTreeDropRules('inside bogus x:y board:inside board:inside')).toEqual({ '*': ['inside'], board: ['inside'] });
    expect(allowedZones(rules, 'board')).toEqual(['inside']);
    expect(allowedZones(rules, 'folder')).toEqual(['before', 'after']);
    expect(allowedZones(rules, null)).toEqual(['before', 'after']);
    expect(allowedZones({ board: ['inside'] }, 'folder')).toEqual([]);
    expect(allowedZones({ board: ['inside'] }, null)).toEqual([]);
  });

  it('falls back to the nearest allowed zone, or none', () => {
    expect(resolveZone('before', ['inside', 'before', 'after'], false)).toBe('before');
    expect(resolveZone('before', ['after', 'inside'], false)).toBe('inside');
    expect(resolveZone('after', ['before'], true)).toBe('before');
    expect(resolveZone('inside', ['before', 'after'], true)).toBe('after');
    expect(resolveZone('inside', ['before', 'after'], false)).toBe('before');
    expect(resolveZone('inside', [], false)).toBeNull();
  });

  it('prototype names never act as kinds or rules (no throw)', () => {
    for (const name of ['__proto__', 'constructor', 'prototype']) expect(treeKind(name)).toBeNull();
    expect(treeKind('toString')).toBe('toString');
    const rules = normaliseTreeDrop(JSON.parse('{"__proto__": "inside", "constructor": "between", "toString": "inside"}'));
    expect(Object.keys(rules)).toEqual(['toString']);
    expect(Object.getPrototypeOf(rules)).toBe(Object.prototype);
    expect(allowedZones({}, 'toString')).toEqual([]);
    expect(allowedZones({}, 'constructor')).toEqual([]);
    expect(allowedZones({}, '__proto__')).toEqual([]);
    expect(allowedZones({}, null)).toEqual([]);
    const parsed = parseTreeDropRules('__proto__:inside constructor:before toString:after hasOwnProperty:inside');
    expect(parsed).toEqual({ toString: ['after'], hasOwnProperty: ['inside'] });
    expect(Object.getPrototypeOf(parsed)).toBe(Object.prototype);
    expect(allowedZones(parsed, 'valueOf')).toEqual([]);
  });

  it('accepts only valid kinds', () => {
    expect(treeKind('board')).toBe('board');
    expect(treeKind('a_b-1')).toBe('a_b-1');
    expect(treeKind('')).toBeNull();
    expect(treeKind('a b')).toBeNull();
    expect(treeKind('x'.repeat(51))).toBeNull();
    expect(treeKind(3)).toBeNull();
  });
});

describe('nowo-ui-tree-core: origins', () => {
  it('keeps same-origin URLs (absolute) and refuses every other origin or scheme', () => {
    expect(sameOriginUrl('/a?b=1')).toBe(`${ORIGIN}/a?b=1`);
    expect(sameOriginUrl('a/b')).toMatch(new RegExp(`^${ORIGIN}/`));
    expect(sameOriginUrl(`${ORIGIN}/x`)).toBe(`${ORIGIN}/x`);
    expect(sameOriginUrl('#top')).toMatch(/#top$/);
    for (const bad of ['https://evil.example/x', '//evil.example/x', '/\\evil.example/x', 'javascript:alert(1)', ' javascript:alert(1)', 'data:text/html,x', 'blob:https://evil.example/1', 'http://[::1', 'mailto:a@b.c']) {
      expect(sameOriginUrl(bad), bad).toBeNull();
    }
    expect(sameOriginUrl(42)).toBeNull();
    expect(sameOriginUrl('/x'.repeat(2000))).toBeNull();
  });

  it('isWellFormedText works natively and with the fallback', () => {
    const proto = String.prototype as unknown as { isWellFormed?: () => boolean };
    const native = proto.isWellFormed;
    for (const run of [false, true]) {
      if (run) delete proto.isWellFormed;
      try {
        expect(isWellFormedText('abc😀')).toBe(true);
        expect(isWellFormedText('a\uD800')).toBe(false);
        expect(isWellFormedText('\uDC00')).toBe(false);
        expect(isWellFormedText('\uD800x')).toBe(false);
      } finally {
        if (native) proto.isWellFormed = native;
      }
    }
  });

  it('works without URL.parse (older engines)', () => {
    const parse = URL.parse;
    // @ts-expect-error simulate an engine without URL.parse
    URL.parse = undefined;
    try {
      expect(sameOriginUrl('/a')).toBe(`${ORIGIN}/a`);
      expect(sameOriginUrl('http://[::1')).toBeNull();
      expect(sameOriginUrl('https://evil.example/')).toBeNull();
    } finally {
      URL.parse = parse;
    }
  });
});

describe('nowo-ui-tree-core: attribute allow-list', () => {
  it('keeps the allowed attributes and drops the rest', () => {
    const raw = {
      class: 'a b<c d',
      title: 'T',
      lang: 'es-ES',
      dir: 'rtl',
      translate: 'no',
      hreflang: 'fr',
      target: '_blank',
      'aria-label': 'Board One, 3 open',
      'aria-description': 'Shared',
      'data-sort': '3',
      'data-flag': true,
      'data-off': false,
      'data-null': null,
      onclick: 'x()',
      style: 'color:red',
      id: 'x',
      href: '/x',
      src: '/x',
      role: 'button',
      tabindex: '0',
      'aria-level': '9',
      'aria-expanded': 'true',
      'aria-owns': 'x',
      'aria-current': 'page',
      'data-nowo-ui-tree-node': 'z',
      'data-controller': 'x',
      'data-action': 'click->x#y',
      'data-x-target': 'y',
      'data-x-value': 'y',
      'data-turbo-frame': 'f',
      'data-bs-toggle': 'modal',
      'data-hx-get': '/x',
      'data-next-url': '/x',
      'data-href': '/x',
      'hx-get': '/x',
      'xlink:href': '/x',
      'dir2': 'x',
      'data-obj': { a: 1 },
      'data-long': 'x'.repeat(501),
    };
    expect(Object.fromEntries(safeTreeAttrs(raw, 'link'))).toEqual({
      class: 'a d',
      title: 'T',
      lang: 'es-ES',
      dir: 'rtl',
      translate: 'no',
      hreflang: 'fr',
      target: '_blank',
      'aria-label': 'Board One, 3 open',
      'aria-description': 'Shared',
      'data-sort': '3',
      'data-flag': '',
    });
    // `raw` has more than 32 entries, so its last ones (data-next-url onwards) were never read above. Read alone (2.92),
    // a same-origin URL data-* passes with its value as sent; another origin is refused.
    expect(safeTreeAttrs({ 'data-next-url': '/x', 'data-href': 'https://evil.example/x' }, 'link')).toEqual([['data-next-url', '/x']]);
    const item = Object.fromEntries(safeTreeAttrs(raw, 'item'));
    expect(item['aria-label']).toBeUndefined();
    expect(item.target).toBeUndefined();
    expect(item.hreflang).toBeUndefined();
    expect(item.title).toBeUndefined(); // N6: the li has role none
    expect(item['aria-description']).toBeUndefined();
    expect(item.lang).toBe('es-ES');
    expect(safeTreeAttrs({ dir: 'up', lang: '1', target: 'frame', translate: 'maybe', class: '<>' }, 'link')).toEqual([]);
    expect(safeTreeAttrs('x', 'link')).toEqual([]);
    // Prototype names are plain unknown attributes: dropped, no throw.
    const proto = JSON.parse('{"__proto__": "x", "constructor": "y", "toString": "z", "hasOwnProperty": "w", "title": "T"}');
    expect(safeTreeAttrs(proto, 'item')).toEqual([]);
    expect(safeTreeAttrs(proto, 'link')).toEqual([['title', 'T']]);
    expect(safeTreeAttrs(['class'], 'link')).toEqual([]);
  });
});

describe('nowo-ui-tree-core: lazy node schema', () => {
  it('reads both key cases (camelCase wins) and checks every value', () => {
    const node = normaliseTreeNode({
      id: 'b1',
      label: 'Board <i>1</i>',
      href: '/b/1',
      has_children: false,
      hasChildren: true,
      children_url: 'https://evil.example/c',
      childrenUrl: '/c?p=b1',
      icon: '📋',
      current: true,
      badge: 3,
      badge_label: '3 open tasks',
      item_attr: { class: 'x' },
      linkAttr: { title: 'T' },
      link_attr: { title: 'ignored' },
      actions: 'board',
      draggable: true,
      drop: { board: 'between' },
      drag_kind: 'board',
    });
    expect(node).toEqual({
      id: 'b1',
      label: 'Board <i>1</i>',
      href: `${ORIGIN}/b/1`,
      hasChildren: true,
      childrenUrl: `${ORIGIN}/c?p=b1`,
      icon: '📋',
      current: true,
      badge: '3',
      badgeLabel: '3 open tasks',
      itemAttr: [['class', 'x']],
      linkAttr: [['title', 'T']],
      actions: 'board',
      draggable: true,
      drop: { board: ['before', 'after'] },
      dragKind: 'board',
    });
  });

  it('defaults and refusals', () => {
    const node = normaliseTreeNode({ id: 7, label: 'L', href: 'https://evil.example/', childrenUrl: '//evil.example/c', actions: false, draggable: 'yes', badge: '', icon: 5 })!;
    expect(node.id).toBe('7');
    expect(node.href).toBe('#');
    expect(node.childrenUrl).toBeNull();
    expect(node.actions).toBe(false);
    expect(node.draggable).toBeUndefined();
    expect(node.drop).toBeNull();
    expect(node.badge).toBeNull();
    expect(node.icon).toBe('5');
    expect(node.current).toBe(false);
    expect(normaliseTreeNode({ id: 'x', label: 'L', href: '/', actions: 'not a key' })!.actions).toBeNull();
    expect(normaliseTreeNode({ id: 'x', label: 'L', href: '/', drop: null })!.drop).toEqual({ '*': ['inside', 'before', 'after'] });
    // N2: ids with a lone surrogate are dropped (they cannot be encoded the same way on both sides).
    expect(normaliseTreeNode({ id: 'a\uD800', label: 'L', href: '/' })).toBeNull();
    expect(normaliseTreeNode({ id: '\uDC00b', label: 'L', href: '/' })).toBeNull();
    expect(normaliseTreeNode({ id: '😀', label: 'L', href: '/' })!.id).toBe('😀');
    for (const bad of [null, 'x', [], { label: 'L', href: '/' }, { id: '', label: 'L', href: '/' }, { id: 'x'.repeat(201), label: 'L', href: '/' }, { id: 'x', label: '', href: '/' }, { id: 'x', label: 'x'.repeat(501), href: '/' }, { id: 'x', label: 'L' }, { id: 'x', label: 'L', href: 5 }, { id: Infinity, label: 'L', href: '/' }]) {
      expect(normaliseTreeNode(bad), JSON.stringify(bad)).toBeNull();
    }
  });

  it('a body that is not an array is invalid; rows are capped, deduplicated and filtered', () => {
    expect(normaliseTreeRows({})).toBeNull();
    expect(normaliseTreeRows(null)).toBeNull();
    expect(normaliseTreeRows('[]')).toBeNull();
    expect(normaliseTreeRows([])).toEqual([]);
    const rows = normaliseTreeRows([{ id: 'a', label: 'A', href: '/a' }, { id: 'a', label: 'Again', href: '/a' }, { bad: 1 }, { id: 'b', label: 'B', href: '/b' }])!;
    expect(rows.map((r) => r.label)).toEqual(['A', 'B']);
    const many = Array.from({ length: MAX_ROWS + 20 }, (_, i) => ({ id: `n${i}`, label: `N${i}`, href: '/' }));
    expect(normaliseTreeRows(many)).toHaveLength(MAX_ROWS);
  });
});
