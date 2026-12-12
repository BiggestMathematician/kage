import { Button } from '../components/Button'
import { Kbd } from '../components/Kbd'
import { Modal } from '../components/Modal'
import { GUIDES } from './guides'
import { MODES, type Mode } from './modes'
import s from './ModeGuide.module.css'

type Props = { mode: Mode | null; onClose: () => void }

export function ModeGuide({ mode, onClose }: Props) {
  const i = MODES.findIndex((m) => m.id === mode)
  const g = mode && GUIDES[mode]
  return (
    <Modal
      open={!!mode}
      onClose={onClose}
      kicker={`Mode ${String(i + 1).padStart(2, '0')} — mode d’emploi`}
      title={MODES[i]?.title ?? ''}
      actions={<Button variant="solid" onClick={onClose}>OK</Button>}
    >
      {g && (
        <>
          <ol className={s.steps}>{g.steps.map((t) => <li key={t}>{t}</li>)}</ol>
          <div className={s.keys}>
            {g.keys.map(([ks, label]) => (
              <div key={label} className={s.key}>
                {ks.map((k) => <Kbd key={k}>{k}</Kbd>)}
                <span>{label}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </Modal>
  )
}
