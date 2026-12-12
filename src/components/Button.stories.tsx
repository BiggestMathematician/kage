import type { Meta, StoryObj } from '@storybook/react'
import { Button, ButtonLink } from './Button'

const meta: Meta<typeof Button> = {
  title: 'Composants/Button',
  component: Button,
  args: { children: 'Valider' },
}
export default meta
type Story = StoryObj<typeof Button>

export const Line: Story = {}
export const Solid: Story = { args: { variant: 'solid', children: 'Lancer' } }
export const Ghost: Story = { args: { variant: 'ghost', children: 'Retour' } }
export const Small: Story = { args: { size: 'sm', children: '−25%' } }
export const Disabled: Story = { args: { variant: 'solid', disabled: true, children: 'Lancer' } }
export const Link: Story = { render: () => <ButtonLink href="#" target="_blank">Nouvel onglet</ButtonLink> }
