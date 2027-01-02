<script setup lang="ts">
import { PopoverRoot } from 'reka-ui'
import { onMounted, ref } from 'vue'

defineOptions({ inheritAttrs: false })

const open = defineModel<boolean>('open', { default: false })

// Reka's open popover content reads `document`, so it must not render on the server.
const mounted = ref(false)
onMounted(() => (mounted.value = true))
</script>

<template>
  <PopoverRoot :open="mounted && open" @update:open="open = $event">
    <div class="inline-block" v-bind="$attrs">
      <slot />
    </div>
  </PopoverRoot>
</template>
