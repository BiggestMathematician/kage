import { useEffect, useState } from 'react'
import { Button } from '../components/Button'
import { Counter } from '../components/Counter'
import { IconButton } from '../components/IconButton'
import { Intensity } from '../components/Intensity'
import { Kbd } from '../components/Kbd'
import { Stage } from '../components/Stage'
import { Topbar } from '../components/Topbar'
import type { Item } from '../lib/files'
import { loadImage, useImage } from '../lib/image'
import type { Fill, Zone } from '../lib/mask'
import { BlurView } from '../modes/BlurView'
import { CaricatureView } from '../modes/CaricatureView'
import { MaskView } from '../modes/MaskView'
import { MODES, type Mode } from '../modes/modes'
import s from './Screen.module.css'

type Props = { items: Item[]; mode: Mode; zones: Record<string, Zone[]>; fill: Fill; onBack: () => void }

export function Viewer({ items, mode, zones, fill, onBack }: Props) {
  const [i, setI] = useState(0)
  const [amount, setAmount] = useState(200)
  const [reveal, setReveal] = useState(false)
  const it = items[i]
  const img = useImage(it.url)
  const meta = MODES.find((m) => m.id === mode)!

  const go = (d: number) => {
    const n = Math.max(0, Math.min(items.length - 1, i + d))
    if (n === i) return
    setI(n)
    setAmount(200)
    setReveal(false)
  }

  useEffect(() => {
    items[i + 1] && loadImage(items[i + 1].url).catch(() => {})
  }, [i, items])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return
      if (e.key === 'ArrowLeft') go(-1)
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowDown') setAmount((v) => Math.max(0, v - 25))
      if (e.key === 'ArrowUp') setAmount((v) => Math.min(200, v + 25))
      if (e.key.toLowerCase() === 'r') setReveal((v) => !v)
      if (e.key === 'Escape') onBack()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <div className={s.screen}>
      <Topbar
        center={<Counter current={i + 1} total={items.length} />}
        right={<><span className="cap">{meta.title}</span><Button size="sm" variant="ghost" onClick={onBack}>Quitter</Button></>}
      />
      <div className={s.view}>
        <IconButton dir="prev" disabled={i === 0} onClick={() => go(-1)} />
        <Stage checker={mode === 'mask' && fill.erase}>
          {img && mode === 'blur' && <BlurView img={img} amount={amount} />}
          {img && mode === 'caricature' && <CaricatureView img={img} amount={amount} />}
          {img && mode === 'mask' && <MaskView img={img} zones={zones[it.id] ?? []} fill={fill} reveal={reveal} />}
        </Stage>
        <IconButton dir="next" disabled={i === items.length - 1} onClick={() => go(1)} />
      </div>
      <div className={s.controls}>
        {mode === 'mask' ? (
          <Button variant="solid" onClick={() => setReveal(!reveal)}>{reveal ? 'Masquer' : 'Révéler'}</Button>
        ) : (
          <Intensity label={meta.title} value={amount} onChange={setAmount} />
        )}
        <div className={s.keys}>
          <Kbd>←</Kbd><Kbd>→</Kbd><span>image</span>
          {mode === 'mask' ? <><Kbd>R</Kbd><span>révéler</span></> : <><Kbd>↓</Kbd><Kbd>↑</Kbd><span>±25 %</span></>}
        </div>
      </div>
    </div>
  )
}
