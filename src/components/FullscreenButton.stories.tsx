import type { Meta, StoryObj } from '@storybook/react'
import { fn } from '@storybook/test'
import { FullscreenButton } from './FullscreenButton'

const meta: Meta<typeof FullscreenButton> = { title: 'Composants/FullscreenButton', component: FullscreenButton, args: { on: false, onClick: fn() } }
export default meta
type Story = StoryObj<typeof FullscreenButton>

export const Off: Story = {}
export const On: Story = { args: { on: true } }
