import type { ButtonHTMLAttributes } from 'react'
import { cx } from '../lib/cx'
import s from './Button.module.css'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'solid' | 'line' | 'ghost'
  size?: 'md' | 'sm'
}

export function Button({ variant = 'line', size = 'md', className, ...rest }: Props) {
  return (
    <button
      type="button"
      className={cx(s.btn, variant !== 'line' && s[variant], size === 'sm' && s.sm, className)}
      {...rest}
    />
  )
}
