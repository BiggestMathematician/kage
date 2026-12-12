import { Pencil } from 'lucide-react'
import { useState } from 'react'
import { Button, ButtonLink } from './Button'
import s from './SessionCard.module.css'

type Props = {
  kicker: string
  title: string
  placeholder: string
  meta: string
  href: string
  onRename: (name: string) => void
  onDelete: () => void
}

export function SessionCard({ kicker, title, placeholder, meta, href, onRename, onDelete }: Props) {
  const [editing, setEditing] = useState(false)
  const done = (v: string) => {
    setEditing(false)
    if (v !== title) onRename(v)
  }
  return (
    <div className={s.card}>
      <div className={s.info}>
        <span className="cap">{kicker}</span>
        {editing ? (
          <input
            className={s.input}
            defaultValue={title}
            placeholder={placeholder}
            aria-label="Nom de la session"
            autoFocus
            onFocus={(e) => e.target.select()}
            onBlur={(e) => done(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') e.currentTarget.blur()
              if (e.key !== 'Escape') return
              e.currentTarget.value = title
              e.currentTarget.blur()
            }}
          />
        ) : (
          <span className={s.name}>
            <span className={s.folder}>{title || placeholder}</span>
            <button type="button" className={s.edit} aria-label="Renommer" title="Renommer" onClick={() => setEditing(true)}>
              <Pencil size={14} strokeWidth={1.5} />
            </button>
          </span>
        )}
        <span className={s.meta}>{meta}</span>
      </div>
      <div className={s.actions}>
        <Button variant="ghost" onClick={onDelete}>Supprimer</Button>
        <ButtonLink href={href} target="_blank">Nouvel onglet</ButtonLink>
        <ButtonLink variant="solid" href={href}>Reprendre</ButtonLink>
      </div>
    </div>
  )
}
