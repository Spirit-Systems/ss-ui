<script setup lang="ts">
import type { SSKbdSize } from './SSKbd.types'

// Class strings must stay complete literals so the consumer's Tailwind scan finds them.
const sizeClasses: Record<SSKbdSize, string> = {
  xs: 'kbd-xs',
  sm: 'kbd-sm',
  md: 'kbd-md',
  lg: 'kbd-lg',
  xl: 'kbd-xl',
}

defineProps<{ size?: SSKbdSize }>()
</script>

<template>
  <kbd :class="['kbd', size && sizeClasses[size]]"><slot /></kbd>
</template>
