<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Tests\Unit;

use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

/**
 * 2.97.2 (Beacon board card 148a4383): the corner tab reads size, radius, offset, colour and shadow tokens whose
 * fallbacks are the 2.97.0 values, and `--round` (class or `data-nowo-ui-corner-tabs="round"` ancestor) draws a round
 * button on the host's inline-end edge. Every rule lives in the `nowo-ui` layer without !important and weighs as one
 * class, so a host's unlayered `.nowo-ui-corner-tab` rule still wins. Same rules in the layered and unlayered sheets.
 */
final class CornerTabTokensCssTest extends TestCase
{
    private const ACCENT = 'color-mix(in srgb, var(--nowo-ui-corner-tab-accent, var(--nowo-ui-primary))';

    private const ROUND = ":is(.nowo-ui-corner-tab--round, .nowo-ui-corner-tab:where([data-nowo-ui-corner-tabs='round'] *))";

    /**
     * @return iterable<string, array{string}>
     */
    public static function stylesheets(): iterable
    {
        yield 'unlayered' => ['nowo-ui.unlayered.css'];
        yield 'layered' => ['nowo-ui.css'];
    }

    #[DataProvider('stylesheets')]
    public function testTabTokensFallBackToThe2970Values(string $file): void
    {
        $tab = $this->rule($file, '.nowo-ui-corner-tab');
        foreach ([
            'top: var(--nowo-ui-corner-tab-offset-block, 0);',
            'right: var(--nowo-ui-corner-tab-offset-inline, 0);',
            'width: var(--nowo-ui-corner-tab-width, 1.5rem);',
            'height: var(--nowo-ui-corner-tab-height, 1.5rem);',
            'border: var(--nowo-ui-border-width, 1px) solid var(--nowo-ui-corner-tab-border, '.self::ACCENT.' 35%, var(--nowo-ui-border)));',
            'border-radius: 0 var(--nowo-ui-corner-tab-corner-radius, var(--nowo-ui-card-radius, var(--nowo-ui-radius))) 0 var(--nowo-ui-corner-tab-radius, var(--nowo-ui-radius));',
            'background: var(--nowo-ui-corner-tab-bg, '.self::ACCENT.' 10%, var(--nowo-ui-surface)));',
            'color: var(--nowo-ui-corner-tab-color, var(--nowo-ui-corner-tab-accent, var(--nowo-ui-primary)));',
            'box-shadow: var(--nowo-ui-corner-tab-shadow, none);',
        ] as $needle) {
            self::assertStringContainsString($needle, $tab);
        }

        $hover = $this->rule($file, '.nowo-ui-corner-tab:hover');
        self::assertStringContainsString('background: var(--nowo-ui-corner-tab-hover-bg, '.self::ACCENT.' 18%, var(--nowo-ui-surface)));', $hover);
        self::assertStringContainsString('box-shadow: var(--nowo-ui-corner-tab-hover-shadow, var(--nowo-ui-corner-tab-shadow, none));', $hover);

        $fold = $this->rule($file, ':where(.nowo-ui-filters-collapse__toggle).nowo-ui-corner-tab');
        self::assertStringContainsString('inset-inline-end: var(--nowo-ui-corner-tab-offset-inline, 0);', $fold);
        self::assertStringContainsString('border-start-end-radius: var(--nowo-ui-corner-tab-corner-radius, var(--nowo-ui-card-radius, var(--nowo-ui-radius)));', $fold);
        self::assertStringContainsString('border-end-start-radius: var(--nowo-ui-corner-tab-radius, var(--nowo-ui-radius));', $fold);
    }

    #[DataProvider('stylesheets')]
    public function testRoundButtonSitsOnTheInlineEndEdgeWithA24PxFloor(string $file): void
    {
        $round = $this->rule($file, self::ROUND);
        foreach ([
            'inset: auto;',
            'inset-block-start: var(--nowo-ui-corner-tab-round-offset, 0.75rem);',
            'inset-inline-end: calc(-1 * var(--nowo-ui-corner-tab-round-outset, max(24px, var(--nowo-ui-corner-tab-round-size, 1.75rem)) / 2));',
            'inline-size: max(24px, var(--nowo-ui-corner-tab-round-size, 1.75rem));',
            'block-size: max(24px, var(--nowo-ui-corner-tab-round-size, 1.75rem));',
            'min-inline-size: 24px;',
            'min-block-size: 24px;',
            'border-radius: 50%;',
            'box-shadow: var(--nowo-ui-corner-tab-shadow, 0 1px 3px rgb(0 0 0 / 12%));',
        ] as $needle) {
            self::assertStringContainsString($needle, $round);
        }
        // logical only: nothing physical that would not flip right to left
        self::assertDoesNotMatchRegularExpression('/^\s*(?:left|right|top|bottom|width|height|transform|translate)\s*:/m', $round);

        self::assertStringContainsString('box-shadow: var(--nowo-ui-corner-tab-hover-shadow, 0 2px 6px rgb(0 0 0 / 16%));', $this->rule($file, self::ROUND.':is(:hover, :focus-visible)'));

        $css = $this->css($file);
        self::assertStringContainsString("@media (pointer: coarse) {\n  ".self::ROUND." {\n    inset-inline-end: calc(-1 * var(--nowo-ui-corner-tab-round-outset, 0.75rem));", $css);
        self::assertStringContainsString("@media (forced-colors: active) {\n  ".self::ROUND." {\n    border-color: ButtonText;", $css);
        self::assertStringContainsString(self::ROUND.":focus-visible {\n    outline-color: Highlight;", $css);
        self::assertStringContainsString(".nowo-ui-card:where(:has(.nowo-ui-corner-tab--round), [data-nowo-ui-corner-tabs='round']:has(.nowo-ui-corner-tab), [data-nowo-ui-corner-tabs='round'] *:has(.nowo-ui-corner-tab)) {\n  overflow: visible;", $css);
    }

    #[DataProvider('stylesheets')]
    public function testRoundRulesComeAfterTheTabRulesTheyOverride(string $file): void
    {
        $css = $this->css($file);
        $round = strpos($css, "\n".self::ROUND." {\n");
        self::assertNotFalse($round);
        foreach (["\n.nowo-ui-corner-tab {\n", "\n.nowo-ui-corner-tab:hover {\n", "\n.nowo-ui-corner-tab--under {\n", "\n:where(.nowo-ui-filters-collapse__toggle).nowo-ui-corner-tab {\n", "\n.nowo-ui-card {\n"] as $earlier) {
            $at = strpos($css, $earlier);
            self::assertNotFalse($at, $earlier);
            self::assertLessThan($round, $at, trim($earlier).' must come before the round rule');
        }
    }

    public function testCornerTabRulesStayInTheLayerWithoutImportant(): void
    {
        $layered = $this->css('nowo-ui.css');
        self::assertMatchesRegularExpression('/^@layer nowo-ui \{$/m', $layered);
        $source = $this->css('nowo-ui.unlayered.css');
        $start = strpos($source, '/* --- Card corner tab');
        $end = strpos($source, '/* --- Responsive table');
        self::assertNotFalse($start);
        self::assertNotFalse($end);
        $block = substr($source, $start, $end - $start);
        $roundStart = strpos($source, '/* 2.97.2 (Beacon board card 148a4383)');
        self::assertNotFalse($roundStart);
        $block .= substr($source, $roundStart, (int) strpos($source, "\n}\n", (int) strpos($source, '.nowo-ui-card:where(:has(.nowo-ui-corner-tab--round)')) - $roundStart);
        self::assertStringNotContainsString('!important', $block);
    }

    private function rule(string $file, string $selector): string
    {
        $css = $this->css($file);
        $start = strpos($css, "\n".$selector." {\n");
        self::assertNotFalse($start, $selector.' rule in '.$file);

        return substr($css, $start, (int) strpos($css, '}', $start) - $start);
    }

    private function css(string $file): string
    {
        return (string) file_get_contents(\dirname(__DIR__, 2).'/src/Resources/public/css/'.$file);
    }
}
