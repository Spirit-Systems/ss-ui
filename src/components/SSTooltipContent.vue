<script setup lang="ts">
import { TooltipContent } from 'reka-ui'
import type { SSTooltipAlign, SSTooltipSide, SSTooltipVariant } from './SSTooltip.types'

// daisyUI's `tooltip-content` only works inside its CSS-hover `.tooltip`, so colour tokens are used.
// Class strings must stay complete literals so the consumer's Tailwind scan finds them.
const variantClasses: Record<SSTooltipVariant, string> = {
  neutral: 'bg-neutral text-neutral-content',
  primary: 'bg-primary text-primary-content',
  secondary: 'bg-secondary text-secondary-content',
  accent: 'bg-accent text-accent-content',
  info: 'bg-info text-info-content',
  success: 'bg-success text-success-content',
  warning: 'bg-warning text-warning-content',
  error: 'bg-error text-error-content',
}

withDefaults(
  defineProps<{ side?: SSTooltipSide; align?: SSTooltipAlign; variant?: SSTooltipVariant }>(),
  { side: 'top', align: 'center', variant: 'neutral' },
)
</script>

<template>
  <TooltipContent
    :side="side"
    :align="align"
    :side-offset="4"
    :class="['rounded-field z-50 max-w-xs px-2 py-1 text-sm shadow-sm', variantClasses[variant]]"
  >
    <slot />
  </TooltipContent>
</template>
