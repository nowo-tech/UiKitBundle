<?php

declare(strict_types=1);

namespace App\Tabs;

use Nowo\UiKitBundle\Theme\TabsOverflowResolverInterface;
use Symfony\Component\HttpFoundation\RequestStack;

/**
 * UiKit 2.88 demo of the per-request overflow mode of the `tabs` partial. A real host answers from the signed-in
 * person's preference; the demo reads `?tabs_mode=scroll_buttons|more` on the tab overflow showcase so both modes can be
 * compared without a login. Anything else (and every other page) answers null: the theme default applies.
 *
 * Resolves per call from the request stack: nothing is kept in a property (FrankenPHP worker mode, no kernel reset).
 */
final readonly class DemoTabsOverflowResolver implements TabsOverflowResolverInterface
{
    public function __construct(private RequestStack $requestStack)
    {
    }

    public function tabsOverflow(): ?string
    {
        $request = $this->requestStack->getCurrentRequest();
        if (null === $request || 'kit_tabs_overflow' !== $request->attributes->get('_route')) {
            return null;
        }
        $mode = $request->query->get('tabs_mode');

        return \in_array($mode, ['scroll_buttons', 'more'], true) ? $mode : null;
    }
}
