import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import SSPopover from './SSPopover.vue'
import SSPopoverContent from './SSPopoverContent.vue'
import SSPopoverTrigger from './SSPopoverTrigger.vue'

const components = { SSPopover, SSPopoverTrigger, SSPopoverContent }

const meta = {
  title: 'Components/SSPopover',
  component: SSPopover,
  render: (args) => ({
    components,
    setup: () => ({ open: ref(args.open ?? false) }),
    template: `
      <main class="flex min-h-64 items-start justify-center p-16">
        <SSPopover v-model:open="open">
          <SSPopoverTrigger>Details</SSPopoverTrigger>
          <SSPopoverContent>
            <p class="mb-2">Your plan renews on 1 March.</p>
            <a class="link" href="#billing">Manage billing</a>
          </SSPopoverContent>
        </SSPopover>
      </main>`,
  }),
} satisfies Meta<typeof SSPopover>
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Open: Story = { args: { open: true } }

export const Placement: Story = {
  render: () => ({
    components,
    template: `
      <main class="flex min-h-64 items-center justify-center p-16">
        <SSPopover :open="true">
          <SSPopoverTrigger variant="primary">Right, end</SSPopoverTrigger>
          <SSPopoverContent side="right" align="end">
            Placed to the right.
          </SSPopoverContent>
        </SSPopover>
      </main>`,
  }),
}
