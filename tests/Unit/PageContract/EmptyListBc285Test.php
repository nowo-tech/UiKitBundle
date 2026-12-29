<?php

declare(strict_types=1);

namespace Nowo\UiKitBundle\Tests\Unit\PageContract;

use Nowo\UiKitBundle\View\Action;
use Nowo\UiKitBundle\View\Column;
use Nowo\UiKitBundle\View\EmptyState;
use Nowo\UiKitBundle\View\ListPage;
use Nowo\UiKitBundle\View\PageHeader;
use PHPUnit\Framework\TestCase;

/**
 * ZKL-v-1 (2.86.1): with the card copy and `empty_embedded` both off, an empty `page/list.html.twig` renders
 * byte-identical to UiKit 2.85.0. The fixture was rendered by the v2.85.0 templates from exactly this scenario; no
 * whitespace normalisation.
 */
final class EmptyListBc285Test extends TestCase
{
    public function testEmptyListDefaultIsByteIdenticalToTwoEightyFive(): void
    {
        self::assertSame((string) file_get_contents(\dirname(__DIR__, 2).'/Fixtures/bc-2.85/empty_list.html'), TabMark295::strip($this->render(null, null)));
    }

    public function testEmptyListWithoutAnEmptyStateModelIsByteIdenticalToo(): void
    {
        $html = PageContractTwig::create()->render('@NowoUiKit/page/list.html.twig', ['page' => new ListPage(new PageHeader('Projects'), [new Column('name')], [])]);

        self::assertFalse(str_contains($html, 'data-nowo-ui-list-card'));
        self::assertSame((string) file_get_contents(\dirname(__DIR__, 2).'/Fixtures/bc-2.85/empty_list_no_model.html'), TabMark295::strip($html));
    }

    public function testTheCardAndTheFlatEmptyStateStillWrapTheEmptyList(): void
    {
        self::assertStringContainsString('data-nowo-ui-list-card', $this->render(true, null));
        self::assertStringContainsString('data-nowo-ui-list-card', $this->render(null, true));
    }

    private function render(?bool $embedded, ?bool $copy): string
    {
        $create = new Action('create', 'New project', variant: 'primary', attributes: ['data-testid' => 'new-project'], dialogId: 'new-project-dialog', cardPrimary: true);

        return PageContractTwig::create()->render('@NowoUiKit/page/list.html.twig', ['page' => new ListPage(
            new PageHeader('Projects', actions: [$create]),
            [new Column('name')],
            [],
            empty: new EmptyState('No projects yet'),
            cardPrimaryAction: $copy,
            emptyEmbedded: $embedded,
        )]);
    }
}
