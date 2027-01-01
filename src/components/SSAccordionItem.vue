<script setup lang="ts">
import { computed, inject } from 'vue'
import type { SSAccordionIndicator } from './SSAccordion.types'
import { accordionKey } from './accordionKey'

// Class strings must stay complete literals so the consumer's Tailwind scan finds them.
const indicatorClasses: Record<SSAccordionIndicator, string> = {
  arrow: 'collapse-arrow',
  plus: 'collapse-plus',
}

defineProps<{ title?: string; modelValue?: boolean }>()

const emit = defineEmits<{ 'update:modelValue': [open: boolean] }>()

const group = inject(accordionKey, undefined)
const indicatorClass = computed(() => {
  const indicator = group?.indicator()
  return indicator && indicatorClasses[indicator]
})

// `toggle` fires on every open-state change, including a sibling closing in an exclusive group.
function onToggle(event: Event) {
  emit('update:modelValue', (event.target as HTMLDetailsElement).open)
}
</script>

<template>
  <details
    :class="['collapse bg-base-100 border border-base-300', indicatorClass]"
    :name="group?.name()"
    :open="modelValue"
    @toggle="onToggle"
  >
    <summary class="collapse-title font-semibold">
      <slot name="title">{{ title }}</slot>
    </summary>
    <div class="collapse-content"><slot /></div>
  </details>
</template>
