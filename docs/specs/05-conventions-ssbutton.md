# Spec 05: Component conventions and SSButton

## Problem Statement

The library is greenfield. Without written conventions, each component would pick its own prefix, prop names, class handling and link behaviour. Consumers in Laravel and Inertia apps would then face a different API from each component. The first component also sets the pattern that every later component copies, so it has to be right before the rest are built.

## Solution

Define the component conventions and implement the first component, `SSButton`, against them. The conventions are:

- Components use the `SS` prefix.
- Props use daisyUI vocabulary: `variant`, `size`, `outline`, `ghost`.
- String unions are exported as types.
- Components are thin typed wrappers over daisyUI classes.
- `class` and attributes fall through to the root element.
- Link-capable components take an `as` prop or a slot. They have no Inertia dependency.
- Class names are complete literal strings so the Tailwind scan can find them.
- Modules are SSR-safe: no `window` access at import time, and IDs come from a useId-style helper.

`SSButton` proves these conventions end to end. It is the reference for the components that follow.

## User Stories

1. As a consumer developer, I want to render `SSButton` with a daisyUI variant, so that the button matches the theme without writing classes myself.
2. As a consumer developer, I want to choose a size for `SSButton`, so that it fits dense and spacious layouts.
3. As a consumer developer, I want an outline style on `SSButton`, so that I can use a secondary emphasis.
4. As a consumer developer, I want a ghost style on `SSButton`, so that I can use a low-emphasis action in toolbars.
5. As a consumer developer, I want to import the variant, size and other option types, so that my own wrappers and props are type-checked.
6. As a consumer developer, I want to pass `class` to `SSButton`, so that I can adjust layout at the call site.
7. As a consumer developer, I want native attributes such as `type`, `disabled` and `aria-*` to reach the button element, so that forms and accessibility work as usual.
8. As a consumer developer, I want to render `SSButton` as a link through `as`, so that navigation actions look like buttons.
9. As a consumer developer, I want to render `SSButton` as a link through a slot, so that I can pass my own router link component.
10. As a consumer developer, I want the package to not depend on Inertia, so that I can use it in any Vue app.
11. As a consumer developer, I want to render the library during SSR, so that my server-rendered pages do not crash on import.
12. As a consumer developer, I want the Tailwind scan of my app to find every class the library uses, so that styles are not missing in production.
13. As a library contributor, I want the conventions written down, so that new components follow the same API without a review argument each time.
14. As a library contributor, I want the test suite to cover each option combination, so that a regression in a variant is caught before release.

## Implementation Decisions

- The component name is `SSButton`. The file and export names follow the `SS` prefix rule.
- Props use daisyUI 5 button vocabulary. The exact variant and size members are the daisyUI set, mapped one to one. No new names are invented.
- `outline` and `ghost` are boolean props that map to the daisyUI modifier classes.
- Option unions are declared once and exported as named types from the package entry.
- The class list is a static lookup from prop values to literal class strings. No class name is assembled by string concatenation.
- The root element is `<button>` by default. When `as` is set, the component renders that element. When a slot is used, the slot content replaces the root element and receives the same classes. The exact shape of the slot API is an open question below.
- The component passes `class` and attributes through to the root element. It does not declare a fallback root.
- The component does not import from any router or Inertia package.
- Conventions are recorded in the package's contributor documentation. Consumer-facing docs are ticket 17.
- The SSR-safe ID helper is a shared utility. This ticket does not add IDs to `SSButton`, so it does not need the helper. Its location and first use are an open question below.

## Testing Decisions

Good tests assert what a consumer sees: rendered element, classes, attributes and emitted events. They do not assert internal state or the shape of the lookup table.

- Render tests for the default `<button>` and each variant, size, outline and ghost option. Assert the rendered classes.
- A render test for `as` set to a link-like element. Assert the element type and that the classes are kept.
- A slot test that passes a custom element and checks that the classes and attributes reach it.
- A fallthrough test for `class` and native attributes such as `type`, `disabled` and `aria-label`.
- An SSR test that renders the component on the server without errors and without referencing `window`.
- A type test that the exported option types match the values accepted by the component.

Prior art: none in this repo yet. Test tooling (Vitest with Vue Test Utils) comes from ticket 02 and ticket 06. Storybook and axe checks come from ticket 01 and ticket 06.

## Out of Scope

- Other components. Display, form, choice, overlay and table components are in tickets 07 to 16.
- A form control `v-model` implementation. Its convention is recorded here, but `SSButton` is not a form control.
- Visual regression testing. The planning context excludes it from v1.
- Consumer documentation pages and the Inertia recipe. These are in ticket 17.
- Changes to the theme or design tokens. Those are in ticket 02.

## Further Notes

Open questions to answer before or during implementation:

1. Slot API shape. Should the slot receive the classes as a scoped prop, or should the component wrap the slot content in a root element that carries the classes? Both work with the `as` convention, but they differ for consumers.
2. Exact daisyUI 5 variant and size members to expose. The spec says to map daisyUI vocabulary one to one. Confirm the list against the installed daisyUI version.
3. Whether `SSButton` should set `type="button"` by default. Without it, a button inside a form submits the form.
4. Where the SSR-safe ID helper lives and whether ticket 05 adds it or ticket 08 does. `SSButton` does not need IDs.
5. Whether a `disabled` state on link rendering should remove the link from keyboard focus, or whether that is left to the consumer.
6. Whether the test setup from ticket 02 is enough for SSR tests, or whether ticket 06 must land first. Ticket 05 is blocked only by ticket 02.
