<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Twig;

use Nowo\UiKitBundle\HeaderSlot\HeaderActionsProviderInterface;
use Nowo\UiKitBundle\HeaderSlot\HeaderActionsRegistry;
use Nowo\UiKitBundle\Shell\SafeHref;
use Nowo\UiKitBundle\View\Action;
use Symfony\Component\Security\Core\Authentication\Token\Storage\TokenStorageInterface;
use Twig\Extension\AbstractExtension;
use Twig\TwigFunction;

/**
 * `nowo_ui_header_slot_actions(subject_type, subject_id)` (2.84): the actions the tagged
 * {@see HeaderActionsProviderInterface} services contribute for a record, for the viewer
 * of the current request (the authenticated user, read on every call: worker-safe, no memoisation). The `header_slot`
 * partial renders them. An action whose `href` or `fallbackHref` has an unsafe scheme (anything but relative, http,
 * https, mailto: {@see SafeHref}) is dropped; everything else is left to the host, which decides visibility.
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
        ];
    }

    /**
     * @return list<Action>
     */
    public function actions(string $subjectType, string|int $subjectId): array
    {
        $viewer = $this->tokenStorage?->getToken()?->getUser();
        $actions = [];
        foreach ($this->registry->actions($subjectType, (string) $subjectId, $viewer) as $action) {
            if (self::safe($action->href) && self::safe($action->fallbackHref)) {
                $actions[] = $action;
            }
        }

        return $actions;
    }

    private static function safe(?string $href): bool
    {
        return null === $href || SafeHref::isSafe($href);
    }
}
