import { X } from 'lucide-react'
import { useEffect, useRef, type ReactNode } from 'react'
import s from './Modal.module.css'

type Props = {
  open: boolean
  onClose: () => void
  title: string
  kicker?: string
  children?: ReactNode
  actions?: ReactNode
}

export function Modal({ open, onClose, title, kicker, children, actions }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current!
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])
  return (
    <dialog ref={ref} className={s.dialog} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      <div className={s.head}>
        <h2 className={s.title}>
          {kicker && <span className="cap">{kicker}</span>}
          {title}
        </h2>
        <button type="button" className={s.close} aria-label="Fermer" onClick={onClose}>
          <X size={18} strokeWidth={1.5} />
        </button>
      </div>
      {children && <div className={s.body}>{children}</div>}
      {actions && <div className={s.actions}>{actions}</div>}
    </dialog>
  )
}
