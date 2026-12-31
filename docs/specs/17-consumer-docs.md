# Spec 17: Consumer docs

## Problem Statement

Consumers of `@spiritsystems/ss-ui` are mostly Laravel + Inertia developers. Without written guidance they cannot tell how to authenticate to GitHub Packages, how to make Tailwind scan the package's classes, how to theme the library, or how to render link-capable components as Inertia links. Each of these is a setup step that is easy to get wrong and expensive to debug.

## Solution

Write consumer documentation inside the Storybook docs. It covers four topics: install (package, `.npmrc`, token), styling (`@source` for the package dist), theming (default daisyUI theme and the `theme.css` CSS-variable tokens), and an Inertia `<Link>` recipe that uses the polymorphic `as` prop. The package itself gains no Inertia dependency.

## User Stories

1. As a Laravel developer, I want to know how to configure `.npmrc` and a token for GitHub Packages, so that I can install `@spiritsystems/ss-ui`.
2. As a Laravel developer, I want to know which `@source` line to add to my CSS, so that Tailwind generates the classes the components use.
3. As a Laravel developer, I want to know that the package ships no prebuilt CSS, so that I am not surprised when styles only appear after I add `@source`.
4. As a Laravel developer, I want to import `theme.css` and override CSS-variable tokens, so that I can match the library to my brand.
5. As a Laravel developer, I want to know that the library uses the default daisyUI theme out of the box, so that I can decide how much theming I need.
6. As an Inertia developer, I want a recipe for rendering a link-capable component as an Inertia `<Link>`, so that navigation stays client-side.
7. As an Inertia developer, I want to know the package does not depend on Inertia, so that I understand the recipe lives in my app and not in the library.
8. As a maintainer, I want the docs to live in Storybook, so that examples are the same components consumers see in the catalogue.
9. As a maintainer, I want the docs to avoid dynamic class names, so that consumers copying examples do not hit the Tailwind scan limitation.

## Implementation Decisions

- Docs are written in Storybook, alongside the component catalogue.
- Install guide: GitHub Packages as the registry. Consumers need an `.npmrc` entry and a token.
- Styling guide: consumers add `@source` pointing at the package dist. No prebuilt CSS is shipped.
- Theming guide: default daisyUI theme, plus CSS-variable tokens in the single importable `theme.css`. Per-component CSS stays minimal.
- Inertia recipe: link-capable components take the `as` prop or a slot. The recipe shows Inertia `<Link>` in the consumer's app. The package has no Inertia dependency.
- Examples use literal class strings only, consistent with the Tailwind scan rule.

## Testing Decisions

- Good docs tests assert what a consumer can do, not how the docs are written.
- Primary check: follow the install, styling, theming and Inertia steps in a clean Laravel + Inertia app (the ticket 04 smoke test app) and confirm an `SSButton` renders styled and a link-capable component navigates via Inertia.
- Storybook build must succeed with the docs pages included.
- Prior art: the ticket 04 smoke test and the ticket 06 quality harness (a11y checks run on Storybook stories).

## Out of Scope

- Visual regression of the docs pages (no visual regression in v1).
- Publishing to npm (optional later, not part of v1 docs).
- A Nuxt guide (no Nuxt module).
- Documenting individual components beyond what the install, styling, theming and Inertia guides need. Component pages belong to their own tickets.
- Inertia-specific code inside the package.

## Further Notes

Open questions:
- Exact placement of the docs in the Storybook navigation (a dedicated "Getting started" section or a separate docs page).
- Whether the token setup guide should link to GitHub's own PAT documentation or describe the steps inline.
- Whether theming examples should show a full custom theme or only a token override.
