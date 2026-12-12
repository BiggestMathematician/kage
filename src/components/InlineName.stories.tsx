import type { Meta, StoryObj } from '@storybook/react'
import { fn } from '@storybook/test'
import { InlineName } from './InlineName'

const meta: Meta<typeof InlineName> = {
  title: 'Composants/InlineName',
  component: InlineName,
  args: { value: 'Quiz du vendredi', placeholder: 'Vacances 2026', onChange: fn() },
}
export default meta
type Story = StoryObj<typeof InlineName>

export const Named: Story = {}
export const Unnamed: Story = { args: { value: '' } }
