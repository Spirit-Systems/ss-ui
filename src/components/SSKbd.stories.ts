import type { Meta, StoryObj } from '@storybook/vue3-vite'
import SSKbd from './SSKbd.vue'

const meta = {
  title: 'Components/SSKbd',
  component: SSKbd,
  render: (args) => ({
    components: { SSKbd },
    setup: () => ({ args }),
    template: '<SSKbd v-bind="args">Ctrl</SSKbd>',
  }),
} satisfies Meta<typeof SSKbd>
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const ExtraSmall: Story = { args: { size: 'xs' } }
export const Small: Story = { args: { size: 'sm' } }
export const Medium: Story = { args: { size: 'md' } }
export const Large: Story = { args: { size: 'lg' } }
export const ExtraLarge: Story = { args: { size: 'xl' } }
export const Combination: Story = {
  render: (args) => ({
    components: { SSKbd },
    setup: () => ({ args }),
    template: '<span><SSKbd v-bind="args">Ctrl</SSKbd> + <SSKbd v-bind="args">K</SSKbd></span>',
  }),
}
