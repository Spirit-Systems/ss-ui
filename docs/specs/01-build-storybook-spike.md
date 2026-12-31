# Spec 01: Build and Storybook prototype spike

## Problem Statement

The ss-ui toolchain is planned on Vite+ (`vp`) with a Vite lib-mode build and Storybook (Vue 3 + Vite) for the catalogue. Storybook on Vite+ is unverified. Oxlint may also give thin coverage of `.vue` files. Later tickets depend on a working build and catalogue, so these must be proven first.

## Solution

Build a minimal spike with one sample Vue 3 component. Run it through the planned library build and through Storybook with an axe a11y check. Record what works and what does not. If Storybook on Vite+ does not work, fall back to a plain Vite+ playground app and record that choice. The spike code is throwaway and is not the start of ticket 02.

## User Stories

1. As a maintainer, I want the library build to emit ESM and type declarations, so that I know the planned release shape is achievable.
2. As a maintainer, I want Storybook to render a component on Vite+, so that I know the catalogue can be built on the chosen toolchain.
3. As a maintainer, I want an axe check to run on a story, so that I know a11y checks can gate the catalogue.
4. As a maintainer, I want to know whether Oxlint lints `.vue` files, so that I can decide whether to add eslint-plugin-vue.
5. As a maintainer, I want a documented fallback if Storybook fails on Vite+, so that ticket 02 is not blocked.

## Implementation Decisions

- Toolchain: Vite+ (`vp`) with Oxlint and Oxfmt.
- Library build: Vite lib mode with `@vitejs/plugin-vue`, a per-component entry map, ESM only, and `vue-tsc` declarations.
- `vp pack` (tsdown) is a fallback for the build only if it handles SFCs cleanly. Test it only if lib mode fails.
- Catalogue: Storybook for Vue 3 with Vite, with axe a11y checks. No visual regression in v1.
- Fallback if Storybook on Vite+ fails: a plain Vite+ playground app that renders the same sample component.
- Spike code stays out of the final package layout. Ticket 02 sets the real scaffold.

## Testing Decisions

Good spike results assert observable behaviour only:

- The build output exists as ESM and includes declarations for the sample component.
- A consumer script can import the built component without a browser or `window` at import time.
- The Storybook dev or build run renders the sample story without errors.
- The axe check runs on the story and returns a result.
- Oxlint is run on a `.vue` file with a known issue, and the result shows whether it is caught.

No unit tests are required for the spike. Prior art: none (greenfield repo).

## Out of Scope

- Real ss-ui components, tokens, or theme (ticket 02 and later).
- Package metadata, release pipeline, or GitHub Packages setup (tickets 02 and 03).
- Visual regression testing.
- Adding eslint-plugin-vue. It is only considered if Oxlint coverage is thin, and then added later.

## Further Notes

Open questions to answer during the spike:

- Does Storybook (Vue 3 + Vite) run on Vite+ without workarounds? If not, is the fallback playground app enough to unblock ticket 02?
- Does lib mode with `@vitejs/plugin-vue` and `vue-tsc` produce clean declarations, or is `vp pack` needed?
- How much of `.vue` does Oxlint cover, and is eslint-plugin-vue needed now or later?
- Which axe integration works with the chosen Storybook version?
