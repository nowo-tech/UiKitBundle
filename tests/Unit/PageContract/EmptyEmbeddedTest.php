<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Tests\Unit\PageContract;

use InvalidArgumentException;
use Nowo\UiKitBundle\DependencyInjection\Configuration;
use Nowo\UiKitBundle\Theme\Theme;
use Nowo\UiKitBundle\View\Column;
use Nowo\UiKitBundle\View\EmptyState;
use Nowo\UiKitBundle\View\ListPage;
use Nowo\UiKitBundle\View\PageHeader;
use PHPUnit\Framework\TestCase;
use Symfony\Component\Config\Definition\Exception\InvalidConfigurationException;
use Symfony\Component\Config\Definition\Processor;

/**
 * Beacon UX audit v1.200 #20: an empty state inside a card is flat (no card in a card). The `empty` partial option
 * `embedded` swaps the `empty` slot (a host may paint it as a panel) for `empty_embedded`; the list scaffold passes
 * `ListPage::$emptyEmbedded ?? theme.pages.list.empty_embedded` (default false: the 2.84 markup).
 */
final class EmptyEmbeddedTest extends TestCase
{
    /** The host paints the standalone empty state as a panel (Beacon: `empty: panel`). */
    private const THEME = ['classes' => ['empty' => 'panel']];

    public function testPartialStandaloneAndEmbedded(): void
    {
        $twig = PageContractTwig::create([], self::THEME + ['attributes' => ['empty' => ['data-host' => 'standalone'], 'empty_embedded' => ['data-host' => 'flat']]]);
        $empty = new EmptyState('No projects', 'Create one.');

        $standalone = $twig->render('@NowoUiKit/partials/_empty.html.twig', ['empty' => $empty]);
        self::assertStringContainsString('class="nowo-ui-empty nowo-ui-muted text-muted panel" data-host="standalone"', $standalone);
        self::assertStringNotContainsString('embedded', $standalone);
        // embedded: false is the default
        self::assertSame($standalone, $twig->render('@NowoUiKit/partials/_empty.html.twig', ['empty' => $empty, 'embedded' => false]));

        $embedded = $twig->render('@NowoUiKit/partials/_empty.html.twig', ['empty' => $empty, 'embedded' => true]);
        self::assertStringContainsString('class="nowo-ui-empty nowo-ui-muted text-muted nowo-ui-empty--embedded" data-host="flat"', $embedded);
        self::assertStringNotContainsString('panel', $embedded);
        self::assertStringContainsString('No projects', $embedded);

        // the 1.x message-only form follows the option too
        $plain = $twig->render('@NowoUiKit/partials/_empty.html.twig', ['message' => 'Nothing', 'embedded' => true]);
        self::assertStringContainsString('<p class="nowo-ui-empty nowo-ui-muted text-muted nowo-ui-empty--embedded">Nothing</p>', $plain);
        // only a real true counts
        self::assertStringContainsString('panel', $twig->render('@NowoUiKit/partials/_empty.html.twig', ['message' => 'Nothing', 'embedded' => 'yes']));
        // without the theme extension global
        self::assertStringContainsString('nowo-ui-empty--embedded', $twig->render('@NowoUiKit/partials/_empty.html.twig', ['message' => 'Nothing', 'embedded' => true, 'nowo_ui_theme' => null]));
    }

    public function testHostClassesOfTheEmbeddedSlot(): void
    {
        $twig = PageContractTwig::create([], ['classes' => ['empty' => 'panel', 'empty_embedded' => ['value' => 'host-flat', 'framework_defaults' => false]]]);
        $html = $twig->render('@NowoUiKit/partials/_empty.html.twig', ['message' => 'Nothing', 'embedded' => true]);
        self::assertStringContainsString('class="nowo-ui-empty nowo-ui-empty--embedded nowo-ui-muted host-flat"', $html);
    }

    public function testListScaffold(): void
    {
        $page = static fn (?bool $embedded): ListPage => new ListPage(new PageHeader('Projects'), [new Column('name')], [], empty: new EmptyState('No projects'), emptyEmbedded: $embedded);
        self::assertNull($page(null)->emptyEmbedded);

        $default = PageContractTwig::create([], self::THEME)->render('@NowoUiKit/page/list.html.twig', ['page' => $page(null)]);
        self::assertStringContainsString('panel" data-nowo-ui-region="empty"', $default);
        self::assertStringNotContainsString('nowo-ui-empty--embedded', $default);

        $html = PageContractTwig::create([], self::THEME)->render('@NowoUiKit/page/list.html.twig', ['page' => $page(true)]);
        self::assertStringContainsString('nowo-ui-empty--embedded" data-nowo-ui-region="empty"', $html);
        self::assertStringNotContainsString('panel', $html);

        $theme = self::THEME + ['pages' => ['list' => ['empty_embedded' => true]]];
        self::assertStringContainsString('nowo-ui-empty--embedded', PageContractTwig::create([], $theme)->render('@NowoUiKit/page/list.html.twig', ['page' => $page(null)]));
        // the page model wins over the host option
        self::assertStringNotContainsString('nowo-ui-empty--embedded', PageContractTwig::create([], $theme)->render('@NowoUiKit/page/list.html.twig', ['page' => $page(false)]));
    }

    public function testThemeAndConfiguration(): void
    {
        self::assertFalse((new Theme())->listEmptyEmbedded());
        self::assertTrue((new Theme(pages: ['list' => ['empty_embedded' => true]]))->listEmptyEmbedded());

        $config = (new Processor())->processConfiguration(new Configuration(), [['theme' => ['pages' => ['list' => ['empty_embedded' => true]]]]]);
        self::assertTrue(Theme::fromConfig('bootstrap5', $config['theme'])->listEmptyEmbedded());

        try {
            new Theme(pages: ['show' => ['empty_embedded' => true]]);
            self::fail('Expected an exception.');
        } catch (InvalidArgumentException $e) {
            self::assertStringContainsString('pages.show.empty_embedded: a boolean, on the list page type only.', $e->getMessage());
        }

        $this->expectException(InvalidConfigurationException::class);
        $this->expectExceptionMessage('Invalid nowo_ui_kit.theme.pages.form.empty_embedded: only the list page type takes it.');
        (new Processor())->processConfiguration(new Configuration(), [['theme' => ['pages' => ['form' => ['empty_embedded' => true]]]]]);
    }
}
