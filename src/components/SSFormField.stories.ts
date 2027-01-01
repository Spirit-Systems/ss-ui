import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import SSFormField from './SSFormField.vue'
import SSInput from './SSInput.vue'
import SSTextarea from './SSTextarea.vue'

const meta = {
  title: 'Components/SSFormField',
  component: SSFormField,
  args: { label: 'Email' },
  render: (args) => ({
    components: { SSFormField, SSInput },
    setup: () => ({ args, value: ref('') }),
    template: `
      <SSFormField v-bind="args" v-slot="field">
        <SSInput v-bind="field" v-model="value" type="email" />
      </SSFormField>`,
  }),
} satisfies Meta<typeof SSFormField>
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithHint: Story = { args: { hint: 'Use your work address' } }
export const WithError: Story = { args: { error: 'Email is required' } }
export const HintAndError: Story = {
  args: { hint: 'Use your work address', error: 'Email is required' },
}
export const Disabled: Story = {
  args: { hint: 'Locked by an admin' },
  render: (args) => ({
    components: { SSFormField, SSInput },
    setup: () => ({ args }),
    template: `
      <SSFormField v-bind="args" v-slot="field">
        <SSInput v-bind="field" disabled />
      </SSFormField>`,
  }),
}
export const TextareaField: Story = {
  args: { label: 'Notes', hint: 'Markdown is supported' },
  render: (args) => ({
    components: { SSFormField, SSTextarea },
    setup: () => ({ args, value: ref('') }),
    template: `
      <SSFormField v-bind="args" v-slot="field">
        <SSTextarea v-bind="field" v-model="value" />
      </SSFormField>`,
  }),
}
