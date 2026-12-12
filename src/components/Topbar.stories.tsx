import type { Meta, StoryObj } from '@storybook/react'
import { Button } from './Button'
import { Counter } from './Counter'
import { Topbar } from './Topbar'

const meta: Meta<typeof Topbar> = { title: 'Composants/Topbar', component: Topbar, parameters: { layout: 'fullscreen' } }
export default meta
type Story = StoryObj<typeof Topbar>

export const Empty: Story = {}
export const Viewer: Story = {
  args: { center: <Counter current={7} total={42} />, right: <Button size="sm" variant="ghost">Sélection</Button> },
}
