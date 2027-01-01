import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import SSTextarea from './SSTextarea.vue'

const meta = {
  title: 'Components/SSTextarea',
  component: SSTextarea,
  args: { variant: 'primary' },
  render: (args) => ({
    components: { SSTextarea },
    setup: () => ({ args, value: ref('') }),
    template:
      '<SSTextarea v-bind="args" v-model="value" aria-label="Example textarea" placeholder="Type here" />',
  }),
} satisfies Meta<typeof SSTextarea>
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Small: Story = { args: { size: 'sm' } }
export const Large: Story = { args: { size: 'lg' } }
export const Disabled: Story = {
  render: (args) => ({
    components: { SSTextarea },
    setup: () => ({ args }),
    template:
      '<SSTextarea v-bind="args" aria-label="Disabled textarea" disabled placeholder="Disabled" />',
  }),
}
