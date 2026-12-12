import { Pencil } from 'lucide-react'
import { useState } from 'react'
import { cx } from '../lib/cx'
import s from './InlineName.module.css'

type Props = { value: string; placeholder: string; onChange: (v: string) => void; className?: string }

// Nom cliquable : Entrée ou clic ailleurs valide, Échap annule
export function InlineName({ value, placeholder, onChange, className }: Props) {
  const [editing, setEditing] = useState(false)
  const done = (v: string) => {
    setEditing(false)
    if (v !== value) onChange(v)
  }
  if (editing)
    return (
      <input
        className={cx(s.input, className)}
        defaultValue={value}
        placeholder={placeholder}
        aria-label="Nom de la session"
        autoFocus
        onFocus={(e) => e.target.select()}
        onBlur={(e) => done(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') e.currentTarget.blur()
          if (e.key !== 'Escape') return
          e.currentTarget.value = value
          e.currentTarget.blur()
        }}
      />
    )
  return (
    <span className={s.name}>
      <span className={cx(s.text, className)}>{value || placeholder}</span>
      <button type="button" className={s.edit} aria-label="Renommer" title="Renommer" onClick={() => setEditing(true)}>
        <Pencil size={14} strokeWidth={1.5} />
      </button>
    </span>
  )
}
