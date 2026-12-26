<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Tests\Unit\Shell;

use ArrayIterator;
use InvalidArgumentException;
use Nowo\UiKitBundle\Shell\HeaderEndItems;
use Nowo\UiKitBundle\View\Label;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;
use Stringable;

/**
 * 2.90: `header_end_items` / `header_overflow_at` of the app shell, checked and laid out (row, panel, toggle).
 */
final class HeaderEndItemsTest extends TestCase
{
    public function testOverflowAtPresets(): void
    {
        foreach (['phone', 'narrow', 'tablet', 'never'] as $preset) {
            self::assertSame($preset, HeaderEndItems::overflowAt($preset));
        }
        foreach ([null, '', 'desktop', '48rem', 3, true] as $invalid) {
            self::assertSame('phone', HeaderEndItems::overflowAt($invalid));
        }
    }

    public function testLayoutOrdersRowThenPanelAndKeepsTheGivenOrderInEachGroup(): void
    {
        $html = new class implements Stringable {
            public function __toString(): string
            {
                return '<b>u</b>';
            }
        };
        $label = new Label('header.theme');
        $layout = HeaderEndItems::layout([
            ['key' => 'theme', 'html' => 'T', 'overflow' => true, 'label' => $label],
            ['key' => 'search', 'html' => 'S'],
            ['key' => 'timer', 'html' => 'Ti', 'overflow' => 'dynamic'],
            ['key' => 'locale', 'html' => 'L', 'overflow' => true, 'label' => 'Language'],
            ['key' => 'chat', 'html' => 'C', 'overflow' => 'dynamic', 'overflowed' => true, 'label' => '  '],
            ['key' => 'user', 'html' => $html, 'overflow' => false, 'label' => null],
        ], 'narrow');

        self::assertSame('narrow', $layout['at']);
        self::assertTrue($layout['more']);
        self::assertSame(['search', 'user', 'timer'], array_column($layout['row'], 'key'));
        self::assertSame(['chat', 'theme', 'locale'], array_column($layout['panel'], 'key'));
        self::assertSame(['theme', 'search', 'timer', 'locale', 'chat', 'user'], array_column($layout['items'], 'key'));
        self::assertSame('<b>u</b>', $layout['row'][1]['html']);
        self::assertSame($label, $layout['panel'][1]['label']);
        self::assertSame('Language', $layout['panel'][2]['label']);
        self::assertNull($layout['panel'][0]['label']);
        self::assertSame([true, true], [$layout['panel'][0]['dynamic'], $layout['panel'][0]['overflowed']]);
        self::assertSame([true, false], [$layout['row'][2]['dynamic'], $layout['row'][2]['overflowed']]);
    }

    public function testNoToggleWithoutFoldingItems(): void
    {
        $layout = HeaderEndItems::layout(new ArrayIterator([['key' => 'a', 'html' => 'A'], ['key' => 'b', 'html' => 'B', 'overflowed' => true]]));

        self::assertSame('phone', $layout['at']);
        self::assertFalse($layout['more']);
        self::assertSame(['a', 'b'], array_column($layout['row'], 'key'));
        self::assertSame([], $layout['panel']);
        self::assertSame(['at' => 'phone', 'items' => [], 'row' => [], 'panel' => [], 'more' => false], HeaderEndItems::layout(null));
    }

    public function testNeverKeepsTheGivenOrderAndFoldsNothing(): void
    {
        $layout = HeaderEndItems::layout([
            ['key' => 'theme', 'html' => 'T', 'overflow' => true],
            ['key' => 'search', 'html' => 'S'],
            ['key' => 'timer', 'html' => 'Ti', 'overflow' => 'dynamic', 'overflowed' => true],
        ], 'never');

        self::assertSame('never', $layout['at']);
        self::assertFalse($layout['more']);
        self::assertSame(['theme', 'search', 'timer'], array_column($layout['row'], 'key'));
        self::assertSame([], $layout['panel']);
    }

    /**
     * @return iterable<string, array{mixed, string}>
     */
    public static function malformed(): iterable
    {
        yield 'not a list' => ['nope', 'must be a list'];
        yield 'not a hash' => [['x'], 'every item must be a hash'];
        yield 'no key' => [[['html' => 'x']], '"key" must match'];
        yield 'upper case key' => [[['key' => 'Search', 'html' => 'x']], '"key" must match'];
        yield 'key with a space' => [[['key' => 'a b', 'html' => 'x']], '"key" must match'];
        yield 'key with a quote' => [[['key' => 'a"onclick', 'html' => 'x']], '"key" must match'];
        yield 'key too long' => [[['key' => str_repeat('a', 41), 'html' => 'x']], '"key" must match'];
        yield 'key with a new line' => [[['key' => "abc\n", 'html' => 'x']], '"key" must match'];
        yield 'int key' => [[['key' => 1, 'html' => 'x']], '"key" must match'];
        yield 'no html' => [[['key' => 'a']], 'needs its "html"'];
        yield 'array html' => [[['key' => 'a', 'html' => ['x']]], 'needs its "html"'];
        yield 'bad overflow' => [[['key' => 'a', 'html' => 'x', 'overflow' => 'yes']], '"overflow" of the item "a"'];
        yield 'repeated key' => [[['key' => 'a', 'html' => 'x'], ['key' => 'a', 'html' => 'y']], 'the key "a" is used twice'];
    }

    #[DataProvider('malformed')]
    public function testMalformedItemsAreRefused(mixed $items, string $message): void
    {
        $this->expectException(InvalidArgumentException::class);
        $this->expectExceptionMessage($message);
        HeaderEndItems::layout($items);
    }

    public function testTheLongestKeyIsAccepted(): void
    {
        $key = str_repeat('a-9', 13).'z';
        self::assertSame($key, HeaderEndItems::layout([['key' => $key, 'html' => '']])['row'][0]['key']);
    }
}
