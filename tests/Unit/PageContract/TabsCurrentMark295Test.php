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
use Symfony\Component\HttpFoundation\Request;

/**
 * 2.95 (D-20261228-45): `theme.tabs.current_mark` (button|underline; default null = not printed, the 2.94 output byte
 * for byte) is printed by the kit layouts as `<html data-nowo-ui-tab-mark>` when configured; nowo-ui.css marks the current tab of every tab row from the nearest such attribute.
 */
final class TabsCurrentMark295Test extends TestCase
{
    private const CHILD = '{% extends layout %}{% block nowo_ui_content %}<p>CONTENT</p>{% endblock %}';

    /**
     * @param array<string, mixed> $config
     *
     * @return array<string, mixed>
     */
    private static function process(array $config): array
    {
        return (new Processor())->processConfiguration(new Configuration(), [$config]);
    }

    public function testConfigurationAndThemeDefaultToNoMark(): void
    {
        self::assertSame(['button', 'underline'], Theme::TABS_CURRENT_MARKS);
        self::assertSame(['current_mark' => null], self::process([])['theme']['tabs']);
        self::assertNull(Theme::fromConfig('bootstrap5', self::process([])['theme'])->tabsCurrentMark());
        self::assertNull(Theme::fromConfig('bootstrap5', [])->tabsCurrentMark(), 'a theme array without tabs (e.g. StubHost) has no mark');
        self::assertNull(Theme::fromConfig('bootstrap5', ['tabs' => 'x'])->tabsCurrentMark());
        self::assertNull((new Theme())->tabsCurrentMark());
        self::assertSame('', (new Theme())->tabMarkAttribute());

        $button = self::process(['theme' => ['tabs' => ['current_mark' => 'button']]])['theme'];
        self::assertSame('button', Theme::fromConfig('bootstrap5', $button)->tabsCurrentMark());

        $underline = self::process(['theme' => ['tabs' => ['current_mark' => 'underline']]])['theme'];
        self::assertSame('underline', Theme::fromConfig('bootstrap5', $underline)->tabsCurrentMark());
        self::assertSame(' data-nowo-ui-tab-mark="underline"', Theme::fromConfig('bootstrap5', $underline)->tabMarkAttribute());
        self::assertSame(' data-nowo-ui-tab-mark="button"', (new Theme(tabsCurrentMark: 'button'))->tabMarkAttribute('NowoXBundle'));
    }

    public function testUnknownMarksAreRefused(): void
    {
        try {
            self::process(['theme' => ['tabs' => ['current_mark' => 'pill']]]);
            self::fail('unknown mark accepted by the configuration');
        } catch (InvalidConfigurationException) {
        }
        try {
            new Theme(tabsCurrentMark: 'pill');
            self::fail('unknown mark accepted by the theme');
        } catch (InvalidArgumentException $e) {
            self::assertSame('Invalid UiKit theme tabs.current_mark "pill": use "button" or "underline".', $e->getMessage());
        }

        $this->expectException(InvalidArgumentException::class);
        $this->expectExceptionMessage('Invalid UiKit theme tabs.current_mark "int": use "button" or "underline".');
        Theme::fromConfig('bootstrap5', ['tabs' => ['current_mark' => 2]]);
    }

    public function testADocumentSlotAttributeIsNeverPrintedTwice(): void
    {
        self::assertSame('', (new Theme(attributes: ['document' => ['data-nowo-ui-tab-mark' => 'underline']], tabsCurrentMark: 'button'))->tabMarkAttribute());
        $bundle = new Theme(bundles: ['NowoXBundle' => ['attributes' => ['document' => ['data-nowo-ui-tab-mark' => 'underline']]]], tabsCurrentMark: 'button');
        self::assertSame('', $bundle->tabMarkAttribute('NowoXBundle'));
        self::assertSame(' data-nowo-ui-tab-mark="button"', $bundle->tabMarkAttribute());

        $html = PageContractTwig::create(['child' => self::CHILD], ['attributes' => ['document' => ['data-nowo-ui-tab-mark' => 'underline']], 'tabs' => ['current_mark' => 'button']])
            ->render('child', ['layout' => '@NowoUiKit/layout/admin.html.twig']);
        self::assertStringContainsString('<html lang="en" data-nowo-ui-tab-mark="underline">', $html);
        self::assertSame(1, substr_count($html, 'data-nowo-ui-tab-mark'));
    }

    /**
     * @return iterable<string, array{string}>
     */
    public static function layouts(): iterable
    {
        yield 'admin' => ['@NowoUiKit/layout/admin.html.twig'];
        yield 'guest' => ['@NowoUiKit/layout/guest.html.twig'];
        yield 'status' => ['@NowoUiKit/layout/status.html.twig'];
    }

    #[DataProvider('layouts')]
    public function testKitLayoutsPrintTheMarkOnHtml(string $layout): void
    {
        $unset = PageContractTwig::create(['child' => self::CHILD])->render('child', ['layout' => $layout]);
        self::assertStringContainsString('<html lang="en">', $unset);
        self::assertStringNotContainsString('data-nowo-ui-tab-mark', $unset);

        $button = PageContractTwig::create(['child' => self::CHILD], ['tabs' => ['current_mark' => 'button']])->render('child', ['layout' => $layout]);
        self::assertStringContainsString('<html lang="en" data-nowo-ui-tab-mark="button">', $button);

        $underline = PageContractTwig::create(['child' => self::CHILD], ['tabs' => ['current_mark' => 'underline']])->render('child', ['layout' => $layout]);
        self::assertStringContainsString('<html lang="en" data-nowo-ui-tab-mark="underline">', $underline);
    }

    public function testErrorLayoutPrintsTheMark(): void
    {
        $html = PageContractTwig::create(['e' => "{% extends '@NowoUiKit/error/status.html.twig' %}"], ['tabs' => ['current_mark' => 'underline']], request: Request::create('https://app.example/x'))
            ->render('e', ['status_code' => 500]);
        self::assertMatchesRegularExpression('#<html lang="en" data-nowo-ui-theme-storage="[^"]+" data-nowo-ui-tab-mark="underline">#', $html);
    }

    public function testErrorLayoutSkipsTheMarkWhenItsHtmlAttributesSetIt(): void
    {
        $html = PageContractTwig::create(['e' => "{% extends '@NowoUiKit/error/status.html.twig' %}"], ['tabs' => ['current_mark' => 'button']], request: Request::create('https://app.example/x'), errorPages: ['html_attributes' => ['data-nowo-ui-tab-mark' => 'underline']])
            ->render('e', ['status_code' => 500]);
        self::assertSame(1, substr_count($html, 'data-nowo-ui-tab-mark'));
        self::assertStringContainsString('data-nowo-ui-tab-mark="underline"', $html);
    }

    /** ZRV-L1: with a mark configured, the Tailwind current tab loses `border-b-2` (the mark owns the border); unset, the 2.94 classes. */
    public function testTailwindCurrentTabDropsItsBorderUtilityUnderAMark(): void
    {
        $include = "{{ include('@NowoUiKit/partials/_tabs.html.twig', {items: [{label: 'A', href: '/a', current: true}, {label: 'B', href: '/b'}], aria_label: 'T'}) }}";
        $unset = PageContractTwig::create(['t' => $include], framework: 'tailwind')->render('t');
        self::assertStringContainsString('class="nowo-ui-tabs__item nowo-ui-tabs__item--active px-3 py-2 text-sm no-underline border-b-2"', $unset);
        $marked = PageContractTwig::create(['t' => $include], ['tabs' => ['current_mark' => 'underline']], framework: 'tailwind')->render('t');
        self::assertStringNotContainsString('border-b-2', $marked);
        self::assertStringContainsString('class="nowo-ui-tabs__item nowo-ui-tabs__item--active px-3 py-2 text-sm no-underline"', $marked);
        self::assertStringContainsString('class="nowo-ui-tabs__item px-3 py-2 text-sm no-underline"', $marked);
    }

    /** The stylesheet: :where() context, inherited internal properties, a real border, forced colours, no segmented controls. */
    public function testStylesheetMarksEveryTabRowFromTheNearestAttribute(): void
    {
        $css = (string) file_get_contents(\dirname(__DIR__, 3).'/src/Resources/public/css/nowo-ui.unlayered.css');
        $start = (int) strpos($css, '2.95 — current-tab mark');
        $block = substr($css, $start, (int) strpos($css, ' * Motion: one scale') - $start);
        self::assertStringContainsString('@media (forced-colors: active)', $block, 'the block ends before the Motion section');

        self::assertStringContainsString(":where([data-nowo-ui-tab-mark]) {\n", $block);
        self::assertStringContainsString(":where([data-nowo-ui-tab-mark='underline']) {\n", $block);
        foreach (['--nowo-ui-tab-underline-color', '--nowo-ui-tab-underline-width', '--nowo-ui-tab-underline-offset', '--nowo-ui-tabs-secondary-scale, 0.875', '--nowo-ui-tab-pill-active-bg', '--nowo-ui-tab-active-text'] as $token) {
            self::assertStringContainsString($token, $block, $token);
        }
        // Every rule of the block takes its context through :where() (zero specificity for the attribute).
        $code = (string) preg_replace('~/\*.*?\*/~s', '', substr($block, (int) strpos($block, '*/') + 2));
        preg_match_all('/^([^\s@}][^{]*)\{$/m', $code, $rules);
        self::assertNotEmpty($rules[1]);
        foreach ($rules[1] as $selector) {
            foreach (explode(",\n", trim($selector)) as $part) {
                self::assertStringStartsWith(':where([data-nowo-ui-tab-mark', trim($part), $selector);
            }
        }
        // The underline is a border (kept in forced colours), never only a shadow; forced colours use system colours.
        self::assertStringContainsString('--nowo-tab-mark-widths: 0 0 var(--nowo-ui-tab-underline-width, 2px);', $block);
        self::assertStringContainsString('border-width: var(--nowo-tab-mark-widths) !important;', $block);
        self::assertStringContainsString('@media (forced-colors: active)', $block);
        self::assertStringContainsString('border-color: Highlight !important;', $block);
        // ZRV-L1: framework rules never change the mark (box and current colours win like the 2.80 overflow strip).
        foreach (['border-style: solid !important;', 'border-color: var(--nowo-tab-mark-color) !important;', 'background: var(--nowo-tab-mark-bg) !important;', 'color: var(--nowo-tab-mark-text) !important;', 'font-size: calc(var(--nowo-ui-tab-font-size, 1em) * var(--nowo-ui-tabs-secondary-scale, 0.875)) !important;'] as $declaration) {
            self::assertStringContainsString($declaration, $block, $declaration);
        }
        // Page tabs, sub-tabs, locale tabs, in-card strips, overflow / More rows, edge tabs; not segmented controls.
        foreach (['.nowo-ui-tabs__item', '.nowo-ui-tabs--secondary', '.nowo-ui-tab-panels__tab', '.nowo-ui-locale-tabs__nav', '[data-nowo-ui-tabs-overflow-strip]', '.nowo-ui-tabs-more', '.nowo-ui-edge-tab__link'] as $selector) {
            self::assertStringContainsString($selector, $block, $selector);
        }
        self::assertStringContainsString(':not(.nowo-ui-segmented, ', $block);
        self::assertStringNotContainsString('.nowo-ui-segmented__', $block);
        // aria-current / aria-selected and the legacy classes are all current.
        self::assertStringContainsString(':is(.nowo-ui-tabs__item--active, .is-active, [aria-current]:not([aria-current=\'false\']), [role=\'tab\'][aria-selected=\'true\'])', $block);
    }
}
