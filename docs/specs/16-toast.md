# Spec 16: Toast

## Problem Statement

Consumer apps need to show short, transient feedback messages (saved, failed, warnings) from anywhere in the component tree. Without a shared toast, each app builds its own, and each gets SSR wrong: they reach for `document` at import or render a portal during server render, which breaks Laravel + Inertia pages.

## Solution

Provide an SS toast system: a trigger API callable from any component, and a toast region that renders a stack of daisyUI-styled alerts in a fixed overlay. Toasts auto-dismiss after a timeout and can be dismissed by the user. The region is mounted only on the client, so server render and package import stay free of DOM access.

## User Stories

1. As a developer, I want to show a toast from any component, so that I can report an outcome without passing callbacks through the tree.
2. As a developer, I want to pick a variant (info, success, warning, error), so that the toast's colour matches the message.
3. As a developer, I want toasts to dismiss themselves after a timeout, so that I do not have to clean them up.
4. As a user, I want to close a toast myself, so that I can clear it before it times out.
5. As a user, I want several toasts to stack in a predictable place, so that I can read each one.
6. As a developer, I want to import the package in SSR code without errors, so that Inertia server rendering works.
7. As a developer, I want the server-rendered HTML to contain no toast markup, so that hydration does not mismatch.
8. As a developer, I want to pass `class` and attributes to the toast root, so that I can adjust placement or spacing.
9. As a developer, I want the variant and option types exported, so that my code is type-checked.
10. As a developer, I want a Storybook story per variant and a stacked example, so that I can see the states without running an app.

## Implementation Decisions

- Built on daisyUI toast and alert classes. Variants use the daisyUI vocabulary (`variant`), typed as an exported string union.
- Trigger API is a plain function or composable that works without a provider in the consumer's tree. Exact shape is left to the implementer, subject to SSR-safety and the component conventions from ticket 05.
- The toast region is the only piece that touches the DOM. It is mounted after client hydration, so SSR output contains no toast markup and no `window` or `document` access occurs at import.
- Auto-dismiss uses a timeout that is cleared on unmount.
- Root element follows the package convention: `class` and attrs fall through.
- Class names are complete literal strings so the Tailwind scan finds them.
- Behaviour is hand-written, not a Reka UI primitive (not in the Reka list in the planning context).

## Testing Decisions

- Good tests assert external behaviour only: what appears in the DOM after a trigger, what disappears after the timeout or a click, and what the server render produces.
- Modules to test: the trigger API, the toast region (show, stack, auto-dismiss, manual dismiss), and the SSR-safe import path.
- Use fake timers for auto-dismiss.
- Test SSR-safety by rendering on the server (no DOM) and checking the output has no toast markup and that importing the module does not throw.
- Accessibility: run axe in Storybook, consistent with the rest of the library.
- Prior art: the form and display component tests from tickets 07 and 08, and the SSButton tests from ticket 05.

## Out of Scope

- Promise-based toast states (loading, then success or error).
- Toast actions (buttons inside toasts) beyond the dismiss control.
- Positioning options beyond a single default region.
- Visual regression testing.
- Persisting toasts across navigation.

## Further Notes

Open questions to settle before or during implementation:

- Trigger API shape: composable, plain function, or both?
- Default timeout length, and whether it is configurable per toast or per region.
- Maximum number of visible toasts before older ones drop out.
- Default placement of the region (e.g. top-right or bottom-end) and whether it is configurable.
- Whether the region is mounted by the consumer (a component in the layout) or auto-mounted by the trigger on first use on the client.
- Whether toasts should announce via an ARIA live region, and at what politeness level.
