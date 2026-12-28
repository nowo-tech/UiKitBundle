<?php

declare(strict_types=1);

namespace App\Controller;

use Nowo\UiKitBundle\View\Action;
use Nowo\UiKitBundle\View\Column;
use Nowo\UiKitBundle\View\DashboardPage;
use Nowo\UiKitBundle\View\EmptyState;
use Nowo\UiKitBundle\View\ListPage;
use Nowo\UiKitBundle\View\PageHeader;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

/**
 * CARD-PRIMARY demo (Beacon D-20261215-10): the list's "New project" action is a page-header action marked
 * `Action::$cardPrimary`; with the copy on (`ListPage` / `DashboardPage::$cardPrimaryAction`, or the host option
 * `theme.pages.list.card_primary_action`) the same instance is drawn again at the top right of the list card
 * (`<testid>-card`), opening the same remote dialog. Also the empty state inside a card (Beacon UX audit v1.200 #20):
 * `EmptyState` with `embedded` / `ListPage::$emptyEmbedded` drops the panel look the host gives the standalone empty
 * state (bundle exception `DemoCardPrimary`: `empty` painted as a card). e2e/tests/card-primary.spec.ts drives it.
 * 2.93: the host switch takes `off` (default) | `on` | `never`; `never` drops every card copy whatever the page sets.
 */
final class KitCardPrimaryController extends AbstractController
{
    private const BUNDLE = 'DemoCardPrimary';

    private const PROJECTS = [
        ['name' => 'Apollo', 'owner' => 'Lucía Fernández', 'tasks' => 12],
        ['name' => 'Borealis', 'owner' => 'Marco Rossi', 'tasks' => 4],
        ['name' => 'Cassini', 'owner' => 'Emma Schulz', 'tasks' => 27],
    ];

    /**
     * `?empty=1`: no rows; `&embedded=1`: the empty state sits flat inside the list card.
     */
    #[Route('/demo/card-primary', name: 'kit_card_primary')]
    public function list(Request $request): Response
    {
        $empty = $request->query->getBoolean('empty');

        return $this->csp($this->render('kit/card_primary/list.html.twig', ['page' => new ListPage(
            new PageHeader('Projects', 'The list\'s create action sits in the page header and at the top right of the list card.', [
                $this->newProject(),
                new Action('export', 'Export CSV', '#export', icon: 'export', attributes: ['data-testid' => 'export-projects']),
            ]),
            [new Column('name', 'Project'), new Column('owner', 'Owner'), new Column('tasks', 'Open tasks', align: 'end')],
            $empty ? [] : self::PROJECTS,
            empty: new EmptyState('No projects yet', 'Create the first project to start planning.', icon: 'grid'),
            bundle: self::BUNDLE,
            attributes: ['data-testid' => 'card-primary-list'],
            cardPrimaryAction: true,
            emptyEmbedded: $request->query->getBoolean('embedded'),
        )]));
    }

    /**
     * Dashboard: the "Projects" card is `DashboardPage::$primaryCard`; it holds an embedded empty state.
     */
    #[Route('/demo/card-primary/dashboard', name: 'kit_card_primary_dashboard')]
    public function dashboard(): Response
    {
        return $this->csp($this->render('kit/card_primary/dashboard.html.twig', ['page' => new DashboardPage(
            new PageHeader('Workspace', 'The Projects card is the primary card of this dashboard.', [$this->newProject()]),
            bundle: self::BUNDLE,
            attributes: ['data-testid' => 'card-primary-dashboard'],
            primaryCard: 'projects',
            cardPrimaryAction: true,
        ), 'projects_empty' => new EmptyState('No projects yet', 'Create the first project to start planning.', icon: 'grid')]));
    }

    /**
     * The remote dialog body (a text/html fragment for the dialog's fetch) and its no-JS page.
     */
    #[Route('/demo/card-primary/new', name: 'kit_card_primary_new')]
    public function new(Request $request): Response
    {
        $fragment = $request->isXmlHttpRequest();

        return $this->csp($this->render($fragment ? 'kit/card_primary/_new.html.twig' : 'kit/card_primary/new.html.twig'));
    }

    private function newProject(): Action
    {
        // One definition: the header renders it, the list card renders the same instance again (CARD-PRIMARY).
        return new Action(
            'create',
            'New project',
            $this->generateUrl('kit_card_primary_new'),
            dialogId: 'new-project-dialog',
            attributes: ['data-testid' => 'new-project'],
            cardPrimary: true,
        );
    }

    private function csp(Response $response): Response
    {
        $response->headers->set('Content-Security-Policy', "script-src 'self'; style-src-attr 'none'; script-src-attr 'none'");

        return $response;
    }
}
