<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Tests\Unit\PageContract;

use InvalidArgumentException;
use Nowo\UiKitBundle\DependencyInjection\Configuration;
use Nowo\UiKitBundle\Theme\Theme;
use Nowo\UiKitBundle\Twig\ThemeExtension;
use Nowo\UiKitBundle\View\Action;
use Nowo\UiKitBundle\View\Column;
use Nowo\UiKitBundle\View\DashboardPage;
use Nowo\UiKitBundle\View\EmptyState;
use Nowo\UiKitBundle\View\ListPage;
use Nowo\UiKitBundle\View\PageHeader;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;
use Symfony\Component\Config\Definition\Processor;

/**
 * CARD-PRIMARY switch (2.93, Beacon TB-3.33 proposal §A): `theme.pages.list.card_primary_action` is `off` (default) |
 * `on` | `never`; true / false stay accepted as on / off. `never` wins over the page and the kit value: no
 * `<testid>-card` anywhere, while the page-header action and the empty-state button stay.
 */
final class CardPrimaryNeverTest extends TestCase
{
    /**
     * @return iterable<string, array{mixed, string|null}>
     */
    public static function configValues(): iterable
    {
        yield 'true alias' => [true, 'on'];
        yield 'false alias' => [false, 'off'];
        yield 'off' => ['off', 'off'];
        yield 'on' => ['on', 'on'];
        yield 'never' => ['never', 'never'];
    }

    #[DataProvider('configValues')]
    public function testConfigurationNormalizesBooleansToModes(mixed $value, string $expected): void
    {
        $config = (new Processor())->processConfiguration(new Configuration(), [['theme' => ['pages' => ['list' => ['card_primary_action' => $value]]]]]);
        self::assertSame($expected, $config['theme']['pages']['list']['card_primary_action']);

        $theme = Theme::fromConfig('bootstrap5', $config['theme']);
        self::assertSame($expected, $theme->listCardPrimaryActionMode());
        self::assertSame('on' === $expected, $theme->listCardPrimaryAction());
        self::assertSame('never' === $expected, $theme->listCardPrimaryActionNever());
    }

    public function testUnsetIsOff(): void
    {
        $config = (new Processor())->processConfiguration(new Configuration(), [['theme' => ['pages' => ['list' => []]]]]);
        self::assertArrayNotHasKey('card_primary_action', $config['theme']['pages']['list']);
        $theme = Theme::fromConfig('bootstrap5', $config['theme']);
        self::assertSame('off', $theme->listCardPrimaryActionMode());
        self::assertSame('off', (new Theme())->listCardPrimaryActionMode());
        self::assertSame(['off', 'on', 'never'], Theme::CARD_PRIMARY_ACTION_MODES);
    }

    /**
     * @return iterable<string, array{mixed, string}>
     */
    public static function themeValues(): iterable
    {
        yield 'true' => [true, 'on'];
        yield 'false' => [false, 'off'];
        yield 'null' => [null, 'off'];
        yield 'off' => ['off', 'off'];
        yield 'on' => ['on', 'on'];
        yield 'never' => ['never', 'never'];
    }

    #[DataProvider('themeValues')]
    public function testThemeAcceptsModesAndBooleans(mixed $value, string $expected): void
    {
        self::assertSame($expected, (new Theme(pages: ['list' => ['card_primary_action' => $value]]))->listCardPrimaryActionMode());
    }

    public function testThemeRejectsNeverOnOtherPageTypes(): void
    {
        $this->expectException(InvalidArgumentException::class);
        $this->expectExceptionMessage('Invalid UiKit theme pages.show.card_primary_action');
        new Theme(pages: ['show' => ['card_primary_action' => 'never']]);
    }

    /**
     * never > page > host default > false, for every subject of nowo_ui_card_primary_actions().
     *
     * @return iterable<string, array{string, bool|null, bool}>
     */
    public static function precedence(): iterable
    {
        foreach (['off' => false, 'on' => true] as $mode => $hostDefault) {
            yield $mode.' / page unset' => [$mode, null, $hostDefault];
            yield $mode.' / page true' => [$mode, true, true];
            yield $mode.' / page false' => [$mode, false, false];
        }
        yield 'never / page unset' => ['never', null, false];
        yield 'never / page true' => ['never', true, false];
        yield 'never / page false' => ['never', false, false];
    }

    #[DataProvider('precedence')]
    public function testPrecedence(string $mode, ?bool $page, bool $copy): void
    {
        $create = Action::create('/p/new')->withCardPrimary();
        $header = new PageHeader('P', actions: [$create]);
        $extension = new ThemeExtension(new Theme(pages: ['list' => ['card_primary_action' => $mode]]));
        $expected = $copy ? [$create] : [];

        self::assertSame($expected, $extension->cardPrimaryActions(new ListPage($header, cardPrimaryAction: $page)));
        self::assertSame($expected, $extension->cardPrimaryActions(new DashboardPage($header, primaryCard: 'p', cardPrimaryAction: $page), 'p'));
        self::assertSame([], $extension->cardPrimaryActions(new DashboardPage($header, primaryCard: 'p', cardPrimaryAction: $page), 'q'));
        // a bare PageHeader follows the host mode only
        self::assertSame('on' === $mode ? [$create] : [], $extension->cardPrimaryActions($header));
        self::assertSame([], $extension->cardPrimaryActions(null));
    }

    public function testListScaffoldUnderNeverKeepsTheHeaderActionOnly(): void
    {
        $twig = PageContractTwig::create([], ['pages' => ['list' => ['card_primary_action' => 'never']]]);
        foreach ([null, true, false] as $flag) {
            $html = $twig->render('@NowoUiKit/page/list.html.twig', ['page' => $this->listPage($flag, [['name' => 'Apollo']])]);
            self::assertSame(1, substr_count($html, 'data-testid="new-project"'), 'the header action stays');
            self::assertStringNotContainsString('new-project-card', $html);
            self::assertStringNotContainsString('data-nowo-ui-region="card-actions"', $html);
        }

        // same markup as the default (copy off) list
        self::assertSame(
            PageContractTwig::create()->render('@NowoUiKit/page/list.html.twig', ['page' => $this->listPage(null, [['name' => 'Apollo']])]),
            $twig->render('@NowoUiKit/page/list.html.twig', ['page' => $this->listPage(true, [['name' => 'Apollo']])]),
        );
    }

    public function testEmptyStateKeepsItsOwnButtonUnderNever(): void
    {
        $empty = new EmptyState('No projects yet', action: new Action('create', 'Create the first project', '/p/new', attributes: ['data-testid' => 'new-project-empty']));
        $page = new ListPage(new PageHeader('Projects', actions: [$this->create()]), [new Column('name')], [], empty: $empty, cardPrimaryAction: true);
        $html = PageContractTwig::create([], ['pages' => ['list' => ['card_primary_action' => 'never']]])->render('@NowoUiKit/page/list.html.twig', ['page' => $page]);

        self::assertStringContainsString('data-testid="new-project-empty"', $html);
        self::assertStringContainsString('data-testid="new-project"', $html);
        self::assertStringNotContainsString('new-project-card', $html);
        self::assertStringNotContainsString('card-actions', $html);
    }

    public function testCardPartialAndDashboardPrimaryCardUnderNever(): void
    {
        $theme = ['pages' => ['list' => ['card_primary_action' => 'never']]];
        $child = '{% extends "@NowoUiKit/page/dashboard.html.twig" %}{% block nowo_ui_dashboard_cards %}'
            .'{{ include(nowo_ui_partial("card", page.bundle), {primary_actions: nowo_ui_card_primary_actions(page, "projects"), body: "<p>b</p>", attr: {"data-testid": "projects-card"}}, false) }}'
            .'{% endblock %}';
        $page = new DashboardPage(new PageHeader('Home', actions: [$this->create()]), primaryCard: 'projects', cardPrimaryAction: true);
        $html = PageContractTwig::create(['dash.html.twig' => $child], $theme)->render('dash.html.twig', ['page' => $page]);
        self::assertSame(1, substr_count($html, 'data-testid="new-project"'));
        self::assertStringNotContainsString('new-project-card', $html);

        // a template that passes the header's actions straight to the card partial: dropped too, no empty header
        $twig = PageContractTwig::create([], $theme);
        $html = $twig->render('@NowoUiKit/partials/_card.html.twig', ['primary_actions' => [$this->create()], 'body' => '<p>b</p>']);
        self::assertStringNotContainsString('new-project-card', $html);
        self::assertStringNotContainsString('<header', $html);
        // the plain card actions are untouched
        $html = $twig->render('@NowoUiKit/partials/_card.html.twig', ['title' => 'T', 'actions' => [new Action('export', 'Export', '/export', attributes: ['data-testid' => 'export'])], 'primary_actions' => [$this->create()]]);
        self::assertStringContainsString('data-testid="export"', $html);
        self::assertStringNotContainsString('new-project-card', $html);
    }

    public function testActionPartialCardCopyRendersNothingUnderNever(): void
    {
        $loop = '{% for action in header.cardPrimaryActions() %}{{ include("@NowoUiKit/partials/_action.html.twig", {action: action, context: "toolbar", card_copy: true}, false) }}{% endfor %}'
            .'{% for action in header.actions %}{{ include("@NowoUiKit/partials/_action.html.twig", {action: action, context: "toolbar"}, false) }}{% endfor %}';
        $header = new PageHeader('Projects', actions: [$this->create()]);

        $html = PageContractTwig::create(['loop.html.twig' => $loop], ['pages' => ['list' => ['card_primary_action' => 'never']]])->render('loop.html.twig', ['header' => $header]);
        self::assertStringNotContainsString('new-project-card', $html);
        self::assertSame(1, substr_count($html, 'data-testid="new-project"'));

        foreach ([[], ['pages' => ['list' => ['card_primary_action' => 'off']]]] as $theme) {
            $html = PageContractTwig::create(['loop.html.twig' => $loop], $theme)->render('loop.html.twig', ['header' => $header]);
            self::assertStringContainsString('data-testid="new-project-card"', $html, 'off: an explicit card copy still renders');
        }

        // without the theme extension global (fallback): the copy renders as before
        $html = PageContractTwig::create(['loop.html.twig' => $loop])->render('loop.html.twig', ['header' => $header, 'nowo_ui_theme' => null]);
        self::assertStringContainsString('data-testid="new-project-card"', $html);
    }

    private function create(): Action
    {
        return new Action('create', 'New project', variant: 'primary', attributes: ['data-testid' => 'new-project'], dialogId: 'new-project-dialog', cardPrimary: true);
    }

    /**
     * @param list<array<string, mixed>> $rows
     */
    private function listPage(?bool $cardPrimaryAction, array $rows): ListPage
    {
        return new ListPage(new PageHeader('Projects', actions: [$this->create()]), [new Column('name')], $rows, cardPrimaryAction: $cardPrimaryAction);
    }
}
