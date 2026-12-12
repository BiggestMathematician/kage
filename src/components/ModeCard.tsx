import { cx } from '../lib/cx'
import s from './ModeCard.module.css'

type Props = {
  index: number
  kanji: string
  title: string
  text: string
  selected?: boolean
  onSelect?: () => void
}

export function ModeCard({ index, kanji, title, text, selected, onSelect }: Props) {
  return (
    <button type="button" className={cx(s.card, selected && s.on)} aria-pressed={selected} onClick={onSelect}>
      <span className="cap">Mode {String(index).padStart(2, '0')}</span>
      <span className={cx('jp', s.kanji)} aria-hidden>{kanji}</span>
      <span className={s.title}>{title}</span>
      <span className={s.text}>{text}</span>
    </button>
  )
}
