# Spec 11: Tabs and Reka UI introduction

## Problem Statement

Consumers of ss-ui need tabbed interfaces, but building them by hand means getting roles, focus management, keyboard navigation and SSR-safe IDs right every time. The library also has no behavioural component yet, so there is no agreed way to bring in an interactive primitive library. Tabs is the first such component and sets that precedent for Dropdown, Select, Popover and Tooltip.

## Solution

Add an `SSTabs` component family built on Reka UI's tabs primitives, styled with daisyUI tab classes. Consumers get a v-model-bound selected tab, accessible roles and keyboard navigation from Reka UI, and daisyUI visual variants through typed props. The component follows the package conventions from ticket 05 (prefix, daisyUI prop vocabulary, attribute fallthrough) and the quality harness from ticket 06. Reka UI is introduced here as a dependency, and its role is limited to behaviour.

## User Stories

1. As a consumer, I want to render a set of tabs with their panels, so that I can organise content without writing tab markup.
2. As a consumer, I want to bind the active tab with `v-model`, so that I can read or set the selected tab from my own code.
3. As a consumer, I want the active tab to update when my bound value changes, so that I can drive tabs from route state or other controls.
4. As a keyboard user, I want arrow, Home and End keys to move between tabs, so that I can navigate the tab list without a mouse.
5. As a screen reader user, I want tabs and panels to announce their roles and relationship, so that I know which content belongs to which tab.
6. As a consumer, I want to pick a tab style and size from the daisyUI options I already know, so that tabs match the rest of my interface.
7. As a consumer, I want to pass `class` and other attributes to the tabs root, so that I can adjust layout without forking the component.
8. As a consumer rendering on the server, I want tabs to render without errors and with matching IDs on hydration, so that my Inertia pages do not warn or break.
9. As a maintainer, I want Reka UI used only for behaviour, so that styling stays in daisyUI classes and the library stays consistent.
10. As a maintainer, I want the tabs story checked by axe in Storybook, so that accessibility regressions show up before release.

## Implementation Decisions

- `SSTabs` is a thin wrapper over Reka UI tabs primitives. Styling comes from daisyUI tab classes only.
- Selection uses `modelValue` / `update:modelValue`, consistent with form controls elsewhere in the library.
- Variant and size props use daisyUI vocabulary and are exported as string union types.
- Class and attrs fall through to the root element.
- All class names are complete literal strings so the Tailwind scan picks them up.
- Generated IDs for tab/panel relationships use the SSR-safe useId-style helper from ticket 05. No `window` access at import or during setup.
- Reka UI is added as a dependency of the package in this ticket. It is the reference pattern for later Reka-based components.
- No Inertia dependency. Tabs do not need link-capable behaviour in this ticket.

## Testing Decisions

- Good tests assert external behaviour only: what is rendered, what roles exist, what the model value becomes after a click or key press, and what the visible panel is.
- Unit tests with Vitest and Vue Test Utils cover: rendering tabs and panels, click selection, `v-model` in both directions, keyboard navigation, attribute fallthrough, and variant/size class output.
- An SSR render test checks that the component renders on the server without errors and produces stable IDs.
- Storybook story with axe a11y checks covers the default and each variant/size combination.
- Prior art: the SSButton conventions and test setup from tickets 05 and 06. No prior Reka-based component exists, so this ticket sets the pattern.

## Out of Scope

- Vertical or other orientation options beyond what Reka UI provides by default, unless raised under Further Notes.
- Link-based tabs (tabs that navigate via `as` or Inertia `<Link>`).
- Lazy mounting or keep-alive behaviour for panels.
- Visual regression testing.
- Consumer docs for Tabs beyond the Storybook story (ticket 17 covers general consumer docs).

## Further Notes

Open questions to resolve before or during implementation:

- Which daisyUI tab variants (for example box, border, lift) and sizes to expose as props.
- Whether Reka UI is a direct dependency or a peer dependency of the package, and which version range to pin.
- Whether panels should always be rendered in the DOM or only the active one (Reka UI supports both; the default needs a decision).
- Whether the tabs root should accept an orientation prop now or defer it.
- Whether the Reka-wrapping pattern (how props map to Reka primitives, how `class` is forwarded) should be documented as a convention for later Reka components, or only captured in code review.
