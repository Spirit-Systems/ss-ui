import type { Meta, StoryObj } from '@storybook/vue3-vite'
import SSAccordion from './SSAccordion.vue'
import SSAccordionItem from './SSAccordionItem.vue'

const meta = {
  title: 'Components/SSAccordion',
  component: SSAccordion,
  args: { indicator: 'arrow' },
  render: (args) => ({
    components: { SSAccordion, SSAccordionItem },
    setup: () => ({ args }),
    template: `
      <SSAccordion v-bind="args">
        <SSAccordionItem title="First section">First content.</SSAccordionItem>
        <SSAccordionItem title="Second section">Second content.</SSAccordionItem>
        <SSAccordionItem title="Third section">Third content.</SSAccordionItem>
      </SSAccordion>`,
  }),
} satisfies Meta<typeof SSAccordion>
export default meta

type Story = StoryObj<typeof meta>

export const Arrow: Story = {}
export const Plus: Story = { args: { indicator: 'plus' } }
export const Exclusive: Story = { args: { exclusive: true } }
