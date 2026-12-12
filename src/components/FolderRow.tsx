import { Button } from './Button'
import s from './FolderRow.module.css'

type Props = { name: string; meta: string; onStart: () => void; onDelete: () => void }

export function FolderRow({ name, meta, onStart, onDelete }: Props) {
  return (
    <div className={s.row}>
      <div className={s.info}>
        <span className={s.name}>{name || 'Dossier sans nom'}</span>
        <span className={s.meta}>{meta}</span>
      </div>
      <div className={s.actions}>
        <Button variant="ghost" size="sm" onClick={onDelete}>Retirer</Button>
        <Button size="sm" onClick={onStart}>Nouvelle session</Button>
      </div>
    </div>
  )
}
