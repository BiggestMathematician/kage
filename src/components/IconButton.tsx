import type { ButtonHTMLAttributes } from 'react'
import s from './IconButton.module.css'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { dir: 'prev' | 'next' }

export function IconButton({ dir, ...rest }: Props) {
  return (
    <button type="button" className={s.btn} aria-label={dir === 'prev' ? 'Précédente' : 'Suivante'} {...rest}>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d={dir === 'prev' ? 'M10 3 5 8l5 5' : 'm6 3 5 5-5 5'} />
      </svg>
    </button>
  )
}
