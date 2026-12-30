<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Tests\Unit\PageContract;

use InvalidArgumentException;
use Nowo\UiKitBundle\Form\DateRangeType;
use Nowo\UiKitBundle\Test\FilterBarNames;
use Nowo\UiKitBundle\Test\FilterBarNamesAssertions;
use Nowo\UiKitBundle\Theme\ListFiltersOptions;
use Nowo\UiKitBundle\Twig\FilterFieldNaming;
use Nowo\UiKitBundle\View\FilterField;
use Nowo\UiKitBundle\View\FilterWords;
use Nowo\UiKitBundle\View\Label;
use Nowo\UiKitBundle\View\ListPage;
use Nowo\UiKitBundle\View\PageHeader;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;
use Symfony\Component\DomCrawler\Crawler;
use Symfony\Component\Form\Extension\Core\Type\CheckboxType;
use Symfony\Component\Form\Extension\Core\Type\ChoiceType;
use Symfony\Component\Form\Extension\Core\Type\DateType;
use Symfony\Component\Form\Extension\Core\Type\FormType;
use Symfony\Component\Form\Extension\Core\Type\HiddenType;
use Symfony\Component\Form\Extension\Core\Type\RangeType;
use Symfony\Component\Form\Extension\Core\Type\SearchType;
use Symfony\Component\Form\Extension\Core\Type\SubmitType;
use Symfony\Component\Form\Extension\Core\Type\TextType;
use Symfony\Component\Form\FormBuilderInterface;
use Symfony\Component\Form\FormError;
use Symfony\Component\Form\FormView;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Translation\TranslatableMessage;
use Twig\Environment;

/**
 * 2.96 names inside the filter fields (`names: inside`): list_filters, filter_bar, and the partials a page uses on its
 * own bar. The default (`above`) keeps the 2.95 output: the bc-2.29 / bc-2.42 fixture tests pin it.
 */
final class FilterNamesInside296Test extends TestCase
{
    use FilterBarNamesAssertions;

    private const FIELD = '@NowoUiKitBundle/partials/_filter_field.html.twig';

    private const LIST = '@NowoUiKitBundle/page/_list_filters.html.twig';

    private const BAR = '@NowoUiKitBundle/partials/_filter_bar.html.twig';

    public function testTheOptionIsOffByDefaultAndChecked(): void
    {
        self::assertFalse((new ListFiltersOptions())->namesInside());
        self::assertTrue((new ListFiltersOptions())->namesInside('inside'));
        self::assertTrue(ListFiltersOptions::fromConfig(['names' => 'inside'])->namesInside());
        self::assertFalse(ListFiltersOptions::fromConfig(['names' => 'inside'])->namesInside('above'));
        self::assertSame('names "beside" must be above or inside.', ListFiltersOptions::error(['names' => 'beside']));
        $this->expectException(InvalidArgumentException::class);
        $this->expectExceptionMessage('Invalid ListPage filtersNames "beside" (above|inside).');
        new ListPage(new PageHeader('Orders'), filtersNames: 'beside');
    }

    public function testEveryKindOfFieldInAListSaysWhatItFiltersInEveryLanguage(): void
    {
        $this->assertFilterFieldNamesInEveryLocale(fn (string $locale): string => $this->list(self::orders(), self::fields(), locale: $locale));
        // the same page with the labels above fails, so the assertion above means something
        self::assertNotSame([], (new FilterBarNames())->problems($this->list(self::orders(), self::fields(), names: 'above')));
    }

    public function testTheHostOptionTurnsItOnAndAPageWins(): void
    {
        $theme = ['pages' => ['list' => ['filters' => ['names' => 'inside']]]];
        $render = fn (?string $names): string => $this->list(self::orders(), self::fields(), $theme, $names);
        self::assertStringContainsString('nowo-ui-filter-fields', $render(null));
        self::assertStringNotContainsString('nowo-ui-filter-fields', $render('above'));
        self::assertStringNotContainsString('nowo-ui-filter-field', $this->list(self::orders(), self::fields(), names: null));
        self::assertStringContainsString('nowo-ui-filter-fields', $this->twig()->render(self::LIST, ['page' => new ListPage(new PageHeader('Orders'), filters: self::orders(), filtersGrid: 'auto-fill', filtersNames: 'inside')]));
    }

    public function testRowsKeepPeriodsTogetherAndTheActionsWithTheLastField(): void
    {
        $c = new Crawler($this->list(self::orders(), self::fields(), more: ['due_from', 'due_to', 'currency']));
        $form = $c->filter('form[data-nowo-ui-filters].nowo-ui-filter-fields');
        self::assertCount(1, $form);
        $period = $form->filter(':scope > .nowo-ui-filter-period');
        self::assertCount(1, $period);
        self::assertSame(['filters_from', 'filters_to'], $period->filter('input')->extract(['id']));
        // the last field and the actions are one item, the pager first in the actions
        $last = $form->filter(':scope > .nowo-ui-filter-last');
        self::assertCount(1, $last);
        self::assertSame('filters_archived', $last->children()->first()->filter('input')->attr('id'));
        $actions = $last->children()->last();
        self::assertStringContainsString('nowo-ui-filter-bar__actions--pager', (string) $actions->attr('class'));
        self::assertCount(1, $actions->children()->first()->filter('select#filters_per_page'));
        self::assertCount(1, $actions->filter('button[type="submit"]'));
        // the folded fields: same rules, no actions
        $more = $form->filter('details.nowo-ui-filters-more .nowo-ui-filters-more__fields.nowo-ui-filter-fields');
        self::assertSame(['filters_due_from', 'filters_due_to'], $more->filter('.nowo-ui-filter-period input')->extract(['id']));
        self::assertCount(0, $more->filter('.nowo-ui-filter-last'));
        self::assertCount(1, $c->filter('#filters_page'));
        self::assertCount(1, $c->filter('#filters_currency'));
    }

    public function testOnlyFoldedFiltersLeaveTheActionsAlone(): void
    {
        $form = PageContractTwig::forms()->createNamedBuilder('filters', FormType::class, null, ['method' => 'GET'])->add('q', SearchType::class, ['required' => false])->getForm()->createView();
        $c = new Crawler($this->list($form, [], more: ['q']));
        self::assertCount(0, $c->filter('.nowo-ui-filter-last'));
        self::assertCount(1, $c->filter('form > .nowo-ui-filters__actions'));
        self::assertCount(0, $c->filter('script'));
    }

    public function testNamesInTheFields(): void
    {
        $c = new Crawler($this->list(self::orders(), self::fields()));
        // text: the placeholder shows, the accessible name keeps the label and contains the placeholder
        self::assertSame('Number or customer', $c->filter('#filters_q')->attr('placeholder'));
        self::assertSame('Search: Number or customer', $c->filter('#filters_q')->attr('aria-label'));
        self::assertStringContainsString('visually-hidden', (string) $c->filter('label[for="filters_q"]')->attr('class'));
        // text without a placeholder: its label
        self::assertSame('Currency', $c->filter('#filters_currency')->attr('placeholder'));
        self::assertNull($c->filter('#filters_currency')->attr('aria-label'));
        // optional select: its first option
        self::assertSame('Any type', $c->filter('#filters_type option')->first()->text());
        self::assertSame('Type', $c->filter('label[for="filters_type"]')->text());
        // optional select without a text of its own: "Any" alone names nothing, so the name shows
        self::assertSame('nowo-ui-filter-field__name', $c->filter('.nowo-ui-filter-field--named label[for="filters_payment"]')->attr('class'));
        self::assertSame('Any', $c->filter('#filters_payment option')->first()->text());
        // a select that always has a value, a date with a shorter name
        self::assertSame('Sort by', $c->filter('.nowo-ui-filter-field__frame > label[for="filters_sort"]')->text());
        self::assertSame('From', $c->filter('.nowo-ui-filter-field__frame > label[for="filters_from"]')->text());
        // the pager's values name it
        self::assertCount(1, $c->filter('.nowo-ui-filter-field--text label.visually-hidden[for="filters_per_page"]'));
        // several values in one line
        self::assertSame('Any status', $c->filter('details[data-nowo-ui-filter-choices] [data-nowo-ui-filter-choices-value]')->text());
        self::assertSame('Status', $c->filter('.nowo-ui-filter-choices__panel')->attr('aria-label'));
        self::assertCount(3, $c->filter('.nowo-ui-filter-choices__panel input[type="checkbox"][name="filters[status][]"]'));
        self::assertCount(0, $c->filter('.nowo-ui-filter-choices__panel [placeholder]'));
        self::assertCount(1, $c->filter('.nowo-ui-filter-field--check #filters_archived'));
        // no required mark on a filter that always has a value
        self::assertStringNotContainsString('required', (string) $c->filter('label[for="filters_sort"]')->attr('class'));
    }

    /**
     * @param list<string> $status
     */
    #[DataProvider('closedTexts')]
    public function testTheOneLineFieldReadsWhatIsTicked(array $status, string $text): void
    {
        $html = $this->list(self::orders(['status' => $status]), self::fields());
        self::assertSame($text, (new Crawler($html))->filter('[data-nowo-ui-filter-choices-value]')->text());
    }

    /**
     * @return iterable<string, array{list<string>, string}>
     */
    public static function closedTexts(): iterable
    {
        yield 'nothing' => [[], 'Any status'];
        yield 'one' => [['paid'], 'Paid'];
        yield 'several' => [['paid', 'sent'], '2 statuses'];
    }

    public function testTheOneLineFieldWithoutTextsShowsItsNameAndPrintsItsScriptOnce(): void
    {
        $html = $this->list(self::orders(['status' => ['paid', 'sent']]), []);
        $c = new Crawler($html);
        self::assertSame('Status:', $c->filter('.nowo-ui-filter-choices__summary > .nowo-ui-filter-field__name')->text());
        self::assertSame('2 selected', $c->filter('[data-nowo-ui-filter-choices-value]')->text());
        self::assertSame('Any', $c->filter('details[data-nowo-ui-filter-choices]')->attr('data-nowo-ui-filter-choices-any'));
        self::assertSame(['/bundles/nowouikit/js/nowo-ui-filter-choices.js'], $c->filter('script')->extract(['src']));
        self::assertNull($c->filter('script')->attr('nonce'));

        $request = $this->request();
        $request->attributes->set('csp_nonce', 'n0nce');
        $nonce = PageContractTwig::create([], [], request: $request)->render(self::LIST, ['page' => new ListPage(new PageHeader('Orders'), filters: self::orders(), filtersNames: 'inside')]);
        self::assertSame('n0nce', (new Crawler($nonce))->filter('script')->attr('nonce'));
    }

    public function testAnOptionalRadioListIsAOneLineFieldToo(): void
    {
        $field = static fn (?string $value): FormView => self::field(ChoiceType::class, ['label' => 'State', 'required' => false, 'expanded' => true, 'choices' => ['Open' => 'open', 'Closed' => 'closed']], $value);
        self::assertSame('Any state', $this->value($this->render($field(null), ['placeholder' => 'Any state'])));
        self::assertSame('Open', $this->value($this->render($field('open'), ['placeholder' => 'Any state'])));
    }

    public function testThePartialAloneTakesItsOwnTexts(): void
    {
        $html = $this->twig()->render('@NowoUiKitBundle/partials/_filter_choices.html.twig', [
            'field' => self::field(ChoiceType::class, ['label' => 'status', 'required' => false, 'expanded' => true, 'multiple' => true, 'help' => 'Drafts are not listed.', 'choices' => ['Paid' => 'paid']], []),
            'label' => new Label('Status', 'messages'),
            'any' => 'Any status',
            'several' => '%count% statuses',
        ]);
        $c = new Crawler($html);
        self::assertSame('Any status', $c->filter('[data-nowo-ui-filter-choices-value]')->text());
        self::assertSame('Status', $c->filter('[role="group"]')->attr('aria-label'));
        self::assertSame($c->filter('.nowo-ui-filter-choices__panel [id$="_help"]')->attr('id'), $c->filter('[role="group"]')->attr('aria-describedby'));
        self::assertCount(0, $c->filter('script'));
    }

    public function testNamesWithoutALabel(): void
    {
        // the placeholder of a date never shows: it is its name
        $c = new Crawler($this->render(self::field(DateType::class, ['widget' => 'single_text', 'label' => false, 'attr' => ['placeholder' => 'Since']])));
        self::assertSame('Since', $c->filter('.nowo-ui-filter-field__frame > label[for]')->text());
        // an aria-label names it too
        self::assertSame('Until', (new Crawler($this->render(self::field(DateType::class, ['widget' => 'single_text', 'label' => false, 'attr' => ['aria-label' => 'Until']]))))->filter('label')->text());
        $text = new Crawler($this->render(self::field(TextType::class, ['label' => false, 'attr' => ['placeholder' => 'Customer']])));
        self::assertSame('Customer', $text->filter('input')->attr('aria-label'));
        self::assertCount(0, $text->filter('label'));
        self::assertSame('Issued by', (new Crawler($this->render(self::field(TextType::class, ['label' => false], name: 'issuedBy'))))->filter('input')->attr('aria-label'));
        $select = new Crawler($this->render(self::field(ChoiceType::class, ['label' => false, 'required' => false, 'placeholder' => 'Any person', 'choices' => ['Ada' => 'ada']])));
        self::assertSame('Any person', $select->filter('select')->attr('aria-label'));
        $period = new Crawler($this->render(self::field(ChoiceType::class, ['label' => false, 'choices' => ['Last 7 days' => '7', 'Last 30 days' => '30']], name: 'period')));
        self::assertSame('Period', $period->filter('select')->attr('aria-label'));
    }

    public function testLabelsAreTranslatedOnceWithTheirOwnRules(): void
    {
        $name = fn (array $options): string => (new Crawler($this->render(self::field(DateType::class, ['widget' => 'single_text'] + $options, name: 'issued_from'))))->filter('label')->text();
        self::assertSame('Issued from', $name([]));
        self::assertSame('filter.issued_from', $name(['label_format' => 'filter.%name%']));
        self::assertSame('From the shop', $name(['label' => 'issued', 'label_translation_parameters' => ['%where%' => 'the shop'], 'translation_domain' => 'app']));
        self::assertSame('From %where%', $name(['label' => 'From %where%', 'translation_domain' => false]));
        self::assertSame('From here', $name(['label' => new TranslatableMessage('issued', ['%where%' => 'here'], 'app')]));
        // without a translator the texts print as they are
        $naming = new FilterFieldNaming();
        self::assertSame('Issued', $naming->describe(self::field(TextType::class, ['label' => 'Issued']))['name']);
        self::assertSame('app.key', $naming->describe(self::field(TextType::class), ['name' => new Label('app.key', 'app')])['name']);
    }

    public function testAnotherAccessibleNameIsKept(): void
    {
        $naming = new FilterFieldNaming();
        self::assertSame('Search the orders', $naming->describe(self::field(TextType::class, ['attr' => ['aria-label' => 'Search the orders', 'placeholder' => 'Search']]))['attr']['aria-label']);
        self::assertSame('Customer name', $naming->describe(self::field(TextType::class, ['label' => 'Customer', 'attr' => ['placeholder' => 'Customer name']]))['attr']['aria-label']);
        self::assertArrayNotHasKey('aria-label', $naming->describe(self::field(TextType::class, ['label' => 'Search', 'attr' => ['placeholder' => 'Search…']]))['attr']);
    }

    public function testNamedFieldsKeepTheirErrorsAndTheirHelp(): void
    {
        $form = PageContractTwig::forms()->createNamedBuilder('f', FormType::class, null, ['method' => 'GET'])->add('from', DateType::class, ['widget' => 'single_text', 'help' => 'Issue date.'])->getForm();
        $form->get('from')->addError(new FormError('Not a date.'));
        $c = new Crawler($this->render($form->createView()->children['from']));
        self::assertSame('f_from_help f_from_errors', $c->filter('input')->attr('aria-describedby'));
        self::assertSame('true', $c->filter('input')->attr('aria-invalid'));
        self::assertSame('Not a date.', $c->filter('.nowo-ui-filter-field__frame + #f_from_errors')->text());
        self::assertCount(1, $c->filter('#f_from_help'));
    }

    public function testTheErrorOfEveryKindShowsUnderItsFieldAndDescribesIt(): void
    {
        $form = PageContractTwig::forms()->createNamedBuilder('f', FormType::class, null, ['method' => 'GET'])
            ->add('status', ChoiceType::class, ['expanded' => true, 'multiple' => true, 'help' => 'Drafts are not listed.', 'choices' => ['Paid' => 'paid']])
            ->add('stage', ChoiceType::class, ['expanded' => true, 'multiple' => true, 'choices' => ['Won' => 'won']])
            ->add('type', ChoiceType::class, ['required' => false, 'placeholder' => 'Any type', 'choices' => ['Invoice' => 'invoice'], 'attr' => ['aria-describedby' => 'note']])
            ->add('from', DateType::class, ['widget' => 'single_text'])
            ->getForm()->submit(['status' => ['gone', 'paid'], 'stage' => ['gone'], 'type' => 'gone', 'from' => 'x']);
        $c = new Crawler($this->list($form->createView(), [new FilterField('status', 'Any status')]));
        foreach (['status' => 'summary', 'stage' => 'summary', 'type' => 'select', 'from' => 'input'] as $name => $control) {
            $errors = $c->filter('.nowo-ui-filter-field > #f_'.$name.'_errors.nowo-ui-filter-field__errors');
            self::assertCount(1, $errors, $name);
            self::assertNotSame('', trim($errors->text()), $name);
            self::assertCount(0, $c->filter('details #f_'.$name.'_errors'), $name);
            self::assertCount(1, $c->filter($control.'[aria-describedby~="f_'.$name.'_errors"]'), $name);
        }
        self::assertCount(2, $c->filter('details.nowo-ui-filter-choices--invalid'));
        self::assertSame('note f_type_errors', $c->filter('#f_type')->attr('aria-describedby'));
        self::assertSame('f_status_help f_status_errors', $c->filter('#f_status')->closest('[role="group"]')?->attr('aria-describedby'));
        // valid: no trace of it
        $valid = new Crawler($this->list(self::orders(), self::fields()));
        self::assertCount(0, $valid->filter('[id$="_errors"], .nowo-ui-filter-choices--invalid, summary[aria-describedby]'));
    }

    /**
     * A kit's page follows the host: the same fields and the same form in both modes.
     */
    public function testTheSameFieldsServeBothModes(): void
    {
        $with = [new FilterField('from', label: 'Since'), new FilterField('status', several: '%count% statuses')];
        $plain = [new FilterField('from'), new FilterField('status')];
        self::assertSame($this->list(self::orders(), $plain, names: 'above'), $this->list(self::orders(), $with, names: 'above'));
        // a form that hides a label for the bar with labels above still shows it in the border
        $c = new Crawler($this->render(self::field(DateType::class, ['widget' => 'single_text', 'label' => 'From', 'label_attr' => ['class' => 'visually-hidden mine']])));
        self::assertSame('mine nowo-ui-filter-field__name', $c->filter('label')->attr('class'));
    }

    public function testTheDefaultFilterBarIsTheOneOf295ByteForByte(): void
    {
        $form = PageContractTwig::forms()->createNamedBuilder('filters', FormType::class, null, ['method' => 'GET'])
            ->add('q', SearchType::class, ['required' => false])
            ->add('type', ChoiceType::class, ['required' => false, 'choices' => ['Invoice' => 'invoice']])
            ->getForm();
        $html = $this->twig()->render(self::BAR, ['form' => $form->createView(), 'reset_href' => '/orders'])."\n--\n".$this->twig()->render(self::BAR, ['form' => $form->createView(), 'filter_id' => 'fb']);
        self::assertStringEqualsFile(PageContractTwig::root().'/tests/Fixtures/bc-2.95/filter_bar.html', $html);
    }

    public function testFieldsThatNeverShowAPlaceholderDrawTheirName(): void
    {
        foreach ([[RangeType::class, []], [ChoiceType::class, ['multiple' => true, 'choices' => ['A' => 'a']]], [DateType::class, ['widget' => 'choice']]] as [$type, $options]) {
            self::assertCount(1, (new Crawler($this->render(self::field($type, $options))))->filter('.nowo-ui-filter-field--named .nowo-ui-filter-field__name'), $type);
        }
        // the date range names itself with its placeholder
        self::assertSame('text', (new FilterFieldNaming())->describe(self::field(DateRangeType::class, ['placeholder' => 'Any date']))['kind']);
    }

    public function testChoicesWithGroupsAndAnEmptyChoiceOfTheirOwn(): void
    {
        $naming = new FilterFieldNaming();
        self::assertSame('text', $naming->describe(self::field(ChoiceType::class, ['choices' => ['Any priority' => '', 'High' => ['Urgent' => 'u']]]))['kind']);
        self::assertSame('named', $naming->describe(self::field(ChoiceType::class, ['choices' => ['All' => '', 'High' => 'h']]))['kind']);
        self::assertSame('named', $naming->describe(self::field(ChoiceType::class, ['choices' => ['10' => 10, '25' => 25]]))['kind']);
        self::assertSame('named', $naming->describe(self::field(ChoiceType::class, ['choices' => []]))['kind']);
    }

    /**
     * @param list<string>             $names
     * @param list<list<string>>       $expected
     * @param list<string>|null        $only
     * @param array<string, bool|null> $texts    names that are not dates
     */
    #[DataProvider('periods')]
    public function testPeriods(array $names, array $expected, ?array $only = null, array $except = [], array $texts = []): void
    {
        $builder = PageContractTwig::forms()->createNamedBuilder('f', FormType::class);
        foreach ($names as $name) {
            isset($texts[$name]) ? $builder->add($name, TextType::class) : $builder->add($name, DateType::class, ['widget' => 'single_text']);
        }
        $builder->add('page', HiddenType::class)->add('go', SubmitType::class);
        $groups = (new FilterFieldNaming())->groups($builder->getForm()->createView(), $only, $except);
        self::assertSame($expected, array_map(static fn (array $group): array => array_map(static fn (FormView $f): string => (string) $f->vars['name'], $group), $groups));
    }

    /**
     * @return iterable<string, array<int, mixed>>
     */
    public static function periods(): iterable
    {
        yield 'from / to, whatever the order' => [['x', 'to', 'y', 'from'], [['x'], ['from', 'to'], ['y']]];
        yield 'since / until' => [['since', 'until'], [['since', 'until']]];
        yield 'at the end of the name' => [['issued_from', 'due_from', 'issued_to', 'due_to'], [['issued_from', 'issued_to'], ['due_from', 'due_to']]];
        yield 'camel case' => [['issuedStart', 'issuedEnd'], [['issuedStart', 'issuedEnd']]];
        yield 'one alone' => [['issued_from', 'due_to'], [['issued_from'], ['due_to']]];
        yield 'not dates' => [['from', 'to'], [['from'], ['to']], null, [], ['from' => true, 'to' => true]];
        yield 'a chosen order, unknown names skipped' => [['a', 'b', 'c'], [['c'], ['a']], ['c', 'a', 'zz', 'page', 'go']];
        yield 'numeric names' => [['0', '1'], [['0'], ['1']]];
        yield 'left out' => [['a', 'b'], [['b']], null, ['a']];
    }

    public function testTheLastSingleFieldGoesNextToTheActionsInsteadOfAPeriod(): void
    {
        $names = static function (array $fields, bool $actions): array {
            $builder = PageContractTwig::forms()->createNamedBuilder('f', FormType::class);
            foreach ($fields as $name) {
                $builder->add($name, DateType::class, ['widget' => 'single_text']);
            }

            return array_map(static fn (array $group): string => implode('+', array_map(static fn (FormView $f): string => (string) $f->vars['name'], $group)), (new FilterFieldNaming())->groups($builder->getForm()->createView(), actions: $actions));
        };
        self::assertSame(['a', 'from+to', 'b'], $names(['a', 'b', 'from', 'to'], true));
        self::assertSame(['a', 'b', 'from+to'], $names(['a', 'b', 'from', 'to'], false));
        self::assertSame(['from+to', 'a'], $names(['from', 'to', 'a'], true));
        self::assertSame(['from+to'], $names(['from', 'to'], true));
        self::assertSame([], $names([], true));
    }

    public function testFilterBarPartial(): void
    {
        $render = fn (array $options, array $theme = []): string => $this->twig($theme)->render(self::BAR, ['form' => self::orders()] + $options);
        self::assertStringNotContainsString('nowo-ui-filter-field', $render([]));
        $html = $render(['filter_names' => 'inside', 'filter_pager' => 'per_page', 'reset_href' => '/orders', 'filter_fields' => [
            'q' => ['placeholder' => 'Number or customer'],
            'status' => ['placeholder' => 'Any status', 'several' => '%count% statuses'],
            'due_from' => ['label' => 'Due from'],
            'due_to' => ['label' => 'Due to'],
        ]]);
        $this->assertFilterFieldNames($html);
        $c = new Crawler($html);
        self::assertCount(1, $c->filter('.nowo-ui-filter-sheet__fields.nowo-ui-filter-fields > .nowo-ui-filter-last > .nowo-ui-filter-sheet__actions.nowo-ui-filter-bar__actions--pager > .nowo-ui-filter-field #filters_per_page'));
        self::assertCount(1, $c->filter('script[src$="nowo-ui-filter-choices.js"]'));
        // the host option is its default; the bar wins
        $theme = ['pages' => ['list' => ['filters' => ['names' => 'inside']]]];
        self::assertStringContainsString('nowo-ui-filter-fields', $render([], $theme));
        self::assertStringNotContainsString('nowo-ui-filter-field', $render(['filter_names' => 'above', 'filter_pager' => 'per_page'], $theme));
        self::assertStringContainsString('nowo-ui-filter-fields', $render(['filter_names' => 'inside', 'filter_pager' => 'nope']));
    }

    public function testRowAttributesStayEscaped(): void
    {
        $html = $this->list(self::orders(), [new FilterField('from', 'x" onclick="a()', rowClass: 'x" onmouseover="b()', attributes: ['data-x' => '"><b>'])]);
        $c = new Crawler($html);
        self::assertCount(0, $c->filter('[onmouseover], [onclick], b'));
        self::assertSame('"><b>', $c->filter('#filters_from')->attr('data-x'));
    }

    public function testFilterWords(): void
    {
        foreach (['', '—', 'Any', ' - All - ', 'Todos', 'TOUS', 'alle…', 'Choose…', 'Bitte wählen', 'All of them', 'Tous / Toutes', 'Todos/as'] as $generic) {
            self::assertTrue(FilterWords::isGeneric($generic), $generic);
        }
        foreach (['Any status', 'of', '25', 'Select a customer'] as $name) {
            self::assertFalse(FilterWords::isGeneric($name), $name);
        }
        self::assertTrue(FilterWords::isSelfNamed('25 per page'));
        self::assertFalse(FilterWords::isSelfNamed('25'));
        self::assertFalse(FilterWords::isSelfNamed('Newest first'));
    }

    public function testTheKitWordForAnyIsGenericInEveryLanguage(): void
    {
        foreach (FilterBarNames::LOCALES as $locale) {
            $any = PageContractTwig::create([], [], locale: $locale)->createTemplate("{{ 'filters.any'|trans({}, 'NowoUiKitBundle') }}")->render();
            self::assertTrue(FilterWords::isGeneric($any), $locale.' '.$any);
        }
    }

    public function testStylesheets(): void
    {
        foreach (['nowo-ui.unlayered.css', 'nowo-ui.css'] as $file) {
            $css = (string) file_get_contents(PageContractTwig::root().'/src/Resources/public/css/'.$file);
            self::assertMatchesRegularExpression('/\.nowo-ui-filter-sheet__dialog-body [^{]*\.nowo-ui-filter-last \{\s*display: contents;/', $css, $file);
            self::assertMatchesRegularExpression('/\.nowo-ui-filter-choices__panel \{\s*position: static;/', $css, $file);
        }
    }

    /**
     * @param list<FilterField>    $fields
     * @param array<string, mixed> $theme
     * @param list<string>         $more
     */
    private function list(FormView $form, array $fields, array $theme = [], ?string $names = 'inside', array $more = [], string $locale = 'en'): string
    {
        return $this->twig($theme, $locale)->render(self::LIST, ['page' => new ListPage(new PageHeader('Orders'), filters: $form, filtersClearHref: '/orders', filterFields: $fields, filtersMore: $more, filtersNames: $names)]);
    }

    /**
     * @param array<string, mixed> $options
     */
    private function render(FormView $field, array $options = []): string
    {
        return $this->twig()->render(self::FIELD, ['field' => $field, 'options' => $options]);
    }

    private function value(string $html): string
    {
        return (new Crawler($html))->filter('[data-nowo-ui-filter-choices-value]')->text();
    }

    /**
     * @param array<string, mixed> $theme
     */
    private function twig(array $theme = [], string $locale = 'en'): Environment
    {
        return PageContractTwig::create([], $theme, request: $this->request(), locale: $locale, messages: ['app' => ['issued' => 'From %where%']]);
    }

    private function request(): Request
    {
        $request = Request::create('https://app.example/orders');
        $request->attributes->set('_route', 'orders');
        $request->attributes->set('_route_params', []);

        return $request;
    }

    /**
     * @param class-string         $type
     * @param array<string, mixed> $options
     */
    private static function field(string $type, array $options = [], mixed $data = null, string $name = 'x'): FormView
    {
        return PageContractTwig::forms()->createNamedBuilder('f', FormType::class, [$name => $data], ['method' => 'GET'])->add($name, $type, $options)->getForm()->createView()->children[$name];
    }

    /**
     * @return list<FilterField>
     */
    private static function fields(): array
    {
        return [
            new FilterField('q', 'Number or customer'),
            new FilterField('type', 'Any type'),
            new FilterField('status', 'Any status', several: '%count% statuses'),
            new FilterField('due_from', label: 'Due from'),
            new FilterField('due_to', label: 'Due to'),
            new FilterField('per_page', pager: true),
        ];
    }

    /**
     * @param array<string, mixed> $data
     */
    private static function orders(array $data = []): FormView
    {
        $date = static fn (FormBuilderInterface $b, string $name, ?string $label): FormBuilderInterface => $b->add($name, DateType::class, ['required' => false, 'widget' => 'single_text', 'label' => $label]);
        $builder = PageContractTwig::forms()->createNamedBuilder('filters', FormType::class, $data + ['page' => '2'], ['method' => 'GET'])
            ->add('q', SearchType::class, ['required' => false, 'label' => 'Search'])
            ->add('type', ChoiceType::class, ['required' => false, 'choices' => ['Invoice' => 'invoice']])
            ->add('payment', ChoiceType::class, ['required' => false, 'choices' => ['Paid' => 'paid']])
            ->add('status', ChoiceType::class, ['required' => false, 'expanded' => true, 'multiple' => true, 'choices' => ['Draft' => 'draft', 'Sent' => 'sent', 'Paid' => 'paid']]);
        $date($builder, 'from', 'From');
        $date($builder, 'to', 'To');
        $date($builder, 'due_from', null);
        $date($builder, 'due_to', null);

        return $builder
            ->add('currency', TextType::class, ['required' => false])
            ->add('sort', ChoiceType::class, ['label' => 'Sort by', 'choices' => ['Newest first' => 'new', 'Oldest first' => 'old']])
            ->add('archived', CheckboxType::class, ['required' => false, 'label' => 'Archived too'])
            ->add('per_page', ChoiceType::class, ['choices' => ['25 per page' => '25', '50 per page' => '50']])
            ->add('page', HiddenType::class)
            ->getForm()->createView();
    }
}
