<script setup lang="ts">
import type { SSBadgeSize, SSBadgeVariant } from './SSBadge.types'

// Class strings must stay complete literals so the consumer's Tailwind scan finds them.
const variantClasses: Record<SSBadgeVariant, string> = {
  neutral: 'badge-neutral',
  primary: 'badge-primary',
  secondary: 'badge-secondary',
  accent: 'badge-accent',
  info: 'badge-info',
  success: 'badge-success',
  warning: 'badge-warning',
  error: 'badge-error',
}

const sizeClasses: Record<SSBadgeSize, string> = {
  xs: 'badge-xs',
  sm: 'badge-sm',
  md: 'badge-md',
  lg: 'badge-lg',
  xl: 'badge-xl',
}

withDefaults(
  defineProps<{
    variant?: SSBadgeVariant
    size?: SSBadgeSize
    outline?: boolean
    ghost?: boolean
  }>(),
  { outline: false, ghost: false },
)
</script>

<template>
  <span
    :class="[
      'badge',
      variant && variantClasses[variant],
      size && sizeClasses[size],
      outline && 'badge-outline',
      ghost && 'badge-ghost',
    ]"
  >
    <slot />
  </span>
</template>
