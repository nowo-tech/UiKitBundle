<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\View;

use Nowo\UiKitBundle\Test\FilterBarNames;
use Nowo\UiKitBundle\Twig\FilterFieldNaming;

/**
 * Whether a text inside a filter field says what the field filters (2.96, "names inside the filter fields"): shared by
 * the kit's own rendering ({@see FilterFieldNaming}) and by the test helper
 * ({@see FilterBarNames}), so both agree. Pure and static.
 */
final class FilterWords
{
    /** Words that filter nothing by themselves, in the languages of the kit (en, es, de, fr, it, nl, pt). */
    private const GENERIC = [
        'any', 'anyone', 'anything', 'all', 'everyone', 'everything', 'none',
        'cualquiera', 'todo', 'todos', 'toda', 'todas', 'ninguno', 'ninguna',
        'alle', 'alles', 'beliebig', 'jede', 'jeder', 'jedes', 'egal', 'keine',
        'tous', 'toutes', 'tout', 'toute', 'aucun', 'aucune',
        'tutti', 'tutte', 'tutto', 'tutta', 'qualsiasi', 'qualunque', 'nessuno', 'nessuna',
        'elke', 'elk', 'iedere', 'iedereen', 'geen',
        'qualquer', 'tudo', 'nenhum', 'nenhuma',
    ];

    /**
     * True for an empty text, one without letters ("—") or a generic word alone ("Any", "- All -", "Todos").
     */
    public static function isGeneric(string $text): bool
    {
        $word = self::normalize($text);

        return '' === $word || \in_array($word, self::GENERIC, true);
    }

    /**
     * True when a value names the field by itself: words around a number ("25 per page", "Last 7 days").
     */
    public static function isSelfNamed(string $text): bool
    {
        return 1 === preg_match('/\p{N}/u', $text) && 1 === preg_match('/\p{L}{2}/u', $text);
    }

    /**
     * True when `$name` contains `$visible` (WCAG 2.5.3, label in name), whatever the case and the punctuation around it.
     */
    public static function contains(string $name, string $visible): bool
    {
        return str_contains(self::normalize($name), self::normalize($visible));
    }

    /**
     * Lower case, single spaces, without the punctuation at both ends ("Search…" → "search").
     */
    public static function normalize(string $text): string
    {
        $text = (string) preg_replace('/\s+/u', ' ', $text);

        return mb_strtolower((string) preg_replace('/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/u', '', $text));
    }
}
