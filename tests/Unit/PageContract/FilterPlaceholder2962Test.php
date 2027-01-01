<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Tests\Unit\PageContract;

use Nowo\UiKitBundle\View\FilterField;
use Nowo\UiKitBundle\View\Label;
use Nowo\UiKitBundle\View\ListPage;
use Nowo\UiKitBundle\View\PageHeader;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;
use Symfony\Component\DomCrawler\Crawler;
use Symfony\Component\Form\Extension\Core\Type\DateType;
use Symfony\Component\Form\Extension\Core\Type\FormType;
use Symfony\Component\Form\Extension\Core\Type\SearchType;
use Symfony\Component\Form\Extension\Core\Type\TextType;
use Symfony\Component\Form\FormTypeInterface;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Translation\TranslatableMessage;
use Twig\Environment;

/**
 * 2.96.2 (Beacon request #696 a): the placeholder of a search field survives the names inside the fields (`names: inside`)
 * in the list filters and in the filter_bar partial, under a named form (`filters[q]`) and a nameless one (`q`), for
 * every way a host gives it. A field with `attr_translation_parameters` rendered with the names inside failed before
 * (the form theme refused the translatable placeholder); its placeholder and title are now translated exactly once
 * (an ICU message keeps its value once, a translated text that is also a catalogue key is not translated again).
 */
final class FilterPlaceholder2962Test extends TestCase
{
    /**
     * @param class-string<FormTypeInterface> $type
     * @param array<string, mixed>            $options
     * @param list<FilterField>               $fields
     * @param bool                            $insideOnly with labels above a pretranslated page text goes through the
     *                                                    form theme's translation again (2.3 behaviour, unchanged)
     */
    #[DataProvider('placeholders')]
    public function testTheSearchPlaceholderSurvivesEveryMode(string $type, array $options, array $fields, string $expected, bool $insideOnly = false): void
    {
        foreach ($insideOnly ? ['inside'] : ['above', 'inside'] as $names) {
            foreach (['filters', ''] as $formName) {
                foreach (['list', 'bar'] as $where) {
                    if ('bar' === $where && 'above' === $names && !isset($options['attr']['placeholder'])) {
                        continue; // filter_fields of the filter_bar apply with the names inside only (2.96)
                    }
                    $context = $names.' / '.('' === $formName ? 'nameless' : 'named').' / '.$where;
                    $input = (new Crawler($this->render($where, $formName, $names, $type, $options, $fields)))->filter('input[name="'.('' === $formName ? 'q' : 'filters[q]').'"]');
                    self::assertCount(1, $input, $context);
                    self::assertSame($expected, $input->attr('placeholder'), $context);
                    if ('inside' === $names) {
                        self::assertStringContainsString($expected, $input->attr('aria-label') ?? $expected, $context);
                    }
                }
            }
        }
    }

    /**
     * @return iterable<string, array{0: class-string<FormTypeInterface>, 1: array<string, mixed>, 2: list<FilterField>, 3: string, 4?: bool}>
     */
    public static function placeholders(): iterable
    {
        yield 'attr, literal' => [SearchType::class, ['attr' => ['placeholder' => 'Search orders']], [], 'Search orders'];
        yield 'attr, key of the default domain' => [SearchType::class, ['attr' => ['placeholder' => 'search.placeholder']], [], 'Find in messages'];
        yield 'attr, key of the form domain' => [SearchType::class, ['translation_domain' => 'app', 'attr' => ['placeholder' => 'search.placeholder']], [], 'Find orders'];
        yield 'attr, domain false' => [SearchType::class, ['translation_domain' => false, 'attr' => ['placeholder' => 'Search orders']], [], 'Search orders'];
        yield 'attr, translation parameters' => [SearchType::class, ['attr' => ['placeholder' => 'Search %what%'], 'attr_translation_parameters' => ['%what%' => 'orders']], [], 'Search orders'];
        yield 'attr, translatable message' => [SearchType::class, ['attr' => ['placeholder' => new TranslatableMessage('search.placeholder', [], 'app')]], [], 'Find orders'];
        yield 'attr, no label' => [SearchType::class, ['label' => false, 'attr' => ['placeholder' => 'Search orders']], [], 'Search orders'];
        yield 'attr, label and width of the page' => [SearchType::class, ['label' => 'Search', 'translation_domain' => 'app', 'attr' => ['maxlength' => 100, 'placeholder' => 'search.placeholder']], [new FilterField('q', width: 'lg')], 'Find orders'];
        yield 'text field' => [TextType::class, ['attr' => ['placeholder' => 'Search orders']], [], 'Search orders'];
        yield 'attr, ICU message with a value' => [SearchType::class, ['translation_domain' => 'icu', 'attr' => ['placeholder' => 'search.by'], 'attr_translation_parameters' => ['state' => 'open']], [], 'Search by open'];
        yield 'attr, translated text that is a key too' => [SearchType::class, ['translation_domain' => 'app', 'attr' => ['placeholder' => 'search.first'], 'attr_translation_parameters' => ['%x%' => 'y']], [], 'search.second'];
        yield 'page, translated text that is a key too' => [SearchType::class, ['translation_domain' => 'app', 'attr_translation_parameters' => ['%x%' => 'y']], [new FilterField('q', new Label('search.first', 'app'))], 'search.second', true];
        yield 'page, literal' => [SearchType::class, [], [new FilterField('q', 'Search orders')], 'Search orders'];
        yield 'page, label' => [SearchType::class, [], [new FilterField('q', new Label('search.placeholder', 'app'))], 'Find orders'];
        yield 'page, label, domain false' => [SearchType::class, ['translation_domain' => false], [new FilterField('q', new Label('search.placeholder', 'app'))], 'Find orders'];
        yield 'page, label, translation parameters' => [SearchType::class, ['attr_translation_parameters' => ['%x%' => 'y']], [new FilterField('q', new Label('search.placeholder', 'app'))], 'Find orders'];
    }

    public function testTheFieldKeepsTheTranslationParametersOfItsTheme(): void
    {
        $html = $this->render('list', 'filters', 'inside', SearchType::class, ['label' => 'Search', 'attr' => ['placeholder' => 'Number of %what%'], 'attr_translation_parameters' => ['%what%' => 'the order']], []);
        $input = (new Crawler($html))->filter('#filters_q');
        self::assertSame('Number of the order', $input->attr('placeholder'));
        self::assertSame('Search: Number of the order', $input->attr('aria-label'));
    }

    public function testTheTitleIsTranslatedOnceWithTheParametersToo(): void
    {
        $options = ['label' => 'Search', 'translation_domain' => 'icu', 'attr' => ['placeholder' => 'search.by', 'title' => 'search.by'], 'attr_translation_parameters' => ['state' => 'open']];
        foreach (['list', 'bar'] as $where) {
            $input = (new Crawler($this->render($where, 'filters', 'inside', SearchType::class, $options, [])))->filter('#filters_q');
            self::assertSame('Search by open', $input->attr('title'), $where);
            self::assertSame('Search by open', $input->attr('placeholder'), $where);
        }
        // a date (named inside its border) keeps its own title, translated once
        $form = PageContractTwig::forms()->createNamedBuilder('filters', FormType::class, null, ['method' => 'GET'])
            ->add('from', DateType::class, ['required' => false, 'widget' => 'single_text', 'translation_domain' => 'app', 'attr' => ['title' => 'search.first'], 'attr_translation_parameters' => ['%x%' => 'y']])
            ->getForm()->createView();
        $html = $this->twig()->render('@NowoUiKitBundle/page/_list_filters.html.twig', ['page' => new ListPage(new PageHeader('Orders'), filters: $form, filtersNames: 'inside')]);
        self::assertSame('search.second', (new Crawler($html))->filter('#filters_from')->attr('title'));
    }

    /**
     * @param class-string<FormTypeInterface> $type
     * @param array<string, mixed>            $options
     * @param list<FilterField>               $fields
     */
    private function render(string $where, string $formName, string $names, string $type, array $options, array $fields): string
    {
        $form = PageContractTwig::forms()->createNamedBuilder($formName, FormType::class, null, ['method' => 'GET'])->add('q', $type, ['required' => false] + $options)->getForm()->createView();
        $twig = $this->twig();
        if ('list' === $where) {
            return $twig->render('@NowoUiKitBundle/page/_list_filters.html.twig', ['page' => new ListPage(new PageHeader('Orders'), filters: $form, filterFields: $fields, filtersNames: $names)]);
        }
        $barFields = [];
        foreach ($fields as $field) {
            $barFields[$field->name] = ['placeholder' => $field->placeholder];
        }

        return $twig->render('@NowoUiKitBundle/partials/_filter_bar.html.twig', ['form' => $form, 'filter_names' => $names, 'filter_fields' => $barFields]);
    }

    private function twig(): Environment
    {
        $request = Request::create('https://app.example/orders');
        $request->attributes->set('_route', 'orders');
        $request->attributes->set('_route_params', []);

        return PageContractTwig::create([], [], request: $request, messages: [
            'app' => ['search.placeholder' => 'Find orders', 'search.first' => 'search.second', 'search.second' => 'Translated twice'],
            'messages' => ['search.placeholder' => 'Find in messages'],
            'icu+intl-icu' => ['search.by' => 'Search by {state}', 'Search by open' => 'Search by {state} {state}'],
        ]);
    }
}
