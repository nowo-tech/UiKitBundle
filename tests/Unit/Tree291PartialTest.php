<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Tests\Unit;

use FilesystemIterator;
use Nowo\UiKitBundle\Theme\Theme;
use Nowo\UiKitBundle\Twig\ThemeExtension;
use PHPUnit\Framework\TestCase;
use RecursiveDirectoryIterator;
use RecursiveIteratorIterator;
use RuntimeException;
use Symfony\Bridge\Twig\AppVariable;
use Symfony\Bridge\Twig\Extension\TranslationExtension;
use Symfony\Component\Translation\IdentityTranslator;
use Twig\Environment;
use Twig\Loader\ArrayLoader;
use Twig\Loader\ChainLoader;
use Twig\Loader\FilesystemLoader;

/**
 * 2.91: the `tree` partial's public styling hooks (data-nowo-ui-tree-label / data-nowo-ui-tree-badge) and its debug flag
 * from kernel.debug (nowo_ui_debug()) instead of app.debug, which throws on an AppVariable without setDebug().
 */
final class Tree291PartialTest extends TestCase
{
    public function testLabelAndBadgeCarryThePublicHooks(): void
    {
        $html = $this->render([
            ['id' => 'a', 'label' => 'Alpha', 'href' => '/a', 'badge' => '3', 'badge_label' => '3 open', 'children' => [
                ['id' => 'b', 'label' => 'Beta', 'href' => '/b'],
            ]],
        ]);

        self::assertStringContainsString('<span class="nowo-ui-tree__label" data-nowo-ui-tree-label>Alpha</span>', $html);
        self::assertStringContainsString('<span class="nowo-ui-tree__label" data-nowo-ui-tree-label>Beta</span>', $html);
        self::assertStringContainsString('<span class="nowo-ui-tree__badge" data-nowo-ui-tree-badge aria-hidden="true">3</span>', $html);
        self::assertSame(2, substr_count($html, ' data-nowo-ui-tree-label>'));
        self::assertSame(1, substr_count($html, ' data-nowo-ui-tree-badge'), 'only nodes with a badge');
        self::assertStringNotContainsString('data-nowo-ui-tree-badge', $this->render([['id' => 'x', 'label' => 'X', 'href' => '/x']]));
    }

    public function testABareAppVariableWithoutSetDebugDoesNotThrow(): void
    {
        $app = new AppVariable();
        try {
            $app->getDebug();
            self::fail('A bare AppVariable throws on app.debug (the 2.90 failure).');
        } catch (RuntimeException) {
        }

        // Lazy children and two current nodes: both used to read app.debug.
        $nodes = [
            ['id' => 'a', 'label' => 'A', 'href' => '/a', 'current' => true, 'has_children' => true, 'children_url' => '/c'],
            ['id' => 'b', 'label' => 'B', 'href' => '/b', 'current' => true],
        ];
        $html = $this->render($nodes, false, $app);
        self::assertStringContainsString('data-nowo-ui-tree ', $html);
        self::assertStringNotContainsString('data-nowo-ui-tree-debug', $html);
        self::assertStringNotContainsString('data-nowo-ui-tree-current-ignored', $html);

        $debug = $this->render($nodes, true, $app);
        self::assertStringContainsString('data-nowo-ui-tree-debug', $debug);
        self::assertStringContainsString('data-nowo-ui-tree-node="b" data-nowo-ui-tree-current-ignored', $debug);
    }

    public function testDebugIsTheInjectedKernelDebug(): void
    {
        self::assertSame('1', $this->twig(true)->createTemplate('{{ nowo_ui_debug() ? 1 : 0 }}')->render());
        self::assertSame('0', $this->twig(false)->createTemplate('{{ nowo_ui_debug() ? 1 : 0 }}')->render());
        self::assertSame('0', $this->twig(false, new class {
            public bool $debug = true;
        })->createTemplate('{{ nowo_ui_debug() ? 1 : 0 }}')->render(), 'app.debug is no longer read');
    }

    /** Every way a template can read AppVariable::getDebug(): app.debug, app['debug'], attribute(app, 'debug'), app.getDebug(). */
    private const APP_DEBUG = '/\bapp\s*\??\.\s*(?:debug|getDebug)\b|\bapp\s*\[\s*[\'"](?:debug|getDebug)[\'"]\s*\]|\battribute\(\s*app\s*,\s*[\'"](?:debug|getDebug)[\'"]/i';

    public function testTheGuardSeesEveryWayToReadAppDebug(): void
    {
        foreach (['app.debug', 'app . debug', "app['debug']", 'app["debug"]', "attribute(app, 'debug')", 'attribute( app,"debug")', 'app.getDebug()', 'app.getdebug()', "attribute(app, 'getDebug')", 'app?.debug'] as $read) {
            self::assertMatchesRegularExpression(self::APP_DEBUG, '{% if '.$read.' %}', $read);
        }
        foreach (['nowo_ui_debug()', 'app.request', "attribute(app, 'request')", 'app.debugger', 'myapp.debug', "data['debug']"] as $other) {
            self::assertDoesNotMatchRegularExpression(self::APP_DEBUG, '{% if '.$other.' %}', $other);
        }
    }

    public function testNoKitTemplateReadsAppDebug(): void
    {
        $files = new RecursiveIteratorIterator(new RecursiveDirectoryIterator(\dirname(__DIR__, 2).'/src/Resources/views', FilesystemIterator::SKIP_DOTS));
        foreach ($files as $file) {
            if (str_ends_with((string) $file, '.twig')) {
                self::assertDoesNotMatchRegularExpression(self::APP_DEBUG, preg_replace('/\{#.*?#\}/s', '', (string) file_get_contents((string) $file)) ?? '', (string) $file);
            }
        }
    }

    /**
     * @param list<mixed> $nodes
     */
    private function render(array $nodes, bool $debug = false, ?object $app = null): string
    {
        return trim($this->twig($debug, $app)->render('t.twig', ['nodes' => $nodes]));
    }

    private function twig(bool $debug, ?object $app = null): Environment
    {
        $fs = new FilesystemLoader();
        $fs->addPath(\dirname(__DIR__, 2).'/src/Resources/views', 'NowoUiKitBundle');
        $twig = new Environment(new ChainLoader([new ArrayLoader([
            't.twig' => "{% include '@NowoUiKitBundle/partials/_tree.html.twig' with {nodes: nodes, label: 'Pages', attr: {id: 't'}} %}",
        ]), $fs]), ['strict_variables' => true]);
        $twig->addExtension(new TranslationExtension(new IdentityTranslator()));
        $twig->addExtension(new ThemeExtension(new Theme(), debug: $debug));
        $twig->addGlobal('nowo_ui_kit_css_framework', 'custom');
        if (null !== $app) {
            $twig->addGlobal('app', $app);
        }

        return $twig;
    }
}
