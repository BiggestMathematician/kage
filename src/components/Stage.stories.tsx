import type { Meta, StoryObj } from '@storybook/react'
import { sample } from '../lib/sample'
import { Fit } from './Fit'
import { Stage } from './Stage'

const meta: Meta<typeof Stage> = {
  title: 'Composants/Stage',
  component: Stage,
  parameters: { layout: 'fullscreen' },
  decorators: [(S) => <div style={{ display: 'flex', height: '100vh', padding: 24 }}><S /></div>],
  args: { children: <Fit w={960} h={640}>{(size) => <img src={sample} alt="" style={size} />}</Fit> },
}
export default meta
type Story = StoryObj<typeof Stage>

export const Default: Story = {}
export const Checker: Story = { args: { checker: true, children: null } }
