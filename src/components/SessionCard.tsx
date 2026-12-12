import { Button, ButtonLink } from './Button'
import { InlineName } from './InlineName'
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
  return (
    <div className={s.card}>
      <div className={s.info}>
        <span className="cap">{kicker}</span>
        <InlineName className={s.folder} value={title} placeholder={placeholder} onChange={onRename} />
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
