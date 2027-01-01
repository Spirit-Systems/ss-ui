<script setup lang="ts">
import { computed, useId } from 'vue'
import type { SSFormFieldControlProps } from './SSFormField.types'

const props = defineProps<{
  label?: string
  hint?: string
  error?: string
}>()

// useId() is stable between server and client renders, unlike random IDs.
const uid = useId()
const controlId = `${uid}-control`
const hintId = `${uid}-hint`
const errorId = `${uid}-error`

const controlProps = computed<SSFormFieldControlProps>(() => {
  const described = [props.hint && hintId, props.error && errorId].filter(Boolean).join(' ')
  return {
    id: controlId,
    'aria-describedby': described || undefined,
    'aria-invalid': props.error ? 'true' : undefined,
  }
})
</script>

<template>
  <div class="fieldset">
    <label v-if="label" class="label" :for="controlId">{{ label }}</label>
    <slot v-bind="controlProps" />
    <p v-if="hint" :id="hintId" class="label">{{ hint }}</p>
    <p v-if="error" :id="errorId" class="label text-error" role="alert">{{ error }}</p>
  </div>
</template>
