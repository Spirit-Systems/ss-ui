import type { Meta, StoryObj } from '@storybook/vue3-vite'
import SSLoading from './SSLoading.vue'

const meta = {
  title: 'Components/SSLoading',
  component: SSLoading,
} satisfies Meta<typeof SSLoading>
export default meta

type Story = StoryObj<typeof meta>

export const Spinner: Story = {}
export const Dots: Story = { args: { type: 'dots' } }
export const Ring: Story = { args: { type: 'ring' } }
export const Ball: Story = { args: { type: 'ball' } }
export const Bars: Story = { args: { type: 'bars' } }
export const InfinityLoop: Story = { args: { type: 'infinity' } }
export const Large: Story = { args: { size: 'lg' } }
