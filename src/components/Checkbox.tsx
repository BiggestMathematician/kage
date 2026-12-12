import { Check } from 'lucide-react'
import s from './Checkbox.module.css'

type Props = { label: string; checked: boolean; onChange: (v: boolean) => void }

export const Checkbox = ({ label, checked, onChange }: Props) => (
  <label className={s.root}>
    <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
    <span className={s.box} aria-hidden>{checked && <Check size={12} strokeWidth={2} />}</span>
    {label}
  </label>
)
