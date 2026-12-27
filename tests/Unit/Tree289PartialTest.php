<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Tests\Unit;

use Nowo\UiKitBundle\Theme\Theme;
use Nowo\UiKitBundle\Twig\ThemeExtension;
use PHPUnit\Framework\TestCase;
use Symfony\Bridge\Twig\Extension\TranslationExtension;
use Symfony\Component\Translation\IdentityTranslator;
use Twig\Environment;
use Twig\Loader\ArrayLoader;
use Twig\Loader\ChainLoader;
use Twig\Loader\FilesystemLoader;

/**
 * 2.89: the `tree` partial's per-node drag keys, the script labels, `lazy_actions`, `badge_label`, `actions: false` and
 * the canonical current node (Beacon spec 326 §3, contract UIKIT tree 2.89).
 */
final class Tree289PartialTest extends TestCase
{
    public function testPerNodeDragKeysPrintDraggableKindAndRules(): void
    {
        $html = $this->render([
            ['id' => 's1', 'label' => 'Space', 'href' => '/s1', 'drag_kind' => 'space', 'draggable' => false, 'drop' => ['board' => 'inside', 'folder' => 'inside'], 'children' => [
                ['id' => 'b1', 'label' => 'Board', 'href' => '/b1', 'drag_kind' => 'board', 'draggable' => true, 'drop' => ['board' => 'between']],
                ['id' => 'n1', 'label' => 'Note', 'href' => '/n1'],
            ]],
            ['id' => 'x', 'label' => 'X', 'href' => '/x', 'drag_kind' => 'not a kind', 'drop' => 'none'],
        ], ['attr' => ['id' => 't']]);

        self::assertStringContainsString('data-nowo-ui-tree-node="s1" data-nowo-ui-tree-kind="space" data-nowo-ui-tree-drop-rules="board:inside folder:inside"', $html);
        self::assertStringContainsString('data-nowo-ui-tree-node="b1" data-nowo-ui-tree-kind="board" data-nowo-ui-tree-drop-rules="board:before board:after"', $html);
        self::assertStringContainsString('data-nowo-ui-tree-node="n1">', $html, 'no keys: nothing printed');
        self::assertStringContainsString('data-nowo-ui-tree-node="x" data-nowo-ui-tree-drop-rules="none">', $html, 'an invalid kind is not printed');
        // A tree with a draggable node: every link says whether it drags (links drag natively otherwise).
        self::assertMatchesRegularExpression('/href="\/s1"[^>]*aria-owns="t-s1-group" draggable="false"/', $html);
        self::assertMatchesRegularExpression('/href="\/b1"[^>]*draggable="true"/', $html);
        self::assertMatchesRegularExpression('/href="\/n1"[^>]*draggable="false"/', $html);
        self::assertStringNotContainsString('data-nowo-ui-tree-movable', $html);
        // The script labels (IdentityTranslator: the keys).
        self::assertStringContainsString('data-nowo-ui-tree data-nowo-ui-tree-label-load-error="tree.load_error" data-nowo-ui-tree-label-load-error-announce="tree.load_error_announce" data-nowo-ui-tree-label-move-unavailable="tree.move_unavailable" data-nowo-ui-tree-label-retry="action.retry"', $html);
    }

    public function testMovableIsTheDefaultOfDraggable(): void
    {
        $html = $this->render([
            ['id' => 'a', 'label' => 'A', 'href' => '/a'],
            ['id' => 'b', 'label' => 'B', 'href' => '/b', 'draggable' => false],
        ], ['movable' => true, 'attr' => ['id' => 't']]);
        self::assertMatchesRegularExpression('/href="\/a"[^>]*draggable="true"/', $html);
        self::assertMatchesRegularExpression('/href="\/b"[^>]*draggable="false"/', $html);
        self::assertStringContainsString('data-nowo-ui-tree-label-retry', $html, 'a 2.89 key prints the labels');
    }

    public function testDraggableFalseAloneOnAStaticTree(): void
    {
        $html = $this->render([['id' => 'a', 'label' => 'A', 'href' => '/a', 'draggable' => false], ['id' => 'b', 'label' => 'B', 'href' => '/b']]);
        self::assertMatchesRegularExpression('/href="\/a"[^>]*draggable="false"/', $html);
        self::assertDoesNotMatchRegularExpression('/href="\/b"[^>]*draggable/', $html);
    }

    public function testTreesWithoutLazyOrDragKeysPrintNoLabels(): void
    {
        $html = $this->render([['id' => 'a', 'label' => 'A', 'href' => '/a']], ['movable' => true]);
        // 2.91: the label span's public hook data-nowo-ui-tree-label shares the prefix of the root's script labels.
        self::assertStringNotContainsString('data-nowo-ui-tree-label-', $html);
        self::assertStringNotContainsString('data-nowo-ui-tree-debug', $html);
        $lazy = $this->render([['id' => 'a', 'label' => 'A', 'href' => '/a', 'has_children' => true, 'children_url' => '/c']]);
        self::assertSame(4, substr_count($lazy, 'data-nowo-ui-tree-label-'));
    }

    public function testBadgeLabelAndActionsFalse(): void
    {
        $html = $this->render([
            ['id' => 'a', 'label' => 'A', 'href' => '/a', 'badge' => '3', 'badge_label' => '3 open <tasks>'],
            ['id' => 'b', 'label' => 'B', 'href' => '/b', 'badge' => '1', 'actions' => false],
        ], ['actions_template' => 'actions.twig']);
        self::assertStringContainsString('<span class="nowo-ui-tree__badge" data-nowo-ui-tree-badge aria-hidden="true">3</span><span class="visually-hidden">3 open &lt;tasks&gt;</span>', $html);
        self::assertStringContainsString('<span class="nowo-ui-tree__badge" data-nowo-ui-tree-badge>1</span>', $html);
        self::assertStringContainsString('<button data-for="a"></button>', $html);
        self::assertStringNotContainsString('data-for="b"', $html);
    }

    public function testLazyActionsAreRenderedOnceAsTemplatesWithPlaceholders(): void
    {
        $html = $this->render([['id' => 'a', 'label' => 'A', 'href' => '/a', 'has_children' => true, 'children_url' => '/c']], [
            'attr' => ['id' => 't'],
            'lazy_actions' => 'lazy.twig',
        ]);
        self::assertSame(1, substr_count($html, '<template'));
        self::assertStringContainsString('<template data-nowo-ui-tree-actions="default"><button type="button" aria-label="More for {label}" data-href="{href}" data-lazy="1">{id}</button></template>', $html);
        self::assertMatchesRegularExpression('/<\/template>\s*<\/ul>$/', $html, 'inside the tree root, after the items');

        $map = $this->render([['id' => 'a', 'label' => 'A', 'href' => '/a']], ['lazy_actions' => ['default' => 'lazy.twig', 'board' => 'actions.twig']]);
        self::assertStringContainsString('<template data-nowo-ui-tree-actions="board"><button data-for="{id}"></button></template>', $map);
        self::assertStringContainsString('data-nowo-ui-tree-label-retry', $map, 'lazy actions print the labels');
    }

    public function testOnlyTheFirstCurrentNodeIsTheCurrentPage(): void
    {
        $nodes = [
            ['id' => 'fav:board:1', 'label' => 'Fav', 'href' => '/b/1', 'current' => true],
            ['id' => 'space', 'label' => 'Space', 'href' => '/s', 'children' => [['id' => 'board:1', 'label' => 'Board', 'href' => '/b/1', 'current' => true]]],
        ];
        $html = $this->render($nodes, ['attr' => ['id' => 't']]);
        self::assertSame(1, substr_count($html, 'aria-current="page"'));
        self::assertSame(1, substr_count($html, 'is-current'));
        self::assertSame(1, substr_count($html, 'tabindex="0"'));
        self::assertMatchesRegularExpression('/href="\/b\/1" role="treeitem" data-nowo-ui-tree-item tabindex="0"[^>]*aria-current="page"/', $html);
        self::assertStringContainsString('data-nowo-ui-tree-node="fav:board:1">', $html);
        self::assertStringNotContainsString('data-nowo-ui-tree-current-ignored', $html, 'no debug: no marker');
        self::assertStringNotContainsString('data-nowo-ui-tree-debug', $html);

        $debug = $this->render($nodes, ['attr' => ['id' => 't']], true);
        self::assertStringContainsString('data-nowo-ui-tree-debug', $debug);
        self::assertStringContainsString('data-nowo-ui-tree-node="board:1" data-nowo-ui-tree-current-ignored', $debug);
        self::assertSame(1, substr_count($debug, 'data-nowo-ui-tree-current-ignored'));
    }

    public function testDebugIsPrintedOnlyForTreesThatUseTheNewFeatures(): void
    {
        self::assertStringNotContainsString('data-nowo-ui-tree-debug', $this->render([['id' => 'a', 'label' => 'A', 'href' => '/a', 'current' => true]], [], true));
        self::assertStringContainsString('data-nowo-ui-tree-debug', $this->render([['id' => 'a', 'label' => 'A', 'href' => '/a', 'has_children' => true, 'children_url' => '/c']], [], true));
    }

    public function testDropNormaliserIsATwigFunction(): void
    {
        $twig = $this->twig();
        self::assertSame('{"board":["inside"]}', $twig->createTemplate('{{ nowo_ui_tree_drop({board: "inside"})|json_encode|raw }}')->render());
        self::assertSame('inside before after', $twig->createTemplate('{{ nowo_ui_tree_drop_rules(null) }}')->render());
        self::assertSame('t-a_3Ab-label', $twig->createTemplate('{{ nowo_ui_tree_dom_id("t", "a:b", "label") }}')->render());
    }

    /**
     * @param list<mixed>          $nodes
     * @param array<string, mixed> $options
     */
    private function render(array $nodes, array $options = [], bool $debug = false): string
    {
        // 2.91: debug comes from kernel.debug (nowo_ui_debug()), not app.debug.
        return trim($this->twig($debug)->render('t.twig', ['nodes' => $nodes, 'options' => $options]));
    }

    private function twig(bool $debug = false): Environment
    {
        $fs = new FilesystemLoader();
        $fs->addPath(\dirname(__DIR__, 2).'/src/Resources/views', 'NowoUiKitBundle');
        $twig = new Environment(new ChainLoader([new ArrayLoader([
            't.twig' => "{% include '@NowoUiKitBundle/partials/_tree.html.twig' with {nodes: nodes, label: 'Pages'}|merge(options) %}",
            'actions.twig' => '<button data-for="{{ node.id }}"></button>',
            'lazy.twig' => '<button type="button" aria-label="More for {{ node.label }}" data-href="{{ node.href }}" data-lazy="{{ node.lazy ? 1 : 0 }}">{{ node.id }}</button>',
        ]), $fs]), ['strict_variables' => true]);
        $twig->addExtension(new TranslationExtension(new IdentityTranslator()));
        $twig->addExtension(new ThemeExtension(new Theme(), debug: $debug));
        $twig->addGlobal('nowo_ui_kit_css_framework', 'custom');

        return $twig;
    }
}
