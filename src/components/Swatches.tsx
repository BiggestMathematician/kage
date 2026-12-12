import { cx } from '../lib/cx'
import s from './Swatches.module.css'

type Props = { colors: string[]; value: string; onChange: (c: string) => void }

export function Swatches({ colors, value, onChange }: Props) {
  const custom = !colors.includes(value)
  return (
    <div role="radiogroup" aria-label="Couleur de remplissage" className={s.root}>
      {colors.map((c) => (
        <button key={c} type="button" role="radio" aria-checked={c === value} aria-label={c} className={s.sw} style={{ background: c }} onClick={() => onChange(c)} />
      ))}
      <label className={cx(s.sw, s.custom)} role="radio" aria-checked={custom} aria-label="Couleur libre" style={custom ? { background: value } : undefined}>
        <input type="color" value={value} onChange={(e) => onChange(e.target.value)} />
      </label>
    </div>
  )
}
