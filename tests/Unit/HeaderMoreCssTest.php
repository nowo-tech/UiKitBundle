<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Tests\Unit;

use PHPUnit\Framework\TestCase;

/**
 * 2.90: kit CSS of the header priority «more» menu (single DOM instance: `display: contents` above each preset), the
 * menu toggle badge (`:has()` for 'auto', forced colours) and the edge tabs anchored to the app header (H-01).
 */
final class HeaderMoreCssTest extends TestCase
{
    public function testEachPresetTurnsTheMenuIntoRowItemsAboveItsBreakpoint(): void
    {
        foreach (['nowo-ui.unlayered.css', 'nowo-ui.css'] as $file) {
            $css = $this->css($file);
            foreach (['phone' => '40rem', 'narrow' => '48rem', 'tablet' => '64rem'] as $preset => $width) {
                $block = $this->block($css, '@media (width > '.$width.') {');
                self::assertStringContainsString(".nowo-ui-header-more--{$preset} {\n    display: contents;", $block, $file.' '.$preset);
                self::assertStringContainsString(".nowo-ui-header-more--{$preset} > [data-nowo-ui-popover-trigger] {\n    display: none !important;", $block, $file.' '.$preset);
                self::assertStringContainsString(".nowo-ui-header-more--{$preset} > [data-nowo-ui-header-overflow]:not(:popover-open) {\n    display: contents;", $block, $file.' '.$preset);
            }
            self::assertStringNotContainsString('nowo-ui-header-more--never', $css);
            self::assertStringContainsString('.nowo-ui-header-more:not(:has(> [data-nowo-ui-header-overflow] [data-nowo-ui-header-item])) > [data-nowo-ui-popover-trigger] {', $css);
            self::assertMatchesRegularExpression('/\.nowo-ui-header-overflow:popover-open \.nowo-ui-header-overflow__label \{[^}]*position: static;/', $css);
            self::assertMatchesRegularExpression('/\n\.nowo-ui-header-overflow__label \{[^}]*position: absolute;[^}]*clip-path: inset\(50%\);/', $css);
        }
    }

    public function testToggleBadge(): void
    {
        foreach (['nowo-ui.unlayered.css', 'nowo-ui.css'] as $file) {
            $css = $this->css($file);
            self::assertMatchesRegularExpression('/\.nowo-ui-menu__badge \{[^}]*background: var\(--nowo-ui-menu-badge-bg, var\(--nowo-ui-danger-solid\)\);[^}]*color: var\(--nowo-ui-menu-badge-fg, var\(--nowo-ui-danger-contrast\)\);/', $css);
            self::assertMatchesRegularExpression('/\.nowo-ui-menu__badge--auto \{\s*display: none;/', $css);
            self::assertStringContainsString("[data-nowo-ui-menu]:has([data-nowo-ui-badge]:not([data-nowo-ui-badge='0'], [data-nowo-ui-badge=''])) > :is(summary, [data-nowo-ui-popover-trigger]) > .nowo-ui-menu__badge--auto {\n  display: block;", $css);
            self::assertMatchesRegularExpression('/@media \(forced-colors: active\) \{\s*\.nowo-ui-menu__badge \{[^}]*background: Mark;[^}]*color: CanvasText;/', $css);
        }
    }

    public function testEdgeTabsFollowTheHeaderAnchorAndTheHostTokenWins(): void
    {
        $default = 'var(--nowo-ui-edge-tab-top, var(--nowo-ui-edge-tab-anchor-top, calc(var(--nowo-ui-header-block-end, var(--nowo-ui-header-height, 3.5rem)) + 0.75rem)))';
        foreach (['nowo-ui.unlayered.css', 'nowo-ui.css'] as $file) {
            $css = $this->css($file);
            self::assertStringContainsString(".nowo-ui-shell > .nowo-ui-header,\n[data-nowo-ui-header-anchor] {\n  anchor-name: --nowo-ui-app-header;", $css);
            self::assertSame(4, substr_count($css, $default), $file);
            self::assertStringNotContainsString('var(--nowo-ui-edge-tab-top, calc(var(--nowo-ui-header-height', $css);
            $block = $this->block($css, '@supports (top: anchor(bottom)) {');
            self::assertStringContainsString('--nowo-ui-edge-tab-anchor-top: max(0.75rem, calc(anchor(--nowo-ui-app-header bottom, var(--nowo-ui-header-height, 3.5rem)) + 0.75rem));', $block);
        }
    }

    private function block(string $css, string $opening): string
    {
        $start = strpos($css, $opening);
        self::assertNotFalse($start, $opening);
        $depth = 0;
        $length = \strlen($css);
        for ($i = $start + \strlen($opening) - 1; $i < $length; ++$i) {
            $depth += match ($css[$i]) {
                '{' => 1,
                '}' => -1,
                default => 0,
            };
            if (0 === $depth) {
                return substr($css, $start, $i - $start + 1);
            }
        }

        return substr($css, $start);
    }

    private function css(string $file): string
    {
        return (string) file_get_contents(\dirname(__DIR__, 2).'/src/Resources/public/css/'.$file);
    }
}
