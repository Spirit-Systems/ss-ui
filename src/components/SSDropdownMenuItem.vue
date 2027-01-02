<script setup lang="ts">
import { DropdownMenuItem } from 'reka-ui'
import { computed, useAttrs, type Component } from 'vue'

defineOptions({ inheritAttrs: false })

const props = withDefaults(
  defineProps<{
    disabled?: boolean
    /** Developer-controlled only: never bind user input here. */
    as?: string | Component
  }>(),
  { disabled: false, as: 'button' },
)

/** `preventDefault()` on the event keeps the menu open. */
const emit = defineEmits<{ select: [event: Event] }>()

const attrs = useAttrs()

const itemAttrs = computed(() => {
  const base: Record<string, unknown> = { ...attrs }
  if (props.disabled) {
    delete base.href
    delete base.to
  }
  return base
})

// A disabled `link` slot keeps the consumer's own `href`, so navigation is cancelled here.
function blockDisabled(event: Event) {
  if (props.disabled) event.preventDefault()
}
</script>

<template>
  <li role="presentation" :class="{ 'menu-disabled': disabled }">
    <DropdownMenuItem
      v-if="$slots.link"
      as-child
      :disabled="disabled"
      @click.capture="blockDisabled"
      @select="emit('select', $event)"
    >
      <slot name="link" v-bind="itemAttrs" />
    </DropdownMenuItem>
    <DropdownMenuItem
      v-else
      :as="as"
      :type="as === 'button' ? 'button' : undefined"
      v-bind="itemAttrs"
      :disabled="disabled"
      @click.capture="blockDisabled"
      @select="emit('select', $event)"
    >
      <slot />
    </DropdownMenuItem>
  </li>
</template>
