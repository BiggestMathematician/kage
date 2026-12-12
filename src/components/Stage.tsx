import type { ReactNode } from 'react'
import s from './Stage.module.css'

export function Stage({ children }: { children?: ReactNode }) {
  return (
    <div className={s.stage}>
      <i className={s.c} /><i className={s.c} /><i className={s.c} /><i className={s.c} />
      <div className={s.inner}>{children}</div>
    </div>
  )
}
