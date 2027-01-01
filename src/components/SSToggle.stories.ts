import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import SSFormField from './SSFormField.vue'
import SSToggle from './SSToggle.vue'

const meta = {
  title: 'Components/SSToggle',
  component: SSToggle,
  args: { variant: 'primary' },
  render: (args) => ({
    components: { SSToggle },
    setup: () => ({ args, value: ref(false) }),
    template: '<SSToggle v-bind="args" v-model="value" aria-label="Example toggle" />',
  }),
} satisfies Meta<typeof SSToggle>
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Small: Story = { args: { size: 'sm' } }
export const Large: Story = { args: { size: 'lg' } }
export const Disabled: Story = {
  render: (args) => ({
    components: { SSToggle },
    setup: () => ({ args }),
    template: '<SSToggle v-bind="args" aria-label="Disabled toggle" disabled />',
  }),
}
export const InFormField: Story = {
  render: (args) => ({
    components: { SSToggle, SSFormField },
    setup: () => ({ args, value: ref(false) }),
    template: `
      <SSFormField label="Email notifications" hint="Sent once a day" v-slot="field">
        <SSToggle v-bind="field" v-model="value" />
      </SSFormField>`,
  }),
}
