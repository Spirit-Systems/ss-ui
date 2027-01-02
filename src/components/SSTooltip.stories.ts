import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import SSTooltip from './SSTooltip.vue'
import SSTooltipContent from './SSTooltipContent.vue'
import SSTooltipTrigger from './SSTooltipTrigger.vue'

const components = { SSTooltip, SSTooltipTrigger, SSTooltipContent }

const meta = {
  title: 'Components/SSTooltip',
  component: SSTooltip,
  render: (args) => ({
    components,
    setup: () => ({ open: ref(args.open ?? false) }),
    template: `
      <main class="flex min-h-40 items-center justify-center p-16">
        <SSTooltip v-model:open="open">
          <SSTooltipTrigger>Save</SSTooltipTrigger>
          <SSTooltipContent>Saves your draft</SSTooltipContent>
        </SSTooltip>
      </main>`,
  }),
} satisfies Meta<typeof SSTooltip>
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Open: Story = { args: { open: true } }

export const Variant: Story = {
  render: () => ({
    components,
    template: `
      <main class="flex min-h-40 items-center justify-center p-16">
        <SSTooltip :open="true">
          <SSTooltipTrigger ghost>Delete</SSTooltipTrigger>
          <SSTooltipContent side="bottom" variant="error">This cannot be undone</SSTooltipContent>
        </SSTooltip>
      </main>`,
  }),
}
