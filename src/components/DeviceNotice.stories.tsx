import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { Button } from './Button'
import { DeviceNotice } from './DeviceNotice'

const meta: Meta<typeof DeviceNotice> = {
  title: 'Composants/DeviceNotice',
  component: DeviceNotice,
  render: () => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setOpen(true)}>Ouvrir</Button>
        <DeviceNotice open={open} onClose={() => setOpen(false)} />
      </>
    )
  },
}
export default meta

export const Default: StoryObj<typeof DeviceNotice> = {}
