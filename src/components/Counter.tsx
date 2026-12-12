import s from './Counter.module.css'

export function Counter({ current, total }: { current: number; total: number }) {
  const pad = String(total).length
  return (
    <div className={s.root} aria-label={`Image ${current} sur ${total}`}>
      <span>{String(current).padStart(pad, '0')}</span>
      <span className={s.sep}>/</span>
      <span className={s.total}>{total}</span>
    </div>
  )
}
