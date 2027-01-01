<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import type { SSCheckboxSize, SSCheckboxVariant } from './SSCheckbox.types'

defineOptions({ inheritAttrs: false })

// Class strings must stay complete literals so the consumer's Tailwind scan finds them.
const variantClasses: Record<SSCheckboxVariant, string> = {
  neutral: 'checkbox-neutral',
  primary: 'checkbox-primary',
  secondary: 'checkbox-secondary',
  accent: 'checkbox-accent',
  info: 'checkbox-info',
  success: 'checkbox-success',
  warning: 'checkbox-warning',
  error: 'checkbox-error',
}

const sizeClasses: Record<SSCheckboxSize, string> = {
  xs: 'checkbox-xs',
  sm: 'checkbox-sm',
  md: 'checkbox-md',
  lg: 'checkbox-lg',
  xl: 'checkbox-xl',
}

const props = defineProps<{
  variant?: SSCheckboxVariant
  size?: SSCheckboxSize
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
      'checkbox',
      variant && variantClasses[variant],
      props.size && sizeClasses[props.size],
      attrs.class,
    ],
  }
})
</script>

<template>
  <input v-model="model" v-bind="inputProps" type="checkbox" />
</template>
