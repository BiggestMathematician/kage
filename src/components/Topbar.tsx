import type { ReactNode } from 'react'
import s from './Topbar.module.css'

type Props = { title?: ReactNode; center?: ReactNode; right?: ReactNode }

export function Topbar({ title, center, right }: Props) {
  return (
    <header className={s.bar}>
      <div className={s.brand}>
        <span className={`jp ${s.mark}`} aria-hidden>影</span>
        <span className={s.name}>KAGE</span>
        {title && <span className={s.title}>{title}</span>}
      </div>
      <div>{center}</div>
      <div className={s.right}>{right}</div>
    </header>
  )
}
