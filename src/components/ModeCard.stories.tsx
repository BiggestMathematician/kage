import type { Meta, StoryObj } from '@storybook/react'
import { fn } from '@storybook/test'
import { ModeCard } from './ModeCard'

const meta: Meta<typeof ModeCard> = {
  title: 'Composants/ModeCard',
  component: ModeCard,
  decorators: [(S) => <div style={{ width: 300 }}><S /></div>],
  args: { index: 1, kanji: '霞', title: 'Flou', text: 'L’image arrive très floue. Tu enlèves le flou par paliers de 25 % ou au curseur.', onHelp: fn() },
}
export default meta
type Story = StoryObj<typeof ModeCard>

export const Default: Story = {}
export const Selected: Story = { args: { selected: true } }
