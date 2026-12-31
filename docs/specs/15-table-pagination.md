# Spec 15: Table and Pagination

## Problem Statement

Consumers building data-heavy Laravel and Inertia screens need a tabular list and a way to move between pages. Without library components, each app hand-rolls table markup and pagination, with inconsistent styling, accessibility, and link handling. The library has display components (ticket 07) and component conventions (ticket 05) but no data-display or paging primitives.

## Solution

Add two components in the existing SS prefix convention:

- SSTable: a thin typed wrapper over the daisyUI table styles, driven by header and body slots, with horizontal scroll handling on narrow viewports.
- SSPagination: a page navigation control that renders previous, numbered, and next items. Items are links rendered through the polymorphic `as` prop, so the library stays free of any Inertia dependency. Consumers pass their own link component or use the default anchor.

Both follow the shared conventions: `class` and attrs fall through to the root, props use daisyUI vocabulary, and class names are complete literal strings.

## User Stories

1. As a consumer developer, I want to render a styled table from my data using slots, so that I do not hand-write daisyUI table markup.
2. As a consumer developer, I want table options such as size and zebra striping as props, so that I can match the design without custom classes.
3. As a consumer developer, I want a wide table to scroll inside its own container, so that it does not break my page layout on mobile.
4. As a consumer developer, I want a pagination control built from page data, so that I do not compute page ranges myself.
5. As a consumer developer, I want the current page marked, so that users know where they are.
6. As a consumer developer, I want prev and next disabled on the first and last page, so that users cannot navigate to nothing.
7. As a consumer developer, I want to pass my framework's link component to pagination via `as`, so that navigation stays client-side in Inertia apps.
8. As a consumer developer, I want pagination links to work with a plain anchor by default, so that the component works without any framework.
9. As a keyboard or screen reader user, I want pagination wrapped in a navigation landmark with the current page announced, so that I can orient myself on the page.
10. As a keyboard or screen reader user, I want table headers and cells exposed with proper table semantics, so that I can navigate the data.
11. As a consumer developer, I want the components to render identically during server-side rendering, so that Inertia SSR pages do not break.
12. As a library maintainer, I want the components documented in Storybook with a11y checks, so that regressions are caught.

## Implementation Decisions

- SSTable wraps daisyUI table classes. Slots provide header and body content. Table-level options are typed string unions exported as types, following the component conventions.
- Horizontal overflow is handled by a scroll wrapper around the table, not by changing table layout.
- SSPagination takes page state (current page, total pages or page list) as props. It computes which numbered items to show, including ellipses for long ranges, from those props.
- The `as` prop (or slot) on pagination items controls the rendered link element. Default is an anchor. The library passes the target (href) and does not import any router.
- Disabled prev and next render as non-activatable items, not as links.
- The current page item is marked with the active state and `aria-current="page"`.
- Pagination is wrapped in a navigation landmark with an accessible label set through a prop with a sensible default.
- No Inertia dependency. Docs point to the Inertia `<Link>` recipe (ticket 17).
- Depends on ticket 07 for shared display conventions and on ticket 05 for component conventions.

## Testing Decisions

- Test external behaviour only: rendered markup, slot content, link targets, aria attributes, disabled state.
- Units to test: SSTable (slots, option classes, pass-through attrs), SSPagination (page range computation through rendered output, current page marking, first and last page disabled states, custom `as` link component receiving the target).
- SSR check: render both components on the server and assert no errors and matching markup.
- Storybook stories serve as the visual and a11y catalogue. Axe runs against each story.
- Prior art: the component tests and stories established by tickets 05 and 07. Follow the same Vitest and Vue Test Utils setup from ticket 06.

## Out of Scope

- Sorting, filtering, and column resizing in the table.
- Row selection and bulk actions.
- Virtualised or infinite-scroll rendering.
- Fetching data or managing page state. Consumers own the data and the current page.
- Visual regression tests (none in v1).
- Any Inertia-specific helper or import.

## Further Notes

Open questions to resolve before or during implementation:

- Should SSPagination accept total pages, or a full item count plus per-page size? Total pages is simpler; item count lets the component show "showing X to Y" text.
- How many numbered items around the current page should show by default, and should this be configurable?
- Should the table support a caption prop, or leave captions to a slot?
- Are sticky header or pinned column options in scope for v1, or deferred?
- Should the navigation label default be English text, or require the consumer to pass one?
