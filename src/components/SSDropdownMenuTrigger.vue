<script setup lang="ts">
import { DropdownMenuTrigger } from 'reka-ui'
import SSButton from './SSButton.vue'
import type { SSButtonSize, SSButtonVariant } from './SSButton.types'

defineProps<{
  variant?: SSButtonVariant
  size?: SSButtonSize
  outline?: boolean
  ghost?: boolean
  disabled?: boolean
}>()
</script>

<template>
  <DropdownMenuTrigger as-child :disabled="disabled">
    <SSButton
      :variant="variant"
      :size="size"
      :outline="outline"
      :ghost="ghost"
      :disabled="disabled"
    >
      <slot />
    </SSButton>
  </DropdownMenuTrigger>
</template>
