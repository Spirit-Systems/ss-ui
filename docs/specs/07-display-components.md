# Spec 07: Display components: Badge, Alert, Card, Loading, Skeleton, Kbd

## Problem Statement

Consumers building Laravel and Inertia pages need small, consistent display elements: status badges, feedback alerts, content cards, loading indicators, placeholder skeletons and keyboard shortcut hints. Without typed components they hand-write daisyUI class strings, which drift between pages and are easy to get wrong.

## Solution

Ship six display components with the `SS` prefix: SSBadge, SSAlert, SSCard, SSLoading, SSSkeleton and SSKbd. Each is a thin typed wrapper over the matching daisyUI component, using daisyUI vocabulary for its props. They follow the conventions set in ticket 05: `class` and attributes fall through to the root, props are string unions exported as types, and class names are literal strings. None of them has behavioural state, so none needs Reka UI or a native element beyond the one daisyUI already implies.

## User Stories

1. As a consumer developer, I want to render an SSBadge with a daisyUI colour variant, so that I can show a status without writing class names.
2. As a consumer developer, I want SSBadge to support outline and ghost styling, so that it matches the rest of my daisyUI-based design.
3. As a consumer developer, I want SSBadge to support size options, so that it fits both dense tables and headings.
4. As a consumer developer, I want to render an SSAlert with a status variant, so that I can show success, info, warning or error feedback.
5. As a consumer developer, I want SSAlert content to be provided through a default slot, so that I can put any markup inside it.
6. As a consumer developer, I want SSAlert to announce itself to assistive technology when it appears, so that users of screen readers notice important messages.
7. As a consumer developer, I want to render an SSCard with optional header, body and actions areas, so that I only pay for the sections I use.
8. As a consumer developer, I want SSCard to accept an image or figure area, so that I can show cards with media.
9. As a consumer developer, I want to render an SSLoading indicator with a choice of daisyUI loading styles and sizes, so that I can signal work in progress.
10. As a consumer developer, I want SSLoading to carry an accessible label, so that screen reader users know something is loading.
11. As a consumer developer, I want to render an SSSkeleton placeholder, so that I can reserve space while content loads.
12. As a consumer developer, I want SSSkeleton to be hidden from assistive technology, so that empty placeholders do not add noise for screen reader users.
13. As a consumer developer, I want to render an SSKbd element with my shortcut text, so that I can show keyboard hints.
14. As a consumer developer, I want SSKbd to support size options, so that it matches the surrounding text.
15. As a consumer developer, I want to pass my own `class` to any display component, so that I can adjust layout without forking the component.
16. As a consumer developer, I want to pass extra attributes such as `data-*` or `aria-*` to any display component, so that I can test and label it.
17. As a consumer developer, I want these components to render during server-side rendering in Laravel and Inertia, so that pages do not break on first load.
18. As a consumer developer, I want to import the prop types for each component, so that my own wrappers can reuse the variant names.
19. As a library maintainer, I want every component to have a Storybook story with its variants, so that I can review them and run accessibility checks.
20. As a library maintainer, I want the unit tests to assert rendered output and forwarded attributes, so that refactors do not change the public behaviour.

## Implementation Decisions

- Each component is a thin Vue wrapper over one daisyUI component. No additional visual styling beyond what daisyUI provides, except where a component needs a minimal rule to match the design system.
- Variant and size props use daisyUI vocabulary. Each string union is exported as a named type from the package entry point.
- Class names are written out as complete literal strings in source, so the Tailwind scan of the consumer's `@source` picks them up. No class names are built from prop values by string concatenation.
- SSR safety: no `window`, `document` or other browser-only API is touched at import or during setup. Any generated IDs use the SSR-safe ID helper from ticket 05.
- SSAlert and SSLoading expose an accessible role or label. SSSkeleton is decorative and is hidden from assistive technology.
- SSCard uses named slots for its optional areas. Its root is the daisyUI card element.
- SSKbd renders a `kbd` element.
- No component depends on Inertia, Reka UI or any other third-party runtime library.

## Testing Decisions

- Good tests assert external behaviour only: what is rendered, which attributes reach the root element, which slots appear, and which roles or labels are exposed. They do not assert internal component state or exact class ordering.
- Test each of the six components with Vitest and Vue Test Utils: default render, each variant or size option, slot content, forwarded `class` and attributes, and the accessible role or label.
- Add a server-render check for the set of components, so SSR regressions surface in the test run.
- Storybook stories for each component are checked with axe as part of the quality harness from ticket 06.
- Prior art: the test setup and conventions from ticket 05 (SSButton) and the quality harness from ticket 06. Follow the same file layout and naming.

## Out of Scope

- Visual regression testing (out of scope for v1 overall).
- Display components beyond the six listed (for example Avatar, Stat, Timeline, Table). Table and Pagination are ticket 15.
- Toast notifications, which are ticket 16. SSAlert is static and does not dismiss itself or stack.
- Inertia `<Link>` integration. Components that need a link use the polymorphic `as` convention from ticket 05.
- Documentation of the consumer install and theming flow, which is ticket 17.

## Further Notes

Open questions to resolve before or during implementation:

- Badge: which daisyUI colour variants to expose (all daisyUI colour names, or a reduced set)?
- Alert: should the status icon be built in, or left to the consumer through a slot? Which role applies by default: `alert` or `status`?
- Loading: which daisyUI loading styles (spinner, dots, ring, ball, bars, infinity) to expose, and what the default accessible label text is and whether consumers can override it.
- Card: should the image or figure area be a named slot or a prop, and should the card be a link-capable root via the `as` convention?
- Kbd: which size options to support, and whether SSKbd should accept a list of keys to render as a combination.
- Skeleton: does the consumer set the shape and size through `class`, or should there be a small set of shape variants?
