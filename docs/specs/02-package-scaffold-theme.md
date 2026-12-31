# Spec 02: Package scaffold and theme

## Problem Statement

The ss-ui library is greenfield. Nothing yet defines how the package is named, built, typed, tested, or themed, so no component work can start consistently. Consumers (mainly Laravel + Inertia apps) need a single importable package with a predictable theme, and the package must be safe to import during server-side rendering.

## Solution

Create a single-package Vue 3 + TypeScript (strict) library over daisyUI 5 and Tailwind CSS 4, published under `@spiritsystems/ss-ui`. Build with Vite+ in library mode using the Vue plugin, emitting ESM per-component entries and `vue-tsc` declarations. Provide the default daisyUI theme plus one importable `theme.css` holding CSS-variable tokens. The package ships no prebuilt CSS; consumers scan the package dist via `@source`. Set up the quality tooling (Oxlint, Oxfmt, Vitest with Vue Test Utils) and a Storybook or playground environment as decided by the ticket 01 spike.

## User Stories

1. As a library maintainer, I want a single package with a standard build, so that I can add components without reworking the repo layout.
2. As a library maintainer, I want strict TypeScript across the package, so that type errors surface before consumers see them.
3. As a library maintainer, I want per-component ESM entries with declarations, so that consumers can import only what they use.
4. As a consumer, I want to install `@spiritsystems/ss-ui` and import it, so that I can use the components in my app.
5. As a consumer, I want SSR to work without errors, so that the library runs in Inertia server rendering.
6. As a consumer, I want to import `theme.css`, so that I get the default daisyUI theme and the package's tokens.
7. As a consumer, I want to add an `@source` line for the package dist, so that my Tailwind build generates the library's classes.
8. As a consumer, I want no prebuilt CSS shipped, so that my bundle only carries the styles I use.
9. As a library maintainer, I want lint and format checks to run on the package, so that style issues are caught consistently.
10. As a library maintainer, I want a working test runner with a smoke test, so that later tickets can add component tests immediately.
11. As a library maintainer, I want a catalogue environment (Storybook or playground), so that components can be viewed and checked during development.

## Implementation Decisions

- Package name `@spiritsystems/ss-ui`. Single package, no monorepo, no Nuxt module.
- Vue 3 is a peer dependency. ESM output only.
- Build tool: Vite+ (`vp`) in library mode with `@vitejs/plugin-vue`. Per-component entry map. Declarations via `vue-tsc`.
- Fallback: `vp pack` (tsdown) only if it handles SFCs cleanly. Decide during the build setup and record the choice.
- TypeScript strict mode.
- Lint and format: Oxlint and Oxfmt. Oxlint's `.vue` coverage may be thin; add `eslint-plugin-vue` later only if needed.
- Tests: Vitest with Vue Test Utils.
- Catalogue: Storybook (Vue 3 + Vite) if the ticket 01 spike proved it on Vite+. Otherwise a plain Vite+ playground app. The chosen path is recorded in the package README or docs ticket later, not invented here.
- Theme: default daisyUI theme plus CSS-variable tokens in one `theme.css`. Minimal per-component CSS.
- No prebuilt CSS in the published package. Consumers add `@source` for the package dist.
- SSR safety from day one: no `window` access at import time. SSR-safe IDs come from a useId-style helper, which is not built here unless the scaffold needs it.
- No Inertia dependency.
- Class names in source must be complete literal strings for the Tailwind scan.

## Testing Decisions

- Good tests assert external behaviour only: the built package exports, the theme file is importable, and the package imports without browser globals.
- Smoke test: a Vitest + Vue Test Utils test that mounts a trivial component from the package and checks its output.
- SSR check: import the package entry in a Node (no DOM) context and confirm it loads without error.
- Build check: `vp build` succeeds and emits ESM entries and declarations.
- Lint and format checks run as part of the quality commands.
- Prior art: none (greenfield). Ticket 06 (quality harness) extends this later.

## Out of Scope

- Any components (SSButton and others belong to tickets 05 onward).
- Release pipeline and GitHub Packages publishing (ticket 03).
- Consumer smoke test in Laravel + Inertia (ticket 04).
- Quality harness beyond the basics needed for this scaffold (ticket 06).
- Visual regression testing (not in v1).
- Consumer documentation (ticket 17).

## Further Notes

Open questions:

- Result of the ticket 01 spike: does Storybook run on Vite+? If not, confirm the playground fallback before starting.
- Does `vp build` handle SFCs cleanly, or does the build fall back to `vp pack` (tsdown)?
- Does Oxlint give enough `.vue` coverage, or is `eslint-plugin-vue` needed now rather than later?
- Exact list of daisyUI 5 and Tailwind CSS 4 versions to pin.
- Node and package-manager versions to set in the package engines field.

### Implementation notes

- **Catalogue:** Storybook (spike go). No playground. `storybook build` runs on the scaffold; no stories yet.
- **Build:** `vp build` lib mode + `vue-tsc` declarations; `vp pack` not needed. `theme.css` is copied to `dist/` by the build script. Per-component entries are added to `vite.config.ts` as components land. Declarations emit as `X.vue.d.ts`; each component's `exports.types` must point there.
- **Lint/format:** configured in `vite.config.ts` (`lint`, `fmt`); `.oxfmtrc`/`.oxlintrc` files are not read in Vite+ mode. Oxlint `.vue` coverage stays thin (see spike); `eslint-plugin-vue` deferred to ticket 06.
- **Typecheck:** `vite.config.ts` is excluded from `vue-tsc`; TypeScript 5.9 crashes on it (`Debug Failure` in `checkExportAssignment`). TypeScript pinned to `~5.9.3` (7.x breaks vue-tsc).
- **Pins:** daisyUI `~5.8.3`, Tailwind CSS `~4.3.5` (dev); peers `daisyui ^5`, `tailwindcss ^4`, `vue ^3.5`. Node `>=22`, pnpm `11.20.0`.
- **Theme:** `theme.css` is `@plugin 'daisyui'` plus `--ss-*` tokens (placeholder set; later tickets extend). Consumers import `tailwindcss` first, then the theme, then `@source` the package dist.
