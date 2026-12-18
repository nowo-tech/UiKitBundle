<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Tests\Unit\PageContract;

use InvalidArgumentException;
use Nowo\UiKitBundle\DependencyInjection\Configuration;
use Nowo\UiKitBundle\DependencyInjection\NowoUiKitExtension;
use Nowo\UiKitBundle\Theme\TabsOverflowMode;
use Nowo\UiKitBundle\Theme\TabsOverflowResolverInterface;
use Nowo\UiKitBundle\Theme\Theme;
use Nowo\UiKitBundle\Theme\ThemeSlots;
use PHPUnit\Framework\TestCase;
use Symfony\Component\Config\Definition\Exception\InvalidConfigurationException;
use Symfony\Component\Config\Definition\Processor;
use Symfony\Component\DependencyInjection\ContainerBuilder;
use Symfony\Component\DependencyInjection\Reference;
use Symfony\Component\DomCrawler\Crawler;

/**
 * 2.88: the `tab` step of the chevrons (`theme.tabs_overflow_step`, partial option `overflow_step`) and the per-request
 * overflow mode ({@see TabsOverflowResolverInterface}, global `nowo_ui_tabs_overflow`): include option > resolver >
 * theme, the runtime loaded whenever a resolver is configured, the answer read on every render (worker safe).
 */
final class TabsOverflowStep288Test extends TestCase
{
    private const PARTIAL = '@NowoUiKitBundle/partials/_tabs.html.twig';

    private const ITEMS = [
        ['label' => 'Overview', 'href' => '/o', 'current' => true],
        ['label' => 'Members', 'href' => '/m'],
    ];

    private function resolver(?string $answer): TabsOverflowResolverInterface
    {
        return new class($answer) implements TabsOverflowResolverInterface {
            public int $calls = 0;

            public function __construct(public ?string $answer)
            {
            }

            public function tabsOverflow(): ?string
            {
                ++$this->calls;

                return $this->answer;
            }
        };
    }

    /**
     * @param array<string, mixed> $vars
     * @param array<string, mixed> $theme
     */
    private function render(array $vars, array $theme = [], ?TabsOverflowResolverInterface $resolver = null): Crawler
    {
        return new Crawler(PageContractTwig::create([], $theme, tabsOverflowResolver: $resolver)->render(self::PARTIAL, $vars + ['items' => self::ITEMS]));
    }

    private static function mode(Crawler $c): string
    {
        return $c->filter('[data-nowo-ui-tabs-more]')->count() > 0 ? 'more' : ($c->filter('[data-nowo-ui-tabs-overflow]')->count() > 0 ? 'scroll_buttons' : 'none');
    }

    public function testStepDefaultsToPageAndLeavesTheMarkupWithoutTheAttribute(): void
    {
        $root = $this->render(['overflow' => 'scroll_buttons'])->filter('[data-nowo-ui-tabs-overflow]');

        self::assertCount(1, $root);
        self::assertNull($root->attr('data-nowo-ui-tabs-overflow-step'));
    }

    public function testTabStepFromThePartialOptionOrTheTheme(): void
    {
        $partial = $this->render(['overflow' => 'scroll_buttons', 'overflow_step' => 'tab'])->filter('[data-nowo-ui-tabs-overflow]');
        self::assertSame('tab', $partial->attr('data-nowo-ui-tabs-overflow-step'));

        $theme = $this->render(['overflow' => 'scroll_buttons'], ['tabs_overflow_step' => 'tab'])->filter('[data-nowo-ui-tabs-overflow]');
        self::assertSame('tab', $theme->attr('data-nowo-ui-tabs-overflow-step'));

        // The partial option wins; an unknown value counts as `page`.
        self::assertNull($this->render(['overflow' => 'scroll_buttons', 'overflow_step' => 'page'], ['tabs_overflow_step' => 'tab'])->filter('[data-nowo-ui-tabs-overflow]')->attr('data-nowo-ui-tabs-overflow-step'));
        self::assertNull($this->render(['overflow' => 'scroll_buttons', 'overflow_step' => 'slide'])->filter('[data-nowo-ui-tabs-overflow]')->attr('data-nowo-ui-tabs-overflow-step'));
    }

    public function testStepIsIgnoredByTheOtherModes(): void
    {
        $more = $this->render(['overflow' => 'more', 'overflow_step' => 'tab']);
        self::assertStringNotContainsString('data-nowo-ui-tabs-overflow-step', $more->filter('[data-nowo-ui-tabs-more]')->outerHtml());
        self::assertStringNotContainsString('data-nowo-ui-tabs-overflow-step', $this->render(['overflow_step' => 'tab'])->html());
    }

    public function testChevronsControlTheStrip(): void
    {
        $root = $this->render(['overflow' => 'scroll_buttons'])->filter('[data-nowo-ui-tabs-overflow]');
        $id = (string) $root->filter('nav')->attr('id');

        self::assertMatchesRegularExpression('/^nowo-ui-tabs-\d+$/', $id);
        foreach (['start', 'end'] as $side) {
            self::assertSame($id, $root->filter('[data-nowo-ui-tabs-overflow-button="'.$side.'"]')->attr('aria-controls'));
        }

        // A host id is kept (printed once) and used.
        $own = $this->render(['overflow' => 'scroll_buttons', 'attr' => ['id' => 'project-tabs']])->filter('[data-nowo-ui-tabs-overflow]');
        self::assertSame('project-tabs', $own->filter('nav')->attr('id'));
        self::assertSame(1, substr_count($own->outerHtml(), 'id="project-tabs"'));
        self::assertSame('project-tabs', $own->filter('[data-nowo-ui-tabs-overflow-button="end"]')->attr('aria-controls'));
    }

    public function testThemeStepOptionAndValidation(): void
    {
        self::assertSame('page', (new Theme())->tabsOverflowStep());
        self::assertSame('page', Theme::fromConfig('bootstrap5', [])->tabsOverflowStep());
        self::assertSame('tab', Theme::fromConfig('bootstrap5', ['tabs_overflow_step' => 'tab'])->tabsOverflowStep());
        self::assertSame(['page', 'tab'], Theme::TABS_OVERFLOW_STEPS);

        $process = static fn (array $config): array => (new Processor())->processConfiguration(new Configuration(), [$config]);
        self::assertSame('page', $process([])['theme']['tabs_overflow_step']);
        self::assertSame('tab', $process(['theme' => ['tabs_overflow_step' => 'tab']])['theme']['tabs_overflow_step']);

        try {
            $process(['theme' => ['tabs_overflow_step' => 'slide']]);
            self::fail('unknown step accepted by the configuration');
        } catch (InvalidConfigurationException) {
        }
        try {
            new Theme(tabsOverflowStep: 'slide');
            self::fail('unknown step accepted by the theme');
        } catch (InvalidArgumentException $e) {
            self::assertSame('Invalid UiKit theme tabs_overflow_step "slide": use "page" or "tab".', $e->getMessage());
        }

        $this->expectException(InvalidArgumentException::class);
        $this->expectExceptionMessage('Invalid UiKit theme tabs_overflow_step "int"');
        Theme::fromConfig('bootstrap5', ['tabs_overflow_step' => 2]);
    }

    public function testPrecedenceIncludeOptionThenResolverThenTheme(): void
    {
        // No resolver: the theme default.
        self::assertSame('none', self::mode($this->render([])));
        self::assertSame('scroll_buttons', self::mode($this->render([], ['tabs_overflow' => 'scroll_buttons'])));

        // The resolver's answer beats the theme default.
        self::assertSame('more', self::mode($this->render([], ['tabs_overflow' => 'scroll_buttons'], $this->resolver('more'))));
        self::assertSame('scroll_buttons', self::mode($this->render([], ['tabs_overflow' => 'more'], $this->resolver('scroll_buttons'))));
        self::assertSame('scroll_buttons', self::mode($this->render([], [], $this->resolver('scroll_buttons'))));
        self::assertSame('none', self::mode($this->render([], ['tabs_overflow' => 'more'], $this->resolver('none'))));

        // null or an unknown / stale value: the theme default.
        self::assertSame('more', self::mode($this->render([], ['tabs_overflow' => 'more'], $this->resolver(null))));
        self::assertSame('more', self::mode($this->render([], ['tabs_overflow' => 'more'], $this->resolver('carousel'))));

        // The include option always wins.
        self::assertSame('scroll_buttons', self::mode($this->render(['overflow' => 'scroll_buttons'], [], $this->resolver('more'))));
        self::assertSame('none', self::mode($this->render(['overflow' => 'none'], ['tabs_overflow' => 'more'], $this->resolver('more'))));
    }

    public function testTheAnswerIsReadOnEveryRenderNeverCached(): void
    {
        $resolver = $this->resolver('more');
        $twig = PageContractTwig::create([], [], tabsOverflowResolver: $resolver);
        $render = static fn (): string => self::mode(new Crawler($twig->render(self::PARTIAL, ['items' => self::ITEMS])));

        self::assertSame('more', $render());
        // Same environment (a worker keeps it across requests), another person.
        $resolver->answer = 'scroll_buttons';
        self::assertSame('scroll_buttons', $render());
        $resolver->answer = null;
        self::assertSame('none', $render());
        self::assertSame(3, $resolver->calls);
        // An explicit option never asks the resolver.
        $twig->render(self::PARTIAL, ['items' => self::ITEMS, 'overflow' => 'more']);
        self::assertSame(3, $resolver->calls);
    }

    public function testScriptsPartialLoadsTheRuntimeOnceWhenAResolverIsConfigured(): void
    {
        $tpl = "{{ include(nowo_ui_partial('scripts'), names is null ? {} : {script_names: names}) }}";
        $runtime = '/bundles/nowouikit/js/nowo-ui-tabs-overflow.js';
        $render = static fn (array $vars, array $theme = [], ?TabsOverflowResolverInterface $resolver = null): string => PageContractTwig::create(['t' => $tpl], $theme, tabsOverflowResolver: $resolver)->render('t', $vars);

        self::assertStringNotContainsString($runtime, $render(['names' => null]));
        // A resolver may answer either mode (or none for this person): the one runtime of both modes loads anyway.
        foreach (['more', 'scroll_buttons', 'none', null] as $answer) {
            $html = $render(['names' => null], [], $this->resolver($answer));
            self::assertSame(1, substr_count($html, $runtime));
            self::assertSame(\count(ThemeSlots::SCRIPTS) + 1, substr_count($html, '<script '));
        }
        self::assertSame(1, substr_count($render(['names' => ['tabs-overflow']], [], $this->resolver('more')), $runtime));
        self::assertSame(1, substr_count($render(['names' => null], ['tabs_overflow' => 'more'], $this->resolver('more')), $runtime));
    }

    public function testModeObject(): void
    {
        $theme = Theme::fromConfig('bootstrap5', ['tabs_overflow' => 'scroll_buttons']);

        $plain = new TabsOverflowMode($theme);
        self::assertSame('scroll_buttons', $plain->current());
        self::assertFalse($plain->hasResolver());
        self::assertTrue($plain->needsRuntime());
        self::assertFalse((new TabsOverflowMode(new Theme()))->needsRuntime());

        $resolved = new TabsOverflowMode(new Theme(), $this->resolver('more'));
        self::assertSame('more', $resolved->current());
        self::assertTrue($resolved->hasResolver());
        self::assertTrue($resolved->needsRuntime());
    }

    public function testTheExtensionWiresTheOptionalHostPort(): void
    {
        $container = new ContainerBuilder();
        (new NowoUiKitExtension())->load([[]], $container);

        $argument = $container->getDefinition('nowo_ui_kit.theme_twig_extension')->getArgument('$tabsOverflowResolver');
        self::assertInstanceOf(Reference::class, $argument);
        self::assertSame(TabsOverflowResolverInterface::class, (string) $argument);
        self::assertSame(ContainerBuilder::NULL_ON_INVALID_REFERENCE, $argument->getInvalidBehavior());
    }
}
