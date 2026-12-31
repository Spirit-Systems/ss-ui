<script setup lang="ts">
withDefaults(defineProps<{ label?: string }>(), { label: 'Hello' })
</script>

<template>
  <p class="text-base-content">{{ label }}</p>
</template>
