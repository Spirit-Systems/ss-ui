import type { Meta, StoryObj } from '@storybook/vue3-vite'
import SSButton from './SSButton.vue'
import type { SSToastVariant } from './SSToast.types'
import SSToastRegion from './SSToastRegion.vue'
import { ssToast } from './toastStore'

const meta = {
  title: 'Components/SSToast',
  component: SSToastRegion,
} satisfies Meta<typeof SSToastRegion>
export default meta

type Story = StoryObj<typeof meta>

const story = (variants: SSToastVariant[]): Story => ({
  render: () => ({
    components: { SSToastRegion, SSButton },
    setup: () => ({
      show: () => {
        for (const variant of variants) ssToast(`This is a ${variant} toast.`, { variant })
      },
    }),
    template: `
      <SSButton @click="show">Show toast</SSButton>
      <SSToastRegion />`,
  }),
})

export const Info: Story = story(['info'])
export const Success: Story = story(['success'])
export const Warning: Story = story(['warning'])
export const ErrorState: Story = story(['error'])
export const Stacked: Story = story(['info', 'success', 'warning', 'error'])
