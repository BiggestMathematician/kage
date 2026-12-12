import { useRef, useState } from 'react'
import { cx } from '../lib/cx'
import { fromDrop } from '../lib/files'
import { Button } from './Button'
import s from './Dropzone.module.css'

export function Dropzone({ onFiles }: { onFiles: (files: File[], name: string) => void }) {
  const input = useRef<HTMLInputElement>(null)
  const [over, setOver] = useState(false)
  return (
    <div
      className={cx(s.zone, over && s.over)}
      onDragOver={(e) => { e.preventDefault(); setOver(true) }}
      onDragLeave={() => setOver(false)}
      onDrop={async (e) => {
        e.preventDefault()
        setOver(false)
        const { files, name } = await fromDrop(e.dataTransfer)
        onFiles(files, name)
      }}
    >
      <span className={s.title}>Dépose un dossier d’images</span>
      <Button variant="solid" onClick={() => input.current?.click()}>Choisir un dossier</Button>
      <span className="cap">Lecture locale — rien ne quitte ta machine</span>
      <input
        ref={input}
        className={s.input}
        type="file"
        multiple
        {...{ webkitdirectory: '' }}
        onChange={(e) => {
          const files = [...(e.target.files ?? [])]
          onFiles(files, files[0]?.webkitRelativePath.split('/')[0] ?? '')
          e.target.value = ''
        }}
      />
    </div>
  )
}
