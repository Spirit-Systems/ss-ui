<!-- Deliberately bad: probes which issues Oxlint catches in .vue files. Run `vpr lint:probe`. -->
<script setup lang="ts">
import { ref } from 'vue'
const unused = 1
debugger
const n = ref(0)
if (n.value == 1) console.log('x')
</script>

<template>
  <div v-for="i in 3">{{ i }}</div>
</template>
