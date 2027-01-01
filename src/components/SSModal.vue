<script setup lang="ts">
import { onMounted, ref, useId, useSlots, watch } from 'vue'
import type { SSModalPlacement } from './SSModal.types'

// Class strings must stay complete literals so the consumer's Tailwind scan finds them.
const placementClasses: Record<SSModalPlacement, string> = {
  top: 'modal-top',
  middle: 'modal-middle',
  bottom: 'modal-bottom',
}

const props = withDefaults(
  defineProps<{
    modelValue?: boolean
    closeOnBackdrop?: boolean
    placement?: SSModalPlacement
  }>(),
  { closeOnBackdrop: true },
)

const emit = defineEmits<{ 'update:modelValue': [open: boolean]; close: [] }>()

const slots = useSlots()
// Without a title slot the dialog has no accessible name; pass `aria-label` as an attribute.
const titleId = `${useId()}-title`
const dialog = ref<HTMLDialogElement>()

// showModal() is what gives Escape, the focus trap and focus return to the trigger.
// If the trigger has left the DOM, the browser falls back to the document body.
function open() {
  if (!dialog.value || dialog.value.open) return
  dialog.value.showModal()
  if (props.modelValue !== true) emit('update:modelValue', true)
}

function close() {
  if (dialog.value?.open) dialog.value.close()
}

// Fires for every close path: close(), Escape, a method=dialog form, backdrop click. Also echoes
// `update:modelValue(false)` when the parent initiated the close; harmless for v-model.
function onClose() {
  emit('update:modelValue', false)
  emit('close')
}

// A drag that starts inside the box and ends on the backdrop still fires `click` on the dialog,
// so require the press to have started on the backdrop too.
let pressedOnBackdrop = false

function onMouseDown(event: MouseEvent) {
  pressedOnBackdrop = event.target === dialog.value
}

function onClick(event: MouseEvent) {
  if (props.closeOnBackdrop && pressedOnBackdrop && event.target === dialog.value) close()
  pressedOnBackdrop = false
}

// Open state is synced after mount only, so server render never touches the dialog API.
onMounted(() => {
  if (props.modelValue) open()
})
watch(
  () => props.modelValue,
  (value) => (value ? open() : close()),
)

defineExpose({ open, close })
</script>

<template>
  <dialog
    ref="dialog"
    :class="['modal', placement && placementClasses[placement]]"
    :aria-labelledby="slots.title ? titleId : undefined"
    @close="onClose"
    @mousedown="onMouseDown"
    @click="onClick"
  >
    <div class="modal-box">
      <h3 v-if="slots.title" :id="titleId" class="text-lg font-bold"><slot name="title" /></h3>
      <slot />
      <div v-if="slots.actions" class="modal-action"><slot name="actions" /></div>
    </div>
  </dialog>
</template>
