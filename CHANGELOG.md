# @spiritsystems/ss-ui

## 0.2.0

### Minor Changes

- e2a4665: Add `SSCheckbox`, `SSRadio` and `SSToggle`, and export their option types.
- 8af7430: Add `SSBadge`, `SSAlert`, `SSCard`, `SSLoading`, `SSSkeleton` and `SSKbd` display components, and export their option types.
- 17d0098: Add `SSDropdownMenu`, `SSDropdownMenuTrigger`, `SSDropdownMenuContent` and `SSDropdownMenuItem`, built on Reka UI's dropdown menu with daisyUI styling.
- 94cdaeb: Add `SSFormField`, `SSInput` and `SSTextarea`, and export their option types.
- ea7d767: Add `SSModal` (native `<dialog>`), `SSAccordion` and `SSAccordionItem` (native `<details>`), and export their option types.
- 2b2a083: Add `SSPopover` and `SSTooltip`, each with `Trigger` and `Content` parts, built on Reka UI with daisyUI styling. The popover dialog is named by its trigger.
- 3ecf4c1: Add `SSSelect`, a single select built on Reka UI's select with daisyUI styling. Use it inside `SSFormField` for a label, hint and error.
- ea842b2: Add `SSButton` with daisyUI variants, sizes, outline and ghost styles, and link rendering through `as` or a `link` slot. Export the `SSButtonVariant` and `SSButtonSize` types.
- cc0de0a: Add `SSTable` and `SSPagination`, and export their size types.
- be61739: Add `SSTabs`, `SSTabsList`, `SSTab` and `SSTabPanel` on Reka UI tabs primitives, and export their option types. Introduces `reka-ui` as a dependency.
- 0e1ba29: Add `SSToastRegion` with the `ssToast` and `ssDismissToast` functions, and export the toast variant and option types. Render one region in your app layout. Toasts pause while hovered or focused, and past five the oldest non-error is dropped first.

## 0.1.0

### Minor Changes

- 39713a6: Initial release: package scaffold and daisyUI theme.
