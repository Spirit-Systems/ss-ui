<script setup lang="ts">
import { TooltipTrigger } from 'reka-ui'
import type { Component } from 'vue'
import SSButton from './SSButton.vue'
import type { SSButtonSize, SSButtonVariant } from './SSButton.types'

defineProps<{
  variant?: SSButtonVariant
  size?: SSButtonSize
  outline?: boolean
  ghost?: boolean
  /** Developer-controlled only: never bind user input here. */
  as?: string | Component
}>()
</script>

<template>
  <TooltipTrigger as-child>
    <SSButton :as="as" :variant="variant" :size="size" :outline="outline" :ghost="ghost">
      <slot />
    </SSButton>
  </TooltipTrigger>
</template>
