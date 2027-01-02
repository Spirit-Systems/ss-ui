<script setup lang="ts">
import type { SSTableSize } from './SSTable.types'

// Class strings must stay complete literals so the consumer's Tailwind scan finds them.
const sizeClasses: Record<SSTableSize, string> = {
  xs: 'table-xs',
  sm: 'table-sm',
  md: 'table-md',
  lg: 'table-lg',
  xl: 'table-xl',
}

defineProps<{
  size?: SSTableSize
  zebra?: boolean
  /** Needs a height limit on the root (e.g. `class="max-h-96"`) to have any effect. */
  pinRows?: boolean
  pinCols?: boolean
}>()

// The root's tabindex lets keyboard users scroll a wide table.
</script>

<template>
  <div class="overflow-x-auto" tabindex="0">
    <table
      :class="[
        'table',
        size && sizeClasses[size],
        zebra && 'table-zebra',
        pinRows && 'table-pin-rows',
        pinCols && 'table-pin-cols',
      ]"
    >
      <caption v-if="$slots.caption">
        <slot name="caption" />
      </caption>
      <thead v-if="$slots.header">
        <slot name="header" />
      </thead>
      <tbody>
        <slot />
      </tbody>
    </table>
  </div>
</template>
