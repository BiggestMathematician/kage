import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { Segmented } from './Segmented'

const meta: Meta<typeof Segmented<string>> = {
  title: 'Composants/Segmented',
  component: Segmented,
  render: (args) => {
    const [v, setV] = useState(args.value)
    return <Segmented {...args} value={v} onChange={setV} />
  },
}
export default meta

export const Outil: StoryObj<typeof Segmented<string>> = {
  args: { label: 'Outil', value: 'lasso', options: [{ value: 'lasso', label: 'Lasso' }, { value: 'poly', label: 'Polygone' }] },
}
export const Action: StoryObj<typeof Segmented<string>> = {
  args: { label: 'Action', value: 'fill', options: [{ value: 'fill', label: 'Remplir' }, { value: 'erase', label: 'Gommer' }] },
}
