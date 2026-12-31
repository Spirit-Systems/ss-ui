# Spec 13: Select (Reka, inside SSFormField)

## Problem Statement

Consumers building forms need a select control with the same label, hint, and error handling as text inputs. A native select covers the basics, but styling it consistently, wiring its error state, and matching the library's behaviour pattern across Reka-based controls is left to each app. Select is also the second Reka-based form control after Tabs sets the precedent, so its choices shape later combobox and dropdown work.

## Solution

Provide an `SSSelect` component that uses Reka UI's select primitives for behaviour and daisyUI classes for styling. It is placed inside SSFormField from ticket 08, which owns the label, hint, and error and links them to the control. SSSelect binds with `v-model`, takes daisyUI variant and size props, and follows the package conventions from ticket 05.

## User Stories

1. As a developer, I want to place an SSSelect inside SSFormField with a label, so that the select is labelled without writing IDs by hand.
2. As a developer, I want to bind the chosen value with `v-model`, so that the select behaves like a native Vue form control.
3. As a developer, I want to show a hint and an error under a select, so that users know what to choose and what to fix.
4. As a developer, I want the error state to mark the select invalid, so that styling and assistive tech both reflect the failure.
5. As a keyboard user, I want to open the select and move between options with the arrow, Home, and End keys, so that I can choose without a mouse.
6. As a keyboard user, I want Enter to choose an option and Escape to close the list, so that the control matches what I expect.
7. As a screen reader user, I want the select to announce its label, hint, error, and current value, so that I know what it is for and what is chosen.
8. As a developer, I want to show placeholder text when nothing is chosen, so that users see a prompt before they pick.
9. As a developer, I want to disable or mark a select as required, so that it matches the rules of my form.
10. As a developer, I want to choose a daisyUI variant and size on SSSelect, so that it matches the rest of my UI.
11. As a developer, I want to add classes to SSSelect, so that I can make local layout adjustments.
12. As a consumer rendering on the server, I want the select to render without errors and with stable IDs on hydration, so that my Inertia pages do not warn or break.
13. As a maintainer, I want every state shown in Storybook and checked with axe, so that regressions are caught.

## Implementation Decisions

- Prefix `SS`. Component name `SSSelect`. Props use daisyUI vocabulary (`variant`, `size`). Exported string unions carry the valid values.
- Behaviour comes from Reka UI select primitives. Styling comes from daisyUI classes only.
- Selection uses `modelValue` / `update:modelValue`, consistent with other form controls.
- SSSelect plugs into SSFormField through the contract settled in ticket 08. It does not generate its own label, hint, or error IDs.
- Error state sets the invalid state on the control and links the error text to it. Hint text uses the same mechanism.
- Class names are complete literal strings.
- SSR-safe IDs use the useId-style helper from ticket 05. No `window` access at import or during setup.
- No Inertia dependency.

## Testing Decisions

- Tests assert external behaviour only: rendered label, hint, and error text and their association with the control, the value after selection by click or keyboard, emitted `update:modelValue`, `v-model` in both directions, placeholder and disabled rendering, and attribute and class fall-through.
- Do not assert on internal refs, generated ID format, Reka internal state, or class strings beyond what the public variant and size props promise.
- Modules to test: SSSelect and its use inside SSFormField. Use Vitest with Vue Test Utils, set up by the quality harness in ticket 06.
- Add an SSR render test to confirm no `window` access and stable IDs.
- Storybook stories for each state and each variant/size, run with axe a11y checks.
- Prior art: SSFormField and the text inputs from ticket 08, the Reka-wrapping pattern from ticket 11 (Tabs), and the test layout from ticket 05.

## Out of Scope

- Searchable combobox behaviour, unless resolved under Further Notes.
- Dropdown menu (ticket 12) and Popover and Tooltip (ticket 14).
- Checkbox, Radio, and Toggle (ticket 09).
- Form-level validation logic. Consumers supply error messages.
- Visual regression tests.
- Consumer docs beyond the Storybook story (ticket 17 covers general docs).

## Further Notes

Open questions to settle before or during implementation:

- Is this a plain select only, or a searchable combobox too? The planning notes say "Select/combobox", so the scope needs a decision.
- Is multiple selection in scope for v1?
- Should options be passed as a prop array, as child elements, or both?
- Does the placeholder count as a selectable option, and what value does it represent when cleared?
- Should SSSelect accept a `size` prop with the same values as SSButton and the text inputs, or a separate set?
- Should the Reka-wrapping pattern for select be documented as a convention alongside the Tabs pattern from ticket 11?
