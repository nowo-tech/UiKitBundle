# Host header actions slot (2.84)

One contract, shared by every kit that shows a record's detail page (TaskBoard, CrmKit, InvoiceKit…): the **host**
contributes actions (for example "Share in chat") and the kit renders them in the page header. UiKit owns the contract;
the kits own their subject types.

## Table of contents

- [Contract](#contract)
- [Subject types](#subject-types)
- [Rendering the slot](#rendering-the-slot)
- [Host example: Share in chat](#host-example-share-in-chat)
- [Security and visibility](#security-and-visibility)
- [Worker mode](#worker-mode)

## Contract

```php
namespace Nowo\UiKitBundle\HeaderSlot;

interface HeaderActionsProviderInterface
{
    /** @return iterable<\Nowo\UiKitBundle\View\Action> */
    public function actions(string $subjectType, string $subjectId, ?UserInterface $viewer): iterable;
}
```

- Items are the existing UiKit `View\Action` (label, icon, `href` or route, `attributes` such as `data-*`, variant,
  confirm, dialog opener…): no second descriptor exists.
- A service implementing the interface is autoconfigured with the tag `nowo_ui_kit.header_actions_provider` (or tag it
  yourself; the `priority` attribute orders providers, highest first).
- `HeaderActionsRegistry::actions($subjectType, $subjectId, $viewer)` (alias of `nowo_ui_kit.header_actions_registry`)
  collects the actions of every provider, in provider order. Anything that is not an `Action` throws
  `InvalidArgumentException`.
- `viewer` is the authenticated user object (`null` when anonymous), read from the security token of the current request.

## Subject types

UiKit defines **no** subject types. Each consuming kit owns namespaced string constants and documents them, for example:

```php
final class TaskBoardHeaderSubjects { public const TASK = 'task'; }
final class CrmKitHeaderSubjects { public const CONTACT = 'crm_contact'; public const COMPANY = 'crm_company'; public const DEAL = 'crm_deal'; }
```

Hosts compare against those constants and never hard-code the literal strings. A provider returns nothing for a subject
type it does not handle. Convention for a new kit: one `final class <Kit>HeaderSubjects` with `public const`
strings, prefixed with the kit (`crm_`, `invoice`…) so two kits never collide.

## Rendering the slot

In a kit template (or any host template):

```twig
{{ include(nowo_ui_partial('header_slot'), {subject_type: constant('Acme\\CrmKit\\CrmKitHeaderSubjects::CONTACT'), subject_id: contact.id}, false) }}
```

Always pass `false` (no outer context) or use `{% include ... only %}`, like the other UiKit partials: the page's own
variables (`actions`, `attr`...) must not reach the slot. The partial only reads the options below.

- `nowo_ui_header_slot_actions(subject_type, subject_id)` returns the actions for the current viewer; the `header_slot`
  partial renders them as toolbar buttons (the `action` partial, shared `header_actions` slot class, root hook
  `data-nowo-ui-header-slot`).
- **Nothing is rendered without actions** (no wrapper element).
- Options: `slot_actions` (a kit that already collected them; filtered like the providers' answer), `slot_attr` (root
  attributes), `bundle`, `nowo_ui_page_type` (standard UiKit partial options). The generic names `actions` and `attr`
  are **not** read (they would collide with the page's own variables).
- `nowo_ui_header_slot_filter(actions)` is the same filter as a Twig function, for a kit that renders the actions itself.
- The partial has an empty block `nowo_ui_header_slot_extra` (printed only when there are actions); a host template
  that `{% embed %}`s or extends the partial overrides it to add markup next to the actions. A host may also override
  the whole partial through `theme.partials.header_slot`.

## Host example: Share in chat

```php
namespace App\Header;

use Acme\CrmKit\CrmKitHeaderSubjects;
use Nowo\UiKitBundle\HeaderSlot\HeaderActionsProviderInterface;
use Nowo\UiKitBundle\View\Action;
use Symfony\Component\Security\Core\User\UserInterface;

final class ShareInChatActions implements HeaderActionsProviderInterface
{
    public function __construct(private readonly ChatAccess $access) {}

    public function actions(string $subjectType, string $subjectId, ?UserInterface $viewer): iterable
    {
        // The host decides visibility: nothing for an anonymous viewer or one without access to the record.
        if (null === $viewer || !$this->access->canShare($viewer, $subjectType, $subjectId)) {
            return;
        }

        yield new Action(
            kind: 'share',
            label: 'Share in chat',
            icon: 'share',
            variant: 'secondary',
            href: '/chat/share/'.rawurlencode($subjectType).'/'.rawurlencode($subjectId),
            attributes: ['data-share-subject' => $subjectType.':'.$subjectId],
        );
    }
}
```

With autoconfiguration (default `services.yaml`) this is all that is needed: the slot of every kit that renders
`header_slot` shows "Share in chat" on the records the provider answers for.

## Security and visibility

- **Bundles never filter actions.** The host decides visibility inside its provider (return nothing when the viewer has
  no access); UiKit renders what it is given, except for the rules below.
- Labels, hrefs and attributes are HTML-escaped by Twig. An action whose `href` or `fallbackHref` has an unsafe scheme
  is dropped: only relative URLs (paths, `?query`, `#fragment`), `http`, `https` and `mailto` pass (same rule as
  `nowo_ui_safe_href`, `Shell\SafeHref`). `Action` itself rejects `on*` attributes.
- An action is also dropped when it has a `style` or `srcdoc` attribute, or a URL-like attribute (`formaction`,
  `data-nowo-ui-dialog-src`, any `*href` / `*src` / `*action`, the list of `View\SafeAttributes`) whose value runs
  script (`javascript:`, `vbscript:`, `data:`, `blob:`). An action with `visible` false is dropped before the
  emptiness check, so no wrapper is printed when nothing is visible.
- The same filter applies to `slot_actions` (the partial calls `nowo_ui_header_slot_filter()`); anything that is not an
  `Action` throws `InvalidArgumentException`.
- **Kits must render through the partial or the Twig function.** The scheme filter lives in the Twig layer
  (`nowo_ui_header_slot_actions()` / the `header_slot` partial). A kit that calls `HeaderActionsRegistry` directly gets
  the provider's actions unfiltered and must apply `Shell\SafeHref::isSafe()` to `href` and `fallbackHref` itself.
- `symfony/security-core` (the interface's `UserInterface`; `symfony/security-bundle` provides the token storage and
  firewall) is optional: without it (or without a firewall) the viewer is `null`. The interface keeps its
  `?UserInterface` type hint (PHP only resolves it when a user object is passed); a host that implements a provider
  already has the security component.
- Non-GET actions keep the `Action` rules (CSRF token or CSRF-only form, confirm dialog).

## Worker mode

Providers must be stateless between requests (FrankenPHP worker, kernel reset false): build the actions from the
arguments and request-scoped services. The registry and the Twig function keep no state and memoise nothing; the viewer
is read from the token storage on every call.
