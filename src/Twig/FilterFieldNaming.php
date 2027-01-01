<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Twig;

use Nowo\UiKitBundle\View\FilterWords;
use Nowo\UiKitBundle\View\Label;
use Stringable;
use Symfony\Component\Form\ChoiceList\View\ChoiceGroupView;
use Symfony\Component\Form\ChoiceList\View\ChoiceView;
use Symfony\Component\Form\FormView;
use Symfony\Contracts\Translation\TranslatableInterface;
use Symfony\Contracts\Translation\TranslatorInterface;

/**
 * Decides how a filter field shows its name inside itself (2.96, `names: inside`; Twig functions
 * `nowo_ui_filter_field()` and `nowo_ui_filter_groups()` of {@see ThemeExtension}). Reads FormViews, never changes
 * them; immutable, no request state (worker safe).
 *
 * Kinds: `text` (its placeholder or first option names it, the label stays for assistive technology), `named` (the
 * label is drawn inside the border, before the value: dates, selects that always have a value or whose first option is
 * a generic "Any"), `check` (the text beside the box) and `choices` (an expanded choice: the one-line field).
 *
 * @phpstan-type FieldNaming array{kind: string, label: TranslatableText|null, label_class: string, attr: array<string, mixed>, placeholder: TranslatableText|null, name: string, any: string, several: string, value: string, described_by: string, error_id: string, invalid: bool}
 *
 * @internal the partials `_filter_field`, `_filter_rows` and `_filter_choices` are the public API
 */
final readonly class FilterFieldNaming
{
    /** Second field of a period => how the first one of the pair is called. */
    private const PAIRS = ['from' => 'to', 'since' => 'until', 'start' => 'end', 'after' => 'before'];

    private const DATE_TYPES = ['date', 'datetime', 'datetime-local', 'time', 'month', 'week'];

    public function __construct(private ?TranslatorInterface $translator = null)
    {
    }

    /**
     * Everything `partials/_filter_field.html.twig` needs to draw one field.
     *
     * @param array{name?: Label|string|null, placeholder?: Label|string|null, several?: Label|string|null, attr?: array<string, mixed>} $options
     *
     * @return FieldNaming
     */
    public function describe(FormView $field, array $options = []): array
    {
        $vars = $field->vars;
        $prefixes = self::prefixes($field);
        /** @var array<string, mixed> $attr */
        $attr = ($options['attr'] ?? []) + (\is_array($vars['attr'] ?? null) ? $vars['attr'] : []);
        $attr = $this->pretranslated($attr, $vars);
        $given = $this->text($options['placeholder'] ?? null);
        $own = $this->message($attr['placeholder'] ?? null, $vars, 'attr_translation_parameters');
        $name = $this->name($vars, $options['name'] ?? null);
        $hidden = null === $name;
        $name ??= \is_string($attr['aria-label'] ?? null) && '' !== $attr['aria-label'] ? $attr['aria-label'] : ('' !== $given ? $given : $own);
        $name = '' !== $name ? $name : self::humanize($vars);
        $result = [
            'kind' => 'text',
            'label' => $hidden ? null : new TranslatableText($name),
            'label_class' => 'visually-hidden',
            'attr' => $attr,
            'placeholder' => null,
            'name' => $name,
            'any' => '',
            'several' => '',
            'value' => '',
            'described_by' => self::describedBy($vars, $attr),
            'error_id' => (\is_scalar($vars['id'] ?? null) ? (string) $vars['id'] : '').'_errors',
            'invalid' => [] !== self::errors($vars),
        ];
        if ([] !== array_intersect(['checkbox', 'radio'], $prefixes)) {
            return ['kind' => 'check', 'label_class' => ''] + $result;
        }
        if (\in_array('nowo_ui_date_range', $prefixes, true)) {
            // One control for a whole period: its own placeholder names it.
            return $result;
        }
        if (\in_array('choice', $prefixes, true)) {
            return true === ($vars['expanded'] ?? false)
                ? $this->choices($field, $given, $this->text($options['several'] ?? null), $result)
                : $this->select($vars, $given, $hidden, $result);
        }
        if (true === ($vars['compound'] ?? false) || self::isDate($field) || [] !== array_intersect(['color', 'range', 'file'], $prefixes)) {
            return self::named($result);
        }

        return self::textField($result, '' !== $given ? $given : $own, $hidden);
    }

    /**
     * The fields of a bar in drawing order, not yet rendered, hidden fields and buttons left out; the two days of a
     * period (`from` / `to`, `since` / `until`, `start` / `end`, `after` / `before`, alone or as the end of the name:
     * `issued_from` / `issued_to`, `issuedFrom` / `issuedTo`) form one group, so a new line never splits them.
     *
     * @param list<string>|null $only    the fields to draw, in this order; null = every field, in the form's order
     * @param list<string>      $except
     * @param bool              $actions the actions share the line of the last field: a period is too wide for that, so the
     *                                   last single field goes after it (periods alone keep their order)
     *
     * @return list<list<FormView>>
     */
    public function groups(FormView $form, ?array $only = null, array $except = [], bool $actions = false): array
    {
        $fields = [];
        foreach ($only ?? array_map(strval(...), array_keys($form->children)) as $name) {
            $field = $form->children[$name] ?? null;
            if ($field instanceof FormView && !$field->isRendered() && !\in_array($name, $except, true) && [] === array_intersect(['hidden', 'button'], self::prefixes($field))) {
                $fields[$name] = $field;
            }
        }
        $groups = [];
        while ([] !== $fields) {
            $name = array_map(strval(...), array_keys($fields))[0]; // a numeric name is an int key
            $names = [$name];
            foreach (self::PAIRS as $first => $second) {
                $names = self::pair($name, $first, $second, $fields) ?? $names;
            }
            $group = [];
            foreach ($names as $member) {
                $group[] = $fields[$member];
                unset($fields[$member]);
            }
            $groups[] = $group;
        }
        $singles = $actions ? array_keys(array_filter($groups, static fn (array $group): bool => 1 === \count($group))) : [];
        if ([] !== $singles) {
            $last = array_splice($groups, end($singles), 1);
            $groups = [...$groups, ...$last];
        }

        return $groups;
    }

    /**
     * @param array<string, FormView> $fields
     *
     * @return list<string>|null the two names, first day first; null when `$name` is not half of such a pair
     */
    private static function pair(string $name, string $first, string $second, array $fields): ?array
    {
        foreach ([[$first, $second], [$second, $first]] as [$mine, $other]) {
            if (1 !== preg_match('/^(.*[_-])?'.$mine.'$|^(.+)'.ucfirst($mine).'$/D', $name, $match)) {
                continue;
            }
            $partner = isset($match[2]) ? $match[2].ucfirst($other) : ($match[1] ?? '').$other;
            if (isset($fields[$partner]) && self::isDate($fields[$name]) && self::isDate($fields[$partner])) {
                return $mine === $first ? [$name, $partner] : [$partner, $name];
            }
        }

        return null;
    }

    private static function isDate(FormView $field): bool
    {
        return [] !== array_intersect(['date', 'datetime', 'time', 'week'], self::prefixes($field)) || \in_array($field->vars['type'] ?? null, self::DATE_TYPES, true);
    }

    /**
     * @param FieldNaming $result
     *
     * @return FieldNaming
     */
    private static function named(array $result): array
    {
        return ['kind' => 'named', 'label' => new TranslatableText($result['name']), 'label_class' => 'nowo-ui-filter-field__name'] + $result;
    }

    /**
     * 2.96.2: with `attr_translation_parameters`, the `placeholder` and `title` of the field are translated here, once,
     * with those parameters, and handed over as literal texts; the partials render the widget with
     * `attr_translation_parameters: []`, so the form theme prints them as they are and never translates them again.
     * Without parameters the attributes stay as the form gave them.
     *
     * @param array<string, mixed> $attr
     * @param array<string, mixed> $vars
     *
     * @return array<string, mixed>
     */
    private function pretranslated(array $attr, array $vars): array
    {
        if ([] === ($vars['attr_translation_parameters'] ?? [])) {
            return $attr;
        }
        foreach (['placeholder', 'title'] as $key) {
            if (isset($attr[$key]) && false !== $attr[$key] && !$attr[$key] instanceof TranslatableText) {
                $attr[$key] = new TranslatableText($this->message($attr[$key], $vars, 'attr_translation_parameters'));
            }
        }

        return $attr;
    }

    /**
     * A text field shows its placeholder, else its name. The accessible name contains what is shown (WCAG 2.5.3).
     *
     * @param FieldNaming $result
     *
     * @return FieldNaming
     */
    private static function textField(array $result, string $placeholder, bool $withoutLabel): array
    {
        $shown = '' !== $placeholder ? $placeholder : $result['name'];
        $result['attr']['placeholder'] = new TranslatableText($shown);
        if (!isset($result['attr']['aria-label']) && ($withoutLabel || !FilterWords::contains($result['name'], $shown))) {
            $result['attr']['aria-label'] = $withoutLabel || FilterWords::contains($shown, $result['name']) ? $shown : $result['name'].': '.$shown;
        }

        return $result;
    }

    /**
     * @param array<string, mixed> $vars
     * @param FieldNaming          $result
     *
     * @return FieldNaming
     */
    private function select(array $vars, string $given, bool $withoutLabel, array $result): array
    {
        if (true === ($vars['multiple'] ?? false)) {
            return self::named($result);
        }
        $options = $this->optionLabels($vars['choices'] ?? [], $vars) + $this->optionLabels($vars['preferred_choices'] ?? [], $vars);
        $empty = $options[''] ?? null;
        if (null !== ($vars['placeholder'] ?? null)) {
            $empty = '' !== $given ? $given : $this->message($vars['placeholder'], $vars, null);
            $empty = '' !== $empty ? $empty : $this->text(Label::kit('filters.any'));
            $result['placeholder'] = new TranslatableText($empty);
        }
        $selfNamed = [] !== $options && [] === array_filter($options, static fn (string $label): bool => !FilterWords::isSelfNamed($label));
        if (null === $empty ? !$selfNamed : FilterWords::isGeneric($empty)) {
            return self::named($result);
        }
        if ($withoutLabel && !isset($result['attr']['aria-label'])) {
            $result['attr']['aria-label'] = $empty ?? $result['name'];
        }

        return $result;
    }

    /**
     * An expanded choice as a one-line field: its text while closed is the "Any …" text, the only name ticked or how
     * many are.
     *
     * @param FieldNaming $result
     *
     * @return FieldNaming
     */
    private function choices(FormView $field, string $any, string $several, array $result): array
    {
        $ticked = [];
        foreach ($field->children as $box) {
            if (true === ($box->vars['checked'] ?? false) && '' !== ($box->vars['value'] ?? null)) {
                $ticked[] = $this->message($box->vars['label'] ?? null, ['translation_domain' => $field->vars['choice_translation_domain'] ?? null] + $box->vars, 'label_translation_parameters');
            }
        }
        $result['kind'] = 'choices';
        $result['label_class'] = FilterWords::isGeneric($any) ? 'nowo-ui-filter-field__name' : 'visually-hidden';
        $result['any'] = '' !== $any ? $any : $this->text(Label::kit('filters.any'));
        $result['several'] = '' !== $several ? $several : $this->text(Label::kit('filters.several'));
        $result['value'] = match (\count($ticked)) {
            0 => $result['any'],
            1 => $ticked[0],
            default => strtr($result['several'], ['%count%' => (string) \count($ticked)]),
        };

        return $result;
    }

    /**
     * Translated label of every option, keyed by value (groups flattened).
     *
     * @param array<string, mixed> $vars
     *
     * @return array<array-key, string>
     */
    private function optionLabels(mixed $choices, array $vars): array
    {
        $labels = [];
        foreach (is_iterable($choices) ? $choices : [] as $choice) {
            if ($choice instanceof ChoiceGroupView) {
                $labels += $this->optionLabels($choice->choices, $vars);
            } elseif ($choice instanceof ChoiceView) {
                $labels[$choice->value] = $this->message($choice->label, ['translation_domain' => $vars['choice_translation_domain'] ?? null, 'parameters' => $choice->labelTranslationParameters], 'parameters');
            }
        }

        return $labels;
    }

    /**
     * The translated label of a field (what the form theme would print), null when it has none (`label: false`).
     *
     * @param array<string, mixed> $vars
     */
    private function name(array $vars, Label|string|null $given): ?string
    {
        if (null !== $given && '' !== $given) {
            return $this->text($given);
        }
        $label = $vars['label'] ?? null;
        if (false === $label) {
            return null;
        }
        if (null === $label || '' === $label) {
            $format = $vars['label_format'] ?? null;
            $label = \is_string($format) && '' !== $format
                ? strtr($format, ['%name%' => \is_scalar($vars['name'] ?? null) ? (string) $vars['name'] : '', '%id%' => \is_scalar($vars['id'] ?? null) ? (string) $vars['id'] : ''])
                : self::humanize($vars);
        }

        return $this->message($label, $vars, 'label_translation_parameters');
    }

    /**
     * The field's name as Symfony's form theme writes it when it has no label.
     *
     * @param array<string, mixed> $vars
     */
    private static function humanize(array $vars): string
    {
        $name = \is_scalar($vars['name'] ?? null) ? (string) $vars['name'] : '';

        return ucfirst(strtolower(trim((string) preg_replace(['/([A-Z])/', '/[_\s]+/'], ['_$1', ' '], $name))));
    }

    /**
     * A message of the form theme: translated in the field's domain, or printed as given with the domain `false`.
     *
     * @param array<string, mixed> $vars
     */
    private function message(mixed $message, array $vars, ?string $parameters): string
    {
        if ($message instanceof TranslatableInterface && $this->translator instanceof TranslatorInterface) {
            return $message->trans($this->translator);
        }
        $text = \is_scalar($message) || $message instanceof Stringable ? (string) $message : '';
        $domain = $vars['translation_domain'] ?? null;
        if ('' === $text || false === $domain || !$this->translator instanceof TranslatorInterface) {
            return $text;
        }
        $values = null === $parameters ? [] : ($vars[$parameters] ?? []);

        return $this->translator->trans($text, \is_array($values) ? $values : [], \is_string($domain) ? $domain : null);
    }

    private function text(Label|string|null $value): string
    {
        if ($value instanceof Label) {
            return $this->translator?->trans($value->key, $value->params, $value->domain) ?? $value->key;
        }

        return $value ?? '';
    }

    /**
     * What the page already describes the field with, then its help and the errors printed under it.
     *
     * @param array<string, mixed> $vars
     * @param array<string, mixed> $attr
     */
    private static function describedBy(array $vars, array $attr): string
    {
        $id = \is_scalar($vars['id'] ?? null) ? (string) $vars['id'] : '';
        $ids = \is_string($attr['aria-describedby'] ?? null) ? [$attr['aria-describedby']] : [];
        if (!\in_array($vars['help'] ?? null, [null, '', false], true)) {
            $ids[] = $id.'_help';
        }
        if ([] !== self::errors($vars)) {
            $ids[] = $id.'_errors';
        }

        return implode(' ', $ids);
    }

    /**
     * @param array<string, mixed> $vars
     *
     * @return list<mixed>
     */
    private static function errors(array $vars): array
    {
        $errors = $vars['errors'] ?? [];

        return is_iterable($errors) ? array_values([...$errors]) : [];
    }

    /**
     * @return list<string>
     */
    private static function prefixes(FormView $field): array
    {
        $prefixes = $field->vars['block_prefixes'] ?? [];

        return \is_array($prefixes) ? array_values(array_filter($prefixes, is_string(...))) : [];
    }
}
