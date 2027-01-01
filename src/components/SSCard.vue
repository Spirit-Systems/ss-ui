<script setup lang="ts">
import type { SSCardSize } from './SSCard.types'

// Class strings must stay complete literals so the consumer's Tailwind scan finds them.
const sizeClasses: Record<SSCardSize, string> = {
  xs: 'card-xs',
  sm: 'card-sm',
  md: 'card-md',
  lg: 'card-lg',
  xl: 'card-xl',
}

defineProps<{ size?: SSCardSize }>()
</script>

<template>
  <div :class="['card', size && sizeClasses[size]]">
    <figure v-if="$slots.figure"><slot name="figure" /></figure>
    <div v-if="$slots.header || $slots.default || $slots.actions" class="card-body">
      <h2 v-if="$slots.header" class="card-title"><slot name="header" /></h2>
      <slot />
      <div v-if="$slots.actions" class="card-actions"><slot name="actions" /></div>
    </div>
  </div>
</template>
