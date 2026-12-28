<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Tests\Unit\PageContract;

use InvalidArgumentException;
use Nowo\UiKitBundle\DependencyInjection\Configuration;
use Nowo\UiKitBundle\Theme\Theme;
use Nowo\UiKitBundle\Twig\ThemeExtension;
use Nowo\UiKitBundle\View\Action;
use Nowo\UiKitBundle\View\Column;
use Nowo\UiKitBundle\View\Confirm;
use Nowo\UiKitBundle\View\DashboardPage;
use Nowo\UiKitBundle\View\EmptyState;
use Nowo\UiKitBundle\View\ListPage;
use Nowo\UiKitBundle\View\PageHeader;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;
use Symfony\Component\Config\Definition\Exception\InvalidConfigurationException;
use Symfony\Component\Config\Definition\Processor;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\RequestStack;
use Twig\Environment;

/**
 * CARD-PRIMARY (Beacon D-20261215-10): a page-header action marked `Action::$cardPrimary` is drawn again at the top
 * right of the page's main list card — the list scaffold's table card, the `DashboardPage::$primaryCard` card, a `card`
 * partial given `primary_actions` — when `theme.pages.list.card_primary_action` (or the page's `cardPrimaryAction`) is
 * on. Same instance, `<testid>-card`, one dialog.
 */
final class CardPrimaryActionTest extends TestCase
{
    public function testActionFlagCopiesAndCardAttributes(): void
    {
        $action = new Action('create', 'New project', '/projects/new', attributes: ['data-testid' => 'new-project', 'id' => 'new-project-btn', 'class' => 'x', 'aria-describedby' => 'hint']);
        self::assertFalse($action->cardPrimary);

        $marked = $action->withCardPrimary();
        self::assertTrue($marked->cardPrimary);
        self::assertFalse($marked->withCardPrimary(false)->cardPrimary);
        // every other immutable copy keeps the flag
        self::assertTrue($marked->asIcon()->cardPrimary);
        self::assertTrue($marked->withConfirmScope(3)->cardPrimary);
        self::assertSame('New project', $marked->label);

        self::assertSame([
            'data-testid' => 'new-project-card',
            'id' => 'new-project-btn-card',
            'class' => 'x',
            'aria-describedby' => 'hint',
            'data-nowo-ui-card-primary' => true,
        ], $marked->cardCopyAttributes());
        // the original attributes are untouched
        self::assertSame('new-project', $marked->attributes['data-testid']);

        // boolean, empty and missing ids are left alone
        self::assertSame(['data-testid' => true, 'id' => '', 'data-nowo-ui-card-primary' => true], (new Action(attributes: ['data-testid' => true, 'id' => '']))->cardCopyAttributes());
        self::assertSame(['data-nowo-ui-card-primary' => true], (new Action())->cardCopyAttributes());
        self::assertSame(['data-testid' => '7-card', 'data-nowo-ui-card-primary' => true], (new Action(attributes: ['data-testid' => 7]))->cardCopyAttributes());
    }

    public function testPageModels(): void
    {
        $create = Action::create('/projects/new', 'New project')->withCardPrimary();
        $hidden = (new Action('import', 'Import', '/import', visible: false))->withCardPrimary();
        $export = new Action('export', 'Export', '/export');
        $header = new PageHeader('Projects', actions: [$export, $create, $hidden]);

        self::assertSame([$create], $header->cardPrimaryActions());
        self::assertSame([], (new PageHeader('Projects', actions: [$export]))->cardPrimaryActions());

        $list = new ListPage($header);
        self::assertNull($list->cardPrimaryAction);
        self::assertSame([], $list->cardPrimaryActions());
        self::assertSame([$create], $list->cardPrimaryActions(true));
        self::assertSame([$create], (new ListPage($header, cardPrimaryAction: true))->cardPrimaryActions());
        self::assertSame([], (new ListPage($header, cardPrimaryAction: false))->cardPrimaryActions(true));

        $dashboard = new DashboardPage($header, primaryCard: 'projects');
        self::assertSame([], $dashboard->cardPrimaryActions('projects'));
        self::assertSame([$create], $dashboard->cardPrimaryActions('projects', true));
        self::assertSame([], $dashboard->cardPrimaryActions('stock', true));
        self::assertSame([], $dashboard->cardPrimaryActions(null, true));
        self::assertSame([], (new DashboardPage($header))->cardPrimaryActions('projects', true));
        self::assertSame([$create], (new DashboardPage($header, primaryCard: 'projects', cardPrimaryAction: true))->cardPrimaryActions('projects'));
        self::assertSame([], (new DashboardPage($header, primaryCard: 'projects', cardPrimaryAction: false))->cardPrimaryActions('projects', true));
    }

    /**
     * @return iterable<string, array{string}>
     */
    public static function invalidCardNames(): iterable
    {
        yield 'empty' => [''];
        yield 'space' => ['my card'];
        yield 'quote' => ['a"b'];
        yield 'too long' => [str_repeat('a', 65)];
        yield 'newline' => ["cards\n"];
    }

    #[DataProvider('invalidCardNames')]
    public function testInvalidPrimaryCard(string $name): void
    {
        $this->expectException(InvalidArgumentException::class);
        $this->expectExceptionMessage('Invalid DashboardPage primaryCard');
        new DashboardPage(new PageHeader('D'), primaryCard: $name);
    }

    public function testThemeAndConfiguration(): void
    {
        self::assertFalse((new Theme())->listCardPrimaryAction());
        self::assertTrue((new Theme(pages: ['list' => ['card_primary_action' => true]]))->listCardPrimaryAction());
        self::assertFalse((new Theme(pages: ['list' => ['card_primary_action' => false]]))->listCardPrimaryAction());

        $config = (new Processor())->processConfiguration(new Configuration(), [['theme' => ['pages' => ['list' => ['card_primary_action' => true]]]]]);
        self::assertSame('on', $config['theme']['pages']['list']['card_primary_action']);
        self::assertTrue(Theme::fromConfig('bootstrap5', $config['theme'])->listCardPrimaryAction());
        $config = (new Processor())->processConfiguration(new Configuration(), [[]]);
        self::assertFalse(Theme::fromConfig('bootstrap5', $config['theme'] ?? [])->listCardPrimaryAction());
    }

    public function testThemeRejectsOtherPagesAndNonBooleans(): void
    {
        foreach ([['show' => ['card_primary_action' => true]], ['list' => ['card_primary_action' => 'yes']]] as $pages) {
            try {
                new Theme(pages: $pages);
                self::fail('Expected an exception.');
            } catch (InvalidArgumentException $e) {
                self::assertStringContainsString('card_primary_action: "off", "on" or "never" (or a boolean: true = on, false = off), on the list page type only.', $e->getMessage());
            }
        }
    }

    /**
     * @return iterable<string, array{array<string, mixed>, string}>
     */
    public static function invalidConfigurations(): iterable
    {
        yield 'other page type' => [['theme' => ['pages' => ['dashboard' => ['card_primary_action' => true]]]], 'Invalid nowo_ui_kit.theme.pages.dashboard.card_primary_action: only the list page type takes it.'];
        yield 'bundle page' => [['theme' => ['bundles' => ['NowoXBundle' => ['pages' => ['list' => ['card_primary_action' => true]]]]]], 'Unrecognized option "card_primary_action"'];
        yield 'not a mode' => [['theme' => ['pages' => ['list' => ['card_primary_action' => 'yes']]]], 'The value "yes" is not allowed for path "nowo_ui_kit.theme.pages.list.card_primary_action"'];
    }

    /**
     * @param array<string, mixed> $config
     */
    #[DataProvider('invalidConfigurations')]
    public function testInvalidConfiguration(array $config, string $message): void
    {
        $this->expectException(InvalidConfigurationException::class);
        $this->expectExceptionMessage($message);
        (new Processor())->processConfiguration(new Configuration(), [$config]);
    }

    public function testTwigFunction(): void
    {
        $create = Action::create('/p/new')->withCardPrimary();
        $header = new PageHeader('P', actions: [$create]);
        $off = new ThemeExtension(new Theme());
        $on = new ThemeExtension(new Theme(pages: ['list' => ['card_primary_action' => true]]));

        self::assertSame([], $off->cardPrimaryActions(null));
        self::assertSame([], $on->cardPrimaryActions(null));
        self::assertSame([], $off->cardPrimaryActions($header));
        self::assertSame([$create], $on->cardPrimaryActions($header));
        self::assertSame([], $off->cardPrimaryActions(new ListPage($header)));
        self::assertSame([$create], $on->cardPrimaryActions(new ListPage($header)));
        self::assertSame([$create], $off->cardPrimaryActions(new ListPage($header, cardPrimaryAction: true)));
        self::assertSame([], $on->cardPrimaryActions(new ListPage($header, cardPrimaryAction: false)));
        $dashboard = new DashboardPage($header, primaryCard: 'p');
        self::assertSame([$create], $on->cardPrimaryActions($dashboard, 'p'));
        self::assertSame([], $on->cardPrimaryActions($dashboard, 'q'));
        self::assertSame([], $on->cardPrimaryActions($dashboard));
        self::assertSame([], $off->cardPrimaryActions($dashboard, 'p'));
    }

    public function testListScaffoldDefaultIsUnchanged(): void
    {
        $page = $this->listPage(null);
        $html = PageContractTwig::create()->render('@NowoUiKit/page/list.html.twig', ['page' => $page]);

        self::assertStringNotContainsString('data-nowo-ui-region="card-actions"', $html);
        self::assertStringNotContainsString('new-project-card', $html);
        self::assertSame(1, substr_count($html, 'data-testid="new-project"'));
        // the marked action renders in the header exactly like an unmarked one
        $plain = new ListPage(new PageHeader('Projects', actions: [$this->create(false), new Action('export', 'Export', '/export', attributes: ['data-testid' => 'export'])]), [new Column('name')], [['name' => 'Apollo']]);
        self::assertSame(PageContractTwig::create()->render('@NowoUiKit/page/list.html.twig', ['page' => $plain]), $html);
    }

    public function testListScaffoldDrawsTheCopyAtTheTopOfTheTableCard(): void
    {
        foreach ([[[], true], [['pages' => ['list' => ['card_primary_action' => true]]], null]] as [$theme, $flag]) {
            $html = PageContractTwig::create([], $theme)->render('@NowoUiKit/page/list.html.twig', ['page' => $this->listPage($flag)]);

            $header = $this->between($html, 'data-nowo-ui-region="header"', 'data-nowo-ui-page="list"');
            $card = $this->between($html, 'data-nowo-ui-region="table"', '<table');
            self::assertStringContainsString('data-testid="new-project"', $header);
            self::assertStringNotContainsString('new-project-card', $header);
            self::assertMatchesRegularExpression('#<div class="nowo-ui-list-card__header d-flex flex-wrap justify-content-end gap-2 mb-2" data-nowo-ui-region="card-actions">\s*<div class="nowo-ui-card__toolbar">\s*<button type="button" class="[^"]*nowo-ui-action--create" data-testid="new-project-card" data-nowo-ui-card-primary data-nowo-ui-dialog-open="new-project-dialog" aria-haspopup="dialog" aria-controls="new-project-dialog">#', $card);
            // the export action is not marked: header only
            self::assertStringNotContainsString('export', $card);
            self::assertSame(1, substr_count($html, 'data-testid="export"'));
            // same accessible name (label), same dialog opener
            self::assertSame(2, substr_count($html, '<span class="nowo-ui-action__label">New project</span>'));
            self::assertSame(2, substr_count($html, 'aria-controls="new-project-dialog"'));
            // ZKL-M-1: the row is the first child of the table wrap (the list card), before the <table>
            self::assertMatchesRegularExpression('#<div class="[^"]*" data-nowo-ui-region="table"[^>]*>\s*<div class="nowo-ui-list-card__header#', $html);
            self::assertLessThan(strpos($html, '<table'), strpos($html, 'data-nowo-ui-region="card-actions"'));
        }

        // the page model wins over the host option
        $html = PageContractTwig::create([], ['pages' => ['list' => ['card_primary_action' => true]]])->render('@NowoUiKit/page/list.html.twig', ['page' => $this->listPage(false)]);
        self::assertStringNotContainsString('new-project-card', $html);
    }

    public function testListScaffoldCopyAboveTheEmptyStateAndInTheFilterRowMode(): void
    {
        $page = new ListPage(new PageHeader('Projects', actions: [$this->create()]), [new Column('name')], [], empty: new EmptyState('No projects yet'), cardPrimaryAction: true);
        $html = PageContractTwig::create()->render('@NowoUiKit/page/list.html.twig', ['page' => $page]);
        self::assertStringContainsString('data-testid="new-project-card"', $html);
        self::assertLessThan(strpos($html, 'No projects yet'), strpos($html, 'data-nowo-ui-region="card-actions"'));
        // ZKL-M-2: the empty list has a card element holding the row and the empty state
        self::assertMatchesRegularExpression('#<div class="[^"]*" data-nowo-ui-list-card>\s*<div class="nowo-ui-list-card__header.*No projects yet.*</div>\s*</section>#s', $html);
        self::assertStringNotContainsString('data-nowo-ui-region="table"', $html);
    }

    public function testEmbeddedEmptyStateGetsTheCardAndTheDefaultKeepsNone(): void
    {
        $empty = fn (?bool $embedded, ?bool $copy): string => PageContractTwig::create()->render('@NowoUiKit/page/list.html.twig', ['page' => new ListPage(new PageHeader('Projects', actions: [$this->create()]), [new Column('name')], [], empty: new EmptyState('No projects yet'), cardPrimaryAction: $copy, emptyEmbedded: $embedded)]);

        self::assertStringNotContainsString('data-nowo-ui-list-card', $empty(null, null), 'both off: the 2.84 markup');
        $flat = $empty(true, null);
        self::assertStringContainsString('data-nowo-ui-list-card', $flat);
        self::assertStringNotContainsString('card-actions', $flat);
        self::assertStringContainsString('nowo-ui-empty--embedded', $flat);
    }

    public function testConfirmDialogFallbackWhenTheHeaderDidNotRenderIt(): void
    {
        $action = new Action('archive', 'Archive all', '/archive', method: 'POST', csrfToken: 'tok', confirm: new Confirm('Archive every project?'), attributes: ['data-testid' => 'archive-all'], cardPrimary: true);
        $id = (string) $action->confirmId();
        $twig = PageContractTwig::create();
        $vars = ['primary_actions' => [$action], 'body' => '<p>b</p>'];

        // no header rendered the dialog: the first copy renders it, a second copy of the request does not
        self::assertSame(1, substr_count($this->card($twig, $vars), 'id="'.$id.'"'));
        self::assertSame(0, substr_count($this->card($twig, $vars), 'id="'.$id.'"'));

        // the header (the `action` partial, not external) records its dialog: the copy does not repeat it
        $twig = PageContractTwig::create();
        $header = $twig->render('@NowoUiKit/partials/_action.html.twig', ['action' => $action, 'context' => 'toolbar']);
        self::assertSame(1, substr_count($header, 'id="'.$id.'"'));
        self::assertSame(0, substr_count($this->card($twig, $vars), 'id="'.$id.'"'));
    }

    public function testConfirmDialogTrackingNeedsARequest(): void
    {
        $extension = new ThemeExtension(new Theme());
        self::assertSame('', $extension->confirmDialogMark('a'));
        self::assertFalse($extension->confirmDialogPending('a'), 'no request: the header is assumed to render it');

        $stack = new RequestStack();
        $main = new Request();
        $stack->push($main);
        $tracked = new ThemeExtension(new Theme(), requestStack: $stack);
        self::assertTrue($tracked->confirmDialogPending('a'));
        self::assertFalse($tracked->confirmDialogPending('a'));
        self::assertSame('', $tracked->confirmDialogMark('b'));
        self::assertFalse($tracked->confirmDialogPending('b'));
        self::assertSame(['a' => true, 'b' => true], $main->attributes->get(ThemeExtension::CONFIRM_DIALOG_ATTRIBUTE));
        $main->attributes->set(ThemeExtension::CONFIRM_DIALOG_ATTRIBUTE, 'garbage');
        self::assertTrue($tracked->confirmDialogPending('c'));
    }

    public function testCardActionsHeaderWithoutATitleIsOptIn(): void
    {
        $twig = PageContractTwig::create();
        $other = new Action('export', 'Export', '/export', attributes: ['data-testid' => 'export']);

        self::assertStringNotContainsString('<header', $this->card($twig, ['actions' => [$other], 'body' => '<p>b</p>']));
        self::assertStringNotContainsString('<header', $this->card($twig, ['actions_header' => true, 'body' => '<p>b</p>']), 'nothing to draw');
        $html = $this->card($twig, ['actions' => [$other], 'actions_header' => true, 'body' => '<p>b</p>']);
        self::assertStringContainsString('nowo-ui-card__header--actions-only', $html);
        self::assertStringContainsString('data-testid="export"', $html);
        self::assertStringContainsString('data-tb', $this->card($twig, ['toolbar' => '<i data-tb></i>', 'actions_header' => true]));
    }

    public function testRemoteDialogAndNoJsUrlAreShared(): void
    {
        $action = new Action('create', 'New project', '/projects/new', attributes: ['data-testid' => 'new-project'], dialogId: 'new-project-dialog', cardPrimary: true);
        $page = new ListPage(new PageHeader('Projects', actions: [$action]), [new Column('name')], [['name' => 'Apollo']], cardPrimaryAction: true);
        $html = PageContractTwig::create()->render('@NowoUiKit/page/list.html.twig', ['page' => $page]);

        self::assertSame(2, substr_count($html, 'href="/projects/new"'));
        self::assertSame(2, substr_count($html, 'data-nowo-ui-dialog-src="/projects/new"'));
        self::assertStringContainsString('data-testid="new-project-card" data-nowo-ui-card-primary data-nowo-ui-dialog-open="new-project-dialog"', $html);
    }

    public function testConfirmDialogIsRenderedOnce(): void
    {
        $action = new Action('archive', 'Archive all', '/archive', method: 'POST', csrfToken: 'tok', confirm: new Confirm('Archive every project?'), attributes: ['data-testid' => 'archive-all'], cardPrimary: true);
        $page = new ListPage(new PageHeader('Projects', actions: [$action]), [new Column('name')], [['name' => 'Apollo']], cardPrimaryAction: true);
        $html = PageContractTwig::create()->render('@NowoUiKit/page/list.html.twig', ['page' => $page]);
        $id = (string) $action->confirmId();

        self::assertSame(1, substr_count($html, 'id="'.$id.'"'), 'one confirm dialog');
        self::assertSame(2, substr_count($html, 'data-nowo-confirm-target="'.$id.'"'), 'two toggles to it');
        self::assertStringContainsString('data-testid="archive-all-card"', $html);

        // shared confirm mode: one shared dialog, each copy keeps its own hidden POST form (distinct ids)
        $twig = PageContractTwig::create();
        $twig->addGlobal('nowo_ui_kit_table_confirm', 'shared');
        $html = $twig->render('@NowoUiKit/page/list.html.twig', ['page' => $page]);
        self::assertSame(1, substr_count($html, 'id="nowo-ui-menu-confirm"'));
        $prefix = $id.'-form-'.substr((string) $action->confirmKey(), 0, 10);
        self::assertStringContainsString('id="'.$prefix.'-0"', $html);
        self::assertStringContainsString('id="'.$prefix.'-card"', $html);
        self::assertSame(2, substr_count($html, 'name="_token" value="tok"'));
    }

    public function testPostActionCopyKeepsItsCsrfField(): void
    {
        $action = new Action('create', 'Quick project', '/projects', method: 'POST', csrfToken: 'tok', attributes: ['data-testid' => 'quick'], cardPrimary: true);
        $page = new ListPage(new PageHeader('Projects', actions: [$action]), [new Column('name')], [['name' => 'Apollo']], cardPrimaryAction: true);
        $html = PageContractTwig::create()->render('@NowoUiKit/page/list.html.twig', ['page' => $page]);

        self::assertSame(2, substr_count($html, 'name="_token" value="tok"'));
        self::assertStringContainsString('data-testid="quick-card"', $html);
    }

    public function testHiddenActionIsDrawnNowhere(): void
    {
        $action = $this->create()->withCardPrimary();
        $hidden = new Action('create', 'New project', '/p', attributes: ['data-testid' => 'new-project'], visible: false, cardPrimary: true);
        $page = new ListPage(new PageHeader('Projects', actions: [$hidden]), [new Column('name')], [['name' => 'A']], cardPrimaryAction: true);
        $html = PageContractTwig::create()->render('@NowoUiKit/page/list.html.twig', ['page' => $page]);
        self::assertStringNotContainsString('new-project', $html);
        self::assertStringNotContainsString('card-actions', $html);
        self::assertTrue($action->cardPrimary);
    }

    public function testCardPartial(): void
    {
        $twig = PageContractTwig::create();
        $create = $this->create();
        $other = new Action('export', 'Export', '/export', attributes: ['data-testid' => 'export']);

        // no title, no primary actions: no header (2.84 output, actions ignored as before)
        $html = $this->card($twig, ['actions' => [$other], 'body' => '<p>b</p>']);
        self::assertStringNotContainsString('<header', $html);

        // no title + primary actions: an actions-only header with the copy at the end
        $html = $this->card($twig, ['primary_actions' => [$create], 'body' => '<p>b</p>']);
        self::assertMatchesRegularExpression('#<header class="nowo-ui-card__header [^"]*nowo-ui-card__header--actions-only">\s*<div class="nowo-ui-card__toolbar">\s*<button type="button" class="[^"]*" data-testid="new-project-card" data-nowo-ui-card-primary#', $html);
        self::assertStringNotContainsString('nowo-ui-card__heading', $html);

        // title + actions + toolbar + primary: the copy comes last
        $html = $this->card($twig, ['title' => 'Projects', 'actions' => [$other], 'toolbar' => '<span data-tb></span>', 'primary_actions' => [$create]]);
        self::assertStringNotContainsString('actions-only', $html);
        self::assertLessThan(strpos($html, 'new-project-card'), (int) strpos($html, 'data-tb'));
        self::assertLessThan(strpos($html, 'data-tb'), (int) strpos($html, 'data-testid="export"'));

        // hidden primary actions are dropped before deciding on the header
        $html = $this->card($twig, ['primary_actions' => [new Action('create', 'X', '/x', visible: false, cardPrimary: true)], 'body' => '<p>b</p>']);
        self::assertStringNotContainsString('<header', $html);

        // without the theme extension (fallback paths of the partial)
        $html = $this->card($twig, ['primary_actions' => [$create], 'nowo_ui_theme' => null]);
        self::assertStringContainsString('data-testid="new-project-card"', $html);
    }

    public function testDashboardPrimaryCard(): void
    {
        $child = '{% extends "@NowoUiKit/page/dashboard.html.twig" %}{% block nowo_ui_dashboard_cards %}'
            .'{{ include(nowo_ui_partial("card", page.bundle), {title: "Projects", primary_actions: nowo_ui_card_primary_actions(page, "projects"), attr: {"data-testid": "projects-card"}}, false) }}'
            .'{{ include(nowo_ui_partial("card", page.bundle), {title: "Stock", primary_actions: nowo_ui_card_primary_actions(page, "stock"), attr: {"data-testid": "stock-card"}}, false) }}'
            .'{% endblock %}';
        $page = new DashboardPage(new PageHeader('Home', actions: [$this->create()]), primaryCard: 'projects');

        $html = PageContractTwig::create(['dash.html.twig' => $child])->render('dash.html.twig', ['page' => $page]);
        self::assertStringNotContainsString('new-project-card', $html);

        $html = PageContractTwig::create(['dash.html.twig' => $child], ['pages' => ['list' => ['card_primary_action' => true]]])->render('dash.html.twig', ['page' => $page]);
        $projects = $this->between($html, 'data-testid="projects-card"', 'data-testid="stock-card"');
        self::assertStringContainsString('data-testid="new-project-card"', $projects);
        self::assertSame(1, substr_count($html, 'new-project-card'));
        self::assertSame(1, substr_count($html, 'data-testid="new-project"'));
    }

    private function create(bool $cardPrimary = true): Action
    {
        return new Action('create', 'New project', variant: 'primary', attributes: ['data-testid' => 'new-project'], dialogId: 'new-project-dialog', cardPrimary: $cardPrimary);
    }

    private function listPage(?bool $cardPrimaryAction): ListPage
    {
        return new ListPage(
            new PageHeader('Projects', actions: [$this->create(), new Action('export', 'Export', '/export', attributes: ['data-testid' => 'export'])]),
            [new Column('name')],
            [['name' => 'Apollo']],
            cardPrimaryAction: $cardPrimaryAction,
        );
    }

    /**
     * @param array<string, mixed> $vars
     */
    private function card(Environment $twig, array $vars): string
    {
        return $twig->render('@NowoUiKit/partials/_card.html.twig', $vars);
    }

    private function between(string $html, string $from, string $to): string
    {
        $start = (int) strpos($html, $from);
        $end = strpos($html, $to, $start);

        return substr($html, $start, (false === $end ? \strlen($html) : $end) - $start);
    }
}
