<?php

declare(strict_types=1);

use Nowo\UiKitBundle\Test\PageContractTestCase;
use Nowo\UiKitBundle\Test\PageFixture;
use Nowo\UiKitBundle\View\Action;
use Nowo\UiKitBundle\View\Column;
use Nowo\UiKitBundle\View\DashboardPage;
use Nowo\UiKitBundle\View\DetailItem;
use Nowo\UiKitBundle\View\DetailSection;
use Nowo\UiKitBundle\View\EmptyState;
use Nowo\UiKitBundle\View\FormPage;
use Nowo\UiKitBundle\View\KpiTile;
use Nowo\UiKitBundle\View\ListPage;
use Nowo\UiKitBundle\View\PageHeader;
use Nowo\UiKitBundle\View\PageStatus;
use Nowo\UiKitBundle\View\Pagination;
use Nowo\UiKitBundle\View\ShowPage;
use Nowo\UiKitBundle\View\Stat;
use Nowo\UiKitBundle\View\Table;
use Symfony\Component\Form\Extension\Core\Type\HiddenType;
use Symfony\Component\Form\Extension\Core\Type\SearchType;
use Symfony\Component\Form\Extension\Core\Type\TextType;
use Symfony\Component\Form\Forms;
use Twig\Loader\FilesystemLoader;

/**
 * The demo's page templates (templates/page_contract) honour the UiKit page contract (REQ-UI-003), exactly as a UI
 * bundle's pages would: scaffold + data blocks, theme slots only, no raw keys.
 */
final class PageContractTest extends PageContractTestCase
{
    public static function pageFixtures(): iterable
    {
        $forms = Forms::createFormFactoryBuilder()->getFormFactory();
        // Literal labels (the demo has no catalogue): translation_domain false, or the strict missing-message rule
        // of the contract test (UiKit 2.3) flags the humanized labels
        $literal = ['translation_domain' => false];
        $order = ['id' => 1042, 'customer' => 'Lucía Fernández', 'email' => 'lucia@example.com', 'total' => '249.90', 'status' => 'paid', 'placed' => '2026-10-16 09:12'];

        yield 'overview' => new PageFixture('page_contract/index.html.twig', [
            'page' => new DashboardPage(new PageHeader('Page contract'), [new KpiTile('Scaffolds', '8')]),
            'cards' => [['title' => 'List', 'scaffold' => 'page/list', 'text' => 'Tables.', 'href' => '/list']],
        ]);
        yield 'dashboard' => new PageFixture('page_contract/dashboard.html.twig', [
            'page' => new DashboardPage(new PageHeader('Dashboard'), [new KpiTile('Revenue', '48,210 €')]),
            'recent' => new Table([new Column('id', '#'), new Column('customer', 'Customer'), new Column('total', 'Total', align: 'end')], [$order]),
            'stock' => [['product' => 'Linen tote bag', 'left' => 3], ['product' => 'Mug', 'left' => 8]],
        ]);
        yield 'orders' => new PageFixture('page_contract/orders/index.html.twig', ['page' => new ListPage(
            new PageHeader('Orders', null, [Action::create('/orders/new', 'New order')]),
            [new Column('id', '#'), new Column('customer', 'Customer'), new Column('placed', 'Placed'), new Column('status', 'Status'), new Column('total', 'Total')],
            [$order],
            $forms->createNamedBuilder('filters', options: ['method' => 'GET'] + $literal)->add('q', SearchType::class, ['required' => false])->getForm()->createView(),
            [Action::view('/orders/1042')],
            new Pagination(1, 5, 1),
        )]);
        yield 'order' => new PageFixture('page_contract/orders/show.html.twig', ['order' => $order, 'page' => new ShowPage(
            new PageHeader('Order #1042', null, [new Action('restore', 'Reopen', '/orders/1042/reopen', method: 'POST', form: $forms->createNamedBuilder('reopen_order')->add('_token', HiddenType::class, ['data' => 'demo-token'])->getForm()->createView())]),
            [new DetailSection('Customer', [new DetailItem('Name', $order['customer'])])],
        )]);
        // 2.21 detail page: status badge, split actions (icon button, primary, "more" menu with a confirm), stats, facts
        yield 'order_detail' => new PageFixture('page_contract/orders/show.html.twig', ['order' => $order, 'page' => new ShowPage(
            new PageHeader('Order #1042', null, [
                Action::edit('/orders/1042/edit')->asIcon(),
                new Action('custom', 'Mark as shipped', '/orders/1042/ship', variant: 'primary'),
                new Action('copy', 'Duplicate order', '/orders/1042/duplicate'),
                Action::delete('/orders/1042', 'demo-token'),
            ], status: new PageStatus('Paid', 'success'), actionsLayout: 'split'),
            [new DetailSection('Shipping', [new DetailItem('Carrier', 'DHL Express')], layout: 'facts')],
            stats: [new Stat('Items', 3)],
        )]);
        yield 'order_edit' => new PageFixture('page_contract/orders/edit.html.twig', ['page' => new FormPage(
            new PageHeader('Edit order #1042'),
            $forms->createNamedBuilder('order', options: $literal)->add('customer', TextType::class)->getForm()->createView(),
        )]);
        // CARD-PRIMARY: the marked header action is drawn again in the list card / the primary dashboard card
        $newProject = new Action('create', 'New project', '/demo/card-primary/new', dialogId: 'new-project-dialog', attributes: ['data-testid' => 'new-project'], cardPrimary: true);
        yield 'card_primary_list' => new PageFixture('kit/card_primary/list.html.twig', ['page' => new ListPage(
            new PageHeader('Projects', actions: [$newProject]),
            [new Column('name', 'Project')],
            [['name' => 'Apollo']],
            cardPrimaryAction: true,
        )]);
        yield 'card_primary_list_empty' => new PageFixture('kit/card_primary/list.html.twig', ['page' => new ListPage(
            new PageHeader('Projects', actions: [$newProject]),
            [new Column('name', 'Project')],
            [],
            empty: new EmptyState('No projects yet'),
            cardPrimaryAction: true,
            emptyEmbedded: true,
        )]);
        yield 'card_primary_dashboard' => new PageFixture('kit/card_primary/dashboard.html.twig', [
            'page' => new DashboardPage(new PageHeader('Workspace', actions: [$newProject]), primaryCard: 'projects', cardPrimaryAction: true),
            'projects_empty' => new EmptyState('No projects yet', 'Create the first project to start planning.'),
        ]);
    }

    protected static function templatePaths(): array
    {
        return [FilesystemLoader::MAIN_NAMESPACE => dirname(__DIR__).'/templates'];
    }

    protected static function strictMissingTranslations(): bool
    {
        return true;
    }
}
