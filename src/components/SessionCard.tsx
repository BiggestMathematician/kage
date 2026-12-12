import { Button, ButtonLink } from './Button'
import s from './SessionCard.module.css'

type Props = { kicker: string; title: string; meta: string; href: string; onDelete: () => void }

export function SessionCard({ kicker, title, meta, href, onDelete }: Props) {
  return (
    <div className={s.card}>
      <div className={s.info}>
        <span className="cap">{kicker}</span>
        <span className={s.folder}>{title || 'Dossier sans nom'}</span>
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
