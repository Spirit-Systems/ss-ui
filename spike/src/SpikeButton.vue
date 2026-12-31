<script setup lang="ts">
withDefaults(defineProps<{ label?: string }>(), { label: 'Click me' })
</script>

<template>
  <button type="button" class="spike-button">{{ label }}</button>
</template>
