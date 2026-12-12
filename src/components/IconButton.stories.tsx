import type { Meta, StoryObj } from '@storybook/react'
import { IconButton } from './IconButton'

const meta: Meta<typeof IconButton> = { title: 'Composants/IconButton', component: IconButton }
export default meta
type Story = StoryObj<typeof IconButton>

export const Prev: Story = { args: { dir: 'prev' } }
export const Next: Story = { args: { dir: 'next' } }
export const Disabled: Story = { args: { dir: 'next', disabled: true } }
