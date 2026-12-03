<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Dialog;

use Psr\Container\ContainerInterface;
use Psr\Log\LoggerInterface;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\RequestStack;
use Symfony\Component\Routing\Exception\ExceptionInterface as RoutingException;
use Symfony\Component\Routing\Generator\UrlGeneratorInterface;
use Throwable;

/**
 * 2.73: both ends of the direct-GET contract of remote dialog content ({@see RemoteDialogContentMap}).
 *
 *  - {@see redirectTarget()}: the owning page URL a top-level GET of a marked route is redirected to, with the reopen
 *    query `_dialog[route]=<dialog route>&_dialog[params][<name>]=<value>…` (the dialog route's parameters and its
 *    scalar query values); 2.74: the page parameters are the mapped ones, the entry's `page_defaults` and what its
 *    `page_resolver` returns; 2.82: with `pages`, the owning page is the one of that list the resolver returns, and
 *    list query values (`tags[]=a&tags[]=b`) are carried too (one level, scalar items, each item counts as a value);
 *  - {@see dialogAttributes()}: on the owning page, the attributes of the remote form dialog: its safe list (the
 *    routes marked for this page and this dialog id, 2.82: including routes whose `pages` list this page) and, when the request carries a reopen query naming one of them,
 *    that route and its URL, generated again by the router from the route name and parameters. The query never
 *    supplies a URL, only a safe-listed route name and parameters, and the result must be a same-origin path
 *    ({@see RemoteDialogTarget}); a foreign or unknown route, or parameters the route rejects, are ignored.
 *
 * Stateless: reads the request it is given, else the current one (FrankenPHP worker safe).
 *
 * @internal wiring of `remote_dialog.direct_get`; hosts and kits configure it, they do not call it (no public port: REQ-ARCH-001 rule 3)
 */
final readonly class RemoteDialogReopen
{
    public const ATTR_PARAM = 'data-nowo-ui-remote-form-reopen-param';

    public const ATTR_ROUTES = 'data-nowo-ui-remote-form-reopen-routes';

    public const ATTR_ROUTE = 'data-nowo-ui-remote-form-reopen-route';

    public const ATTR_URL = 'data-nowo-ui-remote-form-reopen-url';

    /** At most this many reopen values are carried or accepted (a bound on crafted queries); 2.82: a list item counts as one. */
    private const MAX_PARAMETERS = 32;

    /** 2.82: the value a list parameter is probed with, to prove the router puts it in the query (not in the path). */
    private const LIST_PROBE = 'nowo_list_probe';

    /** At most this many characters per parameter value. */
    private const MAX_VALUE_LENGTH = 512;

    /**
     * @param ContainerInterface|null $resolvers 2.74: the {@see RemoteDialogPageResolverInterface} services named by the
     *                                           entries, keyed by service id (a service locator)
     */
    public function __construct(
        private RemoteDialogContentMap $map,
        private ?UrlGeneratorInterface $urls = null,
        private ?RequestStack $requests = null,
        private ?ContainerInterface $resolvers = null,
        private ?LoggerInterface $logger = null,
    ) {
    }

    public function map(): RemoteDialogContentMap
    {
        return $this->map;
    }

    /**
     * The owning page path (with the reopen query) for a request of a marked route, null when it cannot be generated
     * (no router, a page parameter missing, a parameter the page route rejects, not a same-origin path) or when a value
     * could not be carried whole (a nested value, one over 512 characters, more than 32 values; 2.73 audit L5).
     * 2.82: a list query value (`tags[]=a&tags[]=b`: scalar items, no deeper nesting) is carried; each item counts.
     * 2.74: also null when the entry's page resolver returns null, throws, or returns another route, a reserved
     * parameter name or an invalid answer (2.82: a route outside the entry's `page` / `pages`), or when the request's
     * controller did not run (audit ZBD-L1): the route
     * keeps its own answer, as when the page link cannot be generated.
     */
    public function redirectTarget(Request $request, RemoteDialogContent $entry): ?string
    {
        if (!$this->urls instanceof UrlGeneratorInterface) {
            return null;
        }
        $rawRoute = $request->attributes->get('_route_params');
        $rawRoute = \is_array($rawRoute) ? $rawRoute : [];
        $rawQuery = $request->query->all();
        unset($rawQuery[$this->map->parameter]);
        $routeParams = $this->scalars($rawRoute);
        $query = $this->values($rawQuery);
        // Strict, like reopenTarget(): a value that cannot be carried (nested, too long) or too many values would reopen
        // the dialog on another state than the URL asked for, so the route keeps its own answer.
        if (\count($routeParams) !== \count($rawRoute) || \count($query) !== \count($rawQuery)) {
            return null;
        }
        $params = $routeParams + $query;
        if ($this->valueCount($params) > self::MAX_PARAMETERS) {
            return null;
        }
        $pageParams = [];
        foreach ($entry->pageParameterMap() as $pageName => $name) {
            if (!\array_key_exists($name, $routeParams)) {
                return null;
            }
            $pageParams[$pageName] = $routeParams[$name];
        }
        foreach ($entry->pageDefaults as $name => $value) {
            $pageParams[$name] = $value;
        }
        $page = $entry->page;
        if (null !== $entry->pageResolver) {
            // Audit ZBD-L1: only for a request whose controller ran without an exception (not a 200 answered by an
            // entry point or an interstitial before it), see RemoteDialogControllerRanListener.
            if (true !== $request->attributes->get(RemoteDialogControllerRanListener::ATTRIBUTE)) {
                return null;
            }
            $resolved = $this->resolvePage($entry, $routeParams);
            if (null === $resolved) {
                return null;
            }
            [$page, $resolvedParams] = $resolved;
            $pageParams = array_replace($pageParams, $resolvedParams);
        }
        $reopen = ['route' => $entry->route];
        if ([] !== $params) {
            $reopen['params'] = $params;
        }
        try {
            $url = $this->urls->generate($page, $pageParams + [$this->map->parameter => $reopen]);
        } catch (RoutingException) {
            return null;
        }

        return RemoteDialogTarget::tryPath($url, $request);
    }

    /**
     * 2.74: the owning page route and its parameters the entry's resolver returns for the dialog route parameters, or
     * null (no resolver service, null, an exception, another route than the entry's page or 2.82 one of its pages, a
     * reserved parameter name, or parameters that cannot be carried whole).
     * Every failure gives the same answer as "no page link", so nothing tells whether the record exists.
     *
     * @param array<string, string> $routeParams
     *
     * @return array{0: string, 1: array<string, string>}|null
     */
    private function resolvePage(RemoteDialogContent $entry, array $routeParams): ?array
    {
        try {
            $resolver = $this->resolvers?->get((string) $entry->pageResolver);
            if (!$resolver instanceof RemoteDialogPageResolverInterface) {
                return null;
            }
            $resolved = $resolver->resolve($entry->route, $routeParams);
        } catch (Throwable $exception) {
            // Logged without the parameters or the message (they may name the record); the answer stays "no link".
            $this->logger?->warning('The remote dialog page resolver of route "{route}" failed ({exception_class}); no direct-GET redirect.', [
                'route' => $entry->route,
                'exception_class' => $exception::class,
            ]);

            return null;
        }

        return $this->resolvedParams($resolved, $entry->ownerPages());
    }

    /**
     * The route and parameters of a resolver answer when it names one of the entry's owning pages (its `page`, or 2.82
     * one of its `pages`: a closed list, never a route the answer invents) and every value can be carried whole, else
     * null. The answer comes from host code, so its shape is checked rather than trusted.
     *
     * @param list<string> $pages
     *
     * @return array{0: string, 1: array<string, string>}|null
     */
    private function resolvedParams(mixed $resolved, array $pages): ?array
    {
        if (!\is_array($resolved) || !\in_array($resolved['route'] ?? null, $pages, true) || !\is_array($resolved['params'] ?? null)) {
            return null;
        }
        $page = (string) $resolved['route'];
        $raw = $resolved['params'];
        // Audit ZBD-I1: the same reserved names as the configuration (the reopen parameter, `_fragment`).
        foreach (array_keys($raw) as $name) {
            if (\is_string($name) && RemoteDialogContentMap::isReservedPageParameter($name, $this->map->parameter)) {
                return null;
            }
        }
        $params = $this->scalars($raw);
        if (\count($params) !== \count($raw) || \count($params) > self::MAX_PARAMETERS) {
            return null;
        }

        return [$page, $params];
    }

    /**
     * The reopen attributes of the remote form dialog `$dialog` on the current page: empty when no marked route
     * belongs to this page and dialog (the default markup is unchanged).
     *
     * @return array<string, string>
     */
    public function dialogAttributes(string $dialog, ?Request $request = null): array
    {
        $request ??= $this->requests?->getCurrentRequest();
        $page = $request?->attributes->get('_route');
        if (!$request instanceof Request || !\is_string($page) || $this->map->isEmpty()) {
            return [];
        }
        $routes = $this->map->routesOf($page, $dialog);
        if ([] === $routes) {
            return [];
        }
        $attributes = [self::ATTR_PARAM => $this->map->parameter, self::ATTR_ROUTES => implode(' ', $routes)];
        $target = $this->reopenTarget($request, $routes);
        if (null !== $target) {
            $attributes[self::ATTR_ROUTE] = $target[0];
            $attributes[self::ATTR_URL] = $target[1];
        }

        return $attributes;
    }

    /**
     * The safe-listed route and its regenerated same-origin path named by the request's reopen query, or null.
     *
     * @param list<string> $routes the safe list
     *
     * @return array{0: string, 1: string}|null
     */
    private function reopenTarget(Request $request, array $routes): ?array
    {
        $reopen = $request->query->all()[$this->map->parameter] ?? null;
        if (!\is_array($reopen) || !\is_string($reopen['route'] ?? null) || !\in_array($reopen['route'], $routes, true) || !$this->urls instanceof UrlGeneratorInterface) {
            return null;
        }
        $raw = $reopen['params'] ?? [];
        if (!\is_array($raw) || \count($raw) > self::MAX_PARAMETERS) {
            return null;
        }
        $params = $this->values($raw);
        if (\count($params) !== \count($raw) || $this->valueCount($params) > self::MAX_PARAMETERS) {
            return null;
        }
        try {
            if (!$this->listsStayInQuery($this->urls, $reopen['route'], $params)) {
                return null;
            }
            $url = $this->urls->generate($reopen['route'], $params);
        } catch (RoutingException) {
            return null;
        }
        $path = RemoteDialogTarget::tryPath($url, $request);

        return null === $path ? null : [$reopen['route'], $path];
    }

    /**
     * 2.82: whether every list parameter of a reopen query ends up in the query string of the dialog route URL, never
     * in its path or host (a list for a route variable): the route is generated once with each list replaced by a
     * scalar probe, and each list name must come back as a query key. A crafted query naming a route variable with a
     * list is then ignored like any parameter the route rejects. True without list parameters (no extra generation).
     *
     * @param array<string, string|list<string>> $params
     *
     * @throws RoutingException when the route cannot be generated
     */
    private function listsStayInQuery(UrlGeneratorInterface $urls, string $route, array $params): bool
    {
        $lists = array_keys(array_filter($params, \is_array(...)));
        if ([] === $lists) {
            return true;
        }
        $probe = array_replace($params, array_fill_keys($lists, self::LIST_PROBE));
        parse_str((string) parse_url($urls->generate($route, $probe), \PHP_URL_QUERY), $query);
        foreach ($lists as $name) {
            if (self::LIST_PROBE !== ($query[$name] ?? null)) {
                return false;
            }
        }

        return true;
    }

    /**
     * The string-keyed scalar values of an array (route parameters, a resolver answer), as strings; others are dropped.
     *
     * @return array<string, string>
     */
    private function scalars(mixed $values): array
    {
        $scalars = [];
        foreach (\is_array($values) ? $values : [] as $name => $value) {
            $value = $this->scalar($value);
            if (\is_string($name) && '' !== $name && null !== $value) {
                $scalars[$name] = $value;
            }
        }

        return $scalars;
    }

    /**
     * 2.82: the string-keyed values of a query (the dialog request's, or a reopen query's params): scalars as strings
     * and one-level lists of scalars (`tags[]=a&tags[]=b`) as lists of strings; a map, a deeper nesting, an empty list
     * or an item that cannot be carried drops the value (the callers then refuse the whole set).
     *
     * @return array<string, string|list<string>>
     */
    private function values(mixed $values): array
    {
        $carried = [];
        foreach (\is_array($values) ? $values : [] as $name => $value) {
            if (!\is_string($name) || '' === $name) {
                continue;
            }
            $value = \is_array($value) ? $this->listOf($value) : $this->scalar($value);
            if (null !== $value) {
                $carried[$name] = $value;
            }
        }

        return $carried;
    }

    /** A scalar as a string of at most {@see MAX_VALUE_LENGTH} characters, else null. */
    private function scalar(mixed $value): ?string
    {
        if (!\is_scalar($value)) {
            return null;
        }
        $value = \is_bool($value) ? ($value ? '1' : '0') : (string) $value;

        return \strlen($value) <= self::MAX_VALUE_LENGTH ? $value : null;
    }

    /**
     * 2.82: a non-empty list of at most {@see MAX_PARAMETERS} carried scalars, else null.
     *
     * @param array<mixed> $value
     *
     * @return list<string>|null
     */
    private function listOf(array $value): ?array
    {
        if ([] === $value || !array_is_list($value) || \count($value) > self::MAX_PARAMETERS) {
            return null;
        }
        $items = [];
        foreach ($value as $item) {
            $item = $this->scalar($item);
            if (null === $item) {
                return null;
            }
            $items[] = $item;
        }

        return $items;
    }

    /**
     * 2.82: the number of values of a parameter set, a list item counting as one value.
     *
     * @param array<string, string|list<string>> $params
     */
    private function valueCount(array $params): int
    {
        $count = 0;
        foreach ($params as $value) {
            $count += \is_array($value) ? \count($value) : 1;
        }

        return $count;
    }
}
