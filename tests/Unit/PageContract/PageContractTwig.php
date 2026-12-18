<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Tests\Unit\PageContract;

use Nowo\UiKitBundle\Appearance\AppearanceView;
use Nowo\UiKitBundle\Dialog\RemoteDialogHeaders;
use Nowo\UiKitBundle\Theme\FontPreload;
use Nowo\UiKitBundle\Theme\TabsOverflowResolverInterface;
use Nowo\UiKitBundle\Theme\Theme;
use Nowo\UiKitBundle\Twig\ErrorPageExtension;
use Nowo\UiKitBundle\Twig\ThemeExtension;
use Nowo\UiKitBundle\View\ErrorIllustrationProviderInterface;
use Psr\Log\LoggerInterface;
use ReflectionClass;
use Symfony\Bridge\Twig\Extension\FormExtension;
use Symfony\Bridge\Twig\Extension\TranslationExtension;
use Symfony\Bridge\Twig\Form\TwigRendererEngine;
use Symfony\Component\Form\FormFactoryInterface;
use Symfony\Component\Form\FormRenderer;
use Symfony\Component\Form\Forms;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\RequestStack;
use Symfony\Component\Translation\Loader\ArrayLoader as TranslationArrayLoader;
use Symfony\Component\Translation\Loader\YamlFileLoader;
use Symfony\Component\Translation\Translator;
use Twig\Environment;
use Twig\Loader\ArrayLoader;
use Twig\Loader\ChainLoader;
use Twig\Loader\FilesystemLoader;
use Twig\RuntimeLoader\FactoryRuntimeLoader;
use Twig\TwigFunction;

/**
 * Real Twig environment for the page contract render tests: UiKit views under @NowoUiKitBundle and @NowoUiKit,
 * the real translator with UiKit catalogues, the Form extension (form_div_layout), the ThemeExtension, stub
 * `path()` / `asset()`.
 */
final class PageContractTwig
{
    public static function root(): string
    {
        return \dirname(__DIR__, 3);
    }

    /**
     * @param array<string, string>                                     $templates            extra in-memory templates
     * @param array<string, mixed>                                      $theme                processed nowo_ui_kit.theme config
     * @param array{admin?: string, guest?: string}                     $layouts
     * @param array<string, mixed>                                      $errorPages           processed nowo_ui_kit.error_pages (2.6)
     * @param array<string, array<string, string>>                      $messages             extra catalogues: domain => [id => text] (locale $locale)
     * @param array<string, mixed>|null                                 $shell                nowo_ui_kit_shell global (2.6; null = not defined)
     * @param FontPreload|null                                          $fontPreload          font preload tags (2.21)
     * @param array{presentation: string, compact_actions: string}|null $header               nowo_ui_kit.header (2.27; null = defaults)
     * @param string                                                    $sidebarLayout        nowo_ui_kit.shell.sidebar_layout (2.32)
     * @param AppearanceView|null                                       $appearanceView       appearance seen by the kit templates (2.40; null = none)
     * @param ErrorIllustrationProviderInterface|null                   $illustrationProvider error page illustration provider (2.47)
     * @param LoggerInterface|null                                      $logger               logger of the error page extension (2.47)
     * @param TabsOverflowResolverInterface|null                        $tabsOverflowResolver per-request overflow mode of the tabs partial (2.88)
     */
    public static function create(
        array $templates = [],
        array $theme = [],
        string $framework = 'bootstrap5',
        array $layouts = [],
        ?Request $request = null,
        bool $breadcrumbKit = true,
        string $locale = 'en',
        bool $breadcrumbs = true,
        array $errorPages = [],
        array $messages = [],
        ?array $shell = null,
        ?FontPreload $fontPreload = null,
        ?array $header = null,
        string $sidebarLayout = 'below-header',
        ?RemoteDialogHeaders $remoteDialogHeaders = null,
        ?AppearanceView $appearanceView = null,
        ?ErrorIllustrationProviderInterface $illustrationProvider = null,
        ?LoggerInterface $logger = null,
        string $sidebarStyle = 'classic',
        ?TabsOverflowResolverInterface $tabsOverflowResolver = null,
    ): Environment {
        $views = self::root().'/src/Resources/views';
        $fs = new FilesystemLoader();
        $fs->addPath($views, 'NowoUiKitBundle');
        $fs->addPath($views, 'NowoUiKit');
        $formViews = \dirname((string) (new ReflectionClass(FormExtension::class))->getFileName(), 2).'/Resources/views/Form';
        $fs->addPath($formViews);

        $twig = new Environment(new ChainLoader([new ArrayLoader($templates), $fs]), ['strict_variables' => true, 'autoescape' => 'html']);

        $translator = new Translator($locale);
        $translator->addLoader('yaml', new YamlFileLoader());
        foreach (glob(self::root().'/src/Resources/translations/NowoUiKitBundle.*.yaml') ?: [] as $file) {
            $translator->addResource('yaml', $file, explode('.', basename($file))[1], 'NowoUiKitBundle');
        }
        $translator->addLoader('array', new TranslationArrayLoader());
        foreach ($messages as $domain => $catalogue) {
            $translator->addResource('array', $catalogue, $locale, $domain);
        }
        $twig->addExtension(new TranslationExtension($translator));

        $engine = new TwigRendererEngine(['form_div_layout.html.twig'], $twig);
        $twig->addRuntimeLoader(new FactoryRuntimeLoader([FormRenderer::class => static fn (): FormRenderer => new FormRenderer($engine)]));
        $twig->addExtension(new FormExtension());

        $requestStack = new RequestStack();
        $request ??= new Request([], [], ['_route' => 'items_index', '_route_params' => []]);
        $requestStack->push($request);

        $twig->addExtension(new ThemeExtension(
            Theme::fromConfig($framework, $theme),
            $layouts + ['admin' => '@NowoUiKit/layout/admin.html.twig', 'guest' => '@NowoUiKit/layout/guest.html.twig'],
            ['breadcrumb_kit' => $breadcrumbKit, 'collection' => null, 'enabled' => $breadcrumbs],
            $translator,
            $requestStack,
            fontPreload: $fontPreload,
            header: $header ?? ['presentation' => 'standard', 'compact_actions' => 'page'],
            sidebarLayout: $sidebarLayout,
            remoteDialogHeaders: $remoteDialogHeaders,
            appearanceView: $appearanceView ?? new AppearanceView(),
            sidebarStyle: $sidebarStyle,
            tabsOverflowResolver: $tabsOverflowResolver,
        ));
        $twig->addExtension(new ErrorPageExtension($errorPages, $translator, $requestStack, $illustrationProvider, $logger));
        if (null !== $shell) {
            $twig->addGlobal('nowo_ui_kit_shell', $shell);
        }
        $twig->addFunction(new TwigFunction('asset', static fn (string $path, ?string $package = null): string => '/bundles/nowouikit/'.$path));
        $twig->addFunction(new TwigFunction('path', static fn (string $name, array $params = []): string => '/'.$name.([] === $params ? '' : '?'.http_build_query($params))));
        $twig->addGlobal('nowo_ui_kit_css_framework', $framework);
        $twig->addGlobal('nowo_ui_kit_icon_set', 'bootstrap-icons');
        $twig->addGlobal('nowo_ui_kit_row_actions_display', 'icon');
        $twig->addGlobal('app', new class($request) {
            public function __construct(public readonly Request $request)
            {
            }

            /**
             * @return array<string, list<mixed>>
             */
            public function getFlashes(): array
            {
                return ['success' => ['Saved.']];
            }
        });

        return $twig;
    }

    public static function forms(): FormFactoryInterface
    {
        return Forms::createFormFactoryBuilder()->getFormFactory();
    }
}
