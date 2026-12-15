<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Tests\Unit\HeaderSlot;

use InvalidArgumentException;
use Nowo\UiKitBundle\DependencyInjection\NowoUiKitExtension;
use Nowo\UiKitBundle\HeaderSlot\HeaderActionsProviderInterface;
use Nowo\UiKitBundle\HeaderSlot\HeaderActionsRegistry;
use Nowo\UiKitBundle\Tests\Unit\PageContract\PageContractTwig;
use Nowo\UiKitBundle\Twig\HeaderSlotExtension;
use Nowo\UiKitBundle\View\Action;
use PHPUnit\Framework\TestCase;
use Symfony\Component\DependencyInjection\Argument\TaggedIteratorArgument;
use Symfony\Component\DependencyInjection\ContainerBuilder;
use Symfony\Component\DependencyInjection\ContainerInterface;
use Symfony\Component\DependencyInjection\Reference;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorage;
use Symfony\Component\Security\Core\Authentication\Token\UsernamePasswordToken;
use Symfony\Component\Security\Core\User\InMemoryUser;
use Symfony\Component\Security\Core\User\UserInterface;
use Twig\Environment;

final class HeaderSlotTest extends TestCase
{
    public function testRegistryCollectsEveryProviderInOrderAndPassesTheArguments(): void
    {
        $user = new InMemoryUser('ann', null);
        $seen = [];
        $a = new RecordingProvider($seen, [new Action('custom', 'A', '/a')]);
        $b = new RecordingProvider($seen, [new Action('custom', 'B', '/b'), new Action('custom', 'C', '/c')]);
        $registry = new HeaderActionsRegistry([$a, $b]);

        $actions = $registry->actions('crm_contact', '7', $user);

        self::assertSame(['A', 'B', 'C'], array_map(static fn (Action $x): mixed => $x->label, $actions));
        self::assertSame([['crm_contact', '7', $user], ['crm_contact', '7', $user]], $seen);
        self::assertSame([], (new HeaderActionsRegistry())->actions('task', '1'));
        // no memoisation: a second call asks the providers again
        $registry->actions('task', '2');
        self::assertCount(4, $seen);
    }

    public function testRegistryRejectsAnythingButAction(): void
    {
        $seen = [];
        $registry = new HeaderActionsRegistry([new RecordingProvider($seen, ['<b>x</b>'])]);

        $this->expectException(InvalidArgumentException::class);
        $registry->actions('task', '1');
    }

    public function testExtensionUsesTheCurrentViewerOnEveryCallAndDropsUnsafeHrefs(): void
    {
        $seen = [];
        $provider = new RecordingProvider($seen, [
            new Action('custom', 'Ok', '/ok'),
            new Action('custom', 'Evil', 'javascript:alert(1)'),
            new Action('custom', 'Evil2', '/x', fallbackHref: ' JaVa	Script:alert(1)'),
            new Action('custom', 'Mail', 'mailto:a@example.org'),
            new Action('custom', 'Dialog', dialogId: 'dlg'),
        ]);
        $tokens = new TokenStorage();
        $extension = new HeaderSlotExtension(new HeaderActionsRegistry([$provider]), $tokens);

        self::assertSame('nowo_ui_header_slot_actions', $extension->getFunctions()[0]->getName());
        self::assertSame('nowo_ui_header_slot_filter', $extension->getFunctions()[1]->getName());

        self::assertSame(['Ok', 'Mail', 'Dialog'], array_map(static fn (Action $x): mixed => $x->label, $extension->actions('task', 5)));
        self::assertNull($seen[0][2]);

        $user = new InMemoryUser('bob', null);
        $tokens->setToken(new UsernamePasswordToken($user, 'main', []));
        $extension->actions('task', '5');
        self::assertSame($user, $seen[1][2]);

        // another request in the same worker: the previous viewer is not kept
        $tokens->setToken(null);
        $extension->actions('task', '5');
        self::assertNull($seen[2][2]);

        // without the security component's storage the viewer is anonymous
        (new HeaderSlotExtension(new HeaderActionsRegistry([$provider])))->actions('task', '5');
        self::assertNull($seen[3][2]);
    }

    public function testPartialRendersEscapedActionsAndNothingWithout(): void
    {
        $seen = [];
        $provider = new RecordingProvider($seen, [
            new Action('custom', '<script>alert(1)</script>', '/chat?a=1&b="2"', variant: 'secondary', attributes: ['data-share' => '"><img src=x>']),
            new Action('custom', 'Bad', 'javascript:alert(1)'),
        ]);
        $twig = $this->twig(new HeaderSlotExtension(new HeaderActionsRegistry([$provider])));

        $html = $twig->render('t', ['type' => 'crm_deal', 'id' => 9]);

        self::assertStringContainsString('data-nowo-ui-header-slot data-nowo-ui-header-slot-subject="crm_deal"', $html);
        self::assertStringContainsString('&lt;script&gt;alert(1)&lt;/script&gt;', $html);
        self::assertStringNotContainsString('<script>', $html);
        self::assertStringNotContainsString('<img', $html);
        self::assertStringContainsString('href="/chat?a=1&amp;b=&quot;2&quot;"', $html);
        self::assertStringNotContainsString('javascript:', $html);
        self::assertStringNotContainsString('Bad', $html);
        self::assertSame([['crm_deal', '9', null]], $seen);

        $empty = [];
        $none = $this->twig(new HeaderSlotExtension(new HeaderActionsRegistry([new RecordingProvider($empty, [])])));
        self::assertSame('', trim($none->render('t', ['type' => 'task', 'id' => 1])));
    }

    public function testPartialTakesGivenActionsAttrAndTheEmptyExtraBlock(): void
    {
        $twig = $this->twig(new HeaderSlotExtension(new HeaderActionsRegistry()), [
            'given' => "{% include nowo_ui_partial('header_slot') with {subject_type: 'task', subject_id: '1', slot_actions: [a], slot_attr: {class: 'x', 'data-k': 'v'}} only %}",
            'host' => "{% embed '@NowoUiKitBundle/partials/_header_slot.html.twig' with {subject_type: 'task', subject_id: '1', slot_actions: a is null ? null : [a]} %}{% block nowo_ui_header_slot_extra %}<i>host</i>{% endblock %}{% endembed %}",
        ]);

        $html = $twig->render('given', ['a' => new Action('custom', 'Share', '/s')]);
        self::assertStringContainsString('Share', $html);
        self::assertStringContainsString(' x"', $html);
        self::assertStringContainsString('data-k="v"', $html);
        self::assertStringNotContainsString('<i>host</i>', $html);

        self::assertStringContainsString('<i>host</i>', $twig->render('host', ['a' => new Action('custom', 'Share', '/s')]));
        // the block is not printed without actions
        self::assertSame('', trim($twig->render('host', ['a' => null])));
    }

    public function testOuterContextIsIgnoredAndGivenActionsAreFiltered(): void
    {
        $seen = [];
        $provider = new RecordingProvider($seen, [new Action('custom', 'FromProvider', '/p')]);
        $twig = $this->twig(new HeaderSlotExtension(new HeaderActionsRegistry([$provider])), [
            'leak' => "{% include nowo_ui_partial('header_slot') with {subject_type: 'task', subject_id: '1'} %}",
            'given' => "{% include nowo_ui_partial('header_slot') with {subject_type: 'task', subject_id: '1', slot_actions: given} only %}",
        ]);

        $html = $twig->render('leak', [
            'actions' => [new Action('custom', 'Leaked', 'javascript:alert(1)')],
            'attr' => ['class' => 'leak-class', 'data-leak' => '1'],
            'bundle' => null,
        ]);
        self::assertStringContainsString('FromProvider', $html);
        self::assertStringNotContainsString('Leaked', $html);
        self::assertStringNotContainsString('javascript:', $html);
        self::assertStringNotContainsString('leak-class', $html);
        self::assertStringNotContainsString('data-leak', $html);

        $html = $twig->render('given', ['given' => [new Action('custom', 'Ok', '/ok'), new Action('custom', 'Evil', 'javascript:alert(1)'), new Action('custom', 'Hidden', '/h', visible: false)]]);
        self::assertStringContainsString('Ok', $html);
        self::assertStringNotContainsString('Evil', $html);
        self::assertStringNotContainsString('Hidden', $html);
        self::assertStringNotContainsString('javascript:', $html);

        // nothing visible or safe: no wrapper
        self::assertSame('', trim($twig->render('given', ['given' => [new Action('custom', 'Hidden', '/h', visible: false)]])));
    }

    public function testFilterDropsUnsafeAttributesInvisibleActionsAndNonActions(): void
    {
        $extension = new HeaderSlotExtension(new HeaderActionsRegistry());
        $actions = $extension->filter([
            new Action('custom', 'Ok', '/ok', attributes: ['data-nowo-ui-dialog-src' => '/dialog', 'data-title' => 'JavaScript: the good parts', 'data-n' => 3, 'data-off' => null]),
            new Action('custom', 'FormAction', '/a', attributes: ['formaction' => 'javascript:alert(1)']),
            new Action('custom', 'DialogSrc', '/b', attributes: ['data-nowo-ui-dialog-src' => ' JaVa	script:alert(1)']),
            new Action('custom', 'Nested', '/c', attributes: ['data-next-href-value' => 'data:text/html,x']),
            new Action('custom', 'Style', '/d', attributes: ['style' => 'color:red']),
            new Action('custom', 'Srcdoc', '/e', attributes: ['SRCDOC' => '<b>']),
            new Action('custom', 'Invisible', '/f', visible: false),
        ]);

        self::assertSame(['Ok'], array_map(static fn (Action $x): mixed => $x->label, $actions));

        $this->expectException(InvalidArgumentException::class);
        $extension->filter(['<b>x</b>']);
    }

    public function testServicesAreWired(): void
    {
        $container = new ContainerBuilder();
        (new NowoUiKitExtension())->load([[]], $container);

        $registry = $container->getDefinition('nowo_ui_kit.header_actions_registry');
        self::assertSame(HeaderActionsRegistry::class, $registry->getClass());
        $argument = $registry->getArgument(0);
        self::assertInstanceOf(TaggedIteratorArgument::class, $argument);
        self::assertSame(HeaderActionsProviderInterface::TAG, $argument->getTag());
        self::assertSame('nowo_ui_kit.header_actions_registry', (string) $container->getAlias(HeaderActionsRegistry::class));
        $extension = $container->getDefinition('nowo_ui_kit.header_slot_twig_extension');
        self::assertTrue($extension->hasTag('twig.extension'));
        // the security component is optional: its token storage is a NULL_ON_INVALID reference
        $tokens = $extension->getArgument(1);
        self::assertInstanceOf(Reference::class, $tokens);
        self::assertSame('security.token_storage', (string) $tokens);
        self::assertSame(ContainerInterface::NULL_ON_INVALID_REFERENCE, $tokens->getInvalidBehavior());
        self::assertArrayHasKey(HeaderActionsProviderInterface::class, $container->getAutoconfiguredInstanceof());
    }

    /**
     * @param array<string, string> $templates
     */
    private function twig(HeaderSlotExtension $extension, array $templates = []): Environment
    {
        $twig = PageContractTwig::create($templates + ['t' => "{% include nowo_ui_partial('header_slot') with {subject_type: type, subject_id: id} only %}"]);
        $twig->addExtension($extension);

        return $twig;
    }
}

/**
 * @internal
 */
final class RecordingProvider implements HeaderActionsProviderInterface
{
    /**
     * @param list<array{string, string, UserInterface|null}> $seen
     * @param list<mixed>                                     $actions
     */
    public function __construct(private array &$seen, private readonly array $actions)
    {
    }

    public function actions(string $subjectType, string $subjectId, ?UserInterface $viewer): iterable
    {
        $this->seen[] = [$subjectType, $subjectId, $viewer];

        yield from $this->actions;
    }
}
