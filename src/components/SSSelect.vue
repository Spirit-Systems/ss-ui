<script setup lang="ts">
import {
  SelectContent,
  SelectItem,
  SelectItemText,
  SelectPortal,
  SelectRoot,
  SelectTrigger,
  SelectValue,
  SelectViewport,
} from 'reka-ui'
import { computed, onMounted, ref, useAttrs, useId, useTemplateRef } from 'vue'
import type { SSSelectOption, SSSelectSize, SSSelectVariant } from './SSSelect.types'

defineOptions({ inheritAttrs: false })

// Class strings must stay complete literals so the consumer's Tailwind scan finds them.
const variantClasses: Record<SSSelectVariant, string> = {
  neutral: 'select-neutral',
  primary: 'select-primary',
  secondary: 'select-secondary',
  accent: 'select-accent',
  info: 'select-info',
  success: 'select-success',
  warning: 'select-warning',
  error: 'select-error',
}

const sizeClasses: Record<SSSelectSize, string> = {
  xs: 'select-xs',
  sm: 'select-sm',
  md: 'select-md',
  lg: 'select-lg',
  xl: 'select-xl',
}

const menuSizeClasses: Record<SSSelectSize, string> = {
  xs: 'menu-xs',
  sm: 'menu-sm',
  md: 'menu-md',
  lg: 'menu-lg',
  xl: 'menu-xl',
}

const props = withDefaults(
  defineProps<{
    options: SSSelectOption[]
    placeholder?: string
    variant?: SSSelectVariant
    size?: SSSelectSize
    disabled?: boolean
    required?: boolean
    name?: string
  }>(),
  {
    placeholder: undefined,
    variant: undefined,
    size: undefined,
    disabled: false,
    required: false,
    name: undefined,
  },
)

const model = defineModel<string | number>()
const attrs = useAttrs()

const fallbackId = useId()
const triggerId = computed(() => (attrs.id as string | undefined) ?? fallbackId)

// Reka only knows item text once mounted, so the server render needs the label from `options`.
const selected = computed(() => props.options.find((option) => option.value === model.value))

const triggerClass = computed(() => {
  // An invalid control (e.g. from SSFormField) gets error styling unless a variant is set.
  const invalid = attrs['aria-invalid'] !== undefined && attrs['aria-invalid'] !== 'false'
  const variant = props.variant ?? (invalid ? 'error' : undefined)
  return [
    'select',
    variant && variantClasses[variant],
    props.size && sizeClasses[props.size],
    attrs.class,
  ]
})

// A list portalled to `body` would sit underneath a modal `<dialog>`'s top layer.
const trigger = useTemplateRef('trigger')
const portalTarget = ref<string | HTMLElement>('body')
onMounted(() => {
  const element = trigger.value!.$el as HTMLElement
  portalTarget.value = element.closest('dialog') ?? 'body'
})
</script>

<template>
  <SelectRoot v-model="model" :disabled="disabled" :required="required" :name="name">
    <SelectTrigger ref="trigger" v-bind="$attrs" :id="triggerId" :class="triggerClass">
      <SelectValue>{{ selected?.label ?? placeholder }}</SelectValue>
    </SelectTrigger>
    <SelectPortal :to="portalTarget">
      <SelectContent
        position="popper"
        :side-offset="4"
        :aria-labelledby="triggerId"
        class="bg-base-100 rounded-box shadow-sm z-50 min-w-(--reka-select-trigger-width) max-h-(--reka-select-content-available-height)"
      >
        <SelectViewport as="ul" :class="['menu w-full flex-nowrap', size && menuSizeClasses[size]]">
          <li
            v-for="option in options"
            :key="option.value"
            role="presentation"
            :class="{ 'menu-disabled': option.disabled }"
          >
            <SelectItem
              :value="option.value"
              :disabled="option.disabled"
              :class="{ 'menu-active': option.value === model }"
            >
              <SelectItemText>{{ option.label }}</SelectItemText>
            </SelectItem>
          </li>
        </SelectViewport>
      </SelectContent>
    </SelectPortal>
  </SelectRoot>
</template>
