<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Theme;

use InvalidArgumentException;
use Nowo\UiKitBundle\Shell\SafeHref;
use Stringable;

/**
 * The host theme (`nowo_ui_kit.theme`, REQ-UI-003): slot classes, slot attributes, partial overrides and
 * `--nowo-ui-*` tokens, with optional per-bundle exceptions. Immutable, request-independent (worker safe).
 *
 * Resolution of a slot class: semantic `nowo-ui-*` class + UiKit framework defaults (per `css_framework`) +
 * host classes; a page-type variation (`pages.<type>.classes.<slot>`, type = the scaffold rendering the slot)
 * replaces the host classes of that slot, a bundle exception (`bundles.<Bundle>.classes.<slot>`) replaces both, and
 * a bundle page-type variation (`bundles.<Bundle>.pages.<type>.classes.<slot>`, 2.1) replaces all of them.
 * Framework defaults can be dropped globally (`framework_defaults: false`), per page type, per bundle, per bundle page
 * type, or per slot (a class entry `{value: '…', framework_defaults: false}`); the most specific setting wins (bundle
 * page slot > bundle slot > bundle page > bundle > page-type slot > page type > host slot > host). Attributes: host,
 * then page type, then bundle, then bundle page type merged over them.
 * Partials: bundle > host > UiKit default.
 * Tokens: host tokens on `:root` (dark ones on `[data-theme="dark"]`); bundle tokens scoped to
 * `[data-nowo-ui-bundle="<Bundle>"]`. 2.15.4: a `tokens` entry for a palette token with a UiKit dark default
 * ({@see self::LIGHT_ONLY_TOKENS}) applies in light mode only, so dark mode keeps the UiKit dark defaults unless
 * `tokens_dark` sets it.
 */
final readonly class Theme
{
    /** Attribute value: string/number, true = bare attribute, false/null = omitted. */
    /** 2.28: values of `theme.menu_semantics` (null = 2.27 markup). */
    public const MENU_SEMANTICS = ['menu', 'disclosure'];

    /** 2.31: values of `theme.dialog.height` (content = dialog rule v2, the default; size = the 2.29 / 2.30 height). */
    public const DIALOG_HEIGHTS = ['content', 'size'];

    /**
     * 2.66 (`theme.form_actions_order`): order of the form actions row. `primary_first` (default since 2.66.1, the 2.65
     * order of the form scaffold) = primary, secondary actions, Cancel; `cancel_first` (opt-in, the order of the dialog
     * footers and the full-page confirm) = Cancel, secondary actions, then the primary last (on the right).
     */
    public const FORM_ACTIONS_ORDERS = ['cancel_first', 'primary_first'];

    /**
     * 2.80 (`theme.tabs_overflow`): default overflow handling of the `tabs` partial (both levels). `none` (default) =
     * the 2.79 markup, byte for byte; `scroll_buttons` = a one-row strip that scrolls sideways, with chevron buttons and
     * edge fades while tabs are hidden on that side (runtime `tabs-overflow`). 2.85: `more` = priority+, the tabs that
     * do not fit move into a trailing "More" menu (same runtime; phones scroll the row). The partial option `overflow` wins.
     */
    public const TABS_OVERFLOWS = ['none', 'scroll_buttons', 'more'];

    /**
     * 2.88 (`theme.tabs_overflow_step`): how the chevrons of a `scroll_buttons` row move it. `page` (default, the 2.83
     * behaviour) = a click pages by whole tabs (the next cut tab becomes the first visible); `tab` = a click reveals only
     * the next hidden or cut tab, press-and-hold keeps stepping. The partial option `overflow_step` wins.
     */
    public const TABS_OVERFLOW_STEPS = ['page', 'tab'];

    /**
     * 2.95 (`theme.tabs.current_mark`, D-20261228-45): how every tab row marks its current tab, printed as
     * `<html data-nowo-ui-tab-mark>` by the kit layouts only when configured (null, the default = no attribute, the
     * 2.94 look; a host may set the attribute on any ancestor, the nearest wins). `button` = the current tab filled and
     * bordered; `underline` = a real bottom border (kept in forced colours).
     */
    public const TABS_CURRENT_MARKS = ['button', 'underline'];

    /** 2.95: the `<html>` attribute that carries the current-tab mark. */
    public const TAB_MARK_ATTRIBUTE = 'data-nowo-ui-tab-mark';

    /**
     * 2.97 (`theme.toasts.placement`): where the toast stack stands. `bottom-end` (default) prints no attribute, the
     * 2.96 markup; the others are printed as `data-nowo-ui-toast-placement`.
     */
    public const TOASTS_PLACEMENTS = ['bottom-end', 'bottom-center', 'bottom-start', 'top-end', 'top-center'];

    /**
     * 2.93 (`theme.pages.list.card_primary_action`, CARD-PRIMARY): `off` (default, the 2.92 `false` or unset) = the page
     * or kit value decides, unset = no copy; `on` (the 2.92 `true`) = the page or kit value decides, unset = a copy;
     * `never` = no card copy anywhere, whatever the page or kit sets (the header action itself stays).
     */
    public const CARD_PRIMARY_ACTION_MODES = ['off', 'on', 'never'];

    /** 2.31: the token `theme.dialog.height: size` prints on `:root` (1 = the size's height). */
    public const DIALOG_FILL_TOKEN = 'dialog-fill';

    private const ATTRIBUTE_NAME = '/^[a-zA-Z_:][a-zA-Z0-9_:.-]*$/D';

    /**
     * Palette tokens with a UiKit dark default (the `[data-theme="dark"]` token block of nowo-ui.css, kept in sync by
     * ThemeTest). A host / bundle `tokens` value for one of them is printed for light mode only (2.15.4): with
     * `data-nowo-ui-host-tokens` the UiKit dark defaults have zero specificity, so a plain `:root` value would win in
     * dark mode too (dark text on a light surface). Every other token (radii, fonts, metrics, component tokens)
     * applies in both modes.
     */
    public const LIGHT_ONLY_TOKENS = [
        'primary', 'primary-contrast',
        'danger', 'danger-text', 'danger-bg', 'danger-border', 'danger-text-strong', 'danger-solid', 'danger-contrast',
        'success-bg', 'success-border', 'success-text',
        'warning-bg', 'warning-border', 'warning-text',
        'info-bg', 'info-border', 'info-text',
        'surface', 'surface-muted', 'border', 'border-strong', 'text', 'muted', 'link',
        // 2.27: the compact breadcrumb's "…" panel shadow (the only component token with a dark default)
        'header-crumbs-panel-shadow',
        // 2.52: the inset sidebar style's shell and panel surfaces
        'shell-inset-surface', 'shell-inset-panel-surface',
    ];

    /**
     * Light mode on the document root (same specificity as `:root`, so the appearance SPI printed later wins). The
     * attribute value is unquoted so the text survives HTML escaping (`{{ nowo_ui_theme_css() }}` without `|raw`).
     */
    private const LIGHT_ROOT = ':root:where(:not([data-theme=dark]))';

    /** Keys of the map form of a class entry. */
    private const CLASS_ENTRY_KEYS = ['value', 'framework_defaults'];

    /** @var array<string, array{0: string, 1: bool|null}> slot => [host classes, framework defaults (null = inherit)] */
    private array $classes;

    /** @var array<string, array{classes: array<string, array{0: string, 1: bool|null}>, framework_defaults: bool|null, attributes: array<string, array<string, string|int|float|bool|null>>, partials: array<string, string>, tokens: array<string, string>, tokens_dark: array<string, string>, pages: array<string, array{classes: array<string, array{0: string, 1: bool|null}>, framework_defaults: bool|null, attributes: array<string, array<string, string|int|float|bool|null>>}>}> */
    private array $bundles;

    /** @var array<string, array{classes: array<string, array{0: string, 1: bool|null}>, framework_defaults: bool|null, attributes: array<string, array<string, string|int|float|bool|null>>}> */
    private array $pages;

    /** `pages.list.header_actions_in_filters`: list header actions at the end of the filter row (default false). */
    private bool $listHeaderActionsInFilters;

    /** `pages.list.card_primary_action` (CARD-PRIMARY, {@see self::CARD_PRIMARY_ACTION_MODES}): off (default), on or never. */
    private string $listCardPrimaryActionMode;

    /** `pages.list.empty_embedded` (UX audit #20): the list empty state renders flat inside the list card (default false). */
    private bool $listEmptyEmbedded;

    /** `pages.list.filters` (2.30): host options of the list scaffold filters. */
    private ListFiltersOptions $listFilters;

    /**
     * A class entry is a class string, a list of classes, or `{value: string|list, framework_defaults: bool}`.
     *
     * @param array<string, mixed>                                     $classes                slot => class entry
     * @param array<string, array<string, string|int|float|bool|null>> $attributes             slot => attributes
     * @param array<string, string>                                    $partials               partial name => template
     * @param array<string, string>                                    $tokens                 token name (without --nowo-ui-) => value
     * @param array<string, string>                                    $tokensDark             dark-mode tokens
     * @param array<string, array<string, mixed>>                      $bundles                bundle => {classes, framework_defaults, attributes, partials, tokens, tokens_dark, pages: page type => {classes, framework_defaults, attributes}}
     * @param bool                                                     $frameworkDefaults      false = semantic + host classes only, for every slot
     * @param array<string, array<string, mixed>>                      $pages                  page type ({@see ThemeSlots::PAGE_TYPES}) => {classes, framework_defaults, attributes}; `list` also takes `header_actions_in_filters` (bool), `filters` (2.30, {@see ListFiltersOptions}), `card_primary_action` (CARD-PRIMARY: off|on|never, or true = on / false = off) and `empty_embedded` (bool)
     * @param bool                                                     $confirmMessageInHeader confirm dialogs / page render the message inside the header (`Confirm::$messageInHeader` wins when set)
     * @param bool                                                     $popoverMenus           2.4: menu / kebab partials render their panel as a native [popover] (top layer) by default
     * @param bool                                                     $formErrorsAfterWidget  2.10: the UiKit form theme prints a field's errors after its widget (default: Symfony's order, before)
     * @param string|null                                              $menuSemantics          2.28: default ARIA of popover menus (`menu` partial option `menu_semantics`); null = as 2.27
     * @param string                                                   $dialogHeight           2.31: `content` (default) = dialogs as tall as their content, capped; `size` = the size's height (2.29 / 2.30)
     * @param bool                                                     $contextMenus           2.54: kebab / row-action menus also open as a context menu of their row or card (right-click, keyboard, long press)
     * @param string                                                   $formActionsOrder       2.66: `primary_first` (default since 2.66.1) or `cancel_first` ({@see self::FORM_ACTIONS_ORDERS})
     * @param string                                                   $tabsOverflow           2.80: `none` (default) or `scroll_buttons` ({@see self::TABS_OVERFLOWS})
     * @param string                                                   $tabsOverflowStep       2.88: `page` (default) or `tab` ({@see self::TABS_OVERFLOW_STEPS})
     * @param string|null                                              $tabsCurrentMark        2.95: null (default, no mark attribute), `button` or `underline` ({@see self::TABS_CURRENT_MARKS})
     * @param string                                                   $toastsPlacement        2.97: `bottom-end` (default) or another of {@see self::TOASTS_PLACEMENTS}
     * @param bool                                                     $toastsInDialogs        2.97: the toast stack is the last row of an open modal dialog (default false)
     */
    public function __construct(
        private string $framework = 'bootstrap5',
        array $classes = [],
        private array $attributes = [],
        private array $partials = [],
        private array $tokens = [],
        private array $tokensDark = [],
        array $bundles = [],
        private bool $frameworkDefaults = true,
        array $pages = [],
        private bool $confirmMessageInHeader = false,
        private bool $popoverMenus = false,
        private bool $formErrorsAfterWidget = false,
        private ?string $menuSemantics = null,
        private string $dialogHeight = 'content',
        private bool $contextMenus = false,
        private string $formActionsOrder = 'primary_first',
        private string $tabsOverflow = 'none',
        private string $tabsOverflowStep = 'page',
        private ?string $tabsCurrentMark = null,
        private string $toastsPlacement = 'bottom-end',
        private bool $toastsInDialogs = false,
    ) {
        if (!\in_array($toastsPlacement, self::TOASTS_PLACEMENTS, true)) {
            throw new InvalidArgumentException(\sprintf('Invalid UiKit theme toasts.placement "%s": use %s.', $toastsPlacement, implode(', ', self::TOASTS_PLACEMENTS)));
        }
        if (null !== $menuSemantics && !\in_array($menuSemantics, self::MENU_SEMANTICS, true)) {
            throw new InvalidArgumentException(\sprintf('Invalid UiKit theme menu_semantics "%s": use null, "menu" or "disclosure".', $menuSemantics));
        }
        if (!\in_array($dialogHeight, self::DIALOG_HEIGHTS, true)) {
            throw new InvalidArgumentException(\sprintf('Invalid UiKit theme dialog.height "%s": use "content" or "size".', $dialogHeight));
        }
        if (!\in_array($formActionsOrder, self::FORM_ACTIONS_ORDERS, true)) {
            throw new InvalidArgumentException(\sprintf('Invalid UiKit theme form_actions_order "%s": use "cancel_first" or "primary_first".', $formActionsOrder));
        }
        if (!\in_array($tabsOverflow, self::TABS_OVERFLOWS, true)) {
            throw new InvalidArgumentException(\sprintf('Invalid UiKit theme tabs_overflow "%s": use "none", "scroll_buttons" or "more".', $tabsOverflow));
        }
        if (!\in_array($tabsOverflowStep, self::TABS_OVERFLOW_STEPS, true)) {
            throw new InvalidArgumentException(\sprintf('Invalid UiKit theme tabs_overflow_step "%s": use "page" or "tab".', $tabsOverflowStep));
        }
        if (null !== $tabsCurrentMark && !\in_array($tabsCurrentMark, self::TABS_CURRENT_MARKS, true)) {
            throw new InvalidArgumentException(\sprintf('Invalid UiKit theme tabs.current_mark "%s": use "button" or "underline".', $tabsCurrentMark));
        }
        $this->classes = $this->normalizeClasses($classes, 'classes');
        $this->pages = $this->normalizePages($pages, 'pages');
        $this->listHeaderActionsInFilters = $this->listBoolOption($pages, 'header_actions_in_filters');
        $this->listCardPrimaryActionMode = $this->listCardPrimaryActionModeOption($pages);
        $this->listEmptyEmbedded = $this->listBoolOption($pages, 'empty_embedded');
        $this->listFilters = $this->listFiltersOption($pages);
        $normalized = [];
        foreach ($bundles as $bundle => $data) {
            $this->assertBundleName((string) $bundle);
            $defaults = $data['framework_defaults'] ?? null;
            if (null !== $defaults && !\is_bool($defaults)) {
                throw new InvalidArgumentException(\sprintf('Invalid UiKit theme bundles.%s.framework_defaults: a boolean is expected.', $bundle));
            }
            /** @var array<string, mixed> $bundleClasses */
            $bundleClasses = $data['classes'] ?? [];
            /** @var array<string, array<string, string|int|float|bool|null>> $bundleAttributes */
            $bundleAttributes = $data['attributes'] ?? [];
            /** @var array<string, string> $bundlePartials */
            $bundlePartials = $data['partials'] ?? [];
            /** @var array<string, string> $bundleTokens */
            $bundleTokens = $data['tokens'] ?? [];
            /** @var array<string, string> $bundleTokensDark */
            $bundleTokensDark = $data['tokens_dark'] ?? [];
            /** @var array<string, array<string, mixed>> $bundlePages */
            $bundlePages = $data['pages'] ?? [];
            $normalized[(string) $bundle] = [
                'classes' => $this->normalizeClasses($bundleClasses, 'bundles.'.$bundle.'.classes'),
                'framework_defaults' => $defaults,
                'attributes' => $bundleAttributes,
                'partials' => $bundlePartials,
                'tokens' => $bundleTokens,
                'tokens_dark' => $bundleTokensDark,
                'pages' => $this->normalizePages($bundlePages, 'bundles.'.$bundle.'.pages'),
            ];
        }
        $this->bundles = $normalized;
        $bundlePageAttributes = [];
        foreach ($normalized as $data) {
            $bundlePageAttributes = [...$bundlePageAttributes, ...array_column($data['pages'], 'attributes')];
        }
        foreach ([$attributes, ...array_column($normalized, 'attributes'), ...array_column($this->pages, 'attributes'), ...$bundlePageAttributes] as $map) {
            foreach ($map as $slot => $attrs) {
                ThemeSlots::semantic($slot);
                foreach (array_keys($attrs) as $name) {
                    $this->assertAttributeName($name);
                }
            }
        }
        foreach ([$partials, ...array_column($normalized, 'partials')] as $map) {
            foreach (array_keys($map) as $name) {
                $this->assertPartialName($name);
            }
        }
        foreach ([$tokens, $tokensDark, ...array_map(static fn (array $b): array => array_merge($b['tokens'], $b['tokens_dark']), $normalized)] as $map) {
            foreach ($map as $name => $value) {
                $this->assertToken($name, $value);
            }
        }
    }

    /**
     * Build from the processed `nowo_ui_kit.theme` config.
     *
     * @param array<string, mixed> $theme
     *
     * @return self Fluent interface
     */
    public static function fromConfig(string $framework, array $theme): self
    {
        /** @var array<string, mixed> $classes */
        $classes = $theme['classes'] ?? [];
        /** @var array<string, array<string, string|int|float|bool|null>> $attributes */
        $attributes = $theme['attributes'] ?? [];
        /** @var array<string, string> $partials */
        $partials = $theme['partials'] ?? [];
        /** @var array<string, string> $tokens */
        $tokens = $theme['tokens'] ?? [];
        /** @var array<string, string> $tokensDark */
        $tokensDark = $theme['tokens_dark'] ?? [];
        /** @var array<string, array<string, mixed>> $bundles */
        $bundles = $theme['bundles'] ?? [];
        /** @var array<string, array<string, mixed>> $pages */
        $pages = $theme['pages'] ?? [];

        return new self($framework, $classes, $attributes, $partials, $tokens, $tokensDark, $bundles, false !== ($theme['framework_defaults'] ?? true), $pages, true === ($theme['confirm_message_in_header'] ?? false), true === ($theme['popover_menus'] ?? false), true === ($theme['form_errors_after_widget'] ?? false), self::menuSemanticsOption($theme['menu_semantics'] ?? null), self::dialogHeightOption($theme['dialog'] ?? null), true === ($theme['context_menus'] ?? false), self::formActionsOrderOption($theme['form_actions_order'] ?? null), self::tabsOverflowOption($theme['tabs_overflow'] ?? null), self::tabsOverflowStepOption($theme['tabs_overflow_step'] ?? null), self::tabsCurrentMarkOption($theme['tabs'] ?? null), self::toastsPlacementOption($theme['toasts'] ?? null), \is_array($theme['toasts'] ?? null) && true === ($theme['toasts']['in_dialogs'] ?? false));
    }

    /**
     * `theme.tabs.current_mark` from the processed config (2.95; missing or null = null, no mark attribute).
     */
    private static function tabsCurrentMarkOption(mixed $tabs): ?string
    {
        $mark = \is_array($tabs) ? ($tabs['current_mark'] ?? null) : null;
        if (null === $mark) {
            return null;
        }
        if (!\is_string($mark) || !\in_array($mark, self::TABS_CURRENT_MARKS, true)) {
            throw new InvalidArgumentException(\sprintf('Invalid UiKit theme tabs.current_mark "%s": use "button" or "underline".', \is_string($mark) ? $mark : get_debug_type($mark)));
        }

        return $mark;
    }

    /**
     * `theme.toasts.placement` from the processed config (2.97; missing = `bottom-end`).
     */
    private static function toastsPlacementOption(mixed $toasts): string
    {
        $placement = \is_array($toasts) ? ($toasts['placement'] ?? 'bottom-end') : 'bottom-end';
        if (!\is_string($placement) || !\in_array($placement, self::TOASTS_PLACEMENTS, true)) {
            throw new InvalidArgumentException(\sprintf('Invalid UiKit theme toasts.placement "%s": use %s.', \is_string($placement) ? $placement : get_debug_type($placement), implode(', ', self::TOASTS_PLACEMENTS)));
        }

        return $placement;
    }

    /**
     * `theme.dialog.height` from the processed config (2.31; missing = `content`).
     */
    private static function dialogHeightOption(mixed $dialog): string
    {
        $height = \is_array($dialog) ? ($dialog['height'] ?? 'content') : 'content';
        if (!\is_string($height) || !\in_array($height, self::DIALOG_HEIGHTS, true)) {
            throw new InvalidArgumentException(\sprintf('Invalid UiKit theme dialog.height "%s": use "content" or "size".', \is_string($height) ? $height : get_debug_type($height)));
        }

        return $height;
    }

    /**
     * `theme.form_actions_order` from the processed config (2.66; missing = `primary_first` since 2.66.1).
     */
    private static function formActionsOrderOption(mixed $order): string
    {
        $order ??= 'primary_first';
        if (!\is_string($order) || !\in_array($order, self::FORM_ACTIONS_ORDERS, true)) {
            throw new InvalidArgumentException(\sprintf('Invalid UiKit theme form_actions_order "%s": use "cancel_first" or "primary_first".', \is_string($order) ? $order : get_debug_type($order)));
        }

        return $order;
    }

    /**
     * `theme.tabs_overflow` from the processed config (2.80; missing = `none`).
     */
    private static function tabsOverflowOption(mixed $overflow): string
    {
        $overflow ??= 'none';
        if (!\is_string($overflow) || !\in_array($overflow, self::TABS_OVERFLOWS, true)) {
            throw new InvalidArgumentException(\sprintf('Invalid UiKit theme tabs_overflow "%s": use "none", "scroll_buttons" or "more".', \is_string($overflow) ? $overflow : get_debug_type($overflow)));
        }

        return $overflow;
    }

    /**
     * `theme.tabs_overflow_step` from the processed config (2.88; missing = `page`).
     */
    private static function tabsOverflowStepOption(mixed $step): string
    {
        $step ??= 'page';
        if (!\is_string($step) || !\in_array($step, self::TABS_OVERFLOW_STEPS, true)) {
            throw new InvalidArgumentException(\sprintf('Invalid UiKit theme tabs_overflow_step "%s": use "page" or "tab".', \is_string($step) ? $step : get_debug_type($step)));
        }

        return $step;
    }

    /**
     * Height of the kit dialogs (`theme.dialog.height`, 2.31): `content` (default, dialog rule v2) or `size` (2.29 / 2.30).
     */
    public function dialogHeight(): string
    {
        return $this->dialogHeight;
    }

    /**
     * Validates `theme.menu_semantics` from the processed config.
     */
    private static function menuSemanticsOption(mixed $value): ?string
    {
        if (null === $value) {
            return null;
        }
        if (!\is_string($value) || !\in_array($value, self::MENU_SEMANTICS, true)) {
            throw new InvalidArgumentException(\sprintf('Invalid UiKit theme menu_semantics "%s": use null, "menu" or "disclosure".', get_debug_type($value)));
        }

        return $value;
    }

    /**
     * Default ARIA semantics of popover menus with items (`theme.menu_semantics`, 2.28): null keeps the 2.27 markup,
     * `menu` = APG menu button (role="menu" / menuitem, arrow keys), `disclosure` = no aria-haspopup. The `menu`
     * partial's `menu_semantics` option wins.
     */
    public function menuSemantics(): ?string
    {
        return $this->menuSemantics;
    }

    public function framework(): string
    {
        return $this->framework;
    }

    /**
     * Full class list of a slot: semantic + framework defaults (unless dropped for the slot) + host (or bundle)
     * classes, de-duplicated.
     *
     * @param string|null $framework css_framework override (partials that accept `framework`)
     * @param string|null $page      page type of the scaffold rendering the slot ({@see ThemeSlots::PAGE_TYPES})
     * @param bool        $defaults  false (2.3, host-only mode): never the UiKit framework defaults, only the semantic
     *                               and host / bundle classes (e.g. a compact control inside a host widget)
     */
    public function classFor(string $slot, ?string $bundle = null, ?string $framework = null, ?string $page = null, bool $defaults = true): string
    {
        $framework = null !== $framework && '' !== trim($framework) ? trim($framework) : $this->framework;
        $defaults = $defaults && $this->frameworkDefaults($slot, $bundle, $page) ? ThemeSlots::defaults($slot, $framework) : '';

        return $this->merge(ThemeSlots::semantic($slot), $defaults, $this->extraClasses($slot, $bundle, $page));
    }

    /**
     * Only the host / page-type / bundle classes of a slot ('' when none): the bundle entry, else the page-type
     * entry, else the host entry. Used by the 1.x partials, which keep their macro classes and append these.
     */
    public function extraClasses(string $slot, ?string $bundle = null, ?string $page = null): string
    {
        ThemeSlots::semantic($slot);
        $bundleClasses = null !== $bundle ? ($this->bundles[$bundle]['classes'] ?? []) : [];
        $bundlePageClasses = $this->bundlePageData($bundle, $page)['classes'] ?? [];
        $pageClasses = $this->pageData($page)['classes'] ?? [];

        return $this->merge(($bundlePageClasses[$slot] ?? $bundleClasses[$slot] ?? $pageClasses[$slot] ?? $this->classes[$slot] ?? [''])[0]);
    }

    /**
     * Whether the UiKit framework defaults apply to a slot: bundle page-type slot entry > bundle slot entry > bundle
     * page-type `framework_defaults` > bundle `framework_defaults` > page-type slot entry > page-type
     * `framework_defaults` > host slot entry > host `framework_defaults`.
     */
    public function frameworkDefaults(string $slot, ?string $bundle = null, ?string $page = null): bool
    {
        ThemeSlots::semantic($slot);
        $data = null !== $bundle ? ($this->bundles[$bundle] ?? null) : null;
        $pageData = $this->pageData($page);
        $bundlePage = $this->bundlePageData($bundle, $page);

        return $bundlePage['classes'][$slot][1] ?? $data['classes'][$slot][1] ?? $bundlePage['framework_defaults'] ?? $data['framework_defaults'] ?? $pageData['classes'][$slot][1] ?? $pageData['framework_defaults'] ?? $this->classes[$slot][1] ?? $this->frameworkDefaults;
    }

    /**
     * Classes of a slot printed by a 1.x partial from a `ui.*` macro: the macro classes + host / bundle classes
     * (exactly as 1.x when the framework defaults apply); when they are dropped for the slot, only the `nowo-ui-*`
     * and `is-*` classes of the macro are kept, plus the slot's semantic and host / bundle classes.
     */
    public function macroClasses(string $slot, string|Stringable $macroClasses, ?string $bundle = null, ?string $page = null): string
    {
        $extra = $this->extraClasses($slot, $bundle, $page);
        if ($this->frameworkDefaults($slot, $bundle, $page)) {
            return $macroClasses.('' !== $extra ? ' '.$extra : '');
        }
        $kept = array_filter(preg_split('/\s+/', trim((string) $macroClasses)) ?: [], static fn (string $c): bool => str_starts_with($c, 'nowo-ui-') || str_starts_with($c, 'is-'));

        return $this->merge(ThemeSlots::semantic($slot), implode(' ', $kept), $extra);
    }

    /**
     * Slot attributes (host, then page type, then bundle, then bundle page type merged over them).
     *
     * @param array<string, string|int|float|bool|null> $extra attributes merged last (call site)
     *
     * @return array<string, string|int|float|bool|null>
     */
    public function attributesFor(string $slot, ?string $bundle = null, array $extra = [], ?string $page = null): array
    {
        ThemeSlots::semantic($slot);
        $bundleAttributes = null !== $bundle ? ($this->bundles[$bundle]['attributes'] ?? []) : [];
        $pageAttributes = $this->pageData($page)['attributes'] ?? [];
        $bundlePageAttributes = $this->bundlePageData($bundle, $page)['attributes'] ?? [];

        return array_merge($this->attributes[$slot] ?? [], $pageAttributes[$slot] ?? [], $bundleAttributes[$slot] ?? [], $bundlePageAttributes[$slot] ?? [], $extra);
    }

    /**
     * Rendered, escaped attribute string with a leading space per attribute ('' when none).
     *
     * @param array<string, string|int|float|bool|null> $extra
     */
    public function renderAttributes(string $slot, ?string $bundle = null, array $extra = [], ?string $page = null): string
    {
        return $this->renderAttributeMap($this->attributesFor($slot, $bundle, $extra, $page));
    }

    /**
     * Rendered, escaped attribute string of a plain attribute map (page model `attributes`, call-site hashes).
     *
     * @param array<array-key, mixed> $attributes true = bare attribute, false / null = omitted; no on* handlers
     */
    public function renderAttributeMap(array $attributes): string
    {
        $html = '';
        foreach ($attributes as $name => $value) {
            $name = (string) $name;
            $this->assertAttributeName($name);
            if (null === $value || false === $value) {
                continue;
            }
            if (!\is_scalar($value)) {
                throw new InvalidArgumentException(\sprintf('Invalid UiKit attribute "%s": values are strings, numbers, booleans or null.', $name));
            }
            $html .= ' '.$name;
            if (true !== $value) {
                $html .= '="'.htmlspecialchars((string) $value, \ENT_QUOTES | \ENT_SUBSTITUTE, 'UTF-8').'"';
            }
        }

        return $html;
    }

    /**
     * Whether a link target runs script when followed (2.34, {@see SafeHref::runsScript()}), for templates: the `tree`
     * and `back_link` partials, the second of which also renders without this bundle's Twig extension.
     */
    public function hrefRunsScript(mixed $href): bool
    {
        return SafeHref::runsScript($href);
    }

    /**
     * Template of a partial: bundle override > host override > UiKit default.
     */
    public function partial(string $name, ?string $bundle = null): string
    {
        $this->assertPartialName($name);
        $bundlePartials = null !== $bundle ? ($this->bundles[$bundle]['partials'] ?? []) : [];

        return $bundlePartials[$name] ?? $this->partials[$name] ?? ThemeSlots::PARTIALS[$name];
    }

    public function hasTokens(): bool
    {
        if ([] !== $this->tokens || [] !== $this->tokensDark || null !== $this->listFilters->gridColumns() || 'size' === $this->dialogHeight) {
            return true;
        }
        foreach ($this->bundles as $bundle) {
            if ([] !== $bundle['tokens'] || [] !== $bundle['tokens_dark']) {
                return true;
            }
        }

        return false;
    }

    /**
     * Token stylesheet text ('' without tokens): host `:root` (+ light-only `:root:where(:not([data-theme=dark]))`
     * for {@see self::LIGHT_ONLY_TOKENS}, 2.15.4) + `[data-theme="dark"]` blocks, then the bundle scopes. Values are validated at construction (no `{`, `}`, `;`, `<`, `>`, `\`, CSS comment delimiters). The host blocks have the same
     * specificity as the appearance SPI blocks (`:root` / `[data-theme="dark"]`), so the appearance printed after
     * them (`nowo_ui_tokens()`) overrides the host defaults.
     */
    public function tokensCss(): string
    {
        $blocks = [];
        [$shared, $light] = $this->splitLightOnly($this->tokens);
        $gridColumns = $this->listFilters->gridColumns();
        if (null !== $gridColumns && !isset($this->tokens[ListFiltersOptions::GRID_TOKEN]) && !isset($this->tokens['--nowo-ui-'.ListFiltersOptions::GRID_TOKEN])) {
            // 2.30: `pages.list.filters.grid` track list (an explicit `tokens` entry wins)
            $shared[ListFiltersOptions::GRID_TOKEN] = $gridColumns;
        }
        if ('size' === $this->dialogHeight && !isset($this->tokens[self::DIALOG_FILL_TOKEN]) && !isset($this->tokens['--nowo-ui-'.self::DIALOG_FILL_TOKEN])) {
            // 2.31: `dialog.height: size` keeps the 2.29 / 2.30 dialog height (an explicit `tokens` entry wins)
            $shared[self::DIALOG_FILL_TOKEN] = '1';
        }
        $blocks[] = $this->block(':root', $shared);
        $blocks[] = $this->block(self::LIGHT_ROOT, $light);
        $blocks[] = $this->block('[data-theme="dark"]', $this->tokensDark);
        foreach ($this->bundles as $bundle => $data) {
            $scope = '[data-nowo-ui-bundle="'.$bundle.'"]';
            [$shared, $light] = $this->splitLightOnly($data['tokens']);
            $blocks[] = $this->block($scope, $shared);
            $blocks[] = $this->block($scope.':where(:not([data-theme=dark], [data-theme=dark] *))', $light);
            $blocks[] = $this->block('[data-theme="dark"] '.$scope, $data['tokens_dark']);
        }

        return implode("\n", array_filter($blocks, static fn (string $b): bool => '' !== $b));
    }

    /**
     * Whether a `tokens` entry applies in light mode only (2.15.4, {@see self::LIGHT_ONLY_TOKENS}).
     */
    public static function isLightOnlyToken(string $name): bool
    {
        return \in_array(self::normalizeTokenName($name), self::LIGHT_ONLY_TOKENS, true);
    }

    /**
     * Normalises a token key: accepts `primary` or `--nowo-ui-primary`, returns `primary`.
     */
    public static function normalizeTokenName(string $name): string
    {
        return str_starts_with($name, '--nowo-ui-') ? substr($name, \strlen('--nowo-ui-')) : $name;
    }

    /**
     * Error message for an invalid token, null when valid.
     */
    public static function tokenError(string $name, mixed $value): ?string
    {
        if (1 !== preg_match('/^[a-z0-9][a-z0-9-]*$/', self::normalizeTokenName($name))) {
            return \sprintf('token name "%s" must be lowercase letters, digits and "-" (written without or with the "--nowo-ui-" prefix).', $name);
        }
        if (!\is_string($value) && !\is_int($value) && !\is_float($value)) {
            return \sprintf('token "%s" must be a string or a number, %s given.', $name, get_debug_type($value));
        }
        $value = trim((string) $value);
        // 2.30 (audit GD-L1): `/*` / `*/` would open or close a CSS comment and swallow the rest of the token stylesheet
        if ('' === $value || 1 === preg_match('/[{};<>\\\\]/', $value) || 1 === preg_match('#/\*|\*/#', $value)) {
            return \sprintf('token "%s" has an empty or unsafe value ("{", "}", ";", "<", ">", "\\", "/*" and "*/" are not allowed).', $name);
        }

        return null;
    }

    /**
     * Error message for an invalid class entry, null when valid. An entry is a class string, a list of classes, or
     * `{value: string|list, framework_defaults: bool}`. Any printable character is allowed (Tailwind arbitrary and
     * child variants such as `[&>li]:mt-1` or `content-['·']`): class lists are always printed HTML-escaped inside
     * a quoted `class` attribute, so `"`, `'`, `<`, `>` and `&` cannot leave the attribute. Control characters (other
     * than whitespace) and invalid UTF-8 are refused.
     */
    public static function classEntryError(mixed $entry): ?string
    {
        if (\is_array($entry) && !array_is_list($entry)) {
            $unknown = array_diff(array_map(strval(...), array_keys($entry)), self::CLASS_ENTRY_KEYS);
            if ([] !== $unknown) {
                return \sprintf('unknown key(s) "%s" (use "value" and "framework_defaults").', implode('", "', $unknown));
            }
            if (isset($entry['framework_defaults']) && !\is_bool($entry['framework_defaults'])) {
                return '"framework_defaults" must be a boolean.';
            }
            $entry = $entry['value'] ?? '';
        }
        if (\is_array($entry)) {
            foreach ($entry as $class) {
                if (!\is_string($class)) {
                    return 'class lists are strings or lists of strings.';
                }
            }
            $entry = implode(' ', $entry);
        }
        if (!\is_string($entry)) {
            return 'class lists are strings or lists of strings.';
        }
        if (1 !== preg_match('//u', $entry) || 1 === preg_match('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/', $entry)) {
            return 'class lists must be valid UTF-8 without control characters.';
        }

        return null;
    }

    /**
     * Normalises a valid class entry to [classes, framework defaults (null = inherit)].
     *
     * @return array{0: string, 1: bool|null}
     */
    public static function normalizeClassEntry(mixed $entry): array
    {
        $defaults = null;
        if (\is_array($entry) && !array_is_list($entry)) {
            $defaults = isset($entry['framework_defaults']) ? (bool) $entry['framework_defaults'] : null;
            $entry = $entry['value'] ?? '';
        }
        if (\is_array($entry)) {
            $entry = implode(' ', array_map(static fn (mixed $c): string => \is_scalar($c) ? (string) $c : '', $entry));
        }

        return [trim(\is_scalar($entry) ? (string) $entry : ''), $defaults];
    }

    /**
     * Error message for an invalid attribute name, null when valid (`on*` handlers are refused: CSP).
     */
    public static function attributeNameError(string $name): ?string
    {
        if (1 !== preg_match(self::ATTRIBUTE_NAME, $name)) {
            return \sprintf('"%s" is not a valid attribute name.', $name);
        }
        if (str_starts_with(strtolower($name), 'on')) {
            return \sprintf('inline event handler attribute "%s" is not allowed (CSP); use a Stimulus controller or data attribute.', $name);
        }

        return null;
    }

    /**
     * @param array<string, string> $tokens
     *
     * @return array{0: array<string, string>, 1: array<string, string>} [both modes, light only]
     */
    private function splitLightOnly(array $tokens): array
    {
        $shared = [];
        $light = [];
        foreach ($tokens as $name => $value) {
            if (self::isLightOnlyToken((string) $name)) {
                $light[$name] = $value;
            } else {
                $shared[$name] = $value;
            }
        }

        return [$shared, $light];
    }

    /**
     * @param array<string, string> $tokens
     */
    private function block(string $selector, array $tokens): string
    {
        if ([] === $tokens) {
            return '';
        }
        $lines = [$selector.' {'];
        foreach ($tokens as $name => $value) {
            $lines[] = \sprintf('  --nowo-ui-%s: %s;', self::normalizeTokenName((string) $name), trim((string) $value));
        }
        $lines[] = '}';

        return implode("\n", $lines);
    }

    /**
     * @param array<string, mixed> $classes
     *
     * @return array<string, array{0: string, 1: bool|null}>
     */
    private function normalizeClasses(array $classes, string $path): array
    {
        $normalized = [];
        foreach ($classes as $slot => $entry) {
            ThemeSlots::semantic((string) $slot);
            $error = self::classEntryError($entry);
            if (null !== $error) {
                throw new InvalidArgumentException(\sprintf('Invalid UiKit theme %s.%s: %s', $path, $slot, $error));
            }
            $normalized[(string) $slot] = self::normalizeClassEntry($entry);
        }

        return $normalized;
    }

    /**
     * @param array<string, array<string, mixed>> $pages
     * @param string                              $path  config path of the map (`pages`, `bundles.<Bundle>.pages`)
     *
     * @return array<string, array{classes: array<string, array{0: string, 1: bool|null}>, framework_defaults: bool|null, attributes: array<string, array<string, string|int|float|bool|null>>}>
     */
    private function normalizePages(array $pages, string $path): array
    {
        $normalized = [];
        foreach ($pages as $page => $data) {
            $page = (string) $page;
            $error = self::pageTypeError($page);
            if (null !== $error) {
                throw new InvalidArgumentException('Invalid UiKit theme '.$path.' key: '.$error);
            }
            $defaults = $data['framework_defaults'] ?? null;
            if (null !== $defaults && !\is_bool($defaults)) {
                throw new InvalidArgumentException(\sprintf('Invalid UiKit theme %s.%s.framework_defaults: a boolean is expected.', $path, $page));
            }
            /** @var array<string, mixed> $pageClasses */
            $pageClasses = $data['classes'] ?? [];
            /** @var array<string, array<string, string|int|float|bool|null>> $pageAttributes */
            $pageAttributes = $data['attributes'] ?? [];
            $normalized[$page] = [
                'classes' => $this->normalizeClasses($pageClasses, $path.'.'.$page.'.classes'),
                'framework_defaults' => $defaults,
                'attributes' => $pageAttributes,
            ];
        }

        return $normalized;
    }

    /**
     * Whether list scaffolds render the page-header actions at the end of the filter row
     * (`theme.pages.list.header_actions_in_filters`; `ListPage::$headerActionsInFilters` wins when set).
     */
    public function listHeaderActionsInFilters(): bool
    {
        return $this->listHeaderActionsInFilters;
    }

    /**
     * Whether kit list cards draw the header actions marked `View\Action::$cardPrimary` again at their top right
     * (`theme.pages.list.card_primary_action`, CARD-PRIMARY, default false): the list scaffold's table card and the card
     * a `DashboardPage::$primaryCard` names. `ListPage` / `DashboardPage::$cardPrimaryAction` wins when set. True for
     * the mode `on` only (2.93: `never` is false here and {@see self::listCardPrimaryActionNever()} true).
     */
    public function listCardPrimaryAction(): bool
    {
        return 'on' === $this->listCardPrimaryActionMode;
    }

    /**
     * The host mode of the card copy (`theme.pages.list.card_primary_action`, 2.93): `off` (default), `on` or `never`
     * ({@see self::CARD_PRIMARY_ACTION_MODES}). {@see self::listCardPrimaryAction()} is true for `on` only.
     */
    public function listCardPrimaryActionMode(): string
    {
        return $this->listCardPrimaryActionMode;
    }

    /**
     * Whether the host turned the card copy off everywhere (`card_primary_action: never`, 2.93): it wins over
     * `ListPage` / `DashboardPage::$cardPrimaryAction` and over a kit's own value; the page-header action stays.
     */
    public function listCardPrimaryActionNever(): bool
    {
        return 'never' === $this->listCardPrimaryActionMode;
    }

    /**
     * Whether the list scaffold renders its empty state flat inside the list card (`theme.pages.list.empty_embedded`,
     * Beacon UX audit v1.200 #20, default false): the `empty` partial option `embedded` (slot `empty_embedded`).
     * `ListPage::$emptyEmbedded` wins when set.
     */
    public function listEmptyEmbedded(): bool
    {
        return $this->listEmptyEmbedded;
    }

    /**
     * Host options of the list scaffold filters (`theme.pages.list.filters`, 2.30; defaults = the 2.29 output).
     */
    public function listFilters(): ListFiltersOptions
    {
        return $this->listFilters;
    }

    /**
     * Order of the form actions row (`theme.form_actions_order`, 2.66): `primary_first` (default since 2.66.1, the
     * 2.65 order of the form scaffold) = primary, secondary actions, Cancel; `cancel_first` (opt-in) = Cancel,
     * secondary actions, then the primary last. Read by the form scaffold and the `form_actions` partial (its `order`
     * option wins; a row whose Cancel closes a dialog keeps Cancel first). The DOM order is the visual and focus order.
     */
    public function formActionsOrder(): string
    {
        return $this->formActionsOrder;
    }

    /**
     * Default overflow handling of the `tabs` partial (`theme.tabs_overflow`, 2.80): `none` (default, the 2.79 markup)
     * or `scroll_buttons` (one scrolling row with chevron buttons and edge fades) or, 2.85, `more` (priority+: the tabs
     * that do not fit move into a trailing "More" menu). The partial option `overflow` wins;
     * the `scripts` partial loads the opt-in `tabs-overflow` runtime when this is not `none`.
     */
    public function tabsOverflow(): string
    {
        return $this->tabsOverflow;
    }

    /**
     * How the chevrons of a `scroll_buttons` row move it (`theme.tabs_overflow_step`, 2.88): `page` (default, by whole
     * tabs, the 2.83 behaviour) or `tab` (one tab per click, press-and-hold repeats). The partial option `overflow_step` wins.
     */
    public function tabsOverflowStep(): string
    {
        return $this->tabsOverflowStep;
    }

    /**
     * How every tab row marks its current tab (`theme.tabs.current_mark`, 2.95): null (default: not configured, no
     * attribute, the 2.94 look), `button` (filled and bordered) or `underline` (a real bottom border). The kit layouts
     * print a configured mark on `<html data-nowo-ui-tab-mark>`.
     */
    public function tabsCurrentMark(): ?string
    {
        return $this->tabsCurrentMark;
    }

    /**
     * Where the toast stack stands (`theme.toasts.placement`, 2.97; default `bottom-end`, {@see self::TOASTS_PLACEMENTS}).
     * The `toasts` partial option `toast_placement` wins.
     */
    public function toastsPlacement(): string
    {
        return $this->toastsPlacement;
    }

    /**
     * Whether toasts show as the last row of an open modal dialog (`theme.toasts.in_dialogs`, 2.97; default false). The
     * `toasts` partial option `toast_in_dialogs` wins.
     */
    public function toastsInDialogs(): bool
    {
        return $this->toastsInDialogs;
    }

    /**
     * 2.95: ` data-nowo-ui-tab-mark="<mark>"` for the kit layouts' `<html>`, or '' when no mark is configured or the
     * `document` slot attributes (global or of the bundle) already set it, so the attribute is never printed twice.
     */
    public function tabMarkAttribute(?string $bundle = null): string
    {
        if (null === $this->tabsCurrentMark || \array_key_exists(self::TAB_MARK_ATTRIBUTE, $this->attributesFor('document', $bundle))) {
            return '';
        }

        return ' '.self::TAB_MARK_ATTRIBUTE.'="'.$this->tabsCurrentMark.'"';
    }

    /**
     * Whether confirm dialogs and the full-page confirm render the message inside the header, under the title
     * (`theme.confirm_message_in_header`; `Confirm::$messageInHeader` wins when set).
     */
    public function confirmMessageInHeader(): bool
    {
        return $this->confirmMessageInHeader;
    }

    /**
     * Whether the menu / kebab partials render their panel as a native `[popover]` in the browser top layer when the
     * caller does not pass `popover` (`theme.popover_menus`, 2.4; default false: `<details>` disclosure).
     */
    public function popoverMenus(): bool
    {
        return $this->popoverMenus;
    }

    /**
     * Whether the kebab / row-action partials mark their menu as the context menu of the row or card around them
     * when the caller does not pass `context_menu` (`theme.context_menus`, 2.54; default false). The `scripts` partial
     * then also loads the opt-in `context-menu` runtime.
     */
    public function contextMenus(): bool
    {
        return $this->contextMenus;
    }

    /**
     * Whether the UiKit form theme (`form/nowo_ui_layout.html.twig`) prints a field's errors right after its widget
     * instead of between the label and the widget (`theme.form_errors_after_widget`, 2.10; default false).
     */
    public function formErrorsAfterWidget(): bool
    {
        return $this->formErrorsAfterWidget;
    }

    /**
     * @param array<string, array<string, mixed>> $pages
     */
    private function listBoolOption(array $pages, string $option): bool
    {
        foreach ($pages as $page => $data) {
            $value = $data[$option] ?? null;
            if (null === $value) {
                continue;
            }
            if ('list' !== (string) $page || !\is_bool($value)) {
                throw new InvalidArgumentException(\sprintf('Invalid UiKit theme pages.%s.%s: a boolean, on the list page type only.', $page, $option));
            }
        }

        return true === ($pages['list'][$option] ?? null);
    }

    /**
     * `pages.list.card_primary_action`: one of {@see self::CARD_PRIMARY_ACTION_MODES}, or a boolean (true = on,
     * false = off, the 2.92 values), on the list page type only; unset = off.
     *
     * @param array<string, array<string, mixed>> $pages
     */
    private function listCardPrimaryActionModeOption(array $pages): string
    {
        $mode = 'off';
        foreach ($pages as $page => $data) {
            $value = $data['card_primary_action'] ?? null;
            if (null === $value) {
                continue;
            }
            if (\is_bool($value)) {
                $value = $value ? 'on' : 'off';
            }
            if ('list' !== (string) $page || !\in_array($value, self::CARD_PRIMARY_ACTION_MODES, true)) {
                throw new InvalidArgumentException(\sprintf('Invalid UiKit theme pages.%s.card_primary_action: "off", "on" or "never" (or a boolean: true = on, false = off), on the list page type only.', $page));
            }
            $mode = $value;
        }

        return $mode;
    }

    /**
     * @param array<string, array<string, mixed>> $pages
     */
    private function listFiltersOption(array $pages): ListFiltersOptions
    {
        foreach ($pages as $page => $data) {
            if (isset($data['filters']) && 'list' !== (string) $page) {
                throw new InvalidArgumentException(\sprintf('Invalid UiKit theme pages.%s.filters: on the list page type only.', $page));
            }
        }
        $config = $pages['list']['filters'] ?? [];
        if (!\is_array($config)) {
            throw new InvalidArgumentException('Invalid UiKit theme pages.list.filters: a map is expected.');
        }
        try {
            return ListFiltersOptions::fromConfig($config);
        } catch (InvalidArgumentException $e) {
            throw new InvalidArgumentException('Invalid UiKit theme pages.list.filters: '.$e->getMessage(), 0, $e);
        }
    }

    /**
     * Error message for an unknown page type, null when valid.
     */
    public static function pageTypeError(string $page): ?string
    {
        if (!\in_array($page, ThemeSlots::PAGE_TYPES, true)) {
            return \sprintf('unknown page type "%s" (known: %s).', $page, implode(', ', ThemeSlots::PAGE_TYPES));
        }

        return null;
    }

    /**
     * @return array{classes: array<string, array{0: string, 1: bool|null}>, framework_defaults: bool|null, attributes: array<string, array<string, string|int|float|bool|null>>}|null
     */
    private function pageData(?string $page): ?array
    {
        return null !== $page ? ($this->pages[$page] ?? null) : null;
    }

    /**
     * @return array{classes: array<string, array{0: string, 1: bool|null}>, framework_defaults: bool|null, attributes: array<string, array<string, string|int|float|bool|null>>}|null
     */
    private function bundlePageData(?string $bundle, ?string $page): ?array
    {
        return null !== $bundle && null !== $page ? ($this->bundles[$bundle]['pages'][$page] ?? null) : null;
    }

    private function merge(string ...$parts): string
    {
        $tokens = [];
        foreach ($parts as $part) {
            foreach (preg_split('/\s+/', trim($part)) ?: [] as $class) {
                if ('' !== $class) {
                    $tokens[$class] = true;
                }
            }
        }

        return implode(' ', array_keys($tokens));
    }

    private function assertAttributeName(string $name): void
    {
        $error = self::attributeNameError($name);
        if (null !== $error) {
            throw new InvalidArgumentException('Invalid UiKit theme attribute: '.$error);
        }
    }

    private function assertPartialName(string $name): void
    {
        if (!isset(ThemeSlots::PARTIALS[$name])) {
            throw new InvalidArgumentException(\sprintf('Unknown UiKit theme partial "%s" (known: %s).', $name, implode(', ', ThemeSlots::partialNames())));
        }
    }

    private function assertToken(string $name, mixed $value): void
    {
        $error = self::tokenError($name, $value);
        if (null !== $error) {
            throw new InvalidArgumentException('Invalid UiKit theme token: '.$error);
        }
    }

    private function assertBundleName(string $bundle): void
    {
        if (1 !== preg_match('/^[A-Za-z][A-Za-z0-9_]*$/', $bundle)) {
            throw new InvalidArgumentException(\sprintf('Invalid UiKit theme bundle key "%s" (bundle class short name, e.g. NowoHttpLogBundle).', $bundle));
        }
    }
}
