import type { Meta, StoryObj } from '@storybook/react'
import { fn } from '@storybook/test'
import { SessionCard } from './SessionCard'

const meta: Meta<typeof SessionCard> = {
  title: 'Composants/SessionCard',
  component: SessionCard,
  decorators: [(S) => <div style={{ width: 640 }}><S /></div>],
  args: { folder: 'Vacances 2026', meta: '24 images gardées sur 31 · Zone mystère · 9 détourées', onResume: fn(), onClose: fn() },
}
export default meta

export const Default: StoryObj<typeof SessionCard> = {}
