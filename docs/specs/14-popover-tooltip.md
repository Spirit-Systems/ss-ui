# Spec 14: Popover and Tooltip (Reka)

## Problem Statement

Consumers need floating content anchored to a trigger: extra detail on demand (popover) and short labels on hover or focus (tooltip). Hand-rolled versions usually get focus management, dismissal, and ARIA wiring wrong. The library has no such components yet.

## Solution

Provide SSPopover and SSTooltip as thin typed wrappers over Reka UI primitives, styled with daisyUI classes. Reka supplies the behaviour and accessibility; the library supplies the SS prefix, daisyUI-vocabulary props, and SSR-safe IDs.

## User Stories

1. As a developer, I want to attach a popover to a button, so that I can show extra detail on click.
2. As a keyboard user, I want the popover to take focus when it opens and return focus to its trigger when it closes, so that I never lose my place.
3. As a keyboard user, I want Escape to close a popover or tooltip, so that I can dismiss it without a mouse.
4. As a mouse user, I want a tooltip to appear when I hover its trigger and disappear when I leave, so that I can read a short label.
5. As a keyboard user, I want a tooltip to appear when its trigger receives focus, so that I get the same hint without a mouse.
6. As a screen reader user, I want the trigger linked to its tooltip content, so that the hint is announced.
7. As a developer, I want to choose which side and alignment the floating content uses, so that it fits my layout.
8. As a developer, I want to control open state with `v-model:open`, so that I can open or close the content from my own logic.
9. As a developer, I want to pass my own element as the trigger, so that I can use a button, link, or other control.
10. As a developer, I want class and attribute fallthrough on each component, so that I can adjust styling without forking.
11. As a developer using SSR (for example Laravel + Inertia), I want these components to render without errors on the server, so that pages hydrate cleanly.
12. As a maintainer, I want Storybook stories with an axe check, so that accessibility regressions are caught.

## Implementation Decisions

- Behaviour comes from Reka UI popover and tooltip primitives. Do not reimplement focus trapping, dismissal, or positioning.
- Both components follow the Component conventions from ticket 05: SS prefix, daisyUI-vocabulary props, `class` and attrs fall through to the root, exported prop types.
- Trigger composition uses the same polymorphic `as` prop or slot approach as other components, with no Inertia dependency.
- Element IDs (trigger-to-content linkage) come from the SSR-safe useId-style helper, not from a global counter.
- Open state supports `v-model:open` (`open` / `update:open`), matching the form-control convention where applicable.
- Styling uses daisyUI classes where daisyUI provides them; minimal extra CSS, drawn from the shared theme tokens.
- No `window` access at import time.
- Reka UI introduction and conventions are established by ticket 11; reuse them rather than re-deciding.

## Testing Decisions

- Test external behaviour only: what a user sees, focuses, and can dismiss, and which ARIA attributes link trigger and content.
- Vitest with Vue Test Utils for open and close by click, Escape, and outside click; focus move and return for the popover; hover and focus show and hide for the tooltip; placement props reaching the rendered content; `v-model:open` round trip; attribute fallthrough; SSR render without errors.
- Storybook stories for each component, checked with the axe a11y addon.
- Prior art: the Tabs and Dropdown menu tests and stories (tickets 11 and 12), which share the Reka wiring and test setup.

## Out of Scope

- Visual regression tests (none in v1).
- Dropdown menu behaviour (ticket 12) and Select (ticket 13).
- Inertia-specific helpers.
- Rich-content tooltips beyond text and simple slot content.
- Positioning engines beyond what Reka provides.

## Further Notes

Open questions to settle before or during implementation:

1. Should SSTooltip wrap a single trigger only, or also support a provider for shared delay settings?
2. Default open and close delays for the tooltip: use Reka defaults, or set library defaults?
3. Should SSPopover expose a modal option, or is non-modal the only mode?
4. How much of the daisyUI popover and tooltip markup is used directly versus only as styling hooks on Reka's output? Confirm against daisyUI 5 class names during build.
5. Exact prop names for side, alignment, and offset: mirror Reka's names or use shorter SS names?
