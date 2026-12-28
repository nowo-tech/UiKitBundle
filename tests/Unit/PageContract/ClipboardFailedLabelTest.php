<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Tests\Unit\PageContract;

use PHPUnit\Framework\TestCase;

/**
 * 2.94: the failed text of the clipboard runtime — the translated `nowo_ui.clipboard.copy_failed` on the `clipboard`
 * <script> (the runtime's default) and on the `code_block` copy button (its own override attribute).
 */
final class ClipboardFailedLabelTest extends TestCase
{
    private const SCRIPTS = "{{ include(nowo_ui_partial('scripts'), {script_names: names}) }}";

    public function testTheClipboardScriptCarriesTheTranslatedFailedText(): void
    {
        $twig = PageContractTwig::create(['t' => self::SCRIPTS]);
        $html = $twig->render('t', ['names' => ['toast', 'clipboard']]);
        self::assertStringContainsString('<script src="/bundles/nowouikit/js/nowo-ui-clipboard.js" defer data-nowo-ui-clipboard-failed-label="Could not copy"></script>', $html);
        self::assertStringContainsString('<script src="/bundles/nowouikit/js/nowo-ui-toast.js" defer></script>', $html);
        self::assertSame(1, substr_count($html, 'data-nowo-ui-clipboard-failed-label'));

        $es = PageContractTwig::create(['t' => self::SCRIPTS], locale: 'es')->render('t', ['names' => ['clipboard']]);
        self::assertStringContainsString('data-nowo-ui-clipboard-failed-label="No se pudo copiar"', $es);
    }

    public function testOtherScriptListsAreUnchanged(): void
    {
        $html = PageContractTwig::create(['t' => self::SCRIPTS])->render('t', ['names' => ['modal', 'toast']]);
        self::assertStringNotContainsString('failed-label', $html);
    }

    public function testTheCodeBlockButtonHasTheFailedText(): void
    {
        $twig = PageContractTwig::create(locale: 'fr');
        $html = $twig->render('@NowoUiKitBundle/partials/_code_block.html.twig', ['code' => 'x = 1', 'code_id' => 'c1']);
        self::assertStringContainsString('data-nowo-ui-clipboard-failed-label="Impossible de copier"', $html);
    }

    public function testEveryLocaleTranslatesTheKey(): void
    {
        foreach (glob(PageContractTwig::root().'/src/Resources/translations/NowoUiKitBundle.*.yaml') ?: [] as $file) {
            $locale = explode('.', basename($file))[1];
            $text = PageContractTwig::create(['t' => "{{ 'nowo_ui.clipboard.copy_failed'|trans({}, 'NowoUiKitBundle') }}"], locale: $locale)->render('t');
            self::assertNotSame('nowo_ui.clipboard.copy_failed', $text, $locale);
            if ('en' !== $locale) {
                self::assertNotSame('Could not copy', $text, $locale);
            }
        }
    }
}
