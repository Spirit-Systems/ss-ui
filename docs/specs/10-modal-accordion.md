# Spec 10: Modal and Accordion

## Problem Statement

Consumers need a modal dialog and an accordion for Laravel and Inertia apps, but the library has neither. Hand-rolled versions tend to miss focus management, keyboard support, and SSR safety. Modal and Accordion should use browser-native behaviour where it exists, so the library ships less JavaScript and fewer accessibility gaps.

## Solution

Provide SSModal, built on the native `<dialog>` element, and SSAccordion, built on native `<details>`. Both are thin typed wrappers over daisyUI classes, following the component conventions from ticket 05. Both fall through class and attributes to their root and render safely under SSR. Neither depends on Inertia or Reka UI.

## User Stories

1. As a developer, I want to open a modal from a button, so that I can show focused content without leaving the page.
2. As a developer, I want the modal to close on Escape, so that keyboard users can dismiss it.
3. As a keyboard user, I want focus kept inside an open modal, so that I do not tab into hidden page content.
4. As a keyboard user, I want focus returned to the trigger when a modal closes, so that I can continue where I left off.
5. As a developer, I want a modal title and body slot, so that I can compose standard dialog content.
6. As a developer, I want to expand and collapse accordion sections, so that I can show long content in compact form.
7. As a keyboard user, I want accordion headers reachable and operable with the keyboard, so that I can use the accordion without a mouse.
8. As a screen reader user, I want accordion state (expanded or collapsed) announced, so that I know what is open.
9. As a developer, I want daisyUI styling applied through typed props, so that I do not write raw class names.
10. As a developer, I want class and attributes passed to the root element, so that I can adjust layout per use.
11. As a developer rendering on the server, I want these components to render without errors, so that Inertia SSR works.
12. As a maintainer, I want behaviour tested through external output, so that internal refactors do not break tests.

## Implementation Decisions

- SSModal wraps the native `<dialog>` element. Open and close use the element's own dialog behaviour; Escape closing comes from the platform.
- SSAccordion wraps native `<details>` and `<summary>`. Expand and collapse use the platform's own behaviour.
- Props use daisyUI vocabulary, consistent with ticket 05.
- Element IDs needed for label association use the SSR-safe ID helper.
- No `window` access at import or first render.
- No dependency on Inertia or Reka UI.
- Class and attrs fall through to the root element.

## Testing Decisions

- Tests assert external behaviour only: rendered markup, open and closed state as seen from the DOM, and emitted events.
- Vitest with Vue Test Utils covers open, close, and expand and collapse for both components.
- Storybook stories cover each variant and run axe a11y checks.
- An SSR render check confirms both components render without window access.
- Prior art: components from tickets 05 through 09 and the quality harness from ticket 06.

## Out of Scope

- Reka UI based dialog or accordion.
- Animation or transition styling beyond daisyUI defaults.
- Nested modals.
- Visual regression tests (none in v1).
- Inertia-specific link handling inside either component.

## Further Notes

Open questions to answer before or during implementation:

- Modal control: should open and close be driven by a v-model style prop, by exposed methods, or both?
- Modal dismissal: should backdrop click close the modal, and is that configurable?
- Accordion mode: should one item or many be open at a time, and is this a prop?
- Accordion control: should open state be controllable (v-model) or only uncontrolled?
- Modal size and placement variants: which daisyUI modifiers are exposed in v1?
- Focus return target when the trigger is removed from the DOM while the modal is open: fallback behaviour?
