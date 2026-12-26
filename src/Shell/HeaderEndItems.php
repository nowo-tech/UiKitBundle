<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Shell;

use InvalidArgumentException;
use Nowo\UiKitBundle\View\Label;
use Stringable;

/**
 * The app shell's header priority «more» menu (2.90): the `header_end_items` and `header_overflow_at` options of
 * `app_shell_open`, checked and laid out for `shell/_header_end_items.html.twig`.
 *
 * Each item is a hash `{key, html, overflow?, overflowed?, label?}`:
 *  - `key`: `^[a-z0-9-]{1,40}$`, unique in the list; printed as the `data-nowo-ui-header-item` hook;
 *  - `html`: pre-rendered trusted HTML (a string or a Stringable), printed raw like `header_end`;
 *  - `overflow`: false (default; always in the row) | true (folds into the «more» panel below the breakpoint) |
 *    'dynamic' (the host flips `data-nowo-ui-overflow` on the item at run time; the runtime moves it);
 *  - `overflowed` (dynamic items only, default false): the initial state — false puts the item at the end of the row,
 *    just before the toggle; true puts it first in the panel;
 *  - `label` (a string or a {@see Label}; null or absent = none): shown next to the control in the panel.
 *
 * Order (Q-UH-2): the row items (`overflow` false, then the dynamic items that start in the row), the toggle, then the
 * panel (the dynamic items that start in it, then the `overflow: true` items), each group in the given order. With
 * `header_overflow_at: 'never'` nothing folds: every item in the given order, printed as `header_end` would be.
 *
 * Pure and static: no service state (worker safe).
 */
final class HeaderEndItems
{
    public const KEY_PATTERN = '/^[a-z0-9-]{1,40}$/D';

    /** `header_overflow_at` presets: phone (40rem, the default), narrow (48rem), tablet (64rem), never. */
    public const OVERFLOW_AT = ['phone', 'narrow', 'tablet', 'never'];

    public const DEFAULT_OVERFLOW_AT = 'phone';

    /**
     * A valid `header_overflow_at` preset, else the default (`phone`).
     */
    public static function overflowAt(mixed $value): string
    {
        return \is_string($value) && \in_array($value, self::OVERFLOW_AT, true) ? $value : self::DEFAULT_OVERFLOW_AT;
    }

    /**
     * The checked items laid out for the header.
     *
     * @return array{at: string, items: list<array{key: string, html: string, label: string|Label|null, dynamic: bool, overflowed: bool}>, row: list<array{key: string, html: string, label: string|Label|null, dynamic: bool, overflowed: bool}>, panel: list<array{key: string, html: string, label: string|Label|null, dynamic: bool, overflowed: bool}>, more: bool}
     *
     * @throws InvalidArgumentException when the list or an item is malformed (a key of the wrong shape, a repeated key,
     *                                  a missing html, an unknown `overflow` value)
     */
    public static function layout(mixed $items, mixed $overflowAt = null): array
    {
        $at = self::overflowAt($overflowAt);
        $items ??= [];
        if (!is_iterable($items)) {
            throw new InvalidArgumentException('header_end_items must be a list of {key, html, overflow?, label?} hashes.');
        }
        $all = $row = $dynamicRow = $dynamicPanel = $panel = [];
        $keys = [];
        $more = false;
        foreach ($items as $item) {
            $entry = self::item($item);
            if (isset($keys[$entry['key']])) {
                throw new InvalidArgumentException(\sprintf('header_end_items: the key "%s" is used twice.', $entry['key']));
            }
            $keys[$entry['key']] = true;
            $all[] = $entry;
            $folds = $entry['dynamic'] || $entry['overflowed'];
            $more = $more || $folds;
            if ($entry['dynamic'] && $entry['overflowed']) {
                $dynamicPanel[] = $entry;
            } elseif ($entry['dynamic']) {
                $dynamicRow[] = $entry;
            } elseif ($entry['overflowed']) {
                $panel[] = $entry;
            } else {
                $row[] = $entry;
            }
        }
        if ('never' === $at) {
            return ['at' => $at, 'items' => $all, 'row' => $all, 'panel' => [], 'more' => false];
        }

        return [
            'at' => $at,
            'items' => $all,
            'row' => [...$row, ...$dynamicRow],
            'panel' => [...$dynamicPanel, ...$panel],
            'more' => $more,
        ];
    }

    /**
     * @return array{key: string, html: string, label: string|Label|null, dynamic: bool, overflowed: bool}
     */
    private static function item(mixed $item): array
    {
        if (!\is_array($item)) {
            throw new InvalidArgumentException('header_end_items: every item must be a hash {key, html, overflow?, label?}.');
        }
        $key = $item['key'] ?? null;
        if (!\is_string($key) || 1 !== preg_match(self::KEY_PATTERN, $key)) {
            throw new InvalidArgumentException('header_end_items: "key" must match ^[a-z0-9-]{1,40}$.');
        }
        $html = $item['html'] ?? null;
        if (!\is_string($html) && !$html instanceof Stringable) {
            throw new InvalidArgumentException(\sprintf('header_end_items: the item "%s" needs its "html" (a string).', $key));
        }
        $overflow = $item['overflow'] ?? false;
        if (!\is_bool($overflow) && 'dynamic' !== $overflow) {
            throw new InvalidArgumentException(\sprintf('header_end_items: "overflow" of the item "%s" must be true, false or \'dynamic\'.', $key));
        }
        $label = $item['label'] ?? null;
        if (!$label instanceof Label && (!\is_string($label) || '' === trim($label))) {
            $label = null;
        }
        $dynamic = 'dynamic' === $overflow;

        return [
            'key' => $key,
            'html' => (string) $html,
            'label' => $label,
            'dynamic' => $dynamic,
            'overflowed' => $dynamic ? true === ($item['overflowed'] ?? false) : $overflow,
        ];
    }
}
