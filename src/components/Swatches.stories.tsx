import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { Swatches } from './Swatches'

const meta: Meta<typeof Swatches> = {
  title: 'Composants/Swatches',
  component: Swatches,
  args: { colors: ['#151517', '#ece9e1', '#c8392b', '#3e5a6b'], value: '#151517' },
  render: (args) => {
    const [v, setV] = useState(args.value)
    return <Swatches {...args} value={v} onChange={setV} />
  },
}
export default meta

export const Default: StoryObj<typeof Swatches> = {}
