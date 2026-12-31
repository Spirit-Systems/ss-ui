# Spec 12: Dropdown menu (Reka)

## Problem Statement

Consumers need a dropdown menu for action lists and link lists. Hand-rolled menus are hard to make accessible: keyboard navigation, focus management, and ARIA roles are easy to get wrong. The library has no menu component yet, and the Tabs ticket (11) introduces Reka UI as the behavioural layer for this kind of widget.

## Solution

Provide an SS-prefixed dropdown menu built on Reka UI's dropdown menu primitives, wrapped in a thin typed component that applies daisyUI styling. Reka handles open/close state, keyboard navigation, focus, and ARIA. The wrapper adds the library's conventions: daisyUI props, fall-through attrs and class, and SSR safety. Items can be plain actions or link-capable, using the library's `as` prop or slot convention, with no Inertia dependency.

## User Stories

1. As a consumer developer, I want to open a menu from a button, so that I can offer several actions in one place.
2. As a consumer developer, I want to render menu items as links, so that navigation works in my Laravel + Inertia app.
3. As a consumer developer, I want to disable individual items, so that unavailable actions are visible but not selectable.
4. As a keyboard user, I want to move through items with arrow keys and activate one with Enter or Space, so that I can use the menu without a mouse.
5. As a keyboard user, I want Escape to close the menu and return focus to the trigger, so that I do not lose my place.
6. As a screen reader user, I want the trigger and menu to announce their roles and state, so that I know what the control does.
7. As a consumer developer, I want to pass `class` and attributes to the root, so that I can adjust layout without forking the component.
8. As a consumer developer, I want to import the variant and size types, so that my own wrappers stay type-safe.
9. As a consumer developer, I want the component to render during SSR without errors, so that my Inertia SSR pages do not crash.
10. As a maintainer, I want a Storybook story with axe checks, so that a11y regressions show up in review.

## Implementation Decisions

- Behaviour comes from Reka UI's dropdown menu primitives. The library does not reimplement focus or keyboard handling.
- The component is a thin typed wrapper over daisyUI classes (dropdown and menu classes). Class names are complete literal strings so the Tailwind scan finds them.
- Props follow the daisyUI vocabulary used across the library.
- Items support the polymorphic `as` prop or slot used by other link-capable components. No Inertia import.
- `class` and attrs fall through to the root element.
- SSR-safe: no `window` access at import time. Element IDs use the useId-style helper so trigger and menu ARIA links match across server and client.
- Built on the Reka setup established in Tabs (ticket 11). Reuse its conventions rather than adding a second approach.

## Testing Decisions

- Good tests assert external behaviour only: what is rendered, what a user can do with the keyboard or mouse, and what events are emitted.
- Vitest with Vue Test Utils covers: opening and closing from the trigger; selecting an item emits the expected event and closes the menu; disabled items cannot be selected or reached by arrow keys; attrs and class reach the root element.
- Keyboard flow is tested through key events on the rendered output.
- An SSR render test confirms the component renders without throwing.
- Storybook stories cover default, with disabled item, with link items, and open-state examples. The axe addon runs against them.
- Prior art: the Tabs component from ticket 11 and the Reka wiring it sets up. Use the same test helpers and story layout as the earlier components.

## Out of Scope

- Nested submenus, context menus (right-click), and checkbox or radio menu items unless Reka makes them trivial and the ticket owner agrees.
- Positioning beyond Reka's defaults and the daisyUI dropdown placement props.
- Visual regression testing (not in v1).
- Inertia-specific link handling (covered by the consumer docs recipe in ticket 17).

## Further Notes

Open questions:
- Should the trigger be a slot only, or also offer a prop-based default button using SSButton from ticket 05?
- Which daisyUI placement and alignment options should the props expose in v1?
- Should item selection emit a generic `select` event, or per-item handlers, or both?
- Should the menu support a group or separator item in v1, or defer it?
- Does the library need a shared item type exported for consumers to build their own item lists?
