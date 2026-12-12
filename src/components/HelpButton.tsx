import { CircleHelp } from 'lucide-react'
import { cx } from '../lib/cx'
import s from './HelpButton.module.css'

type Props = { label: string; onClick: () => void; className?: string }

export const HelpButton = ({ label, onClick, className }: Props) => (
  <button type="button" className={cx(s.btn, className)} aria-label={label} title={label} onClick={onClick}>
    <CircleHelp size={18} strokeWidth={1.5} />
  </button>
)
