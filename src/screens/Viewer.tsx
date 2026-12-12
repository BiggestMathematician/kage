import { useEffect, useState, type ReactNode } from 'react'
import { Button } from '../components/Button'
import { Counter } from '../components/Counter'
import { FullscreenButton } from '../components/FullscreenButton'
import { HelpButton } from '../components/HelpButton'
import { IconButton } from '../components/IconButton'
import { Intensity } from '../components/Intensity'
import { Kbd } from '../components/Kbd'
import { Stage } from '../components/Stage'
import { Topbar } from '../components/Topbar'
import type { Item } from '../lib/files'
import { leavingFullscreen, toggleFullscreen, useFullscreen } from '../lib/fullscreen'
import { loadImage, useImage } from '../lib/image'
import { busy } from '../lib/keys'
import type { Fill, Zone } from '../lib/mask'
import { randomTile } from '../lib/zoom'
import { BlurView } from '../modes/BlurView'
import { CaricatureView } from '../modes/CaricatureView'
import { MaskView } from '../modes/MaskView'
import { ModeGuide } from '../modes/ModeGuide'
import { MODES, type Mode } from '../modes/modes'
import { ZoomView } from '../modes/ZoomView'
import s from './Screen.module.css'

type Props = {
  title: ReactNode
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
  tiles: Record<string, number>
  onTile: (id: string, n: number) => void
  onEdit: () => void
  onBack: () => void
}

export function Viewer({ title, items, mode, zones, fill, at: i, onAt, amount, onAmount: setAmount, reveal, onReveal: setReveal, tiles, onTile, onEdit, onBack }: Props) {
  const [help, setHelp] = useState(false)
  const full = useFullscreen()
  const it = items[i]
  const img = useImage(it.url)
  const meta = MODES.find((m) => m.id === mode)!
  const max = mode === 'zoom' ? 100 : 200
  const value = Math.min(amount, max)
  const tile = tiles[it.id]

  const go = (d: number) => {
    const n = Math.max(0, Math.min(items.length - 1, i + d))
    if (n === i) return
    onAt(n)
    setAmount(max)
    setReveal(false)
  }

  useEffect(() => {
    if (mode === 'zoom' && tile === undefined) onTile(it.id, randomTile())
  }, [mode, it.id, tile])

  useEffect(() => {
    items[i + 1] && loadImage(items[i + 1].url).catch(() => {})
  }, [i, items])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (busy(e)) return
      if (e.key === 'ArrowLeft') go(-1)
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowDown') setAmount(Math.max(0, value - 25))
      if (e.key === 'ArrowUp') setAmount(Math.min(max, value + 25))
      if (e.key.toLowerCase() === 'r') setReveal(!reveal)
      if (e.key.toLowerCase() === 'f' && document.fullscreenEnabled) toggleFullscreen()
      if (e.key === 'Escape' && !leavingFullscreen()) onBack()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <div className={s.screen}>
      <Topbar
        title={title}
        center={<Counter current={i + 1} total={items.length} />}
        right={<><HelpButton label={`Comment marche le mode ${meta.title}`} onClick={() => setHelp(true)} /><span className="cap">{meta.title}</span><Button size="sm" variant="ghost" onClick={onEdit}>{mode === 'mask' ? 'Zones' : 'Sélection'}</Button><Button size="sm" variant="ghost" onClick={onBack}>Accueil</Button></>}
      />
      <div className={s.view}>
        <IconButton dir="prev" disabled={i === 0} onClick={() => go(-1)} />
        <Stage>
          {img && mode === 'blur' && <BlurView img={img} amount={value} />}
          {img && mode === 'caricature' && <CaricatureView img={img} amount={value} />}
          {img && mode === 'zoom' && tile !== undefined && <ZoomView img={img} amount={value} tile={tile} />}
          {img && mode === 'mask' && <MaskView img={img} zones={zones[it.id] ?? []} fill={fill} reveal={reveal} />}
        </Stage>
        <IconButton dir="next" disabled={i === items.length - 1} onClick={() => go(1)} />
      </div>
      <ModeGuide mode={help ? mode : null} onClose={() => setHelp(false)} />
      <div className={s.controls}>
        {mode === 'mask' ? (
          <Button variant="solid" onClick={() => setReveal(!reveal)}>{reveal ? 'Masquer' : 'Révéler'}</Button>
        ) : (
          <Intensity label={meta.title} value={value} onChange={setAmount} max={max} />
        )}
        {mode === 'zoom' && (
          <Button size="sm" onClick={() => { onTile(it.id, randomTile(tile)); setAmount(100) }}>Autre morceau</Button>
        )}
        <div className={s.keys}>
          <Kbd>←</Kbd><Kbd>→</Kbd><span>image</span>
          {mode === 'mask' ? <><Kbd>R</Kbd><span>révéler</span></> : <><Kbd>↓</Kbd><Kbd>↑</Kbd><span>±25 %</span></>}
          {document.fullscreenEnabled && <><Kbd>F</Kbd><span>plein écran</span></>}
        </div>
        {document.fullscreenEnabled && <div className={s.corner}><FullscreenButton on={full} onClick={toggleFullscreen} /></div>}
      </div>
    </div>
  )
}
