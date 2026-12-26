<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\View;

/**
 * The `toggle_badge` option of the `menu` partial (2.90): a dot or a short badge drawn on the toggle
 * (`<span class="nowo-ui-menu__badge" aria-hidden="true">`), whose meaning the toggle's visually hidden
 * `toggle_badge_label` carries (WCAG 1.3.3 / 1.4.1).
 *
 *  - `true`: a dot;
 *  - an int: a count, `99+` above 99; 0 or less draws nothing;
 *  - a string: digits only count as an int; anything else is drawn as is, at most 4 characters (longer is cut);
 *    a blank string draws nothing;
 *  - `'auto'`: a dot the kit CSS shows while the menu holds a `[data-nowo-ui-badge]` other than `0` or empty (`:has()`),
 *    for counts the host updates live; nowo-ui-popover.js mirrors that state into the hidden label;
 *  - null, false or anything else: no badge.
 *
 * Pure and static (worker safe).
 */
final class MenuBadge
{
    public const MAX_COUNT = 99;

    public const MAX_TEXT = 4;

    /**
     * @return array{kind: 'dot'|'auto'|'count'|'text', text: string}|null
     */
    public static function resolve(mixed $badge): ?array
    {
        if (true === $badge) {
            return ['kind' => 'dot', 'text' => ''];
        }
        if ('auto' === $badge) {
            return ['kind' => 'auto', 'text' => ''];
        }
        if (\is_string($badge)) {
            $badge = trim($badge);
            if ('' === $badge) {
                return null;
            }
            if (!ctype_digit($badge)) {
                return ['kind' => 'text', 'text' => mb_substr($badge, 0, self::MAX_TEXT)];
            }
            $badge = (int) $badge;
        }
        if (!\is_int($badge) || $badge <= 0) {
            return null;
        }

        return ['kind' => 'count', 'text' => $badge > self::MAX_COUNT ? self::MAX_COUNT.'+' : (string) $badge];
    }
}
