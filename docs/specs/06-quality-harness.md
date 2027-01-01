# Spec 06: Quality harness

## Problem Statement

The library has no shared way to prove a component works, is typed correctly, or is styled and formatted consistently. Without a harness, each later component ticket would pick its own checks, and regressions in SSR safety or types would reach consumers unnoticed.

## Solution

Set up one quality harness on top of the package scaffold: Vitest with Vue Test Utils for tests, Oxlint for linting, Oxfmt for formatting, and `vue-tsc` for strict type checking. A single command runs all of them locally and in CI. The harness is the gate that every later component ticket is measured against.

## User Stories

1. As a maintainer, I want one command that runs all quality checks, so that I know the library is healthy before I release.
2. As a contributor, I want a component test helper that mounts a component and asserts on its rendered output, so that I can verify behaviour without knowing internals.
3. As a contributor, I want lint errors reported for `.vue` files as well as TypeScript, so that template mistakes are caught.
4. As a contributor, I want formatting checked rather than silently applied in CI, so that style drift shows up as a failed check.
5. As a consumer, I want the published types to be correct under strict TypeScript, so that my build does not break on the library's declarations.
6. As a maintainer, I want an SSR-safety check in the test suite, so that importing the package in a server render never touches browser globals.
7. As a maintainer, I want CI to fail when any check fails, so that broken code cannot be merged or released.

## Implementation Decisions

- Test runner is Vitest with Vue Test Utils. Tests run in a DOM-like environment only where a test needs one; the default environment is kept close to Node so SSR safety is tested honestly.
- Linting uses Oxlint. Formatting uses Oxfmt, run in check mode in the harness; applying fixes is a separate local action.
- Type checking uses `vue-tsc` in strict mode and covers `.vue` files. It checks the declarations emitted for the library, not only the source.
- Oxlint's coverage of `.vue` files may be thin. If it is, `eslint-plugin-vue` is the fallback. Adding it is a decision for later, recorded here rather than made now.
- One command orchestrates all four checks. CI runs that same command, so local and CI results match.
- Tests assert external behaviour only: rendered output, emitted events, and accessible names and roles. They do not assert on internal state or private methods.
- The SSR-safety check imports the package with no browser globals present and asserts it loads without error.
- Storybook's axe accessibility checks are part of the Storybook catalogue (ticket 01 spike). Whether they run inside this harness or in a Storybook test runner is open; see Further Notes.

## Testing Decisions

- Test the harness with one example component test and one deliberate failing case per check, confirming each check fails when it should.
- Test the SSR-safety import check as its own test so a regression is easy to locate.
- Good tests mount a component through its public props and slots, then assert on the DOM and emitted events.
- Prior art: none. This repo is greenfield, so the first tests set the pattern for later tickets.
- Modules to cover: the test setup and helpers, the lint and format configuration, the type-check configuration, and the single orchestration command.

## Out of Scope

- Visual regression testing. Explicitly excluded for v1.
- Storybook setup and component stories. Covered by spike 01 and the component tickets.
- Coverage thresholds and coverage reporting, unless the team asks for them later.
- Release automation. Covered by ticket 03.
- Adding `eslint-plugin-vue`. Deferred unless Oxlint's `.vue` coverage proves insufficient.

## Further Notes

Findings (ticket 06):

- Oxlint `.vue` coverage: script blocks are linted (verified: `debugger` in `<script setup>` fails). Template-specific rules (duplicate `v-if`, missing `v-for` key) were not reported with the `vue` plugin and `correctness`/`suspicious` at error, so template mistakes are not caught. `eslint-plugin-vue` remains the fallback, deferred.
- Oxlint warnings do not fail the run, so `correctness` and `suspicious` are configured as errors in `vite.config.ts`. The `unicorn` plugin is left off (noisy `no-array-sort`).
- `pnpm check` runs lint, format check, typecheck (source and the build tsconfig that emits declarations) and tests. CI (`.github/workflows/ci.yml`) runs that command; the release job runs it too. Minimum Node is 22.

Open questions:

- Does Oxlint cover `.vue` templates well enough, or is `eslint-plugin-vue` needed from the start?
- Do axe accessibility checks run inside Vitest (with a DOM environment) or inside a Storybook test runner? This depends on the outcome of spike 01.
- What is the minimum Node version the harness and CI should target?
- Should the single command be named and documented in the package README, or only in the consumer docs of ticket 17?
