<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import type { SSRadioSize, SSRadioVariant } from './SSRadio.types'

defineOptions({ inheritAttrs: false })

// Class strings must stay complete literals so the consumer's Tailwind scan finds them.
const variantClasses: Record<SSRadioVariant, string> = {
  neutral: 'radio-neutral',
  primary: 'radio-primary',
  secondary: 'radio-secondary',
  accent: 'radio-accent',
  info: 'radio-info',
  success: 'radio-success',
  warning: 'radio-warning',
  error: 'radio-error',
}

const sizeClasses: Record<SSRadioSize, string> = {
  xs: 'radio-xs',
  sm: 'radio-sm',
  md: 'radio-md',
  lg: 'radio-lg',
  xl: 'radio-xl',
}

const props = defineProps<{
  variant?: SSRadioVariant
  size?: SSRadioSize
}>()

// Each SSRadio takes its own `value` attr; `name` and the shared v-model group the options.
const model = defineModel<unknown>()
const attrs = useAttrs()

const inputProps = computed(() => {
  // An invalid control (e.g. from SSFormField) gets error styling unless a variant is set.
  const invalid = attrs['aria-invalid'] !== undefined && attrs['aria-invalid'] !== 'false'
  const variant = props.variant ?? (invalid ? 'error' : undefined)
  return {
    ...attrs,
    class: [
      'radio',
      variant && variantClasses[variant],
      props.size && sizeClasses[props.size],
      attrs.class,
    ],
  }
})
</script>

<template>
  <input v-model="model" v-bind="inputProps" type="radio" />
</template>
