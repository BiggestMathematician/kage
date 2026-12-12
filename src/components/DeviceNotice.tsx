import { useState } from 'react'
import { Button } from './Button'
import { Checkbox } from './Checkbox'
import { Modal } from './Modal'

type Props = { open: boolean; onClose: (mute: boolean) => void }

export function DeviceNotice({ open, onClose }: Props) {
  const [mute, setMute] = useState(false)
  return (
    <Modal
      open={open}
      onClose={() => onClose(mute)}
      title="Mieux sur ordinateur"
      actions={<Button variant="solid" onClick={() => onClose(mute)}>Continuer</Button>}
    >
      <p>
        Kage se pilote à la souris et au clavier : détourage, curseurs, flèches pour changer d’image.
        Sur téléphone ou tablette, une partie des outils est difficile à utiliser. Ouvre le site sur un ordinateur si tu peux.
      </p>
      <Checkbox label="Ne plus afficher ce message" checked={mute} onChange={setMute} />
    </Modal>
  )
}
