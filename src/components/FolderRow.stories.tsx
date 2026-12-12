import type { Meta, StoryObj } from '@storybook/react'
import { fn } from '@storybook/test'
import { FolderRow } from './FolderRow'

const meta: Meta<typeof FolderRow> = {
  title: 'Composants/FolderRow',
  component: FolderRow,
  decorators: [(S) => <div style={{ width: 640 }}><S /></div>],
  args: { name: 'Vacances 2026', meta: '31 images · 84 Mo · 2 sessions', onStart: fn(), onDelete: fn() },
}
export default meta

export const Default: StoryObj<typeof FolderRow> = {}
