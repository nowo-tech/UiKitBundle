<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Tests\Unit\PageContract;

use InvalidArgumentException;
use PHPUnit\Framework\TestCase;
use Symfony\Component\DomCrawler\Crawler;
use Twig\Error\RuntimeError;

/**
 * 2.90: the app shell's header priority «more» menu (`header_end_items`, `header_overflow_at`), disclosure semantics of
 * popover `content` menus, and the menu toggle badge (`toggle_badge`, `toggle_badge_label`, `panel_attr`).
 */
final class HeaderMore290Test extends TestCase
{
    private const OPEN = "{{ include(nowo_ui_partial('app_shell_open'), opts) }}";

    /**
     * @return list<array<string, mixed>>
     */
    private static function items(): array
    {
        return [
            ['key' => 'theme', 'html' => '<button type="button" aria-label="Theme">T</button>', 'overflow' => true, 'label' => 'Theme <&>'],
            ['key' => 'search', 'html' => '<a href="/s">Search</a>'],
            ['key' => 'locale', 'html' => '<button type="button">EN</button>', 'overflow' => true, 'label' => 'Language'],
            ['key' => 'notifications', 'html' => '<a href="/n">N<span data-nowo-ui-badge="2">2</span></a>', 'overflow' => true],
            ['key' => 'user', 'html' => '<a href="/me">Me</a>'],
        ];
    }

    /**
     * @param array<string, mixed> $opts
     */
    private function shell(array $opts): string
    {
        return PageContractTwig::create(['t' => self::OPEN])->render('t', ['opts' => $opts + ['brand' => 'Acme', 'show_user_menu' => false]]);
    }

    private function header(string $html): Crawler
    {
        return (new Crawler($html))->filter('.nowo-ui-header__end');
    }

    public function testRowItemsThenToggleThenPanelInDomOrder(): void
    {
        $html = $this->shell(['header_end' => '<a href="/raw" id="raw">Raw</a>', 'header_end_items' => self::items()]);
        $end = $this->header($html);

        // header_end first, unchanged; then the row items; then the «more» menu (toggle, panel with the folding items).
        $children = $end->children();
        self::assertSame('raw', $children->eq(0)->attr('id'));
        self::assertSame(['search', 'user'], [$children->eq(1)->attr('data-nowo-ui-header-item'), $children->eq(2)->attr('data-nowo-ui-header-item')]);
        $more = $children->eq(3);
        self::assertSame('nowo-ui-header-more', $more->attr('id'));
        self::assertSame('phone', $more->attr('data-nowo-ui-header-more'));
        self::assertStringContainsString('nowo-ui-header-more nowo-ui-header-more--phone', (string) $more->attr('class'));
        self::assertSame('auto', $more->attr('data-nowo-ui-menu-badge'));
        self::assertSame('disclosure', $more->attr('data-nowo-ui-menu-semantics'));
        self::assertCount(4, $children);

        $toggle = $more->children()->eq(0);
        self::assertSame('button', $toggle->nodeName());
        self::assertSame('nowo-ui-header-more-panel', $toggle->attr('popovertarget'));
        self::assertSame('nowo-ui-header-more-panel', $toggle->attr('aria-controls'));
        self::assertSame('false', $toggle->attr('aria-expanded'));
        self::assertNull($toggle->attr('aria-haspopup'));
        self::assertNull($toggle->attr('aria-label'));
        self::assertNull($toggle->attr('title'));
        self::assertStringContainsString('nowo-ui-menu__toggle--square', (string) $toggle->attr('class'));
        self::assertCount(1, $toggle->filter('.nowo-ui-menu__badge.nowo-ui-menu__badge--dot.nowo-ui-menu__badge--auto[aria-hidden="true"]'));
        self::assertSame('New items', $toggle->filter('[data-nowo-ui-menu-badge-label]')->attr('data-nowo-ui-menu-badge-label'));
        self::assertSame('More actions', trim($toggle->filter('.visually-hidden')->first()->text()));

        $panel = $more->children()->eq(1);
        self::assertSame('nowo-ui-header-more-panel', $panel->attr('id'));
        self::assertNotNull($panel->attr('popover'));
        self::assertNotNull($panel->attr('data-nowo-ui-header-overflow'));
        self::assertNotNull($panel->attr('data-nowo-ui-popover-panel'));
        self::assertStringContainsString('nowo-ui-popover nowo-ui-header-overflow', (string) $panel->attr('class'));
        self::assertSame(['theme', 'locale', 'notifications'], $panel->children()->each(static fn (Crawler $c): ?string => $c->attr('data-nowo-ui-header-item')));
        self::assertCount(2, $more->children());

        // One instance of every control.
        foreach (['theme', 'search', 'locale', 'notifications', 'user'] as $key) {
            self::assertSame(1, substr_count($html, 'data-nowo-ui-header-item="'.$key.'"'), $key);
        }
        self::assertSame(0, preg_match('/\son[a-z]+=/i', $html));
    }

    public function testLabelsAreEscapedAndFollowTheItemHtml(): void
    {
        $html = $this->shell(['header_end_items' => self::items()]);

        self::assertStringContainsString('<div class="nowo-ui-header-item" data-nowo-ui-header-item="theme"><button type="button" aria-label="Theme">T</button><span class="nowo-ui-header-overflow__label" aria-hidden="true">Theme &lt;&amp;&gt;</span></div>', $html);
        self::assertStringContainsString('<div class="nowo-ui-header-item" data-nowo-ui-header-item="notifications"><a href="/n">N<span data-nowo-ui-badge="2">2</span></a></div>', $html);
        self::assertStringContainsString('<div class="nowo-ui-header-item" data-nowo-ui-header-item="search"><a href="/s">Search</a></div>', $html);
    }

    public function testPresetsAndDefault(): void
    {
        foreach (['narrow', 'tablet'] as $at) {
            $more = $this->header($this->shell(['header_end_items' => self::items(), 'header_overflow_at' => $at]))->filter('#nowo-ui-header-more');
            self::assertSame($at, $more->attr('data-nowo-ui-header-more'));
            self::assertStringContainsString('nowo-ui-header-more--'.$at, (string) $more->attr('class'));
        }
        $more = $this->header($this->shell(['header_end_items' => self::items(), 'header_overflow_at' => '48rem']))->filter('#nowo-ui-header-more');
        self::assertSame('phone', $more->attr('data-nowo-ui-header-more'));
    }

    public function testNoToggleWithoutFoldingItems(): void
    {
        $html = $this->shell(['header_end_items' => [['key' => 'search', 'html' => '<a href="/s">S</a>'], ['key' => 'user', 'html' => '<a href="/me">Me</a>']]]);

        self::assertStringNotContainsString('data-nowo-ui-header-more', $html);
        self::assertStringNotContainsString('popover', $html);
        self::assertSame(2, substr_count($html, 'data-nowo-ui-header-item='));
    }

    public function testNeverPrintsTheItemsHtmlOnlyInTheGivenOrder(): void
    {
        $html = $this->shell(['header_end_items' => self::items(), 'header_overflow_at' => 'never']);
        $end = $this->header($html);

        self::assertStringNotContainsString('data-nowo-ui-header-item', $html);
        self::assertStringNotContainsString('nowo-ui-header-overflow', $html);
        self::assertStringNotContainsString('popover', $html);
        self::assertSame(['button', 'a', 'button', 'a', 'a'], $end->children()->each(static fn (Crawler $c): string => $c->nodeName()));
        self::assertSame(['T', 'Search', 'EN', 'N2', 'Me'], $end->children()->each(static fn (Crawler $c): string => $c->text()));
    }

    public function testDynamicItemsStartWhereTheServerPutsThem(): void
    {
        $html = $this->shell(['header_end_items' => [
            ['key' => 'search', 'html' => 'S'],
            ['key' => 'timer', 'html' => '<button type="button">Timer</button>', 'overflow' => 'dynamic', 'label' => 'Timer'],
            ['key' => 'chat', 'html' => '<button type="button">Chat</button>', 'overflow' => 'dynamic', 'overflowed' => true],
            ['key' => 'theme', 'html' => 'T', 'overflow' => true],
            ['key' => 'user', 'html' => 'U'],
        ]]);
        $end = $this->header($html);

        self::assertSame(['search', 'user', 'timer', null], $end->children()->each(static fn (Crawler $c): ?string => $c->attr('data-nowo-ui-header-item')));
        $timer = $end->filter('[data-nowo-ui-header-item="timer"]');
        self::assertSame('0', $timer->attr('data-nowo-ui-overflow'));
        self::assertNotNull($timer->attr('data-nowo-ui-overflow-dynamic'));
        // The last row element right before the toggle.
        self::assertSame('nowo-ui-header-more', $end->children()->eq(3)->attr('id'));
        $panel = $end->filter('[data-nowo-ui-header-overflow]');
        self::assertSame(['chat', 'theme'], $panel->children()->each(static fn (Crawler $c): ?string => $c->attr('data-nowo-ui-header-item')));
        self::assertSame('1', $panel->children()->eq(0)->attr('data-nowo-ui-overflow'));
        self::assertNull($panel->children()->eq(1)->attr('data-nowo-ui-overflow'));

        // Only dynamic items, all in the row: the toggle is printed (CSS hides it while the panel is empty).
        $only = $this->shell(['header_end_items' => [['key' => 'timer', 'html' => 'T', 'overflow' => 'dynamic']]]);
        self::assertStringContainsString('data-nowo-ui-header-more="phone"', $only);
        self::assertStringContainsString('data-nowo-ui-header-overflow> </div>', $only);
    }

    public function testAMalformedKeyIsRefused(): void
    {
        try {
            $this->shell(['header_end_items' => [['key' => 'Bad Key', 'html' => 'x']]]);
            self::fail('A malformed key must throw.');
        } catch (RuntimeError $e) {
            self::assertInstanceOf(InvalidArgumentException::class, $e->getPrevious());
            self::assertStringContainsString('^[a-z0-9-]{1,40}$', $e->getPrevious()->getMessage());
        }
    }

    public function testTheAppShellWithBlocksPassesTheItems(): void
    {
        $html = PageContractTwig::create(['t' => "{{ include(nowo_ui_partial('app_shell'), {brand: 'Acme', show_user_menu: false, header_end_items: items, header_overflow_at: 'tablet'}) }}"])->render('t', ['items' => self::items()]);

        self::assertStringContainsString('data-nowo-ui-header-more="tablet"', $html);
        self::assertSame(1, substr_count($html, 'data-nowo-ui-header-item="theme"'));
    }

    public function testTheKitUserMenuStaysAfterTheItems(): void
    {
        $html = $this->shell(['header_end_items' => self::items(), 'show_user_menu' => true, 'name' => 'Ada']);

        self::assertGreaterThan(strpos($html, 'data-nowo-ui-header-more='), strpos($html, 'data-nowo-ui-user-menu'));
    }

    public function testContentMenusAlwaysGetDisclosureSemantics(): void
    {
        foreach ([null, 'disclosure', 'menu'] as $semantics) {
            $html = $this->render("{{ include(nowo_ui_partial('menu'), {id: 'c', content: '<p>x</p>', popover: true, menu_semantics: ms}, false) }}", ['ms' => $semantics]);
            $toggle = (new Crawler($html))->filter('[data-nowo-ui-popover-trigger]');
            self::assertNull($toggle->attr('aria-haspopup'), (string) $semantics);
            self::assertSame('c-panel', $toggle->attr('aria-controls'), (string) $semantics);
            self::assertNull($toggle->attr('id'), (string) $semantics);
            self::assertStringContainsString('data-nowo-ui-menu-semantics="disclosure"', $html);
            self::assertStringNotContainsString('role="menu"', $html);
        }
        // Theme default 'menu' with content: disclosure too.
        $html = $this->render("{{ include(nowo_ui_partial('menu'), {id: 'c', content: '<p>x</p>', popover: true}, false) }}", [], ['menu_semantics' => 'menu']);
        self::assertStringNotContainsString('aria-haspopup', $html);
    }

    public function testItemMenusKeepTheirSemantics(): void
    {
        $items = [['label' => 'Open', 'href' => '/o']];
        $default = $this->render("{{ include(nowo_ui_partial('menu'), {id: 'm', items: items, popover: true}, false) }}", ['items' => $items]);
        self::assertStringContainsString('aria-haspopup="menu" aria-expanded="false" data-nowo-ui-popover-trigger', $default);
        self::assertStringNotContainsString('aria-controls', $default);
        self::assertStringNotContainsString('data-nowo-ui-menu-semantics', $default);

        $menu = $this->render("{{ include(nowo_ui_partial('menu'), {id: 'm', items: items, popover: true, menu_semantics: 'menu'}, false) }}", ['items' => $items]);
        self::assertStringContainsString('id="m-panel-toggle" aria-haspopup="menu" aria-expanded="false" aria-controls="m-panel"', $menu);

        // A <details> menu with content keeps its plain summary.
        $details = $this->render("{{ include(nowo_ui_partial('menu'), {content: '<p>x</p>'}, false) }}");
        self::assertStringNotContainsString('aria-haspopup', $details);
        self::assertStringNotContainsString('data-nowo-ui-menu-semantics', $details);
    }

    public function testToggleBadges(): void
    {
        $cases = [
            [true, '<span class="nowo-ui-menu__badge nowo-ui-menu__badge--dot" aria-hidden="true"></span>'],
            [3, '<span class="nowo-ui-menu__badge" aria-hidden="true">3</span>'],
            [120, '<span class="nowo-ui-menu__badge" aria-hidden="true">99+</span>'],
            ['new', '<span class="nowo-ui-menu__badge" aria-hidden="true">new</span>'],
            ['<b>', '<span class="nowo-ui-menu__badge" aria-hidden="true">&lt;b&gt;</span>'],
        ];
        foreach ($cases as [$badge, $expected]) {
            $html = $this->render("{{ include(nowo_ui_partial('menu'), {label: 'Inbox', items: [], popover: true, toggle_badge: b}, false) }}", ['b' => $badge]);
            self::assertStringContainsString($expected.'<span class="visually-hidden" data-nowo-ui-menu-badge-label>, New items</span></button>', $html, var_export($badge, true));
            self::assertStringNotContainsString('data-nowo-ui-menu-badge="auto"', $html);
        }
        foreach ([0, null, false, ''] as $none) {
            $html = $this->render("{{ include(nowo_ui_partial('menu'), {label: 'Inbox', items: [], popover: true, toggle_badge: b}, false) }}", ['b' => $none]);
            self::assertStringNotContainsString('nowo-ui-menu__badge', $html);
            self::assertStringNotContainsString('data-nowo-ui-menu-badge-label', $html);
        }
    }

    public function testToggleBadgeLabelAndIconToggles(): void
    {
        $html = $this->render("{{ include(nowo_ui_partial('menu'), {label: 'Inbox', icon: 'more', display: 'icon', items: [], popover: true, toggle_badge: 3, toggle_badge_label: '3 unread <x>'}, false) }}");
        $toggle = (new Crawler($html))->filter('[data-nowo-ui-popover-trigger]');
        // With a badge the icon toggle's name comes from its content: the hidden label and the hidden badge label.
        self::assertNull($toggle->attr('aria-label'));
        // ZQI-N2: no title either, so the name is not announced twice.
        self::assertNull($toggle->attr('title'));
        self::assertStringContainsString('<span class="visually-hidden">Inbox</span><span class="nowo-ui-menu__badge" aria-hidden="true">3</span><span class="visually-hidden" data-nowo-ui-menu-badge-label>, 3 unread &lt;x&gt;</span>', $html);

        // Translated default in another locale.
        $es = PageContractTwig::create(['t' => "{{ include(nowo_ui_partial('menu'), {label: 'Bandeja', items: [], toggle_badge: true}, false) }}"], locale: 'es')->render('t');
        self::assertStringContainsString(', Elementos nuevos</span>', $es);
        // <details> toggle: same badge, aria-label and title dropped on an icon summary too.
        $details = $this->render("{{ include(nowo_ui_partial('menu'), {label: 'Inbox', icon: 'more', display: 'icon', items: [], toggle_badge: 'auto'}, false) }}");
        self::assertStringContainsString('data-nowo-ui-menu data-nowo-ui-menu-badge="auto"', $details);
        self::assertMatchesRegularExpression('#<summary class="[^"]*">#', $details);
        self::assertStringNotContainsString('title="Inbox"', $details);
        // Without a badge the icon toggle keeps both.
        $plain = $this->render("{{ include(nowo_ui_partial('menu'), {label: 'Inbox', icon: 'more', display: 'icon', items: []}, false) }}");
        self::assertStringContainsString('aria-label="Inbox" title="Inbox"', $plain);
        self::assertStringContainsString('<span class="visually-hidden" data-nowo-ui-menu-badge-label="New items"></span></summary>', $details);
    }

    public function testPanelAttributes(): void
    {
        $html = $this->render("{{ include(nowo_ui_partial('menu'), {id: 'p', items: [{label: 'A', href: '/a'}], popover: true, panel_attr: {class: 'extra', 'data-x': 'y'}}, false) }}");
        self::assertStringContainsString('<ul class="nowo-ui-menu__panel extra" id="p-panel" popover data-nowo-ui-popover-panel data-x="y">', $html);

        // ZQI-N3: the kit's own panel attributes cannot be overridden: they are dropped, in any case.
        $reserved = $this->render("{{ include(nowo_ui_partial('menu'), {id: 'p', items: [{label: 'A', href: '/a'}], popover: true, menu_semantics: 'menu', panel_attr: {ID: 'x', popover: 'manual', role: 'dialog', 'aria-labelledby': 'x', 'Aria-Controls': 'x', 'data-nowo-ui-popover-panel': 'x', 'data-ok': '1'}}, false) }}");
        self::assertStringContainsString('<ul class="nowo-ui-menu__panel" id="p-panel" popover data-nowo-ui-popover-panel role="menu" aria-labelledby="p-panel-toggle" data-ok="1">', $reserved);

        // Inline handlers fail, as for every attribute option.
        $this->expectException(RuntimeError::class);
        $this->expectExceptionMessage('inline event handler');
        $this->render("{{ include(nowo_ui_partial('menu'), {items: [], panel_attr: {onclick: 'alert(1)'}}, false) }}");
    }

    /**
     * @param array<string, mixed> $vars
     * @param array<string, mixed> $theme
     */
    private function render(string $template, array $vars = [], array $theme = []): string
    {
        return PageContractTwig::create(['t' => $template], $theme)->render('t', $vars);
    }
}
