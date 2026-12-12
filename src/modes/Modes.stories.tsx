import type { Meta, StoryObj } from '@storybook/react'
import { useState, type ReactNode } from 'react'
import { Intensity } from '../components/Intensity'
import { Stage } from '../components/Stage'
import { useImage } from '../lib/image'
import { sample } from '../lib/sample'
import { BlurView } from './BlurView'
import { CaricatureView } from './CaricatureView'
import { MaskView } from './MaskView'
import { ZoomView } from './ZoomView'

function Demo({ kind }: { kind: 'blur' | 'mask' | 'caricature' | 'zoom' }) {
  const img = useImage(sample)
  const max = kind === 'zoom' ? 100 : 200
  const [amount, setAmount] = useState(max)
  const [reveal, setReveal] = useState(false)
  if (!img) return null
  const views: Record<string, ReactNode> = {
    blur: <BlurView img={img} amount={amount} />,
    caricature: <CaricatureView img={img} amount={amount} />,
    zoom: <ZoomView img={img} amount={amount} tile={3} />,
    mask: <MaskView img={img} reveal={reveal} fill={{ color: '#151517', erase: false }} zones={[[[0.36, 0.34], [0.52, 0.34], [0.54, 0.6], [0.5, 0.86], [0.37, 0.86], [0.35, 0.6]]]} />,
  }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24, height: '100vh', padding: 24 }}>
      <div style={{ display: 'flex', width: '100%', flex: 1 }}><Stage>{views[kind]}</Stage></div>
      {kind === 'mask'
        ? <button className="cap" onClick={() => setReveal(!reveal)}>{reveal ? 'Masquer' : 'Révéler'}</button>
        : <Intensity label={{ blur: 'Flou', caricature: 'Caricature', zoom: 'Zoom' }[kind]} value={amount} onChange={setAmount} max={max} />}
    </div>
  )
}

const meta: Meta<typeof Demo> = {
  title: 'Modes/Rendu',
  component: Demo,
  parameters: { layout: 'fullscreen' },
  argTypes: { kind: { control: 'inline-radio', options: ['blur', 'mask', 'caricature', 'zoom'] } },
}
export default meta
type Story = StoryObj<typeof Demo>

export const Flou: Story = { args: { kind: 'blur' } }
export const ZoneMystere: Story = { args: { kind: 'mask' } }
export const Caricature: Story = { args: { kind: 'caricature' } }
export const Zoom: Story = { args: { kind: 'zoom' } }
