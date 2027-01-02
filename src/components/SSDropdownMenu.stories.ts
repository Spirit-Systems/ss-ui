import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import SSDropdownMenu from './SSDropdownMenu.vue'
import SSDropdownMenuContent from './SSDropdownMenuContent.vue'
import SSDropdownMenuItem from './SSDropdownMenuItem.vue'
import SSDropdownMenuTrigger from './SSDropdownMenuTrigger.vue'

const components = {
  SSDropdownMenu,
  SSDropdownMenuTrigger,
  SSDropdownMenuContent,
  SSDropdownMenuItem,
}

const meta = {
  title: 'Components/SSDropdownMenu',
  component: SSDropdownMenu,
  render: (args) => ({
    components,
    setup: () => ({ args, open: ref(args.open ?? false) }),
    template: `
      <main class="min-h-64">
        <SSDropdownMenu v-model:open="open">
          <SSDropdownMenuTrigger>Actions</SSDropdownMenuTrigger>
          <SSDropdownMenuContent class="w-52">
            <SSDropdownMenuItem>Edit</SSDropdownMenuItem>
            <SSDropdownMenuItem>Duplicate</SSDropdownMenuItem>
            <SSDropdownMenuItem>Delete</SSDropdownMenuItem>
          </SSDropdownMenuContent>
        </SSDropdownMenu>
      </main>`,
  }),
} satisfies Meta<typeof SSDropdownMenu>
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Open: Story = { args: { open: true } }

export const DisabledItem: Story = {
  args: { open: true },
  render: () => ({
    components,
    template: `
      <main class="min-h-64">
        <SSDropdownMenu :open="true">
          <SSDropdownMenuTrigger variant="primary">Actions</SSDropdownMenuTrigger>
          <SSDropdownMenuContent class="w-52">
            <SSDropdownMenuItem>Edit</SSDropdownMenuItem>
            <SSDropdownMenuItem disabled>Archive</SSDropdownMenuItem>
          </SSDropdownMenuContent>
        </SSDropdownMenu>
      </main>`,
  }),
}

export const LinkItems: Story = {
  args: { open: true },
  render: () => ({
    components,
    template: `
      <main class="min-h-64">
        <SSDropdownMenu :open="true">
          <SSDropdownMenuTrigger outline>Go to</SSDropdownMenuTrigger>
          <SSDropdownMenuContent class="w-52" size="sm">
            <SSDropdownMenuItem as="a" href="#profile">Profile</SSDropdownMenuItem>
            <SSDropdownMenuItem>
              <template #link="props"><a v-bind="props" href="#settings">Settings</a></template>
            </SSDropdownMenuItem>
            <SSDropdownMenuItem as="a" href="#billing" disabled>Billing</SSDropdownMenuItem>
          </SSDropdownMenuContent>
        </SSDropdownMenu>
      </main>`,
  }),
}
