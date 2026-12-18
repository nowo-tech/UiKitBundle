<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Theme;

/**
 * 2.88, optional SPI: the overflow mode of the `tabs` partial for the current request (for example each person's own
 * preference between the chevrons and the More menu), read before `nowo_ui_kit.theme.tabs_overflow`. The kit ships
 * no implementation; a host aliases `Nowo\UiKitBundle\Theme\TabsOverflowResolverInterface` to its own service
 * (autowiring does it when the host has exactly one implementation). Without one, the theme default applies.
 *
 * Precedence in the partial: the include option `overflow` wins, then this answer, then `theme.tabs_overflow`. With a
 * resolver the `scripts` partial always loads the `tabs-overflow` runtime (it drives both `scroll_buttons` and
 * `more`), whatever the theme default, since the answer may differ per person.
 *
 * Must resolve per call (FrankenPHP worker, kernel reset false): no cached person, request or answer in a property.
 * It is called once per rendered `tabs` partial; keep it cheap (read the person already loaded for the request).
 */
interface TabsOverflowResolverInterface
{
    /**
     * @return string|null `none`, `scroll_buttons` or `more` ({@see Theme::TABS_OVERFLOWS}); null (or any other value)
     *                     = use `theme.tabs_overflow`
     */
    public function tabsOverflow(): ?string;
}
