<script setup lang="ts">
import { PopoverContent } from 'reka-ui'
import type { SSPopoverAlign, SSPopoverSide } from './SSPopover.types'

withDefaults(defineProps<{ side?: SSPopoverSide; align?: SSPopoverAlign }>(), {
  side: 'bottom',
  align: 'center',
})
</script>

<template>
  <PopoverContent
    :side="side"
    :align="align"
    :side-offset="4"
    class="bg-base-100 border-base-300 rounded-box z-50 max-h-(--reka-popover-content-available-height) max-w-xs overflow-auto border p-4 shadow-sm"
  >
    <slot />
  </PopoverContent>
</template>
