<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Tests\Integration;

use LogicException;
use Nowo\UiKitBundle\Dialog\RemoteDialogPageResolverInterface;
use Nowo\UiKitBundle\NowoUiKitBundle;
use PHPUnit\Framework\TestCase;
use Psr\Log\NullLogger;
use Symfony\Bundle\FrameworkBundle\FrameworkBundle;
use Symfony\Bundle\FrameworkBundle\Kernel\MicroKernelTrait;
use Symfony\Bundle\TwigBundle\TwigBundle;
use Symfony\Component\Config\Definition\Exception\InvalidConfigurationException;
use Symfony\Component\Config\Loader\LoaderInterface;
use Symfony\Component\DependencyInjection\ContainerBuilder;
use Symfony\Component\DependencyInjection\Reference;
use Symfony\Component\Filesystem\Filesystem;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\RequestStack;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;
use Symfony\Component\HttpKernel\Kernel;
use Symfony\Component\Routing\Loader\Configurator\RoutingConfigurator;
use Twig\Environment;

/**
 * 2.82: `pages` end to end in a booted kernel with the Beacon shapes — a documentation link whose owning page is the
 * issue or the uptime monitor of the record, and a correction request whose page is the day when it exists, else the
 * index (both through a resolver choosing from a closed list). The dialog reopens on whichever listed page the
 * resolver chose; a denied record keeps its 404, a record the resolver maps outside the list never redirects; list
 * query values are carried; a listed page that is not a route fails the boot.
 */
final class RemoteDialogPageChoiceKernelTest extends TestCase
{
    private const NAVIGATE = ['HTTP_SEC_FETCH_MODE' => 'navigate', 'HTTP_SEC_FETCH_DEST' => 'document'];

    private static ?PageChoiceTestKernel $kernel = null;

    /** @var list<string> */
    private static array $dirs = [];

    public static function setUpBeforeClass(): void
    {
        self::$kernel = new PageChoiceTestKernel(self::dir());
        self::$kernel->boot();
    }

    public static function tearDownAfterClass(): void
    {
        self::$kernel?->shutdown();
        self::$kernel = null;
        (new Filesystem())->remove(self::$dirs);
        self::$dirs = [];
    }

    private static function dir(): string
    {
        $dir = sys_get_temp_dir().'/nowo-ui-kit-page-choice-'.bin2hex(random_bytes(4));
        self::$dirs[] = $dir;

        return $dir;
    }

    private function request(string $uri): Response
    {
        \assert(self::$kernel instanceof PageChoiceTestKernel);
        $response = self::$kernel->handle(Request::create($uri, 'GET', [], [], [], self::NAVIGATE));
        self::$kernel->terminate(Request::create($uri), $response);

        return $response;
    }

    public function testTheDocumentationLinkOfAnIssueLandsOnTheIssue(): void
    {
        $location = (string) $this->request('/wiki/documentation/issue/i-9/link')->headers->get('Location');

        self::assertSame('/issues/i-9?_dialog%5Broute%5D=wiki_documentation_link&_dialog%5Bparams%5D%5Btype%5D=issue&_dialog%5Bparams%5D%5Bid%5D=i-9', $location);
        $page = (string) $this->request($location)->getContent();
        self::assertStringContainsString('data-nowo-ui-remote-form-reopen-routes="wiki_documentation_link"', $page);
        self::assertStringContainsString('data-nowo-ui-remote-form-reopen-url="/wiki/documentation/issue/i-9/link"', $page);
    }

    public function testTheDocumentationLinkOfAMonitorLandsOnTheMonitorWithItsListQuery(): void
    {
        $location = (string) $this->request('/wiki/documentation/monitor/12/link?tags[]=a&tags[]=b')->headers->get('Location');

        self::assertStringStartsWith('/uptime/monitors/12?', $location);
        $page = (string) $this->request($location)->getContent();
        self::assertStringContainsString('data-nowo-ui-remote-form-reopen-routes="wiki_documentation_link"', $page);
        self::assertStringContainsString('data-nowo-ui-remote-form-reopen-url="/wiki/documentation/monitor/12/link?tags%5B0%5D=a&amp;tags%5B1%5D=b"', $page);
    }

    public function testTheCorrectionRequestLandsOnItsDayOrTheIndex(): void
    {
        self::assertStringStartsWith('/working-time/days/2026-12-01?', (string) $this->request('/working-time/correction-request?date=2026-12-01')->headers->get('Location'));
        $index = (string) $this->request('/working-time/correction-request?date=2026-01-01')->headers->get('Location');
        self::assertSame('/working-time?_dialog%5Broute%5D=working_time_correction_request&_dialog%5Bparams%5D%5Bdate%5D=2026-01-01', $index);
        self::assertStringContainsString('data-nowo-ui-remote-form-reopen-url="/working-time/correction-request?date=2026-01-01"', (string) $this->request($index)->getContent());
    }

    public function testADeniedRecordKeepsItsNotFound(): void
    {
        $response = $this->request('/wiki/documentation/issue/hidden/link');

        self::assertSame(404, $response->getStatusCode());
        self::assertFalse($response->headers->has('Location'));
    }

    public function testARecordTheResolverMapsOutsideTheListNeverRedirects(): void
    {
        // The resolver answers a page that is not in `pages` (a foreign record): same answer as no page link.
        $response = $this->request('/wiki/documentation/foreign/f-1/link');

        self::assertSame(200, $response->getStatusCode());
        self::assertSame('<form data-owner="foreign/f-1"></form>', $response->getContent());
        self::assertFalse($response->headers->has('Location'));
    }

    public function testAReopenQueryOfTheRouteOnAPageNotListedIsIgnored(): void
    {
        $page = (string) $this->request('/admin/a-1?_dialog[route]=wiki_documentation_link&_dialog[params][type]=issue&_dialog[params][id]=i-9')->getContent();

        self::assertStringNotContainsString('reopen', $page);
    }

    public function testAListedPageThatIsNotARouteFailsTheBoot(): void
    {
        $kernel = new PageChoiceTestKernel(self::dir(), ['wiki_documentation_link' => ['pages' => ['issue_show', 'task_show'], 'dialog' => 'doc-dialog', 'page_resolver' => 'app.documentation_owner']]);

        $this->expectException(LogicException::class);
        $this->expectExceptionMessage('the owning page "task_show" of remote dialog route "wiki_documentation_link" is not a route of the application');
        $kernel->boot();
    }

    public function testPagesWithoutResolverFailTheBoot(): void
    {
        $kernel = new PageChoiceTestKernel(self::dir(), ['wiki_documentation_link' => ['pages' => ['issue_show'], 'dialog' => 'doc-dialog']]);

        $this->expectException(InvalidConfigurationException::class);
        $this->expectExceptionMessage('need a page_resolver');
        $kernel->boot();
    }
}

/**
 * @internal the host's owner lookup: read-only, stateless per call, checks access itself (here: "hidden" is denied
 *           by the controller first, "foreign" maps to a page outside the list)
 */
final readonly class DocumentationOwnerResolver implements RemoteDialogPageResolverInterface
{
    public function __construct(private RequestStack $requests)
    {
    }

    public function resolve(string $route, array $params): ?array
    {
        if ('working_time_correction_request' === $route) {
            // A query value is not a route parameter: read it from the request being answered (per call, no memo).
            $date = $this->requests->getMainRequest()?->query->all()['date'] ?? null;

            return '2026-12-01' === $date ? ['route' => 'working_time_day', 'params' => ['date' => $date]] : ['route' => 'working_time_index', 'params' => []];
        }

        return match ($params['type'] ?? null) {
            'issue' => ['route' => 'issue_show', 'params' => ['id' => $params['id'] ?? '']],
            'monitor' => ['route' => 'monitor_show', 'params' => ['id' => $params['id'] ?? '']],
            'foreign' => ['route' => 'admin_show', 'params' => ['id' => $params['id'] ?? '']],
            default => null,
        };
    }
}

/**
 * @internal
 */
final class PageChoiceTestKernel extends Kernel
{
    use MicroKernelTrait;

    /**
     * @param array<string, mixed>|null $routes replaces the Beacon entries (boot failure cases)
     */
    public function __construct(private readonly string $dir, private readonly ?array $routes = null)
    {
        parent::__construct('test', false);
    }

    public function registerBundles(): iterable
    {
        yield new FrameworkBundle();
        yield new TwigBundle();
        yield new NowoUiKitBundle();
    }

    public function getProjectDir(): string
    {
        return $this->dir;
    }

    public function getCacheDir(): string
    {
        return $this->dir.'/cache';
    }

    public function getLogDir(): string
    {
        return $this->dir.'/log';
    }

    protected function configureContainer(ContainerBuilder $container, LoaderInterface $loader): void
    {
        $container->loadFromExtension('framework', ['test' => true, 'secret' => 'test', 'http_method_override' => false, 'router' => ['utf8' => true]]);
        $container->loadFromExtension('twig', ['default_path' => '%kernel.project_dir%/templates']);
        $container->register('logger', NullLogger::class);
        $container->register('app.documentation_owner', DocumentationOwnerResolver::class)->setArguments([new Reference('request_stack')]);
        $container->loadFromExtension('nowo_ui_kit', ['remote_dialog' => ['direct_get' => ['routes' => $this->routes ?? [
            'wiki_documentation_link' => ['pages' => ['issue_show', 'monitor_show'], 'dialog' => 'doc-dialog', 'page_resolver' => 'app.documentation_owner'],
            'working_time_correction_request' => ['pages' => ['working_time_day', 'working_time_index'], 'dialog' => 'correction-dialog', 'page_resolver' => 'app.documentation_owner'],
        ]]]]);
    }

    protected function configureRoutes(RoutingConfigurator $routes): void
    {
        $routes->add('issue_show', '/issues/{id}')->controller('kernel::page')->defaults(['dialog' => 'doc-dialog']);
        $routes->add('monitor_show', '/uptime/monitors/{id}')->controller('kernel::page')->requirements(['id' => '\d+'])->defaults(['dialog' => 'doc-dialog']);
        $routes->add('admin_show', '/admin/{id}')->controller('kernel::page')->defaults(['dialog' => 'doc-dialog']);
        $routes->add('wiki_documentation_link', '/wiki/documentation/{type}/{id}/link')->controller('kernel::link');
        $routes->add('working_time_day', '/working-time/days/{date}')->controller('kernel::page')->defaults(['dialog' => 'correction-dialog']);
        $routes->add('working_time_index', '/working-time')->controller('kernel::page')->defaults(['dialog' => 'correction-dialog']);
        $routes->add('working_time_correction_request', '/working-time/correction-request')->controller('kernel::correction');
    }

    public function page(Environment $twig, string $dialog): Response
    {
        return new Response($twig->render('@NowoUiKitBundle/partials/_remote_form_dialog.html.twig', ['id' => $dialog]));
    }

    public function link(string $type, string $id): Response
    {
        // The controller's own access check runs first: a record the user may not see is a 404.
        if ('hidden' === $id) {
            throw new NotFoundHttpException();
        }

        return new Response(\sprintf('<form data-owner="%s/%s"></form>', $type, $id));
    }

    public function correction(): Response
    {
        return new Response('<form data-correction></form>');
    }
}
