import type { Meta, StoryObj } from '@storybook/react'
import { Counter } from './Counter'

const meta: Meta<typeof Counter> = { title: 'Composants/Counter', component: Counter, args: { current: 7, total: 42 } }
export default meta

export const Default: StoryObj<typeof Counter> = {}
export const Large: StoryObj<typeof Counter> = { args: { current: 3, total: 1250 } }
