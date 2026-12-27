<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Tests\Unit\PageContract;

use PHPUnit\Framework\TestCase;

/**
 * 2.89: a `movable` tree that uses none of the new keys (no lazy node, no `draggable` / `drop` / `drag_kind`, one
 * `current`, ids of letters and digits) renders byte-identical to UiKit 2.88. tests/Fixtures/bc-2.88/tree_movable.html is
 * the 2.33.1 fixture bc-2.33/tree.html (which 2.34–2.88 render unchanged, SmallOptions234BcTest) without its lazy node
 * `a2` (and `a1`'s set size 1), so it is the 2.88 output of the scenario below; no whitespace normalisation.
 * The lazy scenarios of bc-2.33 changed by the four label attributes only (Q-UT-3); this test pins that too.
 */
final class Tree289BcTest extends TestCase
{
    private const LABELS = ' data-nowo-ui-tree-label-load-error="Couldn’t load" data-nowo-ui-tree-label-load-error-announce="Couldn’t load the items of %label%." data-nowo-ui-tree-label-move-unavailable="Can’t move here." data-nowo-ui-tree-label-retry="Retry"';

    public function testAMovableTreeWithoutNewKeysIsByteIdenticalTo288(): void
    {
        $html = PageContractTwig::create()->render('@NowoUiKitBundle/partials/_tree.html.twig', [
            'label' => 'Pages',
            'movable' => true,
            'attr' => ['id' => 'pages'],
            'nodes' => [
                ['id' => 'a', 'label' => 'Alpha', 'href' => '/a', 'expanded' => true, 'icon' => 'A', 'badge' => '2', 'children' => [
                    ['id' => 'a1', 'label' => 'Apple', 'href' => '/a1', 'current' => true],
                ]],
                ['id' => 'b', 'label' => 'Beta', 'href' => '/b'],
            ],
        ]);

        // 2.91: without the two public tree hooks (TreeHooks291), byte-identical to 2.88.
        self::assertSame((string) file_get_contents(\dirname(__DIR__, 2).'/Fixtures/bc-2.88/tree_movable.html'), TreeHooks291::strip($html));
        self::assertStringNotContainsString('data-nowo-ui-tree-label-', $html);
        self::assertSame(3, substr_count($html, ' data-nowo-ui-tree-label>'));
        self::assertSame(1, substr_count($html, ' data-nowo-ui-tree-badge>'));
    }

    public function testTheLazyFixturesOnlyGainedTheLabels(): void
    {
        $dir = SmallOptions234BcTest::fixtureDir();
        foreach (['tree', 'tree_actions'] as $name) {
            $fixture = (string) file_get_contents($dir.'/'.$name.'.html');
            self::assertSame(1, substr_count($fixture, self::LABELS), $name);
            $rendered = TreeHooks291::strip(SmallOptions234BcTest::renders()[$name]());
            self::assertSame($fixture, $rendered, $name);
            // Without the labels, the 2.33.1 bytes: the lazy node's group id, attributes and whitespace are unchanged.
            self::assertStringNotContainsString('data-nowo-ui-tree-label', str_replace(self::LABELS, '', $rendered));
        }
    }
}
