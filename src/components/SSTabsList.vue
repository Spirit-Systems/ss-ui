<script setup lang="ts">
import { TabsList } from 'reka-ui'
import { computed, inject } from 'vue'
import type { SSTabsSize, SSTabsVariant } from './SSTabs.types'
import { tabsKey } from './tabsKey'

// Class strings must stay complete literals so the consumer's Tailwind scan finds them.
const variantClasses: Record<SSTabsVariant, string> = {
  box: 'tabs-box',
  border: 'tabs-border',
  lift: 'tabs-lift',
}

const sizeClasses: Record<SSTabsSize, string> = {
  xs: 'tabs-xs',
  sm: 'tabs-sm',
  md: 'tabs-md',
  lg: 'tabs-lg',
  xl: 'tabs-xl',
}

const ctx = inject(tabsKey, null)
const variant = computed(() => ctx?.variant())
const size = computed(() => ctx?.size())
</script>

<template>
  <TabsList :class="['tabs', variant && variantClasses[variant], size && sizeClasses[size]]">
    <slot />
  </TabsList>
</template>
