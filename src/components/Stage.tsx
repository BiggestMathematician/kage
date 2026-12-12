import type { ReactNode } from 'react'
import { cx } from '../lib/cx'
import s from './Stage.module.css'

export function Stage({ children, checker }: { children?: ReactNode; checker?: boolean }) {
  return (
    <div className={cx(s.stage, checker && s.checker)}>
      <i className={s.c} /><i className={s.c} /><i className={s.c} /><i className={s.c} />
      <div className={s.inner}>{children}</div>
    </div>
  )
}
