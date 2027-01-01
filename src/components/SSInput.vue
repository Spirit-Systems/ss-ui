<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import type { SSInputSize, SSInputVariant } from './SSInput.types'

defineOptions({ inheritAttrs: false })

// Class strings must stay complete literals so the consumer's Tailwind scan finds them.
const variantClasses: Record<SSInputVariant, string> = {
  neutral: 'input-neutral',
  primary: 'input-primary',
  secondary: 'input-secondary',
  accent: 'input-accent',
  info: 'input-info',
  success: 'input-success',
  warning: 'input-warning',
  error: 'input-error',
}

const sizeClasses: Record<SSInputSize, string> = {
  xs: 'input-xs',
  sm: 'input-sm',
  md: 'input-md',
  lg: 'input-lg',
  xl: 'input-xl',
}

const props = defineProps<{
  variant?: SSInputVariant
  size?: SSInputSize
}>()

const model = defineModel<string | number>()
const attrs = useAttrs()

const inputProps = computed(() => {
  // An invalid control (e.g. from SSFormField) gets error styling unless a variant is set.
  const invalid = attrs['aria-invalid'] !== undefined && attrs['aria-invalid'] !== 'false'
  const variant = props.variant ?? (invalid ? 'error' : undefined)
  return {
    ...attrs,
    class: [
      'input',
      variant && variantClasses[variant],
      props.size && sizeClasses[props.size],
      attrs.class,
    ],
  }
})
</script>

<template>
  <input v-model="model" v-bind="inputProps" />
</template>
