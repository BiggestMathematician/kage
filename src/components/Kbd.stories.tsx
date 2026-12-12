import type { Meta, StoryObj } from '@storybook/react'
import { Kbd } from './Kbd'

const meta: Meta<typeof Kbd> = { title: 'Composants/Kbd', component: Kbd }
export default meta

export const Arrow: StoryObj<typeof Kbd> = { args: { children: '→' } }
export const Letter: StoryObj<typeof Kbd> = { args: { children: 'R' } }
