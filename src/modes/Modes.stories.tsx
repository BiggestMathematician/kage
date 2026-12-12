import type { Meta, StoryObj } from '@storybook/react'
import { useState, type ReactNode } from 'react'
import { Intensity } from '../components/Intensity'
import { Stage } from '../components/Stage'
import { useImage } from '../lib/image'
import { sample } from '../lib/sample'
import { BlurView } from './BlurView'
import { CaricatureView } from './CaricatureView'
import { MaskView } from './MaskView'

function Demo({ kind }: { kind: 'blur' | 'mask' | 'caricature' }) {
  const img = useImage(sample)
  const [amount, setAmount] = useState(200)
  const [reveal, setReveal] = useState(false)
  if (!img) return null
  const views: Record<string, ReactNode> = {
    blur: <BlurView img={img} amount={amount} />,
    caricature: <CaricatureView img={img} amount={amount} />,
    mask: <MaskView img={img} reveal={reveal} fill={{ color: '#151517', erase: false }} zones={[[[0.36, 0.34], [0.52, 0.34], [0.54, 0.6], [0.5, 0.86], [0.37, 0.86], [0.35, 0.6]]]} />,
  }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24, height: '100vh', padding: 24 }}>
      <div style={{ display: 'flex', width: '100%', flex: 1 }}><Stage>{views[kind]}</Stage></div>
      {kind === 'mask'
        ? <button className="cap" onClick={() => setReveal(!reveal)}>{reveal ? 'Masquer' : 'Révéler'}</button>
        : <Intensity label={kind === 'blur' ? 'Flou' : 'Caricature'} value={amount} onChange={setAmount} />}
    </div>
  )
}

const meta: Meta<typeof Demo> = {
  title: 'Modes/Rendu',
  component: Demo,
  parameters: { layout: 'fullscreen' },
  argTypes: { kind: { control: 'inline-radio', options: ['blur', 'mask', 'caricature'] } },
}
export default meta
type Story = StoryObj<typeof Demo>

export const Flou: Story = { args: { kind: 'blur' } }
export const ZoneMystere: Story = { args: { kind: 'mask' } }
export const Caricature: Story = { args: { kind: 'caricature' } }
