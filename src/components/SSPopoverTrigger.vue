<script setup lang="ts">
import { PopoverTrigger } from 'reka-ui'
import type { Component } from 'vue'
import SSButton from './SSButton.vue'
import type { SSButtonSize, SSButtonVariant } from './SSButton.types'

const props = defineProps<{
  variant?: SSButtonVariant
  size?: SSButtonSize
  outline?: boolean
  ghost?: boolean
  disabled?: boolean
  /** Developer-controlled only: never bind user input here. */
  as?: string | Component
}>()

// A disabled non-button still receives clicks, and Reka would toggle on them.
function blockDisabled(event: Event) {
  if (!props.disabled) return
  event.preventDefault()
  event.stopImmediatePropagation()
}
</script>

<template>
  <PopoverTrigger as-child @click.capture="blockDisabled">
    <SSButton
      :as="as"
      :variant="variant"
      :size="size"
      :outline="outline"
      :ghost="ghost"
      :disabled="disabled"
    >
      <slot />
    </SSButton>
  </PopoverTrigger>
</template>
