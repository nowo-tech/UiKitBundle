<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Tests\Unit\View;

use Nowo\UiKitBundle\View\MenuBadge;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

/**
 * 2.90: the `toggle_badge` option of the `menu` partial.
 */
final class MenuBadgeTest extends TestCase
{
    /**
     * @return iterable<string, array{mixed, array{kind: string, text: string}|null}>
     */
    public static function badges(): iterable
    {
        yield 'true' => [true, ['kind' => 'dot', 'text' => '']];
        yield 'auto' => ['auto', ['kind' => 'auto', 'text' => '']];
        yield 'count' => [3, ['kind' => 'count', 'text' => '3']];
        yield '99' => [99, ['kind' => 'count', 'text' => '99']];
        yield '100' => [100, ['kind' => 'count', 'text' => '99+']];
        yield 'zero' => [0, null];
        yield 'negative' => [-4, null];
        yield 'digit string' => ['250', ['kind' => 'count', 'text' => '99+']];
        yield 'zero string' => ['0', null];
        yield 'short text' => ['new', ['kind' => 'text', 'text' => 'new']];
        yield 'long text' => ['Beta!', ['kind' => 'text', 'text' => 'Beta']];
        yield 'multibyte text' => ['¡Ñandú!', ['kind' => 'text', 'text' => '¡Ñan']];
        yield 'padded' => ['  7 ', ['kind' => 'count', 'text' => '7']];
        yield 'blank' => ['   ', null];
        yield 'null' => [null, null];
        yield 'false' => [false, null];
        yield 'float' => [2.5, null];
        yield 'array' => [[1], null];
    }

    /**
     * @param array{kind: string, text: string}|null $expected
     */
    #[DataProvider('badges')]
    public function testResolve(mixed $badge, ?array $expected): void
    {
        self::assertSame($expected, MenuBadge::resolve($badge));
    }

    /** ZQI-N4: text badges are cut by grapheme with ext-intl, so a combining accent or an emoji sequence is never split. */
    public function testCutByGraphemes(): void
    {
        $text = "Ne\u{301}e\u{301}w"; // N, e + combining acute, e + combining acute, w: 4 graphemes, 6 code points
        $family = "\u{1F468}\u{200D}\u{1F469}\u{200D}\u{1F467}abc"; // one family emoji (5 code points) + "abc": 4 graphemes
        if (\function_exists('grapheme_substr')) {
            self::assertSame($text, MenuBadge::cut($text.'!'));
            self::assertSame($family, MenuBadge::cut($family.'d'));
            self::assertSame(['kind' => 'text', 'text' => $text], MenuBadge::resolve($text.'xyz'));
        }
        // Without intl (or for invalid UTF-8, which intl refuses): code points.
        self::assertSame("Ne\u{301}e", MenuBadge::cut($text, false));
        self::assertSame(mb_substr("ab\xFFcd", 0, 4), MenuBadge::cut("ab\xFFcd", false));
        self::assertSame(mb_substr("ab\xFFcdef", 0, 4), MenuBadge::cut("ab\xFFcdef"));
    }
}
