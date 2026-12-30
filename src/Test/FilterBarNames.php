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
 * - a visible label (or legend, or text the field is labelled by) that is not inside the field's border;
 * - a field without a name: no placeholder, no first option and no name inside; a date without its name inside; a
 *   select that always has a value, unless its values name it ("25 per page"); a checkbox without its text; an example
 *   as placeholder ("name@…", "0.00");
 * - generic words alone ("Any", "Todos", "Choose…") or the same text on two fields;
 * - a raw translation key, in what shows or anywhere in the accessible name;
 * - an accessible name that is missing or does not contain the visible one (WCAG 2.5.3).
 *
 * A bar is any element with the class `nowo-ui-filter-fields`, a form or a container, and the kit's filter forms
 * (`data-nowo-ui-filters`, the `filter_bar` form). A page without any: every GET form; a fragment without a form: all of
 * it. The fields of a form's bar outside it (`form="…"`) count. It reads HTML, `hidden` and class names, not CSS.
 * Immutable, no PHPUnit needed.
 */
final readonly class FilterBarNames
{
    /** The languages of the kit. */
    public const LOCALES = ['en', 'es', 'de', 'fr', 'it', 'nl', 'pt'];

    private const NOT_A_FIELD = ['hidden', 'submit', 'button', 'reset', 'image'];

    private const DATE_TYPES = ['date', 'datetime-local', 'month', 'week', 'time'];

    private const KIT_BARS = '//*[self::form[@data-nowo-ui-filters] or contains(concat(" ", normalize-space(@class), " "), " nowo-ui-filter-fields ") or contains(concat(" ", normalize-space(@class), " "), " nowo-ui-filter-sheet__form ")]';

    private const CONTROLS = 'self::details[@data-nowo-ui-filter-choices] or self::input or self::select or self::textarea or contains(concat(" ", normalize-space(@class), " "), " nowo-ui-date-range ")';

    /** Texts that are written as labels: `<label>`, and what a page styles as one. */
    private const LABELS = './/label | .//*[contains(concat(" ", normalize-space(@class), " "), " form-label ") and not(self::label)]';

    /** Last part of a host or a file name, not of a translation key. */
    private const NOT_A_KEY = ['com', 'org', 'net', 'info', 'eu', 'es', 'de', 'fr', 'it', 'nl', 'pt', 'uk', 'io', 'js', 'pdf', 'csv', 'xml', 'json', 'xlsx', 'txt', 'html'];

    /** A company ("Acme.Inc", "Monday.ai") or a well-known file, as a whole; a key starts in lower case. */
    private const NAME = '/^(?:\p{Lu}[\p{L}\p{N}-]*\.(?i:inc|ltd|llc|corp|gmbh|ai)|(?i:readme|changelog|license|contributing)\.md)$/u';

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
     * True when the HTML has a bar of the kit: an element with the class `nowo-ui-filter-fields`, or a filter form.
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
        // a bar in another one (the fields of a form, "More filters") is read with it
        $bars = array_values(array_filter(self::elements($xpath, self::KIT_BARS), static fn (DOMElement $bar): bool => [] === self::elements($xpath, str_replace('//*', 'ancestor::*', self::KIT_BARS), $bar)));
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
            $text = $this->shown($legend, $bar);
            if ('' !== $text) {
                $problems[] = \sprintf('%s: a visible legend above its fields', $text);
            }
        }
        $labels = [];
        foreach ($this->controls($xpath, $bar) as $control) {
            ++$fields;
            $id = self::identity($control);
            $own = $this->labels($xpath, $control);
            $labels = [...$labels, ...$own];
            [$text, $problem] = $this->check($xpath, $bar, $control, $own);
            if (null !== $problem) {
                $problems[] = $id.': '.$problem;
            } elseif ('' !== $text) {
                $shown[FilterWords::normalize($text)][] = [$id, $text];
            }
        }
        foreach (self::elements($xpath, self::LABELS, $bar) as $label) {
            $text = $this->shown($label, $bar);
            if ('' !== $text && !\in_array($label, $labels, true) && !$this->hasClass($label, $this->insideClasses) && !$this->belongsToAnotherField($xpath, $label)) {
                $problems[] = \sprintf('%s: a label of no field shows in the bar', $text);
            }
        }
        foreach ($shown as $same) {
            if (\count($same) > 1) {
                $problems[] = \sprintf('%s: “%s” names %d fields', implode(', ', array_column($same, 0)), $same[0][1], \count($same));
            }
        }

        // a container may hold only buttons or a part of a bar that is empty; a form without fields is a mistake
        return 0 === $fields && ('form' === $bar->nodeName || !$this->hasClass($bar, ['nowo-ui-filter-fields'])) ? ['no filter field found in the bar'] : $problems;
    }

    /**
     * The boxes of a one-line field and the two days of a date range are one field, checked as a whole.
     */
    private function belongsToAnotherField(DOMXPath $xpath, DOMElement $control): bool
    {
        return [] !== self::elements($xpath, 'ancestor::details[@data-nowo-ui-filter-choices] | ancestor::*[contains(concat(" ", normalize-space(@class), " "), " nowo-ui-date-range ")]', $control);
    }

    /**
     * @return list<DOMElement> the controls a person sees in the bar, or in its form from elsewhere in the page
     */
    private function controls(DOMXPath $xpath, DOMElement $bar): array
    {
        $controls = self::elements($xpath, './/*['.self::CONTROLS.']', $bar);
        if ('form' === $bar->nodeName && '' !== $bar->getAttribute('id')) {
            foreach (self::elements($xpath, '//*[@form]['.self::CONTROLS.']') as $control) {
                if ($control->getAttribute('form') === $bar->getAttribute('id') && !\in_array($control, $controls, true)) {
                    $controls[] = $control;
                }
            }
        }

        return array_values(array_filter($controls, fn (DOMElement $control): bool => !\in_array(strtolower($control->getAttribute('type')), self::NOT_A_FIELD, true)
            && !$this->belongsToAnotherField($xpath, $control) && !$this->isHidden($control, $bar)));
    }

    /**
     * @param list<DOMElement> $labels
     *
     * @return array{string, string|null} the text that names the field on screen, and what is wrong with it
     */
    private function check(DOMXPath $xpath, DOMElement $bar, DOMElement $control, array $labels): array
    {
        if ('details' === $control->nodeName) {
            return $this->checkChoices($xpath, $control);
        }
        if ('input' !== $control->nodeName && 'select' !== $control->nodeName && 'textarea' !== $control->nodeName) {
            $name = $control->getAttribute('aria-label');

            return [$name, self::textProblem($name)];
        }
        $type = strtolower($control->getAttribute('type'));
        $visible = '';
        $above = '';
        foreach ($labels as $label) {
            // a heading elsewhere in the page may name a field without standing above it
            $shown = 'label' === $label->nodeName || $this->isIn($label, $bar) ? $this->shown($label, $bar) : '';
            if (\in_array($type, ['checkbox', 'radio'], true) || $this->hasClass($label, $this->insideClasses)) {
                $visible = '' !== $visible ? $visible : $shown;
            } else {
                $above = '' !== $above ? $above : $shown;
            }
        }
        $accessible = $this->accessibleName($xpath, $control);
        if (\in_array($type, ['checkbox', 'radio'], true)) {
            return [$visible, '' === $visible ? 'a check box without its text' : self::keyProblem($visible) ?? self::keyProblem($accessible)];
        }
        if ('' !== $above) {
            return [$above, \sprintf('its label “%s” shows above the field', $above)];
        }
        $text = '' !== $visible ? $visible : $this->shownAtRest($control, $type);

        return [$text, match (true) {
            '' === $text => \in_array($type, self::DATE_TYPES, true) ? 'a date without its name inside' : ('select' === $control->nodeName ? 'a select that always has a value needs its name inside' : 'nothing inside says what it filters'),
            null !== self::textProblem($text) => self::textProblem($text),
            '' === $visible && 'select' !== $control->nodeName && self::isExample($text) => \sprintf('its placeholder is an example, not its name: “%s”', $text),
            '' === $accessible => 'no accessible name (label, aria-label or aria-labelledby)',
            null !== self::keyProblem($accessible) => self::keyProblem($accessible),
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
        $name = self::elements($xpath, './summary/span', $details)[0] ?? null;
        $visible = $name instanceof DOMElement ? trim($this->text($name, true), ' :') : '';
        $text = '' !== $visible ? $visible : trim($details->getAttribute('data-nowo-ui-filter-choices-any'));
        $problem = self::textProblem($text)
            ?? self::keyProblem($summary instanceof DOMElement ? $this->text($summary, false) : '')
            ?? self::keyProblem($details->getAttribute('data-nowo-ui-filter-choices-several'));
        foreach (self::elements($xpath, './/*[@aria-label]', $details) as $labelled) {
            $problem ??= self::keyProblem($labelled->getAttribute('aria-label'));
        }
        foreach (self::elements($xpath, './/label', $details) as $label) {
            $problem ??= '' === $this->text($label, true) ? 'a check box without its text' : self::keyProblem($this->text($label, true));
        }

        return [$text, $problem];
    }

    /**
     * Every label of a control: around it, `for` it, and the texts of `aria-labelledby`.
     *
     * @return list<DOMElement>
     */
    private function labels(DOMXPath $xpath, DOMElement $control): array
    {
        $labels = [...self::labelledBy($xpath, $control), ...self::elements($xpath, 'ancestor::label', $control)];
        $id = $control->getAttribute('id');
        foreach (self::elements($xpath, '//label[@for]') as $label) {
            if ('' !== $id && $label->getAttribute('for') === $id && !\in_array($label, $labels, true)) {
                $labels[] = $label;
            }
        }

        return $labels;
    }

    /**
     * @return list<DOMElement>
     */
    private static function labelledBy(DOMXPath $xpath, DOMElement $control): array
    {
        $texts = [];
        foreach (preg_split('/\s+/', $control->getAttribute('aria-labelledby'), -1, \PREG_SPLIT_NO_EMPTY) ?: [] as $id) {
            foreach (self::elements($xpath, '//*[@id]') as $element) {
                if ($element->getAttribute('id') === $id) {
                    $texts[] = $element;
                }
            }
        }

        return $texts;
    }

    private function accessibleName(DOMXPath $xpath, DOMElement $control): string
    {
        $texts = static fn (array $elements): string => trim(implode(' ', $elements));
        $labelledBy = self::labelledBy($xpath, $control);
        $name = $texts(array_map(fn (DOMElement $e): string => $this->text($e, false), $labelledBy));
        $name = '' !== $name ? $name : trim($control->getAttribute('aria-label'));

        return '' !== $name ? $name : $texts(array_map(fn (DOMElement $e): string => $this->text($e, false), $this->labels($xpath, $control)));
    }

    /**
     * What a label shows on screen: nothing when it is hidden, or in something hidden.
     */
    private function shown(DOMElement $element, DOMElement $bar): string
    {
        return $this->isHidden($element, $bar) ? '' : $this->text($element, true);
    }

    private function isIn(DOMElement $element, DOMElement $bar): bool
    {
        for ($node = $element; $node instanceof DOMNode; $node = $node->parentNode) {
            if ($node === $bar) {
                return true;
            }
        }

        return false;
    }

    private function isHidden(DOMElement $element, DOMElement $bar): bool
    {
        for ($node = $element; $node instanceof DOMElement && $node !== $bar; $node = $node->parentNode) {
            if ($node->hasAttribute('hidden') || $this->hasClass($node, $this->hiddenClasses)) {
                return true;
            }
        }

        return false;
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
            null !== self::keyProblem($text) => self::keyProblem($text),
            FilterWords::isGeneric($text) => \sprintf('a generic word that names no filter: “%s”', $text),
            default => null,
        };
    }

    /**
     * A translation key as the whole text ("list.filter.q", "ui.any") or as a word of it ("list.filter.q: Number"), but
     * no host, file or abbreviation ("Search example.com").
     */
    private static function keyProblem(string $text): ?string
    {
        $text = trim($text);
        if (1 === preg_match('/^[A-Za-z][A-Za-z0-9_-]*(\.[A-Za-z0-9_-]+)+$/', $text)) {
            $found = [$text];
        } else {
            preg_match_all('/(?<![\p{L}\p{N}@.\/_-])[A-Za-z][A-Za-z0-9_-]{2,}(?:\.[A-Za-z][A-Za-z0-9_-]*)+(?![\p{L}\p{N}@\/_-])/u', $text, $match);
            $found = $match[0];
        }
        foreach ($found as $key) {
            if (!str_starts_with($key, 'www.') && 1 !== preg_match(self::NAME, $key) && !\in_array(strtolower(substr((string) strrchr($key, '.'), 1)), self::NOT_A_KEY, true)) {
                return \sprintf('a raw translation key: “%s”', $key);
            }
        }

        return null;
    }

    /**
     * An address, an amount, a date or its pattern: what to type, not what it filters.
     */
    private static function isExample(string $text): bool
    {
        return str_contains($text, '@')
            || 1 === preg_match('/^(?:\p{Sc}\s*)?[+-]?\p{N}[\p{N}\p{P}\s]*(?:\p{Lu}{3}|\p{Sc})?$/u', $text)
            || 1 === preg_match('/^\p{L}{1,4}(?:[.\/-]\p{L}{2,4}){2}$/u', $text);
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
