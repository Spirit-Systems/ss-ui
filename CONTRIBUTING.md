# Contributing

Run `pnpm check` (lint, format, typecheck, tests) before opening a PR. Add a changeset with `pnpm changeset` for any consumer-visible change.

## Component conventions

`src/components/SSButton.vue` is the reference implementation. New components are reviewed against this list.

- **Prefix.** Components, files and exports use the `SS` prefix: `SSButton.vue`, `SSButton`.
- **Prop vocabulary.** Use daisyUI 5 names, mapped one to one: `variant` (colour), `size` (`xs`–`xl`), and boolean modifiers such as `outline` and `ghost`. Do not invent synonyms.
- **Type exports.** Each option union lives in `<Component>.types.ts` and is exported by name from `src/index.ts` (`SSButtonVariant`, `SSButtonSize`).
- **Thin wrappers.** A component maps props to daisyUI classes. It adds no styling of its own.
- **Literal classes.** Map prop values to classes with a static `Record` of complete strings. Never build a class name by concatenation or template literal; the consumer's Tailwind scan cannot see it.
- **Fallthrough.** `class` and native attributes reach the root element. Set `inheritAttrs: false` and bind `$attrs` explicitly when the root can be swapped. Keep comments out of the template root, as they create a fragment.
- **Link rendering.** Link-capable components take `as` (a tag name or component) and a `link` scoped slot. The slot replaces the root and receives the merged classes and attributes as slot props: `<template #link="props"><RouterLink v-bind="props" to="/x">Go</RouterLink></template>`. No router or Inertia imports. A `disabled` link drops `href`/`to` and gets `aria-disabled="true"` and `tabindex="-1"`. `as` is developer-controlled only, and `href` must be a scheme-validated URL: the component does not sanitise it. Icon-only buttons need an `aria-label`.
- **Button type.** A native `<button>` defaults to `type="button"`; an explicit `type` wins. Not applied when `as` or the `link` slot replaces the root.
- **`v-model`.** Form controls use `defineModel()` with the default `modelValue` / `update:modelValue` pair and native-style names for extra models. Do not add a custom event name.
- **SSR safety.** No `window` or `document` access at import or setup time. When a component needs IDs, use Vue's `useId()` (or a shared helper once one exists), never `Math.random()`.
- **Tests.** Assert what a consumer sees (element, classes, attributes, events). Cover every option the unions allow and the link path. SSR renders run in a `@vitest-environment node` file.
- **Stories.** Add a Storybook story under `Components/`.
