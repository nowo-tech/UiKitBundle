<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Tests\Unit\PageContract;

use InvalidArgumentException;
use Nowo\UiKitBundle\DependencyInjection\Configuration;
use Nowo\UiKitBundle\Theme\Theme;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;
use Symfony\Component\Config\Definition\Exception\InvalidConfigurationException;
use Symfony\Component\Config\Definition\Processor;

/**
 * 2.97: `theme.toasts` (placement, in_dialogs) and the `toasts` options toast_placement / toast_in_dialogs. The defaults
 * print the 2.96 markup; the stylesheet keeps the 2.96 place as the fallback of its tokens.
 */
final class ToastsPlace297Test extends TestCase
{
    // `flashes: {}` would fall back to app.flashes (`default` treats an empty map as missing): a type without messages.
    private const INCLUDE = "{{ include(nowo_ui_partial('toasts'), {toast_client: true, flashes: {success: []}}|merge(options|default({})), false) }}";

    /**
     * @param array<string, mixed> $config
     *
     * @return array<string, mixed>
     */
    private static function process(array $config): array
    {
        return (new Processor())->processConfiguration(new Configuration(), [$config])['theme'];
    }

    /**
     * @param array<string, mixed> $theme
     * @param array<string, mixed> $options
     */
    private static function stack(array $theme = [], array $options = []): string
    {
        return PageContractTwig::create(['t' => self::INCLUDE], $theme)->render('t', ['options' => $options]);
    }

    public function testDefaultsPrintNothingNew(): void
    {
        self::assertSame(['placement' => 'bottom-end', 'in_dialogs' => false], self::process([])['toasts']);
        self::assertSame(self::stack(), self::stack(self::process([])));
        self::assertSame(self::stack(), self::stack(options: ['toast_placement' => 'bottom-end', 'toast_in_dialogs' => false]));
        self::assertStringNotContainsString('data-nowo-ui-toast-placement', self::stack());
        self::assertStringNotContainsString('data-nowo-ui-toast-in-dialogs', self::stack());
        self::assertSame('bottom-end', (new Theme())->toastsPlacement());
        self::assertFalse((new Theme())->toastsInDialogs());
        self::assertSame('bottom-end', Theme::fromConfig('bootstrap5', ['toasts' => 'x'])->toastsPlacement());
    }

    public function testTheEmptyClientStackIsThe296Markup(): void
    {
        $expected = '<div class="nowo-ui-toast-stack" data-nowo-ui-toast-stack data-nowo-ui-toast-client aria-live="polite" aria-atomic="false" aria-relevant="additions" > </div>';
        $html = trim((string) preg_replace('/\s+/', ' ', self::stack()));
        self::assertSame($expected, substr($html, 0, \strlen($expected)));
        self::assertStringStartsWith('<template data-nowo-ui-toast-template>', ltrim(substr($html, \strlen($expected))));
    }

    /**
     * @return iterable<string, array{string}>
     */
    public static function placements(): iterable
    {
        foreach (['bottom-center', 'bottom-start', 'top-end', 'top-center'] as $placement) {
            yield $placement => [$placement];
        }
    }

    #[DataProvider('placements')]
    public function testThePlaceIsPrintedOnTheStack(string $placement): void
    {
        self::assertContains($placement, Theme::TOASTS_PLACEMENTS);
        $needle = 'data-nowo-ui-toast-client data-nowo-ui-toast-placement="'.$placement.'"';
        self::assertStringContainsString($needle, self::stack(self::process(['theme' => ['toasts' => ['placement' => $placement]]])));
        self::assertStringContainsString($needle, self::stack(options: ['toast_placement' => $placement]));
        self::assertStringNotContainsString('data-nowo-ui-toast-placement', self::stack(['toasts' => ['placement' => $placement]], ['toast_placement' => 'bottom-end']), 'the option wins');
    }

    public function testInDialogs(): void
    {
        $theme = self::process(['theme' => ['toasts' => ['in_dialogs' => true]]]);
        self::assertStringContainsString('data-nowo-ui-toast-client data-nowo-ui-toast-in-dialogs', self::stack($theme));
        self::assertStringNotContainsString('data-nowo-ui-toast-in-dialogs', self::stack($theme, ['toast_in_dialogs' => false]), 'the option wins');
        self::assertStringContainsString('data-nowo-ui-toast-in-dialogs', self::stack(options: ['toast_in_dialogs' => true]));
        self::assertStringNotContainsString('data-nowo-ui-toast-in-dialogs', self::stack(options: ['toast_in_dialogs' => 'yes']), 'only true turns it on');
    }

    public function testUnknownPlaces(): void
    {
        self::assertStringNotContainsString('left', self::stack(options: ['toast_placement' => '"left']), 'an unknown option is the default place');
        try {
            self::process(['theme' => ['toasts' => ['placement' => 'left']]]);
            self::fail('unknown place accepted by the configuration');
        } catch (InvalidConfigurationException) {
        }
        try {
            new Theme(toastsPlacement: 'left');
            self::fail('unknown place accepted by the theme');
        } catch (InvalidArgumentException $e) {
            self::assertSame('Invalid UiKit theme toasts.placement "left": use bottom-end, bottom-center, bottom-start, top-end, top-center.', $e->getMessage());
        }
        $this->expectExceptionMessage('Invalid UiKit theme toasts.placement "int"');
        Theme::fromConfig('bootstrap5', ['toasts' => ['placement' => 2]]);
    }

    #[DataProvider('stylesheets')]
    public function testTheStylesheetKeepsThePlaceOf296AsTheDefault(string $file): void
    {
        $css = (string) file_get_contents(PageContractTwig::root().'/src/Resources/public/css/'.$file);
        self::assertStringContainsString('--nowo-ui-toast-x: min(var(--nowo-ui-toast-inset-inline, 1rem), max(1rem, 50vw - 8rem));', $css);
        self::assertStringContainsString('--nowo-ui-toast-y: min(var(--nowo-ui-toast-inset-block, 1rem) + var(--nowo-ui-toast-clear, 0px), max(1rem, 50vh));', $css);
        self::assertStringContainsString('max-height: max(4rem, calc(100dvh - var(--nowo-ui-toast-y) - var(--nowo-ui-toast-clear-end, 1rem)));', $css);
        self::assertStringContainsString('width: min(var(--nowo-ui-toast-width, 22rem), calc(100vw - 2 * var(--nowo-ui-toast-x)));', $css);
        self::assertSame(0, preg_match('/:root[^{]*\{[^}]*--nowo-ui-toast-/', $css), 'no :root value: a host value wins whatever the load order');
    }

    #[DataProvider('stylesheets')]
    public function testAFixedStackTakesNoFlowMargins(string $file): void
    {
        $css = (string) file_get_contents(PageContractTwig::root().'/src/Resources/public/css/'.$file);
        self::assertStringContainsString(".nowo-ui-toast-stack:not([data-nowo-ui-toast-row]) {\n  margin-block: 0;\n}", $css);
    }

    /**
     * @return iterable<string, array{string}>
     */
    public static function stylesheets(): iterable
    {
        yield 'unlayered' => ['nowo-ui.unlayered.css'];
        yield 'layered' => ['nowo-ui.css'];
    }
}
