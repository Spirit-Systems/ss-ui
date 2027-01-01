import type { Meta, StoryObj } from '@storybook/vue3-vite'
import SSButton from './SSButton.vue'

const meta = {
  title: 'Components/SSButton',
  component: SSButton,
  args: { variant: 'primary' },
  render: (args) => ({
    components: { SSButton },
    setup: () => ({ args }),
    template: '<SSButton v-bind="args">Button</SSButton>',
  }),
} satisfies Meta<typeof SSButton>
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Outline: Story = { args: { outline: true } }
export const Ghost: Story = { args: { ghost: true } }
export const Small: Story = { args: { size: 'sm' } }
export const AsLink: Story = {
  args: { as: 'a' },
  render: (args) => ({
    components: { SSButton },
    setup: () => ({ args }),
    template: '<SSButton v-bind="args" href="#">Link</SSButton>',
  }),
}
