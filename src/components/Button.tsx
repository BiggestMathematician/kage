import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'
import { cx } from '../lib/cx'
import s from './Button.module.css'

type Look = { variant?: 'solid' | 'line' | 'ghost'; size?: 'md' | 'sm' }

const look = ({ variant = 'line', size = 'md' }: Look, className?: string) =>
  cx(s.btn, variant !== 'line' && s[variant], size === 'sm' && s.sm, className)

export function Button({ variant, size, className, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & Look) {
  return <button type="button" className={look({ variant, size }, className)} {...rest} />
}

// Même apparence, mais un vrai lien : clic molette ou ⌘-clic ouvrent un onglet
export function ButtonLink({ variant, size, className, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & Look) {
  return <a className={look({ variant, size }, className)} {...rest} />
}
