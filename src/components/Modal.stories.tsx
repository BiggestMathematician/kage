import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { Button } from './Button'
import { Modal } from './Modal'

const meta: Meta<typeof Modal> = {
  title: 'Composants/Modal',
  component: Modal,
  render: (args) => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setOpen(true)}>Ouvrir</Button>
        <Modal {...args} open={open} onClose={() => setOpen(false)} />
      </>
    )
  },
}
export default meta
type Story = StoryObj<typeof Modal>

export const Confirm: Story = {
  args: {
    title: 'Fermer la session ?',
    children: <p>La sélection et les zones de « Vacances » seront effacées de ce navigateur.</p>,
    actions: <><Button variant="ghost">Garder</Button><Button variant="solid">Fermer la session</Button></>,
  },
}
export const Info: Story = { args: { kicker: 'Mode 01', title: 'Flou', children: <p>Chaque image arrive très floue.</p> } }
