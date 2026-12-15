<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Tests\Unit\PageContract;

use InvalidArgumentException;
use Nowo\UiKitBundle\DependencyInjection\Configuration;
use Nowo\UiKitBundle\Theme\Theme;
use Nowo\UiKitBundle\Theme\ThemeSlots;
use Nowo\UiKitBundle\View\AreaNav;
use Nowo\UiKitBundle\View\AreaNavItem;
use Nowo\UiKitBundle\View\PageHeader;
use Nowo\UiKitBundle\View\ShowPage;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;
use Symfony\Component\Config\Definition\Exception\InvalidConfigurationException;
use Symfony\Component\Config\Definition\Processor;
use Symfony\Component\DomCrawler\Crawler;

/**
 * 2.80: opt-in overflow handling of the `tabs` partial (`overflow: 'scroll_buttons'`, default
 * `nowo_ui_kit.theme.tabs_overflow`). Off (the default, `none` or any other value), the output is the 2.79 one byte for
 * byte: tests/Fixtures/bc-2.79/_tabs.html.twig is the 2.79 template, rendered side by side with the current one.
 */
final class TabsOverflow280Test extends TestCase
{
    private const PARTIAL = '@NowoUiKitBundle/partials/_tabs.html.twig';

    /**
     * @return iterable<string, array{0: array<string, mixed>, 1?: array<string, mixed>, 2?: string}>
     */
    public static function offCases(): iterable
    {
        $items = [
            ['label' => 'Overview', 'href' => '/o', 'current' => true],
            ['label' => 'Members', 'href' => '/m', 'attr' => ['class' => 'x', 'data-turbo' => 'false']],
            ['label' => ['key' => 'tabs.nav', 'domain' => 'NowoUiKitBundle'], 'href' => '/s'],
        ];
        $icons = [
            ['label' => 'Issues', 'href' => '/i', 'current' => true, 'icon' => 'view'],
            ['label' => 'Bugs', 'href' => '/b', 'icon' => 'tabler:bug'],
            ['label' => 'Gear', 'href' => '/g', 'icon' => 'bi:gear'],
        ];

        yield 'primary, defaults' => [['items' => $items]];
        yield 'secondary' => [['items' => $items, 'level' => 'secondary']];
        yield 'icons, attr, region, aria_label' => [['items' => $icons, 'attr' => ['class' => 'extra', 'data-turbo' => false, 'data-x' => true, 'data-y' => 'z'], 'region' => 'area-nav', 'aria_label' => 'Project']];
        yield 'overflow none' => [['items' => $items, 'overflow' => 'none']];
        yield 'overflow null' => [['items' => $items, 'overflow' => null]];
        yield 'unknown overflow value' => [['items' => $items, 'overflow' => 'menu']];
        yield 'tailwind' => [['items' => $items, 'level' => 'secondary'], [], 'tailwind'];
        yield 'theme with classes and attributes' => [['items' => $icons, 'bundle' => 'NowoWikiBundle'], ['classes' => ['tabs' => 'app-tabs'], 'attributes' => ['tabs' => ['data-controller' => 'nav']]]];
        yield 'theme tabs_overflow none' => [['items' => $items], ['tabs_overflow' => 'none']];
        yield 'theme scroll_buttons, partial says none' => [['items' => $items, 'overflow' => 'none'], ['tabs_overflow' => 'scroll_buttons']];
    }

    /**
     * @param array<string, mixed> $vars
     * @param array<string, mixed> $theme
     */
    #[DataProvider('offCases')]
    public function testOffIsByteIdenticalTo279(array $vars, array $theme = [], string $framework = 'bootstrap5'): void
    {
        $fixture = (string) file_get_contents(PageContractTwig::root().'/tests/Fixtures/bc-2.79/_tabs.html.twig');
        $twig = PageContractTwig::create(['bc279_tabs' => $fixture], $theme, $framework);
        // The 2.79 template ignores `overflow`, and its own theme default does not exist: render it with the same vars.
        $expected = $twig->render('bc279_tabs', $vars);

        self::assertSame($expected, $twig->render(self::PARTIAL, $vars));
        self::assertStringNotContainsString('nowo-ui-tabs-overflow', $expected);
    }

    public function testScrollButtonsWrapTheNavWithTwoHiddenChevronButtons(): void
    {
        $html = PageContractTwig::create()->render(self::PARTIAL, ['overflow' => 'scroll_buttons', 'items' => [
            ['label' => 'Overview', 'href' => '/o', 'current' => true],
            ['label' => 'Members', 'href' => '/m'],
        ]]);
        $c = new Crawler($html);

        $root = $c->filter('div.nowo-ui-tabs-overflow');
        self::assertCount(1, $root);
        self::assertSame('scroll_buttons', $root->attr('data-nowo-ui-tabs-overflow'));
        self::assertStringContainsString('nowo-ui-tabs-overflow--primary', (string) $root->attr('class'));

        $children = $root->children();
        self::assertSame(['button', 'nav', 'button'], $children->each(static fn (Crawler $n): string => $n->nodeName()));

        $nav = $root->filter('nav');
        self::assertNotNull($nav->attr('data-nowo-ui-tabs-overflow-strip'));
        // ZGT-L1: the framework margin class moves from the <nav> to the wrapper (the buttons span the row only).
        self::assertSame('nowo-ui-tabs nav nav-tabs', $nav->attr('class'));
        self::assertSame('nowo-ui-tabs-overflow nowo-ui-tabs-overflow--primary mb-3', $root->attr('class'));
        self::assertSame('Sections', $nav->attr('aria-label'));
        self::assertCount(2, $nav->filter('a'));
        self::assertSame('page', $nav->filter('a')->first()->attr('aria-current'));

        // 2.84.1: both read as scrolling (aria-label and title), with the right-to-left name for the runtime, and each
        // draws its own chevron (no mirrored copy).
        foreach (['start' => ['Scroll tabs left', 'Scroll tabs right', 'M15 6l-6 6 6 6'], 'end' => ['Scroll tabs right', 'Scroll tabs left', 'M9 6l6 6-6 6']] as $side => [$label, $rtl, $path]) {
            $button = $root->filter('[data-nowo-ui-tabs-overflow-button="'.$side.'"]');
            self::assertSame('button', $button->attr('type'));
            self::assertSame($label, $button->attr('aria-label'));
            self::assertSame($label, $button->attr('title'));
            self::assertSame($label, $button->attr('data-nowo-ui-tabs-overflow-label-ltr'));
            self::assertSame($rtl, $button->attr('data-nowo-ui-tabs-overflow-label-rtl'));
            self::assertSame($path, $button->filter('svg path')->attr('d'));
            self::assertNotNull($button->attr('hidden'), 'hidden until the runtime finds hidden tabs');
            self::assertStringContainsString('nowo-ui-tabs-overflow__button--'.$side, (string) $button->attr('class'));
            self::assertSame('true', $button->filter('svg')->attr('aria-hidden'));
            self::assertSame('false', $button->filter('svg')->attr('focusable'));
        }

        // CSP: no inline handlers, no inline styles, no inline scripts.
        self::assertDoesNotMatchRegularExpression('/\son[a-z]+=|\sstyle=|<script/i', $html);
    }

    public function testSecondaryLevelTailwindAndIconModes(): void
    {
        $twig = PageContractTwig::create([], [], 'tailwind');
        $html = $twig->render(self::PARTIAL, ['overflow' => 'scroll_buttons', 'level' => 'secondary', 'items' => [
            ['label' => 'Issues', 'href' => '/i', 'current' => true, 'icon' => 'view'],
            ['label' => 'Settings', 'href' => '/s', 'icon' => 'config'],
        ]]);
        $c = new Crawler($html);

        self::assertStringContainsString('nowo-ui-tabs-overflow--secondary', (string) $c->filter('.nowo-ui-tabs-overflow')->attr('class'));
        self::assertStringContainsString('nowo-ui-tabs--secondary', (string) $c->filter('nav')->attr('class'));
        self::assertStringNotContainsString('mb-3', (string) $c->filter('nav')->attr('class'));
        self::assertStringEndsWith(' mb-3', (string) $c->filter('.nowo-ui-tabs-overflow')->attr('class'));
        self::assertSame('Issues', $c->filter('nav a')->first()->attr('data-rail-label'));
        self::assertCount(2, $c->filter('nav .nowo-ui-tabs__icon'));
        self::assertCount(2, $c->filter('nav .nowo-ui-tabs__label'));
    }

    public function testEveryBottomMarginClassMovesToTheWrapperAndSemanticRowsGetTheSpacedModifier(): void
    {
        $items = [['label' => 'Overview', 'href' => '/o', 'current' => true]];
        $c = new Crawler(PageContractTwig::create()->render(self::PARTIAL, ['overflow' => 'scroll_buttons', 'items' => $items, 'attr' => ['class' => 'md:mb-5 mb-lg-2 !mb-1 mt-2 extra']]));
        self::assertSame('nowo-ui-tabs nav nav-tabs mt-2 extra', $c->filter('nav')->attr('class'));
        self::assertSame('nowo-ui-tabs-overflow nowo-ui-tabs-overflow--primary mb-3 md:mb-5 mb-lg-2 !mb-1', $c->filter('.nowo-ui-tabs-overflow')->attr('class'));

        // No margin class (semantic markup: the margin is the CSS of .nowo-ui-tabs): the wrapper takes it over (--spaced).
        $c = new Crawler(PageContractTwig::create([], [], 'foundation')->render(self::PARTIAL, ['overflow' => 'scroll_buttons', 'items' => $items]));
        self::assertSame('nowo-ui-tabs tabs', $c->filter('nav')->attr('class'));
        self::assertSame('nowo-ui-tabs-overflow nowo-ui-tabs-overflow--primary nowo-ui-tabs-overflow--spaced', $c->filter('.nowo-ui-tabs-overflow')->attr('class'));
    }

    /** @return iterable<string, array{string, string, string}> */
    public static function locales(): iterable
    {
        yield 'en' => ['en', 'Scroll tabs left', 'Scroll tabs right'];
        yield 'es' => ['es', 'Desplazar pestañas a la izquierda', 'Desplazar pestañas a la derecha'];
        yield 'fr' => ['fr', 'Faire défiler les onglets vers la gauche', 'Faire défiler les onglets vers la droite'];
        yield 'de' => ['de', 'Tabs nach links scrollen', 'Tabs nach rechts scrollen'];
        yield 'it' => ['it', 'Scorri le schede a sinistra', 'Scorri le schede a destra'];
        yield 'nl' => ['nl', 'Tabbladen naar links scrollen', 'Tabbladen naar rechts scrollen'];
        yield 'pt' => ['pt', 'Deslocar separadores para a esquerda', 'Deslocar separadores para a direita'];
    }

    #[DataProvider('locales')]
    public function testButtonLabelsAreTranslated(string $locale, string $previous, string $next): void
    {
        $html = PageContractTwig::create(locale: $locale)->render(self::PARTIAL, ['overflow' => 'scroll_buttons', 'items' => [['label' => 'A', 'href' => '/a']]]);
        $c = new Crawler($html);

        self::assertSame($previous, $c->filter('[data-nowo-ui-tabs-overflow-button="start"]')->attr('aria-label'));
        self::assertSame($next, $c->filter('[data-nowo-ui-tabs-overflow-button="end"]')->attr('aria-label'));
    }

    public function testThemeDefaultAppliesToThePageHeaderAreaNav(): void
    {
        $twig = PageContractTwig::create([], ['tabs_overflow' => 'scroll_buttons']);
        $nav = new AreaNav([new AreaNavItem('Board', '/b', true), new AreaNavItem('Files', '/f')]);
        $html = $twig->render('@NowoUiKit/page/show.html.twig', ['page' => new ShowPage(new PageHeader('Project', null, [], [], null, $nav), [])]);
        $c = new Crawler($html);

        $root = $c->filter('.nowo-ui-page-header__nav > .nowo-ui-tabs-overflow');
        self::assertCount(1, $root);
        self::assertSame('area-nav', $root->filter('nav')->attr('data-nowo-ui-region'));
        self::assertCount(2, $root->filter('button[hidden]'));
    }

    public function testScriptsPartialLoadsTheRuntimeWithTheThemeDefault(): void
    {
        $tpl = "{{ include(nowo_ui_partial('scripts'), names is null ? {} : {script_names: names}) }}";
        $runtime = '/bundles/nowouikit/js/nowo-ui-tabs-overflow.js';
        $render = static fn (array $vars, array $theme = []): string => PageContractTwig::create(['t' => $tpl], $theme)->render('t', $vars);

        self::assertNotContains('tabs-overflow', ThemeSlots::SCRIPTS, 'opt-in runtime');
        self::assertStringNotContainsString($runtime, $render(['names' => null]));
        self::assertStringNotContainsString($runtime, $render(['names' => null], ['tabs_overflow' => 'none']));

        $on = $render(['names' => null], ['tabs_overflow' => 'scroll_buttons']);
        self::assertSame(1, substr_count($on, $runtime));
        self::assertSame(\count(ThemeSlots::SCRIPTS) + 1, substr_count($on, '<script '));
        $more = $render(['names' => null], ['tabs_overflow' => 'more']);
        self::assertSame(1, substr_count($more, $runtime), '2.85: more loads the same runtime');
        self::assertSame(1, substr_count($render(['names' => ['tabs-overflow']], ['tabs_overflow' => 'scroll_buttons']), $runtime));
        self::assertSame(1, substr_count($render(['names' => ['tabs-overflow']]), $runtime));
        self::assertFileExists(PageContractTwig::root().'/src/Resources/public/js/nowo-ui-tabs-overflow.js');
    }

    public function testThemeOption(): void
    {
        self::assertSame('none', (new Theme())->tabsOverflow());
        self::assertSame('none', Theme::fromConfig('bootstrap5', [])->tabsOverflow());
        self::assertSame('scroll_buttons', Theme::fromConfig('bootstrap5', ['tabs_overflow' => 'scroll_buttons'])->tabsOverflow());
        self::assertSame('more', Theme::fromConfig('bootstrap5', ['tabs_overflow' => 'more'])->tabsOverflow());
        self::assertSame(['none', 'scroll_buttons', 'more'], Theme::TABS_OVERFLOWS);
    }

    public function testThemeRejectsUnknownValues(): void
    {
        $this->expectException(InvalidArgumentException::class);
        $this->expectExceptionMessage('Invalid UiKit theme tabs_overflow "menu": use "none", "scroll_buttons" or "more".');
        new Theme(tabsOverflow: 'menu');
    }

    public function testThemeConfigRejectsUnknownValues(): void
    {
        $this->expectException(InvalidArgumentException::class);
        $this->expectExceptionMessage('Invalid UiKit theme tabs_overflow "menu"');
        Theme::fromConfig('bootstrap5', ['tabs_overflow' => 'menu']);
    }

    public function testThemeConfigRejectsNonStrings(): void
    {
        $this->expectException(InvalidArgumentException::class);
        $this->expectExceptionMessage('Invalid UiKit theme tabs_overflow "int"');
        Theme::fromConfig('bootstrap5', ['tabs_overflow' => 3]);
    }

    public function testBundleConfiguration(): void
    {
        $process = static fn (array $config): array => (new Processor())->processConfiguration(new Configuration(), [$config]);

        self::assertSame('none', $process([])['theme']['tabs_overflow']);
        self::assertSame('scroll_buttons', $process(['theme' => ['tabs_overflow' => 'scroll_buttons']])['theme']['tabs_overflow']);
        self::assertSame('more', $process(['theme' => ['tabs_overflow' => 'more']])['theme']['tabs_overflow']);

        $this->expectException(InvalidConfigurationException::class);
        $process(['theme' => ['tabs_overflow' => 'wrap']]);
    }

    public function testMoreWrapsTheNavAndAddsTheMenuButton(): void
    {
        $html = PageContractTwig::create()->render(self::PARTIAL, ['overflow' => 'more', 'items' => [
            ['label' => 'Overview', 'href' => '/o', 'current' => true],
            ['label' => 'Members', 'href' => '/m'],
        ]]);
        $c = new Crawler($html);

        $root = $c->filter('div.nowo-ui-tabs-more');
        self::assertCount(1, $root);
        self::assertNotNull($root->attr('data-nowo-ui-tabs-more'));
        self::assertSame('nowo-ui-tabs-more nowo-ui-tabs-more--primary mb-3', $root->attr('class'));
        self::assertSame(['nav', 'div'], $root->children()->each(static fn (Crawler $n): string => $n->nodeName()));

        $nav = $root->filter('nav');
        self::assertNotNull($nav->attr('data-nowo-ui-tabs-more-strip'));
        self::assertSame('nowo-ui-tabs nav nav-tabs', $nav->attr('class'));
        self::assertCount(2, $nav->filter('a'));
        self::assertSame('page', $nav->filter('a')->first()->attr('aria-current'));
        self::assertCount(0, $nav->filter('button'), 'the button is outside the tab row');

        $menu = $root->filter('[data-nowo-ui-tabs-more-menu]');
        self::assertCount(1, $menu);
        $button = $menu->filter('button[data-nowo-ui-tabs-more-button]');
        self::assertSame('button', $button->attr('type'));
        self::assertSame('menu', $button->attr('aria-haspopup'));
        self::assertSame('false', $button->attr('aria-expanded'));
        self::assertSame('More', $button->filter('.nowo-ui-tabs-more__label')->text());
        self::assertCount(1, $button->filter('[data-nowo-ui-tabs-more-count]'));
        self::assertSame('true', $button->filter('svg')->attr('aria-hidden'));

        $panel = $menu->filter('[data-nowo-ui-tabs-more-list]');
        self::assertSame('menu', $panel->attr('role'));
        self::assertNotNull($panel->attr('popover'));
        self::assertSame('', trim($panel->html()), 'empty until the runtime opens it');
        // 2.85 (ZKJ-4): no ids; the runtime wires the button to its panel. Same output on every render.
        self::assertNull($panel->attr('id'));
        self::assertNull($button->attr('id'));
        self::assertNull($button->attr('popovertarget'));
        self::assertSame('More', $panel->attr('aria-label'));
        self::assertStringNotContainsString(' id=', $html);
        self::assertSame($html, PageContractTwig::create()->render(self::PARTIAL, ['overflow' => 'more', 'items' => [
            ['label' => 'Overview', 'href' => '/o', 'current' => true],
            ['label' => 'Members', 'href' => '/m'],
        ]]));
        // ZKJ-8: the count has a visually hidden meaning.
        self::assertSame('hidden tabs', $button->filter('.visually-hidden')->text());

        self::assertStringNotContainsString('nowo-ui-tabs-overflow', $html);
        self::assertDoesNotMatchRegularExpression('/\son[a-z]+=|\sstyle=|<script/i', $html);
    }

    public function testMoreSecondaryLevelSemanticMarginAndCustomLabel(): void
    {
        $items = [['label' => 'Overview', 'href' => '/o', 'current' => true]];
        $c = new Crawler(PageContractTwig::create([], [], 'foundation')->render(self::PARTIAL, ['overflow' => 'more', 'level' => 'secondary', 'more_label' => 'Mas', 'items' => $items]));

        self::assertSame('nowo-ui-tabs-more nowo-ui-tabs-more--secondary nowo-ui-tabs-more--spaced', $c->filter('.nowo-ui-tabs-more')->attr('class'));
        self::assertStringContainsString('nowo-ui-tabs--secondary', (string) $c->filter('nav')->attr('class'));
        self::assertSame('Mas', $c->filter('.nowo-ui-tabs-more__label')->text());

        $c = new Crawler(PageContractTwig::create()->render(self::PARTIAL, ['overflow' => 'more', 'items' => $items, 'attr' => ['class' => 'md:mb-5 mt-2']]));
        self::assertSame('nowo-ui-tabs nav nav-tabs mt-2', $c->filter('nav')->attr('class'));
        self::assertSame('nowo-ui-tabs-more nowo-ui-tabs-more--primary mb-3 md:mb-5', $c->filter('.nowo-ui-tabs-more')->attr('class'));
    }

    public function testThemeDefaultMoreAppliesAndThePartialOptionWins(): void
    {
        $twig = PageContractTwig::create([], ['tabs_overflow' => 'more']);
        $items = [['label' => 'A', 'href' => '/a', 'current' => true]];
        self::assertCount(1, (new Crawler($twig->render(self::PARTIAL, ['items' => $items])))->filter('.nowo-ui-tabs-more'));
        self::assertCount(0, (new Crawler($twig->render(self::PARTIAL, ['items' => $items, 'overflow' => 'none'])))->filter('.nowo-ui-tabs-more'));
        self::assertCount(1, (new Crawler($twig->render(self::PARTIAL, ['items' => $items, 'overflow' => 'scroll_buttons'])))->filter('.nowo-ui-tabs-overflow'));
    }

    /** @return iterable<string, array{string, string}> */
    public static function moreLabels(): iterable
    {
        yield 'en' => ['en', 'More'];
        yield 'es' => ['es', 'Más'];
        yield 'fr' => ['fr', 'Plus'];
        yield 'de' => ['de', 'Mehr'];
        yield 'it' => ['it', 'Altro'];
        yield 'nl' => ['nl', 'Meer'];
        yield 'pt' => ['pt', 'Mais'];
    }

    #[DataProvider('moreLabels')]
    public function testMoreLabelIsTranslated(string $locale, string $label): void
    {
        $html = PageContractTwig::create(locale: $locale)->render(self::PARTIAL, ['overflow' => 'more', 'items' => [['label' => 'A', 'href' => '/a']]]);

        self::assertSame($label, (new Crawler($html))->filter('.nowo-ui-tabs-more__label')->text());
        self::assertSame($label, (new Crawler($html))->filter('[data-nowo-ui-tabs-more-list]')->attr('aria-label'));
    }

    public function testStylesheetsCarryThePriorityPlusRules(): void
    {
        foreach (['nowo-ui.unlayered.css', 'nowo-ui.css'] as $file) {
            $css = (string) file_get_contents(PageContractTwig::root().'/src/Resources/public/css/'.$file);
            self::assertStringContainsString('[data-nowo-ui-tabs-more-clipped]', $css, $file);
            self::assertStringContainsString('[data-nowo-ui-tabs-more-displaced]', $css, $file);
            self::assertStringContainsString('[data-nowo-ui-tabs-more-shown]', $css, $file);
            // ZKJ-3: every hover rule is gated on real pointers and honours the pointer tokens (pill rows included).
            self::assertStringContainsString('@media (hover: hover) {', $css, $file);
            self::assertStringContainsString('var(--nowo-ui-tab-pointer-hover-bg, var(--nowo-ui-tab-pill-hover-bg', $css, $file);
        }
    }

    public function testStylesheetsCarryTheOverflowRules(): void
    {
        foreach (['nowo-ui.unlayered.css', 'nowo-ui.css'] as $file) {
            $css = (string) file_get_contents(PageContractTwig::root().'/src/Resources/public/css/'.$file);
            self::assertStringContainsString('.nowo-ui-tabs-overflow > [data-nowo-ui-tabs-overflow-strip] {', $css, $file);
            self::assertStringContainsString('flex-wrap: nowrap !important;', $css, $file);
            self::assertStringContainsString('scrollbar-width: none;', $css, $file);
            self::assertStringContainsString('animation-timeline: scroll(self inline);', $css, $file);
            self::assertStringContainsString('@property --nowo-tabs-fade-start', $css, $file);
            self::assertStringContainsString('.nowo-ui-tabs-overflow[data-nowo-ui-tabs-overflow-end] > [data-nowo-ui-tabs-overflow-strip]', $css, $file);
            self::assertStringContainsString('.nowo-ui-tabs-overflow__button[hidden] {', $css, $file);
            self::assertStringContainsString('background: var(--nowo-ui-tabs-overflow-button-bg, var(--nowo-ui-surface));', $css, $file);
        }
    }
}
