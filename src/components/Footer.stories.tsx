import type { Meta, StoryObj } from '@storybook/react'
import { AUTHOR } from '../contributors'
import { Footer } from './Footer'

const meta: Meta<typeof Footer> = {
  title: 'Composants/Footer',
  component: Footer,
  decorators: [(S) => <div style={{ width: 880 }}><S /></div>],
  args: { author: AUTHOR, contributors: [], links: [{ label: 'Code source', href: '#' }, { label: 'Composants', href: '#' }] },
}
export default meta
type Story = StoryObj<typeof Footer>

export const Default: Story = {}
export const WithContributors: Story = {
  args: { contributors: [{ name: 'alice', url: 'https://github.com/alice' }, { name: 'bob', url: 'https://github.com/bob' }] },
}
