import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import SSInput from './SSInput.vue'

const meta = {
  title: 'Components/SSInput',
  component: SSInput,
  args: { variant: 'primary' },
  render: (args) => ({
    components: { SSInput },
    setup: () => ({ args, value: ref('') }),
    template:
      '<SSInput v-bind="args" v-model="value" aria-label="Example input" placeholder="Type here" />',
  }),
} satisfies Meta<typeof SSInput>
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Small: Story = { args: { size: 'sm' } }
export const Large: Story = { args: { size: 'lg' } }
export const Disabled: Story = {
  render: (args) => ({
    components: { SSInput },
    setup: () => ({ args }),
    template:
      '<SSInput v-bind="args" aria-label="Disabled input" disabled placeholder="Disabled" />',
  }),
}
