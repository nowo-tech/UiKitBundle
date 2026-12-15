<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\View;

use InvalidArgumentException;

/**
 * View model of `@NowoUiKit/page/dashboard.html.twig`: header, KPI tiles, cards grid (`nowo_ui_dashboard_cards`).
 *
 * `primaryCard` (CARD-PRIMARY): the name of the dashboard's main list card (letters, digits, `_`, `.`, `:`, `-`; 1-64).
 * That card draws the header actions marked {@see Action::$cardPrimary} again at its top right when the copy is on:
 * `cardPrimaryAction` true / false, null (default) = the host option `theme.pages.list.card_primary_action`
 * (default false). The page template asks for them by name, `nowo_ui_card_primary_actions(page, 'name')`, and passes
 * them to the `card` partial as `primary_actions`.
 */
final readonly class DashboardPage
{
    /** Name of a dashboard card (CARD-PRIMARY). */
    public const CARD_NAME_PATTERN = '/^[A-Za-z0-9_.:-]{1,64}$/D';

    /** @var list<KpiTile> */
    public array $kpis;

    /**
     * @param iterable<KpiTile>                         $kpis
     * @param array<string, string|int|float|bool|null> $attributes  extra attributes of the scaffold root (data-testid…; no on* handlers)
     * @param string|null                               $primaryCard name of the main list card (CARD-PRIMARY)
     */
    public function __construct(
        public PageHeader $header,
        iterable $kpis = [],
        public ?string $bundle = null,
        public ?string $layout = null,
        public array $attributes = [],
        public ?string $primaryCard = null,
        public ?bool $cardPrimaryAction = null,
    ) {
        Action::assertAttributes($attributes);
        if (null !== $primaryCard && 1 !== preg_match(self::CARD_NAME_PATTERN, $primaryCard)) {
            throw new InvalidArgumentException(\sprintf('Invalid DashboardPage primaryCard "%s" (1-64 letters, digits, "_", ".", ":" or "-").', $primaryCard));
        }
        $this->kpis = ViewList::of($kpis, KpiTile::class, 'DashboardPage kpis');
    }

    /**
     * The header actions the card `$card` draws again (CARD-PRIMARY): {@see PageHeader::cardPrimaryActions()} when
     * `$card` is {@see self::$primaryCard} and {@see self::$cardPrimaryAction} (else `$hostDefault`, the theme option)
     * is true, else none.
     *
     * @return list<Action>
     */
    public function cardPrimaryActions(?string $card, bool $hostDefault = false): array
    {
        if (null === $card || $card !== $this->primaryCard || !($this->cardPrimaryAction ?? $hostDefault)) {
            return [];
        }

        return $this->header->cardPrimaryActions();
    }
}
