# Spec 03: GitHub Packages release pipeline

## Problem Statement
The library is built and scaffolded (ticket 02) but has no way to ship versioned releases. Consumers, mainly Laravel + Inertia apps, need to install `@spiritsystems/ss-ui` from GitHub Packages with a known version and changelog, and maintainers need a repeatable way to produce those releases.

## Solution
Publish `@spiritsystems/ss-ui` to GitHub Packages. Use Changesets for versioning and changelog generation. Releases are cut from the repo's release flow, which builds, tests and publishes the single package. Consumers authenticate with an `.npmrc` entry and a token.

## User Stories
1. As a maintainer, I want to record a change with its semver bump and changelog entry, so that the next release reflects it without hand-editing versions.
2. As a maintainer, I want to run one release step that bumps the version, writes the changelog and publishes, so that releases are repeatable.
3. As a maintainer, I want the release to stop when the build or tests fail, so that a broken package is never published.
4. As a maintainer, I want the published package to contain only the built output, type declarations, theme CSS and metadata, so that consumers get a clean install.
5. As a consumer developer, I want to install `@spiritsystems/ss-ui` with a documented `.npmrc` and token, so that I can add the library to a Laravel + Inertia app.
6. As a consumer developer, I want a pinned version I can upgrade deliberately, so that a release does not change my UI unexpectedly.
7. As a consumer developer, I want a clear error when my token is missing or lacks read access, so that I can fix auth without guessing.
8. As a maintainer, I want the npm registry publish left as a later option, so that v1 needs only GitHub Packages credentials.

## Implementation Decisions
- Package name `@spiritsystems/ss-ui`, published to GitHub Packages. Single package, no monorepo.
- Versioning and changelog via Changesets.
- Publish target is GitHub Packages only. npm publishing is out of scope for v1 and optional later.
- Published artifacts: ESM build, type declarations, `theme.css`, package metadata. No prebuilt component CSS.
- Consumers configure `.npmrc` with the `@spiritsystems` scope pointing at GitHub Packages and supply a token. The install docs cover this (ticket 17).
- The release flow reuses the build and quality commands from ticket 02 and ticket 06. It does not add a separate build path.

## Testing Decisions
- Good tests assert external behaviour only: what the packed tarball contains and whether a fresh project can install and import the package.
- Verify with a dry-run pack that the tarball includes the expected entry points, declarations and theme CSS and excludes source and dev config.
- Verify the release flow fails when build or tests fail.
- Verify a clean install from GitHub Packages in a scratch project, using a token, resolves the package and its types. This overlaps with the consumer smoke test in ticket 04; this ticket only proves install works.
- Prior art: none in repo (greenfield). Use Changesets' documented flow.

## Out of Scope
- npm registry publishing (optional later).
- Visual regression or Storybook publishing.
- Consumer docs beyond the install steps needed to verify (full docs are ticket 17).
- Laravel + Inertia integration checks (ticket 04).

## Further Notes
Open questions to settle before implementation:
- What is the first version number (for example `0.1.0`)?
- Does publishing run on merge to `main` through a Changesets action, or only on manual trigger?
- Which token does CI use to publish, and does it need provenance or signing?
- Is a consumer token scoped read-only, and who issues it for the team?
- Should prerelease channels (for example `next`) be supported in v1?
