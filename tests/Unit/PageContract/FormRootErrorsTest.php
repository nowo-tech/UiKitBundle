<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Tests\Unit\PageContract;

use Nowo\UiKitBundle\View\FormPage;
use Nowo\UiKitBundle\View\PageHeader;
use Nowo\UiKitBundle\View\SettingsPage;
use Nowo\UiKitBundle\View\SettingsSection;
use Nowo\UiKitBundle\View\WizardPage;
use Nowo\UiKitBundle\View\WizardStep;
use PHPUnit\Framework\TestCase;
use Symfony\Component\Form\Extension\Core\Type\FormType;
use Symfony\Component\Form\Extension\Core\Type\TextType;
use Symfony\Component\Form\FormError;
use Symfony\Component\Form\FormView;

/**
 * Root form errors (2.81, Beacon request 2/12): form.vars.errors of the root form (addError(), bubbled child errors)
 * render above the fields in the form scaffolds (page/form, section_form, wizard_form), role="alert", the form
 * described by the box, once, escaped; rootErrors: false skips them.
 */
final class FormRootErrorsTest extends TestCase
{
    private const BOX = '#<form name="%s"[^>]* aria-describedby="%s_root_errors"[^>]*>\s*<div id="%s_root_errors" class="nowo-ui-form-errors" role="alert" data-nowo-ui-region="form-errors">#';

    public function testFormPageRendersRootErrorOnceAboveFields(): void
    {
        $html = PageContractTwig::create()->render('@NowoUiKit/page/form.html.twig', ['page' => new FormPage(new PageHeader('Edit'), $this->form('item', ['Saving <failed>']))]);

        self::assertMatchesRegularExpression(\sprintf(self::BOX, 'item', 'item', 'item'), $html);
        self::assertSame(1, substr_count($html, 'Saving &lt;failed&gt;'));
        self::assertStringNotContainsString('Saving <failed>', $html);
        self::assertLessThan(strpos($html, 'name="item[name]"'), strpos($html, 'Saving &lt;failed&gt;'));
        self::assertSame(1, substr_count($html, 'data-nowo-ui-region="form-errors"'));
    }

    public function testNoErrorNoBoxNoAttribute(): void
    {
        $html = PageContractTwig::create()->render('@NowoUiKit/page/form.html.twig', ['page' => new FormPage(new PageHeader('Edit'), $this->form('item'))]);

        self::assertStringNotContainsString('nowo-ui-form-errors', $html);
        self::assertStringNotContainsString('data-nowo-ui-region="form-errors"', $html);
        self::assertStringNotContainsString('aria-describedby', $html);
        self::assertStringContainsString('<form name="item" method="post" class="nowo-ui-form" data-nowo-ui-region="form">', $html);
    }

    public function testBubbledChildErrorIsARootError(): void
    {
        $form = PageContractTwig::forms()->createNamedBuilder('item', FormType::class)
            ->add('name', TextType::class, ['required' => false, 'error_bubbling' => true])
            ->getForm();
        $form->get('name')->addError(new FormError('Name is taken'));
        $html = PageContractTwig::create()->render('@NowoUiKit/page/form.html.twig', ['page' => new FormPage(new PageHeader('Edit'), $form->createView())]);

        self::assertMatchesRegularExpression(\sprintf(self::BOX, 'item', 'item', 'item'), $html);
        self::assertSame(1, substr_count($html, 'Name is taken'));
    }

    public function testUiKitFormThemeAndHostAriaDescribedby(): void
    {
        $twig = PageContractTwig::create();
        $page = new FormPage(new PageHeader('Edit'), $this->form('item', ['A', 'B']), formThemes: ['@NowoUiKit/form/nowo_ui_layout.html.twig'], formAttributes: ['aria-describedby' => 'host-help']);
        $html = $twig->render('@NowoUiKit/page/form.html.twig', ['page' => $page]);

        self::assertStringContainsString('aria-describedby="host-help"', $html);
        self::assertStringNotContainsString('aria-describedby="item_root_errors"', $html);
        self::assertStringContainsString('<ul class="nowo-ui-form-errors__list"><li id="item_error1">A</li><li id="item_error2">B</li></ul>', $html);
        self::assertSame(1, substr_count($html, 'data-nowo-ui-region="form-errors"'));
    }

    public function testHostBodyOverridePrintingErrorsItselfIsNotDuplicated(): void
    {
        $child = "{% extends '@NowoUiKit/page/form.html.twig' %}{% block nowo_ui_form_body %}<div data-own>{{ form_errors(form) }}</div>{% endblock %}";
        $twig = PageContractTwig::create(['child' => $child]);
        $html = $twig->render('child', ['page' => new FormPage(new PageHeader('Edit'), $this->form('item', ['Boom']))]);

        self::assertSame(1, substr_count($html, 'Boom'));
        self::assertStringContainsString('<div data-own>', $html);
    }

    public function testRootErrorsCanBeSkipped(): void
    {
        $html = PageContractTwig::create()->render('@NowoUiKit/page/form.html.twig', ['page' => new FormPage(new PageHeader('Edit'), $this->form('item', ['Boom']), rootErrors: false)]);

        self::assertStringNotContainsString('Boom', $html);
        self::assertStringNotContainsString('data-nowo-ui-region="form-errors"', $html);
        self::assertStringNotContainsString('aria-describedby', $html);
    }

    public function testBodyOnlyModeWithoutForm(): void
    {
        $html = PageContractTwig::create()->render('@NowoUiKit/page/form.html.twig', ['page' => new FormPage(new PageHeader('Edit'), null)]);

        self::assertStringNotContainsString('nowo-ui-form-errors', $html);
    }

    public function testSettingsSection(): void
    {
        $page = new SettingsPage(new PageHeader('Settings'), [
            new SettingsSection('general', 'General', form: $this->form('general', ['Mail down'])),
            new SettingsSection('mail', 'Mail', form: $this->form('mail', ['Hidden']), rootErrors: false),
        ]);
        $html = PageContractTwig::create()->render('@NowoUiKit/page/settings.html.twig', ['page' => $page]);

        self::assertMatchesRegularExpression(\sprintf(self::BOX, 'general', 'general', 'general'), $html);
        self::assertSame(1, substr_count($html, 'Mail down'));
        self::assertStringNotContainsString('Hidden', $html);

        $clean = PageContractTwig::create()->render('@NowoUiKit/page/settings.html.twig', ['page' => new SettingsPage(new PageHeader('Settings'), [new SettingsSection('g', 'G', form: $this->form('g'))])]);
        self::assertStringNotContainsString('data-nowo-ui-region="form-errors"', $clean);
    }

    public function testWizardStep(): void
    {
        $steps = [new WizardStep('a', 'A')];
        $twig = PageContractTwig::create();
        $html = $twig->render('@NowoUiKit/page/wizard.html.twig', ['page' => new WizardPage(new PageHeader('Setup'), $steps, 'a', $this->form('step', ['Bad step']))]);

        self::assertMatchesRegularExpression(\sprintf(self::BOX, 'step', 'step', 'step'), $html);
        self::assertSame(1, substr_count($html, 'Bad step'));

        $off = $twig->render('@NowoUiKit/page/wizard.html.twig', ['page' => new WizardPage(new PageHeader('Setup'), $steps, 'a', $this->form('step', ['Bad step']), rootErrors: false)]);
        self::assertStringNotContainsString('Bad step', $off);

        $clean = $twig->render('@NowoUiKit/page/wizard.html.twig', ['page' => new WizardPage(new PageHeader('Setup'), $steps, 'a', $this->form('step'))]);
        self::assertStringNotContainsString('data-nowo-ui-region="form-errors"', $clean);
    }

    /**
     * @param list<string> $errors
     */
    private function form(string $name, array $errors = []): FormView
    {
        $form = PageContractTwig::forms()->createNamedBuilder($name, FormType::class)->add('name', TextType::class, ['required' => false])->getForm();
        foreach ($errors as $error) {
            $form->addError(new FormError($error));
        }

        return $form->createView();
    }
}
