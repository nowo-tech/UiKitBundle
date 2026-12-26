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
}
