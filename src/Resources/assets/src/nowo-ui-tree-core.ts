/**
 * Pure helpers of the tree view (2.89), no DOM state: the lazy JSON node schema, the same-origin URL check, the attribute
 * allow-list of lazy nodes, the drop rules and the DOM id encoding. TreeNodes.php holds the server half of the drop
 * rules and of the id encoding; the two must give the same answers (tests on both sides).
 */

export const ZONES = ['inside', 'before', 'after'] as const;
export type TreeZone = (typeof ZONES)[number];
/** Kind of the dragged node => zones of the target node. `*` = any kind (and nodes without a kind). */
export type TreeDropRules = Record<string, TreeZone[]>;
export const ANY_KIND = '*';
/** At most this many lazy rows are read from one response; the rest is ignored. */
export const MAX_ROWS = 500;

const KIND = /^[A-Za-z0-9_-]{1,50}$/;
/** Names that would reach Object.prototype through a plain object: never a kind. */
const RESERVED_KINDS = ['__proto__', 'constructor', 'prototype'];
const own = (object: object, key: string): boolean => Object.prototype.hasOwnProperty.call(object, key);
const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value);

/**
 * Injective, id-safe encoding of a node id (TreeNodes::domKey()): `A-Z`, `a-z`, `0-9` and `-` stay, every other UTF-8
 * byte becomes `_` and two upper-case hex digits (so `_` is `_5F`).
 */
export function treeDomKey(id: string): string {
  let key = '';
  for (const byte of new TextEncoder().encode(id)) {
    const safe = (byte >= 0x30 && byte <= 0x39) || (byte >= 0x41 && byte <= 0x5a) || (byte >= 0x61 && byte <= 0x7a) || byte === 0x2d;
    key += safe ? String.fromCharCode(byte) : `_${byte.toString(16).toUpperCase().padStart(2, '0')}`;
  }
  return key;
}

/** `<tree id>-<key>-<suffix>` (TreeNodes::domId()): `group` and `label` ids of a node. */
export const treeDomId = (treeId: string, id: string, suffix: string): string => `${treeId}-${treeDomKey(id)}-${suffix}`;

/** A valid `drag_kind`, else null. */
export const treeKind = (value: unknown): string | null => (typeof value === 'string' && KIND.test(value) && !RESERVED_KINDS.includes(value) ? value : null);

function zones(value: unknown): TreeZone[] {
  const values = typeof value === 'string' ? [value] : Array.isArray(value) ? value : [];
  const found = new Set<TreeZone>();
  for (const item of values) {
    if (item === 'inside') found.add('inside');
    if (item === 'between') {
      found.add('before');
      found.add('after');
    }
  }
  return ZONES.filter((zone) => found.has(zone));
}

/** The `drop` option as rules (TreeNodes::drop()): absent allows every zone; anything unknown allows nothing. */
export function normaliseTreeDrop(value: unknown): TreeDropRules {
  if (value === null || value === undefined) return { [ANY_KIND]: [...ZONES] };
  if (typeof value === 'string' || Array.isArray(value)) return { [ANY_KIND]: zones(value) };
  if (!isRecord(value)) return { [ANY_KIND]: [] };
  const rules: TreeDropRules = {};
  for (const [kind, rule] of Object.entries(value)) {
    if (kind === ANY_KIND || treeKind(kind) !== null) rules[kind] = zones(rule);
  }
  return rules;
}

/** The `data-nowo-ui-tree-drop-rules` value (TreeNodes::dropRules()). */
export function treeDropRulesAttr(rules: TreeDropRules): string {
  const tokens = Object.entries(rules).flatMap(([kind, list]) => list.map((zone) => (kind === ANY_KIND ? zone : `${kind}:${zone}`)));
  return tokens.length > 0 ? tokens.join(' ') : 'none';
}

/** Reads `data-nowo-ui-tree-drop-rules`; null (attribute absent) allows every zone. */
export function parseTreeDropRules(attr: string | null): TreeDropRules {
  if (attr === null) return { [ANY_KIND]: [...ZONES] };
  const rules: TreeDropRules = {};
  for (const token of attr.trim().split(/\s+/)) {
    const [kind, zone] = token.includes(':') ? token.split(':', 2) : [ANY_KIND, token];
    if ((kind === ANY_KIND || treeKind(kind) !== null) && (ZONES as readonly string[]).includes(zone ?? '')) {
      if (!own(rules, kind!)) rules[kind!] = [];
      const list = rules[kind!]!;
      if (!list.includes(zone as TreeZone)) list.push(zone as TreeZone);
    }
  }
  return rules;
}

/** Zones a target allows for a dragged node of `kind`: its own entry, else `*`, else none. */
export function allowedZones(rules: TreeDropRules, kind: string | null): TreeZone[] {
  const zones = kind !== null && own(rules, kind) ? rules[kind] : own(rules, ANY_KIND) ? rules[ANY_KIND] : undefined;
  return Array.isArray(zones) ? zones : [];
}

/**
 * The zone a pointer at `raw` gets: `raw` when allowed, else the nearest allowed one (before → inside → after; inside →
 * the half the pointer is in first), else null (`dropEffect` none).
 */
export function resolveZone(raw: TreeZone, allowed: readonly TreeZone[], lowerHalf: boolean): TreeZone | null {
  const order: TreeZone[] = raw === 'before' ? ['before', 'inside', 'after'] : raw === 'after' ? ['after', 'inside', 'before'] : lowerHalf ? ['inside', 'after', 'before'] : ['inside', 'before', 'after'];
  return order.find((zone) => allowed.includes(zone)) ?? null;
}

/**
 * `value` as an absolute URL when it is same-origin with the page (relative URLs resolve against the document base),
 * else null: other origins, `javascript:`, `data:`, opaque origins and unparsable values.
 */
export function sameOriginUrl(value: unknown, base: string = document.baseURI, origin: string = window.location.origin): string | null {
  if (typeof value !== 'string' || value.length > 2048) return null;
  let url: URL | null;
  if (typeof URL.parse === 'function') {
    url = URL.parse(value, base);
  } else {
    try {
      url = new URL(value, base);
    } catch {
      url = null;
    }
  }
  return url !== null && url.origin !== 'null' && url.origin === origin ? url.href : null;
}

const LANG = /^[A-Za-z]{2,8}(?:-[A-Za-z0-9]{1,8})*$/;
/** Attributes of the `li` and the link (a Map: no lookup reaches Object.prototype). */
const TEXT_ATTRS = new Map<string, (value: string) => boolean>([
  ['lang', (v) => v === '' || LANG.test(v)],
  ['dir', (v) => ['ltr', 'rtl', 'auto'].includes(v)],
  ['translate', (v) => ['yes', 'no', ''].includes(v)],
]);
/** Attributes of the link only (the `li` has role none: no name, no description). */
const LINK_ATTRS = new Map<string, (value: string) => boolean>([
  ['title', () => true],
  ['aria-description', () => true],
  ['hreflang', (v) => LANG.test(v)],
  ['target', (v) => ['_blank', '_self', '_parent', '_top'].includes(v)],
  // Q-UT-5: the link only; the host starts it with the visible label (WCAG 2.5.3).
  ['aria-label', (v) => v.trim() !== ''],
]);
const DATA_NAME = /^data-[a-z0-9][a-z0-9-]*$/;
/**
 * Framework hooks (Stimulus, Turbo, htmx, Bootstrap) and the kit's own `data-nowo-*` (2.92: not only `data-nowo-ui-*`:
 * `data-nowo-modal-open`, `data-nowo-confirm-*`… start kit runtimes).
 */
const DATA_REFUSED = /^data-(?:nowo-|turbo|hx-|bs-|controller$|action$)|-(?:target|value|class|outlet|param|action)$/;
/**
 * `data-*` names that hold a URL: the `data-*` part of SafeAttributes::URL_ATTRIBUTE (PHP), anchored, so
 * `data-transaction-id` or `data-linked-count` are plain text.
 */
const DATA_URL = /^data-(?:redirect|location|(?:.*[-_.:])?(?:[a-z]*url|href|src|uri|link|path)(?:-value)?)$/;
/** A valid attribute name, as `Action::assertAttributes()` (PHP) checks it, lower-cased. */
const ATTR_NAME = /^[a-z_:][a-z0-9_:.-]*$/;
const ARIA_NAME = /^aria-[a-z]+$/;
/**
 * `aria-*` the treeview owns on its treeitems (the `link_attr` reserved names of _tree_items.html.twig), plus
 * `aria-hidden`: a hidden treeitem would still take focus. Every other `aria-*` but {@link ARIA_REFUSED} is allowed on
 * the link (2.92).
 */
const ARIA_OWNED = new Set(['aria-level', 'aria-setsize', 'aria-posinset', 'aria-expanded', 'aria-owns', 'aria-current', 'aria-busy', 'aria-keyshortcuts', 'aria-hidden']);
/** `aria-*` that make no sense on a treeitem and would change how it is announced or focused: refused too. */
const ARIA_REFUSED = new Set(['aria-live', 'aria-activedescendant', 'aria-modal']);

/**
 * The allow-listed attributes of a lazy node's `link_attr` (`link`) or `item_attr` (`item`), as [name, value] pairs.
 * The JSON is data loaded at run time, so the list is narrower than the Twig `nowo_ui_safe_attrs()` one and every
 * value is a string set with setAttribute() (never markup).
 *
 * - Both: `class` (word tokens), `lang`, `dir`, `translate`, `data-*` (not the framework or kit ones below; 2.92: a
 *   URL-like `data-*` name ({@link DATA_URL}) passes when its value is same-origin, and keeps its value as sent).
 * - The link only: `title`, `aria-description`, `hreflang`, `target`, `aria-label` (not empty) and (2.92) every other
 *   `aria-*` except the ones the tree owns ({@link ARIA_OWNED}) and {@link ARIA_REFUSED}. The `li` has role none: no name, no description, no
 *   `aria-*` (a global ARIA attribute would expose it as a list item again).
 * - Refused: invalid names (spaces, quotes, `=`…), on*, style, srcdoc, id, href, src, role, tabindex, data-nowo-*,
 *   Stimulus / Turbo / htmx / Bootstrap data-*, hx-*. Names compare lower-cased. Null and false values are dropped,
 *   true is "", numbers become text, any other type is dropped; at most 32 entries and 500 characters per value.
 */
export function safeTreeAttrs(raw: unknown, target: 'link' | 'item'): Array<[string, string]> {
  if (!isRecord(raw)) return [];
  const out: Array<[string, string]> = [];
  for (const [rawName, rawValue] of Object.entries(raw).slice(0, 32)) {
    const name = rawName.toLowerCase();
    if (!ATTR_NAME.test(name) || name.startsWith('on')) continue;
    if (rawValue === null || rawValue === false || rawValue === undefined) continue;
    if (typeof rawValue !== 'string' && typeof rawValue !== 'number' && rawValue !== true) continue;
    const value = rawValue === true ? '' : String(rawValue);
    if (value.length > 500) continue;
    if (name === 'class') {
      const tokens = value.split(/\s+/).filter((token) => /^[\w-]{1,64}$/.test(token)).slice(0, 10);
      if (tokens.length > 0) out.push(['class', tokens.join(' ')]);
      continue;
    }
    const check = TEXT_ATTRS.get(name) ?? (target === 'link' ? LINK_ATTRS.get(name) : undefined);
    if (check) {
      if (check(value)) out.push([name, value]);
      continue;
    }
    if (ARIA_NAME.test(name)) {
      if (target === 'link' && !ARIA_OWNED.has(name) && !ARIA_REFUSED.has(name)) out.push([name, value]);
      continue;
    }
    if (!DATA_NAME.test(name) || DATA_REFUSED.test(name)) continue;
    // A URL keeps the value as sent (as on server-rendered nodes) once it is checked same-origin.
    if (!DATA_URL.test(name) || sameOriginUrl(value) !== null) out.push([name, value]);
  }
  return out;
}

export type TreeNodeData = {
  id: string;
  label: string;
  /** Same-origin absolute URL, or `#`. */
  href: string;
  hasChildren: boolean;
  childrenUrl: string | null;
  icon: string | null;
  current: boolean;
  badge: string | null;
  badgeLabel: string | null;
  itemAttr: Array<[string, string]>;
  linkAttr: Array<[string, string]>;
  /** Template key, false (none) or null (`default`). */
  actions: string | false | null;
  /** Undefined: the tree's `movable`. */
  draggable: boolean | undefined;
  /** Null: every zone (the option was absent). */
  drop: TreeDropRules | null;
  dragKind: string | null;
};

/** camelCase wins over snake_case when both are present (Q-UT-1). */
function pick(row: Record<string, unknown>, camel: string, snake: string): unknown {
  return row[camel] !== undefined ? row[camel] : row[snake];
}

/** No lone surrogate (String.prototype.isWellFormed, with a fallback for older engines). */
export function isWellFormedText(value: string): boolean {
  const native = (value as unknown as { isWellFormed?: () => boolean }).isWellFormed;
  if (typeof native === 'function') return native.call(value);
  return !/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:^|[^\uD800-\uDBFF])[\uDC00-\uDFFF]/.test(value);
}

const text = (value: unknown, max: number): string | null => {
  const s = typeof value === 'number' && Number.isFinite(value) ? String(value) : value;
  return typeof s === 'string' && s.length >= 1 && s.length <= max ? s : null;
};

/** One lazy JSON row, or null when a required key is missing or invalid (the row is dropped). */
export function normaliseTreeNode(raw: unknown): TreeNodeData | null {
  if (!isRecord(raw)) return null;
  const id = text(raw.id, 200);
  const label = typeof raw.label === 'string' && raw.label.length >= 1 && raw.label.length <= 500 ? raw.label : null;
  if (id === null || !isWellFormedText(id) || label === null || typeof raw.href !== 'string') return null;
  const actions = raw.actions === false ? false : treeKind(raw.actions);
  const draggable = raw.draggable;
  return {
    id,
    label,
    href: sameOriginUrl(raw.href) ?? '#',
    hasChildren: pick(raw, 'hasChildren', 'has_children') === true,
    childrenUrl: sameOriginUrl(pick(raw, 'childrenUrl', 'children_url')),
    icon: text(raw.icon, 50),
    current: raw.current === true,
    badge: text(raw.badge, 100),
    badgeLabel: text(pick(raw, 'badgeLabel', 'badge_label'), 200),
    itemAttr: safeTreeAttrs(pick(raw, 'itemAttr', 'item_attr'), 'item'),
    linkAttr: safeTreeAttrs(pick(raw, 'linkAttr', 'link_attr'), 'link'),
    actions,
    draggable: typeof draggable === 'boolean' ? draggable : undefined,
    drop: raw.drop === undefined ? null : normaliseTreeDrop(raw.drop),
    dragKind: treeKind(pick(raw, 'dragKind', 'drag_kind')),
  };
}

/** A lazy response body: null when it is not an array (load error `invalid`); invalid rows and repeated ids dropped. */
export function normaliseTreeRows(data: unknown): TreeNodeData[] | null {
  if (!Array.isArray(data)) return null;
  const seen = new Set<string>();
  const rows: TreeNodeData[] = [];
  for (const raw of data.slice(0, MAX_ROWS)) {
    const node = normaliseTreeNode(raw);
    if (node && !seen.has(node.id)) {
      seen.add(node.id);
      rows.push(node);
    }
  }
  return rows;
}
