<script setup lang="ts">
import { DropdownMenuContent } from 'reka-ui'
import type {
  SSDropdownMenuAlign,
  SSDropdownMenuSide,
  SSDropdownMenuSize,
} from './SSDropdownMenu.types'

// Reka positions the menu, so daisyUI's `dropdown-content` (CSS show/hide) is not used.
// Class strings must stay complete literals so the consumer's Tailwind scan finds them.
const sizeClasses: Record<SSDropdownMenuSize, string> = {
  xs: 'menu-xs',
  sm: 'menu-sm',
  md: 'menu-md',
  lg: 'menu-lg',
  xl: 'menu-xl',
}

withDefaults(
  defineProps<{
    size?: SSDropdownMenuSize
    side?: SSDropdownMenuSide
    align?: SSDropdownMenuAlign
  }>(),
  { size: undefined, side: 'bottom', align: 'start' },
)
</script>

<template>
  <DropdownMenuContent
    as="ul"
    :side="side"
    :align="align"
    :side-offset="4"
    :class="['menu bg-base-100 rounded-box shadow-sm z-50', size && sizeClasses[size]]"
  >
    <slot />
  </DropdownMenuContent>
</template>
