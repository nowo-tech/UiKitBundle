<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Theme;

use Closure;

/**
 * 2.88: the Twig global `nowo_ui_tabs_overflow`, the overflow mode the `tabs` partial uses when its include passes no
 * `overflow`: the answer of the host's {@see TabsOverflowResolverInterface} for the current request, else
 * `theme.tabs_overflow`. An object (not a value) so the answer is read on each call: Twig resolves its globals once per
 * environment, which a worker process keeps across requests.
 */
final readonly class TabsOverflowMode
{
    /**
     * @param Closure(): string|null $stripIds 2.88: the request-scoped strip id generator (the kit's Twig extension
     *                                         passes its `tabsStripId()`); null = random ids
     */
    public function __construct(
        private Theme $theme,
        private ?TabsOverflowResolverInterface $resolver = null,
        private ?Closure $stripIds = null,
    ) {
    }

    /**
     * The id of the next `scroll_buttons` tab strip without a host id (2.88): `nowo-ui-tabs-1`, `-2`… in render order
     * for each request, so the same page renders the same ids.
     */
    public function nextStripId(): string
    {
        $id = $this->stripIds instanceof Closure ? ($this->stripIds)() : null;

        return \is_string($id) && '' !== $id ? $id : 'nowo-ui-tabs-r'.bin2hex(random_bytes(4));
    }

    /**
     * The mode for this request: the resolver's answer when it is one of {@see Theme::TABS_OVERFLOWS}, else the theme
     * default (a null, unknown or stale stored value never breaks the page).
     */
    public function current(): string
    {
        $answer = $this->resolver?->tabsOverflow();

        return \is_string($answer) && \in_array($answer, Theme::TABS_OVERFLOWS, true) ? $answer : $this->theme->tabsOverflow();
    }

    /** Whether a host resolver is configured (its answer may be any mode, so the `tabs-overflow` runtime always loads). */
    public function hasResolver(): bool
    {
        return $this->resolver instanceof TabsOverflowResolverInterface;
    }

    /** Whether a page may render a row that needs the `tabs-overflow` runtime: a resolver, or a theme default other than `none`. */
    public function needsRuntime(): bool
    {
        return $this->hasResolver() || 'none' !== $this->theme->tabsOverflow();
    }
}
