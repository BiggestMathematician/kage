import type { ReactNode } from 'react'
import { Button } from '../components/Button'
import { Segmented } from '../components/Segmented'
import { Thumb } from '../components/Thumb'
import { Topbar } from '../components/Topbar'
import type { Item } from '../lib/files'
import { MODES, type Mode } from '../modes/modes'
import s from './Screen.module.css'

type Props = {
  title: ReactNode
  items: Item[]
  off: Set<string>
  broken: Set<string>
  mode: Mode
  onMode: (m: Mode) => void
  onToggle: (ids: string[], on: boolean) => void
  onBroken: (id: string) => void
  onBack: () => void
  onNext: () => void
}

const fmt = new Intl.DateTimeFormat('fr', { dateStyle: 'medium', timeStyle: 'short' })

export function Select({ title, items, off, broken, mode, onMode, onToggle, onBroken, onBack, onNext }: Props) {
  const n = items.length - off.size
  const ids = items.map((i) => i.id)
  return (
    <div className={s.screen}>
      <Topbar
        title={title}
        center={<span className="cap">{n} sur {items.length} gardées</span>}
        right={<Button variant="solid" disabled={!n} onClick={onNext}>{mode === 'mask' ? 'Détourer' : 'Lancer'}</Button>}
      />
      <div className={s.tools}>
        <Button size="sm" variant="ghost" onClick={onBack}>← Accueil</Button>
        <span className={s.grow} />
        <Segmented label="Mode" value={mode} onChange={onMode} options={MODES.map((m) => ({ value: m.id, label: m.title }))} />
        <Button size="sm" onClick={() => onToggle(ids.filter((id) => !broken.has(id)), true)}>Tout</Button>
        <Button size="sm" onClick={() => onToggle(ids, false)}>Aucune</Button>
      </div>
      {items.length ? (
        <div className={s.grid}>
          {items.map((it, i) => (
            <Thumb
              key={it.id}
              src={it.url}
              index={i + 1}
              title={`${it.name} — ${fmt.format(it.date)}`}
              selected={!off.has(it.id)}
              broken={broken.has(it.id)}
              onError={() => onBroken(it.id)}
              onClick={() => !broken.has(it.id) && onToggle([it.id], off.has(it.id))}
            />
          ))}
        </div>
      ) : (
        <div className={s.grid}><span className="cap">Aucune image dans ce dossier.</span></div>
      )}
    </div>
  )
}
