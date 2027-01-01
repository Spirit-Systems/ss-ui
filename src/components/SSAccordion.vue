<script setup lang="ts">
import { provide, useId } from 'vue'
import type { SSAccordionIndicator } from './SSAccordion.types'
import { accordionKey } from './accordionKey'

const props = defineProps<{
  /** Only one item open at a time, via the native `name` grouping of `<details>`. */
  exclusive?: boolean
  indicator?: SSAccordionIndicator
}>()

const groupName = useId()

provide(accordionKey, {
  name: () => (props.exclusive ? groupName : undefined),
  indicator: () => props.indicator,
})
</script>

<template>
  <div>
    <slot />
  </div>
</template>
