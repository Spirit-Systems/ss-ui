import type { Meta, StoryObj } from '@storybook/vue3-vite'
import SSCard from './SSCard.vue'

const meta = {
  title: 'Components/SSCard',
  component: SSCard,
  render: (args) => ({
    components: { SSCard },
    setup: () => ({ args }),
    template: `<SSCard v-bind="args" class="w-80 bg-base-100 shadow-sm">
      <template #header>Card title</template>
      <p>Card body content.</p>
      <template #actions><button class="btn btn-primary">Action</button></template>
    </SSCard>`,
  }),
} satisfies Meta<typeof SSCard>
export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const ExtraSmall: Story = { args: { size: 'xs' } }
export const Compact: Story = { args: { size: 'sm' } }
export const Medium: Story = { args: { size: 'md' } }
export const Large: Story = { args: { size: 'lg' } }
export const ExtraLarge: Story = { args: { size: 'xl' } }
export const BodyOnly: Story = {
  render: (args) => ({
    components: { SSCard },
    setup: () => ({ args }),
    template:
      '<SSCard v-bind="args" class="w-80 bg-base-100 shadow-sm"><p>Just a body.</p></SSCard>',
  }),
}
export const WithFigure: Story = {
  render: (args) => ({
    components: { SSCard },
    setup: () => ({ args }),
    template: `<SSCard v-bind="args" class="w-80 bg-base-100 shadow-sm">
      <template #figure><div class="h-32 w-full bg-base-300" role="img" aria-label="Placeholder image" /></template>
      <template #header>With media</template>
      <p>Body below the figure.</p>
    </SSCard>`,
  }),
}
