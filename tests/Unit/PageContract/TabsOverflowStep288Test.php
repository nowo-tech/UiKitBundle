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
use Nowo\UiKitBundle\Twig\ThemeExtension;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;
use Symfony\Component\Config\Definition\Exception\InvalidConfigurationException;
use Symfony\Component\Config\Definition\Processor;
use Symfony\Component\DependencyInjection\ContainerBuilder;
use Symfony\Component\DependencyInjection\Reference;
use Symfony\Component\DomCrawler\Crawler;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\RequestStack;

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

        self::assertSame('nowo-ui-tabs-1', $id);
        foreach (['start', 'end'] as $side) {
            self::assertSame($id, $root->filter('[data-nowo-ui-tabs-overflow-button="'.$side.'"]')->attr('aria-controls'));
        }

        // A host id is kept (printed once) and used.
        $own = $this->render(['overflow' => 'scroll_buttons', 'attr' => ['id' => 'project-tabs']])->filter('[data-nowo-ui-tabs-overflow]');
        self::assertSame('project-tabs', $own->filter('nav')->attr('id'));
        self::assertSame(1, substr_count($own->outerHtml(), 'id="project-tabs"'));
        self::assertSame('project-tabs', $own->filter('[data-nowo-ui-tabs-overflow-button="end"]')->attr('aria-controls'));
    }

    public function testGeneratedIdsAreStablePerRenderAndNumberedInOrder(): void
    {
        $tpl = "{{ include(nowo_ui_partial('tabs'), {items: items, overflow: 'scroll_buttons'}) }}{{ include(nowo_ui_partial('tabs'), {items: items, overflow: 'scroll_buttons', level: 'secondary'}) }}";
        $render = static fn (): string => PageContractTwig::create(['page' => $tpl])->render('page', ['items' => self::ITEMS]);

        $first = $render();
        // ZMQ-L1: the same page renders the same bytes (snapshots, ETag / 304, Turbo morphs patch the rows).
        self::assertSame($first, $render());
        $c = new Crawler($first);
        self::assertSame(['nowo-ui-tabs-1', 'nowo-ui-tabs-2'], $c->filter('nav[data-nowo-ui-tabs-overflow-strip]')->each(static fn (Crawler $n): ?string => $n->attr('id')));
        self::assertSame(['nowo-ui-tabs-1', 'nowo-ui-tabs-1', 'nowo-ui-tabs-2', 'nowo-ui-tabs-2'], $c->filter('[data-nowo-ui-tabs-overflow-button]')->each(static fn (Crawler $n): ?string => $n->attr('aria-controls')));
    }

    public function testStripIdCounterIsPerRequestInAWorker(): void
    {
        // One extension, as a worker keeps it, serving two requests in a row: each starts at 1.
        $stack = new RequestStack();
        $extension = new ThemeExtension(new Theme(), requestStack: $stack);

        $stack->push(new Request());
        self::assertSame('nowo-ui-tabs-1', $extension->tabsStripId());
        // An inline sub-request (render() in the same page) counts on the main request: no id twice on the page.
        $stack->push(new Request());
        self::assertSame('nowo-ui-tabs-2', $extension->tabsStripId());
        $stack->pop();
        self::assertSame('nowo-ui-tabs-3', $extension->tabsStripId());
        $stack->pop();

        $stack->push(new Request());
        self::assertSame('nowo-ui-tabs-1', $extension->tabsStripId());
        self::assertSame('nowo-ui-tabs-2', $extension->tabsStripId());
        $stack->pop();

        // Outside HTTP: a random id, still unique enough per render.
        self::assertMatchesRegularExpression('/^nowo-ui-tabs-r[0-9a-f]{8}$/', $extension->tabsStripId());
        self::assertMatchesRegularExpression('/^nowo-ui-tabs-r[0-9a-f]{8}$/', (new ThemeExtension(new Theme()))->tabsStripId());
    }

    public function testFetchedFragmentsGetSaltedIdsAndFullPagesStayDeterministic(): void
    {
        // 2.88.1 (ZMQ-v-L1): a lazy Turbo Frame is a main request of its own; unsalted, its first strip would be
        // nowo-ui-tabs-1 again, the id of a strip already on the page it lands in.
        $tpl = "{{ include(nowo_ui_partial('tabs'), {items: items, overflow: 'scroll_buttons'}) }}{{ include(nowo_ui_partial('tabs'), {items: items, overflow: 'scroll_buttons', level: 'secondary'}) }}";
        $ids = static function (Request $request) use ($tpl): array {
            $c = new Crawler(PageContractTwig::create(['page' => $tpl], request: $request)->render('page', ['items' => self::ITEMS]));

            return [
                $c->filter('nav[data-nowo-ui-tabs-overflow-strip]')->each(static fn (Crawler $n): ?string => $n->attr('id')),
                $c->filter('[data-nowo-ui-tabs-overflow-button]')->each(static fn (Crawler $n): ?string => $n->attr('aria-controls')),
            ];
        };

        // A full-page document load: deterministic, request after request.
        $page = static fn (): Request => new Request(server: ['HTTP_SEC_FETCH_DEST' => 'document', 'HTTP_SEC_FETCH_MODE' => 'navigate']);
        self::assertSame([['nowo-ui-tabs-1', 'nowo-ui-tabs-2'], ['nowo-ui-tabs-1', 'nowo-ui-tabs-1', 'nowo-ui-tabs-2', 'nowo-ui-tabs-2']], $ids($page()));
        self::assertSame($ids($page()), $ids($page()));

        // A Turbo Frame: one salt for the whole fragment, the chevrons still point at their own strip.
        $frame = static fn (): Request => new Request(server: ['HTTP_TURBO_FRAME' => 'settings', 'HTTP_SEC_FETCH_DEST' => 'empty']);
        [$strips, $controls] = $ids($frame());
        self::assertMatchesRegularExpression('/^nowo-ui-tabs-([0-9a-f]{6})-1$/', $strips[0]);
        $salt = substr($strips[0], \strlen('nowo-ui-tabs-'), 6);
        self::assertSame(['nowo-ui-tabs-'.$salt.'-1', 'nowo-ui-tabs-'.$salt.'-2'], $strips);
        self::assertSame([$strips[0], $strips[0], $strips[1], $strips[1]], $controls);
        // A second fragment (another frame of the same page) never repeats the first one's ids.
        self::assertNotSame($strips, $ids($frame())[0]);
    }

    /**
     * @return iterable<string, array{array<string, string>, array<string, string>, bool}>
     */
    public static function fragmentRequests(): iterable
    {
        yield 'no hint (a test client, curl)' => [[], [], false];
        yield 'document load' => [['HTTP_SEC_FETCH_DEST' => 'document'], [], false];
        yield 'document load, upper case' => [['HTTP_SEC_FETCH_DEST' => 'Document'], [], false];
        yield 'Turbo Drive visit' => [['HTTP_SEC_FETCH_DEST' => 'empty', 'HTTP_X_TURBO_REQUEST_ID' => 'a1'], [], false];
        yield 'Turbo Frame' => [['HTTP_TURBO_FRAME' => 'list', 'HTTP_X_TURBO_REQUEST_ID' => 'a2', 'HTTP_SEC_FETCH_DEST' => 'empty'], [], true];
        yield 'Turbo Frame, no fetch metadata' => [['HTTP_TURBO_FRAME' => 'list'], [], true];
        yield 'XHR' => [['HTTP_X_REQUESTED_WITH' => 'XMLHttpRequest'], [], true];
        yield 'fetch() / remote dialog' => [['HTTP_SEC_FETCH_DEST' => 'empty'], [], true];
        yield 'iframe' => [['HTTP_SEC_FETCH_DEST' => 'iframe'], [], true];
        yield 'ESI / hinclude fragment URL' => [['HTTP_SURROGATE_CAPABILITY' => 'symfony="ESI/1.0"'], ['_path' => '_format=html', '_hash' => 'abc'], true];
        yield 'surrogate capability alone (the page itself behind the cache)' => [['HTTP_SURROGATE_CAPABILITY' => 'symfony="ESI/1.0"'], [], false];
    }

    /**
     * @param array<string, string> $server
     * @param array<string, string> $query
     */
    #[DataProvider('fragmentRequests')]
    public function testFragmentRequestDetection(array $server, array $query, bool $fragment): void
    {
        self::assertSame($fragment, ThemeExtension::isFragmentRequest(new Request($query, server: $server)));
    }

    public function testFragmentSaltIsPerRequestInAWorker(): void
    {
        $stack = new RequestStack();
        $extension = new ThemeExtension(new Theme(), requestStack: $stack);

        $stack->push(new Request(server: ['HTTP_TURBO_FRAME' => 'a']));
        $first = [$extension->tabsStripId(), $extension->tabsStripId()];
        $stack->pop();
        self::assertMatchesRegularExpression('/^nowo-ui-tabs-[0-9a-f]{6}-1$/', $first[0]);
        self::assertSame(substr($first[0], 0, -1).'2', $first[1]);

        // The next request of the same worker: a page stays unsalted from 1, a fragment gets a salt of its own.
        $stack->push(new Request());
        self::assertSame('nowo-ui-tabs-1', $extension->tabsStripId());
        $stack->pop();
        $stack->push(new Request(server: ['HTTP_TURBO_FRAME' => 'a']));
        $second = $extension->tabsStripId();
        $stack->pop();
        self::assertMatchesRegularExpression('/^nowo-ui-tabs-[0-9a-f]{6}-1$/', $second);
        self::assertNotSame($first[0], $second);
    }

    public function testOneIdOnlyWhateverSetsIt(): void
    {
        // ZMQ-I1: an empty attr id counts as none (one generated id, not id="" plus another).
        $empty = self::render(['overflow' => 'scroll_buttons', 'attr' => ['id' => '']])->filter('[data-nowo-ui-tabs-overflow]');
        self::assertSame(1, substr_count($empty->outerHtml(), ' id="'));
        self::assertSame('nowo-ui-tabs-1', $empty->filter('nav')->attr('id'));
        self::assertSame('nowo-ui-tabs-1', $empty->filter('[data-nowo-ui-tabs-overflow-button="start"]')->attr('aria-controls'));

        // A theme slot id is the strip id, printed once, and the chevrons point at it.
        foreach (['tabs' => [], 'tabs_secondary' => ['level' => 'secondary']] as $slot => $vars) {
            $themed = self::render(['overflow' => 'scroll_buttons'] + $vars, ['attributes' => [$slot => ['id' => 'app-tabs']]])->filter('[data-nowo-ui-tabs-overflow]');
            self::assertSame(1, substr_count($themed->outerHtml(), ' id="'));
            self::assertSame('app-tabs', $themed->filter('nav')->attr('id'));
            self::assertSame('app-tabs', $themed->filter('[data-nowo-ui-tabs-overflow-button="end"]')->attr('aria-controls'));
        }

        // The include's id wins over the slot's; a boolean id counts as none.
        $both = self::render(['overflow' => 'scroll_buttons', 'attr' => ['id' => 'own']], ['attributes' => ['tabs' => ['id' => 'app-tabs']]])->filter('[data-nowo-ui-tabs-overflow]');
        self::assertSame(1, substr_count($both->outerHtml(), ' id="'));
        self::assertSame('own', $both->filter('[data-nowo-ui-tabs-overflow-button="end"]')->attr('aria-controls'));
        $bare = self::render(['overflow' => 'scroll_buttons', 'attr' => ['id' => true]])->filter('[data-nowo-ui-tabs-overflow]');
        self::assertSame('nowo-ui-tabs-1', $bare->filter('nav')->attr('id'));
        self::assertSame(1, substr_count($bare->outerHtml(), ' id'));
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

        // Strip ids: the extension's generator, else (none, or an empty answer) a random one.
        self::assertMatchesRegularExpression('/^nowo-ui-tabs-r[0-9a-f]{8}$/', $plain->nextStripId());
        self::assertSame('nowo-ui-tabs-7', (new TabsOverflowMode($theme, null, static fn (): string => 'nowo-ui-tabs-7'))->nextStripId());
        self::assertMatchesRegularExpression('/^nowo-ui-tabs-r[0-9a-f]{8}$/', (new TabsOverflowMode($theme, null, static fn (): string => ''))->nextStripId());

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
