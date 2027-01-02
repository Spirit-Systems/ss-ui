<script setup lang="ts">
import { TooltipProvider, TooltipRoot } from 'reka-ui'
import { onMounted, ref } from 'vue'

defineOptions({ inheritAttrs: false })

withDefaults(
  defineProps<{
    /** Milliseconds of hover before the tooltip opens. Reka's default is 700. */
    delayDuration?: number
  }>(),
  { delayDuration: undefined },
)

const open = defineModel<boolean>('open', { default: false })

// Reka's open tooltip reads `document`, so it must not render on the server.
const mounted = ref(false)
onMounted(() => (mounted.value = true))

// Each tooltip carries its own provider so consumers need no app-level setup.
</script>

<template>
  <TooltipProvider :delay-duration="delayDuration">
    <TooltipRoot :open="mounted && open" @update:open="open = $event">
      <div class="inline-block" v-bind="$attrs">
        <slot />
      </div>
    </TooltipRoot>
  </TooltipProvider>
</template>
