<?php

declare(strict_types=1);

namespace App\Controller;

use Nowo\UiKitBundle\Dialog\RemoteDialogResponder;
use Nowo\UiKitBundle\View\FormPage;
use Nowo\UiKitBundle\View\PageHeader;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\Form\Extension\Core\Type\FormType;
use Symfony\Component\Form\Extension\Core\Type\TextareaType;
use Symfony\Component\Form\Extension\Core\Type\TextType;
use Symfony\Component\Form\FormError;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

/**
 * UiKit 2.97: where the toasts stand (`?placement=`, one of Theme::TOASTS_PLACEMENTS) and toasts over modal dialogs
 * (`?in_dialogs=0` turns the row off), in the generic, side, confirm, confirm_dialog and remote form dialogs. The remote
 * form answers UiKit's own form fragment (@NowoUiKit/layout/form_fragment.html.twig) to a dialog request and the form
 * scaffold otherwise. Stateless; the responses forbid inline style attributes and handlers (CSP).
 */
final class KitToastsController extends AbstractController
{
    #[Route('/kit/toasts', name: 'kit_toasts', methods: ['GET'])]
    public function __invoke(Request $request): Response
    {
        return $this->secured($this->render('kit/toasts.html.twig', [
            'placement' => $request->query->getString('placement', 'bottom-end'),
            'in_dialogs' => $request->query->getBoolean('in_dialogs', true),
            'saved' => $request->query->getString('saved'),
        ]));
    }

    /** `?blocked=1`: the limit of the plan is reached, so there is no form. */
    #[Route('/kit/toasts/note', name: 'kit_toasts_note', methods: ['GET', 'POST'])]
    public function note(Request $request, RemoteDialogResponder $dialog): Response
    {
        $blocked = $request->query->getBoolean('blocked');
        $form = $this->container->get('form.factory')->createNamedBuilder('note', FormType::class)
            ->add('title', TextType::class, ['required' => false, 'label' => 'Title'])
            ->add('text', TextareaType::class, ['required' => false, 'label' => 'Text', 'attr' => ['rows' => 30]])
            ->getForm();
        $form->handleRequest($request);
        $status = Response::HTTP_OK;
        if (!$blocked && $form->isSubmitted() && $form->isValid()) {
            $title = trim((string) $form->get('title')->getData());
            if ('' !== $title && 'taken' !== $title) {
                return $dialog->redirectToRoute('kit_toasts', ['saved' => $title]);
            }
            if ('' === $title) {
                $form->get('title')->addError(new FormError('Enter a title.'));
                $status = Response::HTTP_UNPROCESSABLE_ENTITY;
            } else {
                $form->addError(new FormError('Another note was saved with this title meanwhile.'));
                $status = $dialog->conflictStatus($request);
            }
        }
        $page = new FormPage(
            new PageHeader('New note', 'Notes are visible to everyone in the project.'),
            $blocked ? null : $form->createView(),
            'Save note',
            $this->generateUrl('kit_toasts'),
            bundle: 'DemoPlatformCatalogue',
            attributes: ['data-testid' => 'note-form'],
            formThemes: ['@NowoUiKit/form/nowo_ui_layout.html.twig'],
        );

        return $this->secured($dialog->fragment($this->render($dialog->template('kit/toasts_note.html.twig', '@NowoUiKit/layout/form_fragment.html.twig', $request), [
            'page' => $page,
            'blocked' => $blocked ? 'This plan allows 10 notes. Delete one to add another.' : null,
        ], new Response(status: $status))));
    }

    private function secured(Response $response): Response
    {
        $response->headers->set('Content-Security-Policy', "script-src 'self'; style-src-attr 'none'; script-src-attr 'none'");

        return $response;
    }
}
