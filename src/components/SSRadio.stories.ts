import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import SSRadio from './SSRadio.vue'

const meta = {
  title: 'Components/SSRadio',
  component: SSRadio,
  args: { variant: 'primary' },
  render: (args) => ({
    components: { SSRadio },
    setup: () => ({ args, value: ref('a') }),
    template: `
      <div role="radiogroup" aria-label="Example options" class="flex gap-4">
        <SSRadio v-bind="args" v-model="value" name="example" value="a" aria-label="Option A" />
        <SSRadio v-bind="args" v-model="value" name="example" value="b" aria-label="Option B" />
      </div>`,
  }),
} satisfies Meta<typeof SSRadio>
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Small: Story = { args: { size: 'sm' } }
export const Large: Story = { args: { size: 'lg' } }
export const Disabled: Story = {
  render: (args) => ({
    components: { SSRadio },
    setup: () => ({ args }),
    template: '<SSRadio v-bind="args" name="off" value="a" aria-label="Disabled radio" disabled />',
  }),
}
