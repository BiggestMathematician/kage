import type { Meta, StoryObj } from '@storybook/react'
import { sample } from '../lib/sample'
import { Thumb } from './Thumb'

const meta: Meta<typeof Thumb> = {
  title: 'Composants/Thumb',
  component: Thumb,
  decorators: [(S) => <div style={{ width: 140 }}><S /></div>],
  args: { src: sample, index: 3 },
}
export default meta
type Story = StoryObj<typeof Thumb>

export const Selected: Story = {}
export const Deselected: Story = { args: { selected: false } }
export const Active: Story = { args: { active: true, status: 'ready' } }
export const ToOutline: Story = { args: { status: 'todo' } }
export const Broken: Story = { args: { broken: true, selected: false } }
