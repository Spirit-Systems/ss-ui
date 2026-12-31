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

### Spike findings (vp 1.12.0, Node 24, Storybook 11.1.2)

Status: complete. Verdict: go.

- **Build: works.** `vp build` (lib mode, `@vitejs/plugin-vue`, per-component entry map, ES only, `vue` external) emits `dist/SpikeButton.js`. `vue-tsc -p` with `emitDeclarationOnly` emits `SpikeButton.vue.d.ts`. `vp pack` not needed.
- **Declarations:** `vue-tsc` emits `SpikeButton.vue.d.ts`, not `SpikeButton.d.ts` beside the entry. Ticket 02 must point each export's `types` at the `.vue.d.ts` file (or rename on emit).
- **Gotcha: TypeScript 7.** `vp add typescript` pulls 7.1.2, which breaks vue-tsc 3.4.5 (`ERR_PACKAGE_PATH_NOT_EXPORTED ./lib/tsc`); retried on latest, still broken, and 3.4.5 is the latest vue-tsc. Pinned `typescript@~5.9.3`.
- **SSR-safe import: works.** A plain Node script imports the built component with no `window` and renders it with `vue/server-renderer`.
- **Storybook on Vite+: build works.** `storybook` + `@storybook/vue3-vite` + `@storybook/addon-a11y` (all 11.1.2) run `storybook build` successfully with a minimal `.storybook/main.ts`; axe is bundled. pnpm ignores the `esbuild` build script (`allowBuilds: esbuild: false`, no visible impact). Storybook creates `.storybook/storybook.lock` (gitignored here). Dev script binds `127.0.0.1`.
- **Story render: confirmed** manually in `storybook dev` (button renders).
- **axe: confirmed** manually; the Accessibility panel runs on `Spike/SpikeButton` in `storybook dev` with `@storybook/addon-a11y`.
- **Verdict: go** on Vite+ for build and Storybook. No fallback needed.
- **Oxlint on `.vue`** (reproduce: `vpr lint:probe` on `spike/fixtures/Lint.vue`): lints the `<script>` block only. Caught `debugger`; did not flag unused var, `==`, or the template (`v-for` without `:key`). Default rules are thin. eslint-plugin-vue is needed for template rules; decide in ticket 06.
- **Fallback playground:** not set up since Storybook builds. Revisit only if the dev-mode check fails.
