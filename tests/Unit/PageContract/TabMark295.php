<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Tests\Unit\PageContract;

/**
 * 2.95 (D-20261228-45, `theme.tabs.current_mark`): the kit layouts add exactly one attribute to their output,
 * `data-nowo-ui-tab-mark="button"` (the default) on `<html>`. The byte-identity tests of older fixtures compare the
 * rendered markup without it, so every other byte stays pinned.
 */
final class TabMark295
{
    public static function strip(string $html): string
    {
        return (string) preg_replace('/(<html\b[^>]*?) data-nowo-ui-tab-mark="button"(?=[ >])/', '$1', $html, 1);
    }
}
