<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Tests\Unit\Dialog;

use InvalidArgumentException;
use Nowo\UiKitBundle\DependencyInjection\Compiler\RemoteDialogPageResolverPass;
use Nowo\UiKitBundle\DependencyInjection\NowoUiKitExtension;
use Nowo\UiKitBundle\Dialog\RemoteDialogContent;
use Nowo\UiKitBundle\Dialog\RemoteDialogContentMap;
use Nowo\UiKitBundle\Dialog\RemoteDialogControllerRanListener;
use Nowo\UiKitBundle\Dialog\RemoteDialogPageMappingCheck;
use Nowo\UiKitBundle\Dialog\RemoteDialogReopen;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;
use Symfony\Component\Config\Definition\Exception\InvalidConfigurationException;
use Symfony\Component\DependencyInjection\ContainerBuilder;
use Symfony\Component\DependencyInjection\ServiceLocator;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Generator\UrlGenerator;
use Symfony\Component\Routing\RequestContext;
use Symfony\Component\Routing\Route;
use Symfony\Component\Routing\RouteCollection;

/**
 * 2.82: `remote_dialog.direct_get.routes.<route>.pages` (a closed list of owning pages a `page_resolver` chooses from)
 * and list query values (`tags[]=a&tags[]=b`) carried through the reopen query — the entry and its validation, the
 * configuration and wiring, the route check, the redirect target and the reopen safe list on each listed page.
 */
final class RemoteDialogPageChoiceTest extends TestCase
{
    private const PAGES = ['issue_show', 'monitor_show'];

    public function testAnEntryWithPagesListsThemAsItsOwnerPages(): void
    {
        $entry = new RemoteDialogContent('doc_link', '', 'doc-dialog', [], false, [], 'app.owner', self::PAGES);
        self::assertSame(self::PAGES, $entry->ownerPages());
        self::assertTrue($entry->usesPageMapping());
        self::assertSame(['page'], (new RemoteDialogContent('doc_link', 'page', 'd'))->ownerPages());
    }

    /**
     * @return iterable<string, array{0: string, 1: array<mixed>, 2: string|null, 3: string}>
     */
    public static function invalidPages(): iterable
    {
        yield 'page and pages' => ['issue_show', self::PAGES, 'r', 'sets both page and pages'];
        yield 'pages without resolver' => ['', self::PAGES, null, 'need a page_resolver'];
        yield 'duplicate page' => ['', ['issue_show', 'issue_show'], 'r', 'distinct route names'];
        yield 'too many pages' => ['', array_map(static fn (int $i): string => 'p'.$i, range(1, RemoteDialogContent::MAX_PAGES + 1)), 'r', 'at most 32'];
        yield 'not a list' => ['', ['a' => 'issue_show'], 'r', 'must be a list'];
        yield 'not a string' => ['', [7], 'r', 'page route "int"'];
        yield 'not a route name' => ['', ['issue show'], 'r', 'page route "issue show"'];
        yield 'the dialog route itself' => ['', ['issue_show', 'doc_link'], 'r', 'cannot be its own owning page'];
    }

    /**
     * @param array<mixed> $pages
     */
    #[DataProvider('invalidPages')]
    public function testInvalidPagesAreRefused(string $page, array $pages, ?string $resolver, string $message): void
    {
        self::assertStringContainsString($message, (string) RemoteDialogContent::invalid('doc_link', $page, 'd', [], [], $resolver, $pages));
        $this->expectException(InvalidArgumentException::class);
        /* @phpstan-ignore argument.type (invalid on purpose) */
        new RemoteDialogContent('doc_link', $page, 'd', [], false, [], $resolver, $pages);
    }

    public function testTheSafeListOfEachListedPageHoldsTheRoute(): void
    {
        $map = new RemoteDialogContentMap([
            'doc_link' => ['dialog' => 'doc-dialog', 'page_resolver' => 'r', 'pages' => self::PAGES],
            'doc_create' => ['dialog' => 'doc-dialog', 'page_resolver' => 'r', 'pages' => ['issue_show']],
            'issue_edit' => ['page' => 'issue_show', 'dialog' => 'doc-dialog'],
            'other_dialog' => ['dialog' => 'other', 'page_resolver' => 'r', 'pages' => self::PAGES],
        ]);

        self::assertSame(['doc_create', 'doc_link', 'issue_edit'], $map->routesOf('issue_show', 'doc-dialog'));
        self::assertSame(['doc_link'], $map->routesOf('monitor_show', 'doc-dialog'));
        self::assertSame(['other_dialog'], $map->routesOf('monitor_show', 'other'));
        self::assertSame([], $map->routesOf('doc_link', 'doc-dialog'));
        self::assertSame('', $map->get('doc_link')?->page);
        self::assertSame(['r'], $map->resolvers());
    }

    public function testAListedPageThatIsAMarkedRouteIsRefused(): void
    {
        self::assertNotNull(RemoteDialogContentMap::cycle(['a' => ['pages' => ['p', 'b']], 'b' => ['page' => 'p']]));
        self::assertNull(RemoteDialogContentMap::cycle(['a' => ['pages' => ['p', 'q']], 'b' => ['page' => 'p'], 'c' => []]));
        $this->expectException(InvalidArgumentException::class);
        $this->expectExceptionMessage('The owning page "b" of remote dialog route "a" is itself a marked dialog route');
        new RemoteDialogContentMap(['a' => ['dialog' => 'd', 'page_resolver' => 'r', 'pages' => ['p', 'b']], 'b' => ['page' => 'p', 'dialog' => 'd']]);
    }

    public function testPagesAreWiredWithoutPage(): void
    {
        $container = new ContainerBuilder();
        (new NowoUiKitExtension())->load([['remote_dialog' => ['direct_get' => ['routes' => [
            'doc_link' => ['pages' => self::PAGES, 'dialog' => 'doc-dialog', 'page_resolver' => 'app.owner'],
            'issue_edit' => ['page' => 'issue_show', 'dialog' => 'doc-dialog'],
        ]]]]], $container);

        self::assertSame([
            'doc_link' => ['pages' => self::PAGES, 'dialog' => 'doc-dialog', 'page_resolver' => 'app.owner', 'page_parameters' => [], 'redirect_same_origin' => false],
            'issue_edit' => ['page' => 'issue_show', 'dialog' => 'doc-dialog', 'page_parameters' => [], 'redirect_same_origin' => false],
        ], $container->getDefinition('nowo_ui_kit.remote_dialog_content_map')->getArgument(0));
        self::assertSame(['app.owner'], $container->getParameter(RemoteDialogPageResolverPass::PARAMETER));
        self::assertTrue($container->hasDefinition('nowo_ui_kit.remote_dialog_page_mapping_check'));
    }

    /**
     * @return iterable<string, array{0: array<string, mixed>, 1: string}>
     */
    public static function invalidPageConfigs(): iterable
    {
        yield 'page and pages' => [['doc_link' => ['page' => 'issue_show', 'pages' => self::PAGES, 'dialog' => 'd', 'page_resolver' => 'r']], 'sets both page and pages'];
        yield 'pages without resolver' => [['doc_link' => ['pages' => self::PAGES, 'dialog' => 'd']], 'need a page_resolver'];
        yield 'neither page nor pages' => [['doc_link' => ['dialog' => 'd', 'page_resolver' => 'r']], 'page route ""'];
        yield 'a listed page is a marked route' => [['doc_link' => ['pages' => ['issue_show', 'issue_edit'], 'dialog' => 'd', 'page_resolver' => 'r'], 'issue_edit' => ['page' => 'issue_show', 'dialog' => 'd']], 'The owning page "issue_edit" of remote dialog route "doc_link" is itself a marked dialog route'];
        yield 'page parameter named like the reopen parameter' => [['doc_link' => ['pages' => ['issue_show'], 'dialog' => 'd', 'page_resolver' => 'r', 'page_parameters' => ['_dialog' => 'id']]], 'reserved'];
    }

    /**
     * @param array<string, mixed> $routes
     */
    #[DataProvider('invalidPageConfigs')]
    public function testInvalidPageConfigurationFailsTheBuild(array $routes, string $message): void
    {
        $this->expectException(InvalidConfigurationException::class);
        $this->expectExceptionMessage($message);
        (new NowoUiKitExtension())->load([['remote_dialog' => ['direct_get' => ['routes' => $routes]]]], new ContainerBuilder());
    }

    private function routes(): RouteCollection
    {
        $routes = new RouteCollection();
        $routes->add('doc_link', new Route('/wiki/documentation/{type}/{id}/link'));
        $routes->add('issue_show', new Route('/issues/{id}'));
        $routes->add('monitor_show', new Route('/uptime/monitors/{id}', [], ['id' => '\d+']));
        $routes->add('board_task', new Route('/boards/{board}/tasks/{id}'));
        $routes->add('admin_show', new Route('/admin/{id}'));

        return $routes;
    }

    public function testTheCheckValidatesEveryListedPage(): void
    {
        $ok = new RemoteDialogContent('doc_link', '', 'd', [], false, [], 'r', ['issue_show', 'monitor_show', 'board_task']);
        self::assertNull(RemoteDialogPageMappingCheck::check($ok, $this->routes()));

        $unknown = new RemoteDialogContent('doc_link', '', 'd', [], false, [], 'r', ['issue_show', 'nope']);
        self::assertStringContainsString('the owning page "nope" of remote dialog route "doc_link" is not a route', (string) RemoteDialogPageMappingCheck::check($unknown, $this->routes()));

        $default = new RemoteDialogContent('doc_link', '', 'd', [], false, ['board' => 'b1'], 'r', ['board_task', 'issue_show']);
        self::assertStringContainsString('the page parameter "board" of remote dialog route "doc_link" is not a parameter of the owning page "issue_show"', (string) RemoteDialogPageMappingCheck::check($default, $this->routes()));

        $requirement = new RemoteDialogContent('doc_link', '', 'd', [], false, ['id' => 'x'], 'r', ['issue_show', 'monitor_show']);
        self::assertStringContainsString('does not match the requirement of the owning page "monitor_show"', (string) RemoteDialogPageMappingCheck::check($requirement, $this->routes()));
    }

    /**
     * @param array<string, mixed> $routeParams
     * @param array<string, mixed> $query
     */
    private function dialogRequest(array $routeParams, array $query = []): Request
    {
        $request = Request::create('/x', 'GET', $query);
        $request->attributes->add(['_route' => 'doc_link', '_route_params' => $routeParams, RemoteDialogControllerRanListener::ATTRIBUTE => true]);

        return $request;
    }

    private function reopen(?FixedPageResolver $resolver = null): RemoteDialogReopen
    {
        $resolver ??= new FixedPageResolver();

        return new RemoteDialogReopen(new RemoteDialogContentMap([
            'doc_link' => ['dialog' => 'doc-dialog', 'page_resolver' => 'app.owner', 'pages' => self::PAGES],
        ]), new UrlGenerator($this->routes(), new RequestContext()), null, new ServiceLocator(['app.owner' => static fn (): object => $resolver]));
    }

    private function target(RemoteDialogReopen $reopen, Request $request): ?string
    {
        $entry = $reopen->map()->get('doc_link');
        self::assertInstanceOf(RemoteDialogContent::class, $entry);

        return $reopen->redirectTarget($request, $entry);
    }

    public function testTheResolverChoosesTheOwningPageAmongThePages(): void
    {
        $issue = new FixedPageResolver(['route' => 'issue_show', 'params' => ['id' => 'i-9']]);
        self::assertSame(
            '/issues/i-9?_dialog%5Broute%5D=doc_link&_dialog%5Bparams%5D%5Btype%5D=issue&_dialog%5Bparams%5D%5Bid%5D=i-9',
            $this->target($this->reopen($issue), $this->dialogRequest(['type' => 'issue', 'id' => 'i-9'])),
        );
        self::assertSame([['doc_link', ['type' => 'issue', 'id' => 'i-9']]], $issue->calls);

        $monitor = new FixedPageResolver(['route' => 'monitor_show', 'params' => ['id' => 12]]);
        self::assertStringStartsWith('/uptime/monitors/12?', (string) $this->target($this->reopen($monitor), $this->dialogRequest(['type' => 'monitor', 'id' => '12'])));
    }

    /**
     * @return iterable<string, array{0: mixed}>
     */
    public static function answersOutsideThePages(): iterable
    {
        yield 'null (no record, or not this user\'s)' => [null];
        yield 'a route that is not listed' => [['route' => 'admin_show', 'params' => ['id' => '1']]];
        yield 'the dialog route' => [['route' => 'doc_link', 'params' => ['type' => 'a', 'id' => '1']]];
        yield 'the empty page of a pages entry' => [['route' => '', 'params' => []]];
        yield 'a route that is not a string' => [['route' => ['issue_show'], 'params' => ['id' => '1']]];
        yield 'a listed page the parameters do not fit' => [['route' => 'monitor_show', 'params' => ['id' => 'abc']]];
    }

    #[DataProvider('answersOutsideThePages')]
    public function testAnAnswerOutsideThePagesMakesNoRedirect(mixed $answer): void
    {
        self::assertNull($this->target($this->reopen(new FixedPageResolver($answer)), $this->dialogRequest(['type' => 'issue', 'id' => 'i-9'])));
    }

    public function testTheReopenIsAcceptedOnEveryListedPage(): void
    {
        $reopen = $this->reopen();
        foreach (['issue_show' => '/issues/i-9', 'monitor_show' => '/uptime/monitors/12'] as $route => $path) {
            $page = Request::create($path, 'GET', ['_dialog' => ['route' => 'doc_link', 'params' => ['type' => 'issue', 'id' => 'i-9']]]);
            $page->attributes->set('_route', $route);
            self::assertSame([
                RemoteDialogReopen::ATTR_PARAM => '_dialog',
                RemoteDialogReopen::ATTR_ROUTES => 'doc_link',
                RemoteDialogReopen::ATTR_ROUTE => 'doc_link',
                RemoteDialogReopen::ATTR_URL => '/wiki/documentation/issue/i-9/link',
            ], $reopen->dialogAttributes('doc-dialog', $page), $route);
        }
        $other = Request::create('/admin/1', 'GET', ['_dialog' => ['route' => 'doc_link', 'params' => ['type' => 'issue', 'id' => 'i-9']]]);
        $other->attributes->set('_route', 'admin_show');
        self::assertSame([], $reopen->dialogAttributes('doc-dialog', $other));
    }

    public function testListQueryValuesAreCarriedAndReopened(): void
    {
        $reopen = $this->reopen(new FixedPageResolver(['route' => 'issue_show', 'params' => ['id' => 'i-9']]));
        $target = (string) $this->target($reopen, $this->dialogRequest(['type' => 'issue', 'id' => 'i-9'], ['tags' => ['a', 'b c'], 'q' => 'x']));
        parse_str((string) parse_url($target, \PHP_URL_QUERY), $query);
        self::assertSame(['_dialog' => ['route' => 'doc_link', 'params' => ['type' => 'issue', 'id' => 'i-9', 'tags' => ['a', 'b c'], 'q' => 'x']]], $query);

        $page = Request::create($target);
        $page->attributes->set('_route', 'issue_show');
        $url = $reopen->dialogAttributes('doc-dialog', $page)[RemoteDialogReopen::ATTR_URL] ?? null;
        self::assertSame('/wiki/documentation/issue/i-9/link?tags%5B0%5D=a&tags%5B1%5D=b%20c&q=x', $url);
    }

    public function testExactly32ValuesCountingListItemsAreCarried(): void
    {
        $reopen = $this->reopen(new FixedPageResolver(['route' => 'issue_show', 'params' => ['id' => 'i-9']]));
        self::assertNotNull($this->target($reopen, $this->dialogRequest(['type' => 'issue', 'id' => 'i-9'], ['tags' => array_fill(0, 30, 't')])));
        self::assertNull($this->target($reopen, $this->dialogRequest(['type' => 'issue', 'id' => 'i-9'], ['tags' => array_fill(0, 31, 't')])));
    }

    /**
     * @return iterable<string, array{0: array<string, mixed>}>
     */
    public static function listsThatCannotBeCarried(): iterable
    {
        yield 'list of lists' => [['tags' => [['a']]]];
        yield 'list with a map' => [['tags' => [['k' => 'a']]]];
        yield 'map' => [['tags' => ['k' => 'a']]];
        yield 'sparse list' => [['tags' => [1 => 'a']]];
        yield 'empty list' => [['tags' => []]];
        yield 'item over 512 characters' => [['tags' => ['a', str_repeat('b', 513)]]];
        yield 'more than 32 items' => [['tags' => array_fill(0, 33, 't')]];
        yield 'null item' => [['tags' => [null]]];
    }

    /**
     * @param array<string, mixed> $query
     */
    #[DataProvider('listsThatCannotBeCarried')]
    public function testAListThatCannotBeCarriedMakesNoRedirectAndNoReopen(array $query): void
    {
        $reopen = $this->reopen(new FixedPageResolver(['route' => 'issue_show', 'params' => ['id' => 'i-9']]));
        self::assertNull($this->target($reopen, $this->dialogRequest(['type' => 'issue', 'id' => 'i-9'], $query)));

        $page = Request::create('/issues/i-9', 'GET', ['_dialog' => ['route' => 'doc_link', 'params' => ['type' => 'issue', 'id' => 'i-9'] + $query]]);
        $page->attributes->set('_route', 'issue_show');
        self::assertArrayNotHasKey(RemoteDialogReopen::ATTR_URL, $this->reopen()->dialogAttributes('doc-dialog', $page));
    }

    /**
     * @return iterable<string, array{0: array<string, mixed>}>
     */
    public static function reopenQueriesWithAListForARouteVariable(): iterable
    {
        yield 'path variable' => [['type' => 'issue', 'id' => ['i-9']]];
        yield 'both variables' => [['type' => ['issue'], 'id' => ['i-9']]];
        yield 'too many values in all' => [['type' => 'issue', 'id' => 'i-9', 'tags' => array_fill(0, 31, 't')]];
        yield 'list whose probe the route drops (name changed by the query parser)' => [['type' => 'issue', 'id' => 'i-9', 'a.b' => ['x']]];
        yield 'list with a missing path variable' => [['type' => 'issue', 'tags' => ['x']]];
    }

    /**
     * A crafted reopen query never puts a list where the router expects a scalar (a path or host variable).
     *
     * @param array<string, mixed> $params
     */
    #[DataProvider('reopenQueriesWithAListForARouteVariable')]
    public function testAReopenListForARouteVariableIsIgnored(array $params): void
    {
        $page = Request::create('/issues/i-9', 'GET', ['_dialog' => ['route' => 'doc_link', 'params' => $params]]);
        $page->attributes->set('_route', 'issue_show');
        $attributes = $this->reopen()->dialogAttributes('doc-dialog', $page);
        self::assertSame('doc_link', $attributes[RemoteDialogReopen::ATTR_ROUTES] ?? null);
        self::assertArrayNotHasKey(RemoteDialogReopen::ATTR_URL, $attributes);
    }

    public function testAListForAQueryOnlyDefaultIsReopened(): void
    {
        // A route default that is not a path variable stays a query value: the list is carried as such.
        $routes = new RouteCollection();
        $routes->add('filtered', new Route('/filtered', ['view' => 'all']));
        $routes->add('owner', new Route('/owner'));
        $reopen = new RemoteDialogReopen(new RemoteDialogContentMap(['filtered' => ['page' => 'owner', 'dialog' => 'd']]), new UrlGenerator($routes, new RequestContext()));
        $page = Request::create('/owner', 'GET', ['_dialog' => ['route' => 'filtered', 'params' => ['view' => ['a', 'b']]]]);
        $page->attributes->set('_route', 'owner');
        self::assertSame('/filtered?view%5B0%5D=a&view%5B1%5D=b', $reopen->dialogAttributes('d', $page)[RemoteDialogReopen::ATTR_URL] ?? null);
    }
}
