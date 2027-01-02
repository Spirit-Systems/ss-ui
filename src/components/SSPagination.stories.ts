import type { Meta, StoryObj } from '@storybook/vue3-vite'
import SSPagination from './SSPagination.vue'

const meta = {
  title: 'Components/SSPagination',
  component: SSPagination,
  args: { page: 1, totalPages: 10, pageHref: (page: number) => `?page=${page}` },
} satisfies Meta<typeof SSPagination>
export default meta

type Story = StoryObj<typeof meta>

export const FirstPage: Story = {}
export const MiddlePage: Story = { args: { page: 5 } }
export const LastPage: Story = { args: { page: 10 } }
export const FewPages: Story = { args: { totalPages: 3 } }
export const Small: Story = { args: { page: 5, size: 'sm' } }
