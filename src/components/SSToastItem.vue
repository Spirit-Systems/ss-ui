<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'
import SSAlert from './SSAlert.vue'
import SSButton from './SSButton.vue'
import type { SSToastVariant } from './SSToast.types'
import { ssDismissToast, type Toast } from './toastStore'

// A non-colour cue for the variant.
const variantIcons: Record<SSToastVariant, string> = {
  info: 'ℹ',
  success: '✓',
  warning: '⚠',
  error: '!',
}

// Only errors take role=alert; the rest are announced by the region's polite live region.
const props = defineProps<{ toast: Toast }>()

let timer: ReturnType<typeof setTimeout> | undefined
let hovered = false
let focused = false

// Restarts the full duration, so a reader gets the whole time again after leaving.
function schedule() {
  clearTimeout(timer)
  if (!hovered && !focused && props.toast.duration > 0) {
    timer = setTimeout(() => ssDismissToast(props.toast.id), props.toast.duration)
  }
}

function setHovered(value: boolean) {
  hovered = value
  schedule()
}

function setFocused(value: boolean) {
  focused = value
  schedule()
}

onMounted(schedule)
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <SSAlert
    :variant="toast.variant"
    :role="toast.variant === 'error' ? 'alert' : undefined"
    @pointerenter="setHovered(true)"
    @pointerleave="setHovered(false)"
    @focusin="setFocused(true)"
    @focusout="setFocused(false)"
  >
    <template v-if="toast.variant" #icon>
      <span aria-hidden="true">{{ variantIcons[toast.variant] }}</span>
    </template>
    <span data-message>{{ toast.message }}</span>
    <SSButton
      ghost
      size="xs"
      class="btn-circle"
      :aria-label="`Dismiss: ${toast.message}`"
      @click="ssDismissToast(toast.id)"
    >
      <span aria-hidden="true">✕</span>
    </SSButton>
  </SSAlert>
</template>
