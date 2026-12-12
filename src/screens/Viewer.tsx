import { useEffect, useState } from 'react'
import { Button } from '../components/Button'
import { Counter } from '../components/Counter'
import { HelpButton } from '../components/HelpButton'
import { IconButton } from '../components/IconButton'
import { Intensity } from '../components/Intensity'
import { Kbd } from '../components/Kbd'
import { Stage } from '../components/Stage'
import { Topbar } from '../components/Topbar'
import type { Item } from '../lib/files'
import { loadImage, useImage } from '../lib/image'
import { busy } from '../lib/keys'
import type { Fill, Zone } from '../lib/mask'
import { BlurView } from '../modes/BlurView'
import { CaricatureView } from '../modes/CaricatureView'
import { MaskView } from '../modes/MaskView'
import { ModeGuide } from '../modes/ModeGuide'
import { MODES, type Mode } from '../modes/modes'
import s from './Screen.module.css'

type Props = {
  items: Item[]
  mode: Mode
  zones: Record<string, Zone[]>
  fill: Fill
  at: number
  onAt: (i: number) => void
  amount: number
  onAmount: (v: number) => void
  reveal: boolean
  onReveal: (v: boolean) => void
  onEdit: () => void
  onBack: () => void
}

export function Viewer({ items, mode, zones, fill, at: i, onAt, amount, onAmount: setAmount, reveal, onReveal: setReveal, onEdit, onBack }: Props) {
  const [help, setHelp] = useState(false)
  const it = items[i]
  const img = useImage(it.url)
  const meta = MODES.find((m) => m.id === mode)!

  const go = (d: number) => {
    const n = Math.max(0, Math.min(items.length - 1, i + d))
    if (n === i) return
    onAt(n)
    setAmount(200)
    setReveal(false)
  }

  useEffect(() => {
    items[i + 1] && loadImage(items[i + 1].url).catch(() => {})
  }, [i, items])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (busy(e)) return
      if (e.key === 'ArrowLeft') go(-1)
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowDown') setAmount(Math.max(0, amount - 25))
      if (e.key === 'ArrowUp') setAmount(Math.min(200, amount + 25))
      if (e.key.toLowerCase() === 'r') setReveal(!reveal)
      if (e.key === 'Escape') onBack()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <div className={s.screen}>
      <Topbar
        center={<Counter current={i + 1} total={items.length} />}
        right={<><HelpButton label={`Comment marche le mode ${meta.title}`} onClick={() => setHelp(true)} /><span className="cap">{meta.title}</span><Button size="sm" variant="ghost" onClick={onEdit}>{mode === 'mask' ? 'Zones' : 'Sélection'}</Button><Button size="sm" variant="ghost" onClick={onBack}>Accueil</Button></>}
      />
      <div className={s.view}>
        <IconButton dir="prev" disabled={i === 0} onClick={() => go(-1)} />
        <Stage>
          {img && mode === 'blur' && <BlurView img={img} amount={amount} />}
          {img && mode === 'caricature' && <CaricatureView img={img} amount={amount} />}
          {img && mode === 'mask' && <MaskView img={img} zones={zones[it.id] ?? []} fill={fill} reveal={reveal} />}
        </Stage>
        <IconButton dir="next" disabled={i === items.length - 1} onClick={() => go(1)} />
      </div>
      <ModeGuide mode={help ? mode : null} onClose={() => setHelp(false)} />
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
