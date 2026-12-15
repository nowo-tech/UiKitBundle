<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Twig;

use InvalidArgumentException;
use Nowo\UiKitBundle\HeaderSlot\HeaderActionsProviderInterface;
use Nowo\UiKitBundle\HeaderSlot\HeaderActionsRegistry;
use Nowo\UiKitBundle\Shell\SafeHref;
use Nowo\UiKitBundle\View\Action;
use Nowo\UiKitBundle\View\SafeAttributes;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;
use Twig\Extension\AbstractExtension;
use Twig\TwigFunction;

/**
 * `nowo_ui_header_slot_actions(subject_type, subject_id)` (2.84): the actions the tagged
 * {@see HeaderActionsProviderInterface} services contribute for a record, for the viewer
 * of the current request (the authenticated user, read on every call: worker-safe, no memoisation). The `header_slot`
 * partial renders them. An action whose `href` or `fallbackHref` has an unsafe scheme (anything but relative, http,
 * https, mailto: {@see SafeHref}) is dropped, and so is one with a `style` or `srcdoc` attribute or a URL-like attribute
 * (`formaction`, `data-nowo-ui-dialog-src`, any `*href` / `*src` / `*action`...) that runs script, with the rules of
 * {@see SafeAttributes}; an action with `visible` false is dropped too. `nowo_ui_header_slot_filter()` applies the same
 * rules to actions a kit already collected (partial option `slot_actions`). Everything else is left to the host, which
 * decides visibility.
 */
final class HeaderSlotExtension extends AbstractExtension
{
    public function __construct(
        private readonly HeaderActionsRegistry $registry,
        private readonly ?TokenStorageInterface $tokenStorage = null,
    ) {
    }

    public function getFunctions(): array
    {
        return [
            new TwigFunction('nowo_ui_header_slot_actions', $this->actions(...)),
            new TwigFunction('nowo_ui_header_slot_filter', $this->filter(...)),
        ];
    }

    /**
     * @return list<Action>
     */
    public function actions(string $subjectType, string|int $subjectId): array
    {
        $viewer = $this->tokenStorage?->getToken()?->getUser();

        return $this->filter($this->registry->actions($subjectType, (string) $subjectId, $viewer));
    }

    /**
     * The actions that are visible and safe to print; anything that is not an Action throws.
     *
     * @param iterable<mixed> $actions
     *
     * @return list<Action>
     */
    public function filter(iterable $actions): array
    {
        $safe = [];
        foreach ($actions as $action) {
            if (!$action instanceof Action) {
                throw new InvalidArgumentException(\sprintf('A header slot action must be a %s, got %s.', Action::class, get_debug_type($action)));
            }
            if ($action->visible && $this->safe($action->href) && $this->safe($action->fallbackHref) && $this->safeAttributes($action->attributes)) {
                $safe[] = $action;
            }
        }

        return $safe;
    }

    private function safe(?string $href): bool
    {
        return null === $href || SafeHref::isSafe($href);
    }

    /**
     * @param array<string, string|int|float|bool|null> $attributes
     */
    private function safeAttributes(array $attributes): bool
    {
        foreach ($attributes as $name => $value) {
            $lower = strtolower((string) $name);
            if (\in_array($lower, ['style', 'srcdoc'], true)) {
                return false;
            }
            if (\is_string($value) && SafeAttributes::isUrlAttribute($lower) && SafeHref::runsScript($value)) {
                return false;
            }
        }

        return true;
    }
}
