<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import type { SSTextareaSize, SSTextareaVariant } from './SSTextarea.types'

defineOptions({ inheritAttrs: false })

// Class strings must stay complete literals so the consumer's Tailwind scan finds them.
const variantClasses: Record<SSTextareaVariant, string> = {
  neutral: 'textarea-neutral',
  primary: 'textarea-primary',
  secondary: 'textarea-secondary',
  accent: 'textarea-accent',
  info: 'textarea-info',
  success: 'textarea-success',
  warning: 'textarea-warning',
  error: 'textarea-error',
}

const sizeClasses: Record<SSTextareaSize, string> = {
  xs: 'textarea-xs',
  sm: 'textarea-sm',
  md: 'textarea-md',
  lg: 'textarea-lg',
  xl: 'textarea-xl',
}

const props = defineProps<{
  variant?: SSTextareaVariant
  size?: SSTextareaSize
}>()

const model = defineModel<string>()
const attrs = useAttrs()

const textareaProps = computed(() => {
  // An invalid control (e.g. from SSFormField) gets error styling unless a variant is set.
  const invalid = attrs['aria-invalid'] !== undefined && attrs['aria-invalid'] !== 'false'
  const variant = props.variant ?? (invalid ? 'error' : undefined)
  return {
    ...attrs,
    class: [
      'textarea',
      variant && variantClasses[variant],
      props.size && sizeClasses[props.size],
      attrs.class,
    ],
  }
})
</script>

<template>
  <textarea v-model="model" v-bind="textareaProps" />
</template>
