<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Tests\Unit;

use PHPUnit\Framework\TestCase;

/**
 * 2.91: public tokens of the tree label / badge hooks and the app header anchor token `--nowo-ui-app-header-bottom`.
 */
final class PublicHooks291CssTest extends TestCase
{
    public function testTreeTokensKeepThe224Defaults(): void
    {
        foreach (['nowo-ui.unlayered.css', 'nowo-ui.css'] as $file) {
            $css = $this->css($file);
            self::assertMatchesRegularExpression('/\n\s*\.nowo-ui-tree__link \{[^}]*gap: var\(--nowo-ui-tree-gap, 0\.375rem\);/', $css, $file);
            self::assertMatchesRegularExpression('/\n\s*\.nowo-ui-tree__label \{\s*color: var\(--nowo-ui-tree-label-text, currentColor\);\s*font-size: var\(--nowo-ui-tree-label-size, 1em\);\s*\}/', $css, $file);
            self::assertMatchesRegularExpression('/\n\s*\.nowo-ui-tree__badge \{[^}]*padding: var\(--nowo-ui-tree-badge-padding, 0\);[^}]*border-radius: var\(--nowo-ui-tree-badge-radius, 999px\);[^}]*background: var\(--nowo-ui-tree-badge-bg, transparent\);[^}]*font-size: var\(--nowo-ui-tree-badge-size, 0\.75em\);[^}]*color: var\(--nowo-ui-tree-badge-text, /', $css, $file);
        }
    }

    public function testAppHeaderBottomTokenFollowsTheAnchorWithAFallback(): void
    {
        foreach (['nowo-ui.unlayered.css', 'nowo-ui.css'] as $file) {
            $css = $this->css($file);
            self::assertMatchesRegularExpression('/\n\s*:root \{\s*--nowo-ui-app-header-bottom: var\(--nowo-ui-header-block-end, var\(--nowo-ui-header-height, 3\.5rem\)\);\s*\}/', $css, $file);
            self::assertMatchesRegularExpression('/@supports \(top: anchor\(--nowo-ui-app-header bottom\)\) \{\s*:root \{\s*--nowo-ui-app-header-bottom: max\(0px, anchor\(--nowo-ui-app-header bottom, var\(--nowo-ui-header-height, 3\.5rem\)\)\);\s*\}\s*\}/', $css, $file);
            // The anchor the token reads: the kit shell header or a host header marked data-nowo-ui-header-anchor.
            self::assertStringContainsString("[data-nowo-ui-header-anchor] {\n  anchor-name: --nowo-ui-app-header;", $css, $file);
        }
    }

    private function css(string $file): string
    {
        return (string) file_get_contents(\dirname(__DIR__, 2).'/src/Resources/public/css/'.$file);
    }
}
