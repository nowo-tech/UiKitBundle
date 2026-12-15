<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\HeaderSlot;

use Nowo\UiKitBundle\View\Action;
use Nowo\UiKitBundle\View\ViewList;
use Symfony\Component\Security\Core\User\UserInterface;

/**
 * Actions of every tagged {@see HeaderActionsProviderInterface} service, in provider (priority) order. No memoisation
 * (FrankenPHP worker): providers are asked on every call. Actions are not filtered here (the host decides what is
 * visible); a provider yielding anything but a {@see Action} is a programming error.
 */
final readonly class HeaderActionsRegistry
{
    /**
     * @param iterable<HeaderActionsProviderInterface> $providers
     */
    public function __construct(
        private iterable $providers = [],
    ) {
    }

    /**
     * @return list<Action>
     */
    public function actions(string $subjectType, string $subjectId, ?UserInterface $viewer = null): array
    {
        $actions = [];
        foreach ($this->providers as $provider) {
            foreach (ViewList::of($provider->actions($subjectType, $subjectId, $viewer), Action::class, 'Header actions of '.$provider::class) as $action) {
                $actions[] = $action;
            }
        }

        return $actions;
    }
}
