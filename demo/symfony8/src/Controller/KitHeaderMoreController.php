<?php

declare(strict_types=1);

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Profiler\Profiler;
use Symfony\Component\Routing\Attribute\Route;

/**
 * UiKit 2.90 demo: the app shell's header priority «more» menu (`header_end_items`, `header_overflow_at`). Six header
 * controls, three of them fold into the «more» panel below the breakpoint (one with a badge the toggle rolls up, one a
 * nested popover menu), a dynamic timer the page flips with a host button (js/header-more-demo.js), two edge tabs with
 * their launcher anchored to the header. `?at=phone|narrow|tablet|never` picks the preset (default phone). Strict CSP
 * (nonces for the theme boot, no inline style attributes or handlers); e2e/tests/header-more.spec.ts drives the page.
 */
final class KitHeaderMoreController extends AbstractController
{
    public function __construct(
        #[Autowire(service: 'profiler')]
        private readonly ?Profiler $profiler = null,
    ) {
    }

    #[Route('/demo/header-more', name: 'kit_header_more')]
    public function __invoke(Request $request): Response
    {
        $this->profiler?->disable();
        $at = (string) $request->query->get('at', 'phone');
        $at = \in_array($at, ['phone', 'narrow', 'tablet', 'never'], true) ? $at : 'phone';
        $nonce = rtrim(strtr(base64_encode(random_bytes(18)), '+/', '-_'), '=');
        $request->attributes->set('csp_nonce', $nonce);
        $policy = implode('; ', [
            "default-src 'self'",
            "script-src 'self' 'nonce-".$nonce."'",
            "style-src 'self' 'nonce-".$nonce."'",
            "style-src-attr 'none'",
            "script-src-attr 'none'",
            "img-src 'self' data:",
            "font-src 'self'",
            "object-src 'none'",
            "base-uri 'none'",
        ]);
        $response = $this->render('kit/header_more.html.twig', [
            'at' => $at,
            'timer_folded' => '1' === $request->query->get('timer'),
            'csp' => $policy,
        ]);
        $response->headers->set('Content-Security-Policy', $policy);

        return $response;
    }
}
