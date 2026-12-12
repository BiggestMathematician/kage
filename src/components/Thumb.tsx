import { cx } from '../lib/cx'
import s from './Thumb.module.css'

type Props = {
  src: string
  index: number
  title?: string
  selected?: boolean
  active?: boolean
  broken?: boolean
  status?: 'ready' | 'todo'
  onClick?: () => void
  onError?: () => void
}

export function Thumb({ src, index, title, selected = true, active, broken, status, onClick, onError }: Props) {
  return (
    <button type="button" title={title} className={cx(s.thumb, !selected && s.off, active && s.active)} aria-pressed={status ? undefined : selected} onClick={onClick}>
      {broken ? <span className={cx('cap', s.broken)}>Illisible</span> : <img src={src} alt="" loading="lazy" decoding="async" onError={onError} />}
      <span className={s.index}>{String(index).padStart(2, '0')}</span>
      {status ? (
        <span className={cx(s.dot, status === 'ready' && s.ready)} aria-label={status === 'ready' ? 'Prête' : 'À détourer'} />
      ) : (
        <span className={s.check} aria-hidden>
          {selected && <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m1.5 5 2.5 2.5 4.5-5" /></svg>}
        </span>
      )}
    </button>
  )
}
