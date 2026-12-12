import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { Button } from '../components/Button'
import { ModeGuide } from './ModeGuide'
import type { Mode } from './modes'

const meta: Meta<{ mode: Mode }> = {
  title: 'Modes/Guide',
  argTypes: { mode: { control: 'inline-radio', options: ['blur', 'mask', 'caricature', 'zoom'] } },
  render: ({ mode }) => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setOpen(true)}>Ouvrir le guide</Button>
        <ModeGuide mode={open ? mode : null} onClose={() => setOpen(false)} />
      </>
    )
  },
}
export default meta
type Story = StoryObj<{ mode: Mode }>

export const Flou: Story = { args: { mode: 'blur' } }
export const ZoneMystere: Story = { args: { mode: 'mask' } }
export const Caricature: Story = { args: { mode: 'caricature' } }
export const Zoom: Story = { args: { mode: 'zoom' } }
