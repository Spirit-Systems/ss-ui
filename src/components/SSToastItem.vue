<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'
import SSAlert from './SSAlert.vue'
import SSButton from './SSButton.vue'
import { ssDismissToast, type Toast } from './toastStore'

// Only errors take role=alert; the rest are announced by the region's polite live region.
const props = defineProps<{ toast: Toast }>()

let timer: ReturnType<typeof setTimeout> | undefined

onMounted(() => {
  if (props.toast.duration > 0) {
    timer = setTimeout(() => ssDismissToast(props.toast.id), props.toast.duration)
  }
})
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <SSAlert :variant="toast.variant" :role="toast.variant === 'error' ? 'alert' : undefined">
    <span>{{ toast.message }}</span>
    <SSButton
      ghost
      size="xs"
      class="btn-circle"
      aria-label="Dismiss notification"
      @click="ssDismissToast(toast.id)"
    >
      <span aria-hidden="true">✕</span>
    </SSButton>
  </SSAlert>
</template>
