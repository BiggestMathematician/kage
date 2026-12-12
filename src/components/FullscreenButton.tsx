import { Maximize, Minimize } from 'lucide-react'
import s from './FullscreenButton.module.css'

type Props = { on: boolean; onClick: () => void }

export function FullscreenButton({ on, onClick }: Props) {
  const label = on ? 'Quitter le plein écran' : 'Plein écran'
  return (
    <button type="button" className={s.btn} aria-label={label} title={`${label} (F)`} onClick={onClick}>
      {on ? <Minimize size={18} strokeWidth={1.5} /> : <Maximize size={18} strokeWidth={1.5} />}
    </button>
  )
}
