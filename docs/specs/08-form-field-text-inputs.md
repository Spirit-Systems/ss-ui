# Spec 08: Form field and text inputs

## Problem Statement

Consumers building forms in Laravel + Inertia apps need consistent text inputs with labels, hints, and validation errors. Without a shared wrapper, each app hand-rolls label association, error styling, and ARIA wiring, and gets it wrong in different ways. Native label and error associations are easy to omit, and generated IDs break under SSR.

## Solution

Provide three components:

- SSFormField: a wrapper that owns the label, optional hint, and optional error for one control. It links these to the control for assistive tech and shows the error state.
- SSInput: a typed wrapper over a native text-style input, bound with `v-model`.
- SSTextarea: a typed wrapper over a native textarea, bound with `v-model`.

SSFormField wraps any form control, so later controls (Select in ticket 13, choice controls in ticket 09) can reuse it. Visual styling uses daisyUI classes. Attributes and `class` fall through to the native element.

## User Stories

1. As a developer, I want to wrap an input in SSFormField with a label, so that the label is correctly associated with the control without writing IDs by hand.
2. As a developer, I want to show a hint under a field, so that users know the expected format before they type.
3. As a developer, I want to show an error message under a field, so that users see what to fix after validation fails.
4. As a developer, I want the error state to mark the control invalid, so that the styling and assistive tech both reflect the failure.
5. As a screen reader user, I want the hint and error text linked to the field, so that I hear them when I focus the control.
6. As a developer, I want SSInput to bind with `v-model`, so that it behaves like a native Vue form control.
7. As a developer, I want SSTextarea to bind with `v-model`, so that multi-line input follows the same pattern as SSInput.
8. As a developer, I want to choose a daisyUI variant and size on SSInput and SSTextarea, so that they match the rest of my UI.
9. As a developer, I want to pass `type`, `placeholder`, `disabled`, `required`, and `autocomplete` straight through, so that I do not need a prop for every native attribute.
10. As a developer, I want to add classes to SSInput and SSTextarea, so that I can make local layout adjustments.
11. As a developer, I want the label, hint, and error IDs to be stable on the server and in the browser, so that SSR pages do not hydrate with mismatched IDs.
12. As a maintainer, I want every state (default, hint, error, disabled) shown in Storybook and checked with axe, so that regressions are caught.

## Implementation Decisions

- Prefix `SS`. Props use daisyUI vocabulary (`variant`, `size`). Exported string unions carry the valid values.
- Form controls use `v-model` via `modelValue` and `update:modelValue`.
- `class` and attrs fall through to the root or, for SSInput and SSTextarea, to the native element.
- SSFormField generates its IDs with the SSR-safe useId-style helper from ticket 05. It passes them to its slotted control through the agreed contract, so the control does not need to know about the wrapper beyond that.
- Error state sets `aria-invalid` on the control and shows the error text with an accessible relationship to it. Hint text uses the same mechanism.
- Native elements are used. No Reka UI for these components.
- No Inertia dependency.
- Class names are complete literal strings.

## Testing Decisions

- Tests assert external behaviour only: rendered label text and association, rendered hint and error text, `aria-invalid` state, `v-model` round trips, attribute and class fall-through, and emitted `update:modelValue`.
- Do not assert on internal refs, generated ID format, or class strings beyond what the public variant and size props promise.
- Modules to test: SSFormField, SSInput, SSTextarea. Use Vitest with Vue Test Utils, set up by the quality harness in ticket 06.
- Add an SSR render test for SSFormField to confirm no `window` access and stable IDs.
- Storybook stories for each state, run with axe a11y checks.
- Prior art: SSButton from ticket 05 for prop typing, variant and size conventions, and test layout.

## Out of Scope

- Select and combobox (ticket 13).
- Checkbox, Radio, and Toggle (ticket 09).
- Other input types with their own behaviour (date pickers, file inputs, number steppers).
- Visual regression tests.
- Form-level validation logic. Consumers supply error messages.
- Inertia form helpers or recipes (ticket 17).

## Further Notes

Open questions to settle before or during implementation:

- Does SSFormField take the label, hint, and error as props, slots, or both?
- Should SSFormField require a control slot, or can it infer the control?
- What is the exact contract SSFormField uses to pass IDs to the control, given that ticket 13 (Select) must also plug in? Settle this here so ticket 13 can reuse it.
- Should SSInput and SSTextarea accept a `size` prop with the same values as SSButton, or a separate set?
- Should the error message replace or sit alongside the hint when both are set?
