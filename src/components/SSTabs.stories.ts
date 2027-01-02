import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import SSTab from './SSTab.vue'
import SSTabPanel from './SSTabPanel.vue'
import SSTabs from './SSTabs.vue'
import SSTabsList from './SSTabsList.vue'

const meta = {
  title: 'Components/SSTabs',
  component: SSTabs,
  args: { variant: 'border' },
  render: (args) => ({
    components: { SSTabs, SSTabsList, SSTab, SSTabPanel },
    setup: () => ({ args, model: ref('one') }),
    template: `
      <SSTabs v-model="model" v-bind="args">
        <SSTabsList aria-label="Example tabs">
          <SSTab value="one">One</SSTab>
          <SSTab value="two">Two</SSTab>
          <SSTab value="three">Three</SSTab>
        </SSTabsList>
        <SSTabPanel value="one" class="p-4">First panel</SSTabPanel>
        <SSTabPanel value="two" class="p-4">Second panel</SSTabPanel>
        <SSTabPanel value="three" class="p-4">Third panel</SSTabPanel>
      </SSTabs>`,
  }),
} satisfies Meta<typeof SSTabs>
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = { args: { variant: undefined } }
export const Box: Story = { args: { variant: 'box' } }
export const Border: Story = { args: { variant: 'border' } }
export const Lift: Story = { args: { variant: 'lift' } }
export const ExtraSmall: Story = { args: { size: 'xs' } }
export const Small: Story = { args: { size: 'sm' } }
export const Medium: Story = { args: { size: 'md' } }
export const Large: Story = { args: { size: 'lg' } }
export const ExtraLarge: Story = { args: { size: 'xl' } }
