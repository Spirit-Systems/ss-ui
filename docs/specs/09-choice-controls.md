# Spec 09: Choice controls: Checkbox, Radio, Toggle

## Problem Statement

Consumers need checkboxes, radio buttons and toggles that look and behave consistently. Writing the daisyUI markup, label association, error state and `v-model` wiring by hand in every Laravel + Inertia page is repetitive and error-prone, and it drifts from the rest of the library.

## Solution

Ship three thin typed Vue wrappers over daisyUI controls: SSCheckbox (boolean), SSRadio (one option of a group bound to a single value) and SSToggle (boolean, on/off). They follow the library's component conventions: `SS` prefix, daisyUI prop vocabulary, `modelValue` / `update:modelValue` for `v-model`, attribute fall-through to the root, and SSR-safe IDs. They sit inside SSFormField from ticket 08 to get a label, hint and error.

## User Stories

1. As a developer, I want to bind an SSCheckbox with `v-model`, so that I can track a boolean choice with no extra wiring.
2. As a developer, I want SSRadio options bound to one shared value with `v-model`, so that I can pick a single option from a set.
3. As a developer, I want SSToggle bound with `v-model`, so that I can switch a setting on or off.
4. As a developer, I want to set `variant`, `size` and `outline` on each control, so that it matches the daisyUI styles I use elsewhere.
5. As a developer, I want `class` and other attributes passed to the root element, so that I can adjust layout without forking the component.
6. As a developer, I want the controls to work inside SSFormField, so that I get the label, hint and error without writing them twice.
7. As a developer, I want to show an error state on a control, so that a failed validation is visible.
8. As a developer, I want the exported prop and option types, so that my editor and `vue-tsc` catch wrong values.
9. As a keyboard user, I want to focus and toggle each control with the keyboard, so that I can complete forms without a mouse.
10. As a screen reader user, I want each control announced with its label, its hint and its error, so that I know what I am choosing.
11. As a developer rendering on the server, I want the controls to render without touching `window`, so that SSR does not fail.
12. As a maintainer, I want a Storybook story per control with an axe check, so that regressions in accessibility are caught.

## Implementation Decisions

- Each control wraps a native `input` (checkbox or radio) styled with daisyUI classes. No behavioural library is involved.
- Props use the daisyUI vocabulary: `variant`, `size`, `outline`. Unions are exported as types.
- `v-model` uses `modelValue` / `update:modelValue`. SSCheckbox and SSToggle bind a boolean. SSRadio binds the selected value and emits the new value when chosen.
- Class names are complete literal strings, so the Tailwind scan sees them.
- Label, hint and error association uses the SSR-safe ID helper so that `aria-describedby` and `for` / `id` stay in sync on the server and client.
- Error state is set by prop and is reflected visually and on the control for assistive tech.
- Attribute fall-through to the root element is kept as in other components.

## Testing Decisions

Tests assert external behaviour only: what a user sees, what a keyboard user can do, and what is emitted on change.

- Unit tests (Vitest + Vue Test Utils) for each control: `v-model` round-trip, emitted events, `variant` / `size` / `outline` classes, fall-through of `class` and attributes, error state, and label association.
- Radio group behaviour: selecting one option updates the bound value and deselects the others.
- SSFormField integration: a control inside SSFormField shows its label, hint and error.
- SSR: render each control in a server-render test to confirm there is no `window` access and IDs are stable.
- Storybook: one story per control, with an axe check as part of the quality harness (ticket 06).
- Prior art: the form field and text input tests from ticket 08, and the SSButton conventions from ticket 05.

## Out of Scope

- Reka UI or any other behavioural library for these controls.
- Visual regression testing.
- Validation rules. Errors are passed in; the library does not validate.
- Form-level state management or submission handling.
- Consumer docs beyond the Storybook stories (ticket 17 covers docs).

## Further Notes

Open questions:

- Radio group API: is there an SSRadioGroup wrapper that owns the shared `name` and `v-model`, or does each SSRadio take a `name` and `value` directly?
- Checkbox indeterminate state: is it needed in v1?
- Toggle styling: does daisyUI's toggle take the same `variant` and `size` set as checkbox and radio, or does each control get its own union?
- Should `error` be a boolean prop, or should it take the error message so SSFormField can render it?
