<script setup lang="ts">
import type { SSAlertVariant } from './SSAlert.types'

// Class strings must stay complete literals so the consumer's Tailwind scan finds them.
const variantClasses: Record<SSAlertVariant, string> = {
  info: 'alert-info',
  success: 'alert-success',
  warning: 'alert-warning',
  error: 'alert-error',
}

defineProps<{ variant?: SSAlertVariant }>()
</script>

<template>
  <div role="alert" :class="['alert', variant && variantClasses[variant]]">
    <slot name="icon" />
    <slot />
  </div>
</template>
