# Spec 04: Laravel + Inertia consumer smoke test

## Problem Statement

The library is published to GitHub Packages and aimed mainly at Laravel + Inertia apps. Nothing yet proves that a consumer can install it, configure styling, and render a component in that stack. Breakage in the package config, the `@source` path, or SSR-safety would only show up in a real app.

## Solution

Build a minimal Laravel + Inertia app outside the library's source tree. It installs the published `@spiritsystems/ss-ui` package, sets up `.npmrc` and a token, adds `@source` for the package's dist in its CSS, and renders SSButton on an Inertia page. Run the Vite build and the Inertia SSR render. Record every friction point so the consumer docs (ticket 17) reflect what actually works.

## User Stories

1. As a library maintainer, I want a consumer app to install the published package, so that I know the release artifact works outside this repo.
2. As a consumer developer, I want to configure `.npmrc` and a token once, so that I can install the package from GitHub Packages.
3. As a consumer developer, I want to add `@source` for the package's dist, so that Tailwind generates the component classes in my app.
4. As a consumer developer, I want to render an SSButton with `variant` and `size` in an Inertia page, so that I can use the library with my existing layout.
5. As a consumer developer, I want the Vite build to succeed, so that the library does not break my production build.
6. As a consumer developer, I want the Inertia SSR render to succeed, so that the library works when my app server-renders pages.
7. As a library maintainer, I want the install and setup steps written down, so that the consumer docs in ticket 17 are accurate.

## Implementation Decisions

- The smoke app is a separate throwaway project, not part of this repo. It is not published and not kept as a fixture.
- It consumes the package the way a real consumer does: GitHub Packages, `.npmrc`, and a token. It must not link to the source tree.
- Styling follows the settled approach: the consumer adds `@source` for the package's dist. No prebuilt CSS is consumed.
- The page uses only the public API: SSButton with `variant` and `size`, plus `class` fall-through if needed for layout.
- Pass criteria are the build and the SSR render succeeding with no `window`-related errors. Visual correctness is not checked (no visual regression in v1).

## Testing Decisions

- Manual smoke run: install, build, dev server, SSR render. A failing step blocks the ticket.
- The result is judged by external behaviour only: the install succeeds, the build passes, the page renders, and the button's classes appear in the generated CSS.
- Prior art: none in this repo yet. Ticket 06 (quality harness) and ticket 17 (consumer docs) depend on what this ticket finds.

## Out of Scope

- Automating the smoke app in CI. Raise a follow-up if wanted.
- Other frameworks (Nuxt, plain Vue apps). This ticket covers Laravel + Inertia only.
- Testing components beyond SSButton.
- Visual regression testing.
- Publishing the smoke app.

## Further Notes

Open questions:

- Which Laravel, Inertia, and Vue adapter versions to target. Pick current stable unless there is a reason not to.
- Whether the Inertia SSR check is required for this ticket or can be deferred to a follow-up.
- Where the smoke app lives (local only, or a private repo for reuse by later tickets).
- Whether the token setup should use a read-only GitHub Packages token, and how that is shared with consumers.
