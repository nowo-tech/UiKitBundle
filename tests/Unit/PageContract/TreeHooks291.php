<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Tests\Unit\PageContract;

/**
 * 2.91 (public styling hooks): the `tree` partial adds exactly two attributes to its output, `data-nowo-ui-tree-label`
 * on every label span and `data-nowo-ui-tree-badge` on every badge span. The byte-identity tests of older fixtures
 * (bc-2.33, bc-2.42, bc-2.88) compare the rendered markup without them, so every other byte stays pinned; the root's
 * `data-nowo-ui-tree-label-*` script labels (2.89) are not touched.
 */
final class TreeHooks291
{
    public static function strip(string $html): string
    {
        return (string) preg_replace('/ data-nowo-ui-tree-(?:label|badge)(?=[ >])/', '', $html);
    }
}
