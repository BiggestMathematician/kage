import type { CSSProperties } from 'react'
import { Button } from './Button'
import s from './Intensity.module.css'

type Props = {
  label: string
  value: number
  onChange: (v: number) => void
  max?: number
  step?: number
  jump?: number
}

export function Intensity({ label, value, onChange, max = 200, step = 1, jump = 25 }: Props) {
  const set = (v: number) => onChange(Math.max(0, Math.min(max, v)))
  return (
    <div className={s.root}>
      <div className={s.head}>
        <span className="cap">{label}</span>
        <div className={s.jumps}>
          <Button size="sm" onClick={() => set(value - jump)} disabled={value <= 0}>−{jump}%</Button>
          <output className={s.value}>{value}%</output>
          <Button size="sm" onClick={() => set(value + jump)} disabled={value >= max}>+{jump}%</Button>
        </div>
      </div>
      <input
        type="range"
        className={s.range}
        min={0}
        max={max}
        step={step}
        value={value}
        aria-label={label}
        onChange={(e) => set(+e.target.value)}
        style={{ '--p': `${(value / max) * 100}%` } as CSSProperties}
      />
      <div className={s.ticks} aria-hidden>
        {Array.from({ length: max / jump + 1 }, (_, i) => <span key={i} />)}
      </div>
    </div>
  )
}
