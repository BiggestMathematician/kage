import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { Intensity } from './Intensity'

const meta: Meta<typeof Intensity> = {
  title: 'Composants/Intensity',
  component: Intensity,
  parameters: { layout: 'padded' },
  render: (args) => {
    const [v, setV] = useState(args.value)
    return <Intensity {...args} value={v} onChange={setV} />
  },
}
export default meta
type Story = StoryObj<typeof Intensity>

export const Flou: Story = { args: { label: 'Flou', value: 200 } }
export const Caricature: Story = { args: { label: 'Caricature', value: 125 } }
export const Zero: Story = { args: { label: 'Flou', value: 0 } }
