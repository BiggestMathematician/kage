import type { Meta, StoryObj } from '@storybook/react'
import { fn } from '@storybook/test'
import { HelpButton } from './HelpButton'

const meta: Meta<typeof HelpButton> = { title: 'Composants/HelpButton', component: HelpButton, args: { label: 'Comment ça marche', onClick: fn() } }
export default meta

export const Default: StoryObj<typeof HelpButton> = {}
