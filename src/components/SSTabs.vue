<script setup lang="ts">
import { TabsRoot } from 'reka-ui'
import { provide } from 'vue'
import type { SSTabsSize, SSTabsVariant } from './SSTabs.types'
import { tabsKey } from './tabsKey'

// Reka UI supplies behaviour only (roles, keyboard, IDs); all styling is daisyUI classes.
const props = defineProps<{
  variant?: SSTabsVariant
  size?: SSTabsSize
}>()

const model = defineModel<string>()

provide(tabsKey, { variant: () => props.variant, size: () => props.size })
</script>

<template>
  <TabsRoot v-model="model">
    <slot />
  </TabsRoot>
</template>
