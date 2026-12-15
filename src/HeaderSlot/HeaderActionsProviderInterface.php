<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\HeaderSlot;

use Nowo\UiKitBundle\View\Action;
use Symfony\Component\Security\Core\User\UserInterface;

/**
 * Contributes actions to the header actions slot of a record's detail page (2.84): one contract shared by every kit
 * that renders the slot (TaskBoard, CrmKit, InvoiceKit…), implemented by the host (e.g. a "Share in chat" action).
 * Autoconfigured with the tag `nowo_ui_kit.header_actions_provider` (or tag it yourself; the `priority` tag
 * attribute orders providers, highest first). The {@see HeaderActionsRegistry} collects every provider's actions.
 *
 * Subject types are not defined here: each consuming kit owns namespaced string constants (e.g.
 * `TaskBoardHeaderSubjects::TASK`) and passes them to the slot; a provider compares against those constants and
 * returns nothing for a subject it does not handle.
 *
 * The host decides visibility: bundles never filter the actions. Return nothing when the viewer has no access to the
 * subject. The viewer is the authenticated user (null when anonymous). Implementations must be stateless between
 * requests (FrankenPHP worker, kernel reset false): build the actions from the arguments and request-scoped services.
 */
interface HeaderActionsProviderInterface
{
    public const TAG = 'nowo_ui_kit.header_actions_provider';

    /**
     * @param string             $subjectType namespaced subject type owned by the consuming kit (e.g. `task`, `crm_contact`)
     * @param string             $subjectId   record id
     * @param UserInterface|null $viewer      the authenticated user, null when anonymous
     *
     * @return iterable<Action>
     */
    public function actions(string $subjectType, string $subjectId, ?UserInterface $viewer): iterable;
}
