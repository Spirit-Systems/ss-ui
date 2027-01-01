<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import type { SSToggleSize, SSToggleVariant } from './SSToggle.types'

defineOptions({ inheritAttrs: false })

// Class strings must stay complete literals so the consumer's Tailwind scan finds them.
const variantClasses: Record<SSToggleVariant, string> = {
  neutral: 'toggle-neutral',
  primary: 'toggle-primary',
  secondary: 'toggle-secondary',
  accent: 'toggle-accent',
  info: 'toggle-info',
  success: 'toggle-success',
  warning: 'toggle-warning',
  error: 'toggle-error',
}

const sizeClasses: Record<SSToggleSize, string> = {
  xs: 'toggle-xs',
  sm: 'toggle-sm',
  md: 'toggle-md',
  lg: 'toggle-lg',
  xl: 'toggle-xl',
}

const props = defineProps<{
  variant?: SSToggleVariant
  size?: SSToggleSize
}>()

const model = defineModel<boolean>()
const attrs = useAttrs()

const inputProps = computed(() => {
  // An invalid control (e.g. from SSFormField) gets error styling unless a variant is set.
  const invalid = attrs['aria-invalid'] !== undefined && attrs['aria-invalid'] !== 'false'
  const variant = props.variant ?? (invalid ? 'error' : undefined)
  return {
    ...attrs,
    class: [
      'toggle',
      variant && variantClasses[variant],
      props.size && sizeClasses[props.size],
      attrs.class,
    ],
  }
})
</script>

<template>
  <input v-model="model" v-bind="inputProps" type="checkbox" role="switch" />
</template>
