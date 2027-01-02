<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Tests\Unit\PageContract;

use Nowo\UiKitBundle\Dialog\RemoteDialogResponder;
use Nowo\UiKitBundle\View\FormPage;
use Nowo\UiKitBundle\View\PageHeader;
use PHPUnit\Framework\TestCase;
use Symfony\Component\DomCrawler\Crawler;
use Symfony\Component\Form\Extension\Core\Type\FormType;
use Symfony\Component\Form\Extension\Core\Type\TextType;
use Symfony\Component\Form\FormError;
use Symfony\Component\Form\FormView;
use Symfony\Component\HttpFoundation\Request;

/**
 * 2.97: `@NowoUiKit/layout/form_fragment.html.twig`, a FormPage as the body of the remote form dialog, the `row_attrs`
 * option of `form_actions` and RemoteDialogResponder::conflictStatus().
 */
final class FormFragment297Test extends TestCase
{
    private const TEMPLATE = '@NowoUiKit/layout/form_fragment.html.twig';

    /**
     * @param list<string>         $errors
     * @param array<string, mixed> $options
     */
    private static function form(array $errors = [], array $options = []): FormView
    {
        $form = PageContractTwig::forms()->createNamedBuilder('note', FormType::class, null, $options)->add('title', TextType::class, ['required' => false])->getForm();
        foreach ($errors as $error) {
            $form->addError(new FormError($error));
        }

        return $form->createView();
    }

    /**
     * @param array<string, mixed>  $context
     * @param array<string, mixed>  $theme
     * @param array<string, string> $templates
     */
    private static function render(FormPage $page, array $context = [], array $theme = [], array $templates = [], string $template = self::TEMPLATE): string
    {
        return PageContractTwig::create($templates, $theme)->render($template, ['page' => $page] + $context);
    }

    public function testTheFragmentIsTheFormWithoutTheTitleOfThePage(): void
    {
        $html = self::render(new FormPage(new PageHeader('New note', 'Everyone sees it.'), self::form(), 'Save note', '/notes', attributes: ['data-testid' => 'note'], formAttributes: ['novalidate' => true]));

        self::assertStringNotContainsString('<html', $html);
        self::assertStringNotContainsString('New note', $html, 'the dialog has the title');
        $c = new Crawler($html);
        self::assertCount(1, $c->filter('.nowo-ui-form-page[data-nowo-ui-page="form"][data-testid="note"]'));
        self::assertStringContainsString('Everyone sees it.', $html);
        self::assertCount(1, $c->filter('form[name="note"].nowo-ui-form[data-nowo-ui-region="form"][novalidate]:not([action]):not([aria-describedby]) input[name="note[title]"]'));
        self::assertStringNotContainsString('role="alert"', $html);

        $row = $c->filter('form .nowo-ui-form__actions[data-nowo-ui-dialog-actions]');
        self::assertSame(['Cancel', 'Save note'], $row->filter('button')->each(static fn (Crawler $b): string => trim($b->text())), 'Cancel first, as every dialog row');
        self::assertCount(1, $row->filter('button[type="button"][data-nowo-ui-dialog-close]'), 'the page has a link, the dialog a button that closes it');
        self::assertStringNotContainsString('/notes', $html);
    }

    public function testTheOrderOfTheThemeIsAnOption(): void
    {
        $template = ['t' => "{{ include('".self::TEMPLATE."', {page: page, actions_order: nowo_ui_theme.formActionsOrder()}, false) }}"];
        $html = self::render(new FormPage(new PageHeader('New note'), self::form(), 'Save note'), templates: $template, template: 't');
        self::assertSame(['Save note', 'Cancel'], (new Crawler($html))->filter('[data-nowo-ui-dialog-actions] button')->each(static fn (Crawler $b): string => trim($b->text())));
    }

    public function testRootErrorsDescribeTheFormAndPrintOnce(): void
    {
        $html = self::render(new FormPage(new PageHeader('New note'), self::form(['Limit <reached>'])));
        self::assertMatchesRegularExpression('#<form name="note"[^>]* aria-describedby="note_root_errors"[^>]*>\s*<div id="note_root_errors" class="nowo-ui-form-errors" role="alert"#', $html);
        self::assertSame(1, substr_count($html, 'Limit &lt;reached&gt;'));

        // A block that wraps the fields calls parent() without printing the errors again.
        $child = ['child' => "{% extends '".self::TEMPLATE."' %}{% block nowo_ui_form_fragment_fields %}<div data-own>{{ parent() }}</div>{% endblock %}"];
        $html = self::render(new FormPage(new PageHeader('New note'), self::form(['Boom'])), templates: $child, template: 'child');
        self::assertSame(1, substr_count($html, 'Boom'));
        self::assertStringContainsString('<div data-own>', $html);

        self::assertStringNotContainsString('Boom', self::render(new FormPage(new PageHeader('New note'), self::form(['Boom']), rootErrors: false)));
    }

    public function testABlockedFormSaysWhyAndCanBeClosed(): void
    {
        $page = new FormPage(new PageHeader('New note'), null, 'Save note');
        $html = self::render($page, ['blocked' => 'Plan <full>.']);
        $c = new Crawler($html);
        self::assertCount(0, $c->filter('form'));
        self::assertSame('Plan <full>.', $c->filter('[role="status"].nowo-ui-flash--warning')->text());
        self::assertCount(1, $c->filter('[data-nowo-ui-dialog-actions] button[type="submit"][disabled]'));
        self::assertCount(1, $c->filter('[data-nowo-ui-dialog-actions] button[data-nowo-ui-dialog-close]:not([disabled])'));

        self::assertStringNotContainsString('<button', self::render($page));
    }

    public function testBodyOnlyModeLeavesTheFormToTheBlock(): void
    {
        $html = self::render(new FormPage(new PageHeader('New note'), self::form(), formTag: false));
        self::assertStringNotContainsString('<form', $html);
        self::assertStringNotContainsString('<button', $html);
        self::assertStringContainsString('name="note[title]"', $html);
    }

    public function testTheOldFragmentLayoutDidNotChange(): void
    {
        self::assertSame('<b>x</b>', PageContractTwig::create(['f' => "{% extends '@NowoUiKit/layout/fragment.html.twig' %}{% block body %}<b>x</b>{% endblock %}"])->render('f'));
    }

    public function testRowAttributes(): void
    {
        $twig = PageContractTwig::create();
        $plain = $twig->render('@NowoUiKitBundle/partials/_form_actions.html.twig', ['cancel_href' => '/x']);
        self::assertSame($plain, $twig->render('@NowoUiKitBundle/partials/_form_actions.html.twig', ['cancel_href' => '/x', 'row_attrs' => []]));
        self::assertStringContainsString('<div class="nowo-ui-form__actions d-flex flex-wrap gap-2" data-nowo-ui-form-actions="primary_first">', $plain);
        $row = (new Crawler($twig->render('@NowoUiKitBundle/partials/_form_actions.html.twig', ['cancel_href' => '/x', 'row_attrs' => ['class' => 'mine', 'data-x' => '1', 'data-nowo-ui-form-actions' => 'no']])))->filter('.nowo-ui-form__actions.mine');
        self::assertSame('1', $row->attr('data-x'));
        self::assertSame('primary_first', $row->attr('data-nowo-ui-form-actions'));
    }

    public function testConflictStatus(): void
    {
        $dialog = new RemoteDialogResponder();
        $request = Request::create('/notes/new', 'POST');
        self::assertSame(409, $dialog->conflictStatus($request));
        self::assertSame(422, $dialog->conflictStatus($request, 422));
        $request->headers->set('X-Nowo-Dialog', '1');
        self::assertSame(422, $dialog->conflictStatus($request));
    }

    public function testAFieldCanBeLeftOutOfTheActiveCount(): void
    {
        $form = PageContractTwig::forms()->createNamedBuilder('f', FormType::class, ['q' => 'acme', 'direction' => 'desc'])
            ->add('q', TextType::class)
            ->add('direction', TextType::class, ['attr' => ['data-nowo-ui-filter-uncounted' => true]])
            ->getForm()->createView();
        $macro = "{% import '@NowoUiKitBundle/macros/filter_sheet.html.twig' as s %}{{ s.active_count(form) }}";
        self::assertSame('1', PageContractTwig::create(['m' => $macro])->render('m', ['form' => $form]));
        self::assertStringContainsString('1 active filter', PageContractTwig::create()->render('@NowoUiKitBundle/partials/_filters_collapse.html.twig', ['filter_form' => $form, 'folded' => true]));

        // `false` prints no attribute, so the browser counts the field; so does the server.
        $form['direction']->vars['attr'] = ['data-nowo-ui-filter-uncounted' => false];
        self::assertSame('2', PageContractTwig::create(['m' => $macro])->render('m', ['form' => $form]));
    }
}
