import type { Meta, StoryObj } from '@storybook/react'
import { fn } from '@storybook/test'
import { Dropzone } from './Dropzone'

const meta: Meta<typeof Dropzone> = {
  title: 'Composants/Dropzone',
  component: Dropzone,
  decorators: [(S) => <div style={{ width: 560 }}><S /></div>],
  args: { onFiles: fn() },
}
export default meta

export const Default: StoryObj<typeof Dropzone> = {}
