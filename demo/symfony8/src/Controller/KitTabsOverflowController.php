<?php

declare(strict_types=1);

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

/**
 * UiKit 2.80: tab overflow buttons. Many tabs at both levels with `overflow: 'scroll_buttons'` (text, icon-text and
 * icon tab styles, right-to-left, a narrow column) next to the default wrapping row. The response forbids inline style
 * attributes and handlers (CSP); e2e/tests/tabs-overflow.spec.ts drives this page.
 */
final class KitTabsOverflowController extends AbstractController
{
    private const SECTIONS = ['Overview', 'Board', 'Backlog', 'Sprints', 'Roadmap', 'Files', 'Wiki', 'Time', 'Invoices', 'Members', 'Integrations', 'Settings'];
    private const ICONS = ['home', 'grid', 'rows', 'sort', 'next', 'copy', 'book', 'refresh', 'export', 'share', 'extend', 'config'];

    #[Route('/demo/tabs-overflow', name: 'kit_tabs_overflow')]
    public function __invoke(): Response
    {
        $primary = [];
        foreach (self::SECTIONS as $i => $label) {
            $primary[] = ['label' => $label, 'href' => '#'.strtolower($label), 'current' => 8 === $i, 'icon' => self::ICONS[$i]];
        }
        $secondary = [];
        foreach (['General', 'Access', 'Members', 'Roles', 'Notifications', 'Webhooks', 'API tokens', 'Billing', 'Danger zone', 'Audit log'] as $i => $label) {
            $secondary[] = ['label' => $label, 'href' => '#s-'.$i, 'current' => 0 === $i];
        }

        $response = $this->render('kit/tabs_overflow.html.twig', ['primary' => $primary, 'secondary' => $secondary]);
        $response->headers->set('Content-Security-Policy', "script-src 'self'; style-src-attr 'none'; script-src-attr 'none'");

        return $response;
    }
}
