<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\View;

/**
 * Pure helpers of the `tree` partial (2.89), shared with js/nowo-ui-tree.js so the server and the script build the same
 * DOM ids and read the same drop rules. Static and stateless: safe in FrankenPHP worker mode.
 *
 * - **DOM ids** ({@see self::domKey()}): an injective encoding of a node id. `A-Z`, `a-z`, `0-9` and `-` stay; every
 *   other byte (UTF-8) becomes `_` plus two upper-case hex digits, so `_` itself becomes `_5F`. Two different node ids
 *   (`fav:board:1`, `fav-board-1`, `fav_board_1`) never give the same group id. Ids made of letters, digits and `-` keep
 *   the ids they had in 2.88.
 * - **Drop rules** ({@see self::drop()}): a node's `drop` option (`inside`, `between`, `none`, a list of them, or a map
 *   keyed by the dragged node's `drag_kind`, `*` for any kind) as a map kind => zones (`inside`, `before`, `after`).
 *   Without the option every zone is allowed (the 2.24 `movable` behaviour). Anything unknown allows nothing.
 */
final class TreeNodes
{
    /** Zones in their canonical order. */
    public const ZONES = ['inside', 'before', 'after'];

    /** Any kind. */
    public const ANY = '*';

    private const KIND = '/^[A-Za-z0-9_-]{1,50}$/D';

    /** Names that reach Object.prototype in the script: never a kind (same list as nowo-ui-tree-core.ts). */
    private const RESERVED_KINDS = ['__proto__', 'constructor', 'prototype'];

    /** Injective, id-safe encoding of a node id (the same as `treeDomKey()` in the script). */
    public static function domKey(string|int $nodeId): string
    {
        return (string) preg_replace_callback('/[^A-Za-z0-9-]/', static fn (array $m): string => '_'.strtoupper(bin2hex($m[0])), (string) $nodeId);
    }

    /** `<tree id>-<key>-<suffix>`: the group (`group`) and label (`label`) ids of a node. */
    public static function domId(string $treeId, string|int $nodeId, string $suffix): string
    {
        return $treeId.'-'.self::domKey($nodeId).'-'.$suffix;
    }

    /** A valid `drag_kind` (letters, digits, `_`, `-`, at most 50; not `__proto__`, `constructor`, `prototype`), else null. */
    public static function kind(mixed $value): ?string
    {
        return \is_string($value) && 1 === preg_match(self::KIND, $value) && !\in_array($value, self::RESERVED_KINDS, true) ? $value : null;
    }

    /**
     * The `drop` option as a map kind => zones (`*` = any kind). `null` (option absent) allows every zone.
     *
     * @return array<string, list<string>>
     */
    public static function drop(mixed $value): array
    {
        if (null === $value) {
            return [self::ANY => self::ZONES];
        }
        if (\is_string($value) || array_is_list((array) $value)) {
            return [self::ANY => self::zones($value)];
        }
        if (!\is_array($value)) {
            return [self::ANY => []];
        }
        $rules = [];
        foreach ($value as $kind => $zones) {
            $kind = (string) $kind;
            if (self::ANY === $kind || null !== self::kind($kind)) {
                $rules[$kind] = self::zones($zones);
            }
        }

        return $rules;
    }

    /**
     * The `data-nowo-ui-tree-drop-rules` value: `inside before after` (any kind), `board:before folder:inside`, or `none`.
     */
    public static function dropRules(mixed $value): string
    {
        $tokens = [];
        foreach (self::drop($value) as $kind => $zones) {
            foreach ($zones as $zone) {
                $tokens[] = self::ANY === $kind ? $zone : $kind.':'.$zone;
            }
        }

        return [] === $tokens ? 'none' : implode(' ', $tokens);
    }

    /**
     * One pass over the nodes: whether any node loads its children lazily, uses a 2.89 drag key (`draggable`, `drop`,
     * `drag_kind`), is draggable (`draggable: true`), and how many nodes carry `current`.
     *
     * @param iterable<mixed> $nodes
     *
     * @return array{lazy: bool, dnd_keys: bool, draggable: bool, currents: int}
     */
    public static function features(iterable $nodes): array
    {
        $features = ['lazy' => false, 'dnd_keys' => false, 'draggable' => false, 'currents' => 0];
        self::scan($nodes, $features);

        return $features;
    }

    /**
     * The position path (`0.2.1`, zero-based indexes in document order) of the first node that carries `current`, or
     * null. Only that node is the current page: the host sends `current` on the canonical node only (Favourites).
     *
     * @param iterable<mixed> $nodes
     */
    public static function currentPath(iterable $nodes, string $prefix = ''): ?string
    {
        $index = 0;
        foreach ($nodes as $node) {
            $path = $prefix.$index;
            ++$index;
            if (!\is_array($node)) {
                continue;
            }
            if ((bool) ($node['current'] ?? false)) {
                return $path;
            }
            if (is_iterable($node['children'] ?? null) && null !== ($found = self::currentPath($node['children'], $path.'.'))) {
                return $found;
            }
        }

        return null;
    }

    /**
     * @return list<string>
     */
    private static function zones(mixed $value): array
    {
        $values = \is_string($value) ? [$value] : (\is_array($value) && array_is_list($value) ? $value : []);
        $zones = [];
        foreach ($values as $item) {
            if ('inside' === $item) {
                $zones[] = 'inside';
            } elseif ('between' === $item) {
                array_push($zones, 'before', 'after');
            }
        }

        return array_values(array_intersect(self::ZONES, $zones));
    }

    /**
     * @param iterable<mixed>                                                   $nodes
     * @param array{lazy: bool, dnd_keys: bool, draggable: bool, currents: int} $features
     */
    private static function scan(iterable $nodes, array &$features): void
    {
        foreach ($nodes as $node) {
            if (!\is_array($node)) {
                continue;
            }
            $children = $node['children'] ?? [];
            // As the template reads them: a truthy has_children and children_url, and no children.
            if ((bool) ($node['has_children'] ?? false) && empty($children) && (bool) ($node['children_url'] ?? null)) {
                $features['lazy'] = true;
            }
            if (\array_key_exists('draggable', $node) || \array_key_exists('drop', $node) || \array_key_exists('drag_kind', $node)) {
                $features['dnd_keys'] = true;
            }
            if (true === ($node['draggable'] ?? null)) {
                $features['draggable'] = true;
            }
            if ((bool) ($node['current'] ?? false)) {
                ++$features['currents'];
            }
            if (is_iterable($children)) {
                self::scan($children, $features);
            }
        }
    }
}
