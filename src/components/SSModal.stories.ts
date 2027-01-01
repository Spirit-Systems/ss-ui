import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import SSButton from './SSButton.vue'
import SSModal from './SSModal.vue'

const meta = {
  title: 'Components/SSModal',
  component: SSModal,
  args: { closeOnBackdrop: true },
  render: (args) => ({
    components: { SSModal, SSButton },
    setup: () => ({ args, open: ref(false) }),
    template: `
      <SSButton @click="open = true">Open modal</SSButton>
      <SSModal v-bind="args" v-model="open">
        <template #title>Confirm action</template>
        <p>This is the modal body.</p>
        <template #actions><SSButton @click="open = false">Close</SSButton></template>
      </SSModal>`,
  }),
} satisfies Meta<typeof SSModal>
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Bottom: Story = { args: { placement: 'bottom' } }
export const BackdropLocked: Story = { args: { closeOnBackdrop: false } }
