<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Tests\Unit;

use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

/**
 * 2.87.1 (WCAG 2.2 SC 2.5.8): kit buttons (icon-only row actions included), the corner tab and the toast dismiss
 * button keep a 24x24 CSS px minimum box, and a size token set below 24px is raised to that floor. Same rules in the
 * layered and the unlayered stylesheet.
 */
final class TargetSizeCssTest extends TestCase
{
    /**
     * @return iterable<string, array{string}>
     */
    public static function stylesheets(): iterable
    {
        yield 'unlayered' => ['nowo-ui.unlayered.css'];
        yield 'layered' => ['nowo-ui.css'];
    }

    #[DataProvider('stylesheets')]
    public function testEveryKitButtonHasA24PxFloor(string $file): void
    {
        $button = $this->rule($file, '.nowo-ui-btn');
        self::assertStringContainsString('min-inline-size: 24px;', $button);
        self::assertStringContainsString('min-height: max(24px, var(--nowo-ui-control-height, 0px));', $button);

        self::assertStringContainsString('min-height: max(24px, var(--nowo-ui-btn-sm-size, 0px));', $this->rule($file, '.nowo-ui-btn--sm'));
        self::assertStringContainsString('min-inline-size: max(24px, var(--nowo-ui-btn-sm-size, 0px));', $this->rule($file, '.nowo-ui-btn--sm.nowo-ui-btn--icon'));
    }

    #[DataProvider('stylesheets')]
    public function testIconOnlyRowActionsNeverDropBelow24Px(string $file): void
    {
        $rule = $this->rule($file, '.nowo-ui-row-actions--icon .nowo-ui-action.nowo-ui-btn--sm');
        self::assertStringContainsString('min-inline-size: max(24px, var(--nowo-ui-row-action-size, 0px));', $rule);
        self::assertStringContainsString('min-block-size: 24px;', $rule);
        self::assertStringContainsString('block-size: var(--nowo-ui-row-action-size, auto);', $rule);
    }

    #[DataProvider('stylesheets')]
    public function testCornerTabAndToastDismissAreAtLeast24Px(string $file): void
    {
        $corner = $this->rule($file, '.nowo-ui-corner-tab');
        self::assertStringContainsString('height: var(--nowo-ui-corner-tab-height, 1.5rem);', $corner);
        self::assertStringContainsString('min-width: 24px;', $corner);
        self::assertStringContainsString('min-height: 24px;', $corner);

        $dismiss = $this->rule($file, '.nowo-ui-toast__dismiss');
        self::assertStringContainsString('min-inline-size: 24px;', $dismiss);
        self::assertStringContainsString('min-block-size: 24px;', $dismiss);
        self::assertStringContainsString('display: none !important;', $this->rule($file, '.nowo-ui-toast__dismiss[hidden]'));
    }

    #[DataProvider('stylesheets')]
    public function testMoreSpecificIconButtonRulesKeepThe24PxFloor(string $file): void
    {
        $secret = $this->rule($file, '.nowo-ui-secret-once__actions .nowo-ui-btn');
        self::assertStringContainsString('min-inline-size: max(24px, 1.5rem);', $secret);
        self::assertStringContainsString('min-block-size: max(24px, 1.5rem);', $secret);
        self::assertStringContainsString('min-width: max(24px, var(--nowo-ui-filter-control-height, 2.375rem));', $this->rule($file, '.nowo-ui-filter-bar__action--icon-only'));
        $filterIcon = $this->rule($file, 'form.nowo-ui-filters[data-nowo-ui-region] .nowo-ui-filters__actions .nowo-ui-filter-bar__action--icon-only');
        self::assertStringContainsString('min-inline-size: max(24px, var(--nowo-ui-filter-control-height, var(--nowo-ui-control-height, 2.375rem)));', $filterIcon);
        self::assertStringContainsString('min-block-size: 24px;', $filterIcon);
        self::assertStringContainsString('min-width: max(24px, var(--nowo-ui-control-size-touch));', $this->css($file));
    }

    #[DataProvider('stylesheets')]
    public function testTouchOptOutKeepsThe24PxFloor(string $file): void
    {
        self::assertStringContainsString('min-height: max(24px, var(--nowo-ui-control-size-touch));', $this->css($file));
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
