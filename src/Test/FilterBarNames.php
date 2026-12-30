<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Test;

use DOMDocument;
use DOMElement;
use DOMNode;
use DOMXPath;
use Nowo\UiKitBundle\View\FilterWords;

/**
 * Checks the rendered HTML of a filter bar (2.96): no field has a label above it and every one says inside what it
 * filters. For hosts and kits, in their own tests; {@see FilterBarNamesAssertions} has the PHPUnit assertions.
 *
 * One problem per line, `<field>: <what is wrong>`, for
 * - a visible label (or legend) that is not inside the field's border;
 * - a field without a name: no placeholder, no first option and no name inside; a date without its name inside; a
 *   select that always has a value, unless its values name it ("25 per page"); a checkbox without its text; an example
 *   as placeholder ("name@…", "0.00");
 * - a generic word alone ("Any", "Todos") or the same text on two fields;
 * - a raw translation key;
 * - an accessible name that is missing or does not contain the visible one (WCAG 2.5.3).
 *
 * The bars are the kit's filter forms (`data-nowo-ui-filters`, `nowo-ui-filter-fields`, the `filter_bar` form); without
 * any, every GET form; without any form, the whole fragment. Immutable, no PHPUnit needed.
 */
final readonly class FilterBarNames
{
    /** The languages of the kit. */
    public const LOCALES = ['en', 'es', 'de', 'fr', 'it', 'nl', 'pt'];

    private const NOT_A_FIELD = ['hidden', 'submit', 'button', 'reset', 'image'];

    private const DATE_TYPES = ['date', 'datetime-local', 'month', 'week', 'time'];

    private const KIT_BARS = '//form[@data-nowo-ui-filters or contains(concat(" ", normalize-space(@class), " "), " nowo-ui-filter-fields ") or contains(concat(" ", normalize-space(@class), " "), " nowo-ui-filter-sheet__form ")]';

    /**
     * @param list<string> $insideClasses classes of a label drawn inside its field's border (add the host's own)
     * @param list<string> $hiddenClasses classes that hide a text from the screen only
     */
    public function __construct(
        private array $insideClasses = ['nowo-ui-filter-field__name'],
        private array $hiddenClasses = ['visually-hidden', 'sr-only'],
    ) {
    }

    /**
     * True when the HTML has one of the kit's filter forms.
     */
    public function hasBar(string $html): bool
    {
        return [] !== self::elements(self::document($html), self::KIT_BARS);
    }

    /**
     * @return list<string> empty when every field says what it filters
     */
    public function problems(string $html): array
    {
        $xpath = self::document($html);
        $bars = self::elements($xpath, self::KIT_BARS);
        $bars = [] !== $bars ? $bars : self::elements($xpath, '//form[not(@method) or translate(@method, "GET", "get") = "get"]');
        $bars = [] !== $bars ? $bars : self::elements($xpath, '//div[@data-filter-bar-names-root]');
        $problems = [];
        foreach ($bars as $bar) {
            $problems = [...$problems, ...$this->barProblems($xpath, $bar)];
        }

        return $problems;
    }

    /**
     * @return list<string>
     */
    private function barProblems(DOMXPath $xpath, DOMElement $bar): array
    {
        $problems = [];
        $shown = [];
        $fields = 0;
        foreach (self::elements($xpath, './/legend', $bar) as $legend) {
            if ('' !== $this->text($legend, true)) {
                $problems[] = \sprintf('%s: a visible legend above its fields', $this->text($legend, true));
            }
        }
        foreach (self::elements($xpath, './/details[@data-nowo-ui-filter-choices] | .//*[contains(concat(" ", normalize-space(@class), " "), " nowo-ui-date-range ")] | .//input | .//select | .//textarea', $bar) as $control) {
            if (\in_array(strtolower($control->getAttribute('type')), self::NOT_A_FIELD, true) || $this->belongsToAnotherField($xpath, $control)) {
                continue;
            }
            ++$fields;
            $id = self::identity($control);
            [$text, $problem] = $this->check($xpath, $bar, $control);
            if (null !== $problem) {
                $problems[] = $id.': '.$problem;
            } elseif ('' !== $text) {
                $shown[FilterWords::normalize($text)][] = [$id, $text];
            }
        }
        foreach ($shown as $same) {
            if (\count($same) > 1) {
                $problems[] = \sprintf('%s: “%s” names %d fields', implode(', ', array_column($same, 0)), $same[0][1], \count($same));
            }
        }

        return 0 === $fields ? ['no filter field found in the bar'] : $problems;
    }

    /**
     * The boxes of a one-line field and the two days of a date range are one field, checked as a whole.
     */
    private function belongsToAnotherField(DOMXPath $xpath, DOMElement $control): bool
    {
        return [] !== self::elements($xpath, 'ancestor::details[@data-nowo-ui-filter-choices] | ancestor::*[contains(concat(" ", normalize-space(@class), " "), " nowo-ui-date-range ")]', $control);
    }

    /**
     * @return array{string, string|null} the text that names the field on screen, and what is wrong with it
     */
    private function check(DOMXPath $xpath, DOMElement $bar, DOMElement $control): array
    {
        if ('details' === $control->nodeName) {
            return $this->checkChoices($xpath, $control);
        }
        if ('input' !== $control->nodeName && 'select' !== $control->nodeName && 'textarea' !== $control->nodeName) {
            $name = $control->getAttribute('aria-label');

            return [$name, self::textProblem($name) ?? (FilterWords::isGeneric($name) ? self::generic($name) : null)];
        }
        $type = strtolower($control->getAttribute('type'));
        $label = $this->label($xpath, $bar, $control);
        $visible = $label instanceof DOMElement ? $this->text($label, true) : '';
        $accessible = $this->accessibleName($xpath, $control, $label);
        if (\in_array($type, ['checkbox', 'radio'], true)) {
            return [$visible, '' === $visible ? 'a check box without its text' : self::textProblem($visible)];
        }
        if ($label instanceof DOMElement && '' !== $visible && !$this->hasClass($label, $this->insideClasses)) {
            return [$visible, \sprintf('its label “%s” shows above the field', $visible)];
        }
        $text = '' !== $visible ? $visible : $this->shownAtRest($control, $type);

        return [$text, match (true) {
            '' === $text => \in_array($type, self::DATE_TYPES, true) ? 'a date without its name inside' : ('select' === $control->nodeName ? 'a select that always has a value needs its name inside' : 'nothing inside says what it filters'),
            null !== self::textProblem($text) => self::textProblem($text),
            '' === $visible && 'select' !== $control->nodeName && 1 === preg_match('/^[\p{N}\p{Ll}]/u', $text) => \sprintf('its placeholder is an example, not its name: “%s”', $text),
            FilterWords::isGeneric($text) => self::generic($text),
            '' === $accessible => 'no accessible name (label, aria-label or aria-labelledby)',
            null !== self::textProblem($accessible) => self::textProblem($accessible),
            // The first option of a select is its value: its name is the label.
            ('' !== $visible || 'select' !== $control->nodeName) && !FilterWords::contains($accessible, $text) => \sprintf('its accessible name “%s” does not contain the visible one, “%s”', $accessible, $text),
            default => null,
        }];
    }

    /**
     * What names a field without a label inside: its placeholder, or the first option of a select ("Any status"), or its
     * values when they name it ("25 per page").
     */
    private function shownAtRest(DOMElement $control, string $type): string
    {
        if ('select' !== $control->nodeName) {
            return \in_array($type, self::DATE_TYPES, true) ? '' : trim($control->getAttribute('placeholder'));
        }
        if ($control->hasAttribute('multiple')) {
            return '';
        }
        $texts = [];
        foreach ($control->getElementsByTagName('option') as $option) {
            $texts[] = trim($option->textContent);
            if ($option->hasAttribute('value') && '' === $option->getAttribute('value')) {
                return trim($option->textContent);
            }
        }

        return [] !== $texts && [] === array_filter($texts, static fn (string $text): bool => !FilterWords::isSelfNamed($text)) ? $texts[0] : '';
    }

    /**
     * @return array{string, string|null}
     */
    private function checkChoices(DOMXPath $xpath, DOMElement $details): array
    {
        $summary = self::elements($xpath, './summary', $details)[0] ?? null;
        $name = $summary instanceof DOMElement ? (self::elements($xpath, './span', $summary)[0] ?? null) : null;
        $visible = $name instanceof DOMElement ? trim($this->text($name, true), ' :') : '';
        $text = '' !== $visible ? $visible : trim($details->getAttribute('data-nowo-ui-filter-choices-any'));
        $problem = self::textProblem($text) ?? (FilterWords::isGeneric($text) ? self::generic($text) : self::textProblem($details->getAttribute('data-nowo-ui-filter-choices-several')));
        foreach (self::elements($xpath, './/label', $details) as $label) {
            $problem ??= self::textProblem($this->text($label, true));
        }

        return [$text, $problem];
    }

    private function label(DOMXPath $xpath, DOMElement $bar, DOMElement $control): ?DOMElement
    {
        $wrapping = self::elements($xpath, 'ancestor::label', $control)[0] ?? null;
        if ($wrapping instanceof DOMElement) {
            return $wrapping;
        }
        $id = $control->getAttribute('id');
        foreach (self::elements($xpath, './/label', $bar) as $label) {
            if ('' !== $id && $label->getAttribute('for') === $id) {
                return $label;
            }
        }

        return null;
    }

    private function accessibleName(DOMXPath $xpath, DOMElement $control, ?DOMElement $label): string
    {
        $names = [];
        foreach (preg_split('/\s+/', $control->getAttribute('aria-labelledby'), -1, \PREG_SPLIT_NO_EMPTY) ?: [] as $id) {
            foreach (self::elements($xpath, '//*[@id]') as $element) {
                if ($element->getAttribute('id') === $id) {
                    $names[] = $this->text($element, false);
                }
            }
        }
        $name = trim(implode(' ', $names));
        $name = '' !== $name ? $name : trim($control->getAttribute('aria-label'));

        return '' !== $name ? $name : ($label instanceof DOMElement ? $this->text($label, false) : '');
    }

    /**
     * Text of an element without the options of a select in it; `$visibleOnly` leaves out what the classes hide.
     */
    private function text(DOMNode $node, bool $visibleOnly): string
    {
        $text = '';
        foreach ($node->childNodes as $child) {
            if ($child instanceof DOMElement) {
                $skipped = \in_array($child->nodeName, ['select', 'textarea', 'script', 'style', 'template'], true) || $child->hasAttribute('hidden') || ($visibleOnly && $this->hasClass($child, $this->hiddenClasses));
                $text .= $skipped ? '' : $this->text($child, $visibleOnly);
            } elseif (\XML_TEXT_NODE === $child->nodeType) {
                $text .= $child->nodeValue;
            }
        }
        if ($visibleOnly && $node instanceof DOMElement && $this->hasClass($node, $this->hiddenClasses)) {
            return '';
        }

        return trim((string) preg_replace('/\s+/u', ' ', $text));
    }

    private static function textProblem(string $text): ?string
    {
        return match (true) {
            '' === trim($text) => 'a field without a name',
            1 === preg_match('/^[a-z0-9_-]+(\.[a-z0-9_-]+)+$/', trim($text)) => \sprintf('a raw translation key: “%s”', trim($text)),
            default => null,
        };
    }

    private static function generic(string $text): string
    {
        return \sprintf('a generic word that names no filter: “%s”', $text);
    }

    private static function identity(DOMElement $control): string
    {
        foreach (['name', 'id'] as $attribute) {
            if ('' !== $control->getAttribute($attribute)) {
                return $control->getAttribute($attribute);
            }
        }
        foreach ($control->getElementsByTagName('input') as $input) {
            return (string) preg_replace('/\[\]$/', '', $input->getAttribute('name'));
        }

        return $control->nodeName;
    }

    /**
     * @param list<string> $classes
     */
    private function hasClass(DOMElement $element, array $classes): bool
    {
        return [] !== array_intersect(preg_split('/\s+/', $element->getAttribute('class')) ?: [], $classes);
    }

    private static function document(string $html): DOMXPath
    {
        $document = new DOMDocument();
        $previous = libxml_use_internal_errors(true);
        $document->loadHTML('<?xml encoding="UTF-8"?><div data-filter-bar-names-root>'.$html.'</div>', \LIBXML_NONET | \LIBXML_HTML_NOIMPLIED | \LIBXML_HTML_NODEFDTD);
        libxml_clear_errors();
        libxml_use_internal_errors($previous);

        return new DOMXPath($document);
    }

    /**
     * @return list<DOMElement>
     */
    private static function elements(DOMXPath $xpath, string $query, ?DOMElement $scope = null): array
    {
        $elements = [];
        foreach ($xpath->query($query, $scope) ?: [] as $node) {
            if ($node instanceof DOMElement) {
                $elements[] = $node;
            }
        }

        return $elements;
    }
}
