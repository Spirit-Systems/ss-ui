<script setup lang="ts">
import { TabsTrigger } from 'reka-ui'

defineProps<{
  value: string
  disabled?: boolean
}>()
</script>

<template>
  <TabsTrigger :value="value" :disabled="disabled" class="tab">
    <slot />
  </TabsTrigger>
</template>
