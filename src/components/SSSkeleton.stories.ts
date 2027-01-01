import type { Meta, StoryObj } from '@storybook/vue3-vite'
import SSSkeleton from './SSSkeleton.vue'

const meta = {
  title: 'Components/SSSkeleton',
  component: SSSkeleton,
  args: { class: 'h-32 w-64' },
} satisfies Meta<typeof SSSkeleton>
export default meta

type Story = StoryObj<typeof meta>

export const Block: Story = {}
export const Line: Story = { args: { class: 'h-4 w-48' } }
export const Circle: Story = { args: { class: 'h-16 w-16 shrink-0 rounded-full' } }
