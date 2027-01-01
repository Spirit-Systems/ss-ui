import type { Meta, StoryObj } from '@storybook/vue3-vite'
import SSBadge from './SSBadge.vue'

const meta = {
  title: 'Components/SSBadge',
  component: SSBadge,
  args: { variant: 'primary' },
  render: (args) => ({
    components: { SSBadge },
    setup: () => ({ args }),
    template: '<SSBadge v-bind="args">Badge</SSBadge>',
  }),
} satisfies Meta<typeof SSBadge>
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Outline: Story = { args: { outline: true } }
export const Ghost: Story = { args: { variant: undefined, ghost: true } }
export const Neutral: Story = { args: { variant: 'neutral' } }
export const Secondary: Story = { args: { variant: 'secondary' } }
export const Accent: Story = { args: { variant: 'accent' } }
export const Info: Story = { args: { variant: 'info' } }
export const Success: Story = { args: { variant: 'success' } }
export const Warning: Story = { args: { variant: 'warning' } }
export const ErrorState: Story = { args: { variant: 'error' } }
export const ExtraSmall: Story = { args: { size: 'xs' } }
export const Small: Story = { args: { size: 'sm' } }
export const Medium: Story = { args: { size: 'md' } }
export const Large: Story = { args: { size: 'lg' } }
export const ExtraLarge: Story = { args: { size: 'xl' } }
