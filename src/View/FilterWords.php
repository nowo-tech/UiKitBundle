<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\View;

use Nowo\UiKitBundle\Test\FilterBarNames;
use Nowo\UiKitBundle\Twig\FilterFieldNaming;

/**
 * Whether a text inside a filter field says what the field filters (2.96, "names inside the filter fields"): shared by
 * the kit's own rendering ({@see FilterFieldNaming}) and by the test helper
 * ({@see FilterBarNames}), so both agree. Pure and static.
 *
 * @internal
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
        // "choose one" says no more than "any"
        'choose', 'select', 'pick', 'elige', 'elija', 'elegir', 'selecciona', 'seleccione', 'seleccionar',
        'wählen', 'auswählen', 'auswahl', 'choisir', 'choisissez', 'sélectionner', 'sélectionnez',
        'scegli', 'scegliere', 'seleziona', 'selezionare', 'kies', 'kiezen', 'selecteer', 'selecteren', 'keuze',
        'escolha', 'escolher', 'selecione', 'selecionar',
    ];

    /** Words that add nothing to them ("All of them", "Bitte wählen", "Select an option", "Todos/as"). */
    private const FILLERS = [
        'of', 'them', 'the', 'a', 'an', 'one', 'please', 'option', 'options', 'your',
        'as', 'os', 'los', 'las', 'una', 'uno', 'un', 'por', 'favor', 'opción', 'opciones',
        'bitte', 'sie', 'eine', 'einen', 'optionen', 'une', 'les', 'veuillez', 'maak', 'een', 'opties', 'optie',
        'opzione', 'opzioni', 'uma', 'opção', 'opções',
    ];

    /**
     * True for an empty text, one without letters or digits ("—") or only generic words ("Any", "- All -", "Tous / Toutes",
     * "Choose…", "Bitte wählen").
     */
    public static function isGeneric(string $text): bool
    {
        $words = preg_split('/[^\p{L}\p{N}]+/u', mb_strtolower($text), -1, \PREG_SPLIT_NO_EMPTY) ?: [];
        $words = array_diff($words, self::FILLERS);

        return [] === array_diff($words, self::GENERIC) && ([] !== $words || '' === self::normalize($text));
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
