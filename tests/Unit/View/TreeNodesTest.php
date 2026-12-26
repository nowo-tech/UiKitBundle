<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Tests\Unit\View;

use Nowo\UiKitBundle\View\TreeNodes;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

/**
 * 2.89: the pure tree helpers. The expectations mirror nowo-ui-tree-core.test.ts (same DOM keys, same drop defaults).
 */
final class TreeNodesTest extends TestCase
{
    public function testDomKeyIsInjectiveAndKeepsSimpleIds(): void
    {
        self::assertSame('board-12', TreeNodes::domKey('board-12'));
        self::assertSame('42', TreeNodes::domKey(42));
        self::assertSame('fav_3Aboard_3A1', TreeNodes::domKey('fav:board:1'));
        self::assertSame('fav_5Fboard_5F1', TreeNodes::domKey('fav_board_1'));
        self::assertSame('a_20b_2F_3Cc_3E', TreeNodes::domKey('a b/<c>'));
        self::assertSame('_C3_A9', TreeNodes::domKey('é'));
        $ids = ['fav:board:1', 'fav-board-1', 'fav_board_1', 'fav_3Aboard_3A1'];
        self::assertCount(\count($ids), array_unique(array_map(TreeNodes::domKey(...), $ids)));
        self::assertSame('t-fav_3Aboard_3A1-group', TreeNodes::domId('t', 'fav:board:1', 'group'));
        self::assertSame('t-x-label', TreeNodes::domId('t', 'x', 'label'));
    }

    /**
     * @return iterable<string, array{0: mixed, 1: array<string, list<string>>, 2: string}>
     */
    public static function drops(): iterable
    {
        $all = ['inside', 'before', 'after'];
        yield 'absent' => [null, ['*' => $all], 'inside before after'];
        yield 'none' => ['none', ['*' => []], 'none'];
        yield 'inside' => ['inside', ['*' => ['inside']], 'inside'];
        yield 'between' => ['between', ['*' => ['before', 'after']], 'before after'];
        yield 'list' => [['between', 'inside', 'inside'], ['*' => $all], 'inside before after'];
        yield 'unknown string' => ['everywhere', ['*' => []], 'none'];
        yield 'scalar' => [7, ['*' => []], 'none'];
        yield 'bool' => [true, ['*' => []], 'none'];
        yield 'empty list' => [[], ['*' => []], 'none'];
        yield 'object' => [(object) ['board' => 'inside'], ['*' => []], 'none'];
        yield 'by kind' => [
            ['board' => 'inside', 'folder' => ['inside', 'between'], 'bad kind' => 'inside', '*' => 'none'],
            ['board' => ['inside'], 'folder' => $all, '*' => []],
            'board:inside folder:inside folder:before folder:after',
        ];
        yield 'kind and any' => [['board' => 'inside', '*' => 'between'], ['board' => ['inside'], '*' => ['before', 'after']], 'board:inside before after'];
    }

    /**
     * @param array<string, list<string>> $rules
     */
    #[DataProvider('drops')]
    public function testDropNormaliserAndAttribute(mixed $drop, array $rules, string $attr): void
    {
        self::assertSame($rules, TreeNodes::drop($drop));
        self::assertSame($attr, TreeNodes::dropRules($drop));
    }

    public function testKind(): void
    {
        self::assertSame('board', TreeNodes::kind('board'));
        self::assertSame('a_b-1', TreeNodes::kind('a_b-1'));
        self::assertNull(TreeNodes::kind(''));
        self::assertNull(TreeNodes::kind('a b'));
        self::assertNull(TreeNodes::kind(str_repeat('x', 51)));
        self::assertNull(TreeNodes::kind(3));
        self::assertNull(TreeNodes::kind(null));
        self::assertNull(TreeNodes::kind("board\n"), 'no trailing newline ($ without /D)');
        foreach (['__proto__', 'constructor', 'prototype'] as $reserved) {
            self::assertNull(TreeNodes::kind($reserved));
        }
        self::assertSame(['toString' => ['inside']], TreeNodes::drop(['toString' => 'inside', '__proto__' => 'inside', 'constructor' => 'between']));
    }

    public function testFeatures(): void
    {
        self::assertSame(['lazy' => false, 'dnd_keys' => false, 'draggable' => false, 'currents' => 0], TreeNodes::features([]));
        self::assertSame(['lazy' => false, 'dnd_keys' => false, 'draggable' => false, 'currents' => 1], TreeNodes::features(['junk', ['id' => 'a', 'current' => true, 'has_children' => true, 'children' => [['id' => 'b']]]]));
        self::assertSame(['lazy' => true, 'dnd_keys' => false, 'draggable' => false, 'currents' => 0], TreeNodes::features([['children' => [['has_children' => true, 'children_url' => '/c']]]]));
        self::assertFalse(TreeNodes::features([['has_children' => true, 'children_url' => '']])['lazy']);
        self::assertFalse(TreeNodes::features([['has_children' => true]])['lazy']);
        // Truthy, as the template reads them.
        self::assertTrue(TreeNodes::features([['has_children' => 1, 'children_url' => '/c']])['lazy']);
        self::assertFalse(TreeNodes::features([['has_children' => 0, 'children_url' => '/c']])['lazy']);
        self::assertFalse(TreeNodes::features([['has_children' => true, 'children_url' => '0']])['lazy']);
        self::assertSame(['lazy' => false, 'dnd_keys' => true, 'draggable' => false, 'currents' => 0], TreeNodes::features([['drop' => 'none']]));
        self::assertSame(['lazy' => false, 'dnd_keys' => true, 'draggable' => false, 'currents' => 0], TreeNodes::features([['drag_kind' => 'x']]));
        self::assertSame(['lazy' => false, 'dnd_keys' => true, 'draggable' => false, 'currents' => 0], TreeNodes::features([['draggable' => false]]));
        self::assertSame(['lazy' => false, 'dnd_keys' => true, 'draggable' => true, 'currents' => 2], TreeNodes::features([['current' => true], ['children' => [['draggable' => true, 'current' => 1]]]]));
    }

    public function testCurrentPathIsTheFirstCurrentNodeInDocumentOrder(): void
    {
        self::assertNull(TreeNodes::currentPath([]));
        self::assertNull(TreeNodes::currentPath(['junk', ['current' => false, 'children' => [['current' => 0]]]]));
        self::assertSame('0', TreeNodes::currentPath([['current' => true], ['current' => true]]));
        self::assertSame('1.0.1', TreeNodes::currentPath([
            ['id' => 'a'],
            ['id' => 'b', 'children' => [['id' => 'c', 'children' => [['id' => 'd'], ['id' => 'e', 'current' => true]]]]],
            ['id' => 'f', 'current' => true],
        ]));
        // Pre-order: a parent before its children.
        self::assertSame('0', TreeNodes::currentPath([['current' => true, 'children' => [['current' => true]]]]));
    }
}
