import { useEffect, useState, type ReactNode } from 'react'
import { Button } from '../components/Button'
import { Counter } from '../components/Counter'
import { HelpButton } from '../components/HelpButton'
import { IconButton } from '../components/IconButton'
import { Kbd } from '../components/Kbd'
import { Segmented } from '../components/Segmented'
import { Stage } from '../components/Stage'
import { Swatches } from '../components/Swatches'
import { Thumb } from '../components/Thumb'
import { Topbar } from '../components/Topbar'
import type { Item } from '../lib/files'
import { useImage } from '../lib/image'
import { busy } from '../lib/keys'
import type { Fill, Zone } from '../lib/mask'
import { MaskEditor, type Tool } from '../modes/MaskEditor'
import { ModeGuide } from '../modes/ModeGuide'
import s from './Screen.module.css'

type Props = {
  title: ReactNode
  items: Item[]
  zones: Record<string, Zone[]>
  fill: Fill
  at: number
  onAt: (i: number) => void
  tool: Tool
  onTool: (t: Tool) => void
  onZones: (id: string, z: Zone[]) => void
  onFill: (f: Fill) => void
  onBack: () => void
  onStart: () => void
}

export const COLORS = ['#151517', '#ece9e1', '#c8392b', '#3e5a6b']

export function Prep({ title, items, zones, fill, at: i, onAt, tool, onTool: setTool, onZones, onFill, onBack, onStart }: Props) {
  const [help, setHelp] = useState(false)
  const it = items[i]
  const img = useImage(it?.url)
  const current = zones[it?.id] ?? []
  const ready = items.filter((x) => zones[x.id]?.length).length
  const go = (d: number) => onAt(Math.max(0, Math.min(items.length - 1, i + d)))

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (busy(e)) return
      if (e.key === 'ArrowLeft') go(-1)
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'z' && (e.metaKey || e.ctrlKey)) onZones(it.id, current.slice(0, -1))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <div className={s.screen}>
      <Topbar
        title={title}
        center={<Counter current={i + 1} total={items.length} />}
        right={<>
          <HelpButton label="Comment détourer" onClick={() => setHelp(true)} />
          <span className="cap">{ready} / {items.length} prêtes</span>
          <Button variant="solid" disabled={ready < items.length} onClick={onStart}>Lancer</Button>
        </>}
      />
      <div className={s.work}>
        <aside className={s.side}>
          <Button size="sm" variant="ghost" onClick={onBack}>← Sélection</Button>
          <div className={s.field}>
            <span className="cap">Contour</span>
            <Segmented label="Contour" value={tool} onChange={setTool} options={[{ value: 'lasso', label: 'Lasso' }, { value: 'poly', label: 'Polygone' }]} />
            <p className={s.hint}>{tool === 'lasso' ? 'Garde le clic enfoncé et fais le tour de la zone.' : 'Clique point par point. Pour fermer : reclique sur le premier point, double-clic ou Entrée.'}</p>
          </div>
          <div className={s.field}>
            <span className="cap">Intérieur</span>
            <Segmented label="Intérieur" value={fill.erase ? 'erase' : 'fill'} onChange={(v) => onFill({ ...fill, erase: v === 'erase' })} options={[{ value: 'fill', label: 'Remplir' }, { value: 'erase', label: 'Gommer' }]} />
          </div>
          {!fill.erase && (
            <div className={s.field}>
              <span className="cap">Couleur</span>
              <Swatches colors={COLORS} value={fill.color} onChange={(color) => onFill({ ...fill, color })} />
            </div>
          )}
          <div className={s.field}>
            <span className="cap">Zones — {current.length}</span>
            <div style={{ display: 'flex', gap: 8 }}>
              <Button size="sm" disabled={!current.length} onClick={() => onZones(it.id, current.slice(0, -1))}>Annuler</Button>
              <Button size="sm" disabled={!current.length} onClick={() => onZones(it.id, [])}>Effacer</Button>
            </div>
          </div>
          <div className={s.keys}><Kbd>←</Kbd><Kbd>→</Kbd><span>image</span><Kbd>Esc</Kbd><span>tracé</span></div>
        </aside>
        <div className={s.view}>
          <IconButton dir="prev" disabled={i === 0} onClick={() => go(-1)} />
          <Stage>{img && <MaskEditor id={it.id} img={img} zones={current} fill={fill} tool={tool} onAdd={(z) => onZones(it.id, [...current, z])} />}</Stage>
          <IconButton dir="next" disabled={i === items.length - 1} onClick={() => go(1)} />
        </div>
      </div>
      <ModeGuide mode={help ? 'mask' : null} onClose={() => setHelp(false)} />
      <div className={s.strip}>
        {items.map((x, k) => (
          <Thumb key={x.id} src={x.url} index={k + 1} active={k === i} status={zones[x.id]?.length ? 'ready' : 'todo'} onClick={() => onAt(k)} />
        ))}
      </div>
    </div>
  )
}
