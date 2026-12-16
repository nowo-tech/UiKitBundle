<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Tests\Unit;

use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

final class KpisAutoFitCssTest extends TestCase
{
    /**
     * @return iterable<string, array{string}>
     */
    public static function files(): iterable
    {
        yield 'layered' => ['nowo-ui.css'];
        yield 'unlayered' => ['nowo-ui.unlayered.css'];
    }

    #[DataProvider('files')]
    public function testKpisFillTheRowAndFillModifierKeepsOldTracks(string $file): void
    {
        $css = (string) file_get_contents(\dirname(__DIR__, 2).'/src/Resources/public/css/'.$file);

        self::assertMatchesRegularExpression('/\.nowo-ui-kpis\s*\{\s*grid-template-columns:\s*repeat\(auto-fit, minmax\(12rem, 1fr\)\);/', $css);
        self::assertMatchesRegularExpression('/\.nowo-ui-kpis--fill\s*\{\s*grid-template-columns:\s*repeat\(auto-fill, minmax\(12rem, 1fr\)\);/', $css);
    }
}
