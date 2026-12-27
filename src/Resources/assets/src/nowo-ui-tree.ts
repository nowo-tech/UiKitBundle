/**
 * Tree view (2.24, partial `tree`): the WAI-ARIA APG navigation treeview over server-rendered markup.
 *
 * Markup (from `_tree.html.twig`): `ul[role=tree][data-nowo-ui-tree]`, `li[role=none][data-nowo-ui-tree-node]`, each with
 * an `a[role=treeitem][data-nowo-ui-tree-item]` (aria-level / setsize / posinset, aria-expanded on parents, aria-owns
 * of its `ul[role=group]`) and an optional decorative toggle `[data-nowo-ui-tree-toggle]`.
 *
 * - One tab stop (roving tabindex). Down / Up: next / previous visible item; Right: expand, then first child; Left:
 *   collapse, then parent; Home / End; `*` expands the siblings; printable characters jump to the next item whose
 *   label starts with them (type-ahead, only while focus is on a treeitem); Enter follows the link (native).
 * - Lazy children (2.89 schema, nowo-ui-tree-core.ts): a group with `data-nowo-ui-tree-children-url` is filled on first
 *   expand from a JSON array (DOM APIs and textContent only, never HTML from the server; same-origin URLs only; 15 s
 *   timeout; one request per group at a time). A failure emits the cancellable `nowo-ui:tree:load-error`
 *   {id, url, status, reason: http|network|timeout|invalid, attempt}; unless cancelled, a "Couldn't load · Retry"
 *   treeitem is added to the group and the failure is announced politely (focus stays). Enter, Space or a click on it
 *   retries; collapsing and expanding retries too. There is no success event.
 * - Actions of lazy nodes: `<template data-nowo-ui-tree-actions="key">` (partial option `lazy_actions`) cloned per node,
 *   placeholders {id} {href} {label} filled as text. Shift+F10 or the ContextMenu key moves focus from a treeitem into
 *   its actions, Escape brings it back; action controls keep tabindex -1.
 * - Moves (the script never moves the DOM; the host moves and re-renders): per node `draggable`, `drag_kind` and drop
 *   rules (`data-nowo-ui-tree-drop-rules`). Alt+arrows emit the cancellable `nowo-ui:tree:move` {id, direction:
 *   up|down|in|out, targetId, position, parentId, index, kind, via: 'keyboard'}; a pointer drop emits
 *   `nowo-ui:tree:drop` {id, targetId, position: before|after|inside, parentId, index, kind, via: 'pointer'}. Both obey
 *   the same rules; a refused keyboard move emits nothing and announces "Can't move here.".
 * - 2.92 node context menu: Shift+F10, the ContextMenu key or a right-click on a node row emits the cancelable
 *   `nowo-ui:tree:menu` {id, nodeId, element (the treeitem), via: keyboard|pointer, clientX, clientY} (null from the
 *   keyboard). Cancelled: the host opens its menu, the browser's is suppressed and Shift+F10 does not enter the actions.
 *   Not cancelled: nothing changes (native menu; Shift+F10 still enters the row's actions). Shift + right-click keeps
 *   the native menu. Lazy `item_attr` / `link_attr` follow safeTreeAttrs() (nowo-ui-tree-core.ts).
 * - `nowo-ui:tree:toggle` {id, expanded} after a fold change (persist it). `announceTree(root, text)` says a result in
 *   the root's polite live region. Helpers: setTreeNodeBusy(), reloadTreeChildren(), focusTreeNode().
 * - 2.91: lazy rows carry the public styling hooks of the partial: `data-nowo-ui-tree-label` on the label span and
 *   `data-nowo-ui-tree-badge` on the badge span (docs/THEMING.md "Tree").
 * - Delegated listeners, no inline handlers or style attributes (strict CSP).
 */

import { announceScript } from './script-banner';
import { importForPage, sanitizeElement } from './nowo-ui-fragment-filter';
import {
  allowedZones,
  normaliseTreeRows,
  parseTreeDropRules,
  resolveZone,
  sameOriginUrl,
  treeDomId,
  treeDomKey,
  treeDropRulesAttr,
  type TreeNodeData,
  type TreeZone,
} from './nowo-ui-tree-core';

declare const __UI_KIT_BUILD_TIME__: string;

announceScript('ui-kit/tree', typeof __UI_KIT_BUILD_TIME__ !== 'undefined' ? __UI_KIT_BUILD_TIME__ : undefined);

export const TREE = '[data-nowo-ui-tree]';
export const ITEM = '[data-nowo-ui-tree-item]';
export const NODE = '[data-nowo-ui-tree-node]';

export type TreeMoveDirection = 'up' | 'down' | 'in' | 'out';
export type TreeDropPosition = TreeZone;
/** @deprecated 2.89: lazy rows follow the schema of normaliseTreeNode() (nowo-ui-tree-core.ts). */
export type TreeChild = { id: string; label: string; href: string; hasChildren?: boolean; childrenUrl?: string; badge?: string };
export type TreeLoadErrorReason = 'http' | 'network' | 'timeout' | 'invalid';
export type TreeLoadErrorDetail = { id: string; url: string; status: number | null; reason: TreeLoadErrorReason; attempt: number };
export type TreeMoveDetail = {
  id: string;
  direction: TreeMoveDirection;
  targetId: string | null;
  position: TreeDropPosition | null;
  parentId: string | null;
  index: number | null;
  kind: string | null;
  via: 'keyboard';
};
/**
 * `nowo-ui:tree:menu` (2.92, cancelable): a node's context menu was asked for. `id` and `nodeId` are the same node id
 * (`id` as in the other tree events); `element` is the treeitem; `clientX` / `clientY` are the pointer position (null
 * from the keyboard: anchor the menu to `element`).
 */
export type TreeMenuDetail = { id: string; nodeId: string; element: HTMLElement; via: 'keyboard' | 'pointer'; clientX: number | null; clientY: number | null };
export type TreeDropDetail = { id: string; targetId: string; position: TreeDropPosition; parentId: string | null; index: number | null; kind: string | null; via: 'pointer' };

/** Timeout of one children request (Q-UT-9: no automatic retry). */
export const TREE_LOAD_TIMEOUT_MS = 15_000;

/** A failed children request, with its reason (thrown by the default fetcher; a custom one may throw it too). */
export class TreeLoadError extends Error {
  constructor(
    readonly reason: TreeLoadErrorReason,
    readonly status: number | null = null,
  ) {
    super(reason === 'http' && status !== null ? String(status) : reason);
    this.name = 'TreeLoadError';
  }
}

type Fetcher = (url: string, init: { signal: AbortSignal }) => Promise<unknown>;
const defaultFetcher: Fetcher = async (url, { signal }) => {
  const res = await fetch(url, { credentials: 'same-origin', headers: { Accept: 'application/json' }, signal });
  if (!res.ok) throw new TreeLoadError('http', res.status);
  // A redirect to another origin is refused (same-origin redirects are fine).
  if (res.url && sameOriginUrl(res.url) === null) throw new TreeLoadError('invalid', res.status);
  try {
    return await res.json();
  } catch {
    throw new TreeLoadError('invalid', res.status);
  }
};
let fetcher: Fetcher = defaultFetcher;

/**
 * Replaces the JSON loader (tests, hosts with their own transport); null restores the built-in one. It gets the timeout
 * signal as a second argument.
 */
export function setTreeFetcher(next: Fetcher | ((url: string) => Promise<unknown>) | null): void {
  fetcher = (next ?? defaultFetcher) as Fetcher;
}

const DEFAULT_LABELS = {
  loadError: 'Couldn’t load',
  loadErrorAnnounce: 'Couldn’t load the items of %label%.',
  moveUnavailable: 'Can’t move here.',
  retry: 'Retry',
};
const LABEL_ATTRS: Record<keyof typeof DEFAULT_LABELS, string> = {
  loadError: 'nowoUiTreeLabelLoadError',
  loadErrorAnnounce: 'nowoUiTreeLabelLoadErrorAnnounce',
  moveUnavailable: 'nowoUiTreeLabelMoveUnavailable',
  retry: 'nowoUiTreeLabelRetry',
};
/** A text the server printed on the root (translated), else the English default. */
const label = (tree: HTMLElement, key: keyof typeof DEFAULT_LABELS): string => tree.dataset[LABEL_ATTRS[key]] || DEFAULT_LABELS[key];

const FOCUSABLE = 'a[href], button, input, select, textarea, summary, [tabindex], [contenteditable]:not([contenteditable="false"])';

const treeOf = (el: Element): HTMLElement | null => el.closest<HTMLElement>(TREE);
const nodeOf = (item: Element): HTMLElement | null => item.closest<HTMLElement>(NODE);
const nodeId = (node: Element | null): string => (node as HTMLElement | null)?.dataset.nowoUiTreeNode ?? '';
const itemOfNode = (node: Element): HTMLElement | null => node.querySelector<HTMLElement>(':scope > .nowo-ui-tree__row > [data-nowo-ui-tree-item]');
const groupOf = (item: HTMLElement): HTMLElement | null => {
  const id = item.getAttribute('aria-owns');
  return id ? item.ownerDocument.getElementById(id) : null;
};
const isParent = (item: HTMLElement): boolean => item.hasAttribute('aria-expanded');
const isExpanded = (item: HTMLElement): boolean => item.getAttribute('aria-expanded') === 'true';
const labelText = (item: Element): string => (item.querySelector('.nowo-ui-tree__label')?.textContent ?? '').trim();

/** The tree's id, given one when the markup has none (lazy DOM ids are prefixed with it). */
function treeIdOf(tree: HTMLElement): string {
  if (!tree.id) tree.id = `nowo-ui-tree-${crypto.getRandomValues(new Uint32Array(1))[0]!.toString(36)}`;
  return tree.id;
}

/** The node with this id in the tree, or null. */
function findNode(tree: HTMLElement, id: string): HTMLElement | null {
  return tree.querySelector<HTMLElement>(`[data-nowo-ui-tree-node="${CSS.escape(id)}"]`);
}

/** Items whose ancestors are all expanded, in document order. */
export function visibleItems(tree: HTMLElement): HTMLElement[] {
  return [...tree.querySelectorAll<HTMLElement>(ITEM)].filter((item) => {
    for (let group = item.closest('[role="group"]'); group && tree.contains(group); group = group.parentElement?.closest('[role="group"]') ?? null) {
      if ((group as HTMLElement).hidden) return false;
    }
    return true;
  });
}

function focusItem(tree: HTMLElement, item: HTMLElement): void {
  tree.querySelectorAll<HTMLElement>(ITEM).forEach((el) => {
    el.tabIndex = el === item ? 0 : -1;
  });
  item.focus();
}

/** The parent treeitem of an item, or null at the top level. */
export function parentItem(item: HTMLElement): HTMLElement | null {
  const group = item.closest('[role="group"]');
  return group ? (item.ownerDocument.querySelector<HTMLElement>(`[aria-owns="${CSS.escape(group.id)}"]`) ?? null) : null;
}

function emit<T>(tree: HTMLElement, name: string, detail: T, cancelable = false): boolean {
  return tree.dispatchEvent(new CustomEvent<T>(name, { bubbles: true, cancelable, detail }));
}

/** Says `text` in the tree's polite live region (created on first use). */
export function announceTree(tree: HTMLElement, text: string): void {
  let live = tree.parentElement?.querySelector<HTMLElement>(':scope > [data-nowo-ui-tree-live]') ?? null;
  if (!live) {
    live = tree.ownerDocument.createElement('div');
    live.className = 'visually-hidden';
    live.setAttribute('data-nowo-ui-tree-live', '');
    live.setAttribute('role', 'status');
    tree.after(live);
  }
  live.textContent = text;
}

/** Console warnings only on trees the server marked `data-nowo-ui-tree-debug` (the host's debug mode). */
function debugWarn(tree: HTMLElement, message: string): void {
  if (tree.hasAttribute('data-nowo-ui-tree-debug')) console.warn(`UiKit tree #${tree.id}: ${message}`);
}

/* ---------------------------------------------------------------- lazy actions (template clone) */

const PLACEHOLDER = /\{(id|href|label)\}|%7B(id|href|label)%7D/gi;
const hasPlaceholder = (value: string): boolean => value.search(PLACEHOLDER) !== -1;
const URL_ATTRS = new Set(['href', 'xlink:href', 'src', 'action', 'formaction', 'poster', 'cite', 'data', 'background', 'ping']);
const LIST_URL_ATTRS = new Set(['srcset', 'imagesrcset']);
const IDREF_ATTRS = new Set(['id', 'for', 'form', 'list', 'headers', 'anchor', 'popovertarget', 'commandfor', 'interestfor', 'aria-controls', 'aria-labelledby', 'aria-describedby', 'aria-owns', 'aria-activedescendant', 'aria-details', 'aria-errormessage', 'aria-flowto']);
/** SafeAttributes::URL_ATTRIBUTE (PHP), plus htmx URL attributes and the wider data-* names of the lazy allow-list. */
const SAFE_ATTRIBUTES_URL = /^(?:href|xlink:href|src|action|formaction|data|poster|background|cite|ping|data-(?:redirect|location|(?:.*[-_.:])?(?:[a-z]*url|href|src|uri|link|path)(?:-value)?))$/;
const HX_URL = /^(?:data-)?hx-(?:get|post|put|patch|delete|push-url|replace-url)$/;
const isUrlAttribute = (name: string): boolean =>
  URL_ATTRS.has(name) || SAFE_ATTRIBUTES_URL.test(name) || HX_URL.test(name) || (name.startsWith('data-') && /(?:href|src|url|uri|link|path|action|location|redirect)/.test(name.slice(5)));
/** A value the URL parser reads as a dot segment (`.`, `..`, `%2e`…): it would climb out of the template's path. */
const isDotSegment = (value: string): boolean => /^(?:\.|%2e){1,2}$/i.test(value);

function fill(value: string, values: Record<string, string>, encode: (v: string) => string): string {
  return value.replace(PLACEHOLDER, (_m, a?: string, b?: string) => encode(values[(a ?? b ?? '').toLowerCase()] ?? ''));
}

/** Fills the placeholders of one cloned element's attributes (text, ids, encoded and origin-checked URLs). */
function fillAttributes(el: Element, values: Record<string, string>, idKey: string): void {
  for (const name of el.getAttributeNames()) {
    const lower = name.toLowerCase();
    const value = el.getAttribute(name) ?? '';
    if (lower === 'id' && !/\{id\}/i.test(value)) {
      el.removeAttribute(name); // a fixed id would repeat on every lazy node
      continue;
    }
    if (!hasPlaceholder(value)) continue;
    if (isUrlAttribute(lower)) {
      // A leading {href} is the node's checked URL as is (`{href}?edit=1`); every other placeholder is encoded. A value
      // that is a dot segment once filled (`..` as a label) would change the template's path: the attribute is unsafe.
      let dots = false;
      const encode = (v: string): string => {
        if (isDotSegment(v)) dots = true;
        return encodeURIComponent(v);
      };
      const lead = /^(?:\{href\}|%7Bhref%7D)/i.exec(value);
      const filled = lead ? (values.href ?? '#') + fill(value.slice(lead[0].length), values, encode) : fill(value, values, encode);
      const safe = dots ? null : filled === '#' ? '#' : sameOriginUrl(filled);
      if (safe !== null) el.setAttribute(name, safe);
      else if (lower === 'href') el.setAttribute(name, '#');
      else el.removeAttribute(name);
    } else if (LIST_URL_ATTRS.has(lower)) {
      el.removeAttribute(name);
    } else if (IDREF_ATTRS.has(lower)) {
      el.setAttribute(name, fill(value, { ...values, id: idKey }, (v) => v));
    } else {
      el.setAttribute(name, fill(value, values, (v) => v));
    }
  }
}

/** The actions of one lazy node, from the tree's `<template data-nowo-ui-tree-actions="key">`, or null. */
export function cloneTreeActions(tree: HTMLElement, key: string, node: Pick<TreeNodeData, 'id' | 'href' | 'label'>): DocumentFragment | null {
  const template = [...tree.querySelectorAll<HTMLTemplateElement>(':scope > template[data-nowo-ui-tree-actions]')].find((t) => t.dataset.nowoUiTreeActions === key);
  if (!template) return null;
  const fragment = importForPage(template.content.cloneNode(true) as DocumentFragment);
  const values = { id: node.id, href: node.href, label: node.label };
  const idKey = `${treeIdOf(tree)}-${treeDomKey(node.id)}`;
  const walker = document.createTreeWalker(fragment, NodeFilter.SHOW_TEXT);
  for (let text = walker.nextNode(); text; text = walker.nextNode()) {
    if (text.nodeValue && hasPlaceholder(text.nodeValue)) text.nodeValue = fill(text.nodeValue, values, (v) => v);
  }
  fragment.querySelectorAll('*').forEach((el) => fillAttributes(el, values, idKey));
  [...fragment.children].forEach((el) => sanitizeElement(el));
  fragment.querySelectorAll<HTMLElement>(FOCUSABLE).forEach((el) => el.setAttribute('tabindex', '-1'));
  return fragment;
}

/** Focusable controls of a treeitem's row outside the treeitem (its actions). */
function actionControls(item: HTMLElement): HTMLElement[] {
  const row = item.parentElement;
  if (!row) return [];
  return [...row.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
    (el) => el !== item && !item.contains(el) && !el.closest('[hidden], [inert]') && !(el as HTMLButtonElement).disabled && !el.matches('[data-nowo-ui-tree-toggle]'),
  );
}

/** `aria-keyshortcuts="Shift+F10"` on treeitems whose row has actions (server- or script-built). */
function markActionShortcuts(root: ParentNode): void {
  root.querySelectorAll<HTMLElement>(ITEM).forEach((item) => {
    if (!item.hasAttribute('aria-keyshortcuts') && actionControls(item).length > 0) item.setAttribute('aria-keyshortcuts', 'Shift+F10');
  });
}

/* ---------------------------------------------------------------- lazy children */

type BuildContext = { tree: HTMLElement; movable: boolean; hasCurrent: boolean };

function buildChild(doc: Document, child: TreeNodeData, level: number, index: number, size: number, ctx: BuildContext): HTMLLIElement {
  const treeId = treeIdOf(ctx.tree);
  const li = doc.createElement('li');
  li.setAttribute('role', 'none');
  li.className = 'nowo-ui-tree__item';
  for (const [name, value] of child.itemAttr) {
    if (name === 'class') li.classList.add(...value.split(' '));
    else li.setAttribute(name, value);
  }
  li.dataset.nowoUiTreeNode = child.id;
  if (child.dragKind) li.dataset.nowoUiTreeKind = child.dragKind;
  if (child.drop) li.dataset.nowoUiTreeDropRules = treeDropRulesAttr(child.drop);
  const row = doc.createElement('div');
  row.className = 'nowo-ui-tree__row';
  const toggle = doc.createElement('span');
  toggle.className = child.hasChildren ? 'nowo-ui-tree__toggle' : 'nowo-ui-tree__spacer';
  toggle.setAttribute('aria-hidden', 'true');
  if (child.hasChildren) toggle.setAttribute('data-nowo-ui-tree-toggle', '');
  const a = doc.createElement('a');
  a.className = 'nowo-ui-tree__link';
  for (const [name, value] of child.linkAttr) {
    if (name === 'class') a.classList.add(...value.split(' '));
    else a.setAttribute(name, value);
  }
  if (a.getAttribute('target') === '_blank') a.rel = 'noopener';
  a.href = child.href;
  a.tabIndex = -1;
  a.setAttribute('role', 'treeitem');
  a.setAttribute('data-nowo-ui-tree-item', '');
  a.setAttribute('aria-level', String(level));
  a.setAttribute('aria-setsize', String(size));
  a.setAttribute('aria-posinset', String(index + 1));
  a.setAttribute('draggable', String(child.draggable ?? ctx.movable));
  if (child.current) {
    if (ctx.hasCurrent) {
      debugWarn(ctx.tree, `node "${child.id}" also carries "current"; only the first current node is marked (send it on the canonical node only).`);
    } else {
      ctx.hasCurrent = true;
      a.setAttribute('aria-current', 'page');
      row.classList.add('is-current');
    }
  }
  if (child.icon) {
    const icon = doc.createElement('span');
    icon.className = 'nowo-ui-tree__icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = child.icon;
    a.append(icon);
  }
  const name = doc.createElement('span');
  name.className = 'nowo-ui-tree__label';
  name.setAttribute('data-nowo-ui-tree-label', '');
  name.id = treeDomId(treeId, child.id, 'label');
  name.textContent = child.label;
  a.append(name);
  if (child.badge !== null) {
    const badge = doc.createElement('span');
    badge.className = 'nowo-ui-tree__badge';
    badge.setAttribute('data-nowo-ui-tree-badge', '');
    badge.textContent = child.badge;
    a.append(badge);
    if (child.badgeLabel) {
      badge.setAttribute('aria-hidden', 'true');
      const alt = doc.createElement('span');
      alt.className = 'visually-hidden';
      alt.textContent = child.badgeLabel;
      a.append(alt);
    }
  }
  row.append(toggle, a);
  if (child.actions !== false) {
    const actions = cloneTreeActions(ctx.tree, child.actions ?? 'default', child);
    if (actions) {
      row.append(actions);
      if (actionControls(a).length > 0) a.setAttribute('aria-keyshortcuts', 'Shift+F10');
    }
  }
  li.append(row);
  if (child.hasChildren) {
    const group = doc.createElement('ul');
    group.setAttribute('role', 'group');
    group.className = 'nowo-ui-tree__group';
    group.id = treeDomId(treeId, child.id, 'group');
    group.hidden = true;
    if (child.childrenUrl) group.dataset.nowoUiTreeChildrenUrl = child.childrenUrl;
    a.setAttribute('aria-expanded', 'false');
    a.setAttribute('aria-owns', group.id);
    li.append(group);
  }
  return li;
}

function classify(error: unknown): { reason: TreeLoadErrorReason; status: number | null } {
  if (error instanceof TreeLoadError) return { reason: error.reason, status: error.status };
  if (error instanceof DOMException && error.name === 'TimeoutError') return { reason: 'timeout', status: null };
  // 2.24 custom fetchers threw Error(String(status)).
  if (error instanceof Error && /^\d{3}$/.test(error.message)) return { reason: 'http', status: Number(error.message) };
  return { reason: 'network', status: null };
}

const inflight = new WeakMap<HTMLElement, Promise<void>>();
const attempts = new WeakMap<HTMLElement, number>();
const sources = new WeakMap<HTMLElement, string>();

function removeErrorRow(group: HTMLElement): void {
  group.querySelectorAll(':scope > [data-nowo-ui-tree-error]').forEach((row) => row.remove());
}

function buildErrorRow(tree: HTMLElement, level: number): HTMLLIElement {
  const doc = tree.ownerDocument;
  const li = doc.createElement('li');
  li.setAttribute('role', 'none');
  li.className = 'nowo-ui-tree__item nowo-ui-tree__item--error';
  li.setAttribute('data-nowo-ui-tree-error', '');
  const row = doc.createElement('div');
  row.className = 'nowo-ui-tree__row';
  const spacer = doc.createElement('span');
  spacer.className = 'nowo-ui-tree__spacer';
  spacer.setAttribute('aria-hidden', 'true');
  const item = doc.createElement('span');
  item.className = 'nowo-ui-tree__link nowo-ui-tree__retry';
  item.tabIndex = -1;
  item.setAttribute('role', 'treeitem');
  item.setAttribute('data-nowo-ui-tree-item', '');
  item.setAttribute('data-nowo-ui-tree-retry', '');
  item.setAttribute('aria-level', String(level));
  item.setAttribute('aria-setsize', '1');
  item.setAttribute('aria-posinset', '1');
  const message = doc.createElement('span');
  message.className = 'nowo-ui-tree__error-text';
  message.textContent = label(tree, 'loadError');
  const dot = doc.createElement('span');
  dot.setAttribute('aria-hidden', 'true');
  dot.textContent = ' · ';
  const action = doc.createElement('span');
  action.className = 'nowo-ui-tree__retry-label';
  action.textContent = label(tree, 'retry');
  item.append(message, dot, action);
  row.append(spacer, item);
  li.append(row);
  return li;
}

async function fetchRows(url: string): Promise<TreeNodeData[]> {
  const safe = sameOriginUrl(url);
  if (safe === null) throw new TreeLoadError('invalid');
  const data = await fetcher(safe, { signal: AbortSignal.timeout(TREE_LOAD_TIMEOUT_MS) });
  const rows = normaliseTreeRows(data);
  if (rows === null) throw new TreeLoadError('invalid');
  return rows;
}

function loadChildren(item: HTMLElement, group: HTMLElement): Promise<void> {
  const url = group.dataset.nowoUiTreeChildrenUrl;
  const tree = treeOf(item);
  if (!url || !tree) return Promise.resolve();
  const running = inflight.get(group);
  if (running) return running;
  const task = (async () => {
    removeErrorRow(group);
    const attempt = (attempts.get(group) ?? 0) + 1;
    attempts.set(group, attempt);
    group.setAttribute('aria-busy', 'true');
    let rows: TreeNodeData[];
    try {
      rows = await fetchRows(url);
    } catch (error) {
      group.removeAttribute('aria-busy');
      if (!group.isConnected) return;
      const { reason, status } = classify(error);
      const detail: TreeLoadErrorDetail = { id: nodeId(nodeOf(item)), url, status, reason, attempt };
      if (emit(tree, 'nowo-ui:tree:load-error', detail, true)) {
        group.append(buildErrorRow(tree, Number(item.getAttribute('aria-level') ?? '1') + 1));
        announceTree(tree, label(tree, 'loadErrorAnnounce').replace('%label%', () => labelText(item)));
      }
      return;
    }
    group.removeAttribute('aria-busy');
    if (!group.isConnected) return;
    const level = Number(item.getAttribute('aria-level') ?? '1') + 1;
    const ctx: BuildContext = { tree, movable: tree.hasAttribute('data-nowo-ui-tree-movable'), hasCurrent: tree.querySelector('[aria-current="page"]') !== null };
    const fresh = rows.filter((row) => {
      if (findNode(tree, row.id) === null) return true;
      debugWarn(tree, `lazy node "${row.id}" is already in the tree and was dropped.`);
      return false;
    });
    fresh.forEach((child, i) => group.append(buildChild(item.ownerDocument, child, level, i, fresh.length, ctx)));
    sources.set(group, url);
    delete group.dataset.nowoUiTreeChildrenUrl;
    attempts.delete(group);
  })().finally(() => inflight.delete(group));
  inflight.set(group, task);
  return task;
}

/** Folds a parent without loading (sync part of setExpanded). False when nothing changed. */
function applyExpanded(item: HTMLElement, group: HTMLElement, expanded: boolean): boolean {
  if (!isParent(item) || isExpanded(item) === expanded) return false;
  item.setAttribute('aria-expanded', String(expanded));
  group.hidden = !expanded;
  if (!expanded) removeErrorRow(group); // the next expand retries
  return true;
}

/** Expands or collapses a parent item (loading lazy children), and emits `nowo-ui:tree:toggle`. */
export async function setExpanded(item: HTMLElement, expanded: boolean): Promise<void> {
  const tree = treeOf(item);
  const group = groupOf(item);
  if (!tree || !group || !applyExpanded(item, group, expanded)) return;
  if (expanded) await loadChildren(item, group);
  emit(tree, 'nowo-ui:tree:toggle', { id: nodeId(nodeOf(item)), expanded });
}

async function retry(tree: HTMLElement, retryItem: HTMLElement): Promise<void> {
  const group = retryItem.closest<HTMLElement>('[role="group"]');
  const item = parentItem(retryItem);
  if (!group || !item) return;
  const hadFocus = retryItem.ownerDocument.activeElement === retryItem;
  await loadChildren(item, group);
  if (hadFocus) focusItem(tree, group.querySelector<HTMLElement>(ITEM) ?? item);
}

/* ---------------------------------------------------------------- public helpers */

/** Marks a node busy (`aria-busy` on its treeitem) while the host saves a move or an edit. False when not found. */
export function setTreeNodeBusy(tree: HTMLElement, id: string, busy: boolean): boolean {
  const node = findNode(tree, id);
  const item = node ? itemOfNode(node) : null;
  if (!node || !item) return false;
  if (busy) item.setAttribute('aria-busy', 'true');
  else item.removeAttribute('aria-busy');
  node.toggleAttribute('data-nowo-ui-tree-busy', busy);
  return true;
}

/**
 * Empties a lazy node's children and loads them again (now when it is expanded, else on the next expand). Resolves when
 * the reload is done; does nothing for a node whose children came from the server.
 */
export async function reloadTreeChildren(tree: HTMLElement, id: string): Promise<void> {
  const node = findNode(tree, id);
  const item = node ? itemOfNode(node) : null;
  const group = item ? groupOf(item) : null;
  if (!item || !group) return;
  await inflight.get(group);
  const url = group.dataset.nowoUiTreeChildrenUrl ?? sources.get(group);
  if (!url) return;
  group.replaceChildren();
  group.dataset.nowoUiTreeChildrenUrl = url;
  attempts.delete(group);
  if (isExpanded(item)) await loadChildren(item, group);
}

/** Moves focus (and the tab stop) to a node, expanding its ancestors. False when the node is not in the tree. */
export function focusTreeNode(tree: HTMLElement, id: string): boolean {
  const node = findNode(tree, id);
  const item = node ? itemOfNode(node) : null;
  if (!node || !item) return false;
  for (let parent = parentItem(item); parent; parent = parentItem(parent)) {
    const group = groupOf(parent);
    if (group && applyExpanded(parent, group, true)) emit(tree, 'nowo-ui:tree:toggle', { id: nodeId(nodeOf(parent)), expanded: true });
  }
  focusItem(tree, item);
  return true;
}

/* ---------------------------------------------------------------- moves: shared rules */

const childNodes = (list: Element | null): HTMLElement[] => (list ? ([...list.children].filter((el) => el.matches(NODE)) as HTMLElement[]) : []);
const parentNodeOf = (tree: HTMLElement, node: HTMLElement): HTMLElement | null => {
  const parent = node.parentElement?.closest<HTMLElement>(NODE) ?? null;
  return parent && tree.contains(parent) ? parent : null;
};
const kindOf = (node: HTMLElement): string | null => node.dataset.nowoUiTreeKind ?? null;
const zonesOf = (target: HTMLElement, kind: string | null): TreeZone[] => allowedZones(parseTreeDropRules(target.getAttribute('data-nowo-ui-tree-drop-rules')), kind);

/** Whether an item can be picked up: `draggable="true"`, or no attribute in a `movable` tree (2.24 markup). */
function isDraggable(tree: HTMLElement, item: HTMLElement): boolean {
  const attr = item.getAttribute('draggable');
  return attr === 'true' || (attr === null && tree.hasAttribute('data-nowo-ui-tree-movable') && !item.hasAttribute('data-nowo-ui-tree-retry'));
}

/** Whether anything in the tree can move. */
const treeMoves = (tree: HTMLElement): boolean => tree.hasAttribute('data-nowo-ui-tree-movable') || tree.querySelector('[data-nowo-ui-tree-item][draggable="true"]') !== null;

/** A 2.24 `movable` tree that uses none of the 2.89 drag keys: edge moves still emit (with null targets), as in 2.88. */
const isLegacyTree = (tree: HTMLElement): boolean =>
  tree.hasAttribute('data-nowo-ui-tree-movable') && tree.querySelector('[data-nowo-ui-tree-drop-rules], [data-nowo-ui-tree-kind], [data-nowo-ui-tree-item][draggable="false"]') === null;

/** New parent id and index of `dragged` dropped at `position` of `target` (the dragged node itself not counted). */
function placement(tree: HTMLElement, dragged: HTMLElement, target: HTMLElement, position: TreeZone): { parentId: string | null; index: number | null } {
  if (position === 'inside') {
    const item = itemOfNode(target);
    const group = item ? groupOf(item) : null;
    // Children not loaded yet: the index is unknown (the host appends).
    const pending = group?.hasAttribute('data-nowo-ui-tree-children-url') ?? false;
    return { parentId: nodeId(target), index: pending ? null : childNodes(group).filter((n) => n !== dragged).length };
  }
  const parent = parentNodeOf(tree, target);
  const siblings = childNodes(target.parentElement).filter((n) => n !== dragged);
  const at = siblings.indexOf(target);
  return { parentId: parent ? nodeId(parent) : null, index: position === 'before' ? at : at + 1 };
}

function refuse(tree: HTMLElement): void {
  announceTree(tree, label(tree, 'moveUnavailable'));
}

/** Alt+arrows: the keyboard alternative to dragging (WCAG 2.5.7), resolved against the same rules as a drop. */
function keyboardMove(event: KeyboardEvent, tree: HTMLElement, item: HTMLElement, direction: TreeMoveDirection): void {
  const node = nodeOf(item);
  if (!node || !isDraggable(tree, item)) {
    if (treeMoves(tree)) {
      event.preventDefault();
      refuse(tree);
    }
    return;
  }
  event.preventDefault();
  const kind = kindOf(node);
  const siblings = childNodes(node.parentElement);
  const at = siblings.indexOf(node);
  const [target, position]: [HTMLElement | null, TreeZone] =
    direction === 'up'
      ? [siblings[at - 1] ?? null, 'before']
      : direction === 'down'
        ? [siblings[at + 1] ?? null, 'after']
        : direction === 'in'
          ? [siblings[at - 1] ?? null, 'inside']
          : [parentNodeOf(tree, node), 'after'];
  const base = { id: nodeId(node), direction, kind, via: 'keyboard' as const };
  if (!target) {
    if (isLegacyTree(tree)) emit<TreeMoveDetail>(tree, 'nowo-ui:tree:move', { ...base, targetId: null, position: null, parentId: null, index: null }, true);
    else refuse(tree);
    return;
  }
  if (!zonesOf(target, kind).includes(position)) {
    refuse(tree);
    return;
  }
  emit<TreeMoveDetail>(tree, 'nowo-ui:tree:move', { ...base, targetId: nodeId(target), position, ...placement(tree, node, target, position) }, true);
}

/* ---------------------------------------------------------------- keyboard */

let typed = '';
let typedAt = 0;

function onKeydown(event: KeyboardEvent): void {
  const target = event.target as Element | null;
  // Escape inside a row's actions (not inside an open menu) brings focus back to the treeitem.
  if (event.key === 'Escape' && target instanceof HTMLElement && !target.matches(ITEM)) {
    const row = target.closest<HTMLElement>('.nowo-ui-tree__row');
    const rowItem = row?.querySelector<HTMLElement>(':scope > [data-nowo-ui-tree-item]');
    const tree = row ? treeOf(row) : null;
    if (!event.defaultPrevented && rowItem && tree && !target.closest('[role="menu"], [popover]')) {
      event.preventDefault();
      focusItem(tree, rowItem);
    }
    return;
  }
  const item = target?.closest?.<HTMLElement>(ITEM);
  const tree = item ? treeOf(item) : null;
  if (!item || !tree || event.ctrlKey || event.metaKey) return;
  if ((event.key === 'F10' && event.shiftKey) || event.key === 'ContextMenu') {
    // A held key repeats: one request per press.
    if (event.repeat) {
      event.preventDefault();
      return;
    }
    // 2.92: the host may open its own menu (cancel the event); else Shift+F10 enters the row's actions as before.
    if (!event.defaultPrevented && requestMenu(tree, item, 'keyboard', null)) {
      event.preventDefault();
      return;
    }
    const first = actionControls(item)[0];
    if (first) {
      event.preventDefault();
      first.focus();
    }
    return;
  }
  const items = visibleItems(tree);
  const index = items.indexOf(item);
  if (event.altKey) {
    const direction = ({ ArrowUp: 'up', ArrowDown: 'down', ArrowRight: 'in', ArrowLeft: 'out' } as Record<string, TreeMoveDirection>)[event.key];
    if (direction) keyboardMove(event, tree, item, direction);
    return;
  }
  if ((event.key === 'Enter' || event.key === ' ') && item.hasAttribute('data-nowo-ui-tree-retry')) {
    event.preventDefault();
    void retry(tree, item);
    return;
  }
  let handled = true;
  switch (event.key) {
    case 'ArrowDown':
      if (items[index + 1]) focusItem(tree, items[index + 1]!);
      break;
    case 'ArrowUp':
      if (index > 0) focusItem(tree, items[index - 1]!);
      break;
    case 'Home':
      focusItem(tree, items[0]!);
      break;
    case 'End':
      focusItem(tree, items[items.length - 1]!);
      break;
    case 'ArrowRight':
      if (isParent(item) && !isExpanded(item)) void setExpanded(item, true);
      else if (isParent(item)) {
        const first = groupOf(item)?.querySelector<HTMLElement>(ITEM);
        if (first) focusItem(tree, first);
      }
      break;
    case 'ArrowLeft': {
      if (isParent(item) && isExpanded(item)) void setExpanded(item, false);
      else {
        const parent = parentItem(item);
        if (parent) focusItem(tree, parent);
      }
      break;
    }
    case '*': {
      const siblings = [...(item.closest('[role="group"], [role="tree"]')?.querySelectorAll<HTMLElement>(':scope > li > .nowo-ui-tree__row > [data-nowo-ui-tree-item]') ?? [])];
      siblings.filter((s) => isParent(s)).forEach((s) => void setExpanded(s, true));
      break;
    }
    default:
      // Type-ahead only while focus is on the treeitem itself (not in its actions or an open menu).
      handled = event.key.length === 1 && event.key !== ' ' && target === item && typeahead(tree, items, index, event.key);
  }
  if (handled) event.preventDefault();
}

/* ---------------------------------------------------------------- node context menu (2.92) */

/** How long the browser's own `contextmenu` that follows a Shift+F10 / ContextMenu keydown is tied to it (ms). */
export const TREE_MENU_KEY_MS = 800;
/** The last keyboard menu request: whether a listener cancelled it, until when it is tied. */
let keyMenu: { cancelled: boolean; until: number } | null = null;

/**
 * Emits the cancelable `nowo-ui:tree:menu` for a treeitem (not the Retry row); true when a listener cancelled it. A
 * keyboard request is remembered so the browser's `contextmenu` that follows the same key is not a second request.
 */
function requestMenu(tree: HTMLElement, item: HTMLElement, via: 'keyboard' | 'pointer', at: { x: number; y: number } | null): boolean {
  if (item.hasAttribute('data-nowo-ui-tree-retry')) return false;
  const id = nodeId(nodeOf(item));
  if (id === '') return false;
  const cancelled = !emit<TreeMenuDetail>(tree, 'nowo-ui:tree:menu', { id, nodeId: id, element: item, via, clientX: at?.x ?? null, clientY: at?.y ?? null }, true);
  keyMenu = via === 'keyboard' ? { cancelled, until: Date.now() + TREE_MENU_KEY_MS } : null;
  return cancelled;
}

/**
 * Right-click (or a keyboard `contextmenu` the keydown did not see) on a node row: emits `nowo-ui:tree:menu`; the
 * browser's menu is suppressed only when a listener cancels it. Shift + right-click, a selection, a row's open menu or
 * popover, and an event another script already cancelled keep the native behaviour.
 */
function onContextMenu(event: MouseEvent): void {
  const target = event.target instanceof Element ? event.target : null;
  const row = target?.closest<HTMLElement>('.nowo-ui-tree__row') ?? null;
  const item = row?.querySelector<HTMLElement>(':scope > [data-nowo-ui-tree-item]') ?? null;
  const tree = item ? treeOf(item) : null;
  const keyboard = event.button !== 2 && event.clientX === 0 && event.clientY === 0;
  const pending = keyMenu;
  keyMenu = null;
  if (pending && Date.now() < pending.until) {
    // The contextmenu of the key the keydown already handled (no pointer went down since: see onPointerDown), whatever
    // its target: the host may have moved focus into its own menu before it comes (Chromium on Windows fires it on
    // keyup). Its coordinates are not checked: some browsers give the focused element's position.
    if (pending.cancelled) event.preventDefault();
    return;
  }
  if (event.defaultPrevented || !row || !item || !tree || !target) return;
  if (!keyboard && event.shiftKey) return;
  // An open menu or popover of the row itself (a tree inside a popover still gets its menu).
  const layer = target.closest('[role="menu"], [popover]');
  if (layer && row.contains(layer)) return;
  if (!keyboard && selectionTouches(row)) return;
  if (requestMenu(tree, item, keyboard ? 'keyboard' : 'pointer', keyboard ? null : { x: event.clientX, y: event.clientY })) event.preventDefault();
  keyMenu = null;
}

/** Whether text is selected inside (or across) `el`: then a right-click there is for copying (native menu). */
function selectionTouches(el: HTMLElement): boolean {
  const selection = el.ownerDocument.getSelection();
  if (!selection || selection.isCollapsed) return false;
  for (let i = 0; i < selection.rangeCount; i++) {
    if (selection.getRangeAt(i).intersectsNode(el)) return true;
  }
  return false;
}

/** A pointer going down starts a new request: the next contextmenu is a right-click, not the key's. */
function onPointerDown(): void {
  keyMenu = null;
}

/** Jumps to the next item whose label (not its badge or icon) starts with the typed characters. */
function typeahead(tree: HTMLElement, items: HTMLElement[], index: number, char: string): boolean {
  const now = Date.now();
  typed = now - typedAt < 700 ? typed + char.toLowerCase() : char.toLowerCase();
  typedAt = now;
  for (let step = typed.length > 1 ? 0 : 1; step <= items.length; step++) {
    const candidate = items[(index + step) % items.length]!;
    const text = candidate.querySelector('.nowo-ui-tree__label') ? labelText(candidate) : (candidate.textContent ?? '').trim();
    if (!candidate.hasAttribute('data-nowo-ui-tree-retry') && text.toLowerCase().startsWith(typed)) {
      focusItem(tree, candidate);
      return true;
    }
  }
  return true;
}

function onClick(event: MouseEvent): void {
  const target = event.target as Element | null;
  const retryItem = target?.closest?.<HTMLElement>('[data-nowo-ui-tree-retry]');
  const retryTree = retryItem ? treeOf(retryItem) : null;
  if (retryItem && retryTree) {
    event.preventDefault();
    void retry(retryTree, retryItem);
    return;
  }
  const toggle = target?.closest?.<HTMLElement>('[data-nowo-ui-tree-toggle]');
  const item = toggle?.parentElement?.querySelector<HTMLElement>(ITEM);
  if (!toggle || !item) return;
  event.preventDefault();
  void setExpanded(item, !isExpanded(item));
}

/* ---------------------------------------------------------------- pointer drag and drop */

let dragged: HTMLElement | null = null;
let hoverTimer: number | undefined;

function rawPosition(row: HTMLElement, y: number): { zone: TreeZone; lowerHalf: boolean } {
  const box = row.getBoundingClientRect();
  const offset = y - box.top;
  const zone: TreeZone = offset < box.height / 4 ? 'before' : offset > (box.height * 3) / 4 ? 'after' : 'inside';
  return { zone, lowerHalf: offset >= box.height / 2 };
}

function clearIndicator(): void {
  document.querySelectorAll('[data-nowo-ui-tree-drop]').forEach((el) => el.removeAttribute('data-nowo-ui-tree-drop'));
  window.clearTimeout(hoverTimer);
}

function onDragStart(event: DragEvent): void {
  const item = (event.target as Element | null)?.closest?.<HTMLElement>(ITEM);
  const tree = item ? treeOf(item) : null;
  if (!item || !tree || !isDraggable(tree, item)) return;
  dragged = item;
  event.dataTransfer?.setData('text/plain', nodeId(nodeOf(item)));
  if (event.dataTransfer) event.dataTransfer.effectAllowed = 'move';
}

/** The row under the pointer and its resolved zone, or null when the drop is refused there. */
function dropTarget(event: DragEvent): { row: HTMLElement; item: HTMLElement; zone: TreeZone } | null {
  const row = (event.target as Element | null)?.closest?.<HTMLElement>('.nowo-ui-tree__row');
  const item = row?.querySelector<HTMLElement>(':scope > [data-nowo-ui-tree-item]');
  const source = dragged ? nodeOf(dragged) : null;
  const target = item ? nodeOf(item) : null;
  if (!dragged || !row || !item || !source || !target || item === dragged || source.contains(row) || item.hasAttribute('data-nowo-ui-tree-retry')) return null;
  if (treeOf(item) !== treeOf(dragged)) return null;
  const { zone: raw, lowerHalf } = rawPosition(row, event.clientY);
  const zone = resolveZone(raw, zonesOf(target, kindOf(source)), lowerHalf);
  return zone ? { row, item, zone } : null;
}

function onDragOver(event: DragEvent): void {
  if (!dragged) return;
  const found = dropTarget(event);
  if (!found) {
    clearIndicator();
    if (event.dataTransfer) event.dataTransfer.dropEffect = 'none';
    return;
  }
  event.preventDefault();
  if (event.dataTransfer) event.dataTransfer.dropEffect = 'move';
  const { row, item, zone } = found;
  if (row.getAttribute('data-nowo-ui-tree-drop') !== zone) {
    clearIndicator();
    row.setAttribute('data-nowo-ui-tree-drop', zone);
    // Auto-expand only where `inside` is allowed (it is the resolved zone).
    if (zone === 'inside' && isParent(item) && !isExpanded(item)) hoverTimer = window.setTimeout(() => void setExpanded(item, true), 600);
  }
}

function onDrop(event: DragEvent): void {
  const row = (event.target as Element | null)?.closest?.<HTMLElement>('.nowo-ui-tree__row');
  const position = row?.getAttribute('data-nowo-ui-tree-drop') as TreeZone | null;
  const targetItem = row?.querySelector<HTMLElement>(':scope > [data-nowo-ui-tree-item]');
  const source = dragged;
  clearIndicator();
  dragged = null;
  const tree = source ? treeOf(source) : null;
  const sourceNode = source ? nodeOf(source) : null;
  const targetNode = targetItem ? nodeOf(targetItem) : null;
  if (!source || !targetNode || !sourceNode || !position || !tree) return;
  event.preventDefault();
  const kind = kindOf(sourceNode);
  if (!zonesOf(targetNode, kind).includes(position)) return;
  emit<TreeDropDetail>(tree, 'nowo-ui:tree:drop', { id: nodeId(sourceNode), targetId: nodeId(targetNode), position, ...placement(tree, sourceNode, targetNode, position), kind, via: 'pointer' });
}

function onDragEnd(): void {
  clearIndicator();
  dragged = null;
}

/* ---------------------------------------------------------------- binding */

let bound = false;
const warned = new WeakSet<Element>();

/**
 * Marks the trees under `root` as driven by this script (`data-nowo-ui-tree-ready`: toggles show a pointer), adds
 * `aria-keyshortcuts` to treeitems with actions, and (debug trees) warns about ignored `current` nodes.
 */
export function markTreesReady(root: ParentNode = document): void {
  root.querySelectorAll<HTMLElement>(TREE).forEach((tree) => {
    tree.setAttribute('data-nowo-ui-tree-ready', '');
    markActionShortcuts(tree);
    tree.querySelectorAll('[data-nowo-ui-tree-current-ignored]').forEach((node) => {
      if (warned.has(node)) return;
      warned.add(node);
      debugWarn(tree, `node "${nodeId(node)}" also carries "current"; only the first current node is marked (send it on the canonical node only).`);
    });
  });
}

export function bindNowoUiTree(): void {
  markTreesReady();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => markTreesReady(), { once: true });
  if (bound) return;
  bound = true;
  document.addEventListener('keydown', onKeydown);
  document.addEventListener('click', onClick);
  document.addEventListener('contextmenu', onContextMenu);
  document.addEventListener('pointerdown', onPointerDown, true);
  document.addEventListener('dragstart', onDragStart);
  document.addEventListener('dragover', onDragOver);
  document.addEventListener('drop', onDrop);
  document.addEventListener('dragend', onDragEnd);
}

bindNowoUiTree();
