import { Button } from './Button'
import s from './SessionCard.module.css'

type Props = { folder: string; meta: string; onResume: () => void; onClose: () => void }

export function SessionCard({ folder, meta, onResume, onClose }: Props) {
  return (
    <div className={s.card}>
      <div className={s.info}>
        <span className="cap">Session en cours</span>
        <span className={s.folder}>{folder || 'Dossier sans nom'}</span>
        <span className={s.meta}>{meta}</span>
      </div>
      <div className={s.actions}>
        <Button variant="ghost" onClick={onClose}>Fermer</Button>
        <Button variant="solid" onClick={onResume}>Reprendre</Button>
      </div>
    </div>
  )
}
