<?php

declare(strict_types=1);

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

/**
 * UiKit 2.89: the tree's lazy children (JSON nodes with the server keys), per-node drag and drop rules (boards drop into
 * folders or spaces, never between spaces) and the load error row. Spaces load their children from
 * /demo/tree-lazy/children/{id}; `broken` answers 404, `invalid` a body that is not an array. The response forbids inline
 * style attributes and handlers (CSP); e2e/tests/tree-lazy.spec.ts drives this page.
 */
final class KitTreeLazyController extends AbstractController
{
    #[Route('/demo/tree-lazy', name: 'kit_tree_lazy')]
    public function page(): Response
    {
        $space = fn (string $id, string $label): array => [
            'id' => $id,
            'label' => $label,
            'href' => '#'.$id,
            'has_children' => true,
            'children_url' => $this->generateUrl('kit_tree_lazy_children', ['id' => $id]),
            'drag_kind' => 'space',
            'draggable' => false,
            'drop' => ['board' => 'inside', 'folder' => 'inside'],
        ];
        $response = $this->render('kit/tree_lazy.html.twig', ['nodes' => [
            $space('s1', 'Marketing'),
            $space('s2', 'Engineering'),
            $space('broken', 'Archive (404)'),
            $space('invalid', 'Imports (invalid body)'),
        ]]);
        $response->headers->set('Content-Security-Policy', "script-src 'self'; style-src-attr 'none'; script-src-attr 'none'");

        return $response;
    }

    #[Route('/demo/tree-lazy/children/{id}', name: 'kit_tree_lazy_children', requirements: ['id' => '[a-z0-9]+'])]
    public function children(string $id): JsonResponse
    {
        $board = static fn (string $id, string $label, array $extra = []): array => $extra + [
            'id' => $id,
            'label' => $label,
            'href' => '#'.$id,
            'drag_kind' => 'board',
            'draggable' => true,
            'drop' => ['board' => 'between'],
        ];

        return match ($id) {
            's1' => new JsonResponse([
                ['id' => 's1-f1', 'label' => 'Campaigns', 'href' => '#s1-f1', 'icon' => '📁', 'has_children' => true, 'children_url' => $this->generateUrl('kit_tree_lazy_children', ['id' => 'f1']), 'drag_kind' => 'folder', 'draggable' => false, 'drop' => ['board' => ['inside', 'between']], 'actions' => 'folder'],
                $board('s1-b1', 'Launch plan', ['badge' => 3, 'badge_label' => '3 open tasks', 'link_attr' => ['aria-label' => 'Launch plan, 3 open tasks']]),
                $board('s1-b2', 'Social calendar', ['current' => true]),
                $board('s1-b3', 'Press kit'),
            ]),
            's2' => new JsonResponse([$board('s2-b1', 'Platform'), $board('s2-b2', 'Mobile', ['actions' => false])]),
            'f1' => new JsonResponse([$board('f1-b1', 'Spring campaign')]),
            'invalid' => new JsonResponse(['rows' => []]),
            default => new JsonResponse(['error' => 'Not found'], 404),
        };
    }
}
