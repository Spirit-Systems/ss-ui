<script setup lang="ts">
import { onMounted, ref } from 'vue'
import SSToastItem from './SSToastItem.vue'
import { toasts } from './toastStore'

// Rendered after mount only, so server and hydration markup match.
const mounted = ref(false)
onMounted(() => {
  mounted.value = true
})
</script>

<template>
  <div v-if="mounted" class="toast z-50" aria-live="polite">
    <SSToastItem v-for="toast in toasts" :key="toast.id" :toast="toast" />
  </div>
</template>
