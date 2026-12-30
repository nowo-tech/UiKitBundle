<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Test;

/**
 * PHPUnit assertions over {@see FilterBarNames} (2.96), for the tests of a host or a kit:
 *
 *     final class OrderFiltersTest extends WebTestCase
 *     {
 *         use FilterBarNamesAssertions;
 *
 *         public function testEveryFilterSaysWhatItFilters(): void
 *         {
 *             $client = self::createClient();
 *             $this->assertFilterFieldNamesInEveryLocale(static function (string $locale) use ($client): string {
 *                 $client->request('GET', '/'.$locale.'/orders');
 *
 *                 return (string) $client->getResponse()->getContent();
 *             });
 *         }
 *     }
 *
 * Use it in a class that extends PHPUnit's TestCase. Override {@see self::filterBarNames()} to add the classes of a
 * host's own label inside a field.
 */
trait FilterBarNamesAssertions
{
    protected static function filterBarNames(): FilterBarNames
    {
        return new FilterBarNames();
    }

    protected function assertFilterFieldNames(string $html, string $message = ''): void
    {
        self::assertSame([], static::filterBarNames()->problems($html), '' !== $message ? $message : 'Every filter field says inside what it filters, without a label above it.');
    }

    /**
     * @param callable(string): string $render  the HTML of the page (or only its filter bar) in a locale
     * @param list<string>             $locales default the languages of the kit
     */
    protected function assertFilterFieldNamesInEveryLocale(callable $render, array $locales = FilterBarNames::LOCALES): void
    {
        $problems = [];
        foreach ($locales as $locale) {
            foreach (static::filterBarNames()->problems($render($locale)) as $problem) {
                $problems[] = $locale.' '.$problem;
            }
        }
        self::assertSame([], $problems, 'Every filter field says inside what it filters, without a label above it.');
    }
}
