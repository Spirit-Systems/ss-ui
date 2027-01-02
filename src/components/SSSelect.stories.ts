import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import SSFormField from './SSFormField.vue'
import SSSelect from './SSSelect.vue'
import type { SSSelectSize, SSSelectVariant } from './SSSelect.types'

const variants: SSSelectVariant[] = [
  'neutral',
  'primary',
  'secondary',
  'accent',
  'info',
  'success',
  'warning',
  'error',
]
const sizes: SSSelectSize[] = ['xs', 'sm', 'md', 'lg', 'xl']

const options = [
  { label: 'Apple', value: 'apple' },
  { label: 'Banana (sold out)', value: 'banana', disabled: true },
  { label: 'Cherry', value: 'cherry' },
]

const meta = {
  title: 'Components/SSSelect',
  component: SSSelect,
  args: { options, placeholder: 'Pick a fruit' },
  render: (args) => ({
    components: { SSFormField, SSSelect },
    setup: () => ({ args, value: ref() }),
    template: `
      <main class="min-h-64">
        <SSFormField label="Fruit" v-slot="field">
          <SSSelect v-bind="{ ...args, ...field }" v-model="value" />
        </SSFormField>
      </main>`,
  }),
} satisfies Meta<typeof SSSelect>
export default meta

type Story = StoryObj<typeof meta>

const inField = (field: Record<string, string>): Story['render'] => {
  return (args) => ({
    components: { SSFormField, SSSelect },
    setup: () => ({ args, field, value: ref() }),
    template: `
      <main class="min-h-64">
        <SSFormField v-bind="field" v-slot="control">
          <SSSelect v-bind="{ ...args, ...control }" v-model="value" />
        </SSFormField>
      </main>`,
  })
}

export const Default: Story = {}
export const WithHint: Story = { render: inField({ label: 'Fruit', hint: 'Choose one' }) }
export const WithError: Story = { render: inField({ label: 'Fruit', error: 'Choose a fruit' }) }
export const Disabled: Story = { args: { disabled: true } }
export const Required: Story = { args: { required: true } }

export const Variants: Story = {
  render: (args) => ({
    components: { SSSelect },
    setup: () => ({ args, variants }),
    template: `
      <main class="flex flex-col gap-2">
        <SSSelect v-for="variant in variants" :key="variant" v-bind="args" :variant="variant" :aria-label="variant" />
      </main>`,
  }),
}

export const Sizes: Story = {
  render: (args) => ({
    components: { SSSelect },
    setup: () => ({ args, sizes }),
    template: `
      <main class="flex flex-col gap-2">
        <SSSelect v-for="size in sizes" :key="size" v-bind="args" :size="size" :aria-label="size" />
      </main>`,
  }),
}
