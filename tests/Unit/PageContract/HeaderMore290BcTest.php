<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Tests\Unit\PageContract;

use Closure;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

/**
 * 2.90: pages that use none of the new options (`header_end_items`, `header_overflow_at`, `toggle_badge`,
 * `toggle_badge_label`, `panel_attr`) render byte-identical to UiKit 2.89.0. The fixtures under tests/Fixtures/bc-2.89
 * were rendered by the 2.89.0 templates (tag v2.89.0, 84b0095) from exactly these scenarios; no whitespace
 * normalisation. A popover menu with free `content` is not here: Q-UH-6 (owner-approved) turns its toggle into a
 * disclosure (no aria-haspopup="menu"), listed as a fix in the CHANGELOG; HeaderMore290Test holds that markup.
 */
final class HeaderMore290BcTest extends TestCase
{
    /**
     * @return iterable<string, array{0: string}>
     */
    public static function scenarios(): iterable
    {
        foreach (array_keys(self::renders()) as $name) {
            yield $name => [$name];
        }
    }

    #[DataProvider('scenarios')]
    public function testDefaultOutputIsByteIdentical(string $name): void
    {
        self::assertSame((string) file_get_contents(self::fixtureDir().'/'.$name.'.html'), self::renders()[$name]());
    }

    public static function fixtureDir(): string
    {
        return \dirname(__DIR__, 2).'/Fixtures/bc-2.89';
    }

    /**
     * @return array<string, Closure(): string>
     */
    public static function renders(): array
    {
        $open = "{{ include(nowo_ui_partial('app_shell_open'), opts) }}<main id=\"main-content\" tabindex=\"-1\">BODY</main>{{ include(nowo_ui_partial('app_shell_close')) }}";
        $shell = static fn (array $opts): string => PageContractTwig::create(['t' => $open])->render('t', ['opts' => $opts]);
        $menu = static fn (string $options, array $vars = [], array $theme = []): string => PageContractTwig::create(['t' => "{{ include(nowo_ui_partial('menu'), ".$options.', false) }}'], $theme)->render('t', $vars);
        $items = [['label' => 'Open', 'href' => '/o'], ['label' => 'Archive', 'attr' => ['data-action' => 'archive']]];

        return [
            'shell_header_end' => static fn (): string => $shell([
                'brand' => 'Acme',
                'header_end' => '<a href="/search">Search</a><button type="button">Theme</button>',
                'name' => 'Ada Lovelace',
                'initials' => 'AL',
                'aside_items' => [['label' => 'Orders', 'href' => '/orders', 'current' => true]],
            ]),
            'shell_no_header_end' => static fn (): string => $shell(['brand' => 'Acme', 'show_user_menu' => false, 'header_end_items' => []]),
            'app_shell_blocks' => static fn (): string => PageContractTwig::create(['t' => "{{ include(nowo_ui_partial('app_shell'), {brand: 'Acme', header_end: '<a href=\"/s\">S</a>', header_context: '<p>ctx</p>', show_user_menu: false}) }}"])->render('t'),
            'menu_popover_items' => static fn (): string => $menu("{id: 'm', label: 'Row', icon: 'more', display: 'icon', items: items, popover: true}", ['items' => $items]),
            'menu_popover_items_menu_semantics' => static fn (): string => $menu("{id: 'm', items: items, popover: true, menu_semantics: 'menu'}", ['items' => $items]),
            'menu_popover_items_disclosure' => static fn (): string => $menu("{id: 'm', items: items, popover: true, menu_semantics: 'disclosure', square: true, icon: 'more', display: 'icon'}", ['items' => $items]),
            'menu_details_items' => static fn (): string => $menu("{label: 'Row', icon: 'more', display: 'icon', items: items, open: true}", ['items' => $items]),
            'menu_details_content' => static fn (): string => $menu("{label: 'Filters', content: '<p>Free</p>', align: 'start'}"),
        ];
    }
}
