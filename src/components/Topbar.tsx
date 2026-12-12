import type { ReactNode } from 'react'
import s from './Topbar.module.css'

export function Topbar({ center, right }: { center?: ReactNode; right?: ReactNode }) {
  return (
    <header className={s.bar}>
      <div className={s.brand}>
        <span className={`jp ${s.mark}`} aria-hidden>影</span>
        <span className={s.name}>KAGE</span>
      </div>
      <div>{center}</div>
      <div className={s.right}>{right}</div>
    </header>
  )
}
