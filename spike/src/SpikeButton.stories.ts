import type { Meta, StoryObj } from '@storybook/vue3-vite'
import SpikeButton from './SpikeButton.vue'

const meta = { title: 'Spike/SpikeButton', component: SpikeButton } satisfies Meta<typeof SpikeButton>
export default meta

export const Default: StoryObj<typeof meta> = {}
