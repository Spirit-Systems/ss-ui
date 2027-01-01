<script setup lang="ts">
import type { SSLoadingSize, SSLoadingType } from './SSLoading.types'

// Class strings must stay complete literals so the consumer's Tailwind scan finds them.
const typeClasses: Record<SSLoadingType, string> = {
  spinner: 'loading-spinner',
  dots: 'loading-dots',
  ring: 'loading-ring',
  ball: 'loading-ball',
  bars: 'loading-bars',
  infinity: 'loading-infinity',
}

const sizeClasses: Record<SSLoadingSize, string> = {
  xs: 'loading-xs',
  sm: 'loading-sm',
  md: 'loading-md',
  lg: 'loading-lg',
  xl: 'loading-xl',
}

withDefaults(defineProps<{ type?: SSLoadingType; size?: SSLoadingSize }>(), {
  type: 'spinner',
})
</script>

<template>
  <span
    role="status"
    aria-label="Loading"
    :class="['loading', typeClasses[type], size && sizeClasses[size]]"
  />
</template>
