import type { Meta, StoryObj } from '@storybook/vue3-vite'
import SSTable from './SSTable.vue'

const meta = {
  title: 'Components/SSTable',
  component: SSTable,
  render: (args) => ({
    components: { SSTable },
    setup: () => ({ args }),
    template: `<SSTable v-bind="args">
      <template #caption>Team members</template>
      <template #header><tr><th>Name</th><th>Role</th><th>Location</th></tr></template>
      <tr><th scope="row">Ada</th><td>Engineer</td><td>London</td></tr>
      <tr><th scope="row">Grace</th><td>Admiral</td><td>New York</td></tr>
    </SSTable>`,
  }),
} satisfies Meta<typeof SSTable>
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Zebra: Story = { args: { zebra: true } }
export const Compact: Story = { args: { size: 'xs' } }
export const Pinned: Story = { args: { pinRows: true, pinCols: true } }
export const Empty: Story = {
  render: (args) => ({
    components: { SSTable },
    setup: () => ({ args }),
    template: `<SSTable v-bind="args">
      <template #caption>Team members</template>
      <template #header><tr><th>Name</th><th>Role</th></tr></template>
      <tr><td colspan="2">No results</td></tr>
    </SSTable>`,
  }),
}
