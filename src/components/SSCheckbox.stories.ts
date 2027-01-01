import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import SSCheckbox from './SSCheckbox.vue'
import SSFormField from './SSFormField.vue'

const meta = {
  title: 'Components/SSCheckbox',
  component: SSCheckbox,
  args: { variant: 'primary' },
  render: (args) => ({
    components: { SSCheckbox },
    setup: () => ({ args, value: ref(false) }),
    template: '<SSCheckbox v-bind="args" v-model="value" aria-label="Example checkbox" />',
  }),
} satisfies Meta<typeof SSCheckbox>
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Small: Story = { args: { size: 'sm' } }
export const Large: Story = { args: { size: 'lg' } }
export const Disabled: Story = {
  render: (args) => ({
    components: { SSCheckbox },
    setup: () => ({ args }),
    template: '<SSCheckbox v-bind="args" aria-label="Disabled checkbox" disabled />',
  }),
}
export const InFormField: Story = {
  render: (args) => ({
    components: { SSCheckbox, SSFormField },
    setup: () => ({ args, value: ref(false) }),
    template: `
      <SSFormField label="Accept terms" hint="Required to continue" error="You must accept the terms" v-slot="field">
        <SSCheckbox v-bind="field" v-model="value" />
      </SSFormField>`,
  }),
}
