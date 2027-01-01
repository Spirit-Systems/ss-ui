<script setup lang="ts">
import { computed, useAttrs, useSlots, type Component } from 'vue'
import type { SSButtonSize, SSButtonVariant } from './SSButton.types'

defineOptions({ inheritAttrs: false })

// Class strings must stay complete literals so the consumer's Tailwind scan finds them.
const variantClasses: Record<SSButtonVariant, string> = {
  neutral: 'btn-neutral',
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  accent: 'btn-accent',
  info: 'btn-info',
  success: 'btn-success',
  warning: 'btn-warning',
  error: 'btn-error',
}

const sizeClasses: Record<SSButtonSize, string> = {
  xs: 'btn-xs',
  sm: 'btn-sm',
  md: 'btn-md',
  lg: 'btn-lg',
  xl: 'btn-xl',
}

const props = withDefaults(
  defineProps<{
    variant?: SSButtonVariant
    size?: SSButtonSize
    outline?: boolean
    ghost?: boolean
    /** Developer-controlled only: never bind user input here. */
    as?: string | Component
  }>(),
  { outline: false, ghost: false, as: 'button' },
)

const attrs = useAttrs()
const slots = useSlots()

// Keep comments out of the template root: they turn it into a fragment and break fallthrough.

const rootProps = computed(() => {
  const nativeButton = !slots.link && props.as === 'button'
  const disabled = attrs.disabled !== undefined && attrs.disabled !== false
  // `type="button"` stops a bare button submitting its form; an explicit `type` attr wins.
  const base: Record<string, unknown> = nativeButton ? { type: 'button', ...attrs } : { ...attrs }
  if (disabled && !nativeButton) {
    // `disabled` does nothing on a link: remove it from navigation and the tab order instead.
    delete base.href
    delete base.to
    base['aria-disabled'] = 'true'
    base.tabindex = -1
  }
  return {
    ...base,
    class: [
      'btn',
      props.variant && variantClasses[props.variant],
      props.size && sizeClasses[props.size],
      props.outline && 'btn-outline',
      props.ghost && 'btn-ghost',
      attrs.class,
    ],
  }
})
</script>

<template>
  <slot v-if="$slots.link" name="link" v-bind="rootProps" />
  <component :is="as" v-else v-bind="rootProps"><slot /></component>
</template>
