import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { Checkbox } from './Checkbox'

const meta: Meta<typeof Checkbox> = {
  title: 'Composants/Checkbox',
  component: Checkbox,
  args: { label: 'Ne plus afficher ce message', checked: false },
  render: (args) => {
    const [v, setV] = useState(args.checked)
    return <Checkbox {...args} checked={v} onChange={setV} />
  },
}
export default meta
type Story = StoryObj<typeof Checkbox>

export const Unchecked: Story = {}
export const Checked: Story = { args: { checked: true } }
