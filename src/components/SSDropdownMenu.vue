<script setup lang="ts">
import { DropdownMenuRoot } from 'reka-ui'
import { onMounted, ref } from 'vue'

defineOptions({ inheritAttrs: false })

const open = defineModel<boolean>('open', { default: false })

// Reka's open menu content reads `document`, so it must not render on the server.
const mounted = ref(false)
onMounted(() => (mounted.value = true))

// The root is non-modal because a modal Reka menu swallows Tab.
</script>

<template>
  <DropdownMenuRoot :open="mounted && open" :modal="false" @update:open="open = $event">
    <div class="dropdown" v-bind="$attrs">
      <slot />
    </div>
  </DropdownMenuRoot>
</template>
