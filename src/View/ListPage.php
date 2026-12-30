<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\View;

use InvalidArgumentException;
use LogicException;
use Nowo\UiKitBundle\Listing\SortRequest;
use Nowo\UiKitBundle\Theme\ListFiltersOptions;
use Symfony\Component\Form\FormView;

/**
 * View model of `@NowoUiKit/page/list.html.twig`: header + actions, filters (FormView), table frame, row
 * actions, pagination, empty state. Bundles fill `nowo_ui_list_head`, `nowo_ui_list_row` (cells; `row`, `loop`
 * in context) and `nowo_ui_list_after`.
 *
 * `rowActions`: a callable `fn (mixed $row, int|string $key): iterable<Action>` or one static list for every row.
 * `actionsLabel` / `actionsLabelVisible`: header of the row-actions column (default `table.actions`; visible by
 * default since 2.2, `actionsLabelVisible: false` keeps it for assistive tech only); `actionsPosition` (2.2,
 * `start` | `end`, default `end`): the row-actions column first or last;
 * `actionsAlign` (`start` | `center` | `end`, default `end`): alignment of that header and its cells (slots
 * `table_actions_head` / `table_actions_cell`).
 * Filters: `filterFields` (per-field placeholder / width / classes), `filtersSubmit` (label / icon / variant of the
 * apply button), `filtersClear` (the clear link as an Action; default: a plain link to `filtersClearHref`),
 * `filterActions` (extra actions), `filtersDisplay` (`icon` | `text` | `icon_text`: display of the apply / clear /
 * extra filter buttons whose Action has no `display`), `headerActionsInFilters` (true: the page-header actions render
 * at the end of the filter row instead of the page header, when there are filters; null = the theme option
 * `theme.pages.list.header_actions_in_filters`, default false). `responsive`: `cards` (default; the table turns into labelled cards on narrow
 * containers and hides `Column::priority` columns first) or `scroll` (horizontal scroll only).
 * `caption` / `captionVisible` (2.2): the table `<caption>` (slot `table_caption`), visually hidden when false.
 * Sorting: `sort` / `direction` (1.x: links to `sort` / `direction`), or 2.20 `sorting` — a {@see SortRequest} read in
 * the controller (whitelist, `sort` / `dir` parameters); header links keep the filters and rows per page and go back to
 * page 1 (the pagination's page parameter). `clientSort` (2.20): sort the rendered rows in the browser (Stimulus peer
 * `table-sort`) — only for lists rendered whole (a pagination with more than one page is rejected).
 * 2.30 per-call filter options over the host's `theme.pages.list.filters`: `filtersFold` (true / false: render the
 * fold toggle of the filters card or not; null = `fold.enabled`), `filtersFoldKey` (page key the fold state is
 * remembered for; default the current route) and `filtersGrid` (`auto-fit` | `auto-fill`; null = the host `grid`).
 * `rowAttributes` (2.34): extra attributes of each `<tr>`, see {@see Table}.
 * 2.72 "More filters" fold: `filtersMore` (form child names folded under the disclosure after the actions, merged with
 * the {@see FilterField::$more} fields) and `filtersMoreOpen` (true / false force the disclosure open / closed; null =
 * open while one of its fields is set). Empty (the default): no disclosure, the 2.71 output.
 * `cardPrimaryAction` (CARD-PRIMARY): true / false draws / does not draw the header actions marked
 * {@see Action::$cardPrimary} again in a header row at the top right of the table card (also above the empty state,
 * also when the card has no title); null (default) = the host option `theme.pages.list.card_primary_action` (default
 * false). {@see self::cardPrimaryActions()}.
 * `emptyEmbedded` (Beacon UX audit v1.200 #20): true renders the empty state flat, as part of the list card (`empty`
 * partial option `embedded`, slot `empty_embedded`), false as a block of its own (2.84); null (default) = the host
 * option `theme.pages.list.empty_embedded` (default false).
 * `filtersNames` (2.96): `inside` shows the name of every filter inside its field (no label above it) and fills the rows,
 * `above` keeps the form theme's labels; null (default) = the host option `theme.pages.list.filters.names` (default
 * `above`).
 */
final readonly class ListPage
{
    /** Responsive behaviour of the table: `cards` (card mode on narrow containers), `scroll` (horizontal scroll only). */
    public const RESPONSIVE = ['cards', 'scroll'];

    /** Position of the row-actions column (2.2). */
    public const ACTIONS_POSITIONS = ['start', 'end'];

    /** Page key of the filters fold state (2.30): one entry of a comma-separated cookie, so no "," / ";" / spaces. */
    private const FOLD_KEY_PATTERN = '/^[A-Za-z0-9_.:-]{1,128}$/D';

    /** @var list<Column> */
    public array $columns;

    /** @var array<int|string, mixed> */
    public array $rows;

    /** The table of the page (2.2): rendered by the `table` partial; built from the table arguments below. */
    public Table $table;

    /** Sorted column key (`sorting->field`). */
    public ?string $sort;

    /** `asc` | `desc`. */
    public string $direction;

    /** @var array<string, FilterField> filter field options keyed by form child name */
    public array $filterFields;

    /** @var list<Action> */
    public array $filterActions;

    /** @var list<string> form child names folded under "More filters" (2.72; `filtersMore` + {@see FilterField::$more}) */
    public array $filtersMore;

    /**
     * @param iterable<Column>                                                 $columns
     * @param iterable<mixed>                                                  $rows
     * @param (callable(mixed, int|string): iterable<Action>)|iterable<Action> $rowActions
     * @param iterable<FilterField>                                            $filterFields  per-field filter options (placeholder, width, classes)
     * @param iterable<Action>                                                 $filterActions extra actions after apply / clear
     * @param array<string, string|int|float|bool|null>                        $attributes    extra attributes of the scaffold root (data-testid…; no on* handlers)
     * @param (callable(mixed, int|string): array<string, mixed>)|null         $rowAttributes
     * @param iterable<string>                                                 $filtersMore   form child names folded under "More filters" (2.72)
     */
    public function __construct(
        public PageHeader $header,
        iterable $columns = [],
        iterable $rows = [],
        public ?FormView $filters = null,
        callable|iterable $rowActions = [],
        public ?Pagination $pagination = null,
        public ?EmptyState $empty = null,
        public ?string $filtersClearHref = null,
        ?string $sort = null,
        string $direction = 'asc',
        public Label|string|null $caption = null,
        public ?string $bundle = null,
        public ?string $layout = null,
        public array $attributes = [],
        public Label|string|null $actionsLabel = null,
        public bool $actionsLabelVisible = true,
        iterable $filterFields = [],
        public ?Action $filtersSubmit = null,
        public ?Action $filtersClear = null,
        iterable $filterActions = [],
        public string $responsive = 'cards',
        public ?string $filtersDisplay = null,
        public ?bool $headerActionsInFilters = null,
        public string $actionsAlign = 'end',
        public string $actionsPosition = 'end',
        public bool $captionVisible = true,
        ?SortRequest $sorting = null,
        public bool $clientSort = false,
        public ?bool $filtersFold = null,
        public ?string $filtersFoldKey = null,
        public ?string $filtersGrid = null,
        ?callable $rowAttributes = null,
        iterable $filtersMore = [],
        public ?bool $filtersMoreOpen = null,
        public ?bool $cardPrimaryAction = null,
        public ?bool $emptyEmbedded = null,
        public ?string $filtersNames = null,
    ) {
        if (null !== $filtersNames && !\in_array($filtersNames, ListFiltersOptions::NAMES, true)) {
            throw new InvalidArgumentException(\sprintf('Invalid ListPage filtersNames "%s" (%s).', $filtersNames, implode('|', ListFiltersOptions::NAMES)));
        }
        if (null !== $filtersGrid && !\in_array($filtersGrid, ListFiltersOptions::GRID_MODES, true)) {
            throw new InvalidArgumentException(\sprintf('Invalid ListPage filtersGrid "%s" (%s).', $filtersGrid, implode('|', ListFiltersOptions::GRID_MODES)));
        }
        if (null !== $filtersFoldKey && 1 !== preg_match(self::FOLD_KEY_PATTERN, $filtersFoldKey)) {
            throw new InvalidArgumentException(\sprintf('Invalid ListPage filtersFoldKey "%s" (1-128 letters, digits, "_", ".", ":" or "-").', $filtersFoldKey));
        }
        if (!\in_array($actionsPosition, self::ACTIONS_POSITIONS, true)) {
            throw new InvalidArgumentException(\sprintf('Invalid ListPage actionsPosition "%s" (%s).', $actionsPosition, implode('|', self::ACTIONS_POSITIONS)));
        }
        if (!\in_array($actionsAlign, Column::ALIGNS, true)) {
            throw new InvalidArgumentException(\sprintf('Invalid ListPage actionsAlign "%s" (%s).', $actionsAlign, implode('|', Column::ALIGNS)));
        }
        Action::assertAttributes($attributes);
        if (null !== $filtersDisplay && !\in_array($filtersDisplay, Action::DISPLAYS, true)) {
            throw new InvalidArgumentException(\sprintf('Invalid ListPage filtersDisplay "%s" (%s).', $filtersDisplay, implode('|', Action::DISPLAYS)));
        }
        $fields = [];
        foreach (ViewList::of($filterFields, FilterField::class, 'ListPage filterFields') as $field) {
            $fields[$field->name] = $field;
        }
        $this->filterFields = $fields;
        $more = [];
        foreach ($filtersMore as $name) {
            if (1 !== preg_match('/^[A-Za-z0-9_][A-Za-z0-9_-]*$/', $name)) {
                throw new InvalidArgumentException(\sprintf('Invalid ListPage filtersMore entry "%s" (a form child name).', $name));
            }
            if (isset($fields[$name]) && $fields[$name]->pager) {
                throw new InvalidArgumentException(\sprintf('ListPage filtersMore entry "%s" is a pager field.', $name));
            }
            $more[$name] = true;
        }
        foreach ($fields as $name => $field) {
            if ($field->more) {
                $more[$name] = true;
            }
        }
        $this->filtersMore = array_map(strval(...), array_keys($more));
        $this->filterActions = ViewList::of($filterActions, Action::class, 'ListPage filterActions');
        if (!\in_array($responsive, self::RESPONSIVE, true)) {
            throw new InvalidArgumentException(\sprintf('Invalid ListPage responsive "%s" (%s).', $responsive, implode('|', self::RESPONSIVE)));
        }
        $this->columns = ViewList::of($columns, Column::class, 'ListPage columns');
        $this->rows = \is_array($rows) ? $rows : iterator_to_array($rows, false);
        if (!\is_callable($rowActions)) {
            $rowActions = ViewList::of($rowActions, Action::class, 'ListPage rowActions');
        }
        if (!\in_array($direction, ['asc', 'desc'], true)) {
            throw new InvalidArgumentException(\sprintf('Invalid ListPage direction "%s" (asc|desc).', $direction));
        }
        if ($clientSort && $pagination instanceof Pagination && $pagination->totalPages > 1) {
            throw new LogicException('A paginated ListPage cannot sort in the browser (clientSort): it would only reorder the current page. Sort on the server (sorting: SortRequest) instead.');
        }
        $sorting ??= new SortRequest($sort, $direction, [], 'sort', 'direction');
        if ($pagination instanceof Pagination) {
            $sorting = $sorting->withPageParam($pagination->pageParam);
        }
        $this->table = new Table($this->columns, $this->rows, $rowActions, $caption, $captionVisible, null, 'asc', $actionsLabel, $actionsLabelVisible, $actionsAlign, $actionsPosition, $responsive, $bundle, sorting: $sorting, clientSort: $clientSort, rowAttributes: $rowAttributes);
        $this->sort = $this->table->sort;
        $this->direction = $this->table->direction;
    }

    /**
     * Whether a filter child renders under "More filters" (2.72).
     */
    public function isFilterMore(string $name): bool
    {
        return \in_array($name, $this->filtersMore, true);
    }

    /**
     * Whether a filter child renders compact in the actions group (2.72, {@see FilterField::$pager}).
     */
    public function isFilterPager(string $name): bool
    {
        return isset($this->filterFields[$name]) && $this->filterFields[$name]->pager;
    }

    /**
     * The header actions the table card draws again (CARD-PRIMARY): {@see PageHeader::cardPrimaryActions()} when
     * {@see self::$cardPrimaryAction} (else `$hostDefault`, the theme option) is true, else none.
     *
     * @return list<Action>
     */
    public function cardPrimaryActions(bool $hostDefault = false): array
    {
        return ($this->cardPrimaryAction ?? $hostDefault) ? $this->header->cardPrimaryActions() : [];
    }

    public function hasRowActions(): bool
    {
        return $this->table->hasRowActions();
    }

    /**
     * Actions of one row ({@see Table::rowActions()}: confirm actions are scoped by the row key).
     *
     * @return list<Action>
     */
    public function rowActions(mixed $row, int|string $key = 0): array
    {
        return $this->table->rowActions($row, $key);
    }

    /**
     * Confirm dialogs to render after the table ({@see Table::confirmDialogs()}).
     *
     * @param iterable<Action> $actions
     *
     * @return list<Action>
     */
    public function confirmDialogs(iterable $actions): array
    {
        return $this->table->confirmDialogs($actions);
    }

    /**
     * Direction a sortable column's header sorts by on click ({@see Table::nextDirection()}).
     */
    public function nextDirection(Column|string $column): string
    {
        return $this->table->nextDirection($column);
    }
}
