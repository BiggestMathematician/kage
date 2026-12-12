import type { Preview } from '@storybook/react'
import '../src/styles/global.css'

const preview: Preview = {
  parameters: {
    layout: 'centered',
    controls: { expanded: true },
    options: { storySort: { order: ['Fondations', 'Composants', 'Modes'] } },
  },
}
export default preview
