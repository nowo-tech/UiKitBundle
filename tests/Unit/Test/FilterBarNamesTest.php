<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Tests\Unit\Test;

use Nowo\UiKitBundle\Test\FilterBarNames;
use Nowo\UiKitBundle\Test\FilterBarNamesAssertions;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\ExpectationFailedException;
use PHPUnit\Framework\TestCase;

final class FilterBarNamesTest extends TestCase
{
    use FilterBarNamesAssertions;

    /**
     * @param list<string> $problems
     */
    #[DataProvider('bars')]
    public function testProblems(string $fields, array $problems): void
    {
        self::assertSame($problems, (new FilterBarNames())->problems('<form method="GET">'.$fields.'</form>'));
    }

    /**
     * @return iterable<string, array{string, list<string>}>
     */
    public static function bars(): iterable
    {
        $inside = '<label class="nowo-ui-filter-field__name" for="%1$s">%2$s</label>';
        yield 'fields that say what they filter' => [
            '<input type="hidden" name="page"><button>Filter</button><input type="submit" value="Go">'
            .'<label class="visually-hidden" for="q">Search</label><input id="q" name="q" type="search" placeholder="Search…">'
            .'<label class="sr-only" for="s">Status</label><select id="s" name="s"><option value="">Any status</option><option value="a">A</option></select>'
            .\sprintf($inside, 'from', 'From').'<input id="from" name="from" type="date">'
            .\sprintf($inside, 'sort', 'Sort by').'<select id="sort" name="sort"><option value="n">Newest</option></select>'
            .'<select name="n" aria-label="Per page"><option value="10">10 per page</option><option value="25">25 per page</option></select>'
            .'<label><input type="checkbox" name="mine"> Only mine</label>'
            .'<span id="lbl">Customer</span><input name="c" placeholder="Customer" aria-labelledby="lbl">',
            [],
        ];
        yield 'a label above' => ['<label for="q">Search</label><input id="q" name="q" placeholder="Search">', ['q: its label “Search” shows above the field']];
        yield 'a wrapping label above' => ['<label>Type <select name="t"><option value="">Any type</option></select></label>', ['t: its label “Type” shows above the field']];
        yield 'a legend' => ['<fieldset><legend>Status</legend><label><input type="checkbox" name="s[]"> Paid</label></fieldset>', ['Status: a visible legend above its fields']];
        yield 'nothing inside' => ['<label class="sr-only" for="q">Search</label><input id="q">', ['q: nothing inside says what it filters']];
        yield 'a date' => ['<input type="date" name="from" aria-label="From" placeholder="From">', ['from: a date without its name inside']];
        yield 'a select with a value' => ['<select name="sort" aria-label="Sort"><option value="n">Newest</option></select>', ['sort: a select that always has a value needs its name inside']];
        yield 'a multiple select' => ['<select name="s[]" multiple aria-label="S"><option value="">Any s</option></select>', ['s[]: a select that always has a value needs its name inside']];
        yield 'an example' => ['<input name="amount" aria-label="Amount" placeholder="0.00 EUR">', ['amount: its placeholder is an example, not its name: “0.00 EUR”']];
        yield 'a generic word' => ['<select name="t" aria-label="Type"><option value="">Todos</option></select>', ['t: a generic word that names no filter: “Todos”']];
        yield 'one text for two fields' => [
            '<select name="a" aria-label="A"><option value="">Any value</option></select><select name="b" aria-label="B"><option value="">Any value</option></select>',
            ['a, b: “Any value” names 2 fields'],
        ];
        yield 'raw keys' => [
            '<input name="q" aria-label="Search" placeholder="list.filter.q"><input name="r" aria-label="list.filter.r" placeholder="Reference">',
            ['q: a raw translation key: “list.filter.q”', 'r: a raw translation key: “list.filter.r”'],
        ];
        yield 'no accessible name' => ['<textarea name="q" placeholder="Search"></textarea>', ['q: no accessible name (label, aria-label or aria-labelledby)']];
        yield 'another accessible name' => [\sprintf($inside, 'f', 'From').'<input type="date" id="f" name="f" aria-label="Start">', ['f: its accessible name “Start” does not contain the visible one, “From”']];
        yield 'a bare check box' => ['<input type="checkbox" name="mine">', ['mine: a check box without its text']];
        yield 'no field' => ['<button>Go</button>', ['no filter field found in the bar']];
        $choices = '<details data-nowo-ui-filter-choices data-nowo-ui-filter-choices-any="%s" data-nowo-ui-filter-choices-several="%s"><summary><span class="%s">Status<span class="visually-hidden">:</span></span></summary><label><input type="checkbox" name="s[]"> %s</label></details>';
        yield 'one-line fields' => [\sprintf($choices, 'Any status', '%count% statuses', 'visually-hidden', 'Paid').str_replace('Status', 'Stage', \sprintf($choices, 'Any', '%count% selected', 'nowo-ui-filter-field__name', 'Won')), []];
        yield 'one-line field, generic' => [\sprintf($choices, 'Any', '%count% selected', 'visually-hidden', 'Paid'), ['s: a generic word that names no filter: “Any”']];
        yield 'one-line field, raw box' => [\sprintf($choices, 'Any status', '%count% statuses', 'visually-hidden', 'status.paid'), ['s: a raw translation key: “status.paid”']];
        yield 'date ranges' => ['<div class="nowo-ui-date-range" aria-label="Any date"><label>From <input type="date" name="f"></label></div><div class="nowo-ui-date-range" aria-label="Any"></div>', ['div: a generic word that names no filter: “Any”']];
    }

    public function testOnlyTheKitBarsOfAPageAreChecked(): void
    {
        $names = new FilterBarNames();
        $other = '<form><label for="x">Other</label><input id="x"></form>';
        self::assertTrue($names->hasBar('<form data-nowo-ui-filters></form>'));
        self::assertFalse($names->hasBar($other));
        self::assertSame([], $names->problems($other.'<form class="a nowo-ui-filter-fields"><input name="q" placeholder="Search" aria-label="Search"></form>'));
        self::assertSame(['x: its label “Other” shows above the field'], $names->problems($other.'<form method="post"><input name="y"></form>'));
        self::assertSame(['q: nothing inside says what it filters'], $names->problems('<input name="q">'), 'a fragment without a form');
    }

    public function testAHostAddsItsOwnClasses(): void
    {
        $html = '<label class="filter-name" for="f">From</label><input type="date" id="f">';
        self::assertNotSame([], (new FilterBarNames())->problems($html));
        self::assertSame([], (new FilterBarNames(insideClasses: ['filter-name']))->problems($html));
    }

    public function testAssertions(): void
    {
        $this->assertFilterFieldNames('<input name="q" placeholder="Search" aria-label="Search">');
        $texts = ['en' => 'Search', 'es' => 'filter.q'];
        try {
            $this->assertFilterFieldNamesInEveryLocale(static fn (string $locale): string => \sprintf('<input name="q" placeholder="%1$s" aria-label="%1$s">', $texts[$locale]), ['en', 'es']);
        } catch (ExpectationFailedException $e) {
            self::assertStringContainsString('es q: a raw translation key: “filter.q”', (string) $e->getComparisonFailure()?->getActualAsString());

            return;
        }
        self::fail('A raw key in one language must fail.');
    }
}
