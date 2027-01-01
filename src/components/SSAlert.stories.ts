import type { Meta, StoryObj } from '@storybook/vue3-vite'
import SSAlert from './SSAlert.vue'

const meta = {
  title: 'Components/SSAlert',
  component: SSAlert,
  args: { variant: 'info' },
  render: (args) => ({
    components: { SSAlert },
    setup: () => ({ args }),
    template: '<SSAlert v-bind="args">Something happened.</SSAlert>',
  }),
} satisfies Meta<typeof SSAlert>
export default meta

type Story = StoryObj<typeof meta>

export const Info: Story = {}
export const Success: Story = { args: { variant: 'success' } }
export const Warning: Story = { args: { variant: 'warning' } }
export const ErrorState: Story = { args: { variant: 'error' } }
