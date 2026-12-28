<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Tests\Unit\PageContract;

use Nowo\UiKitBundle\View\EmptyState;
use PHPUnit\Framework\TestCase;

/**
 * 2.94: the media slot of the `empty` partial — `media_template` (+ `media_vars`, rendered without the caller's
 * context) or pre-rendered `media` (caller-trusted, printed raw); `media_template` wins. The media is the first child
 * of the root, in `.nowo-ui-empty__media`, and the root takes `nowo-ui-empty--with-media`; without media the 1.x
 * `message` form is byte-identical.
 */
final class EmptyMediaTest extends TestCase
{
    private const PARTIAL = '@NowoUiKit/partials/_empty.html.twig';

    /** @var array<string, string> */
    private const TEMPLATES = [
        'media/_art.html.twig' => '<svg class="art" aria-hidden="true" data-size="{{ size|default(\'none\') }}" data-leak="{{ secret is defined ? \'yes\' : \'no\' }}"></svg>',
    ];

    public function testLegacyFormWithoutMediaIsUnchanged(): void
    {
        $twig = PageContractTwig::create(self::TEMPLATES);
        self::assertSame(
            '<p class="nowo-ui-empty nowo-ui-muted text-muted" data-nowo-ui-region="empty">Nothing</p>'."\n",
            $twig->render(self::PARTIAL, ['message' => 'Nothing', 'region' => 'empty']),
        );
        // empty media values count as none
        self::assertSame(
            $twig->render(self::PARTIAL, ['message' => 'Nothing']),
            $twig->render(self::PARTIAL, ['message' => 'Nothing', 'media' => '', 'media_template' => null]),
        );
    }

    public function testLegacyFormWithMedia(): void
    {
        $twig = PageContractTwig::create(self::TEMPLATES);
        $html = $twig->render(self::PARTIAL, ['message' => 'Nothing', 'media' => '<img src="/a.svg" alt="" aria-hidden="true">', 'region' => 'empty']);
        self::assertSame(
            '<div class="nowo-ui-empty nowo-ui-muted text-muted nowo-ui-empty--with-media" data-nowo-ui-region="empty"><div class="nowo-ui-empty__media"><img src="/a.svg" alt="" aria-hidden="true"></div><p class="nowo-ui-empty__message">Nothing</p></div>'."\n",
            $html,
        );
        // the default message too
        self::assertStringContainsString('<p class="nowo-ui-empty__message">No items found.</p>', $twig->render(self::PARTIAL, ['media' => '<i></i>']));
    }

    public function testMediaTemplateWinsAndGetsOnlyItsVars(): void
    {
        $twig = PageContractTwig::create(self::TEMPLATES);
        $html = $twig->render(self::PARTIAL, ['message' => 'Nothing', 'media_template' => 'media/_art.html.twig', 'media_vars' => ['size' => 'lg'], 'media' => '<b>raw</b>', 'secret' => 'x']);
        self::assertStringContainsString('<div class="nowo-ui-empty__media"><svg class="art" aria-hidden="true" data-size="lg" data-leak="no"></svg></div>', $html);
        self::assertStringNotContainsString('<b>raw</b>', $html);
        // media_vars default {}
        self::assertStringContainsString('data-size="none"', $twig->render(self::PARTIAL, ['media_template' => 'media/_art.html.twig']));
        // the template output is escaped as usual
        $escaped = PageContractTwig::create(['media/_text.html.twig' => '{{ label }}'])->render(self::PARTIAL, ['media_template' => 'media/_text.html.twig', 'media_vars' => ['label' => '<script>']]);
        self::assertStringContainsString('&lt;script&gt;', $escaped);
    }

    public function testEmptyStateBranch(): void
    {
        $twig = PageContractTwig::create(self::TEMPLATES);
        $plain = $twig->render(self::PARTIAL, ['empty' => new EmptyState('No projects', 'Create one.')]);
        self::assertStringNotContainsString('with-media', $plain);
        self::assertStringNotContainsString('nowo-ui-empty__media', $plain);

        $html = $twig->render(self::PARTIAL, ['empty' => new EmptyState('No projects', 'Create one.', icon: 'folder'), 'media' => '<img alt="">']);
        self::assertMatchesRegularExpression('~<div class="nowo-ui-empty [^"]*nowo-ui-empty--illustrated nowo-ui-empty--with-media"[^>]*><div class="nowo-ui-empty__media"><img alt=""></div><span class="nowo-ui-empty__icon"~', $html);
        self::assertLessThan(strpos($html, 'No projects'), strpos($html, 'nowo-ui-empty__media'));

        // embedded keeps the media inside the flat root
        $embedded = $twig->render(self::PARTIAL, ['empty' => new EmptyState('No projects'), 'embedded' => true, 'media_template' => 'media/_art.html.twig']);
        self::assertMatchesRegularExpression('~<div class="nowo-ui-empty [^"]*nowo-ui-empty--embedded nowo-ui-empty--with-media"[^>]*><div class="nowo-ui-empty__media"><svg~', $embedded);
        $legacyEmbedded = $twig->render(self::PARTIAL, ['message' => 'x', 'embedded' => true, 'media' => '<i></i>']);
        self::assertStringStartsWith('<div class="nowo-ui-empty nowo-ui-muted text-muted nowo-ui-empty--embedded nowo-ui-empty--with-media"><div class="nowo-ui-empty__media"><i></i></div>', $legacyEmbedded);
    }
}
